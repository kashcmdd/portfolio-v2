/**
 * Content for the second portfolio.
 *
 * It is a trimmed copy of the main site's data: the home page only needs the
 * project list and the latest writing, not the case-study bodies. The links
 * point at the canonical pages on kashcmdd.github.io/portfolio, so this site
 * stays a front door rather than a second source of truth.
 */

export const profile = {
  name: 'kashhcmd',
  display: 'KashhCMD',
  github: 'https://github.com/kashcmdd',
  portfolio: 'https://kashcmdd.github.io/portfolio/',
  discord: 'https://discord.com/users/1415420243836407878',
};

export interface ProjectEntry {
  id: string;
  title: string;
  meta: string;
  /** One sentence from the case study: what the project changes for the person
   *  using it. Copied verbatim from the main site's `outcome` field. */
  outcome: string;
  /** The one plate that leads the section instead of sitting in the index. */
  lead?: boolean;
  image: string;
  /** Intrinsic size of `image`. The page renders them at 592px at most, but the
   *  browser needs the ratio up front or every shot loads into zero height and
   *  shoves the rest of the list down as it arrives. */
  width: number;
  height: number;
  /** Widths generated from the source at 208/592/1184; the browser picks one
   *  against the `sizes` the image is given. */
  srcSet: string;
  tint: string;
  href: string;
}

/* Nebula leads: the copy calls it the main project, so the section shows it
   first and a size larger rather than burying it in the stack. */
export const projects: ProjectEntry[] = [
  {
    id: 'nebula',
    title: 'Nebula',
    meta: 'Self-hosted bot with 70+ AI tools',
    outcome:
      'Turns running a server into a conversation: mention the bot and it reads or changes the server itself, with every action gated on the requester’s own Discord permissions.',
    lead: true,
    image: 'images/nebula-cover-1600.webp',
    srcSet:
      'images/nebula-cover-208.webp 208w, images/nebula-cover-592.webp 592w, images/nebula-cover-1184.webp 1184w, images/nebula-cover-1600.webp 1600w',
    width: 1600,
    height: 900,
    tint: '#6c5ce7',
    href: 'https://kashcmdd.github.io/portfolio/projects/nebula/',
  },
  {
    id: 'rainbow-leaderboard',
    title: 'Rainbow Leaderboard',
    meta: 'ELO-ranked ladder · FastAPI + PostgreSQL',
    outcome:
      'Replaces ad-hoc spreadsheet ladders with a self-hosted, audited ranking platform a community can run itself.',
    image: 'images/rainbow-leaderboard-1440.webp',
    srcSet:
      'images/rainbow-leaderboard-208.webp 208w, images/rainbow-leaderboard-592.webp 592w, images/rainbow-leaderboard-1184.webp 1184w, images/rainbow-leaderboard-1440.webp 1440w',
    width: 1440,
    height: 1464,
    tint: '#a91237',
    href: 'https://kashcmdd.github.io/portfolio/projects/rainbow-leaderboard/',
  },
  {
    id: 'scriptforge',
    title: 'ScriptForge',
    meta: 'Controller-script hub · Next.js + SQLite',
    outcome:
      'Turns risky, manual device-script edits into versioned, conflict-safe changes a whole team can make.',
    image: 'images/scriptforge-cover-1600.webp',
    srcSet:
      'images/scriptforge-cover-208.webp 208w, images/scriptforge-cover-592.webp 592w, images/scriptforge-cover-1184.webp 1184w, images/scriptforge-cover-1600.webp 1600w',
    width: 1600,
    height: 900,
    tint: '#2f6fed',
    href: 'https://kashcmdd.github.io/portfolio/projects/scriptforge/',
  },
  {
    id: 'discord-music-bot',
    title: 'Discord Music Bot',
    meta: 'Lavalink pipeline · 25+ commands',
    outcome:
      'One bot across three streaming sources, configured from a dashboard and deployed with a single Docker command.',
    image: 'images/discord-music-bot-cover-1600.webp',
    srcSet:
      'images/discord-music-bot-cover-208.webp 208w, images/discord-music-bot-cover-592.webp 592w, images/discord-music-bot-cover-1184.webp 1184w, images/discord-music-bot-cover-1600.webp 1600w',
    width: 1600,
    height: 900,
    tint: '#5b3fd4',
    href: 'https://kashcmdd.github.io/portfolio/projects/discord-music-bot/',
  },
  {
    id: 'melon',
    title: 'Melon',
    meta: 'Maintained community bot · PostgreSQL',
    outcome:
      'Keeps a large, long-lived community bot maintainable — security fixes and moderation kept current instead of rotting.',
    image: 'images/melon-638.webp',
    srcSet:
      'images/melon-208.webp 208w, images/melon-592.webp 592w, images/melon-638.webp 638w',
    width: 638,
    height: 329,
    tint: '#8fd6a0',
    href: 'https://kashcmdd.github.io/portfolio/projects/melon/',
  },
  {
    id: 'kashhcmd-portfolio',
    title: 'KashhCMD Portfolio',
    meta: 'This site’s bigger sibling · React + Vite',
    outcome:
      'Reads as fully crawlable static pages to crawlers and as a native-feeling app to visitors, on a small first-paint budget.',
    image: 'images/portfolio-site-1800.webp',
    srcSet:
      'images/portfolio-site-208.webp 208w, images/portfolio-site-592.webp 592w, images/portfolio-site-1184.webp 1184w, images/portfolio-site-1800.webp 1800w',
    width: 1800,
    height: 1019,
    tint: '#c9b6e8',
    href: 'https://kashcmdd.github.io/portfolio/projects/kashhcmd-portfolio/',
  },
];

export interface WritingEntry {
  title: string;
  date: string;
  href: string;
}

export const writing: WritingEntry[] = [
  {
    title: 'A Seasonal Theme Without a Rewrite',
    date: 'Oct 2026',
    href: 'https://kashcmdd.github.io/portfolio/journal/seasonal-theme/',
  },
  {
    title: 'Your Ladder Needs to Forget',
    date: 'Sep 2026',
    href: 'https://kashcmdd.github.io/portfolio/journal/elo-decay/',
  },
  {
    title: 'Cutting 59% Off My Portfolio’s JavaScript',
    date: 'Sep 2026',
    href: 'https://kashcmdd.github.io/portfolio/journal/bundle-splitting/',
  },
  {
    title: 'SQLite Is Fine Until It Isn’t',
    date: 'Sep 2026',
    href: 'https://kashcmdd.github.io/portfolio/journal/sqlite-postgres/',
  },
  {
    title: 'No Router, No Server, No 404',
    date: 'Sep 2026',
    href: 'https://kashcmdd.github.io/portfolio/journal/base-paths/',
  },
  {
    title: 'Markdown Was Never Going to Work Here',
    date: 'Sep 2026',
    href: 'https://kashcmdd.github.io/portfolio/journal/content-model/',
  },
];
