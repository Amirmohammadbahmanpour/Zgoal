export type AgeGroupSlug = "u14" | "u15" | "u21";

export interface MatchEventItem {
  id: string;
  playerId?: string;
  playerName: string;
  assistName?: string;
  subOutName?: string;
  side: "home" | "away";
  type: "goal" | "red_card" | "sub";
  minute: number;
  half: 1 | 2;
}

export interface AlbumPhotoItem {
  id: string;
  code: string;
  previewUrl: string;
  playerId?: string;
}

export interface MatchItem {
  id: string;
  slug: string;
  ageGroup: AgeGroupSlug;
  leagueName: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  status: "live" | "finished" | "scheduled";
  minute?: number;
  dateLabel: string;
  albumCountLabel: string;
  coverUrl: string;
  events: MatchEventItem[];
  photos: AlbumPhotoItem[];
  stats: { possessionHome: number; shotsHome: number; shotsAway: number; cornersHome: number; cornersAway: number };
}

export interface PlayerProfileItem {
  id: string;
  slug: string;
  fullName: string;
  number: number;
  club: string;
  leagueName: string;
  age: string;
  ageGroup: string;
  position: string;
  foot: string;
  nationality: string;
  stats: { matches: number; goals: number; assists: number; redCards: number };
  honors: string[];
  career: { season: string; club: string; note: string }[];
  photos: AlbumPhotoItem[];
}

export interface StandingRow {
  pos: number;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gd: string;
  pts: number;
  zone?: "promo" | "rel";
}

export interface LeaderboardEntry {
  playerId: string;
  name: string;
  club: string;
  played: number;
  valueLabel: string;
}

export interface NewsItem {
  id: string;
  title: string;
  tag: string;
  dateLabel: string;
  imageUrl: string;
}
