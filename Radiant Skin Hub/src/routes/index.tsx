import { createFileRoute } from "@tanstack/react-router";
import vanityAsset from "@/assets/studio.jpeg.asset.json";
import consultAsset from "@/assets/bottles.jpeg.asset.json";
import shLogo from "@/assets/sh-logo.png";
const vanityImg = vanityAsset.url;
const consultImg = consultAsset.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Skinlicious by Hanin | Advanced Skin & Laser Treatments" },
      { name: "description", content: "Personalized laser hair removal, skin treatments, microneedling, body contouring & spray tans in Milton, Ontario." },
      { property: "og:title", content: "Skinlicious by Hanin" },
      { property: "og:description", content: "Advanced treatments. Real results. Personalized care." },
    ],
  }),
  component: Index,
});

const BOOKING_URL = "https://www.vagaro.com/skinlicious";

const treatments = [
  {
    title: "Laser Hair Removal",
    desc: "Alma Soprano Ice technology for safe, effective, and comfortable hair removal on all skin types. Smooth, healthy results.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-12 w-12">
        <path d="M10 38 L30 18 L38 26 L18 46 Z" /><circle cx="34" cy="22" r="3" /><path d="M6 42 L14 34" />
      </svg>
    ),
  },
  {
    title: "Skin Treatments",
    desc: "Customized facials targeting acne, dullness, dehydration, texture & pigmentation — tailored for glowing results.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-12 w-12">
        <path d="M30 8c-9 0-15 7-15 16 0 8 5 16 13 16 4 0 7-2 7-5v-4l4-2-2-5 2-3-3-3 1-4-4-1-3-5z" />
        <circle cx="26" cy="22" r="1" fill="currentColor" /><path d="M6 14l3 1M6 22l3 0M8 30l2-2" />
      </svg>
    ),
  },
  {
    title: "Microneedling & Skin Boosters",
    desc: "Microneedling, Dermastamp, Salmon DNA, Exosomes & NCTF — deep rejuvenation, hydration and refined texture.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-12 w-12">
        <path d="M8 40 L32 16" /><path d="M30 14 L34 18" /><circle cx="38" cy="10" r="1" fill="currentColor" />
        <circle cx="42" cy="14" r="1" fill="currentColor" /><circle cx="36" cy="18" r="1" fill="currentColor" />
        <circle cx="40" cy="22" r="1" fill="currentColor" /><path d="M6 42l4-4" />
      </svg>
    ),
  },
  {
    title: "Pigmentation & Vascular",
    desc: "Harmony XL technology to treat pigmentation, sun spots, redness, broken capillaries & uneven tone.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-12 w-12">
        <circle cx="24" cy="24" r="6" />
        {[...Array(8)].map((_, i) => {
          const a = (i * Math.PI) / 4;
          return <circle key={i} cx={24 + Math.cos(a) * 14} cy={24 + Math.sin(a) * 14} r="1.5" />;
        })}
      </svg>
    ),
  },
  {
    title: "Body Contouring",
    desc: "Noninvasive RF skin tightening, cavitation & body sculpting to tighten, tone and contour targeted areas.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-12 w-12">
        <path d="M18 8c0 4 2 6 2 10s-4 6-4 12 4 8 4 12c0 0 2-2 4-2s4 2 4 2c0-4 4-6 4-12s-4-8-4-12 2-6 2-10" />
      </svg>
    ),
  },
  {
    title: "Spray Tan",
    desc: "Natural-looking custom spray tans for an even, flawless glow — customized to your preferred shade.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-12 w-12">
        <circle cx="24" cy="24" r="7" />
        {[...Array(8)].map((_, i) => {
          const a = (i * Math.PI) / 4;
          return <line key={i} x1={24 + Math.cos(a) * 11} y1={24 + Math.sin(a) * 11} x2={24 + Math.cos(a) * 17} y2={24 + Math.sin(a) * 17} />;
        })}
      </svg>
    ),
  },
];

const whyChoose = [
  { title: "Personalized Care", desc: "Every treatment is customized based on your skin goals, concerns, and comfort.",
    icon: <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1" className="h-9 w-9"><circle cx="16" cy="12" r="5"/><path d="M6 28c0-6 4-10 10-10s10 4 10 10"/></svg> },
  { title: "Advanced Technology", desc: "Professional grade devices and advanced treatments focused on real results.",
    icon: <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1" className="h-9 w-9"><path d="M16 3l11 4v9c0 7-5 12-11 13C10 28 5 23 5 16V7z"/><path d="M12 16l3 3 6-7"/></svg> },
  { title: "Visible Results", desc: "Treatments designed to improve skin health, texture, tone, and confidence.",
    icon: <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1" className="h-9 w-9"><path d="M16 27s-10-6-10-14a6 6 0 0110-4 6 6 0 0110 4c0 8-10 14-10 14z"/></svg> },
  { title: "Luxury Experience", desc: "A calm, welcoming environment where clients can relax and feel cared for.",
    icon: <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1" className="h-9 w-9"><path d="M16 4l2 6 6 1-4 5 1 7-5-3-5 3 1-7-4-5 6-1z"/></svg> },
];

function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center leading-none ${className}`}>
      <img src={shLogo} alt="Skinlicious by Hanin" className="h-14 w-14 object-contain" />
      <span className="font-display tracking-[0.35em] text-[0.7rem] text-foreground mt-1">SKINLICIOUS</span>
      <span className="tracking-[0.3em] text-[0.55rem] text-muted-foreground mt-0.5">BY HANIN</span>
    </div>
  );
}

function Index() {
  const nav = ["Home", "Services", "About", "Pricing", "Results", "FAQ", "Contact"];
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="px-6 md:px-12 pt-6 pb-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
          <Logo />
          <nav className="hidden lg:flex items-center gap-8 text-[0.7rem] tracking-[0.25em] uppercase text-foreground/80">
            {nav.map((n) => (
              <a key={n} href="#" className={n === "Home" ? "text-primary" : "hover:text-primary transition"}>{n}</a>
            ))}
          </nav>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
             className="hidden md:inline-block bg-primary text-primary-foreground px-7 py-3.5 text-[0.7rem] tracking-[0.25em] uppercase hover:bg-accent transition">
            Book Appointment
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 md:px-12 pt-6 pb-20 md:pb-28">
        <div className="max-w-3xl mx-auto text-center">
          <div>
            <h1 className="font-display text-5xl md:text-7xl leading-[1.05] text-foreground">
              Confidence<br />Starts with<br />
              <span className="italic-display">Beautiful Skin</span>
            </h1>
            <p className="mt-8 text-base md:text-lg text-foreground/80 max-w-md mx-auto">
              Advanced treatments. Real results.<br />Personalized care.
            </p>
            <div className="my-8 h-px w-20 bg-primary/60 mx-auto" />
            <p className="text-sm text-muted-foreground italic font-display text-lg">
              Your skin. Your goals. Our expertise.
            </p>
            <div className="mt-10 flex items-center justify-center gap-6 flex-wrap">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
                 className="bg-primary text-primary-foreground px-8 py-4 text-[0.7rem] tracking-[0.25em] uppercase hover:bg-accent transition">
                Book Your Appointment
              </a>
              <a href="#treatments" className="flex items-center gap-3 text-[0.7rem] tracking-[0.25em] uppercase">
                <span className="h-10 w-10 rounded-full border border-primary flex items-center justify-center">
                  <svg viewBox="0 0 12 12" className="h-3 w-3 fill-primary"><path d="M2 1l9 5-9 5z" /></svg>
                </span>
                View Treatments
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section id="treatments" className="px-6 md:px-12 py-20 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <p className="eyebrow">Treatments Designed For</p>
            <h2 className="font-display text-4xl md:text-5xl mt-4">
              Real <span className="italic-display">Results</span>
            </h2>
            <div className="mx-auto mt-4 h-px w-16 bg-primary/60" />
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-px bg-border">
            {treatments.map((t) => (
              <div key={t.title} className="bg-card p-7 flex flex-col items-center text-center">
                <div className="text-primary">{t.icon}</div>
                <h3 className="font-display text-xl mt-5 leading-tight">{t.title}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground mt-3 flex-1">{t.desc}</p>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
                   className="mt-5 text-[0.65rem] tracking-[0.25em] uppercase text-primary inline-flex items-center gap-2">
                  Learn More <span aria-hidden>→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="grid md:grid-cols-2 bg-secondary">
        <div className="relative min-h-[320px] md:min-h-[520px]">
          <img src={vanityImg} alt="Skinlicious vanity" loading="lazy" width={1024} height={1024} className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <div className="px-6 md:px-14 py-16 md:py-20">
          <p className="eyebrow">Why Clients Choose</p>
          <h2 className="font-display text-4xl md:text-5xl mt-4">
            Skinlicious by <span className="italic-display">Hanin</span>
          </h2>
          <div className="mt-12 grid sm:grid-cols-2 gap-10">
            {whyChoose.map((w) => (
              <div key={w.title} className="text-center sm:text-left">
                <div className="text-primary inline-flex">{w.icon}</div>
                <h3 className="font-display text-lg mt-4">{w.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed mt-2">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation */}
      <section className="relative">
        <img src={consultImg} alt="" loading="lazy" width={1280} height={640} className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-secondary/70" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-display text-3xl md:text-4xl">Not Sure What Treatment You Need?</h2>
            <p className="mt-4 text-sm text-foreground/80 max-w-md">
              Book a consultation and we'll create a customized treatment plan based on your skin goals and concerns.
            </p>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
               className="mt-8 inline-block bg-primary text-primary-foreground px-10 py-4 text-[0.7rem] tracking-[0.25em] uppercase hover:bg-accent transition">
              Book Now
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-12 py-16 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
          <div>
            <Logo className="!items-start" />
            <p className="text-xs text-muted-foreground mt-6 leading-relaxed max-w-[14rem]">
              Advanced skin and laser treatments focused on real results, healthy skin, and personalized care.
            </p>
          </div>
          <div>
            <p className="eyebrow">Quick Links</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {["Home","Services","About","Pricing","Results","FAQ","Contact"].map(l =>
                <li key={l}><a href="#" className="hover:text-primary transition">{l}</a></li>
              )}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Services</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {treatments.map(t => <li key={t.title}>{t.title}</li>)}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Contact</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li className="flex items-center gap-3"><span className="h-7 w-7 rounded-full border border-primary/40 grid place-items-center text-primary text-xs">◉</span> Milton, Ontario</li>
              <li className="flex items-center gap-3"><span className="h-7 w-7 rounded-full border border-primary/40 grid place-items-center text-primary text-xs">☏</span> 416-704-3435</li>
              <li className="flex items-center gap-3"><span className="h-7 w-7 rounded-full border border-primary/40 grid place-items-center text-primary text-xs">@</span> Skinlicious.byhanin@gmail.com</li>
              <li className="flex items-center gap-3"><span className="h-7 w-7 rounded-full border border-primary/40 grid place-items-center text-primary text-xs">IG</span> <a href="https://www.instagram.com/skinlicious.byhanin" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">skinlicious.byhanin</a></li>
            </ul>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
               className="mt-6 inline-block bg-primary text-primary-foreground px-7 py-3.5 text-[0.7rem] tracking-[0.25em] uppercase hover:bg-accent transition">
              Book Appointment
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-border flex flex-col md:flex-row justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Skinlicious by Hanin. All rights reserved.</p>
          <div className="flex gap-6"><a href="#">Privacy Policy</a><a href="#">Terms & Conditions</a></div>
        </div>
      </footer>
    </div>
  );
}
