// ============================================================================
// WEDDING INVITATION CONFIGURATION
// Edit any text, names, dates, venues, events, or photos below to customize
// the entire interactive invitation and exported video walkthrough.
// ============================================================================

export const weddingConfig = {
  // Cover & Curtain Reveal
  cover: {
    tapPrompt: 'TAP TO OPEN',
    subNote: 'Wedding Invitation',
    backgroundImage: './assets/cover-botanical.png',
  },

  // Hero Couple Details
  hero: {
    eyebrow: "We're getting married",
    backgroundImage: './assets/hero-garden.png',
    groom: {
      firstName: 'Aarav',
      parents: 'Son of Mr. & Mrs. Sharma',
      credentials: 'B.Tech, MBA',
      profession: 'Product Architect',
    },
    bride: {
      firstName: 'Meera',
      parents: 'Daughter of Mr. & Mrs. Kapoor',
      credentials: 'MBBS, M.D',
      profession: 'Pediatrician',
    },
    welcomeMessage:
      'We are honored to welcome you to the Wedding ceremony of Aarav & Meera. As they begin their journey together in faith and love, we thank you for being part of this blessed occasion.',
  },

  // Scratch-to-Reveal Date Card
  saveTheDate: {
    scratchPrompt: 'Scratch to Reveal',
    revealedHeading: 'Our forever begins',
    label: 'Save the date',
    dateDisplay: 'February 14, 2027',
    dayDisplay: 'Sunday',
    timeDisplay: '6:00 PM',
    // ISO date for live countdown & .ics calendar export
    isoDateTime: '2027-02-14T18:00:00',
    isoEndDateTime: '2027-02-14T23:00:00',
    buttonText: 'SAVE THE DATE',
    calendarTitle: 'Aarav & Meera Wedding Ceremony',
    calendarDescription: 'Join us in celebrating the wedding of Aarav & Meera.',
  },

  // Photo Gallery Carousel
  gallery: [
    {
      src: './assets/gallery-1.png',
      caption: 'Sunlit vows beneath the roses',
    },
    {
      src: './assets/gallery-2.png',
      caption: 'Two hearts, one timeless promise',
    },
    {
      src: './assets/gallery-3.png',
      caption: 'An evening of warmth and celebration',
    },
  ],

  // Countdown Section
  countdown: {
    heading: 'Counting Down to Forever',
  },

  // Program Timeline
  timeline: {
    heading: 'Program Timeline',
    items: [
      {
        title: 'Guest Arrival',
        dateTime: 'Feb 14, 2027, 10:00 AM',
        note: 'We welcome you ♥',
      },
      {
        title: 'Wedding Ceremony',
        dateTime: 'Feb 14, 2027, 11:30 AM',
        note: 'Your presence means a lot',
      },
      {
        title: 'Grand Reception',
        dateTime: 'Feb 14, 2027, 7:30 PM',
        note: 'Dinner, music & celebration',
      },
    ],
  },

  // Venue & Map
  venue: {
    heading: 'Venue',
    name: 'Grand Palace Hall',
    address: 'City Centre, Udaipur',
    mapsUrl: 'https://maps.google.com/?q=City+Palace+Udaipur',
    coordinatesLabel: '24.5764° N, 73.6835° E',
  },

  // Dress Code
  dressCode: {
    heading: 'Dress Code',
    women: {
      title: 'Women',
      description: 'Elegant formal attire in pastel & champagne tones',
    },
    men: {
      title: 'Men',
      description: 'Suit or traditional formal wear',
    },
  },

  // Pre-Wedding Events
  preWedding: {
    heading: 'Pre-Wedding Events',
    events: [
      {
        title: 'Mehendi',
        dateTime: 'Feb 12, 2027, 4:30 PM',
        location: "At Bride's Residence",
      },
      {
        title: 'Haldi',
        dateTime: 'Feb 13, 2027, 11:00 AM',
        location: "At Groom's Courtyard",
      },
      {
        title: 'Sangeet Night',
        dateTime: 'Feb 13, 2027, 7:30 PM',
        location: 'Royal Garden Pavilion',
      },
    ],
  },

  // Logistics & Gifts
  infoCards: [
    {
      id: 'transport',
      icon: 'bus',
      heading: 'Transportation',
      text: 'Shuttle service will be available from the city center to the venue. Pick up point: Central Courtyard at 3:30 PM.',
    },
    {
      id: 'accommodation',
      icon: 'hotel',
      heading: 'Accommodation',
      text: 'Special rates at The Grand Palace Hotel (5 min from venue). Use code WEDDING2027 when booking.',
    },
    {
      id: 'gifts',
      icon: 'gift',
      heading: 'Gifts',
      text: 'Your love, blessings, and presence on this special day is the greatest gift we could ever ask for.',
    },
  ],

  // RSVP Section
  rsvp: {
    heading: 'RSVP',
    namePlaceholder: 'Your full name',
    emailPlaceholder: 'you@example.com',
    messagePlaceholder: 'Write your wishes...',
    submitText: 'Send RSVP',
    confirmedTitle: 'Thank you for your response!',
    confirmedNote: 'We cannot wait to celebrate this joyous occasion with you.',
  },

  // Audio track (replace ./assets/romantic-theme.wav with any MP3 if desired)
  audio: {
    src: './assets/romantic-theme.wav',
    enabledByDefault: true,
  },
};
