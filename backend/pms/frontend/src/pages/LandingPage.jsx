import { CalendarDays, RefreshCw, Sparkles, Receipt, Users, BarChart3, Check } from "lucide-react";
import { Link } from "react-router";
import { useAuth } from "../store/useAuth.js";

// ---- Edit these to match your product ----
const BRAND = "Stayline";
const SIGNUP_URL = "#";
const DEMO_URL = "#";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Instrument+Sans:wght@400..700&display=swap');
.font-display{font-family:'Bricolage Grotesque',system-ui,sans-serif}
.font-body{font-family:'Instrument Sans',system-ui,sans-serif}
@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.bar{transform-origin:left;animation:grow .6s cubic-bezier(.2,.7,.2,1) both}
@media (prefers-reduced-motion:reduce){.bar{animation:none}}
`;

// ---- Hero calendar data (a "tape chart", the screen every front desk lives in) ----
const days = Array.from({ length: 10 }, (_, i) => ({
  n: 14 + i,
  w: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i % 7],
}));
const rooms = [["101", "Double"], ["102", "Double"], ["103", "Twin"], ["201", "Suite"], ["202", "Suite"], ["301", "Family"]];
const tones = {
  teal: "bg-[#1F7A6D] text-white",
  brass: "bg-[#E3B866] text-[#2B1D05]",
  ink: "bg-[#0F2233] text-white",
  hold: "bg-[#E4EAE8] text-[#3C4F5C] border border-dashed border-[#9AAFA8]",
};
// [room row, start column, nights, label, tone]
const bookings = [
  [0, 0, 3, "Amna Raza", "teal"], [0, 4, 4, "J. Whitfield", "brass"],
  [1, 1, 5, "Hassan Ali", "ink"], [1, 7, 3, "Repairs", "hold"],
  [2, 0, 2, "Sara Khan", "brass"], [2, 3, 3, "M. Okafor", "teal"], [2, 7, 3, "Lee family", "ink"],
  [3, 0, 6, "Dr. Farah Noor", "teal"], [3, 6, 4, "Kim & Park", "brass"],
  [4, 2, 3, "Bilal Ahmed", "ink"], [4, 5, 2, "Hold", "hold"], [4, 7, 3, "N. Haddad", "teal"],
  [5, 0, 4, "Usman family", "brass"], [5, 5, 5, "Chen group", "teal"],
];

const features = [
  { icon: CalendarDays, title: "Drag-and-drop calendar", text: "See every room and booking at a glance. Move a guest to another room by dragging the reservation." },
  { icon: RefreshCw, title: "Channel sync", text: "Bookings from Booking.com, Airbnb and your own site land in one place. Availability updates everywhere, so you never double-book." },
  { icon: Sparkles, title: "Housekeeping board", text: "Rooms switch to ready the moment cleaners mark them done. The front desk sees it instantly." },
  { icon: Receipt, title: "Billing and invoices", text: "Take deposits, split bills and send invoices that match what each guest actually owes." },
  { icon: Users, title: "Guest profiles", text: "Past stays, preferences and notes show up at check-in, so regulars feel recognised." },
  { icon: BarChart3, title: "Live reports", text: "Occupancy, average daily rate and revenue per room, updated as bookings come in." },
];

const plans = [
  { name: "Starter", price: "$49", note: "Up to 10 rooms", items: ["Room calendar", "Direct booking page", "Invoices and deposits", "Email support"] },
  { name: "Growth", price: "$129", note: "Up to 50 rooms", featured: true, items: ["Everything in Starter", "Channel sync", "Housekeeping board", "Occupancy and revenue reports"] },
  { name: "Enterprise", price: "Custom", note: "50+ rooms or several properties", items: ["Everything in Growth", "Multi-property dashboard", "Custom integrations", "Dedicated onboarding"] },
];

const btn =
  "inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F7A6D]";

export default function LandingPage() {
    const isAuthenticated = useAuth(state => state.isAuthenticated)
  return (
    <div className="font-body min-h-screen bg-[#F3F6F5] text-[#0F2233]">
      <style>{css}</style>

      {/* Nav */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a href="#" className="font-display text-xl font-bold tracking-tight">{BRAND}</a>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <a href="#features" className="hidden hover:text-[#1F7A6D] sm:inline">Features</a>
          <a href="#pricing" className="hidden hover:text-[#1F7A6D] sm:inline">Pricing</a>
          {
            isAuthenticated ? 
            <Link to="/dashboard" className="hover:text-[#1F7A6D]">Dashboard</Link>:
            <Link to="/auth/login" className="hover:text-[#1F7A6D]">Sign in</Link>
          }
          <a href={SIGNUP_URL} className={`${btn} bg-[#0F2233] !py-2 text-white hover:bg-[#1B3550]`}>Start free trial</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-12 md:pt-20">
        <h1 className="font-display max-w-3xl text-5xl font-bold leading-[1.03] tracking-tight md:text-7xl">
          Every room, every booking, on one calendar.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#3C4F5C]">
          {BRAND} is the property management system for hotels, guesthouses and rental homes. Take bookings, assign rooms, and keep housekeeping and billing in sync.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={SIGNUP_URL} className={`${btn} bg-[#1F7A6D] text-white hover:bg-[#17624F]`}>Start free trial</a>
          <a href={DEMO_URL} className={`${btn} border border-[#0F2233]/20 hover:bg-white`}>Book a demo</a>
          <span className="text-sm text-[#5B6F7A]">14 days free. No card needed.</span>
        </div>

        <div className="mt-14 overflow-hidden rounded-xl border border-[#DCE5E2] bg-white shadow-[0_20px_50px_-20px_rgba(15,34,51,0.35)]">
          <div className="flex items-center justify-between border-b border-[#DCE5E2] px-4 py-3 text-sm">
            <span className="font-semibold">Room calendar</span>
            <span className="text-[#5B6F7A]">14–23 December</span>
          </div>
          <div className="overflow-x-auto" role="img" aria-label="Sample room calendar showing reservations across ten days">
            <div
              className="grid min-w-[44rem]"
              style={{ gridTemplateColumns: "5.5rem repeat(10, minmax(0, 1fr))", gridTemplateRows: "2.75rem repeat(6, 3rem)" }}
            >
              {days.map((d, i) => (
                <div key={d.n} style={{ gridRow: 1, gridColumn: i + 2 }}
                  className={`flex flex-col items-center justify-center border-l border-[#DCE5E2] text-xs ${i === 0 ? "bg-[#EAF4F1] font-semibold" : "text-[#5B6F7A]"}`}>
                  <span>{d.w}</span><span className="text-sm text-[#0F2233]">{d.n}</span>
                </div>
              ))}
              {rooms.map(([num, type], ri) => (
                <div key={num} style={{ display: "contents" }}>
                  <div style={{ gridRow: ri + 2, gridColumn: 1 }} className="flex flex-col justify-center border-t border-[#DCE5E2] px-3">
                    <span className="text-sm font-semibold">{num}</span>
                    <span className="text-xs text-[#5B6F7A]">{type}</span>
                  </div>
                  {days.map((d, ci) => (
                    <div key={d.n} style={{ gridRow: ri + 2, gridColumn: ci + 2 }}
                      className={`border-l border-t border-[#DCE5E2] ${ci === 0 ? "bg-[#EAF4F1]" : ""}`} />
                  ))}
                </div>
              ))}
              {bookings.map(([r, s, len, label, tone], i) => (
                <div key={i} style={{ gridRow: r + 2, gridColumn: `${s + 2} / span ${len}`, animationDelay: `${i * 60}ms` }}
                  className={`bar m-1 flex items-center truncate rounded-md px-2 text-xs font-medium ${tones[tone]}`}>
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Everything the front desk touches, in one place</h2>
            <p className="mt-4 max-w-sm leading-relaxed text-[#3C4F5C]">Stop juggling spreadsheets, channel extranets and paper notes.</p>
          </div>
          <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <Icon className="mt-1 h-5 w-5 shrink-0 text-[#1F7A6D]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold">{title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#3C4F5C]">{text}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Pricing that grows with your rooms</h2>
        <p className="mt-3 text-[#3C4F5C]">Prices are per month. Change plans any time.</p>
        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3">
          {plans.map((p) => (
            <div key={p.name}
              className={`flex flex-col rounded-xl p-7 ${p.featured ? "bg-[#0F2233] text-white md:-my-3 md:py-10" : "border border-[#DCE5E2] bg-white"}`}>
              <h3 className="font-display text-xl font-bold">{p.name}</h3>
              <p className="mt-3 flex items-baseline gap-1">
                <span className="font-display text-4xl font-bold">{p.price}</span>
                {p.price !== "Custom" && <span className={p.featured ? "text-white/60" : "text-[#5B6F7A]"}>/month</span>}
              </p>
              <p className={`mt-1 text-sm ${p.featured ? "text-white/70" : "text-[#5B6F7A]"}`}>{p.note}</p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? "text-[#E3B866]" : "text-[#1F7A6D]"}`} aria-hidden="true" />
                    {it}
                  </li>
                ))}
              </ul>
              <a href={p.price === "Custom" ? DEMO_URL : SIGNUP_URL}
                className={`${btn} mt-8 ${p.featured ? "bg-[#E3B866] text-[#2B1D05] hover:bg-[#EBC57D]" : "border border-[#0F2233]/20 hover:bg-[#F3F6F5]"}`}>
                {p.price === "Custom" ? "Talk to us" : "Start free trial"}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA + footer */}
      <section className="bg-[#1F7A6D] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center">
          <h2 className="font-display max-w-xl text-3xl font-bold tracking-tight md:text-4xl">Run your property from one screen.</h2>
          <a href={SIGNUP_URL} className={`${btn} bg-white text-[#0F2233] hover:bg-[#F3F6F5]`}>Start free trial</a>
        </div>
      </section>
      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-8 text-sm text-[#5B6F7A]">
        <span>© {new Date().getFullYear()} {BRAND}. All rights reserved.</span>
        <span className="flex gap-5"><a href="#" className="hover:text-[#0F2233]">Privacy</a><a href="#" className="hover:text-[#0F2233]">Terms</a><a href="#" className="hover:text-[#0F2233]">Contact</a></span>
      </footer>
    </div>
  );
}