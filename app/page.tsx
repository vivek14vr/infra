"use client";

import { FormEvent, useState } from "react";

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

const projects = [
  {
    name: "Aranya House",
    location: "Sector 150 · Noida",
    price: "₹ 1.48 Cr onwards",
    details: "3 & 4 bed apartments",
    tag: "Quiet luxury",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=88",
  },
  {
    name: "Mysa Heights",
    location: "Sector 137 · Noida",
    price: "₹ 86 L onwards",
    details: "2 & 3 bed apartments",
    tag: "Work-life balance",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=88",
  },
  {
    name: "The Olive Courtyard",
    location: "Sector 44 · Noida",
    price: "₹ 2.16 Cr onwards",
    details: "Garden residences",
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

export default function Home() {
  const [mode, setMode] = useState<"Buy" | "Rent">("Buy");
  const [location, setLocation] = useState("Noida, Uttar Pradesh");
  const [query, setQuery] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [saved, setSaved] = useState<number[]>([]);
  const [message, setMessage] = useState("");

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const destination = query.trim() || location;
    setMessage(`Showing ${mode.toLowerCase()} options around ${destination}.`);
    window.setTimeout(() => setMessage(""), 4200);
  }

  function toggleSaved(index: number) {
    setSaved((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
  }

  return (
    <main>
      <div className="demo-ribbon"><span>Demo experience</span><span>Curated sample inventory · No live listings</span></div>

      <section className="hero" id="top">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <header className="site-header shell">
          <a className="brand" href="#top" aria-label="Nestora home">
            <span className="brand-mark"><span /><span /></span>
            <span>NESTORA</span>
          </a>
          <nav className={`primary-nav ${menuOpen ? "is-open" : ""}`} aria-label="Primary navigation">
            <a href="#discover" onClick={() => setMenuOpen(false)}>Discover</a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
            <a href="#pulse" onClick={() => setMenuOpen(false)}>Market pulse</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>How it works</a>
          </nav>
          <div className="header-actions">
            <a className="text-link desktop-only" href="#services">List a property <Icon name="arrow-up-right" size={15} /></a>
            <button className="icon-button mobile-menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
              <Icon name={menuOpen ? "x" : "menu"} size={22} />
            </button>
          </div>
        </header>

        <div className="hero-content shell">
          <div className="hero-copy">
            <p className="eyebrow light"><span className="eyebrow-dot" />A clearer way to move forward</p>
            <h1>Find a place for what comes next.</h1>
            <p className="hero-description">Thoughtful homes, considered neighbourhoods, and the context to choose with confidence.</p>
          </div>

          <form className="search-panel" onSubmit={handleSearch}>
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
                <span className="search-input-line"><Icon name="search" size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try Sector 150 or near the metro" aria-label="Search by locality, project or landmark" /></span>
              </label>
              <button className="filter-button" type="button" onClick={() => setFiltersOpen((open) => !open)} aria-expanded={filtersOpen}><Icon name="sliders" size={17} /> <span>Filters</span></button>
              <button className="search-button" type="submit">Search <Icon name="arrow-up-right" size={17} /></button>
            </div>
            {filtersOpen && <div className="filter-popover"><span>Quick filters</span><button type="button">Under ₹ 1 Cr</button><button type="button">Ready to move</button><button type="button">3 BHK</button></div>}
          </form>

          <div className="hero-bottom-row">
            <div className="hero-proof"><span className="proof-stack"><span>R</span><span>A</span><span>N</span></span><span>Shortlists built around your life</span></div>
            <a className="scroll-link" href="#discover">Scroll to explore <span className="scroll-line" /></a>
          </div>
        </div>
      </section>

      <section className="intro-band" id="discover">
        <div className="shell intro-grid">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" />The Nestora difference</p>
            <h2>Property search, with the noise taken out.</h2>
          </div>
          <div className="intro-copy"><p>We bring listings, local knowledge, and market context into one calm place — so the next move feels like yours.</p><a className="arrow-link" href="#services">See how Nestora works <Icon name="arrow-up-right" size={17} /></a></div>
        </div>
      </section>

      <section className="section shell" id="projects">
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-dot" />Curated for you</p><h2>Spaces worth coming home to.</h2></div><a className="arrow-link" href="#projects">View all projects <Icon name="arrow-up-right" size={17} /></a></div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.name}>
              <div className="project-image-wrap"><img src={project.image} alt={`${project.name} architectural exterior`} loading="lazy" /><span className="project-tag">{project.tag}</span><button className={`save-button ${saved.includes(index) ? "saved" : ""}`} type="button" onClick={() => toggleSaved(index)} aria-label={saved.includes(index) ? `Remove ${project.name} from shortlist` : `Save ${project.name} to shortlist`} aria-pressed={saved.includes(index)}><Icon name="heart" size={18} /></button></div>
              <div className="project-body"><div><p className="card-kicker">{project.location}</p><h3>{project.name}</h3><p className="project-details">{project.details}</p></div><div className="project-meta"><strong>{project.price}</strong><a href="#services" aria-label={`Explore ${project.name}`}><Icon name="arrow-up-right" size={17} /></a></div></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-tint">
        <div className="shell">
          <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-dot" />Explore by feeling</p><h2>Where your everyday finds its rhythm.</h2></div><a className="arrow-link" href="#discover">Browse localities <Icon name="arrow-up-right" size={17} /></a></div>
          <div className="locality-grid">
            {localities.map((locality) => <article className="locality-card" key={locality.name}><img src={locality.image} alt={`${locality.name} area`} loading="lazy" /><div className="locality-overlay" /><div className="locality-content"><span className="locality-count">Curated area guide</span><h3>{locality.name}</h3><p>{locality.note}</p><div className="locality-footer"><span>{locality.price}</span><span className="round-arrow"><Icon name="arrow-up-right" size={16} /></span></div></div></article>)}
          </div>
        </div>
      </section>

      <section className="section shell pulse-section" id="pulse">
        <div className="pulse-copy"><p className="eyebrow"><span className="eyebrow-dot" />The market, made legible</p><h2>See the shape of Noida before you make a move.</h2><p>Track how neighbourhoods are changing, compare price bands, and understand the trade-offs behind every shortlist.</p><a className="dark-button" href="#services">Explore market insights <Icon name="arrow-up-right" size={17} /></a></div>
        <div className="pulse-card"><div className="pulse-card-top"><div><span className="card-kicker">Illustrative data</span><h3>Price pulse · Noida</h3></div><span className="trend-badge"><span />+6.4% <small>this year</small></span></div><div className="chart-wrap"><div className="chart-y-labels"><span>₹ 16k</span><span>₹ 12k</span><span>₹ 8k</span><span>₹ 4k</span></div><div className="chart-area"><div className="chart-gridlines"><i /><i /><i /><i /></div><div className="bars"><span style={{ height: "47%" }} /><span style={{ height: "53%" }} /><span style={{ height: "50%" }} /><span style={{ height: "66%" }} /><span style={{ height: "62%" }} /><span style={{ height: "75%" }} /><span style={{ height: "84%" }} /><span className="active-bar" style={{ height: "92%" }} /></div><div className="chart-labels"><span>Q1 ’24</span><span>Q2</span><span>Q3</span><span>Q4</span><span>Q1 ’25</span><span>Q2</span><span>Q3</span><span>Now</span></div></div></div><div className="pulse-card-bottom"><span><strong>₹ 12,650</strong><small>Illustrative average / sq. ft.</small></span><span className="pulse-divider" /><span><strong>Sector 150</strong><small>Most searched locality</small></span></div></div>
      </section>

      <section className="section services-section" id="services">
        <div className="shell">
          <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-dot" />A better move, step by step</p><h2>Clarity at every corner.</h2></div><p className="section-heading-note">From first search to final handshake, Nestora keeps the important bits close.</p></div>
          <div className="service-grid">{services.map((service, index) => <article className="service-card" key={service.title}><span className="service-index">0{index + 1}</span><span className="service-icon"><Icon name={service.icon} size={22} /></span><h3>{service.title}</h3><p>{service.body}</p><a href="#top" aria-label={`Learn more about ${service.title}`}><Icon name="arrow-up-right" size={17} /></a></article>)}</div>
        </div>
      </section>

      <section className="cta-section shell"><div className="cta-image" aria-hidden="true" /><div className="cta-overlay" aria-hidden="true" /><div className="cta-content"><p className="eyebrow light"><span className="eyebrow-dot" />Your next chapter starts here</p><h2>Let’s find the place that feels like you.</h2><p>Tell us what matters, and we’ll help you make sense of the rest.</p><a className="light-button" href="#top">Start exploring <Icon name="arrow-up-right" size={17} /></a></div></section>

      <footer className="site-footer"><div className="shell"><div className="footer-main"><div><a className="brand footer-brand" href="#top"><span className="brand-mark"><span /><span /></span><span>NESTORA</span></a><p className="footer-note">A considered way to find your next address.</p></div><div className="footer-links"><div><span className="footer-label">Explore</span><a href="#projects">Projects</a><a href="#discover">Localities</a><a href="#pulse">Market pulse</a></div><div><span className="footer-label">For you</span><a href="#services">Buy a home</a><a href="#services">Rent a home</a><a href="#services">List a property</a></div><div><span className="footer-label">Say hello</span><a href="mailto:hello@nestora.demo">hello@nestora.demo</a><a href="tel:+911200000000">+91 120 000 0000</a><span>Noida · Delhi NCR</span></div></div></div><div className="footer-bottom"><span>© 2026 Nestora Demo. Built for presentation purposes.</span><span>Privacy · Terms</span></div></div></footer>

      {message && <div className="toast" role="status" aria-live="polite"><Icon name="check" size={17} />{message}</div>}
    </main>
  );
}
