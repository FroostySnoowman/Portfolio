import { pages } from "./pages";

export const profile = {
  name: "Jacob Beal",
  role: "Software engineer",
  location: "Logan, Utah",
  email: "jacob.j.beal@icloud.com",
  links: {
    github: "https://github.com/FroostySnoowman",
    linkedin: "https://www.linkedin.com/in/jacobjbeal/",
    research: "https://github.com/FroostySnoowman/mybreakpoint-vision-research",
    report: "/research/beal-2026-tennis-vision-report.pdf",
    cv: "/jacob-beal-cv.pdf",
    resume: "/jacob-beal-resume.pdf",
  },
  summary:
    "I build software. I'm the co-founder and sole engineer of MyBreakPoint, a racket sports app, and a computer science master's student at Utah State University.",
};

export type Result = { value: number; decimals: number; suffix: string; label: string; detail: string };

export const research = {
  title: "Computer vision for amateur tennis video",
  venue: "Independent technical report · November 2026",
  summary:
    "A phone propped on a fence can record a whole tennis match. The ball is only a few pixels wide, and much of the footage is players walking between points. I trained models that run on the phone to track the ball, map the court, and find the points worth watching.",
  results: [
    { value: 87.9, decimals: 1, suffix: "%", label: "of ball locations within 8 px", detail: "218 of 248 visible-ball frames from 7 held-out videos" },
    { value: 92, decimals: 0, suffix: "%", label: "of points kept whole", detail: "4-fold cross-validation on 42 videos, with decoding tuned outside the fold being scored" },
    { value: 61.9, decimals: 1, suffix: "%", label: "of court fits within 15 cm", detail: "359 frames from 10 phone videos also used for checkpoint selection" },
  ] satisfies Result[],
  models: [
    {
      key: "ball",
      name: "Ball tracking",
      line: "A TrackNet-style network looks at five frames at once. A simple tracker then picks the ball out of its candidates instead of trusting the highest-scoring spot in each frame.",
    },
    {
      key: "court",
      name: "Court calibration",
      line: "Finds 14 points on the court lines, fits a homography to a court measured in meters, and holds back ball positions until the court is locked.",
    },
    {
      key: "points",
      name: "Point segmentation",
      line: "A temporal convolutional network reads ball, motion and audio features and marks where each point starts and ends in a full match.",
    },
  ],
  rigor: [
    {
      title: "A leaky validation split",
      body: "My first split picked overlapping video windows at random, so nearly every validation window had a near copy in training. Splitting by whole clips and videos fixed it, and the scores dropped to ones that meant something.",
    },
    {
      title: "Tuning on the scored fold",
      body: "My headline point result chose its decoding settings on the same predictions it was scored on. Choosing them on three folds and scoring the fourth took it from 94.2% to 91.9%.",
    },
    {
      title: "Reading the wrong frame",
      body: "Rounding to the millisecond made one scoring script read the frame after each label. With labels matched to the nearest frame, it agrees with the full pipeline: 218 of 248.",
    },
    {
      title: "Ideas that didn't help",
      body: "Distilling a bigger model, averaging models, smoothing tracks and training on compressed video. Heavy compression is still a real weakness.",
    },
  ],
};

export const thesis = {
  title: "Forecasting solar flares and solar energetic particle events",
  advisor: "Prof. Shah Hamdi",
  status: "Planned M.S. thesis",
  body: "Machine learning on NASA and NOAA time series to forecast solar flares and solar energetic particle events.",
};

type School = { degree: string; when: string; detail: string };

export const education: School[] = [
  {
    degree: "M.S. Computer Science, thesis track",
    when: "Expected Apr 2027",
    detail: "GPA 4.00 on completed coursework",
  },
  {
    degree: "B.S. Computer Science",
    when: "Apr 2026",
    detail: "GPA 3.93, summa cum laude, College of Science Dean's List twice",
  },
];

export type Role = { org: string; title: string; when: string; body: string; caseStudy?: string };

export const craftDownUnder = {
  org: "Craft Down Under",
  title: "Lead Software Developer · Part-time contract",
  when: "Feb 2023–present",
  body: "I lead backend development for a modded Minecraft network with a community of over 300,000 people. Automating ticket triage and routing, along with processing ban appeals, cut staff support workload by about 75%.",
  caseStudy: pages["craft-down-under"].path,
} satisfies Role;

export const experience: Role[] = [
  {
    org: "Amazon Ads",
    title: "Software Development Engineer Intern",
    when: "Jun–Aug 2026",
    body: "Added campaign-level randomized experiments to the ad bidder. I precomputed assignments so the bidder could look them up in memory, versioned the mappings for auditability, and tested the flow from the configuration UI through the bidder in beta.",
  },
  {
    org: "Break Point Technologies, LLC",
    title: "Co-founder & sole software engineer",
    when: "Dec 2024–present",
    body: "I build and run MyBreakPoint across phones, watches, and the web, from the scoring engine and syncing layer to livestreams and on-device computer vision.",
  },
  craftDownUnder,
  {
    org: "Utah State University",
    title: "IT Service Desk",
    when: "Aug 2023–Jun 2026",
    body: "Helped students, faculty, and staff fix hardware, software, network, and account issues.",
  },
];

export const leadership = {
  org: "Utah State University Club Tennis",
  body: "I run practices and match days and help new players get settled. Building MyBreakPoint took me from keeping score on court to studying what a phone camera can pick up from the fence.",
};

export const myBreakPoint = {
  name: "MyBreakPoint",
  line: "Live scoring, stats, and team tools for eight racket sports.",
  detail: "Courts don't always have a good connection. I built scoring that works offline and can replay the point history to rebuild scores and stats after a correction. When a device reconnects, live scorecards sync for anyone following the match.",
  stack: ["React Native", "Expo", "Cloudflare Durable Objects", "Core ML", "ONNX"],
  href: "https://mybreakpoint.net/",
  appStore: "https://apps.apple.com/us/app/mybreakpoint-team-manager/id6749466237",
  caseStudy: pages.mybreakpoint.path,
};

export type Project = { name: string; detail: string; href?: string; logo: string };

export const projects: Project[] = [
  {
    name: "TicketsX",
    detail: "Support tickets for Discord and the web, with staff routing, searchable encrypted transcripts, and AI summaries. Installed in Discord communities with more than 80,000 members combined.",
    href: "https://ticketsx.xyz",
    logo: "/img/brands/ticketsx.webp",
  },
  {
    name: "PortfolioShack",
    detail: "A site builder for freelancers. I built real-time editing, version history, and custom-domain support.",
    href: "https://portfolioshack.com",
    logo: "/img/brands/portfolioshack.png",
  },
  {
    name: "Top Discord List",
    detail: "A directory of Discord servers and bots, ranked by votes. Vote processing uses a queue, signed webhooks, and abuse checks. Seven SDKs share one test suite.",
    href: "https://topdiscordlist.com",
    logo: "/img/brands/topdiscordlist.png",
  },
];
