import math
import os
import struct
import wave


def generate_romantic_theme(output_path: str, duration_sec: float = 28.0, sample_rate: int = 44100):
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    num_samples = int(duration_sec * sample_rate)

    chords = [
        [174.61, 220.00, 261.63, 329.63, 440.00, 523.25],  # Fmaj7
        [146.83, 220.00, 261.63, 329.63, 392.00, 440.00],  # Dm9
        [116.54, 174.61, 220.00, 293.66, 349.23, 440.00],  # Bbmaj7
        [130.81, 196.00, 261.63, 329.63, 392.00, 523.25],  # C6/9
    ]

    events = []
    bar_len = 2.8
    total_bars = int(duration_sec / bar_len)

    melody_patterns = [
        [5, 3, 4, 2, 5, 4, 3, 1],
        [4, 2, 5, 3, 4, 3, 2, 0],
        [5, 4, 3, 2, 4, 5, 3, 1],
        [4, 3, 5, 2, 4, 3, 2, 1],
    ]

    for bar in range(total_bars):
        chord = chords[bar % len(chords)]
        t0 = bar * bar_len
        events.append((t0, chord[0], 2.6, 0.24, 0.0))
        events.append((t0 + 1.4, chord[1], 1.7, 0.14, -0.15))

        pattern = melody_patterns[bar % len(melody_patterns)]
        step = bar_len / len(pattern)
        for i, idx in enumerate(pattern):
            freq = chord[idx % len(chord)]
            pan = -0.25 if i % 2 == 0 else 0.25
            events.append((t0 + i * step, freq, 1.3, 0.15 if i % 2 == 0 else 0.11, pan))

    left = [0.0] * num_samples
    right = [0.0] * num_samples

    for start_t, freq, decay, amp, pan in events:
        start_idx = int(start_t * sample_rate)
        len_idx = int((decay * 2.4) * sample_rate)
        end_idx = min(num_samples, start_idx + len_idx)
        attack_samples = max(1, int(0.018 * sample_rate))
        two_pi_f = 2.0 * math.pi * freq
        l_gain = 0.5 * (1.0 - pan)
        r_gain = 0.5 * (1.0 + pan)

        for n in range(start_idx, end_idx):
            dt = (n - start_idx) / sample_rate
            env = math.exp(-dt / decay)
            if (n - start_idx) < attack_samples:
                env *= (n - start_idx) / attack_samples
            val = (
                0.72 * math.sin(two_pi_f * dt)
                + 0.20 * math.sin(2.0 * two_pi_f * dt) * math.exp(-dt * 1.8)
                + 0.08 * math.sin(3.0 * two_pi_f * dt) * math.exp(-dt * 3.0)
            ) * amp * env
            left[n] += val * l_gain
            right[n] += val * r_gain

    fade_samples = int(1.0 * sample_rate)
    for i in range(fade_samples):
        g = i / fade_samples
        left[i] *= g
        right[i] *= g
        left[num_samples - 1 - i] *= g
        right[num_samples - 1 - i] *= g

    peak = max(1e-6, max(max(abs(x) for x in left), max(abs(x) for x in right)))
    scale = 0.80 / peak

    with wave.open(output_path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        frames = bytearray()
        for l_val, r_val in zip(left, right):
            ls = int(max(-1.0, min(1.0, l_val * scale)) * 32767)
            rs = int(max(-1.0, min(1.0, r_val * scale)) * 32767)
            frames.extend(struct.pack("<hh", ls, rs))
        wf.writeframes(bytes(frames))


if __name__ == "__main__":
    generate_romantic_theme("d:/Rohit Chintawar/wedding memo/public/assets/romantic-theme.wav")
    print("Generated 44.1kHz stereo romantic-theme.wav")
