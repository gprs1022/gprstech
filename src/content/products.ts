// =============================================================================
// VEYOMINT — PRODUCTS CONTENT COLLECTION
// Centralized data for all games, apps & digital products.
// Each product auto-generates: detail page, privacy policy page, support page.
// =============================================================================

// ─── Types ────────────────────────────────────────────────────────────────────

export type ProductCategory = 'game' | 'utility' | 'tool' | 'creative';
export type ProductStatus = 'live' | 'beta' | 'coming-soon' | 'discontinued';
export type Platform = 'android' | 'ios' | 'web';

export interface ThirdParty {
  name: string;
  purpose: string;
  privacyUrl: string;
}

export interface ProductPrivacy {
  effectiveDate: string;       // ISO date, e.g. "2026-09-11"
  dataCollected: string[];     // empty array = zero data collected
  thirdParties: ThirdParty[];  // e.g. AdMob, Firebase
  retentionPolicy: string;
  deletionInstructions: string;
  contactEmail: string;
  lastReviewed: string;
  coppaCompliant: boolean;     // true = show Children's Privacy section
  gdprCompliant: boolean;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface Product {
  id: string;               // URL slug — e.g. "balloon-kingdom"
  name: string;
  packageName?: string;     // e.g. "com.gprstech.ballonpop"
  tagline: string;
  shortDescription: string;
  description: string;
  category: ProductCategory;
  status: ProductStatus;
  platforms: Platform[];
  icon: string;             // path under /public/products/:id/
  screenshots: string[];
  featureGraphic?: string;  // Google Play banner 1024×500
  trailerUrl?: string;      // YouTube embed src
  playStoreUrl?: string;
  appStoreUrl?: string;
  webAppUrl?: string;
  version?: string;
  lastUpdated: string;
  features: string[];
  privacyPolicy: ProductPrivacy;
  faq?: ProductFAQ[];
  supportEmail: string;
  relatedProducts?: string[]; // array of product ids
  publishedAt: string;
  isPublished: boolean;
}

// ─── Helper Functions ─────────────────────────────────────────────────────────

export const getPublishedProducts = (): Product[] =>
  PRODUCTS.filter((p) => p.isPublished);

export const getProductById = (id: string): Product | undefined =>
  PRODUCTS.find((p) => p.id === id);

export const getPublishedProductById = (id: string): Product | undefined =>
  PRODUCTS.find((p) => p.id === id && p.isPublished);

export const getProductsByCategory = (cat: ProductCategory): Product[] =>
  PRODUCTS.filter((p) => p.isPublished && p.category === cat);

export const getRelatedProducts = (product: Product): Product[] =>
  (product.relatedProducts ?? [])
    .map((id) => getPublishedProductById(id))
    .filter((p): p is Product => p !== undefined);

// ─── Product Data ─────────────────────────────────────────────────────────────

export const PRODUCTS: Product[] = [

  // ══════════════════════════════════════════════════════════════════════════
  // 1. BALLOON KINGDOM: POP & LEARN ✅ (Live — fully researched)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'balloon-kingdom',
    name: 'Balloon Kingdom: Pop & Learn',
    packageName: 'com.gprstech.ballonpop',
    tagline: 'Where Little Fingers Pop, Learn & Smile!',
    shortDescription:
      'Safe, COPPA-compliant educational balloon-popping game for toddlers and preschoolers — 100% offline, zero ads tracking.',
    description:
      'Balloon Kingdom is the safe, sensory-friendly, and educational balloon-popping adventure designed specifically for toddlers and preschoolers. Pop colorful balloons to learn ABCs, 123s, colors, and phonics — completely offline, with gentle chimes, a puppy companion named Barnaby, and not a single piece of personal data collected. Built under Google Play Designed for Families and COPPA guidelines.',
    category: 'game',
    status: 'live',
    platforms: ['android'],
    icon: '/products/balloon-kingdom/icon.png',
    screenshots: [
      '/products/balloon-kingdom/screenshot-1.png',
      '/products/balloon-kingdom/screenshot-2.png',
      '/products/balloon-kingdom/screenshot-3.png',
      '/products/balloon-kingdom/screenshot-4.png',
    ],
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.gprstech.ballonpop',
    lastUpdated: '2026-09-11',
    features: [
      '🛡️ 100% Kid Safe — COPPA & Google Play Families compliant',
      '🔒 Zero personal data collection — nothing leaves the device',
      '✈️ 100% Offline — works fully in Airplane Mode',
      '🔤 ABCs & Phonics — 26 interactive letter levels with phonetic audio',
      '🔢 123s & Counting — numbers 1–20 with sequential challenges',
      '🎨 Colors & Shapes — 8 rainbow colors + geometric shape recognition',
      '🧘 Sensory & Calm Mode — no timers, no game over, zero pressure',
      '🔒 Math-gated parental controls — parents stay in control',
      '🌍 6 magical worlds with 120+ levels',
      '🐶 Barnaby the puppy companion throughout the journey',
    ],
    privacyPolicy: {
      effectiveDate: '2026-09-11',
      dataCollected: [],   // ZERO — no PII, no device IDs, no location, no microphone
      thirdParties: [],    // no third-party SDKs that collect data
      retentionPolicy:
        'All game progress is stored exclusively on-device using Android SharedPreferences. No data is transmitted to any server, third party, or cloud service at any time.',
      deletionInstructions:
        'Option 1: Open the app → tap the Parent Shield icon → solve the math equation → tap "Reset Progress". Option 2: Go to Android Settings → Apps → Balloon Kingdom: Pop & Learn → Storage → Clear Storage / Clear Data.',
      contactEmail: 'gprspradeep@gmail.com',
      lastReviewed: '2026-09-11',
      coppaCompliant: true,
      gdprCompliant: true,
    },
    faq: [
      {
        question: 'Is Balloon Kingdom safe for toddlers?',
        answer:
          'Yes. Built under Google Play Designed for Families and fully COPPA compliant. Zero personal data is collected, all ads are G-rated family-safe with no behavioral profiling, and all external links are placed behind a Math Gate that only an adult can solve.',
      },
      {
        question: 'Does the game work without internet?',
        answer:
          'Yes. All game content is bundled inside the app. Balloon Kingdom works fully in Airplane Mode — no Wi-Fi or mobile data is needed to play.',
      },
      {
        question: 'Are there in-app purchases?',
        answer:
          'No pay-to-win mechanics. All companions, worlds, and themes unlock by earning stars through play. There are no hidden purchases.',
      },
      {
        question: 'How do parents access settings?',
        answer:
          'Tap the Parent Shield icon on the main screen. Solve the age-appropriate math equation to open the Parent Dashboard where you can manage progress, accessibility options, and reset data.',
      },
      {
        question: 'What is Sensory & Calm mode?',
        answer:
          'A no-timer, no-score, no-failure floating balloon mode with gentle ambient chimes. Designed for sensory-sensitive and neurodiverse learners who benefit from open-ended, non-pressured play.',
      },
      {
        question: 'What age group is the game designed for?',
        answer:
          'Primarily ages 2–6 (toddlers and preschoolers). Sensory & Calm mode suits younger toddlers (1–3) while ABC, 123, and Color modes are designed for preschoolers (3–6).',
      },
      {
        question: 'How do I delete all game data?',
        answer:
          'Inside the app: Parent Shield → math gate → Reset Progress. Or: Android Settings → Apps → Balloon Kingdom → Storage → Clear Data.',
      },
    ],
    supportEmail: 'gprspradeep@gmail.com',
    relatedProducts: ['kagazgo', 'block-puzzle', 'road-rush'],
    publishedAt: '2026-09-11',
    isPublished: true,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // 2. BLOCK PUZZLE: GROW TREES ✅ (Live / Staged)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'block-puzzle',
    name: 'Block Puzzle: Grow Trees',
    packageName: 'com.gprstech.blockpuzzle',
    tagline: 'Small Moves. Big Fun. Clear Lines & Grow Your Garden!',
    shortDescription:
      'Relaxing wooden block puzzle game. Clear lines, earn seeds, plant vibrant flowers, and bloom your dream garden 100% offline.',
    description:
      'Block Puzzle: Grow Trees blends timeless block-fitting puzzle mechanics with a relaxing garden-building journey. Fit wooden and jewel blocks into the grid, clear full rows and columns to harvest Garden Seeds, and nurture blooming flowers and thriving trees. With a stress-free zen mode, gentle nature soundscapes, no pressure timers, and complete offline capability, it is the ultimate brain-relaxing experience for puzzle enthusiasts of all ages.',
    category: 'game',
    status: 'live',
    platforms: ['android'],
    icon: '/products/block-puzzle/icon.png',
    screenshots: [
      '/products/block-puzzle/screenshot-2.png',
      '/products/block-puzzle/screenshot-3.png',
      '/products/block-puzzle/screenshot-4.png',
      '/products/block-puzzle/screenshot-1.png',
    ],
    featureGraphic: '/products/block-puzzle/feature-graphic.png',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.gprstech.blockpuzzle',
    lastUpdated: '2026-09-25',
    features: [
      '🌱 Garden Bloom Mode — Harvest seeds by clearing lines to grow blooming flowers and lush trees',
      '🪵 Timeless Grid Mechanics — Intuitive drag-and-drop block placement on a handcrafted wooden grid',
      '🧘 No Timers, Zero Pressure — Play at your own pace with zen acoustic soundscapes',
      '✨ Combo Multipliers — Clear multiple lines simultaneously for massive seed rewards',
      '✈️ 100% Offline Play — No Wi-Fi or mobile data needed; enjoy anywhere, anytime',
      '🧠 Brain Training & Relaxation — Sharpens spatial awareness and strategic thinking',
      '🎨 Soothing Nature Aesthetics — Lush forest backgrounds with tactile block drop haptics',
    ],
    privacyPolicy: {
      effectiveDate: '2026-09-20',
      dataCollected: [],
      thirdParties: [
        {
          name: 'Google Mobile Ads (AdMob)',
          purpose: 'Family-safe banner and rewarded video ads with personalized ad consent toggles',
          privacyUrl: 'https://policies.google.com/technologies/ads',
        },
        {
          name: 'Google Play Services',
          purpose: 'Optional cloud save sync, achievements, and core Android runtime services',
          privacyUrl: 'https://policies.google.com/privacy',
        },
      ],
      retentionPolicy:
        'All gameplay data, puzzle scores, and garden progress are retained exclusively on your mobile device via Android SharedPreferences. No personal profiles, passwords, or tracking records are stored on remote servers.',
      deletionInstructions:
        'To erase all game progress, high scores, and unlocked gardens, open Android Settings > Apps > Block Puzzle: Grow Trees > Storage > Clear Storage / Clear Data. This immediately wipes all local records.',
      contactEmail: 'gprspradeep@gmail.com',
      lastReviewed: '2026-09-27',
      coppaCompliant: false,
      gdprCompliant: true,
    },
    faq: [
      {
        question: 'How do I earn seeds to grow my garden?',
        answer:
          'Every full horizontal or vertical line cleared gives you 3 Garden Seeds. Clearing multiple lines simultaneously gives bonus seeds that accelerate your tree and flower growth!',
      },
      {
        question: 'Can I play Block Puzzle offline?',
        answer:
          'Yes! The entire game, including all puzzle grids and garden progression, is completely playable offline in Airplane Mode without any internet connection.',
      },
      {
        question: 'Are there any timers or time limits?',
        answer:
          'No! Block Puzzle: Grow Trees is designed as a relaxing, meditative puzzle. Take as much time as you need to plan your moves.',
      },
      {
        question: 'How do I reset my game progress?',
        answer:
          'You can reset your progress either through the in-game Settings menu or via Android Settings > Apps > Block Puzzle: Grow Trees > Storage > Clear Data.',
      },
      {
        question: 'Are ads intrusive?',
        answer:
          'No, ads are kept unobtrusive to maintain a calming experience. Rewarded videos are strictly optional and only play if you choose to watch them for bonus boosts.',
      },
    ],
    supportEmail: 'gprspradeep@gmail.com',
    relatedProducts: ['kagazgo', 'balloon-kingdom', 'road-rush'],
    publishedAt: '2026-09-25',
    isPublished: true,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // 3. ROAD RUSH: RIDE DELHI NCR ✅ (Live / Staged)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'road-rush',
    name: 'Road Rush: Ride Delhi NCR',
    packageName: 'com.gprstech.roadrush',
    tagline: 'Explore • Race • Compete • Upgrade across Delhi, Noida & Gurugram!',
    shortDescription:
      'High-speed highway racing game through iconic Delhi NCR landmarks. Race AI drivers, conquer 20 challenges, and unlock superbikes and hypercars.',
    description:
      'Road Rush: Ride Delhi NCR puts you in the driver seat for high-octane street and highway racing across the National Capital Region. Race down the wide lanes of the Noida-Greater Noida Expressway, weave through Cyber City Gurugram traffic, and zoom past India Gate and the illuminated Signature Bridge. Featuring 20 tactical challenge missions, intense CPU rival duels, an adrenaline-pumping Endless highway mode, and a deep garage upgrade system for motorcycles and supercars.',
    category: 'game',
    status: 'live',
    platforms: ['android'],
    icon: '/products/road-rush/icon.png',
    screenshots: [
      '/products/road-rush/screenshot-3.png',
      '/products/road-rush/screenshot-4.png',
      '/products/road-rush/screenshot-5.png',
      '/products/road-rush/screenshot-1.png',
      '/products/road-rush/screenshot-2.png',
    ],
    featureGraphic: '/products/road-rush/feature-graphic.png',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.gprstech.roadrush',
    lastUpdated: '2026-09-25',
    features: [
      '🏎️ Iconic NCR Landmarks — Race past India Gate, Signature Bridge, Delhi Metro, and Cyber Hub Gurugram',
      '🏁 3 Thrilling Modes — 20 Mission Challenges, Rival CPU Duels, and Endless Highway Traffic Riding',
      '🏍️ Superbikes & Hypercars — Unlock, tune, and customize high-performance motorcycles and exotic cars',
      '⚡ Nitro Boost & Drift Handling — Master drift corners and trigger nitro for blisteringly fast overtaking',
      '🌧️ Dynamic Weather & Lighting — Realistic neon night reflections, wet asphalt physics, and sunset drives',
      '🕹️ Intuitive Controls — Customizable tilt steering, on-screen touch buttons, and haptic rumble',
      '✈️ Offline Play — Race CPU challenges and endless highway without an active internet connection',
    ],
    privacyPolicy: {
      effectiveDate: '2026-09-20',
      dataCollected: [],
      thirdParties: [
        {
          name: 'Google Mobile Ads (AdMob)',
          purpose: 'Non-disruptive banner ads and optional rewarded video ads for in-game garage rewards',
          privacyUrl: 'https://policies.google.com/technologies/ads',
        },
        {
          name: 'Google Play Games Services',
          purpose: 'Optional cloud leaderboard achievements and profile sync',
          privacyUrl: 'https://policies.google.com/privacy',
        },
      ],
      retentionPolicy:
        'Garage unlocks, stage progression, and vehicle modifications are saved locally to your device storage. Diagnostic logs generated during unexpected crashes are automatically scrubbed and deleted after 90 days.',
      deletionInstructions:
        'You can delete all saved vehicles, coins, and records at any time by going to Android Settings > Apps > Road Rush: Ride Delhi NCR > Storage > Clear Storage / Clear Data.',
      contactEmail: 'gprspradeep@gmail.com',
      lastReviewed: '2026-09-27',
      coppaCompliant: false,
      gdprCompliant: true,
    },
    faq: [
      {
        question: 'What game modes are available in Road Rush?',
        answer:
          'Road Rush includes three distinct game modes: 20 Challenges (progressive checkpoint missions), Race vs CPU (head-to-head duels against competitive AI racers), and Endless Race (survival traffic riding where you aim for the highest distance score).',
      },
      {
        question: 'Can I play Road Rush without internet access?',
        answer:
          'Yes! All tracks, challenges, and garage upgrades are accessible 100% offline. An internet connection is only needed if you choose to watch rewarded videos for bonus coins.',
      },
      {
        question: 'What vehicles can I drive?',
        answer:
          'You can unlock and customize high-speed sports bikes, touring motorcycles, street racers, and exotic supercars in your Garage with custom colorways and performance upgrades.',
      },
      {
        question: 'How do I control my vehicle?',
        answer:
          'You can switch between Gyroscope (tilt device to steer) and on-screen Touch buttons in the Settings menu at any time.',
      },
      {
        question: 'How do I reset my progress or coins?',
        answer:
          'Go to Android Settings > Apps > Road Rush: Ride Delhi NCR > Storage > Clear Data. This restores the game to a fresh installation state.',
      },
    ],
    supportEmail: 'gprspradeep@gmail.com',
    relatedProducts: ['kagazgo', 'balloon-kingdom', 'block-puzzle'],
    publishedAt: '2026-09-25',
    isPublished: true,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // 4. KAGAZGO: PDF SCANNER & DOCUMENT MANAGER ✅ (Live / Compliant)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'kagazgo',
    name: 'KagazGo: PDF Scanner & Tools',
    packageName: 'com.gprstech.kagazgo',
    tagline: 'Scan. Save. Share. — Smart On-Device PDF Scanner & Tools',
    shortDescription:
      'Fast, 100% on-device document scanner & PDF utility app. Auto-edge detection, ID Card mode, KYC watermarking, and Exact-KB PDF compression.',
    description:
      'KagazGo is a fast, lightweight, and 100% on-device document scanner and PDF utility manager developed by Veyomint. Turn your smartphone into a secure pocket scanner: digitize documents with Google ML Kit auto-edge detection, capture two-sided ID cards (Aadhaar & PAN) onto a single page, stamp anti-fraud KYC watermarks, compress PDFs to exact KB thresholds for official recruitment portals, and merge files without ever transmitting your sensitive records to external cloud servers.',
    category: 'utility',
    status: 'live',
    platforms: ['android'],
    icon: '/products/kagazgo/icon.png',
    screenshots: [
      '/products/kagazgo/screenshot-1.png',
      '/products/kagazgo/screenshot-2.png',
      '/products/kagazgo/screenshot-3.png',
    ],
    featureGraphic: '/products/kagazgo/feature-graphic.png',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.gprstech.kagazgo',
    version: '1.0.0',
    lastUpdated: '2026-11-04',
    features: [
      '📄 High-Resolution Auto-Edge Scanner — Real-time camera detection, perspective rectification, and smart document contrast filters',
      '🪪 ID Card Mode — Scan front & back of Aadhaar, PAN, or driving licenses directly into 1 single organized document',
      '📉 Exact-KB PDF Compress — Compress PDF files to precise thresholds (<100 KB, <200 KB) for government and exam portals',
      '🛡️ KYC Anti-Fraud Watermark — Stamp customizable verification watermarks across your documents to prevent fraud & misuse',
      '📑 Merge PDFs & Multi-Page Scan — Combine multiple scanned documents or pages into high-clarity PDF files with reordering',
      '🖼️ Gallery to PDF — Convert existing receipts, bills, notes, and photos from your device gallery into professional PDFs',
      '🔒 100% On-Device Privacy — Sandboxed local storage; no cloud uploads, no account registration or phone number required',
      '⚡ Google ML Kit Powered — Lightning-fast computer vision running entirely on-device with zero server latency',
    ],
    privacyPolicy: {
      effectiveDate: '2026-11-04',
      dataCollected: [], // 100% On-Device - Zero data collection
      thirdParties: [
        {
          name: 'Google Mobile Ads (AdMob)',
          purpose: 'Banner and interstitial advertisement delivery to maintain free access for all users',
          privacyUrl: 'https://policies.google.com/technologies/ads',
        },
        {
          name: 'Google ML Kit',
          purpose: 'On-device machine learning inference for document boundary detection and auto-cropping (runs 100% locally)',
          privacyUrl: 'https://policies.google.com/privacy',
        },
      ],
      retentionPolicy:
        'All scanned documents, images, and created PDFs are stored strictly within the app private sandboxed storage on your device. We do not transmit, copy, or upload your documents to any cloud server.',
      deletionInstructions:
        'You can delete any document directly from within KagazGo. To remove all data and cache completely, navigate to Android Settings > Apps > KagazGo > Storage > Clear Storage / Clear Data.',
      contactEmail: 'contact@gprstech.com',
      lastReviewed: '2026-11-04',
      coppaCompliant: false,
      gdprCompliant: true,
    },
    faq: [
      {
        question: 'Are my scanned documents or photos uploaded to any server?',
        answer:
          'No! KagazGo is built on a 100% on-device architecture. Everything you scan, edit, crop, and convert to PDF is processed and stored locally on your device. Nothing leaves your phone.',
      },
      {
        question: 'How does Exact-KB Compress work?',
        answer:
          'Exact-KB Compress optimizes images and internal PDF streams to meet file size limits (like <100 KB or <200 KB) required by government recruitment portals, university applications, and visa submission forms without sacrificing readability.',
      },
      {
        question: 'What is ID Card Mode?',
        answer:
          'ID Card Mode lets you scan both the front and back sides of identity cards (Aadhaar, PAN Card, Voter ID, Driver License) and automatically aligns them side-by-side on a single A4 page ready for printing or submission.',
      },
      {
        question: 'Why does KagazGo request Camera and Storage permissions?',
        answer:
          'The Camera permission is strictly required to take photographs of physical documents for edge detection. Storage/Media permission is needed to import existing photos from your gallery and save created PDFs to your phone.',
      },
      {
        question: 'Does KagazGo work without an internet connection?',
        answer:
          'Yes. All document scanning, filtering, watermarking, compressing, and PDF conversion tools work completely offline in Airplane Mode without any active network connection.',
      },
      {
        question: 'How can I reach support for KagazGo?',
        answer:
          'You can contact the Veyomint support team anytime at contact@gprstech.com or gprspradeep@gmail.com for inquiries or assistance.',
      },
    ],
    supportEmail: 'contact@gprstech.com',
    relatedProducts: ['balloon-kingdom', 'block-puzzle', 'road-rush'],
    publishedAt: '2026-11-04',
    isPublished: true,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // 5. ZINGQR: QR SCANNER & UPI MAKER ✅ (Live / Compliant)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'zingqr',
    name: 'ZingQR: QR Scanner & UPI Maker',
    packageName: 'com.gprstech.zingqr',
    tagline: 'Scan Fast. Make UPI & Vibe QRs.',
    shortDescription:
      'Fast, 100% on-device QR & barcode scanner and custom QR generator. Create UPI payment standees, Wi-Fi, social, and vibe QRs in English & Hindi.',
    description:
      'ZingQR is a fast, privacy-first QR code and barcode scanner, creator, and UPI payment QR maker developed by Veyomint. Scan any QR code or barcode instantly using your camera with 1x/2x zoom, flash, batch scanning, or directly from saved gallery photos. Create custom QR codes for UPI shop counters and "Pay My Chai" standees, Wi-Fi networks, WhatsApp, Instagram, YouTube, Spotify, X, and links — with full support for English and हिंदी (Hindi) and System/Light/Dark themes, all running locally on your device.',
    category: 'utility',
    status: 'live',
    platforms: ['android'],
    icon: '/products/zingqr/icon.jpg',
    screenshots: [
      '/products/zingqr/screenshot-4.jpg',
      '/products/zingqr/screenshot-1.jpg',
      '/products/zingqr/screenshot-3.jpg',
      '/products/zingqr/screenshot-2.jpg',
    ],
    featureGraphic: '/products/zingqr/feature-graphic.jpg',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.gprstech.zingqr',
    version: '1.0.0',
    lastUpdated: '2026-12-20',
    features: [
      '📷 Fast Camera & Photo Scanner — Scan QR codes and barcodes in real time with 1x/2x zoom, flash toggle, batch mode, or directly from saved gallery photos',
      '💳 UPI Payment & Shop Standee QRs — Generate ready-to-print UPI payment QR codes and "Pay My Chai" or shop counter standees in seconds',
      '✨ Vibe & Social QR Templates — Create styled QR codes for Insta Bio Cards, WhatsApp, YouTube, Instagram, Viber, X (Twitter), Spotify, Wi-Fi, and web links',
      '🌐 Bilingual English & हिंदी Support — Switch seamlessly between English and Hindi directly inside Settings',
      '🎨 System, Light & Dark Themes — Customize how ZingQR looks on your device with optional scan beep sound and haptic vibration',
      '🔒 100% On-Device Privacy — Scan history and generated QR codes stay locally on your phone with zero account sign-up or cloud uploads',
    ],
    privacyPolicy: {
      effectiveDate: '2026-12-20',
      dataCollected: [], // 100% On-Device - Zero personal data collection
      thirdParties: [
        {
          name: 'Google Mobile Ads (AdMob)',
          purpose: 'Banner and interstitial advertisement delivery to keep ZingQR free for all users',
          privacyUrl: 'https://policies.google.com/technologies/ads',
        },
        {
          name: 'Google ML Kit',
          purpose: 'On-device barcode and QR code recognition running 100% locally without uploading camera frames',
          privacyUrl: 'https://policies.google.com/privacy',
        },
      ],
      retentionPolicy:
        'All scanned QR/barcode history, saved templates, and generated QR codes are stored strictly in local device storage. ZingQR does not transmit, copy, or upload your scans, UPI IDs, or generated QR codes to any external server.',
      deletionInstructions:
        'You can clear individual items or your scan history directly inside ZingQR. To remove all local data and preferences completely, go to Android Settings > Apps > ZingQR > Storage > Clear Storage / Clear Data.',
      contactEmail: 'contact@gprstech.com',
      lastReviewed: '2026-12-20',
      coppaCompliant: false,
      gdprCompliant: true,
    },
    faq: [
      {
        question: 'Are my scanned QR codes, barcodes, or UPI details uploaded to any server?',
        answer:
          'No! ZingQR processes all camera scanning, gallery image decoding, and QR code generation 100% on your device. Your scan history, Wi-Fi passwords, and UPI IDs never leave your phone.',
      },
      {
        question: 'Can I scan a QR code from a saved screenshot or photo?',
        answer:
          'Yes. Tap the gallery/photo icon on the Scan screen to open any saved image from your device and decode QR codes or barcodes instantly.',
      },
      {
        question: 'How do UPI Payment QRs and Shop Standees work?',
        answer:
          'Choose a UPI template such as "Pay My Chai" or "Shop Standee" in the Create tab, enter your UPI ID and display name, and ZingQR generates a standard UPI QR code ready to display on screen or print for your counter.',
      },
      {
        question: 'Why does ZingQR request Camera and Storage/Media permissions?',
        answer:
          'Camera permission is used strictly to scan live QR codes and barcodes. Storage/Media permission is only used when you choose to scan from a saved photo or save a generated QR image to your device.',
      },
      {
        question: 'Does ZingQR support Hindi and Dark Mode?',
        answer:
          'Yes! Open the Settings tab to switch between English and हिंदी (Hindi), choose System, Light, or Dark theme, and toggle scan beep sound or haptic vibration.',
      },
      {
        question: 'How can I reach support for ZingQR?',
        answer:
          'You can contact the Veyomint support team anytime at contact@gprstech.com or gprspradeep@gmail.com for questions or assistance.',
      },
    ],
    supportEmail: 'contact@gprstech.com',
    relatedProducts: ['kagazgo', 'balloon-kingdom', 'block-puzzle'],
    publishedAt: '2026-12-20',
    isPublished: true,
  },
];
