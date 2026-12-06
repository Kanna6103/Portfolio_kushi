export interface PhotoItem {
  id: string;
  title: string;
  category: "Editorial" | "Portrait" | "Commercial" | "Street & Travel";
  client: string;
  year: string;
  image: string;
  exif: string;
  aspect: "landscape" | "portrait" | "square";
}

export interface VideoItem {
  id: string;
  title: string;
  category: "Commercial" | "Brand Story" | "Music Video" | "Documentary";
  client: string;
  year: string;
  thumbnail: string;
  duration: string;
  role: string;
  videoUrl: string;
  description: string;
}

export interface ShortContentItem {
  id: string;
  title: string;
  platform: "Instagram Reel" | "TikTok" | "YouTube Shorts";
  views: string;
  likes: string;
  thumbnail: string;
  brand: string;
  tag: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  timeline: string;
}

export const PORTFOLIO_DATA = {
  creator: {
    name: "Riya Sharma",
    preferredName: "Riya",
    tagline: "Photographer • Videographer • Video Editor • Content Creator",
    tag: "#RIYA_SHARMA",
    year: "2025",
    bio: "Director of Photography, Visual Editor, and Digital Creator crafting high-impact cinematic films, mood-driven portraits, and viral digital media for global brands and visionary artists.",
    availability: "Available for Worldwide Commissions & Freelance",
    location: "Available Worldwide",
    experienceYears: "7+",
    completedProjects: "160+",
    totalReach: "28M+",
    awardsWon: "14",
    education: [
      {
        degree: "Bachelor of Engineering in Computer Science Engineering",
        institution: "Christ University",
        year: "2021-2025",
      },
      {
        degree: "Master of Business Administration",
        institution: "Christ University",
        year: "2025 - 2027",
      },
    ],
  },
  socials: [
    { name: "Facebook", key: "facebook", handle: "nour.eldeen", url: "https://facebook.com" },
    { name: "Instagram", key: "instagram", handle: "@nour_eldeen", url: "https://instagram.com" },
    { name: "Behance", key: "behance", handle: "behance.net/noureldeen", url: "https://behance.net" },
    { name: "X", key: "x", handle: "@nour_eldeen", url: "https://x.com" },
    { name: "Pinterest", key: "pinterest", handle: "pinterest.com/noureldeen", url: "https://pinterest.com" },
  ],
  roles: [
    "Photographer",
    "Videographer",
    "Video Editor & Colorist",
    "Content Creator",
    "Freelancer",
  ],
  photos: [
    {
      id: "p1",
      title: "Neon Horizon: Urban Nightscape",
      category: "Street & Travel",
      client: "Tokyo Stories",
      year: "2025",
      image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1400&q=80",
      exif: "Sony FX3 • 24mm f/1.4 GM • 1/80s • ISO 1600",
      aspect: "landscape",
    },
    {
      id: "p2",
      title: "Sculpted Violet Shadows",
      category: "Editorial",
      client: "Maison Nocturne",
      year: "2025",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
      exif: "Hasselblad X2D 100C • 80mm f/1.9 • 1/250s • ISO 64",
      aspect: "portrait",
    },
    {
      id: "p3",
      title: "Solitude in Kyoto",
      category: "Street & Travel",
      client: "Wanderlust Magazine",
      year: "2025",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=80",
      exif: "Sony A7R V • 35mm f/1.4 GM • 1/500s • ISO 100",
      aspect: "landscape",
    },
    {
      id: "p4",
      title: "Kinetic Chrono Campaign",
      category: "Commercial",
      client: "Vanguard Horology",
      year: "2025",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
      exif: "Sony A7R V • 90mm Macro f/2.8 • 1/160s • ISO 100",
      aspect: "square",
    },
    {
      id: "p5",
      title: "The Silent Maestro",
      category: "Portrait",
      client: "Symphony Editorial",
      year: "2025",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80",
      exif: "Leica SL2 • 50mm Summilux f/1.4 • 1/400s • ISO 200",
      aspect: "portrait",
    },
    {
      id: "p6",
      title: "Desert Serenade",
      category: "Editorial",
      client: "Nomad Atelier",
      year: "2025",
      image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80",
      exif: "Sony A7 IV • 85mm f/1.4 • 1/1000s • ISO 100",
      aspect: "portrait",
    },
    {
      id: "p7",
      title: "Cybernetic Reflections",
      category: "Commercial",
      client: "Studio Architettura",
      year: "2025",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80",
      exif: "Sony FX6 • 16-35mm f/2.8 GM • 1/250s • ISO 160",
      aspect: "landscape",
    },
    {
      id: "p8",
      title: "Gaze in Monochrome",
      category: "Portrait",
      client: "Personal Series",
      year: "2025",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
      exif: "Sony A7S III • 50mm f/1.2 GM • 1/640s • ISO 125",
      aspect: "square",
    },
  ] as PhotoItem[],
  videos: [
    {
      id: "v1",
      title: "Nocturne: Autumn/Winter Brand Film",
      category: "Commercial",
      client: "Nordic Atelier",
      year: "2025",
      thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80",
      duration: "02:14",
      role: "Director, DP & Lead Colorist",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "An evocative seasonal launch film shot with anamorphic lenses and graded in DaVinci Resolve Studio with a rich neon purple split tone.",
    },
    {
      id: "v2",
      title: "Echoes in the Mist (Official Music Video)",
      category: "Music Video",
      client: "Artist: KAIROS / Sub Pop",
      year: "2025",
      thumbnail: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80",
      duration: "03:45",
      role: "Director of Photography & Editor",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Atmospheric, 16mm film emulation combined with dynamic purple lens flares to create a haunting visual journey.",
    },
    {
      id: "v3",
      title: "The Artisan's Discipline: Watchmaker Documentary",
      category: "Documentary",
      client: "Horology International",
      year: "2025",
      thumbnail: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80",
      duration: "05:12",
      role: "DP, Editor & Sound Designer",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Intimate macro cinematography capturing micro-mechanics at 120fps with bespoke dark foley sound design.",
    },
    {
      id: "v4",
      title: "Hyperdrive Electric: Global Reveal",
      category: "Commercial",
      client: "Aether Motors",
      year: "2025",
      thumbnail: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80",
      duration: "01:30",
      role: "Colorist & Motion Designer",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "High-octane commercial pacing with dynamic 3D transitions and a cyberpunk violet color grade.",
    },
  ] as VideoItem[],
  shorts: [
    {
      id: "s1",
      title: "5 Golden Hour & Neon Framing Secrets",
      platform: "Instagram Reel",
      views: "3.8M",
      likes: "320K",
      thumbnail: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
      brand: "Canon Global Partner",
      tag: "Educational / Viral",
    },
    {
      id: "s2",
      title: "Night Street Cinematography in Rain",
      platform: "TikTok",
      views: "6.2M",
      likes: "740K",
      thumbnail: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
      brand: "Sony Alpha Ambassador",
      tag: "POV Film / Trending",
    },
    {
      id: "s3",
      title: "DaVinci Resolve: Purple Neon Split Toning",
      platform: "YouTube Shorts",
      views: "1.6M",
      likes: "145K",
      thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80",
      brand: "Colorist Breakdown",
      tag: "Post-Production",
    },
    {
      id: "s4",
      title: "Behind The Scenes: Commercial Shoot",
      platform: "Instagram Reel",
      views: "2.5M",
      likes: "210K",
      thumbnail: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
      brand: "Vanguard Horology",
      tag: "BTS / Commercial",
    },
  ] as ShortContentItem[],
  services: [
    {
      number: "01",
      title: "Cinematography & Directing",
      subtitle: "Commercials, Brand Stories & Music Videos",
      description: "Full-scale visual production from concept treatment and lighting to on-set camera operation with high-end cinema packages.",
      deliverables: ["Full 4K/6K Cinema Master Files", "Social Cutdowns (9:16 & 1:1)", "Behind-The-Scenes Package", "Raw B-Roll License"],
      timeline: "2-4 Weeks",
    },
    {
      number: "02",
      title: "Commercial & Editorial Photography",
      subtitle: "Campaigns, Lookbooks & High-Fashion Portraits",
      description: "Art-directed photo sessions tailored for billboards, covers, digital ads, and luxury fashion with cinematic moody lighting.",
      deliverables: ["High-Res Retouched TIFFs & JPEGs", "Full Commercial Usage Rights", "Custom LUT Color Matching", "Web-Optimized Assets"],
      timeline: "1-2 Weeks",
    },
    {
      number: "03",
      title: "Post-Production & Color Grading",
      subtitle: "DaVinci Resolve Studio & Premiere Pro",
      description: "Master-level color grading, film emulation, pacing, sound design, and subtitle synchronization for directors, agencies, and creators.",
      deliverables: ["ACES / Rec.709 Master Grades", "Stereo / 5.1 Mixed Audio", "DCP / Broadcast Delivery", "Project Archive Files"],
      timeline: "3-7 Days",
    },
    {
      number: "04",
      title: "Content Creation & Brand Partnerships",
      subtitle: "Short-Form Video & Multi-Platform Strategy",
      description: "Authentic, high-engagement vertical storytelling for tech, lifestyle, and camera brands looking to reach millions of viewers.",
      deliverables: ["Dedicated UGC / Sponsored Reels", "Story Integrations & Link-in-Bio", "High-Resolution Product Stills", "Detailed Analytics Report"],
      timeline: "1-2 Weeks",
    },
  ] as ServiceItem[],
  gear: {
    cameras: [
      { name: "Sony FX6 Cinema Line", role: "Primary A-Cam (Full Frame 4K 120p)" },
      { name: "Sony FX3 & A7S III", role: "B-Cam & Low-Light Run-and-Gun" },
      { name: "Hasselblad X2D 100C", role: "Medium Format Studio Photography" },
    ],
    lenses: [
      { name: "Sony G Master 24-70mm f/2.8 II", role: "All-Round Commercial Workhorse" },
      { name: "Sony G Master 50mm f/1.2", role: "Ultra-Creamy Portrait Prime" },
      { name: "Sirui 35mm & 50mm Full-Frame Anamorphic", role: "Cinematic Widescreen Character" },
      { name: "Sony G Master 70-200mm f/2.8 OSS II", role: "Compression & Telephoto Depth" },
    ],
    postSuite: [
      { name: "DaVinci Resolve Studio & Color Panel", role: "Hardware Grading & ACES Pipeline" },
      { name: "Apple M3 Max 128GB Workstation", role: "Instant 6K/8K Real-Time Playback" },
      { name: "EIZO ColorEdge Calibrated Monitor", role: "100% Rec.709 & DCI-P3 Color Accuracy" },
    ],
  },
  colorGradeDemo: {
    title: "Cinematic Color Science",
    subtitle: "RAW S-Log3 to Moody Violet & Teal Film Grade",
    description: "Slide left and right to inspect the transition from raw, uncorrected log profile to finished cinematic split-toning with rich shadows and balanced highlights.",
    rawImage: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1400&q=80",
    gradedImage: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1400&q=80",
  },
  testimonials: [
    {
      quote: "Nour's visual eye is singular. From the first mood board to final color delivery, the film elevated our campaign far beyond our expectations. Pure artistry.",
      client: "Elena Rostova",
      title: "Global Creative Director, Nordic Atelier",
      project: "Autumn/Winter Campaign",
    },
    {
      quote: "Working with Nour on our commercial was seamless. Fast turnaround, incredible color grading, and an instinctive understanding of how light should evoke emotion.",
      client: "Marcus Vance",
      title: "Head of Marketing, Vanguard Horology",
      project: "Kinetic Chrono Launch",
    },
    {
      quote: "As a creator, Nour brings immense technical mastery to short-form content. Our partnership Reel hit 4.5M+ impressions organically with insane conversion.",
      client: "Sofia Chen",
      title: "Brand Partnerships Lead, Apex Creator Network",
      project: "Creator Series Collaboration",
    },
  ],
  brands: [
    "Sony Alpha",
    "Canon",
    "DaVinci Resolve",
    "Vogue",
    "Nomad Goods",
    "Wanderlust",
    "Red Bull Media",
    "PolarPro",
  ],
};
