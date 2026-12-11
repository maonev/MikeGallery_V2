export interface MasonryItem {
  id: string | number;
  img: string;
  width?: number;
  height?: number;
  title?: string;
  description?: string;
  alt?: string;
  span?: number;
}

export type ExperienceTestimonial = {
  id: string;
  name: string;
  role: string;
  photoUrl: string;
  highlight: string;
  quote: string;
};

export type Experience = {
  id: string;
  slug: string;
  company: string;
  role: string;
  startYear: number;
  endYear: number | null;
  desc: string;
  imageUrls: MasonryItem[];
  testimonials: ExperienceTestimonial[];
};

export const EXPERIENCES: Experience[] = [
  // {
  //   id: "1",
  //   slug: "spotify",
  //   company: "Spotify",
  //   role: "Junior Front-end Developer",
  //   startYear: 2016,
  //   endYear: 2017,
  //   desc:
  //     "Web player and personalized discovery surfaces built for millions of daily listeners.\n\n" +
  //     "I helped wire up the front-end recommendation carousels for Discover Weekly and Daily Mix, translating audio-affinity scores from the recommendation algorithm into responsive, keyboard-accessible playlist rows.\n" +
  //     "Reworking how track artwork and queue states preloaded cut initial browse latency by 32% on lower-end browsers while keeping audio playback uninterrupted across route transitions.",
  //   imageUrls: [
  //     {
  //       id: "exp1-img1",
  //       img: "https://picsum.photos/id/1/1200/800",
  //       height: 600,
  //       alt: "Discover Weekly desktop web player interface",
  //       title: "Discover Weekly UI",
  //     },
  //     {
  //       id: "exp1-img2",
  //       img: "https://picsum.photos/id/26/1200/800",
  //       height: 450,
  //       alt: "Responsive playlist carousel layout",
  //       title: "Playlist Carousel",
  //     },
  //     {
  //       id: "exp1-img3",
  //       img: "https://picsum.photos/id/48/1200/800",
  //       height: 750,
  //       alt: "Audio queue state and track preloading architecture",
  //       title: "Queue State Sync",
  //       description: "Web Player Squad",
  //     },
  //     {
  //       id: "exp1-img4",
  //       img: "https://picsum.photos/id/60/1200/800",
  //       height: 500,
  //       alt: "Keyboard navigation accessibility focus states",
  //       title: "A11y Focus Ring",
  //     },
  //     {
  //       id: "exp1-img5",
  //       img: "https://picsum.photos/id/96/1200/800",
  //       height: 650,
  //       alt: "Daily Mix personalized cover grid",
  //       title: "Daily Mix Grid",
  //     },
  //     {
  //       id: "exp1-img6",
  //       img: "https://picsum.photos/id/119/1200/800",
  //       height: 450,
  //       alt: "Browser latency profiling flamegraph",
  //       title: "Latency Optimization",
  //     },
  //   ],
  //   testimonials: [
  //     {
  //       id: "t1",
  //       name: "Marcus Lindqvist",
  //       role: "Engineering Manager, Web Player",
  //       photoUrl: "https://i.pravatar.cc/600?img=11",
  //       highlight: "Fast learner with sharp UI instincts",
  //       quote:
  //         "Even as a junior developer, he picked up our internal playback state architecture in record time and consistently delivered smooth, accessible playlist interactions ahead of schedule.",
  //     },
  //     {
  //       id: "t2",
  //       name: "Astrid Solberg",
  //       role: "Senior Product Designer",
  //       photoUrl: "https://i.pravatar.cc/600?img=5",
  //       highlight: "Obsessed with micro-interactions and polish",
  //       quote:
  //         "Working with him on the desktop browse view was effortless. He caught subtle spacing and keyboard focus edge cases before they ever reached QA review.",
  //     },
  //   ],
  // },
  // {
  //   id: "2",
  //   slug: "airbnb",
  //   company: "Airbnb",
  //   role: "Front-end Developer",
  //   startYear: 2017,
  //   endYear: 2018,
  //   desc:
  //     "Interactive map search and multi-step booking flows for global stays.\n\n" +
  //     "I rebuilt the split-screen map pin clustering and date-range availability picker so travelers could pan across dense neighborhoods without dropping frames.\n" +
  //     "Introducing progressive image placeholders and smarter client-side caching lifted mobile web search-to-checkout conversion across international markets with spotty cellular connections.",
  //   imageUrls: [
  //     {
  //       id: "exp2-img1",
  //       img: "https://picsum.photos/id/101/1200/800",
  //       height: 550,
  //       alt: "Split-screen neighborhood map search view",
  //       title: "Map Pin Clustering",
  //     },
  //     {
  //       id: "exp2-img2",
  //       img: "https://picsum.photos/id/122/1200/800",
  //       height: 450,
  //       alt: "Interactive date-range availability calendar",
  //       title: "Availability Picker",
  //       description: "Guest Experience",
  //     },
  //     {
  //       id: "exp2-img3",
  //       img: "https://picsum.photos/id/145/1200/800",
  //       height: 700,
  //       alt: "Progressive blur-up listing gallery cards",
  //       title: "Progressive Placeholders",
  //     },
  //     {
  //       id: "exp2-img4",
  //       img: "https://picsum.photos/id/164/1200/800",
  //       height: 500,
  //       alt: "Mobile web checkout summary drawer",
  //       title: "Mobile Checkout Flow",
  //     },
  //     {
  //       id: "exp2-img5",
  //       img: "https://picsum.photos/id/175/1200/800",
  //       height: 600,
  //       alt: "Client-side search cache invalidation flow",
  //       title: "Smart Query Cache",
  //     },
  //     {
  //       id: "exp2-img6",
  //       img: "https://picsum.photos/id/188/1200/800",
  //       height: 450,
  //       alt: "Multi-currency pricing breakdown component",
  //       title: "Localized Pricing UI",
  //     },
  //   ],
  //   testimonials: [
  //     {
  //       id: "t1",
  //       name: "Elena Rostova",
  //       role: "Tech Lead, Guest Experience",
  //       photoUrl: "https://i.pravatar.cc/600?img=9",
  //       highlight: "Raised the bar on mobile web performance",
  //       quote:
  //         "He refactored our search map drawer and image lazy-loading pipeline, noticeably improving interaction responsiveness for travelers browsing on slower mobile networks.",
  //     },
  //     {
  //       id: "t2",
  //       name: "David Okafor",
  //       role: "Staff Front-end Engineer",
  //       photoUrl: "https://i.pravatar.cc/600?img=12",
  //       highlight: "Reliable collaborator across time zones",
  //       quote:
  //         "His pull requests were always clean, well-tested, and easy to review. He brought calm, structured problem-solving during our peak summer booking launch.",
  //     },
  //   ],
  // },
  // {
  //   id: "3",
  //   slug: "stripe",
  //   company: "Stripe",
  //   role: "UI Engineer",
  //   startYear: 2018,
  //   endYear: 2019,
  //   desc:
  //     "Embeddable payment elements and merchant billing dashboards built for zero-error financial workflows.\n\n" +
  //     "I engineered accessible card-input validation, dynamic currency formatting, and real-time webhook event inspectors used by thousands of SaaS founders daily.\n" +
  //     "Standardizing our focus-management and error-recovery patterns cut checkout abandonment on mobile browsers while keeping strict PCI-isolated iframe boundaries intact.",
  //   imageUrls: [
  //     {
  //       id: "exp3-img1",
  //       img: "https://picsum.photos/id/201/1200/800",
  //       height: 600,
  //       alt: "Embeddable credit card payment element",
  //       title: "Card Element UI",
  //     },
  //     {
  //       id: "exp3-img2",
  //       img: "https://picsum.photos/id/214/1200/800",
  //       height: 450,
  //       alt: "Real-time webhook payload log inspector",
  //       title: "Webhook Inspector",
  //     },
  //     {
  //       id: "exp3-img3",
  //       img: "https://picsum.photos/id/225/1200/800",
  //       height: 550,
  //       alt: "Dynamic multi-currency checkout formatter",
  //       title: "Currency Formatting",
  //     },
  //     {
  //       id: "exp3-img4",
  //       img: "https://picsum.photos/id/239/1200/800",
  //       height: 750,
  //       alt: "PCI-isolated iframe focus bridge architecture",
  //       title: "PCI Iframe Bridge",
  //       description: "Checkout & Elements",
  //     },
  //     {
  //       id: "exp3-img5",
  //       img: "https://picsum.photos/id/252/1200/800",
  //       height: 500,
  //       alt: "Merchant subscription billing analytics view",
  //       title: "Billing Dashboard",
  //     },
  //     {
  //       id: "exp3-img6",
  //       img: "https://picsum.photos/id/267/1200/800",
  //       height: 450,
  //       alt: "Inline form validation and error recovery states",
  //       title: "Error Recovery UX",
  //     },
  //   ],
  //   testimonials: [
  //     {
  //       id: "t1",
  //       name: "Claire Beaumont",
  //       role: "Design Systems Lead",
  //       photoUrl: "https://i.pravatar.cc/600?img=20",
  //       highlight: "Precision engineering for complex financial UI",
  //       quote:
  //         "Building checkout and dashboard components requires zero tolerance for visual bugs. He crafted rock-solid primitives that scaled cleanly across dozens of merchant workflows.",
  //     },
  //     {
  //       id: "t2",
  //       name: "Kenji Takahashi",
  //       role: "Senior Product Manager",
  //       photoUrl: "https://i.pravatar.cc/600?img=14",
  //       highlight: "Turned dense API docs into intuitive flows",
  //       quote:
  //         "He bridged the gap between technical documentation and interactive UI previews, helping developers integrate payment intents in half the usual time.",
  //     },
  //   ],
  // },
  // {
  //   id: "4",
  //   slug: "netflix",
  //   company: "Netflix",
  //   role: "Front-end Engineer",
  //   startYear: 2019,
  //   endYear: 2020,
  //   desc:
  //     "High-frame-rate title browsing and interactive trailer preview experiences across web and living-room devices.\n\n" +
  //     "I optimized the GPU-composited row virtualization and hover-to-play video preview pipeline so catalogs with hundreds of titles scrolled effortlessly on constrained hardware.\n" +
  //     "Partnering closely with the recommendation ranking team, I shipped multi-variant artwork A/B experiments that measurably lifted title click-through rates.",
  //   imageUrls: [
  //     {
  //       id: "exp4-img1",
  //       img: "https://picsum.photos/id/281/1200/800",
  //       height: 600,
  //       alt: "GPU-composited horizontal title carousel",
  //       title: "Row Virtualization",
  //       description: "TV & Web Playback",
  //     },
  //     {
  //       id: "exp4-img2",
  //       img: "https://picsum.photos/id/299/1200/800",
  //       height: 450,
  //       alt: "Hover-to-play inline trailer preview card",
  //       title: "Inline Trailer Preview",
  //     },
  //     {
  //       id: "exp4-img3",
  //       img: "https://picsum.photos/id/310/1200/800",
  //       height: 700,
  //       alt: "Personalized artwork A/B testing matrix",
  //       title: "Artwork A/B Testing",
  //     },
  //     {
  //       id: "exp4-img4",
  //       img: "https://picsum.photos/id/326/1200/800",
  //       height: 500,
  //       alt: "Spatial D-pad focus engine for smart TVs",
  //       title: "D-Pad Focus Engine",
  //     },
  //     {
  //       id: "exp4-img5",
  //       img: "https://picsum.photos/id/341/1200/800",
  //       height: 600,
  //       alt: "60fps frame timing profiler on low-end hardware",
  //       title: "60fps Frame Profiling",
  //     },
  //     {
  //       id: "exp4-img6",
  //       img: "https://picsum.photos/id/357/1200/800",
  //       height: 450,
  //       alt: "Adaptive bitrate thumbnail pre-fetcher",
  //       title: "Adaptive Prefetching",
  //     },
  //   ],
  //   testimonials: [
  //     {
  //       id: "t1",
  //       name: "Devon Brooks",
  //       role: "Director of UI Engineering",
  //       photoUrl: "https://i.pravatar.cc/600?img=33",
  //       highlight: "60fps animations on low-powered devices",
  //       quote:
  //         "He has a rare talent for profiling render bottlenecks. The title preview carousel he optimized ran butter-smooth even on older smart TVs and entry-level laptops.",
  //     },
  //     {
  //       id: "t2",
  //       name: "Maya Lin",
  //       role: "Senior A/B Experimentation Lead",
  //       photoUrl: "https://i.pravatar.cc/600?img=25",
  //       highlight: "Data-driven mindset with zero ego",
  //       quote:
  //         "We shipped over a dozen high-traffic discovery experiments together. He instrumented clean telemetry and iterated rapidly whenever user metrics pointed in a new direction.",
  //     },
  //   ],
  // },
  // {
  //   id: "5",
  //   slug: "vercel",
  //   company: "Vercel",
  //   role: "Software Engineer, Web",
  //   startYear: 2020,
  //   endYear: 2021,
  //   desc:
  //     "Real-time deployment dashboards, edge network logs, and preview collaboration workflows for front-end teams.\n\n" +
  //     "I built the virtualized streaming build-log viewer capable of rendering tens of thousands of terminal lines without freezing the browser main thread.\n" +
  //     "I also refined the domain configuration wizard and git-branch preview inspector, cutting average project setup time from 9 minutes down to under 2 minutes.",
  //   imageUrls: [
  //     {
  //       id: "exp5-img1",
  //       img: "https://picsum.photos/id/368/1200/800",
  //       height: 550,
  //       alt: "Virtualized streaming deployment build logs",
  //       title: "Streaming Build Logs",
  //     },
  //     {
  //       id: "exp5-img2",
  //       img: "https://picsum.photos/id/379/1200/800",
  //       height: 450,
  //       alt: "Custom domain DNS verification wizard",
  //       title: "Domain Setup Wizard",
  //     },
  //     {
  //       id: "exp5-img3",
  //       img: "https://picsum.photos/id/390/1200/800",
  //       height: 650,
  //       alt: "Git branch preview deployment toolbar",
  //       title: "Preview Inspector",
  //     },
  //     {
  //       id: "exp5-img4",
  //       img: "https://picsum.photos/id/401/1200/800",
  //       height: 500,
  //       alt: "Global edge network latency heatmap",
  //       title: "Edge Analytics View",
  //     },
  //     {
  //       id: "exp5-img5",
  //       img: "https://picsum.photos/id/412/1200/800",
  //       height: 750,
  //       alt: "Dark-mode project environment variable editor",
  //       title: "Env Variable Matrix",
  //       description: "Developer Experience",
  //     },
  //     {
  //       id: "exp5-img6",
  //       img: "https://picsum.photos/id/425/1200/800",
  //       height: 450,
  //       alt: "Zero-config framework preset selector",
  //       title: "Framework Presets",
  //     },
  //   ],
  //   testimonials: [
  //     {
  //       id: "t1",
  //       name: "Lucas Meyer",
  //       role: "Principal Developer Experience Engineer",
  //       photoUrl: "https://i.pravatar.cc/600?img=52",
  //       highlight: "Deep mastery of Next.js and edge rendering",
  //       quote:
  //         "He helped streamline our deployment logs and build analytics dashboard, turning real-time streaming output into an interface developers genuinely love using every day.",
  //     },
  //     {
  //       id: "t2",
  //       name: "Hannah Park",
  //       role: "Staff Product Designer",
  //       photoUrl: "https://i.pravatar.cc/600?img=32",
  //       highlight: "Minimalist aesthetic with maximum clarity",
  //       quote:
  //         "His sense for dark-mode contrast, typography, and keyboard-driven navigation elevated the entire project settings experience.",
  //     },
  //   ],
  // },
  // {
  //   id: "6",
  //   slug: "meta",
  //   company: "Meta",
  //   role: "Full-stack Developer",
  //   startYear: 2021,
  //   endYear: 2022,
  //   desc:
  //     "Creator monetization analytics and cross-platform publishing tools operating at global social scale.\n\n" +
  //     "I designed end-to-end GraphQL resolvers and React data-fetching boundaries that consolidated payout breakdowns, audience retention curves, and content scheduling into one unified studio.\n" +
  //     "Introducing optimistic mutations and batched query deduplication cut redundant server round-trips by 40% during peak creator upload windows.",
  //   imageUrls: [
  //     {
  //       id: "exp6-img1",
  //       img: "https://picsum.photos/id/433/1200/800",
  //       height: 600,
  //       alt: "Unified creator monetization payout studio",
  //       title: "Monetization Studio",
  //     },
  //     {
  //       id: "exp6-img2",
  //       img: "https://picsum.photos/id/445/1200/800",
  //       height: 450,
  //       alt: "Audience retention drop-off curve chart",
  //       title: "Retention Analytics",
  //     },
  //     {
  //       id: "exp6-img3",
  //       img: "https://picsum.photos/id/456/1200/800",
  //       height: 700,
  //       alt: "Batched GraphQL resolver query deduplication",
  //       title: "GraphQL Batching",
  //       description: "Creator Tools",
  //     },
  //     {
  //       id: "exp6-img4",
  //       img: "https://picsum.photos/id/469/1200/800",
  //       height: 500,
  //       alt: "Cross-platform video publishing calendar",
  //       title: "Publishing Scheduler",
  //     },
  //     {
  //       id: "exp6-img5",
  //       img: "https://picsum.photos/id/478/1200/800",
  //       height: 600,
  //       alt: "Optimistic UI state mutation queue",
  //       title: "Optimistic Mutations",
  //     },
  //     {
  //       id: "exp6-img6",
  //       img: "https://picsum.photos/id/490/1200/800",
  //       height: 450,
  //       alt: "Multi-account role permission matrix",
  //       title: "Studio Access Control",
  //     },
  //   ],
  //   testimonials: [
  //     {
  //       id: "t1",
  //       name: "Tariq Al-Mansoor",
  //       role: "Engineering Manager, Creator Tools",
  //       photoUrl: "https://i.pravatar.cc/600?img=59",
  //       highlight: "Seamless execution from GraphQL to React",
  //       quote:
  //         "Transitioning into full-stack ownership at massive scale isn't easy, yet he effortlessly owned end-to-end delivery for our creator monetization insights suite.",
  //     },
  //     {
  //       id: "t2",
  //       name: "Sophie Laurent",
  //       role: "Product Lead",
  //       photoUrl: "https://i.pravatar.cc/600?img=44",
  //       highlight: "Solves ambiguous problems with clarity",
  //       quote:
  //         "Whenever requirements were still evolving, he built rapid interactive prototypes that aligned engineering and design stakeholders within days.",
  //     },
  //   ],
  // },
  // {
  //   id: "7",
  //   slug: "microsoft",
  //   company: "Microsoft",
  //   role: "Software Engineer II",
  //   startYear: 2022,
  //   endYear: 2023,
  //   desc:
  //     "Real-time collaborative document canvases and enterprise workspace governance for cloud productivity suites.\n\n" +
  //     "I contributed to conflict-free state synchronization and granular role-based permission controls across shared team workspaces.\n" +
  //     "Auditing our TypeScript strictness rules and shared component boundaries eliminated an entire class of multi-tab session bugs while achieving full WCAG 2.1 AA compliance.",
  //   imageUrls: [
  //     {
  //       id: "exp7-img1",
  //       img: "https://picsum.photos/id/503/1200/800",
  //       height: 550,
  //       alt: "Multiplayer cursor presence on collaborative canvas",
  //       title: "Live Cursor Presence",
  //     },
  //     {
  //       id: "exp7-img2",
  //       img: "https://picsum.photos/id/515/1200/800",
  //       height: 450,
  //       alt: "Conflict-free replicated state sync engine",
  //       title: "CRDT State Sync",
  //     },
  //     {
  //       id: "exp7-img3",
  //       img: "https://picsum.photos/id/528/1200/800",
  //       height: 650,
  //       alt: "Enterprise tenant RBAC permission modal",
  //       title: "Tenant Governance",
  //     },
  //     {
  //       id: "exp7-img4",
  //       img: "https://picsum.photos/id/539/1200/800",
  //       height: 500,
  //       alt: "WCAG 2.1 AA high-contrast theme audit",
  //       title: "WCAG 2.1 AA Audit",
  //     },
  //     {
  //       id: "exp7-img5",
  //       img: "https://picsum.photos/id/551/1200/800",
  //       height: 600,
  //       alt: "Multi-tab IndexedDB session lock coordinator",
  //       title: "Multi-Tab Sync",
  //     },
  //     {
  //       id: "exp7-img6",
  //       img: "https://picsum.photos/id/563/1200/800",
  //       height: 750,
  //       alt: "Modular TypeScript workspace shell",
  //       title: "Workspace Shell",
  //       description: "Cloud Productivity",
  //     },
  //   ],
  //   testimonials: [
  //     {
  //       id: "t1",
  //       name: "Nathaniel Reed",
  //       role: "Principal Software Architect",
  //       photoUrl: "https://i.pravatar.cc/600?img=60",
  //       highlight: "Enterprise-grade reliability and clean TypeScript",
  //       quote:
  //         "His architectural rigor around type safety, accessibility compliance, and modular state management set a strong precedent across our collaborative web workspace team.",
  //     },
  //     {
  //       id: "t2",
  //       name: "Priya Nair",
  //       role: "Senior Program Manager",
  //       photoUrl: "https://i.pravatar.cc/600?img=47",
  //       highlight: "Dependable anchor during major releases",
  //       quote:
  //         "He consistently anticipated edge cases in multi-tenant permissions and delivered polished features without a single regression on release day.",
  //     },
  //   ],
  // },
  // {
  //   id: "8",
  //   slug: "google",
  //   company: "Google",
  //   role: "Senior Front-end Engineer",
  //   startYear: 2023,
  //   endYear: 2024,
  //   desc:
  //     "Cloud infrastructure consoles, IAM policy visualizers, and high-density resource monitors.\n\n" +
  //     "I led a front-end architecture overhaul that split monolithic console bundles into route-level lazy modules, trimming initial JavaScript payloads by over 35%.\n" +
  //     "I also designed a keyboard-first command palette and live query filter bar that helped DevOps engineers diagnose cluster anomalies in seconds.",
  //   imageUrls: [
  //     {
  //       id: "exp8-img1",
  //       img: "https://picsum.photos/id/575/1200/800",
  //       height: 600,
  //       alt: "Interactive IAM policy inheritance graph",
  //       title: "IAM Policy Visualizer",
  //     },
  //     {
  //       id: "exp8-img2",
  //       img: "https://picsum.photos/id/588/1200/800",
  //       height: 450,
  //       alt: "Keyboard-first cloud console command palette",
  //       title: "Command Palette",
  //       description: "Cloud Console",
  //     },
  //     {
  //       id: "exp8-img3",
  //       img: "https://picsum.photos/id/599/1200/800",
  //       height: 700,
  //       alt: "Route-level code splitting bundle treemap",
  //       title: "Bundle Code-Splitting",
  //     },
  //     {
  //       id: "exp8-img4",
  //       img: "https://picsum.photos/id/610/1200/800",
  //       height: 500,
  //       alt: "Live structured query filter bar for cluster logs",
  //       title: "Query Filter Bar",
  //     },
  //     {
  //       id: "exp8-img5",
  //       img: "https://picsum.photos/id/622/1200/800",
  //       height: 600,
  //       alt: "High-density Kubernetes node health table",
  //       title: "Cluster Health Grid",
  //     },
  //     {
  //       id: "exp8-img6",
  //       img: "https://picsum.photos/id/635/1200/800",
  //       height: 450,
  //       alt: "Core Web Vitals telemetry monitoring dashboard",
  //       title: "Core Web Vitals",
  //     },
  //   ],
  //   testimonials: [
  //     {
  //       id: "t1",
  //       name: "Daniel Cho",
  //       role: "Staff Software Engineer, Cloud Console",
  //       photoUrl: "https://i.pravatar.cc/600?img=68",
  //       highlight: "Cut bundle size and boosted Core Web Vitals",
  //       quote:
  //         "He led a critical front-end performance initiative that trimmed initial JavaScript payloads by over 35% while mentoring newer engineers on modern rendering patterns.",
  //     },
  //     {
  //       id: "t2",
  //       name: "Camila Morales",
  //       role: "UX Research & Design Lead",
  //       photoUrl: "https://i.pravatar.cc/600?img=49",
  //       highlight: "Champion for inclusive, accessible design",
  //       quote:
  //         "He treated keyboard navigation and screen-reader ergonomics as first-class citizens, making complex cloud configuration workflows approachable for everyone.",
  //     },
  //   ],
  // },
  {
    id: "9",
    slug: "nvidia",
    company: "NVIDIA",
    role: "Senior Full-stack Engineer",
    startYear: 2024,
    endYear: 2025,
    desc:
      "GPU cluster telemetry portals and model-inference benchmarking workspaces for AI infrastructure teams.\n\n" +
      "I architected WebSocket aggregation services and canvas-accelerated time-series charts capable of streaming thousands of hardware utilization metrics per second without UI stutter.\n" +
      "Still refining a few multi-node topology views for massive clusters, but engineers can now spot thermal throttling and VRAM bottlenecks in real time.",
    imageUrls: [
      {
        id: "exp9-img1",
        img: "https://picsum.photos/id/646/1200/800",
        height: 550,
        alt: "Canvas-accelerated real-time GPU VRAM chart",
        title: "Canvas Telemetry",
      },
      {
        id: "exp9-img2",
        img: "https://picsum.photos/id/658/1200/800",
        height: 450,
        alt: "Multi-node NVLink interconnect topology map",
        title: "Cluster Topology",
      },
      {
        id: "exp9-img3",
        img: "https://picsum.photos/id/669/1200/800",
        height: 650,
        alt: "Model inference throughput benchmark comparison",
        title: "Inference Benchmarks",
      },
      {
        id: "exp9-img4",
        img: "https://picsum.photos/id/680/1200/800",
        height: 750,
        alt: "High-frequency WebSocket metric stream aggregator",
        title: "WebSocket Aggregator",
        description: "AI Developer Portal",
      },
      {
        id: "exp9-img5",
        img: "https://picsum.photos/id/692/1200/800",
        height: 500,
        alt: "Thermal throttling alert timeline inspector",
        title: "Thermal Diagnostics",
      },
      {
        id: "exp9-img6",
        img: "https://picsum.photos/id/704/1200/800",
        height: 450,
        alt: "Distributed training job queue scheduler",
        title: "Job Queue Monitor",
      },
    ],
    testimonials: [
      {
        id: "t1",
        name: "Vikram Patel",
        role: "Engineering Manager, AI Developer Portal",
        photoUrl: "https://i.pravatar.cc/600?img=53",
        highlight: "Built high-throughput telemetry dashboards",
        quote:
          "He architected real-time GPU cluster monitoring views capable of streaming thousands of metrics per second without dropping a single frame in the browser.",
      },
      {
        id: "t2",
        name: "Rachel Lindholm",
        role: "Senior Technical Product Manager",
        photoUrl: "https://i.pravatar.cc/600?img=41",
        highlight: "Bridges deep infrastructure with crisp UX",
        quote:
          "Few engineers can design scalable backend APIs in the morning and refine subtle Framer Motion transitions in the afternoon—he does both at an elite level.",
      },
    ],
  },
  {
    id: "10",
    slug: "openai",
    company: "OpenAI",
    role: "Staff Full-stack Engineer",
    startYear: 2025,
    endYear: null,
    desc:
      "Low-latency conversational interfaces, tool-calling sandboxes, and API developer playgrounds.\n\n" +
      "I lead end-to-end architecture for streaming token pipelines, incremental markdown/code-block rendering, and resilient session state recovery across web and desktop clients.\n" +
      "Working directly alongside research and product teams, I turn experimental reasoning and multimodal capabilities into calm, responsive interfaces used by millions daily.",
    imageUrls: [
      {
        id: "exp10-img1",
        img: "https://picsum.photos/id/715/1200/800",
        height: 600,
        alt: "Incremental streaming markdown and code renderer",
        title: "Streaming Renderer",
        description: "Applied Web Engineering",
      },
      {
        id: "exp10-img2",
        img: "https://picsum.photos/id/728/1200/800",
        height: 450,
        alt: "Interactive function and tool-calling sandbox",
        title: "Tool-Calling Sandbox",
      },
      {
        id: "exp10-img3",
        img: "https://picsum.photos/id/739/1200/800",
        height: 700,
        alt: "API developer prompt playground and token counter",
        title: "Prompt Playground",
      },
      {
        id: "exp10-img4",
        img: "https://picsum.photos/id/755/1200/800",
        height: 500,
        alt: "Multimodal file and canvas side-by-side workspace",
        title: "Multimodal Canvas",
      },
      {
        id: "exp10-img5",
        img: "https://picsum.photos/id/768/1200/800",
        height: 600,
        alt: "Resilient SSE stream reconnection state machine",
        title: "Stream Recovery",
      },
      {
        id: "exp10-img6",
        img: "https://picsum.photos/id/780/1200/800",
        height: 450,
        alt: "Collapsible chain-of-thought reasoning trace UI",
        title: "Reasoning Trace UI",
      },
    ],
    testimonials: [
      {
        id: "t1",
        name: "Jordan Vance",
        role: "Head of Applied Web Engineering",
        photoUrl: "https://i.pravatar.cc/600?img=57",
        highlight: "Sets the technical vision for real-time AI UX",
        quote:
          "From streaming token rendering to resilient API orchestration, his systems thinking enables our product teams to ship groundbreaking interactive experiences at blistering speed.",
      },
      {
        id: "t2",
        name: "Nadia Kowalski",
        role: "Staff Product Designer",
        photoUrl: "https://i.pravatar.cc/600?img=36",
        highlight: "Turns frontier models into effortless tools",
        quote:
          "He has an extraordinary eye for simplicity. No matter how complex the underlying model pipeline is, the interface he ships feels immediate, calm, and intuitive.",
      },
    ],
  },
];
