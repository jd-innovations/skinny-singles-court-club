// Sample content for the UI-only build. Replace with real tour data when a back end is added.
export const REGISTRATION_URL = "https://pickleballapp.app";

export type Division = "men" | "women";
export type EventLevel = "Regional" | "Sectional" | "National";

export const SECTIONS = {
  West: ["SoCal", "Pacific Northwest"],
  Midwest: ["Great Lakes", "Plains"],
  South: ["Texas", "Florida"],
  Northeast: ["New England", "Mid-Atlantic"],
} as const;
export type Section = keyof typeof SECTIONS;
export type Region = (typeof SECTIONS)[Section][number];
export const SECTION_NAMES = Object.keys(SECTIONS) as Section[];
export const REGION_NAMES = SECTION_NAMES.flatMap((s) => [...SECTIONS[s]]) as Region[];

export type Player = {
  id: string;
  name: string;
  city: string;
  division: Division;
  section: Section;
  region: Region;
  points: number;
  wins: number;
  losses: number;
  /** Places moved since last week; positive is up. */
  move: number;
};

type Row = [string, string, Section, Region, number, number, number, number];
const toPlayers = (division: Division, rows: Row[]): Player[] =>
  rows.map(([name, city, section, region, points, wins, losses, move], i) => ({
    id: `${division}-${i}`,
    name,
    city,
    division,
    section,
    region,
    points,
    wins,
    losses,
    move,
  }));

export const PLAYERS: Player[] = [
  ...toPlayers("men", [
    ["Marcus Vela", "San Diego, CA", "West", "SoCal", 4820, 41, 6, 0],
    ["Theo Lindqvist", "Austin, TX", "South", "Texas", 4615, 38, 8, 1],
    ["Dre Okafor", "Tampa, FL", "South", "Florida", 4390, 36, 9, -1],
    ["Kenji Morales", "Seattle, WA", "West", "Pacific Northwest", 4105, 33, 10, 2],
    ["Will Abernathy", "Chicago, IL", "Midwest", "Great Lakes", 3960, 31, 11, 0],
    ["Sami Haddad", "Boston, MA", "Northeast", "New England", 3740, 30, 12, -2],
    ["Jonah Price", "Philadelphia, PA", "Northeast", "Mid-Atlantic", 3525, 28, 12, 1],
    ["Cole Braddock", "Omaha, NE", "Midwest", "Plains", 3310, 27, 14, 0],
    ["Rafa Quintero", "Irvine, CA", "West", "SoCal", 3180, 25, 13, 3],
    ["Eli Thornton", "Dallas, TX", "South", "Texas", 2995, 24, 15, -1],
    ["Noah Friedman", "Miami, FL", "South", "Florida", 2840, 22, 14, 0],
    ["Aiden Park", "Portland, OR", "West", "Pacific Northwest", 2710, 21, 16, -2],
    ["Luca Bianchi", "Detroit, MI", "Midwest", "Great Lakes", 2560, 20, 15, 1],
    ["Owen Gallagher", "Hartford, CT", "Northeast", "New England", 2405, 19, 17, 0],
    ["Malik Jefferson", "Baltimore, MD", "Northeast", "Mid-Atlantic", 2290, 18, 16, 2],
    ["Trey Holloway", "Wichita, KS", "Midwest", "Plains", 2135, 17, 18, -1],
  ]),
  ...toPlayers("women", [
    ["Priya Raman", "Houston, TX", "South", "Texas", 4905, 43, 5, 0],
    ["Camille Brooks", "Naples, FL", "South", "Florida", 4580, 39, 8, 0],
    ["Hana Sato", "Los Angeles, CA", "West", "SoCal", 4445, 37, 9, 2],
    ["Maren Olsen", "Minneapolis, MN", "Midwest", "Great Lakes", 4120, 34, 10, -1],
    ["Zoe Castellano", "Brooklyn, NY", "Northeast", "Mid-Atlantic", 3985, 32, 11, -1],
    ["Tessa Whitfield", "Bend, OR", "West", "Pacific Northwest", 3760, 30, 11, 1],
    ["Ada Nwosu", "Providence, RI", "Northeast", "New England", 3540, 29, 13, 0],
    ["Riley Schmidt", "Kansas City, MO", "Midwest", "Plains", 3365, 27, 13, 3],
    ["Lena Vargas", "San Antonio, TX", "South", "Texas", 3200, 26, 14, -1],
    ["Jade Kim", "Pasadena, CA", "West", "SoCal", 3015, 24, 14, 0],
    ["Brooke Tanner", "Orlando, FL", "South", "Florida", 2870, 23, 15, -2],
    ["Mia Kowalski", "Cleveland, OH", "Midwest", "Great Lakes", 2725, 21, 15, 1],
    ["Nora Delacroix", "Spokane, WA", "West", "Pacific Northwest", 2590, 20, 16, 0],
    ["Sasha Greene", "Washington, DC", "Northeast", "Mid-Atlantic", 2430, 19, 16, 2],
    ["Ivy Marchetti", "Portland, ME", "Northeast", "New England", 2275, 18, 18, -1],
    ["Quinn Larsen", "Des Moines, IA", "Midwest", "Plains", 2110, 16, 17, 0],
  ]),
];

export type Finalist = { name: string; seed: number; games: number[] };
export type DivisionResult = {
  division: string;
  winner: Finalist;
  runnerUp: Finalist;
  bronze: string;
};
export type TournamentResult = {
  id: string;
  name: string;
  level: EventLevel;
  dates: string;
  location: string;
  results: DivisionResult[];
};

export const RESULTS: TournamentResult[] = [
  {
    id: "desert-classic",
    name: "Desert Half-Court Classic",
    level: "Sectional",
    dates: "Dec 12–13, 2026",
    location: "Scottsdale, AZ",
    results: [
      {
        division: "Men's Open",
        winner: { name: "Marcus Vela", seed: 1, games: [11, 9, 11] },
        runnerUp: { name: "Kenji Morales", seed: 3, games: [7, 11, 6] },
        bronze: "Rafa Quintero",
      },
      {
        division: "Women's Open",
        winner: { name: "Hana Sato", seed: 2, games: [11, 11] },
        runnerUp: { name: "Tessa Whitfield", seed: 4, games: [8, 5] },
        bronze: "Jade Kim",
      },
    ],
  },
  {
    id: "lone-star",
    name: "Lone Star Skinny Open",
    level: "Regional",
    dates: "Dec 5–6, 2026",
    location: "Austin, TX",
    results: [
      {
        division: "Men's Open",
        winner: { name: "Theo Lindqvist", seed: 1, games: [11, 11] },
        runnerUp: { name: "Eli Thornton", seed: 2, games: [4, 9] },
        bronze: "Dre Okafor",
      },
      {
        division: "Women's Open",
        winner: { name: "Priya Raman", seed: 1, games: [9, 11, 11] },
        runnerUp: { name: "Lena Vargas", seed: 3, games: [11, 6, 8] },
        bronze: "Camille Brooks",
      },
    ],
  },
  {
    id: "great-lakes",
    name: "Great Lakes Indoor Slam",
    level: "Regional",
    dates: "Nov 21–22, 2026",
    location: "Chicago, IL",
    results: [
      {
        division: "Men's Open",
        winner: { name: "Will Abernathy", seed: 1, games: [11, 12] },
        runnerUp: { name: "Luca Bianchi", seed: 4, games: [6, 10] },
        bronze: "Cole Braddock",
      },
      {
        division: "Women's Open",
        winner: { name: "Maren Olsen", seed: 1, games: [11, 8, 11] },
        runnerUp: { name: "Riley Schmidt", seed: 2, games: [5, 11, 9] },
        bronze: "Mia Kowalski",
      },
    ],
  },
];

export type TourEvent = {
  id: string;
  name: string;
  level: EventLevel;
  month: string;
  days: string;
  year: number;
  location: string;
  venue: string;
  points: number;
  status: "Open" | "Filling fast" | "Opens soon";
  registerUrl: string;
};

export const EVENTS: TourEvent[] = [
  {
    id: "new-year-smash",
    name: "New Year Skinny Smash",
    level: "Regional",
    month: "Jan",
    days: "9–10",
    year: 2027,
    location: "San Diego, CA",
    venue: "Bobby Riggs Racket & Paddle",
    points: 250,
    status: "Filling fast",
    registerUrl: REGISTRATION_URL,
  },
  {
    id: "sunshine-sectional",
    name: "Sunshine Sectional",
    level: "Sectional",
    month: "Jan",
    days: "23–24",
    year: 2027,
    location: "Naples, FL",
    venue: "East Naples Community Park",
    points: 500,
    status: "Open",
    registerUrl: REGISTRATION_URL,
  },
  {
    id: "liberty-open",
    name: "Liberty Half-Court Open",
    level: "Regional",
    month: "Feb",
    days: "6–7",
    year: 2027,
    location: "Philadelphia, PA",
    venue: "Bounce Pickleball",
    points: 250,
    status: "Open",
    registerUrl: REGISTRATION_URL,
  },
  {
    id: "nationals",
    name: "Skinny Singles National Championship",
    level: "National",
    month: "Mar",
    days: "19–21",
    year: 2027,
    location: "Dallas, TX",
    venue: "Brookhaven Country Club",
    points: 1000,
    status: "Opens soon",
    registerUrl: REGISTRATION_URL,
  },
];

export type FeedPost = {
  id: string;
  author: string;
  handle: string;
  time: string;
  tag: "Discussion" | "Results" | "Tour news" | "Looking to play";
  body: string;
  likes: number;
  replies: number;
};

export const FEED: FeedPost[] = [
  {
    id: "p1",
    author: "Skinny Singles Tour",
    handle: "official",
    time: "2h",
    tag: "Tour news",
    body: "Registration for the New Year Skinny Smash in San Diego is filling fast — 14 spots left in Men's Open, 9 in Women's Open.",
    likes: 86,
    replies: 12,
  },
  {
    id: "p2",
    author: "Kenji Morales",
    handle: "kenji_m",
    time: "5h",
    tag: "Results",
    body: "Silver in Scottsdale. Marcus's cross-court dink in game three was unfair. See everyone in San Diego.",
    likes: 142,
    replies: 23,
  },
  {
    id: "p3",
    author: "Riley Schmidt",
    handle: "riley.plays",
    time: "9h",
    tag: "Discussion",
    body: "Hot take: skinny singles punishes a weak backhand more than full-court singles ever will. Half the court means nowhere to run around it.",
    likes: 57,
    replies: 31,
  },
  {
    id: "p4",
    author: "Owen Gallagher",
    handle: "owen_g",
    time: "1d",
    tag: "Looking to play",
    body: "Anyone in the Hartford area drilling before the Liberty Open? Looking for a 4.5+ partner on weeknights.",
    likes: 18,
    replies: 7,
  },
];

export type RecruitmentRole = "player" | "director" | "facility";
export type RecruitmentStatus = "New" | "Contacted" | "Confirmed";

export type RecruitmentEntry = {
  id: string;
  name: string;
  email: string;
  location: string;
  roles: RecruitmentRole[];
  status: RecruitmentStatus;
  details: string[];
  notes: string;
  activity: string;
  sample: boolean;
};

// Sample recruitment activity for the UI-only board. New entries last for this page session only.
export const RECRUITMENT_ACTIVITY: RecruitmentEntry[] = [
  {
    id: "recruit-1",
    name: "Maya Chen",
    email: "maya.chen@example.com",
    location: "Phoenix, AZ",
    roles: ["director", "player"],
    status: "New",
    details: ["Player · 4.5+", "Director · Directed local events"],
    notes: "Available for Southwest events and happy to both direct and play.",
    activity: "Added today",
    sample: true,
  },
  {
    id: "recruit-2",
    name: "Sunset Paddle Club",
    email: "events@example.com",
    location: "Mesa, AZ",
    roles: ["facility"],
    status: "Contacted",
    details: ["8 dedicated courts · evening lights"],
    notes: "Weekend court blocks available from February.",
    activity: "Call scheduled for Friday",
    sample: true,
  },
  {
    id: "recruit-3",
    name: "Derek Ruiz",
    email: "derek.ruiz@example.com",
    location: "Tucson, AZ",
    roles: ["player"],
    status: "Confirmed",
    details: ["Player · 4.0–4.5"],
    notes: "Interested in regional events across the Southwest.",
    activity: "Confirmed yesterday",
    sample: true,
  },
  {
    id: "recruit-4",
    name: "Northside Recreation Center",
    email: "northside@example.com",
    location: "Plano, TX",
    roles: ["facility"],
    status: "New",
    details: ["6 indoor courts · Sunday availability"],
    notes: "Asked for a tournament operations checklist.",
    activity: "Added Dec 16",
    sample: true,
  },
  {
    id: "recruit-5",
    name: "Alana Brooks",
    email: "alana.brooks@example.com",
    location: "Atlanta, GA",
    roles: ["director"],
    status: "Contacted",
    details: ["Director · Assisted at regional events"],
    notes: "Experience with tournament desk and draw management.",
    activity: "Follow-up sent Dec 15",
    sample: true,
  },
];
