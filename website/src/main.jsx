import React, { useEffect, useLayoutEffect, useMemo, useRef, useState, createContext, useContext } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useSearchParams,
} from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarCheck,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Droplets,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Radio,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Star,
  Wrench,
  X,
  Zap,
  Download,
  Play,
  Globe,
} from "lucide-react";
import Aura from "./Aura";
import "./style.css";

gsap.registerPlugin(ScrollTrigger);

const LangCtx = createContext("en");
const useLang = () => useContext(LangCtx);

const services = [
  {
    id: "cooling",
    icon: Snowflake,
    name: "AC & Cooling",
    sw: "AC na Kupoeza",
    summary:
      "Diagnostics, servicing, and repair for split units that aren’t keeping up.",
    swSummary: "Uchunguzi na ukarabati wa AC zinazoshindwa kupoza.",
    issue: "My AC is running but not cooling.",
    range: [45000, 80000],
  },
  {
    id: "plumbing",
    icon: Droplets,
    name: "Plumbing",
    sw: "Plumbing",
    summary: "Find the cause of leaks, slow drains, and water pressure issues.",
    swSummary: "Tafuta sababu ya kuvuja, maji polepole na shinikizo la maji.",
    issue: "My kitchen sink is leaking.",
    range: [40000, 75000],
  },
  {
    id: "electrical",
    icon: Zap,
    name: "Electrical",
    sw: "Umeme",
    summary: "Get help with faulty outlets, lighting, and power interruptions.",
    swSummary: "Msaada wa soketi, taa na kukatika kwa umeme.",
    issue: "An outlet stopped working.",
    range: [50000, 90000],
  },
  {
    id: "maintenance",
    icon: Wrench,
    name: "Home Maintenance",
    sw: "Matengenezo ya Nyumbani",
    summary: "Tackle small repairs and keep your home working as it should.",
    swSummary: "Rekebisha matatizo madogo na nyumba yako ifanye kazi vizuri.",
    issue: "I need help with a home repair.",
    range: [40000, 70000],
  },
];
const areas = [
  "Mikocheni",
  "Sinza",
  "Kinondoni",
  "Mbezi Beach",
  "Upanga",
  "Kigamboni",
  "Masaki",
  "Ilala",
  "Temeke",
  "Kijitonyama",
];
const money = (value) => new Intl.NumberFormat("en-TZ").format(value);
const nav = [
  ["Services", "/services", "Huduma"],
  ["How it works", "/how-it-works", "Jinsi inavyofanya kazi"],
  ["For partners", "/partners", "Kwa washirika"],
];
const stages = [
  "Fundi yuko njiani",
  "Fundi amefika",
  "Kazi inaendelea",
  "Kazi imekamilika",
];
const steps = [
  [
    "Describe the issue",
    "Eleza tatizo",
    "Tell us what’s happening in your own words. The assistant asks a short follow-up when it helps.",
    "Tuambie kinachoendelea kwa maneno yako. Msaidizi anauliza swali fupi kama inasaidia.",
  ],
  [
    "Review the estimate",
    "Angalia makadirio",
    "Get a starting range in Tanzanian shillings. A technician checks the problem before confirming the final price.",
    "Pata safu ya bei kwa shilingi. Fundi anakagua tatizo kabla ya kuthibitisha bei ya mwisho.",
  ],
  [
    "Follow the visit",
    "Fuata ziara",
    "See when your fundi is on the way, has arrived, and has completed the job.",
    "Ona fundi wako yuko njiani, amefika, na amemaliza kazi.",
  ],
];

const testimonials = [
  {
    name: "Neema K.",
    area: "Mikocheni",
    role: "AC Repair",
    text: "AC yangu haikupooza kwa wiki. DetechX ilinipa makadirio wazi na fundi alifika kwa wakati. Kazi ilikuwa safi kabisa.",
    stars: 5,
  },
  {
    name: "Juma M.",
    area: "Sinza",
    role: "Plumbing",
    text: "Niliweza kufuatilia fundi njiani bila kupiga simu mara kwa mara. Bei ilikuwa kama ilivyokadiriwa. Nimeridhika sana.",
    stars: 5,
  },
  {
    name: "Amina S.",
    area: "Upanga",
    role: "Electrical",
    text: "Huduma ya haraka na ya kitaalamu. Nimepata fundi wa umeme ndani ya saa mbili. Ningependekeza kwa kila mtu.",
    stars: 5,
  },
];

const faqs = [
  {
    q: "Je, DetechX inapatikana Dar es Salaam yote?",
    a: "Ndiyo. Tunaanza na mikoa ya Mikocheni, Sinza, Kinondoni, Mbezi Beach, Upanga, Kigamboni na Masaki. Tunaongeza mikoa zaidi kila mwezi kulingana na mahitaji.",
  },
  {
    q: "Bei zinakadiriaje?",
    a: "Makadirio yanatokana na aina ya huduma na eneo. Bei ya mwisho inathibitishwa na fundi baada ya kukagua tatizo. Hakuna malipo ya ziada yaliyofichwa.",
  },
  {
    q: "Naweza kufuatilia fundi wangu?",
    a: "Ndiyo. Mara fundi anapopangiwa, unaweza kuona hali yake: njiani, amefika, kazi inaendelea, au imekamilika — moja kwa moja kwenye app.",
  },
  {
    q: "Je, ni salama kulipa?",
    a: "Malipo yanafanywa kupitia mifumo salama ya Tanzania kama M-Pesa na Airtel Money. Fedha zinashikiliwa hadi kazi ikamilike.",
  },
  {
    q: "Fundi wanachunguzwa?",
    a: "Fundi wote wanapitia mchakato wa uthibitisho wa kitambulisho na ujuzi kabla ya kuruhusiwa kufanya kazi kwenye jukwa.",
  },
];

function Brand() {
  return (
    <Link className="brand" to="/" aria-label="DetechX home">
      <img src="/mark.svg" alt="" width="33" height="33" />
      Detech<span>X</span>
    </Link>
  );
}
function Button({ to, children, secondary = false, className = "" }) {
  return (
    <Link className={`button ${secondary ? "secondary" : ""} ${className}`} to={to}>
      {children}
    </Link>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const lang = useLang();
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`header wrap ${scrolled ? "scrolled" : ""}`}>
      <div className="scroll-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
      <Brand />
      <button
        className="menu-toggle"
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="site-nav" className={open ? "nav open" : "nav"} aria-label="Main navigation">
        {nav.map(([en, path, sw]) => (
          <NavLink key={path} to={path}>
            {lang === "sw" ? sw : en}
          </NavLink>
        ))}
      </nav>
      <div className="header-actions">
        <a className="header-phone" href="tel:+255700000000" aria-label="Call DetechX">
          <Phone size={15} /> <span>+255 700 000 000</span>
        </a>
        <Button to="/demo" secondary>
          {lang === "sw" ? "Jaribu demo" : "Try the demo"} <ArrowUpRight size={15} />
        </Button>
      </div>
    </header>
  );
}
function Footer() {
  const lang = useLang();
  return (
    <footer className="footer wrap">
      <div className="footer-top">
        <div>
          <Brand />
          <p>
            {lang === "sw"
              ? "Huduma za nyumbani, zimekuwa wazi zaidi.\nDar es Salaam, Tanzania."
              : "Home services, made clearer.\nDar es Salaam, Tanzania."}
          </p>
          <div className="footer-badges">
            <span><ShieldCheck size={13} /> Verified fundis</span>
            <span><BadgeCheck size={13} /> TZS pricing</span>
          </div>
        </div>
        <nav aria-label="Footer navigation">
          <strong>{lang === "sw" ? "Urambazaji" : "Navigate"}</strong>
          {[...nav, ["Interactive demo", "/demo", "Demo"], ["Privacy", "/privacy", "Faragha"]].map(
            ([en, path, sw]) => (
              <Link key={path} to={path}>{lang === "sw" ? sw : en}</Link>
            )
          )}
        </nav>
        <div>
          <strong>{lang === "sw" ? "Wasiliana nasi" : "Contact"}</strong>
          <a href="tel:+255700000000"><Phone size={14} /> +255 700 000 000</a>
          <a href="mailto:hello@detechx.co.tz"><MessageCircle size={14} /> hello@detechx.co.tz</a>
          <span><MapPin size={14} /> Dar es Salaam, Tanzania</span>
        </div>
        <div>
          <strong>{lang === "sw" ? "Pakua app" : "Get the app"}</strong>
          <p className="footer-app-copy">{lang === "sw" ? "Android APK inapatikana sasa." : "Android APK available now."}</p>
          <a className="button small" href="https://github.com/theglorifiedkeys-hub/DetechX/actions/runs/44708639137/artifacts/14616247560" target="_blank" rel="noreferrer">
            <Download size={15} /> APK
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <small>© {new Date().getFullYear()} DetechX. {lang === "sw" ? "Haki zote zimehifadhiwa." : "All rights reserved."}</small>
        <small>{lang === "sw" ? "Imetengenezwa kwa Dar es Salaam" : "Made for Dar es Salaam"}</small>
      </div>
    </footer>
  );
}
function Eyebrow({ children }) {
  return (
    <div className="eyebrow">
      <i />
      {children}
    </div>
  );
}
function ServicesGrid() {
  const lang = useLang();
  return (
    <div className="service-grid">
      {services.map(({ id, icon: Icon, name, sw, summary, swSummary, range }, i) => (
        <Link className="service-card" to={`/demo?service=${id}`} key={id}>
          <div className="service-top">
            <span className="service-icon"><Icon size={22} /></span>
            <span>0{i + 1}</span>
          </div>
          <h3>{lang === "sw" ? sw : name}</h3>
          <p>{lang === "sw" ? swSummary : summary}</p>
          <div className="service-price">
            <span>{lang === "sw" ? "Kuanzia" : "From"}</span>
            <strong>TZS {money(range[0])}</strong>
          </div>
          <span className="card-link">
            {lang === "sw" ? "Jaribu huduma hii" : "Try this service"} <ArrowUpRight size={15} />
          </span>
        </Link>
      ))}
    </div>
  );
}

/* ---------- Interactive pieces ---------- */

function useCounter(target, inView) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const dur = 1400;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);
  return val;
}

function Stat({ value, suffix, label }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const n = useCounter(value, inView);
  return (
    <div className="stat" ref={ref}>
      <strong>{n.toLocaleString("en-TZ")}{suffix}</strong>
      <span>{label}</span>
    </div>
  );
}

function LiveTracker() {
  const [stage, setStage] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setStage((s) => (s + 1) % stages.length), 2200);
    return () => clearInterval(id);
  }, [paused]);
  return (
    <div className="live-tracker" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="live-head">
        <span className="live-dot pulse" />
        <span>LIVE · Mikocheni</span>
        <span className="live-eta">ETA 12 min</span>
      </div>
      <div className="live-map">
        <div className="live-route" style={{ "--p": `${(stage / (stages.length - 1)) * 100}%` }}>
          <span className="live-pin start"><MapPin size={12} /></span>
          <span className="live-pin end"><Wrench size={12} /></span>
          <span className="live-truck"><Radio size={14} /></span>
        </div>
      </div>
      <ol className="live-steps">
        {stages.map((s, i) => (
          <li key={s} className={i <= stage ? "done" : i === stage + 1 ? "next" : ""}>
            <span className="live-check">{i < stage ? <Check size={12} /> : <span className="live-num">{i + 1}</span>}</span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Estimator() {
  const lang = useLang();
  const [id, setId] = useState("cooling");
  const [area, setArea] = useState(areas[0]);
  const [issue, setIssue] = useState("");
  const [show, setShow] = useState(false);
  const svc = services.find((s) => s.id === id);
  const mid = Math.round((svc.range[0] + svc.range[1]) / 2);
  const submit = (e) => { e.preventDefault(); if (issue.trim()) setShow(true); };
  return (
    <form className="estimator" onSubmit={submit}>
      <div className="estimator-head">
        <span className="card-symbol"><Sparkles size={20} /></span>
        <div>
          <strong>{lang === "sw" ? "Kikadiriaji cha haraka" : "Instant estimator"}</strong>
          <small>{lang === "sw" ? "Bei ya makadirio kwa sekunde" : "Get a range in seconds"}</small>
        </div>
        <span className="est-badge">TZS</span>
      </div>
      <label>
        {lang === "sw" ? "Huduma" : "Service"}
        <select value={id} onChange={(e) => { setId(e.target.value); setShow(false); }}>
          {services.map((s) => <option value={s.id} key={s.id}>{lang === "sw" ? s.sw : s.name}</option>)}
        </select>
      </label>
      <label>
        {lang === "sw" ? "Eneo" : "Neighborhood"}
        <select value={area} onChange={(e) => setArea(e.target.value)}>
          {areas.map((a) => <option key={a}>{a}</option>)}
        </select>
      </label>
      <label>
        {lang === "sw" ? "Tatizo lako?" : "What’s wrong?"}
        <input value={issue} onChange={(e) => setIssue(e.target.value)} placeholder={lang === "sw" ? "AC haipozi…" : "My AC is running but not cooling…"} maxLength={120} />
      </label>
      <button className="button full" disabled={!issue.trim()}>
        {lang === "sw" ? "Ona makadirio" : "See estimate"} <ArrowRight size={16} />
      </button>
      {show && (
        <div className="est-result" aria-live="polite">
          <span>{svc.name} · {area}</span>
          <strong>TZS {money(svc.range[0])} – {money(svc.range[1])}</strong>
          <small>{lang === "sw" ? `Kati: TZS ${money(mid)} · Fundi atathibitisha` : `Midpoint: TZS ${money(mid)} · Technician confirms final price`}</small>
          <Link to={`/demo?service=${id}`} className="est-link">{lang === "sw" ? "Endelea kwenye demo" : "Continue to demo"} <ArrowUpRight size={14} /></Link>
        </div>
      )}
    </form>
  );
}

function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(id);
  }, [paused]);
  const t = testimonials[idx];
  return (
    <div className="testimonial" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="stars">{Array.from({ length: t.stars }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
      <blockquote>“{t.text}”</blockquote>
      <div className="testimonial-person">
        <span className="avatar">{t.name[0]}</span>
        <div><strong>{t.name}</strong><small>{t.area} · {t.role}</small></div>
      </div>
      <div className="testimonial-nav">
        <button onClick={() => setIdx((idx - 1 + testimonials.length) % testimonials.length)} aria-label="Previous testimonial"><ChevronLeft size={18} /></button>
        <div className="dots">{testimonials.map((_, i) => <button key={i} onClick={() => setIdx(i)} className={i === idx ? "active" : ""} aria-label={`Testimonial ${i + 1}`} />)}</div>
        <button onClick={() => setIdx((idx + 1) % testimonials.length)} aria-label="Next testimonial"><ChevronRight size={18} /></button>
      </div>
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {faqs.map((f, i) => (
        <div key={f.q} className={`faq-item ${open === i ? "open" : ""}`}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <span>{f.q}</span>
            <ChevronDown size={18} />
          </button>
          <div className="faq-answer"><p>{f.a}</p></div>
        </div>
      ))}
    </div>
  );
}

function Home() {
  const lang = useLang();
  const sw = lang === "sw";
  return (
    <>
      <section className="hero wrap">
        <div className="hero-bg" aria-hidden="true"><Aura /></div>
        <div className="hero-copy">
          <div className="location" data-enter>
            <MapPin size={14} /> {sw ? "IMETENGENEZWA KWA DAR ES SALAAM" : "BUILT FOR DAR ES SALAAM"}
          </div>
          <h1 data-enter>
            {sw ? <>Urekebishaji wa nyumbani.<br />Bila <em>kubahatisha.</em></> : <>Home fixes.<br />Minus the<br /><em>guesswork.</em></>}
          </h1>
          <p data-enter>
            {sw
              ? "Kutoka “tatizo ni nini?” hadi “fundi amefika.” Chambua tatizo, pata makadirio wazi, na fuata ukarabati mahali pamoja."
              : "From “what’s wrong?” to “fundi amefika.” Diagnose the issue, get a clear estimate, and follow the repair in one place."}
          </p>
          <div className="actions" data-enter>
            <Button to="/demo">
              {sw ? "Jaribu DetechX" : "Try DetechX"} <ArrowUpRight size={18} />
            </Button>
            <Button to="/how-it-works" secondary>
              <Play size={15} /> {sw ? "Jinsi inavyofanya kazi" : "See how it works"}
            </Button>
          </div>
          <div className="hero-stats" data-enter>
            <Stat value={1200} suffix="+" label={sw ? "Kazi zimekamilika" : "Jobs completed"} />
            <Stat value={98} suffix="%" label={sw ? "Wateja wameridhika" : "Customer satisfaction"} />
            <Stat value={45} suffix=" min" label={sw ? "Muda wa wastani" : "Avg. response"} />
          </div>
          <div className="hero-trust" data-enter>
            <div className="trust-avatars"><span>NK</span><span>JM</span><span>AS</span><span>+</span></div>
            <span>{sw ? "Wateja 1,200+ wa Dar tayari wanatumia" : "Trusted by 1,200+ Dar households"}</span>
            <span className="trust-stars"><Star size={13} fill="currentColor" /> 4.9</span>
          </div>
        </div>
        <div className="hero-visual" data-enter>
          <img
            className="poster"
            src="/hero.jpg"
            alt="A Dar es Salaam technician inspecting a wall-mounted air conditioner"
            fetchPriority="high"
          />
          <div className="hero-visual-overlay" />
          <div className="image-caption">
            <span>01 / FIELD NOTES</span>
            <span>DAR · TZ</span>
          </div>
          <div className="floating-card assistant-card">
            <span className="card-symbol"><Sparkles size={20} /></span>
            <div>
              <b>AI Diagnostic</b>
              <small>{sw ? "Tatizo la hewa limegunduliwa" : "Possible airflow issue detected"}</small>
            </div>
          </div>
          <div className="floating-card route-card">
            <span className="card-symbol"><Radio size={20} /></span>
            <div>
              <b>Fundi yuko njiani</b>
              <small>Mikocheni, Dar es Salaam</small>
            </div>
            <span className="live-dot pulse" aria-hidden="true" />
          </div>
          <div className="hero-estimator">
            <Estimator />
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...areas, ...areas].map((a, i) => (
            <span key={i}><MapPin size={13} /> {a}</span>
          ))}
        </div>
      </div>

      <div className="feature-strip wrap">
        <div><Sparkles /> {sw ? "Uchunguzi wa mwongozo" : "Guided diagnostics"}</div>
        <div><MapPin /> {sw ? "Ufuatiliaji wa fundi" : "Technician tracking"}</div>
        <div><ShieldCheck /> {sw ? "Makadirio wazi ya TZS" : "Clear TZS estimates"}</div>
        <div><CalendarCheck /> {sw ? "Uthibitisho wa haraka" : "Fast confirmation"}</div>
      </div>

      <section className="section wrap" id="services">
        <Eyebrow>{sw ? "HUDUMA KWA NYUMBA YAKO" : "CARE FOR YOUR SPACE"}</Eyebrow>
        <div className="section-head">
          <h2>{sw ? <>Chagua huduma unayohitaji<span>.</span></> : <>Whatever needs fixing<span>.</span></>}</h2>
          <Link to="/services">{sw ? "Angalia huduma zote" : "Explore services"} <ArrowUpRight size={17} /></Link>
        </div>
        <ServicesGrid />
      </section>

      <section className="section wrap bento-section">
        <Eyebrow>{sw ? "KWANINI DETECHX" : "WHY DETECHX"}</Eyebrow>
        <div className="section-head">
          <h2>{sw ? <>Zaidi ya app tu<span>.</span></> : <>More than just an app<span>.</span></>}</h2>
        </div>
        <div className="bento">
          <article className="bento-card large">
            <span className="bento-icon"><Sparkles size={22} /></span>
            <h3>{sw ? "Uchunguzi wa AI" : "AI Diagnostics"}</h3>
            <p>{sw ? "Eleza tatizo kwa maneno yako. AI inakuuliza maswali sahihi na kupendekeza sababu zinazowezekana kabla ya fundi kufika." : "Describe the problem in your own words. AI asks the right follow-ups and suggests likely causes before the fundi arrives."}</p>
            <div className="bento-demo"><span>“AC haipozi”</span><ArrowRight size={14} /><span>{sw ? "Sababu: chujio chafu" : "Likely: dirty filter"}</span></div>
          </article>
          <article className="bento-card">
            <span className="bento-icon"><Radio size={22} /></span>
            <h3>{sw ? "Ufuatiliaji wa moja kwa moja" : "Live tracking"}</h3>
            <p>{sw ? "Jua fundi wako yuko wapi kwa wakati halisi." : "Know exactly where your fundi is in real time."}</p>
          </article>
          <article className="bento-card">
            <span className="bento-icon"><ShieldCheck size={22} /></span>
            <h3>{sw ? "Bei wazi" : "Transparent pricing"}</h3>
            <p>{sw ? "Makadirio ya TZS kabla ya kazi kuanza. Hakuna gharama zilizofichwa." : "TZS estimates before work starts. No hidden fees."}</p>
          </article>
          <article className="bento-card">
            <span className="bento-icon"><BadgeCheck size={22} /></span>
            <h3>{sw ? "Fundi waliohakikiwa" : "Verified fundis"}</h3>
            <p>{sw ? "Kila fundi anathibitishwa na kupimwa ujuzi." : "Every fundi is identity-checked and skill-tested."}</p>
          </article>
          <article className="bento-card">
            <span className="bento-icon"><MessageCircle size={22} /></span>
            <h3>{sw ? "Mawasiliano rahisi" : "Easy communication"}</h3>
            <p>{sw ? "Zungumza na fundi wako moja kwa moja kwenye app." : "Chat directly with your fundi in the app."}</p>
          </article>
          <article className="bento-card large dark">
            <span className="bento-icon"><Clock3 size={22} /></span>
            <h3>{sw ? "Haraka na ya kuaminika" : "Fast & reliable"}</h3>
            <p>{sw ? "Wastani wa dakika 45 kutoka ombi hadi uthibitisho Dar es Salaam." : "Average 45 minutes from request to confirmation across Dar es Salaam."}</p>
            <div className="bento-stats"><strong>45 min</strong><span>{sw ? "muda wa wastani" : "average response"}</span></div>
          </article>
        </div>
      </section>

      <section className="section wrap split-section">
        <div className="split-copy">
          <Eyebrow>{sw ? "UFUATILIAJI WA MOJA KWA MOJA" : "LIVE TRACKING"}</Eyebrow>
          <h2>{sw ? <>Jua fundi wako<br />yuko wapi<span>.</span></> : <>Know where your<br />fundi is<span>.</span></>}</h2>
          <p>{sw ? "Hakuna tena kupiga simu mara kwa mara. Fuata kila hatua kutoka kuondoka hadi kukamilisha kazi." : "No more chasing with phone calls. Follow every step from dispatch to completion."}</p>
          <ul className="check-list">
            <li><Check size={16} /> {sw ? "Arifa za wakati halisi" : "Real-time notifications"}</li>
            <li><Check size={16} /> {sw ? "Ramani ya Esri ya mitaa halisi" : "Esri map of real streets"}</li>
            <li><Check size={16} /> {sw ? "Muda wa kufika unaokadiriwa" : "Estimated arrival time"}</li>
          </ul>
          <Button to="/demo">{sw ? "Jaribu ufuatiliaji" : "Try tracking"} <ArrowUpRight size={16} /></Button>
        </div>
        <LiveTracker />
      </section>

      <section className="section wrap">
        <Eyebrow>{sw ? "JINSI INAVYOFANYA KAZI" : "HOW IT WORKS"}</Eyebrow>
        <div className="section-head">
          <h2>{sw ? <>Hatua tatu tu<span>.</span></> : <>Three simple steps<span>.</span></>}</h2>
          <Link to="/how-it-works">{sw ? "Jifunze zaidi" : "Learn more"} <ArrowUpRight size={17} /></Link>
        </div>
        <div className="steps">
          {steps.map(([enTitle, swTitle, enCopy, swCopy], index) => (
            <article key={enTitle}>
              <span>0{index + 1}</span>
              <h3>{sw ? swTitle : enTitle}</h3>
              <p>{sw ? swCopy : enCopy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap testimonial-section">
        <Eyebrow>{sw ? "WATEJA WETU" : "TESTIMONIALS"}</Eyebrow>
        <div className="section-head">
          <h2>{sw ? <>Wateja wa Dar wanasema<span>.</span></> : <>Dar customers say<span>.</span></>}</h2>
        </div>
        <Testimonials />
      </section>

      <section className="section wrap faq-section">
        <div className="faq-copy">
          <Eyebrow>FAQ</Eyebrow>
          <h2>{sw ? <>Maswali ya mara<br />kwa mara<span>.</span></> : <>Frequently asked<br />questions<span>.</span></>}</h2>
          <p>{sw ? "Huwezi kupata jibu? Wasiliana nasi." : "Can’t find an answer? Talk to us."}</p>
          <a className="button secondary" href="mailto:hello@detechx.co.tz"><MessageCircle size={16} /> hello@detechx.co.tz</a>
        </div>
        <Faq />
      </section>

      <section className="wrap editorial">
        <img src="/services.jpg" loading="lazy" alt="Sunlit home interior with a wall-mounted air conditioner" />
        <div>
          <Eyebrow>{sw ? "IMETENGENEZWA KWA DAR" : "MADE FOR DAR"}</Eyebrow>
          <h2>{sw ? <>Msaada mzuri.<br />Karibu na nyumbani<span>.</span></> : <>Good help.<br />Closer to home<span>.</span></>}</h2>
          <p>{sw ? "Njia wazi ya kuwaunganisha kaya na mafundi wa mitaani, kutoka swali la kwanza hadi ukarabati wa mwisho." : "A clearer way to connect households and local fundis, from the first question to the final repair."}</p>
          <Button to="/partners" secondary>{sw ? "Angalia mpango wa washirika" : "Explore the partner pilot"} <ArrowUpRight size={16} /></Button>
        </div>
      </section>

      <section className="wrap cta">
        <div className="cta-inner">
          <Eyebrow>{sw ? "ANZA SASA" : "GET STARTED"}</Eyebrow>
          <h2>{sw ? <>Nyumba yako inastahili<br />huduma bora<span>.</span></> : <>Your home deserves<br />better care<span>.</span></>}</h2>
          <p>{sw ? "Pakua app au jaribu demo sasa. Hakuna usajili unaohitajika kuanza." : "Download the app or try the demo now. No sign-up needed to start."}</p>
          <div className="actions center">
            <a className="button" href="https://github.com/theglorifiedkeys-hub/DetechX/actions/runs/44708639137/artifacts/14616247560" target="_blank" rel="noreferrer"><Download size={17} /> {sw ? "Pakua APK (Android)" : "Download APK (Android)"}</a>
            <Button to="/demo" secondary>{sw ? "Jaribu demo ya bure" : "Try free demo"} <ArrowUpRight size={16} /></Button>
          </div>
          <small>{sw ? "Inafanya kazi kwenye Android 8+ · Bure kujaribu" : "Works on Android 8+ · Free to try"}</small>
        </div>
      </section>
    </>
  );
}
function PageHeading({ eyebrow, title, copy }) {
  return (
    <div className="page-heading">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 data-enter>{title}<span>.</span></h1>
      <p data-enter>{copy}</p>
    </div>
  );
}
function Services() {
  return (
    <section className="wrap page">
      <PageHeading eyebrow="HOME CARE / DAR ES SALAAM" title="Find the right help" copy="Start with the service closest to your issue. Each opens a sample diagnostic you can customize." />
      <ServicesGrid />
      <p className="muted note">Estimates in the demo are illustrative, not a quote or a confirmed appointment.</p>
    </section>
  );
}
function How() {
  return (
    <section className="wrap page">
      <PageHeading eyebrow="THE DETECHX FLOW" title="From issue to resolution" copy="Three steps from understanding the problem to following your service visit." />
      <div className="steps">
        {steps.map(([title, , copy], index) => (
          <article key={title}>
            <span>0{index + 1}</span>
            <h2>{title}</h2>
            <p>{copy}</p>
          </article>
        ))}
      </div>
      <Button to="/demo">Walk through the demo <ArrowUpRight size={17} /></Button>
    </section>
  );
}
function Partners() {
  return (
    <section className="wrap page">
      <PageHeading eyebrow="FOR LOCAL OPERATORS" title="Less chasing. More fixing" copy="A pilot concept for AC businesses, property managers, and service teams in Dar es Salaam." />
      <div className="steps">
        {[
          ["For dispatchers", "Make assignments and visit status easier to follow."],
          ["For fundis", "Keep the service issue and agreed scope clear before arriving."],
          ["For customers", "Show the estimate and completion status without another phone call."],
        ].map(([title, copy], index) => (
          <article key={title}>
            <span>0{index + 1}</span>
            <h2>{title}</h2>
            <p>{copy}</p>
          </article>
        ))}
      </div>
      <Button to="/demo">See the customer flow <ArrowUpRight size={17} /></Button>
    </section>
  );
}
function Demo() {
  const [query] = useSearchParams();
  const initial = services.find((s) => s.id === query.get("service"));
  const [id, setId] = useState(initial?.id ?? "cooling");
  const [issue, setIssue] = useState(initial?.issue ?? "");
  const [area, setArea] = useState(areas[0]);
  const [result, setResult] = useState(null);
  const [stage, setStage] = useState(-1);
  const submit = (event) => {
    event.preventDefault();
    if (!issue.trim()) return;
    setResult({ service: services.find((s) => s.id === id), area });
    setStage(-1);
  };
  return (
    <section className="wrap page">
      <PageHeading eyebrow="INTERACTIVE PREVIEW" title="Try a service request" copy="Explore a diagnostic estimate and technician visit. No booking is sent and no money is collected." />
      <div className="demo-grid">
        <form onSubmit={submit} className="demo-panel">
          <h2>Tell us what’s wrong</h2>
          <label>Service
            <select value={id} onChange={(e) => setId(e.target.value)}>
              {services.map((s) => <option value={s.id} key={s.id}>{s.name}</option>)}
            </select>
          </label>
          <label>Neighborhood
            <select value={area} onChange={(e) => setArea(e.target.value)}>
              {areas.map((a) => <option key={a}>{a}</option>)}
            </select>
          </label>
          <label>What are you noticing?
            <textarea value={issue} onChange={(e) => setIssue(e.target.value)} placeholder="My AC is running but not cooling…" rows={4} required maxLength={600} />
          </label>
          <button className="button" disabled={!issue.trim()}>Show sample estimate <ArrowRight size={17} /></button>
        </form>
        <div className="demo-panel result-panel" aria-live="polite">
          <span className="card-symbol"><Sparkles size={22} /></span>
          {result ? (
            <>
              <Eyebrow>SAMPLE ESTIMATE</Eyebrow>
              <h2>{result.service.name}</h2>
              <p>{result.area} · Dar es Salaam</p>
              <strong className="price">TZS {money(result.service.range[0])} – {money(result.service.range[1])}</strong>
              <p>The range is based on the selected category. A professional inspection is needed for an actual quote.</p>
              {stage < 0 ? (
                <button className="button secondary" onClick={() => setStage(0)}>Simulate a visit <ChevronRight size={17} /></button>
              ) : (
                <>
                  <ol className="timeline">
                    {stages.map((s, i) => (
                      <li key={s} className={i <= stage ? "done" : ""}>
                        {i < stage ? <Check size={15} /> : <Clock3 size={15} />} {s}
                      </li>
                    ))}
                  </ol>
                  {stage < stages.length - 1 && (
                    <button className="button secondary" onClick={() => setStage((v) => v + 1)}>Next milestone <ChevronRight size={17} /></button>
                  )}
                </>
              )}
            </>
          ) : (
            <>
              <h2>Your demo starts here</h2>
              <p>Submit a sample issue to see a service estimate and walk through the dispatch milestones.</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
function Privacy() {
  return (
    <section className="wrap page narrow">
      <PageHeading eyebrow="THE WEBSITE DEMO" title="Your data stays with you" copy="The demo form runs in your browser. It does not transmit or save your issue, create bookings, request location permission, or collect money." />
      <p>No accounts or tracking analytics are configured in this site. Your hosting provider may retain standard server access logs when the site is deployed.</p>
      <Button to="/">Back home <ArrowRight size={16} /></Button>
    </section>
  );
}
function Missing() {
  return (
    <section className="wrap page">
      <PageHeading eyebrow="404 / NOT FOUND" title="This page moved" copy="You can return home to explore the DetechX website." />
      <Button to="/">Back home <ArrowRight size={16} /></Button>
    </section>
  );
}
function App() {
  const location = useLocation();
  const main = useRef(null);
  const first = useRef(true);
  const [lang, setLang] = useState("en");
  useLayoutEffect(() => {
    const pathname = location.pathname;
    window.scrollTo(0, 0);
    if (!first.current) main.current.focus({ preventScroll: true });
    first.current = false;
    const pages = {
      "/": "Home fixes, minus the guesswork",
      "/services": "Home services",
      "/how-it-works": "How it works",
      "/partners": "For partners",
      "/demo": "Interactive demo",
      "/privacy": "Privacy",
    };
    document.title = `DetechX — ${pages[pathname] ?? "Page not found"}`;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        main.current.querySelectorAll("[data-enter]"),
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, stagger: 0.07, duration: 0.6, ease: "power3.out" }
      );
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 28 }, {
          opacity: 1, y: 0, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
    });
    return () => media.revert();
  }, [location.pathname]);
  return (
    <LangCtx.Provider value={lang}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="lang-bar wrap">
        <span><Globe size={13} /> Dar es Salaam · Tanzania</span>
        <div className="lang-toggle" role="group" aria-label="Language">
          <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
          <button className={lang === "sw" ? "active" : ""} onClick={() => setLang("sw")}>SW</button>
        </div>
      </div>
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/how-it-works" element={<How />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/demo" element={<Demo key={location.search} />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
      <Footer />
    </LangCtx.Provider>
  );
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
