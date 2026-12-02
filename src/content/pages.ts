export const siteOrigin = "https://jacobjbeal.com";

export const pages = {
  home: {
    path: "/",
    title: "Jacob Beal | Software Engineer",
    description: "Jacob Beal is a software engineer and computer science graduate student in Logan, Utah. Explore his software projects, engineering experience, and computer vision research.",
    shareTitle: "Jacob Beal | Software Engineer",
    shareDescription: "Co-founder and sole engineer of MyBreakPoint. See my software projects, engineering experience, and computer vision research.",
    image: "/og.jpg",
    imageAlt: "Jacob Beal's portrait alongside his name and title, software engineer",
    type: "profile",
  },
  mybreakpoint: {
    path: "/work/mybreakpoint/",
    title: "MyBreakPoint Engineering Case Study | Jacob Beal",
    description: "How Jacob Beal built offline scoring, score correction, and live scorecards for MyBreakPoint.",
    shareTitle: "MyBreakPoint | Scoring Without a Signal",
    shareDescription: "How I built offline scoring for MyBreakPoint, from correcting a point on the phone to syncing the updated score for spectators.",
    image: "/img/social/mybreakpoint.jpg",
    imageAlt: "MyBreakPoint's iOS scoring interface beside the title Scoring a match without a signal",
    type: "article",
  },
  "craft-down-under": {
    path: "/work/craft-down-under/",
    title: "Craft Down Under Contract Case Study | Jacob Beal",
    description: "How Jacob Beal automated support triage, staff routing, and ban appeals for a modded Minecraft network.",
    shareTitle: "Craft Down Under | Support Automation",
    shareDescription: "How I automated ticket triage, staff routing, and ban appeals for Craft Down Under, reducing staff support workload by an estimated 75%.",
    image: "/img/social/craft-down-under.jpg",
    imageAlt: "Craft Down Under case study showing an estimated 75% reduction in staff support workload",
    type: "article",
  },
} as const;

export type PageId = keyof typeof pages;
type Page = (typeof pages)[PageId];

export function pageMetadata(page: Page) {
  const canonical = siteOrigin + page.path;
  const image = siteOrigin + page.image;

  return {
    title: page.title,
    canonical,
    tags: [
      ["name", "description", page.description],
      ["property", "og:type", page.type],
      ["property", "og:site_name", "Jacob Beal"],
      ["property", "og:locale", "en_US"],
      ["property", "og:title", page.shareTitle],
      ["property", "og:description", page.shareDescription],
      ["property", "og:url", canonical],
      ["property", "og:image", image],
      ["property", "og:image:type", "image/jpeg"],
      ["property", "og:image:width", "1200"],
      ["property", "og:image:height", "630"],
      ["property", "og:image:alt", page.imageAlt],
      ["name", "twitter:card", "summary_large_image"],
      ["name", "twitter:title", page.shareTitle],
      ["name", "twitter:description", page.shareDescription],
      ["name", "twitter:image", image],
      ["name", "twitter:image:alt", page.imageAlt],
    ] as const,
  };
}
