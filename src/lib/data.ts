import { AgeGroupSlug, LeaderboardEntry, MatchItem, NewsItem, PlayerProfileItem, StandingRow } from "./types";

export const SAMPLE_PHOTOS = [
  "https://images.unsplash.com/photo-1793982577199-036b99deb8a4?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1652190416554-c46af8a0ff50?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1637203724929-5a5b60d5d09c?auto=format&fit=crop&w=800&q=80"
];

export const AGE_GROUP_LABELS: Record<AgeGroupSlug, string> = {
  u14: "زیر ۱۴ سال",
  u15: "زیر ۱۵ سال",
  u21: "امید"
};

export const MATCHES: MatchItem[] = [
  {
    id: "m1",
    slug: "esteghlal-pas-u15",
    ageGroup: "u15",
    leagueName: "لیگ یک زیر ۱۵ سال مشهد",
    homeTeam: "استقلال مشهد",
    awayTeam: "پاس مشهد",
    homeScore: 1,
    awayScore: 0,
    status: "live",
    minute: 64,
    dateLabel: "زنده • دقیقه ۶۴",
    albumCountLabel: "۴۳۱",
    coverUrl: SAMPLE_PHOTOS[0],
    events: [
      { id: "e1", playerId: "mohammad-jafari", playerName: "محمد جعفری", side: "home", type: "goal", minute: 38, half: 1 }
    ],
    photos: [
      { id: "ph1", code: "ZG-101", previewUrl: SAMPLE_PHOTOS[0] },
      { id: "ph2", code: "ZG-102", previewUrl: SAMPLE_PHOTOS[1] },
      { id: "ph3", code: "ZG-103", previewUrl: SAMPLE_PHOTOS[2] },
      { id: "ph4", code: "ZG-104", previewUrl: SAMPLE_PHOTOS[0] }
    ],
    stats: { possessionHome: 54, shotsHome: 8, shotsAway: 5, cornersHome: 5, cornersAway: 3 }
  },
  {
    id: "m2",
    slug: "aria-fajr-u15",
    ageGroup: "u15",
    leagueName: "لیگ یک زیر ۱۵ سال مشهد",
    homeTeam: "آریا مشهد",
    awayTeam: "فجر مشهد",
    homeScore: 2,
    awayScore: 1,
    status: "finished",
    dateLabel: "پنجشنبه ۱۳ آذر • ۱۶:۰۰",
    albumCountLabel: "۴۱۵",
    coverUrl: SAMPLE_PHOTOS[1],
    events: [
      { id: "e2", playerId: "amirreza-rezaei", playerName: "امیررضا رضایی", assistName: "محمدی", side: "home", type: "goal", minute: 23, half: 1 },
      { id: "e3", playerName: "مهدی صادقی", side: "away", type: "goal", minute: 41, half: 1 },
      { id: "e4", playerName: "سینا کریمی", side: "home", type: "goal", minute: 68, half: 2 },
      { id: "e5", playerName: "علی حسینی", subOutName: "رضا عباسی", side: "home", type: "sub", minute: 74, half: 2 },
      { id: "e6", playerName: "حسین نوری", side: "away", type: "red_card", minute: 81, half: 2 }
    ],
    photos: [
      { id: "ph5", code: "ZG-401", previewUrl: SAMPLE_PHOTOS[0], playerId: "amirreza-rezaei" },
      { id: "ph6", code: "ZG-402", previewUrl: SAMPLE_PHOTOS[1] },
      { id: "ph7", code: "ZG-403", previewUrl: SAMPLE_PHOTOS[2], playerId: "amirreza-rezaei" },
      { id: "ph8", code: "ZG-404", previewUrl: SAMPLE_PHOTOS[0] },
      { id: "ph9", code: "ZG-405", previewUrl: SAMPLE_PHOTOS[1], playerId: "amirreza-rezaei" },
      { id: "ph10", code: "ZG-406", previewUrl: SAMPLE_PHOTOS[2] }
    ],
    stats: { possessionHome: 56, shotsHome: 7, shotsAway: 4, cornersHome: 6, cornersAway: 3 }
  },
  {
    id: "m3",
    slug: "ayandeh-oghab-u14",
    ageGroup: "u14",
    leagueName: "لیگ یک زیر ۱۴ سال مشهد",
    homeTeam: "آینده‌سازان",
    awayTeam: "عقاب مشهد",
    homeScore: 3,
    awayScore: 1,
    status: "finished",
    dateLabel: "چهارشنبه ۱۲ آذر • ۱۴:۳۰",
    albumCountLabel: "۲۹۰",
    coverUrl: SAMPLE_PHOTOS[2],
    events: [
      { id: "e7", playerName: "طاها کاظمی", side: "home", type: "goal", minute: 19, half: 1 },
      { id: "e8", playerName: "طاها کاظمی", side: "home", type: "goal", minute: 52, half: 2 }
    ],
    photos: [
      { id: "ph11", code: "ZG-201", previewUrl: SAMPLE_PHOTOS[2] },
      { id: "ph12", code: "ZG-202", previewUrl: SAMPLE_PHOTOS[0] }
    ],
    stats: { possessionHome: 61, shotsHome: 11, shotsAway: 4, cornersHome: 7, cornersAway: 2 }
  },
  {
    id: "m4",
    slug: "toos-shahin-u21",
    ageGroup: "u21",
    leagueName: "لیگ یک امید مشهد",
    homeTeam: "آکادمی توس",
    awayTeam: "شاهین شرق",
    homeScore: 2,
    awayScore: 2,
    status: "finished",
    dateLabel: "دوشنبه ۱۰ آذر • ۱۵:۰۰",
    albumCountLabel: "۳۸۰+",
    coverUrl: SAMPLE_PHOTOS[2],
    events: [],
    photos: [
      { id: "ph13", code: "ZG-301", previewUrl: SAMPLE_PHOTOS[1] },
      { id: "ph14", code: "ZG-302", previewUrl: SAMPLE_PHOTOS[2] }
    ],
    stats: { possessionHome: 50, shotsHome: 6, shotsAway: 6, cornersHome: 4, cornersAway: 4 }
  },
  {
    id: "m5",
    slug: "aria-fajr-next-u15",
    ageGroup: "u15",
    leagueName: "لیگ یک زیر ۱۵ سال مشهد",
    homeTeam: "آریا مشهد",
    awayTeam: "فجر مشهد",
    homeScore: 0,
    awayScore: 0,
    status: "scheduled",
    dateLabel: "پنجشنبه ۱۳ آذر • ۱۶:۰۰",
    albumCountLabel: "۰",
    coverUrl: SAMPLE_PHOTOS[1],
    events: [],
    photos: [],
    stats: { possessionHome: 50, shotsHome: 0, shotsAway: 0, cornersHome: 0, cornersAway: 0 }
  }
];

export const PLAYERS: PlayerProfileItem[] = [
  {
    id: "amirreza-rezaei",
    slug: "amirreza-rezaei",
    fullName: "امیررضا رضایی",
    number: 9,
    club: "آریا مشهد",
    leagueName: "لیگ یک زیر ۱۵ سال مشهد",
    age: "۱۵ سال",
    ageGroup: "زیر ۱۵ سال",
    position: "مهاجم نوک",
    foot: "راست",
    nationality: "ایران",
    stats: { matches: 16, goals: 12, assists: 5, redCards: 0 },
    honors: [
      "آقای گل لیگ زیر ۱۴ سال مشهد (فصل ۱۴۰۳)",
      "قهرمان لیگ برتر نونهالان استان خراسان رضوی (۱۴۰۳)",
      "بهترین بازیکن ماه (آبان ۱۴۰۴)"
    ],
    career: [
      { season: "1404 - اکنون", club: "آریا مشهد", note: "(آکادمی) • ۱۶ بازی • ۱۲ گل" },
      { season: "1402 - 1403", club: "فجر مشهد", note: "(نونهالان) • ۲۲ بازی • ۱۴ گل" },
      { season: "1400 - 1401", club: "آکادمی توس", note: "(پایه) • ۱۸ بازی • ۷ گل" }
    ],
    photos: [
      { id: "ph5", code: "ZG-401", previewUrl: SAMPLE_PHOTOS[0], playerId: "amirreza-rezaei" },
      { id: "ph7", code: "ZG-403", previewUrl: SAMPLE_PHOTOS[2], playerId: "amirreza-rezaei" },
      { id: "ph9", code: "ZG-405", previewUrl: SAMPLE_PHOTOS[1], playerId: "amirreza-rezaei" },
      { id: "ph15", code: "ZG-408", previewUrl: SAMPLE_PHOTOS[0], playerId: "amirreza-rezaei" }
    ]
  }
];

export const STANDINGS: Record<AgeGroupSlug, StandingRow[]> = {
  u15: [
    { pos: 1, team: "آریا مشهد", played: 16, won: 12, drawn: 2, lost: 2, gd: "+21", pts: 38, zone: "promo" },
    { pos: 2, team: "فجر مشهد", played: 16, won: 10, drawn: 2, lost: 4, gd: "+13", pts: 32 },
    { pos: 3, team: "استقلال مشهد", played: 16, won: 9, drawn: 2, lost: 5, gd: "+8", pts: 29 },
    { pos: 4, team: "شاهین شرق", played: 15, won: 7, drawn: 3, lost: 5, gd: "+4", pts: 24 },
    { pos: 5, team: "آکادمی توس", played: 16, won: 6, drawn: 2, lost: 8, gd: "-1", pts: 20 },
    { pos: 6, team: "پاس مشهد", played: 16, won: 2, drawn: 3, lost: 11, gd: "-16", pts: 9, zone: "rel" }
  ],
  u14: [
    { pos: 1, team: "آینده‌سازان", played: 14, won: 11, drawn: 2, lost: 1, gd: "+19", pts: 35, zone: "promo" },
    { pos: 2, team: "عقاب مشهد", played: 14, won: 9, drawn: 2, lost: 3, gd: "+11", pts: 29 },
    { pos: 3, team: "پاس مشهد", played: 14, won: 6, drawn: 3, lost: 5, gd: "+2", pts: 21 },
    { pos: 4, team: "فجر مشهد", played: 14, won: 2, drawn: 2, lost: 10, gd: "-14", pts: 8, zone: "rel" }
  ],
  u21: [
    { pos: 1, team: "آکادمی توس", played: 16, won: 12, drawn: 1, lost: 3, gd: "+18", pts: 37, zone: "promo" },
    { pos: 2, team: "شاهین شرق", played: 16, won: 9, drawn: 3, lost: 4, gd: "+9", pts: 30 },
    { pos: 3, team: "آریا مشهد", played: 16, won: 7, drawn: 4, lost: 5, gd: "+3", pts: 25 },
    { pos: 4, team: "عقاب مشهد", played: 16, won: 3, drawn: 2, lost: 11, gd: "-12", pts: 11, zone: "rel" }
  ]
};

export const LEADERBOARDS: Record<AgeGroupSlug, { scorers: LeaderboardEntry[]; assists: LeaderboardEntry[]; red: LeaderboardEntry[] }> = {
  u15: {
    scorers: [
      { playerId: "amirreza-rezaei", name: "امیررضا رضایی", club: "آریا مشهد", played: 16, valueLabel: "۱۲ گل" },
      { playerId: "mahdi-sadeghi", name: "مهدی صادقی", club: "فجر مشهد", played: 15, valueLabel: "۹ گل" },
      { playerId: "sobhan-hosseini", name: "سبحان حسینی", club: "آکادمی توس", played: 16, valueLabel: "۸ گل" },
      { playerId: "alireza-abbasi", name: "علیرضا عباسی", club: "شاهین شرق", played: 14, valueLabel: "۷ گل" },
      { playerId: "sina-karimi", name: "سینا کریمی", club: "آریا مشهد", played: 16, valueLabel: "۷ گل" },
      { playerId: "mohammad-jafari", name: "محمد جعفری", club: "استقلال مشهد", played: 15, valueLabel: "۶ گل" },
      { playerId: "reza-moradi", name: "رضا مرادی", club: "فجر مشهد", played: 16, valueLabel: "۶ گل" },
      { playerId: "danial-hosseini", name: "دانیال حسینی", club: "استقلال مشهد", played: 13, valueLabel: "۵ گل" }
    ],
    assists: [
      { playerId: "erfan-mohammadi", name: "عرفان محمدی", club: "آریا مشهد", played: 16, valueLabel: "۸ پاس" },
      { playerId: "reza-moradi", name: "رضا مرادی", club: "فجر مشهد", played: 16, valueLabel: "۶ پاس" },
      { playerId: "danial-hosseini", name: "دانیال حسینی", club: "استقلال مشهد", played: 14, valueLabel: "۵ پاس" },
      { playerId: "amirreza-rezaei", name: "امیررضا رضایی", club: "آریا مشهد", played: 16, valueLabel: "۵ پاس" }
    ],
    red: [
      { playerId: "hossein-nouri", name: "حسین نوری", club: "فجر مشهد", played: 15, valueLabel: "۱ کارت" },
      { playerId: "yasin-ghasemi", name: "یاسین قاسمی", club: "پاس مشهد", played: 14, valueLabel: "۱ کارت" },
      { playerId: "mahan-zarei", name: "ماهان زارعی", club: "شاهین شرق", played: 13, valueLabel: "۱ کارت" }
    ]
  },
  u14: {
    scorers: [
      { playerId: "taha-kazemi", name: "طاها کاظمی", club: "آینده‌سازان", played: 14, valueLabel: "۱۱ گل" },
      { playerId: "kianoosh-ahmadi", name: "کیانوش احمدی", club: "عقاب مشهد", played: 13, valueLabel: "۸ گل" },
      { playerId: "soroush-akbari", name: "سروش اکبری", club: "پاس مشهد", played: 14, valueLabel: "۷ گل" },
      { playerId: "arman-sharifi", name: "آرمان شریفی", club: "آینده‌سازان", played: 14, valueLabel: "۶ گل" }
    ],
    assists: [
      { playerId: "parsa-heidari", name: "پارسا حیدری", club: "آینده‌سازان", played: 14, valueLabel: "۷ پاس" },
      { playerId: "nima-farhadi", name: "نیما فرهادی", club: "عقاب مشهد", played: 13, valueLabel: "۵ پاس" },
      { playerId: "soroush-akbari", name: "سروش اکبری", club: "پاس مشهد", played: 14, valueLabel: "۴ پاس" }
    ],
    red: [
      { playerId: "milad-tavakoli", name: "میلاد توکلی", club: "فجر مشهد", played: 12, valueLabel: "۱ کارت" },
      { playerId: "saman-yousefi", name: "سامان یوسفی", club: "عقاب مشهد", played: 13, valueLabel: "۱ کارت" },
      { playerId: "behnam-rahimi", name: "بهنام رحیمی", club: "پاس مشهد", played: 11, valueLabel: "۱ کارت" }
    ]
  },
  u21: {
    scorers: [
      { playerId: "soheil-mousavi", name: "سهیل موسوی", club: "آکادمی توس", played: 16, valueLabel: "۱۳ گل" },
      { playerId: "farhad-naderi", name: "فرهاد نادری", club: "شاهین شرق", played: 15, valueLabel: "۱۰ گل" },
      { playerId: "kaveh-mohammadi", name: "کاوه محمدی", club: "آریا مشهد", played: 16, valueLabel: "۸ گل" },
      { playerId: "pouya-asadi", name: "پویا اسدی", club: "آکادمی توس", played: 14, valueLabel: "۷ گل" }
    ],
    assists: [
      { playerId: "pouya-asadi", name: "پویا اسدی", club: "آکادمی توس", played: 14, valueLabel: "۹ پاس" },
      { playerId: "kaveh-mohammadi", name: "کاوه محمدی", club: "آریا مشهد", played: 16, valueLabel: "۶ پاس" },
      { playerId: "farhad-naderi", name: "فرهاد نادری", club: "شاهین شرق", played: 15, valueLabel: "۵ پاس" }
    ],
    red: [
      { playerId: "ramin-jalali", name: "رامین جلالی", club: "عقاب مشهد", played: 15, valueLabel: "۲ کارت" },
      { playerId: "saeed-kazemi", name: "سعید کاظمی", club: "شاهین شرق", played: 14, valueLabel: "۱ کارت" },
      { playerId: "omid-khani", name: "امید خانی", club: "آریا مشهد", played: 15, valueLabel: "۱ کارت" }
    ]
  }
};

function parseFaNumber(label: string): number {
  const normalized = label.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));
  const match = normalized.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

export function getPlayerById(idOrSlug: string): PlayerProfileItem {
  const direct = PLAYERS.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
  if (direct) return direct;

  for (const ag of ["u15", "u14", "u21"] as AgeGroupSlug[]) {
    const group = LEADERBOARDS[ag];
    const scorer = group.scorers.find((e) => e.playerId === idOrSlug);
    const assist = group.assists.find((e) => e.playerId === idOrSlug);
    const red = group.red.find((e) => e.playerId === idOrSlug);
    const entry = scorer || assist || red;

    if (entry) {
      const ageLabel = ag === "u14" ? "۱۴ سال" : ag === "u15" ? "۱۵ سال" : "۲۰ سال";
      return {
        id: entry.playerId,
        slug: entry.playerId,
        fullName: entry.name,
        number: 10,
        club: entry.club,
        leagueName: `لیگ یک ${AGE_GROUP_LABELS[ag]} مشهد`,
        age: ageLabel,
        ageGroup: AGE_GROUP_LABELS[ag],
        position: assist && !scorer ? "هافبک طراح" : "مهاجم",
        foot: "راست",
        nationality: "ایران",
        stats: {
          matches: entry.played,
          goals: scorer ? parseFaNumber(scorer.valueLabel) : 2,
          assists: assist ? parseFaNumber(assist.valueLabel) : 3,
          redCards: red ? parseFaNumber(red.valueLabel) : 0
        },
        honors: [
          `بازیکن برتر هفته در ${AGE_GROUP_LABELS[ag]} مشهد`,
          `عضو تیم منتخب باشگاه ${entry.club}`
        ],
        career: [
          { season: "1404 - اکنون", club: entry.club, note: `(${AGE_GROUP_LABELS[ag]}) • ${entry.played} بازی` }
        ],
        photos: [
          { id: `${entry.playerId}-1`, code: "ZG-501", previewUrl: SAMPLE_PHOTOS[0], playerId: entry.playerId },
          { id: `${entry.playerId}-2`, code: "ZG-502", previewUrl: SAMPLE_PHOTOS[1], playerId: entry.playerId }
        ]
      };
    }
  }

  return PLAYERS[0];
}

export const NEWS_ITEMS: NewsItem[] = [
  { id: "n1", title: "برگزاری هفته نهم لیگ برتر فوتبال پایه مشهد", tag: "فوری", dateLabel: "۱۵ آذر ۱۴۰۵", imageUrl: SAMPLE_PHOTOS[1] },
  { id: "n2", title: "معرفی برترین‌های هفته هشتم لیگ امید", tag: "گزارش", dateLabel: "۱۳ آذر ۱۴۰۵", imageUrl: SAMPLE_PHOTOS[2] },
  { id: "n3", title: "جدول رده‌بندی رده سنی زیر ۱۵ سال منتشر شد", tag: "آمار", dateLabel: "۱۲ آذر ۱۴۰۵", imageUrl: SAMPLE_PHOTOS[0] }
];
