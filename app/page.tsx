"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import { FormEvent, ReactNode, useRef, useState } from "react";

const HeroThreeScene = dynamic(() => import("./components/hero-three-scene").then((module) => module.HeroThreeScene), {
  ssr: false,
  loading: () => <div className="hero-three-scene" aria-hidden="true" />,
});

type IconName =
  | "arrow-up-right"
  | "building"
  | "calendar"
  | "chart"
  | "check"
  | "chevron-down"
  | "heart"
  | "home"
  | "map-pin"
  | "menu"
  | "search"
  | "sliders"
  | "sparkles"
  | "x";

function Icon({ name, size = 18, strokeWidth = 1.8 }: { name: IconName; size?: number; strokeWidth?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  const paths: Record<IconName, React.ReactNode> = {
    "arrow-up-right": <><path d="M7 17 17 7" /><path d="M7 7h10v10" /></>,
    building: <><path d="M3 21h18" /><path d="M5 21V5.5L13 3v18" /><path d="M13 7h6v14" /><path d="M8 8h2M8 12h2M8 16h2M16 10h1M16 14h1M16 18h1" /></>,
    calendar: <><rect x="3" y="4.5" width="18" height="17" rx="2" /><path d="M16 2.5v4M8 2.5v4M3 9.5h18" /><path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01" /></>,
    chart: <><path d="M4 19V5" /><path d="M4 19h17" /><path d="m7 15 3-3 3 2 5-6" /><path d="M17 8h2v2" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    "chevron-down": <path d="m6 9 6 6 6-6" />,
    heart: <path d="M20.8 8.8c0 5.1-8.8 10.4-8.8 10.4S3.2 13.9 3.2 8.8A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" />,
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    "map-pin": <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></>,
    sliders: <><path d="M4 6h16M4 12h16M4 18h16" /><circle cx="9" cy="6" r="2" fill="currentColor" stroke="none" /><circle cx="15" cy="12" r="2" fill="currentColor" stroke="none" /><circle cx="11" cy="18" r="2" fill="currentColor" stroke="none" /></>,
    sparkles: <><path d="m12 3-1.3 4.7L6 9l4.7 1.3L12 15l1.3-4.7L18 9l-4.7-1.3L12 3ZM19 15l-.6 2.4L16 18l2.4.6L19 21l.6-2.4L22 18l-2.4-.6L19 15ZM5 15l-.5 1.5L3 17l1.5.5L5 19l.5-1.5L7 17l-1.5-.5L5 15Z" /></>,
    x: <><path d="m6 6 12 12M18 6 6 18" /></>,
  };

  return <svg {...common}>{paths[name]}</svg>;
}

function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const prefersReducedMotion = useReducedMotion();
  const shouldReduce = prefersReducedMotion === true;

  return <motion.div className={className} initial={shouldReduce ? false : { opacity: 0, y: 22 }} whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={shouldReduce ? undefined : { duration: 0.72, delay, ease: [0.22, 0.8, 0.24, 1] }}>{children}</motion.div>;
}

const projects = [
  {
    name: "Aranya House",
    location: "Sector 150 · Noida",
    price: "₹ 1.48 Cr onwards",
    details: "3 & 4 bed apartments",
    facts: ["3–4 BHK", "1,920–2,680 sq. ft.", "Q2 2027"],
    tag: "Quiet luxury",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=88",
  },
  {
    name: "Mysa Heights",
    location: "Sector 137 · Noida",
    price: "₹ 86 L onwards",
    details: "2 & 3 bed apartments",
    facts: ["2–3 BHK", "1,120–1,840 sq. ft.", "Ready soon"],
    tag: "Work-life balance",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=88",
  },
  {
    name: "The Olive Courtyard",
    location: "Sector 44 · Noida",
    price: "₹ 2.16 Cr onwards",
    details: "Garden residences",
    facts: ["3–4 BHK", "2,140–3,400 sq. ft.", "Private gardens"],
    tag: "Limited collection",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=88",
  },
];

const localities = [
  { name: "Noida Expressway", note: "New launches & open skies", price: "₹ 12,650 / sq. ft.", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=86" },
  { name: "Sector 150", note: "Green, connected, considered", price: "₹ 12,300 / sq. ft.", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=86" },
  { name: "Sector 62", note: "The everyday made easy", price: "₹ 9,800 / sq. ft.", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=86" },
];

const services = [
  { icon: "search" as IconName, title: "Build your shortlist", body: "Search by the life you want to live, not just a pin on a map." },
  { icon: "chart" as IconName, title: "Read the market", body: "Make sense of locality trends, price bands, and what is moving." },
  { icon: "building" as IconName, title: "Meet the right people", body: "Get a clear next step from a local property specialist." },
];

const briefs = [
  {
    label: "First home",
    title: "A good place to begin.",
    body: "Simple choices, sensible budgets, and room to make it yours.",
    query: "First home in Noida",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=86",
  },
  {
    label: "Room to grow",
    title: "Space for the next version of life.",
    body: "More breathing room for work, family, and the things in between.",
    query: "3 BHK with more space",
    image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=86",
  },
  {
    label: "Workday close",
    title: "Less road. More room.",
    body: "Neighbourhoods that keep the everyday connected and considered.",
    query: "Home near the metro",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=86",
  },
  {
    label: "Quietly premium",
    title: "Considered, not crowded.",
    body: "A slower pace, a little more privacy, and details that hold up.",
    query: "Garden residences in Noida",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=86",
  },
];

const fieldNotes = [
  { type: "Neighbourhood guide", title: "A 20-minute way to read a new locality", body: "What to notice before the brochure, the price, or the promise.", meta: "5 min read", image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1000&q=86" },
  { type: "Decision note", title: "The questions worth asking before you book", body: "A calm checklist for comparing what looks similar on paper.", meta: "7 min read", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=86" },
  { type: "Market note", title: "Rent, buy, or wait? Start with the life, not the headline", body: "A simple way to frame the next move when the answer is not obvious.", meta: "4 min read", image: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1000&q=86" },
];

const quickSearches = ["Sector 150", "Near the metro", "Ready to move", "Under ₹ 1 Cr"];

export default function Home() {
  const prefersReducedMotion = useReducedMotion();
  const shouldReduce = prefersReducedMotion === true;
  const [mode, setMode] = useState<"Buy" | "Rent">("Buy");
  const [location, setLocation] = useState("Noida, Uttar Pradesh");
  const [query, setQuery] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [saved, setSaved] = useState<number[]>([]);
  const [message, setMessage] = useState("");
  const [activeBrief, setActiveBrief] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const destination = query.trim() || location;
    setMessage(`Showing ${mode.toLowerCase()} options around ${destination}.`);
    window.setTimeout(() => setMessage(""), 4200);
  }

  function focusSearch(value: string) {
    setQuery(value);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelector("#top")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    window.setTimeout(() => searchInputRef.current?.focus(), reduceMotion ? 0 : 350);
  }

  function toggleSaved(index: number) {
    setSaved((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
  }

  function chooseBrief(brief: (typeof briefs)[number]) {
    setActiveBrief(brief.label);
    focusSearch(brief.query);
  }

  function applyQuickFilter(filter: string) {
    setFiltersOpen(false);
    setMessage(`${filter} added to your search.`);
    window.setTimeout(() => setMessage(""), 3200);
    focusSearch(filter);
  }

  return (
    <main>
      <section className="hero" id="top">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-visual"><HeroThreeScene /></div>
        <header className="site-header shell">
          <a className="brand" href="#top" aria-label="Chainpuria Infra Private Limited home">
            <span className="brand-mark"><span /><span /></span>
            <span className="brand-name"><span>CHAINPURIA</span><small>INFRA</small></span>
          </a>
          <nav className={`primary-nav ${menuOpen ? "is-open" : ""}`} aria-label="Primary navigation">
            <a href="#discover" onClick={() => setMenuOpen(false)}>Discover</a>
            <a href="#briefs" onClick={() => setMenuOpen(false)}>Find your fit</a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
            <a href="#pulse" onClick={() => setMenuOpen(false)}>Market pulse</a>
            <a href="#notes" onClick={() => setMenuOpen(false)}>Guides</a>
          </nav>
          <div className="header-actions">
            <a className="text-link desktop-only" href="#services">List a property <Icon name="arrow-up-right" size={15} /></a>
            <button className="icon-button mobile-menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
              <Icon name={menuOpen ? "x" : "menu"} size={22} />
            </button>
          </div>
        </header>

        <div className="hero-content shell">
          <motion.div className="hero-copy" initial={shouldReduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={shouldReduce ? undefined : { duration: 0.78, ease: [0.22, 0.8, 0.24, 1] }}>
            <p className="eyebrow light"><span className="eyebrow-dot" />A clearer way to move forward</p>
            <h1>Find a place for what comes next.</h1>
            <p className="hero-description">Thoughtful homes, considered neighbourhoods, and the context to choose with confidence.</p>
          </motion.div>

          <motion.form className="search-panel" onSubmit={handleSearch} initial={shouldReduce ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={shouldReduce ? undefined : { duration: 0.72, delay: 0.12, ease: [0.22, 0.8, 0.24, 1] }}>
            <div className="mode-switch" role="tablist" aria-label="Search mode">
              {(["Buy", "Rent"] as const).map((item) => (
                <button key={item} type="button" className={mode === item ? "active" : ""} onClick={() => setMode(item)} role="tab" aria-selected={mode === item}>{item}</button>
              ))}
            </div>
            <div className="search-main-row">
              <label className="location-select">
                <span className="field-label">I’m looking in</span>
                <span className="location-value"><Icon name="map-pin" size={17} /><select value={location} onChange={(event) => setLocation(event.target.value)} aria-label="Choose a city"><option>Noida, Uttar Pradesh</option><option>Greater Noida, Uttar Pradesh</option><option>Gurugram, Haryana</option><option>New Delhi</option></select><Icon name="chevron-down" size={15} /></span>
              </label>
              <label className="search-input-wrap">
                <span className="field-label">Search by locality, project or landmark</span>
                <span className="search-input-line"><Icon name="search" size={18} /><input ref={searchInputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try Sector 150 or near the metro" aria-label="Search by locality, project or landmark" /></span>
              </label>
              <button className="filter-button" type="button" onClick={() => setFiltersOpen((open) => !open)} aria-expanded={filtersOpen}><Icon name="sliders" size={17} /> <span>Filters</span></button>
              <button className="search-button" type="submit">Search <Icon name="arrow-up-right" size={17} /></button>
            </div>
            <AnimatePresence initial={false}>{filtersOpen && <motion.div className="filter-popover" initial={{ opacity: 0, y: -6, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4, scale: 0.98 }} transition={{ duration: 0.18 }}><span>Quick filters</span><button type="button" onClick={() => applyQuickFilter("Under ₹ 1 Cr")}>Under ₹ 1 Cr</button><button type="button" onClick={() => applyQuickFilter("Ready to move")}>Ready to move</button><button type="button" onClick={() => applyQuickFilter("3 BHK")}>3 BHK</button></motion.div>}</AnimatePresence>
          </motion.form>

          <motion.div className="hero-trending" initial={shouldReduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={shouldReduce ? undefined : { duration: 0.6, delay: 0.28 }}><span>Popular starting points</span><div>{quickSearches.map((item) => <button key={item} type="button" onClick={() => focusSearch(item)}>{item}<Icon name="arrow-up-right" size={13} /></button>)}</div></motion.div>

          <div className="hero-bottom-row">
            <div className="hero-proof"><span className="proof-stack"><span>R</span><span>A</span><span>N</span></span><span>Shortlists built around your life</span></div>
            <a className="scroll-link" href="#discover">Scroll to explore <span className="scroll-line" /></a>
          </div>
        </div>
      </section>

      <section className="intro-band" id="discover">
        <Reveal className="shell intro-grid">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" />The Chainpuria difference</p>
            <h2>Property search, with the noise taken out.</h2>
          </div>
          <div className="intro-copy"><p>We bring listings, local knowledge, and market context into one calm place — so the next move feels like yours.</p><a className="arrow-link" href="#services">See how Chainpuria works <Icon name="arrow-up-right" size={17} /></a></div>
        </Reveal>
      </section>

      <section className="section briefs-section" id="briefs">
        <div className="shell">
          <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-dot" />Start with a feeling</p><h2>What should your next place make possible?</h2></div><p className="section-heading-note">Choose a starting brief. We’ll carry the thought into your search.</p></div>
          <div className="brief-grid">
            {briefs.map((brief) => <article className={`brief-card ${activeBrief === brief.label ? "is-active" : ""}`} key={brief.label}><img src={brief.image} alt="" loading="lazy" /><div className="brief-shade" /><div className="brief-content"><span className="brief-label">{brief.label}</span><h3>{brief.title}</h3><p>{brief.body}</p><button type="button" className="brief-action" onClick={() => chooseBrief(brief)} aria-pressed={activeBrief === brief.label}>{activeBrief === brief.label ? "Brief added" : "Use this brief"} <Icon name="arrow-up-right" size={16} /></button></div></article>)}
          </div>
        </div>
      </section>

      <section className="section shell" id="projects">
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-dot" />Curated for you</p><h2>Spaces worth coming home to.</h2></div><a className="arrow-link" href="#projects">View all projects <Icon name="arrow-up-right" size={17} /></a></div>
        <motion.div className="project-grid">
          {projects.map((project, index) => (
            <motion.article className="project-card" key={project.name} initial={shouldReduce ? false : { opacity: 0, y: 18 }} whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={shouldReduce ? undefined : { duration: 0.6, delay: index * 0.08, ease: [0.22, 0.8, 0.24, 1] }}>
              <div className="project-image-wrap"><img src={project.image} alt={`${project.name} architectural exterior`} loading="lazy" /><span className="project-tag">{project.tag}</span><button className={`save-button ${saved.includes(index) ? "saved" : ""}`} type="button" onClick={() => toggleSaved(index)} aria-label={saved.includes(index) ? `Remove ${project.name} from shortlist` : `Save ${project.name} to shortlist`} aria-pressed={saved.includes(index)}><Icon name="heart" size={18} /></button></div>
              <div className="project-body"><div><p className="card-kicker">{project.location}</p><h3>{project.name}</h3><p className="project-details">{project.details}</p><div className="project-facts">{project.facts.map((fact) => <span key={fact}>{fact}</span>)}</div></div><div className="project-meta"><strong>{project.price}</strong><a href="#services" aria-label={`Explore ${project.name}`}><Icon name="arrow-up-right" size={17} /></a></div></div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="section section-tint">
        <div className="shell">
          <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-dot" />Explore by feeling</p><h2>Where your everyday finds its rhythm.</h2></div><a className="arrow-link" href="#discover">Browse localities <Icon name="arrow-up-right" size={17} /></a></div>
          <motion.div className="locality-grid">
            {localities.map((locality, index) => <motion.article className="locality-card" key={locality.name} initial={shouldReduce ? false : { opacity: 0, scale: 0.98 }} whileInView={shouldReduce ? undefined : { opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.16 }} transition={shouldReduce ? undefined : { duration: 0.65, delay: index * 0.08, ease: [0.22, 0.8, 0.24, 1] }}><img src={locality.image} alt={`${locality.name} area`} loading="lazy" /><div className="locality-overlay" /><div className="locality-content"><span className="locality-count">Curated area guide</span><h3>{locality.name}</h3><p>{locality.note}</p><div className="locality-footer"><span>{locality.price}</span><span className="round-arrow"><Icon name="arrow-up-right" size={16} /></span></div></div></motion.article>)}
          </motion.div>
        </div>
      </section>

      <section className="section shell pulse-section" id="pulse">
        <div className="pulse-copy"><p className="eyebrow"><span className="eyebrow-dot" />The market, made legible</p><h2>See the shape of Noida before you make a move.</h2><p>Track how neighbourhoods are changing, compare price bands, and understand the trade-offs behind every shortlist.</p><a className="dark-button" href="#services">Explore market insights <Icon name="arrow-up-right" size={17} /></a></div>
        <div className="pulse-card"><div className="pulse-card-top"><div><span className="card-kicker">Illustrative data</span><h3>Price pulse · Noida</h3></div><span className="trend-badge"><span />+6.4% <small>this year</small></span></div><div className="chart-wrap"><div className="chart-y-labels"><span>₹ 16k</span><span>₹ 12k</span><span>₹ 8k</span><span>₹ 4k</span></div><div className="chart-area"><div className="chart-gridlines"><i /><i /><i /><i /></div><div className="bars"><span style={{ height: "47%" }} /><span style={{ height: "53%" }} /><span style={{ height: "50%" }} /><span style={{ height: "66%" }} /><span style={{ height: "62%" }} /><span style={{ height: "75%" }} /><span style={{ height: "84%" }} /><span className="active-bar" style={{ height: "92%" }} /></div><div className="chart-labels"><span>Q1 ’24</span><span>Q2</span><span>Q3</span><span>Q4</span><span>Q1 ’25</span><span>Q2</span><span>Q3</span><span>Now</span></div></div></div><div className="pulse-card-bottom"><span><strong>₹ 12,650</strong><small>Illustrative average / sq. ft.</small></span><span className="pulse-divider" /><span><strong>Sector 150</strong><small>Most searched locality</small></span></div></div>
      </section>

      <section className="section notes-section" id="notes">
        <Reveal className="shell">
          <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-dot" />Field notes</p><h2>A little more context for the big decisions.</h2></div><a className="arrow-link" href="#services">View all guides <Icon name="arrow-up-right" size={17} /></a></div>
          <div className="notes-grid">
            {fieldNotes.map((note, index) => <motion.article className="note-card" key={note.title} initial={shouldReduce ? false : { opacity: 0, y: 18 }} whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={shouldReduce ? undefined : { duration: 0.6, delay: index * 0.08, ease: [0.22, 0.8, 0.24, 1] }}><div className="note-image"><img src={note.image} alt="" loading="lazy" /><span>{note.type}</span></div><div className="note-body"><h3>{note.title}</h3><p>{note.body}</p><div className="note-meta"><span>{note.meta}</span><a href="#services" aria-label={`Read ${note.title}`}><Icon name="arrow-up-right" size={16} /></a></div></div></motion.article>)}
          </div>
        </Reveal>
      </section>

      <section className="section services-section" id="services">
        <div className="shell">
          <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-dot" />A better move, step by step</p><h2>Clarity at every corner.</h2></div><p className="section-heading-note">From first search to final handshake, Chainpuria keeps the important bits close.</p></div>
          <motion.div className="service-grid">{services.map((service, index) => <motion.article className="service-card" key={service.title} initial={shouldReduce ? false : { opacity: 0, y: 18 }} whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={shouldReduce ? undefined : { duration: 0.6, delay: index * 0.08, ease: [0.22, 0.8, 0.24, 1] }}><span className="service-index">0{index + 1}</span><span className="service-icon"><Icon name={service.icon} size={22} /></span><h3>{service.title}</h3><p>{service.body}</p><a href="#top" aria-label={`Learn more about ${service.title}`}><Icon name="arrow-up-right" size={17} /></a></motion.article>)}</motion.div>
        </div>
      </section>

      <section className="cta-section shell"><div className="cta-image" aria-hidden="true" /><div className="cta-overlay" aria-hidden="true" /><div className="cta-content"><p className="eyebrow light"><span className="eyebrow-dot" />Your next chapter starts here</p><h2>Let’s find the place that feels like you.</h2><p>Tell us what matters, and we’ll help you make sense of the rest.</p><a className="light-button" href="#top">Start exploring <Icon name="arrow-up-right" size={17} /></a></div></section>

      <footer className="site-footer"><div className="shell"><div className="footer-main"><div><a className="brand footer-brand" href="#top" aria-label="Chainpuria Infra Private Limited home"><span className="brand-mark"><span /><span /></span><span className="brand-name"><span>CHAINPURIA</span><small>INFRA</small></span></a><p className="footer-note">A considered way to find your next address.</p></div><div className="footer-links"><div><span className="footer-label">Explore</span><a href="#briefs">Find your fit</a><a href="#projects">Projects</a><a href="#discover">Localities</a><a href="#notes">Guides</a></div><div><span className="footer-label">For you</span><a href="#services">Buy a home</a><a href="#services">Rent a home</a><a href="#services">List a property</a></div><div><span className="footer-label">Say hello</span><a href="mailto:hello@chainpuria.demo">hello@chainpuria.demo</a><a href="tel:+911200000000">+91 120 000 0000</a><span>Chainpuria Infra Private Limited<br />Noida · Delhi NCR</span></div></div></div><div className="footer-bottom"><span>© 2026 Chainpuria Infra Private Limited. Demo experience only.</span><span>Privacy · Terms</span></div></div></footer>

      <AnimatePresence initial={false}>
        {saved.length > 0 && <motion.div className="shortlist-tray" role="status" aria-live="polite" initial={{ opacity: 0, y: 18, x: "-50%" }} animate={{ opacity: 1, y: 0, x: "-50%" }} exit={{ opacity: 0, y: 12, x: "-50%" }} transition={{ duration: 0.24 }}><span><Icon name="heart" size={17} />{saved.length} saved {saved.length === 1 ? "place" : "places"}</span><button type="button" onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}>View shortlist</button><button className="shortlist-clear" type="button" onClick={() => setSaved([])} aria-label="Clear saved places"><Icon name="x" size={15} /></button></motion.div>}
        {message && <motion.div className="toast" role="status" aria-live="polite" initial={{ opacity: 0, y: 12, x: "-50%" }} animate={{ opacity: 1, y: 0, x: "-50%" }} exit={{ opacity: 0, y: 8, x: "-50%" }} transition={{ duration: 0.22 }}><Icon name="check" size={17} />{message}</motion.div>}
      </AnimatePresence>
    </main>
  );
}
