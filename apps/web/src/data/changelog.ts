export interface ChangelogEntry {
  id: string;
  date: string;
  badge: string;
  title: string;
  tags: string[];
  image?: { src: string; alt: string };
  highlights: { lead: string; text: string }[];
  details?: { title: string; items: string[] }[];
}

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    id: "1",
    date: "2026-06-30",
    badge: "2.1",
    title: "Release 2.1: Project detail pages",
    tags: ["Feature", "Performance"],
    image: {
      src: "https://picsum.photos/id/180/1600/900",
      alt: "Project detail page",
    },
    // dont need to lead
    highlights: [
      {
        lead: "Project detail",
        text: "with story sections and a photo gallery",
      },
      { lead: "Lightbox preview", text: "for every documentation photo" },
      { lead: "Previous and next", text: "navigation between projects" },
    ],
    details: [
      {
        title: "Features",
        items: [
          "Sections are rendered from data, so adding one needs no code change",
        ],
      },
      {
        title: "Bug Fixes",
        items: ["Active menu item no longer stays on Home inside detail pages"],
      },
    ],
  },
  {
    id: "2",
    date: "2026-06-15",
    badge: "1.2",
    title: "A cleaner navbar and footer",
    tags: ["Interface"],
    image: {
      src: "https://picsum.photos/id/160/1600/900",
      alt: "Navbar on scroll",
    },
    highlights: [
      { lead: "Navbar", text: "turns into a glass bar after scrolling" },
      { lead: "Footer", text: "aligned to the same grid as the content" },
    ],
    details: [
      {
        title: "Bug Fixes",
        items: ["Hero link area no longer extends past the button"],
      },
    ],
  },
];
