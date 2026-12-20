"use client";

import { useRef, useState } from "react";
import {
  Camera,
  CheckCircle2,
  Images,
  LayoutGrid,
  Lock,
  Menu,
  Newspaper,
  Pencil,
  Plus,
  Settings,
  Ticket,
  Trash2,
  Trophy,
  UploadCloud,
  X
} from "lucide-react";
import { ClubCrest } from "@/components/ClubCrest";
import { MATCHES, NEWS_ITEMS, SAMPLE_PHOTOS } from "@/lib/data";

type AdminTab = "dashboard" | "matches" | "albums" | "news" | "settings";

interface EditableEvent {
  id: string;
  minute: string;
  type: "goal_home" | "goal_away" | "red_home" | "red_away" | "sub";
  playerName: string;
  assistName: string;
}

const TEAMS = [
  "آریا مشهد",
  "فجر مشهد",
  "استقلال مشهد",
  "پاس مشهد",
  "آینده‌سازان",
  "عقاب مشهد",
  "آکادمی توس",
  "شاهین شرق"
];

const EVENT_TYPE_LABELS: Record<EditableEvent["type"], string> = {
  goal_home: "گل (میزبان)",
  goal_away: "گل (مهمان)",
  red_home: "کارت قرمز (میزبان)",
  red_away: "کارت قرمز (مهمان)",
  sub: "تعویض"
};

const INITIAL_EVENTS: EditableEvent[] = [
  { id: "ev1", minute: "۲۳", type: "goal_home", playerName: "امیررضا رضایی", assistName: "محمد محمدی" },
  { id: "ev2", minute: "۴۱", type: "goal_away", playerName: "مهدی صادقی", assistName: "" },
  { id: "ev3", minute: "۶۸", type: "goal_home", playerName: "سینا کریمی", assistName: "" },
  { id: "ev4", minute: "۸۱", type: "red_away", playerName: "حسین نوری", assistName: "" }
];

const NAV_ITEMS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "dashboard", label: "داشبورد ثبت مسابقه", icon: LayoutGrid },
  { id: "matches", label: "لیست مسابقات", icon: Trophy },
  { id: "albums", label: "آلبوم‌های عکس", icon: Images },
  { id: "news", label: "اخبار داغ", icon: Newspaper },
  { id: "settings", label: "پکیج‌ها و تعرفه", icon: Settings }
];

function SoccerIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <circle cx="12" cy="12" r="9.5" />
      <polygon points="12,7 16,10 14.5,14.8 9.5,14.8 8,10" />
      <line x1="12" y1="2.5" x2="12" y2="7" />
      <line x1="21" y1="9" x2="16" y2="10" />
      <line x1="17.5" y1="19.5" x2="14.5" y2="14.8" />
      <line x1="6.5" y1="19.5" x2="9.5" y2="14.8" />
      <line x1="3" y1="9" x2="8" y2="10" />
    </svg>
  );
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tab, setTab] = useState<AdminTab>("dashboard");

  // Match form state
  const [ageGroup, setAgeGroup] = useState("u15");
  const [homeTeam, setHomeTeam] = useState("آریا مشهد");
  const [awayTeam, setAwayTeam] = useState("فجر مشهد");
  const [homeScore, setHomeScore] = useState("۲");
  const [awayScore, setAwayScore] = useState("۱");
  const [status, setStatus] = useState("finished");
  const [matchDate, setMatchDate] = useState("۱۴۰۵/۰۹/۱۳ • پنجشنبه");
  const [venue, setVenue] = useState("ورزشگاه تختی مشهد");
  const [events, setEvents] = useState<EditableEvent[]>(INITIAL_EVENTS);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);

  // Album & news state
  const [previews, setPreviews] = useState<string[]>([
    SAMPLE_PHOTOS[0],
    SAMPLE_PHOTOS[1],
    SAMPLE_PHOTOS[2],
    SAMPLE_PHOTOS[0]
  ]);
  const [selectedFileCount, setSelectedFileCount] = useState(415);
  const [newsTitle, setNewsTitle] = useState("نتایج هفته دوازدهم لیگ زیر ۱۵ سال مشهد");
  const [saving, setSaving] = useState(false);
  const [saveNotice, setSaveNotice] = useState("");

  const eventsRef = useRef<HTMLDivElement>(null);
  const albumRef = useRef<HTMLDivElement>(null);
  const newsRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogin = async () => {
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    if (res.ok) {
      setAuthed(true);
    } else {
      setError("رمز عبور اشتباه است (پیش‌فرض لوکال: 1234)");
    }
  };

  const handleAddEvent = () => {
    const newId = `ev-${Date.now()}`;
    setEvents((prev) => [
      ...prev,
      { id: newId, minute: "۹۰", type: "goal_home", playerName: "بازیکن جدید", assistName: "" }
    ]);
    setEditingEventId(newId);
  };

  const handleUpdateEvent = (id: string, patch: Partial<EditableEvent>) => {
    setEvents((prev) => prev.map((ev) => (ev.id === id ? { ...ev, ...patch } : ev)));
  };

  const handleDeleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
  };

  const handleFilesSelected = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const urls = Array.from(files)
      .slice(0, 4)
      .map((f) => URL.createObjectURL(f));
    setPreviews(urls);
    setSelectedFileCount(files.length);
  };

  const handleResetNewMatch = () => {
    setTab("dashboard");
    setHomeScore("۰");
    setAwayScore("۰");
    setStatus("scheduled");
    setEvents([]);
    setSaveNotice("فرم برای ثبت مسابقه جدید آماده شد.");
    setTimeout(() => setSaveNotice(""), 3000);
  };

  const handlePublishAll = async () => {
    setSaving(true);
    setSaveNotice("");
    try {
      await fetch("/api/matches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ageGroup,
          homeTeam,
          awayTeam,
          homeScore,
          awayScore,
          status,
          matchDate,
          venue,
          events
        })
      });

      if (newsTitle.trim()) {
        await fetch("/api/news", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: newsTitle.trim() })
        });
      }

      await fetch("/api/admin/upload", { method: "POST" });

      setSaveNotice("مسابقه، وقایع بازی و خبر با موفقیت ثبت و منتشر شد.");
    } catch {
      setSaveNotice("خطا در ارتباط با سرور هنگام ذخیره اطلاعات.");
    } finally {
      setSaving(false);
    }
  };

  if (!authed) {
    return (
      <div className="py-12">
        <div className="rounded-xl border border-white/10 bg-[#121920] p-5 text-center">
          <div className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-full bg-[#10B981]/15 text-[#10B981]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mb-1 text-base font-extrabold text-white">ورود به پنل ادمین ZGoal</h1>
          <p className="mb-4 text-xs text-zg-muted">صفحه رمزدار مدیریت مسابقات، آلبوم‌ها و اخبار</p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleLogin();
            }}
            placeholder="رمز عبور ادمین"
            className="mb-3 w-full rounded-lg border border-white/10 bg-[#0D1318] px-3 py-2.5 text-xs text-zg-text outline-none focus:border-[#10B981]"
          />
          {error && <p className="mb-2 text-[11px] text-red-400">{error}</p>}
          <button
            type="button"
            onClick={handleLogin}
            className="w-full rounded-lg bg-[#10B981] py-2.5 text-xs font-extrabold text-white hover:bg-[#059669]"
          >
            ورود به مدیریت
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3.5 py-3">
      {/* Top Admin Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-[#121920] text-zg-text hover:border-[#10B981]/50"
            aria-label="منوی مدیریت"
          >
            <Menu className="h-4 w-4" />
          </button>
          <div>
            <strong className="block text-[13px] font-extrabold text-white">پنل مدیریت ZGoal</strong>
            <span className="block text-[10px] text-zg-muted">داشبورد ادمین • رده سنی پایه</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setAuthed(false)}
          className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#121920] px-2.5 py-1.5 text-[11px] font-bold text-zg-muted hover:text-white"
        >
          <Lock className="h-3.5 w-3.5" />
          <span>ادمین (خروج)</span>
        </button>
      </div>

      {/* Admin Slide-out Drawer */}
      <div
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-50 flex justify-center bg-black/65 backdrop-blur-[2px] transition-opacity duration-300 ease-out ${
          drawerOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={(e) => {
          if (e.target === e.currentTarget) setDrawerOpen(false);
        }}
      >
        <div
          className="relative h-full w-full max-w-[412px] overflow-hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <aside
            className={`absolute bottom-0 right-0 top-0 flex w-[272px] flex-col border-l border-white/10 bg-[#0F151A] p-4 shadow-2xl transition-transform duration-300 ease-out ${
              drawerOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <strong className="text-sm font-extrabold text-white">مدیریت ZGoal</strong>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-zg-muted hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTab(item.id);
                      setDrawerOpen(false);
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-bold transition-colors ${
                      tab === item.id
                        ? "bg-[#10B981]/15 text-[#10B981]"
                        : "text-zg-muted hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      </div>

      {/* 2x2 Quick Actions */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => {
            setTab("dashboard");
            eventsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="flex items-center justify-between rounded-xl border border-[#10B981]/30 bg-[#121920] px-3 py-2.5 text-xs font-bold text-white hover:border-[#10B981]"
        >
          <span className="flex items-center gap-2">
            <SoccerIcon className="h-4 w-4 text-[#10B981]" />
            <span>ثبت نتیجه و وقایع</span>
          </span>
        </button>

        <button
          type="button"
          onClick={handleResetNewMatch}
          className="flex items-center justify-between rounded-xl border border-white/10 bg-[#121920] px-3 py-2.5 text-xs font-bold text-white hover:border-[#10B981]/50"
        >
          <span className="flex items-center gap-2">
            <Ticket className="h-4 w-4 text-[#10B981]" />
            <span>ثبت مسابقه جدید</span>
          </span>
          <Plus className="h-3.5 w-3.5 text-[#10B981]" />
        </button>

        <button
          type="button"
          onClick={() => {
            setTab("dashboard");
            newsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="flex items-center justify-between rounded-xl border border-white/10 bg-[#121920] px-3 py-2.5 text-xs font-bold text-white hover:border-[#10B981]/50"
        >
          <span className="flex items-center gap-2">
            <Newspaper className="h-4 w-4 text-[#10B981]" />
            <span>انتشار خبر داغ</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setTab("dashboard");
            albumRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="flex items-center justify-between rounded-xl border border-white/10 bg-[#121920] px-3 py-2.5 text-xs font-bold text-white hover:border-[#10B981]/50"
        >
          <span className="flex items-center gap-2">
            <Camera className="h-4 w-4 text-[#10B981]" />
            <span>آپلود آلبوم عکس</span>
          </span>
        </button>
      </div>

      {saveNotice && (
        <div className="flex items-center gap-2 rounded-xl border border-[#10B981]/40 bg-[#10B981]/15 px-3 py-2 text-xs font-bold text-[#34D399]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{saveNotice}</span>
        </div>
      )}

      {tab === "dashboard" && (
        <div className="space-y-3.5">
          {/* Match Create/Edit Card */}
          <section className="space-y-3 rounded-xl border border-white/10 bg-[#121920] p-3.5">
            <div>
              <h2 className="text-[13px] font-extrabold text-white">ثبت و ویرایش مسابقه جدید</h2>
              <p className="mt-0.5 flex items-center gap-1.5 text-[10px] text-zg-muted">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                <span>ثبت مسابقه جدید و وقایع بازی</span>
              </p>
            </div>

            {/* Age Group */}
            <div>
              <label className="mb-1 block text-[10px] text-zg-muted">رده سنی</label>
              <select
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#0D1318] px-3 py-2 text-xs text-white outline-none focus:border-[#10B981]"
              >
                <option value="u15">زیر ۱۵ سال (نوجوانان)</option>
                <option value="u14">زیر ۱۴ سال (نونهالان)</option>
                <option value="u21">امید (زیر ۲۱ سال)</option>
              </select>
            </div>

            {/* Home vs Away Teams */}
            <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
              <div>
                <label className="mb-1 block text-[10px] text-zg-muted">تیم میزبان</label>
                <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0D1318] px-2 py-1.5">
                  <ClubCrest teamName={homeTeam} size={20} />
                  <select
                    value={homeTeam}
                    onChange={(e) => setHomeTeam(e.target.value)}
                    className="w-full bg-transparent text-[11px] font-bold text-white outline-none"
                  >
                    {TEAMS.map((t) => (
                      <option key={t} value={t} className="bg-[#0D1318]">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <span className="pb-2 text-[10px] font-black text-zg-muted">VS</span>

              <div>
                <label className="mb-1 block text-[10px] text-zg-muted">تیم مهمان</label>
                <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0D1318] px-2 py-1.5">
                  <ClubCrest teamName={awayTeam} size={20} />
                  <select
                    value={awayTeam}
                    onChange={(e) => setAwayTeam(e.target.value)}
                    className="w-full bg-transparent text-[11px] font-bold text-white outline-none"
                  >
                    {TEAMS.map((t) => (
                      <option key={t} value={t} className="bg-[#0D1318]">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Scores & Status */}
            <div className="grid grid-cols-[72px_72px_1fr] gap-2">
              <div>
                <label className="mb-1 block text-[10px] text-zg-muted">گل میزبان:</label>
                <input
                  value={homeScore}
                  onChange={(e) => setHomeScore(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#0D1318] px-2.5 py-2 text-center text-xs font-extrabold text-white outline-none focus:border-[#10B981]"
                />
              </div>
              <div>
                <label className="mb-1 block text-[10px] text-zg-muted">گل مهمان:</label>
                <input
                  value={awayScore}
                  onChange={(e) => setAwayScore(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#0D1318] px-2.5 py-2 text-center text-xs font-extrabold text-white outline-none focus:border-[#10B981]"
                />
              </div>
              <div className="self-end">
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#0D1318] px-2.5 py-2 text-xs text-white outline-none focus:border-[#10B981]"
                >
                  <option value="finished">پایان بازی (FT)</option>
                  <option value="live">زنده (LIVE)</option>
                  <option value="scheduled">برنامه‌ریزی شده</option>
                </select>
              </div>
            </div>

            {/* Date & Venue */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-[10px] text-zg-muted">تاریخ مسابقه</label>
                <input
                  value={matchDate}
                  onChange={(e) => setMatchDate(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#0D1318] px-2.5 py-2 text-[11px] text-white outline-none focus:border-[#10B981]"
                />
              </div>
              <div>
                <label className="mb-1 block text-[10px] text-zg-muted">زمین / ورزشگاه</label>
                <input
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#0D1318] px-2.5 py-2 text-[11px] text-white outline-none focus:border-[#10B981]"
                />
              </div>
            </div>

            {/* Match Events */}
            <div ref={eventsRef} className="space-y-2 pt-1">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold text-white">ثبت وقایع بازی</h3>
              </div>

              <div className="grid grid-cols-[54px_92px_1fr_1fr_38px] gap-1 px-1 text-[9px] text-zg-muted">
                <span>دقیقه</span>
                <span>نوع</span>
                <span>بازیکن:</span>
                <span>پاس گل:</span>
                <span />
              </div>

              <div className="space-y-1.5">
                {events.map((ev) => {
                  const isEditing = editingEventId === ev.id;
                  return (
                    <div
                      key={ev.id}
                      className="grid grid-cols-[54px_92px_1fr_1fr_38px] items-center gap-1 rounded-lg border border-white/10 bg-[#0D1318] px-1.5 py-1.5 text-[10px]"
                    >
                      {isEditing ? (
                        <input
                          value={ev.minute}
                          onChange={(e) => handleUpdateEvent(ev.id, { minute: e.target.value })}
                          className="w-full rounded bg-[#16202A] px-1 py-0.5 text-center text-white outline-none"
                        />
                      ) : (
                        <span className="text-center font-semibold text-zg-muted">دقیقه {ev.minute}</span>
                      )}

                      <select
                        value={ev.type}
                        onChange={(e) =>
                          handleUpdateEvent(ev.id, { type: e.target.value as EditableEvent["type"] })
                        }
                        className="w-full bg-transparent text-[10px] font-semibold text-white outline-none"
                      >
                        {Object.entries(EVENT_TYPE_LABELS).map(([k, label]) => (
                          <option key={k} value={k} className="bg-[#0D1318]">
                            {label}
                          </option>
                        ))}
                      </select>

                      {isEditing ? (
                        <input
                          value={ev.playerName}
                          onChange={(e) => handleUpdateEvent(ev.id, { playerName: e.target.value })}
                          className="w-full rounded bg-[#16202A] px-1.5 py-0.5 text-white outline-none"
                        />
                      ) : (
                        <span className="truncate font-bold text-white">{ev.playerName}</span>
                      )}

                      <input
                        value={ev.assistName}
                        placeholder="—"
                        onChange={(e) => handleUpdateEvent(ev.id, { assistName: e.target.value })}
                        className="w-full rounded border border-white/10 bg-[#121920] px-1.5 py-1 text-[10px] text-white placeholder:text-zg-muted/40 outline-none focus:border-[#10B981]"
                      />

                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => setEditingEventId(isEditing ? null : ev.id)}
                          aria-label="ویرایش واقعه"
                          className="text-zg-muted hover:text-white"
                        >
                          <Pencil className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteEvent(ev.id)}
                          aria-label="حذف واقعه"
                          className="text-red-400/80 hover:text-red-400"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleAddEvent}
                className="flex w-full items-center justify-center gap-1 py-1.5 text-[11px] font-bold text-[#10B981] hover:text-[#34D399]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>افزودن واقعه جدید (گل، پاس‌گل، کارت قرمز)</span>
              </button>
            </div>
          </section>

          {/* Album Upload Card */}
          <section ref={albumRef} className="space-y-2.5 rounded-xl border border-white/10 bg-[#121920] p-3.5">
            <div>
              <h3 className="text-xs font-extrabold text-white">آپلود آلبوم عکس مسابقه</h3>
              <p className="text-[10px] text-zg-muted">
                آپلود تصاویر آلبوم ({selectedFileCount.toLocaleString("fa-IR")} عکس)
              </p>
            </div>

            <div className="grid grid-cols-[1fr_104px] gap-2.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-[#0D1318] p-3 text-center transition-colors hover:border-[#10B981]"
              >
                <UploadCloud className="mb-1.5 h-5 w-5 text-zg-muted" />
                <span className="text-[10px] font-bold text-white/90">
                  انتخاب یا رها کردن عکس‌های مسابقه (JPG/PNG)
                </span>
                <span className="mt-1 text-[9px] text-zg-muted">
                  واترمارک ZGoal به‌طور خودکار اعمال خواهد شد
                </span>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/jpeg,image/png"
                className="hidden"
                onChange={(e) => handleFilesSelected(e.target.files)}
              />

              <div className="grid grid-cols-2 gap-1.5">
                {previews.slice(0, 4).map((src, idx) => (
                  <div
                    key={`${src}-${idx}`}
                    className="aspect-square overflow-hidden rounded-lg border border-white/10 bg-[#0D1318]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={`پیش‌نمایش ${idx + 1}`} className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Publish News Card */}
          <section ref={newsRef} className="space-y-2 rounded-xl border border-white/10 bg-[#121920] p-3.5">
            <h3 className="text-xs font-extrabold text-white">انتشار خبر جدید</h3>
            <input
              value={newsTitle}
              onChange={(e) => setNewsTitle(e.target.value)}
              placeholder="عنوان خبر: ..."
              className="w-full rounded-lg border border-white/10 bg-[#0D1318] px-3 py-2 text-[11px] text-white outline-none focus:border-[#10B981]"
            />
          </section>

          {/* Primary Publish CTA */}
          <button
            type="button"
            disabled={saving}
            onClick={handlePublishAll}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] py-3 text-xs font-extrabold text-white shadow-lg shadow-[#10B981]/20 transition-colors hover:bg-[#059669] disabled:opacity-60"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{saving ? "در حال ثبت و انتشار..." : "ثبت و انتشار نهایی مسابقه"}</span>
          </button>
        </div>
      )}

      {tab === "matches" && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold">مدیریت مسابقات</h2>
            <button
              type="button"
              onClick={handleResetNewMatch}
              className="rounded-lg bg-[#10B981] px-3 py-1.5 text-xs font-bold text-white"
            >
              + مسابقه جدید
            </button>
          </div>
          {MATCHES.map((m) => (
            <div
              key={m.id}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#121920] p-3 text-xs"
            >
              <div>
                <strong>
                  {m.homeTeam} - {m.awayTeam}
                </strong>
                <div className="text-[10px] text-zg-muted">{m.leagueName}</div>
              </div>
              <span dir="ltr" className="rounded border border-white/10 bg-[#0D1318] px-2 py-1 font-extrabold">
                {m.homeScore} - {m.awayScore}
              </span>
            </div>
          ))}
        </div>
      )}

      {tab === "albums" && (
        <div className="space-y-3">
          <h2 className="text-sm font-extrabold">آپلود عکس در آلبوم مسابقه</h2>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full rounded-xl border border-dashed border-white/20 bg-[#121920] p-5 text-center text-xs text-zg-muted hover:border-[#10B981]"
          >
            انتخاب عکس‌های مسابقه برای آپلود و اعمال خودکار واترمارک مرکزی ZGoal
          </button>
        </div>
      )}

      {tab === "news" && (
        <div className="space-y-2.5">
          <h2 className="text-sm font-extrabold">اخبار داغ</h2>
          {NEWS_ITEMS.map((n) => (
            <div key={n.id} className="rounded-xl border border-white/10 bg-[#121920] p-3 text-xs font-bold">
              {n.title}
            </div>
          ))}
        </div>
      )}

      {tab === "settings" && (
        <div className="space-y-2.5 text-xs">
          <h2 className="text-sm font-extrabold">تعرفه پلکانی و پکیج‌ها</h2>
          <div className="rounded-xl border border-white/10 bg-[#121920] p-3">
            عکس اول: <strong className="text-[#10B981]">۷۰٬۰۰۰ تومان</strong> — هر عکس اضافه:{" "}
            <strong className="text-[#10B981]">۶۰٬۰۰۰ تومان</strong>
          </div>
        </div>
      )}
    </div>
  );
}
