export const band = {
  name: "The Out of Handers",
  tagline: "Feel the Swing. Move to the Beat.",
  location: "Stanmore · North London",
  formed: "A five-piece jazz, swing, soul and blues band",
  bio:
    "The Out of Handers are a vibrant five-piece jazz and swing band from Stanmore, blending smooth vocals, classic jazz, soul and blues. We bring you timeless standards and modern hits, creating an unforgettable experience at every gig.",
  email: "Theoutofhanders@gmail.com",
} as const;

export const links = {
  email: "mailto:Theoutofhanders@gmail.com",
  facebook: "https://www.facebook.com/TheOutofHandersBand/",
  instagram: "https://instagram.com/theoutofhandersband",
  youtube: "https://www.youtube.com/@TheOutOfHandersBand/videos",
  spotify: "https://open.spotify.com/artist/0RCfSINeAFphckCtSs3DUr",
  appleMusic:
    "https://music.apple.com/gb/album/the-out-of-handers-ep/1883848527",
} as const;

export type Member = {
  name: string;
  role: string;
  instrument: string;
  photo?: string;
  photoPosition?: string;
};

export const members: Member[] = [
  {
    name: "Hilla",
    role: "Vocals",
    instrument: "Microphone",
    photo: "/images/live/live-01.jpg",
    photoPosition: "55% 25%",
  },
  {
    name: "Julian",
    role: "Guitar",
    instrument: "Guitar",
    photo: "/images/live/live-01.jpg",
    photoPosition: "32% 35%",
  },
  {
    name: "Paul",
    role: "Drums",
    instrument: "Drums",
    photo: "/images/live/live-01.jpg",
    photoPosition: "98% 40%",
  },
  {
    name: "James",
    role: "Bass",
    instrument: "Bass",
    photo: "/images/live/live-01.jpg",
    photoPosition: "8% 35%",
  },
  { name: "Matt", role: "Trumpet", instrument: "Trumpet" },
];

export type Lineup = {
  size: string;
  title: string;
  description: string;
  ideal: string;
};

export const lineups: Lineup[] = [
  {
    size: "Duo",
    title: "Intimate · Stripped Back",
    description:
      "Vocals and a single instrument — sophisticated background music that lets conversation breathe.",
    ideal: "Drinks receptions · Dinners · Galleries",
  },
  {
    size: "Trio",
    title: "Lounge · Vintage",
    description:
      "A tight rhythm and lead combination — the classic small-jazz-combo sound, supper-club energy.",
    ideal: "Cocktail parties · Restaurants · Weddings",
  },
  {
    size: "Five-Piece",
    title: "Full Swing · Dance Floor",
    description:
      "The full lineup — vocals, guitar, drums, bass and trumpet. Made to fill a dance floor.",
    ideal: "Weddings · Corporate events · Festivals",
  },
];

export const setlist: string[] = [
  "Putting on the Ritz",
  "The Shadow of Your Smile",
  "You Do Something to Me",
  "Dindi",
  "I Won't Dance",
  "Embraceable You",
  "Savoy",
  "Corcovado",
  "Strong",
  "Hit the Road Jack",
  "Baby I'm a Fool",
  "Whisper Not",
  "The Gift",
  "Sunny",
  "Moanin'",
  "Dance Me to the End of Love",
  "I Could Write a Book",
  "The Girl from Ipanema",
  "Don't Know Why",
  "Almost Like Being in Love",
  "It Had to Be You",
  "Nice Work If You Can Get It",
  "Desafinado",
  "Blue Skies",
  "Beautiful Love",
  "L-O-V-E",
  "Triste",
  "Perhaps, Perhaps, Perhaps",
  "Summertime",
  "Fly Me to the Moon",
  "Sway",
  "All of Me",
  "Cry Me a River",
  "Bye Bye Blackbird",
  "From the Start",
  "How High the Moon",
  "Nobody Does It Better",
  "Lullaby of Birdland",
  "Route 66",
  "Lose Control",
  "My Baby Just Cares for Me",
  "Alright, Okay, You Win",
  "Promise (Laufey)",
  "Let's Get Lost",
  "It Don't Mean a Thing",
  "Don't Get Around Much Anymore",
  "King of the Swingers",
  "Comes Love",
  "It's Alright with Me",
  "Everybody Wants to Be a Cat",
  "Accentuate the Positive",
  "Moondance",
  "Three Little Words",
  "I've Got You Under My Skin",
  "Pennies from Heaven",
  "Cheek to Cheek",
  "Fever",
  "I'm Beginning to See the Light",
  "Just the Two of Us",
  "Our Day Will Come",
  "Sunday Morning",
  "I Wish You Love",
  "Mustang Sally",
  "Moon River",
];

export const testimonial = {
  quote:
    "It was impossible to sit without swaying to the music. Had there been a dance floor, we would have been on it all night.",
  attribution: "Welwyn Garden World Food Festival",
} as const;

export const ep = {
  title: "The Out of Handers",
  type: "EP",
  releaseDate: "17 March 2026",
  trackCount: 6,
  durationMinutes: 24,
  featured: [
    "All of Me",
    "Blue Skies",
    "Route 66",
    "The Girl from Ipanema",
    "Sway",
  ],
  spotifyEmbed:
    "https://open.spotify.com/embed/artist/0RCfSINeAFphckCtSs3DUr?utm_source=generator&theme=0",
} as const;
