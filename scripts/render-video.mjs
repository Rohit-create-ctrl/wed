import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';
import ffmpegPath from 'ffmpeg-static';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const OUTPUT_DIR = path.join(ROOT, 'output');
const FINAL_MP4 = path.join(OUTPUT_DIR, 'wedding-invitation-video.mp4');
const PUBLIC_MP4 = path.join(ROOT, 'public', 'wedding-invitation-video.mp4');
const AUDIO_WAV = path.join(ROOT, 'public', 'assets', 'romantic-theme.wav');

const FPS = 30;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.wav': 'audio/wav',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.json': 'application/json',
};

function startStaticServer(rootDir, port = 4179) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
      let filePath = path.join(rootDir, safePath === '/' || safePath === '\\' ? 'index.html' : safePath);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(rootDir, 'index.html');
      }
      const ext = path.extname(filePath).toLowerCase();
      const stat = fs.statSync(filePath);
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
        'Content-Length': stat.size,
      });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(port, '127.0.0.1', () => resolve(server));
  });
}

function findBrowserExecutable() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Could not find Chrome or Edge executable.');
}

async function main() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('dist/ does not exist. Run "npm run build" first.');
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const server = await startStaticServer(DIST_DIR, 4179);
  const executablePath = findBrowserExecutable();
  console.log(`Rendering ${FPS}fps deterministic 1080x1920 MP4 using ${executablePath}`);

  const browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ['--headless=new'],
  });

  const hasAudio = fs.existsSync(AUDIO_WAV);
  const ffmpegArgs = [
    '-y',
    '-f', 'image2pipe',
    '-vcodec', 'mjpeg',
    '-framerate', String(FPS),
    '-i', 'pipe:0',
    ...(hasAudio ? ['-stream_loop', '-1', '-i', AUDIO_WAV] : []),
    '-c:v', 'libx264',
    '-pix_fmt', 'yuv420p',
    '-profile:v', 'high',
    '-level', '4.1',
    '-crf', '17',
    '-preset', 'medium',
    ...(hasAudio ? ['-c:a', 'aac', '-b:a', '192k', '-shortest'] : ['-an']),
    '-movflags', '+faststart',
    FINAL_MP4,
  ];

  const ff = spawn(ffmpegPath, ffmpegArgs, { stdio: ['pipe', 'inherit', 'inherit'] });
  const ffDone = new Promise((resolve, reject) => {
    ff.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exited with code ${code}`));
    });
  });

  try {
    const context = await browser.newContext({
      viewport: { width: 1080, height: 1920 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await page.goto('http://127.0.0.1:4179/?render=1&fit=1080', { waitUntil: 'load' });
    await page.waitForFunction(() => window.__RENDER_READY__ === true, null, { timeout: 20000 });

    const totalMs = await page.evaluate(() => window.__DEMO_TOTAL_MS__);
    const totalFrames = Math.ceil((totalMs / 1000) * FPS);
    console.log(`Capturing ${totalFrames} exact frames (${(totalMs / 1000).toFixed(1)}s @ ${FPS}fps)...`);

    const tStart = Date.now();
    for (let f = 0; f < totalFrames; f += 1) {
      const tMs = (f / FPS) * 1000;
      await page.evaluate((ms) => {
        window.__renderAt(ms);
        return new Promise((r) => requestAnimationFrame(r));
      }, tMs);

      const { data } = await cdp.send('Page.captureScreenshot', {
        format: 'jpeg',
        quality: 94,
        fromSurface: true,
      });
      const buf = Buffer.from(data, 'base64');
      if (!ff.stdin.write(buf)) {
        await new Promise((r) => ff.stdin.once('drain', r));
      }

      if (f > 0 && f % 120 === 0) {
        const elapsed = ((Date.now() - tStart) / 1000).toFixed(1);
        console.log(`  rendered ${f}/${totalFrames} frames (${elapsed}s)`);
      }
    }

    ff.stdin.end();
    await context.close();
  } finally {
    await browser.close();
    server.close();
  }

  await ffDone;
  fs.copyFileSync(FINAL_MP4, PUBLIC_MP4);
  console.log(`Saved zero-lag ${FPS}fps MP4:\n - ${FINAL_MP4}\n - ${PUBLIC_MP4}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
