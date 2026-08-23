import { type CSSProperties, useLayoutEffect, useMemo, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Cpu,
  DatabaseZap,
  FileCheck2,
  Gauge,
  GitBranch,
  LockKeyhole,
  Mail,
  Menu,
  MessageCircle,
  Network,
  Newspaper,
  PlugZap,
  Search,
  Server,
  ShieldCheck,
  TicketCheck,
  TimerReset,
  X,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

type ProductKey = 'intel' | 'assets' | 'tasks';

const products: Record<
  ProductKey,
  {
    label: string;
    eyebrow: string;
    title: string;
    copy: string;
    cta: string;
    metric: string;
    accent: string;
    capabilities: string[];
    rows: Array<{ name: string; value: string; tone: string }>;
  }
> = {
  intel: {
    label: 'Intel',
    eyebrow: 'RiskNerve Intel',
    title: 'Filter threat noise into company-specific signal.',
    copy:
      'Normalize CVEs, exploit chatter, dark web mentions, vendor advisories, and open-source intelligence into one analyst-ready stream.',
    cta: 'Explore Intel',
    metric: '2,184 signals normalized this week',
    accent: 'Threat signal confidence',
    capabilities: ['Exploit activity context', 'Threat actor and TTP mapping', 'False-positive suppression'],
    rows: [
      { name: 'CVE-2026-1842 actively exploited', value: 'High', tone: 'critical' },
      { name: 'Credential leak mention: grupa-vistula.pl', value: 'Review', tone: 'warning' },
      { name: 'APT28 infrastructure overlap', value: 'Correlate', tone: 'info' },
      { name: 'Duplicate scanner noise removed', value: '1,284', tone: 'good' },
    ],
  },
  assets: {
    label: 'Assets',
    eyebrow: 'RiskNerve Assets',
    title: 'Map every threat to exposed assets and ownership.',
    copy:
      'Connect threat intelligence to internet-facing assets, cloud services, suppliers, subsidiaries, and business-critical systems.',
    cta: 'Explore Assets',
    metric: '37 exposed services need owner review',
    accent: 'Asset exposure score',
    capabilities: ['External asset graph', 'Supplier and subsidiary context', 'Risk ownership mapping'],
    rows: [
      { name: 'vpn.krakow-region.pl', value: 'Exposed', tone: 'critical' },
      { name: 'S3 bucket: reports-eu-west', value: 'Public ACL', tone: 'warning' },
      { name: 'Vendor domain: baltic-payments.eu', value: 'Watched', tone: 'info' },
      { name: 'Legacy RDP endpoint removed', value: 'Resolved', tone: 'good' },
    ],
  },
  tasks: {
    label: 'Tasks',
    eyebrow: 'RiskNerve Tasks',
    title: 'Turn risk context into clear work your team can finish.',
    copy:
      'Create assigned remediation tasks, NIS2-ready evidence, client notes, and executive reporting from the same source of truth.',
    cta: 'Explore Tasks',
    metric: '18 priority tasks generated',
    accent: 'Response readiness',
    capabilities: ['Owner-based task routing', 'NIS2 evidence trail', 'MSSP client handoff'],
    rows: [
      { name: 'Patch Fortinet SSL VPN group', value: 'Tomasz', tone: 'critical' },
      { name: 'Notify BalticSec client owner', value: 'Today', tone: 'warning' },
      { name: 'Attach advisory evidence', value: 'Ready', tone: 'good' },
      { name: 'Executive summary generated', value: 'Draft', tone: 'info' },
    ],
  },
};

const navProducts = [
  {
    name: 'RiskNerve Intel',
    copy: 'Resolve noisy indicators into company-specific threat signal.',
    href: '/products/intel',
    icon: Activity,
  },
  {
    name: 'RiskNerve Assets',
    copy: 'Map threats to exposed services, owners, suppliers, and entities.',
    href: '/products/assets',
    icon: Network,
  },
  {
    name: 'RiskNerve Tasks',
    copy: 'Route action, evidence, and reporting into one response loop.',
    href: '/products/tasks',
    icon: TicketCheck,
  },
];

const trustLogos = [
  { name: 'PKO Bank Polski', src: '/brand-assets/trust/pko.svg' },
  { name: 'PZU', src: '/brand-assets/trust/pzu.svg' },
  { name: 'Allegro', src: '/brand-assets/trust/allegro.svg' },
  { name: 'Orange Polska', src: '/brand-assets/trust/orange.svg' },
  { name: 'Asseco', src: '/brand-assets/trust/asseco.svg' },
  { name: 'mBank', src: '/brand-assets/trust/mbank.svg' },
  { name: 'Comarch', src: '/brand-assets/trust/comarch.svg' },
  { name: 'Santander Bank Polska', src: '/brand-assets/trust/santander.svg' },
];

const shootingStarDots = [
  { x: 8, y: 18, delay: -1.4 },
  { x: 17, y: 58, delay: -2.8 },
  { x: 28, y: 24, delay: -0.7 },
  { x: 35, y: 72, delay: -3.4 },
  { x: 46, y: 15, delay: -1.9 },
  { x: 56, y: 68, delay: -0.4 },
  { x: 64, y: 32, delay: -2.2 },
  { x: 74, y: 78, delay: -3.1 },
  { x: 82, y: 22, delay: -1.1 },
  { x: 91, y: 52, delay: -2.5 },
];

const shootingStars = [
  { top: 17, left: 5, delay: -0.8, duration: 7.8 },
  { top: 31, left: 36, delay: -3.5, duration: 9.2 },
  { top: 61, left: 14, delay: -5.6, duration: 8.6 },
  { top: 72, left: 56, delay: -1.9, duration: 10.4 },
];

const useCases = [
  {
    icon: Gauge,
    title: 'Threat-driven vulnerability priority',
    copy: 'Separate exploited risk from noisy severity scores so analysts know what needs action first.',
  },
  {
    icon: Network,
    title: 'External asset exposure monitoring',
    copy: 'Keep a clear view of internet-facing assets, forgotten services, cloud edges, and third-party dependencies.',
  },
  {
    icon: Building2,
    title: 'MSSP client triage',
    copy: 'Group intelligence, assets, ownership, and tasks by client without rebuilding the workflow each time.',
  },
  {
    icon: FileCheck2,
    title: 'NIS2 incident workflow support',
    copy: 'Maintain an evidence trail for decisions, notifications, ownership, and remediation status.',
  },
  {
    icon: ShieldCheck,
    title: 'Ransomware readiness',
    copy: 'Watch exploited paths, credential exposure, externally reachable services, and unmanaged access points.',
  },
  {
    icon: Activity,
    title: 'Executive risk reporting',
    copy: 'Translate analyst findings into crisp board-ready context: what changed, what matters, what is being fixed.',
  },
];

const integrations = [
  { name: 'Microsoft Sentinel', icon: Cpu },
  { name: 'Splunk', icon: Activity },
  { name: 'CrowdStrike', icon: ShieldCheck },
  { name: 'Jira', icon: TicketCheck },
  { name: 'ServiceNow', icon: PlugZap },
  { name: 'Tenable', icon: Server },
  { name: 'AWS', icon: Cloud },
  { name: 'OpenCTI', icon: DatabaseZap },
];

const stats = [
  { value: 78, suffix: '%', label: 'noise reduction target before analyst review' },
  { value: 14, suffix: 'm', label: 'median priority review loop for urgent exposure' },
  { value: 41, suffix: '%', label: 'fewer duplicate client tickets in MSSP workflows' },
  { value: 6, suffix: '', label: 'evidence checkpoints for audit-ready response' },
];

const testimonials = [
  {
    quote:
      'RiskNerve makes the difference between receiving another feed and knowing which client asset is actually exposed. That is the workflow our analysts needed.',
    person: 'Marta Lewandowska',
    role: 'SOC Manager, BalticSec Operations',
    label: 'MSSP triage',
    result: 'Reduced duplicate investigation queues across 18 clients',
  },
  {
    quote:
      'The asset context is what sold it internally. We could show why a threat mattered to our Polish retail estate, not just that the internet was noisy.',
    person: 'Piotr Zieliński',
    role: 'Head of Security, Mazovia Retail Group',
    label: 'Exposure visibility',
    result: 'Created one view across domains, cloud edges, and vendors',
  },
  {
    quote:
      'For NIS2 preparation, RiskNerve gave our team a cleaner trail of decisions, ownership, and remediation status. It feels designed for operators.',
    person: 'Agnieszka Nowak',
    role: 'Cyber Risk Lead, Vistula Financial Group',
    label: 'Operational evidence',
    result: 'Replaced manual status decks with live task evidence',
  },
];

const pricing = [
  {
    name: 'Intel',
    price: '€2,400',
    period: '/mo',
    note: 'For lean security teams replacing noisy feed review.',
    features: ['Threat signal normalization', 'Exploit and CVE context', 'Analyst review workspace'],
  },
  {
    name: 'Platform',
    price: '€4,800',
    period: '/mo',
    note: 'For companies mapping threats to assets and work.',
    features: ['Intel + Assets + Tasks', 'External asset graph', 'NIS2 evidence trails', 'Executive reporting'],
    featured: true,
  },
  {
    name: 'MSSP',
    price: 'Custom',
    period: '',
    note: 'For providers operating multiple client environments.',
    features: ['Multi-client workspaces', 'Client-specific scoring', 'Portal-ready task exports', 'Priority support'],
  },
];

const workflow = [
  ['Collect', 'Ingest threat signals from feeds, advisories, telemetry, and analyst research.'],
  ['Resolve', 'Normalize duplicates, correlate actor activity, and remove low-value noise.'],
  ['Map', 'Connect each signal to assets, owners, suppliers, and business context.'],
  ['Act', 'Create clear tasks, evidence, notifications, and executive updates.'],
];

const productPages: Record<
  ProductKey,
  {
    path: string;
    proof: string;
    hero: string;
    intro: string;
    outcomes: Array<[string, string]>;
    workflow: Array<[string, string]>;
    useCases: string[];
  }
> = {
  intel: {
    path: '/products/intel',
    proof: 'Threat signal operations',
    hero: 'Turn raw intelligence into company-specific signal.',
    intro:
      'RiskNerve Intel helps analysts separate exploitable, relevant threats from broad-feed noise by correlating CVEs, advisories, actor activity, leaked credentials, and open-source reporting against the company context.',
    outcomes: [
      ['Exploit relevance', 'See whether a CVE is actively targeted, relevant to exposed technology, and worth analyst attention.'],
      ['Noise suppression', 'Deduplicate indicators, scanner artifacts, repeated reports, and low-confidence chatter before review.'],
      ['Actor context', 'Connect infrastructure, TTPs, and campaign notes to the systems your team actually operates.'],
    ],
    workflow: [
      ['Ingest', 'Collect advisories, telemetry, OSINT, CVE data, and analyst research into one review stream.'],
      ['Normalize', 'Resolve duplicates, enrich metadata, and preserve source confidence for auditability.'],
      ['Prioritize', 'Rank by exploitability, business relevance, observed activity, and asset exposure.'],
    ],
    useCases: ['Vulnerability triage', 'Threat actor tracking', 'Credential exposure review', 'Analyst briefing'],
  },
  assets: {
    path: '/products/assets',
    proof: 'External exposure graph',
    hero: 'Map threats to exposed assets, owners, and suppliers.',
    intro:
      'RiskNerve Assets gives teams a living map of internet-facing services, cloud edges, subsidiaries, vendor dependencies, and business owners so threat findings can be reviewed in the right context.',
    outcomes: [
      ['Attack surface clarity', 'Track exposed domains, IPs, SaaS edges, cloud services, and forgotten infrastructure.'],
      ['Ownership mapping', 'Connect assets to internal teams, suppliers, subsidiaries, client groups, and service owners.'],
      ['Business context', 'Separate low-impact exposure from systems tied to critical operations and regulated data.'],
    ],
    workflow: [
      ['Discover', 'Continuously organize exposed services, domains, certificates, and cloud edges.'],
      ['Connect', 'Link assets to owners, suppliers, subsidiaries, and the relevant threat signals.'],
      ['Review', 'Keep exposure changes visible so remediation is based on actual risk, not stale spreadsheets.'],
    ],
    useCases: ['Attack surface monitoring', 'Supplier exposure review', 'M&A asset discovery', 'Cloud edge visibility'],
  },
  tasks: {
    path: '/products/tasks',
    proof: 'Response and evidence loop',
    hero: 'Turn threat context into assigned work and evidence.',
    intro:
      'RiskNerve Tasks turns prioritized findings into clear remediation work with owners, dates, client notes, NIS2-ready evidence, and executive status so investigations do not stall after analysis.',
    outcomes: [
      ['Action routing', 'Create owner-ready tasks with severity, source evidence, affected assets, and recommended next steps.'],
      ['Evidence trail', 'Capture decisions, notifications, remediation status, and attachments for NIS2 and internal reviews.'],
      ['MSSP handoff', 'Package client-specific findings without rebuilding notes, reports, and ticket context manually.'],
    ],
    workflow: [
      ['Assign', 'Route tasks by asset owner, client, business unit, supplier, or response queue.'],
      ['Evidence', 'Attach source reports, screenshots, analyst notes, and decision history to every action.'],
      ['Report', 'Summarize progress for SOC leads, clients, executives, and audit stakeholders.'],
    ],
    useCases: ['Incident response handoff', 'NIS2 evidence support', 'MSSP client updates', 'Executive remediation reports'],
  },
};

function ShootingStarsGrid() {
  return (
    <div className="shooting-stars-grid" aria-hidden="true">
      <div className="shooting-stars-glow" />
      <div className="shooting-stars-scan" />
      {shootingStarDots.map((star, index) => (
        <span
          className="star-dot"
          key={`star-dot-${index}`}
          style={
            {
              '--star-x': `${star.x}%`,
              '--star-y': `${star.y}%`,
              '--star-delay': `${star.delay}s`,
            } as CSSProperties
          }
        />
      ))}
      {shootingStars.map((star, index) => (
        <span
          className="shooting-star"
          key={`shooting-star-${index}`}
          style={
            {
              '--shoot-top': `${star.top}%`,
              '--shoot-left': `${star.left}%`,
              '--shoot-delay': `${star.delay}s`,
              '--shoot-duration': `${star.duration}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

const entrySignals = [
  { label: 'CVE-2026-1842', detail: 'Exploit chatter', className: 'entry-signal-1' },
  { label: '185.220.101.4', detail: 'Infrastructure', className: 'entry-signal-2' },
  { label: 'Leaked identity', detail: 'Credential signal', className: 'entry-signal-3' },
  { label: 'Vendor advisory', detail: 'Third-party risk', className: 'entry-signal-4' },
];

const entryOutcomes = [
  { number: '01', name: 'Intel', detail: 'Relevant signal' },
  { number: '02', name: 'Assets', detail: 'Exposed context' },
  { number: '03', name: 'Tasks', detail: 'Owned action' },
];

function RiskNerveEntry() {
  return (
    <section className="entry-hero" aria-labelledby="entry-title">
      <div className="entry-grid" aria-hidden="true" />
      <div className="entry-topline" aria-hidden="true">
        <span>Signal resolution / live</span>
        <span>Threat intelligence operations</span>
        <span>Poland / European Union</span>
      </div>

      <div className="entry-layout">
        <div className="entry-copy">
          <p className="entry-kicker">ENTRY 00 / RISKNERVE</p>
          <h1 id="entry-title" className="entry-title">
            <span>Noise has no</span>
            <span className="entry-title-accent">direction.</span>
          </h1>
          <p className="entry-statement">
            RiskNerve gives every threat signal a clear path to the asset it affects and the
            action it needs.
          </p>
          <a className="entry-button" href="#top">
            Enter the response loop <ArrowDown size={18} />
          </a>
        </div>

        <div className="entry-stage" aria-label="Threat signals resolving into RiskNerve Intel, Assets, and Tasks">
          <svg className="entry-routes" viewBox="0 0 760 620" role="presentation" aria-hidden="true">
            <path className="entry-route entry-route-1" d="M48 108 C210 108 220 272 356 306" />
            <path className="entry-route entry-route-2" d="M20 238 C184 238 238 296 356 306" />
            <path className="entry-route entry-route-3" d="M46 390 C210 390 232 326 356 306" />
            <path className="entry-route entry-route-4" d="M96 514 C242 514 252 344 356 306" />
            <path className="entry-route entry-route-clear" d="M418 306 C500 306 526 132 704 132" />
            <path className="entry-route entry-route-clear" d="M418 306 C530 306 548 306 724 306" />
            <path className="entry-route entry-route-clear" d="M418 306 C500 306 526 480 704 480" />
          </svg>

          {entrySignals.map((signal) => (
            <div className={`entry-signal ${signal.className}`} key={signal.label}>
              <i aria-hidden="true" />
              <span>
                <strong>{signal.label}</strong>
                <small>{signal.detail}</small>
              </span>
            </div>
          ))}

          <div className="entry-resolver">
            <div className="entry-resolver-orbit" aria-hidden="true" />
            <img src="/brand-assets/risknerve-mark.svg" alt="" />
            <span>Context resolved</span>
          </div>

          <div className="entry-outcomes">
            {entryOutcomes.map((outcome) => (
              <div className="entry-outcome" key={outcome.name}>
                <span>{outcome.number}</span>
                <strong>{outcome.name}</strong>
                <small>{outcome.detail}</small>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="entry-footerline" aria-hidden="true">
        <span>Sources connected</span>
        <span>Company context retained</span>
        <span>Ownership made visible</span>
        <span>Scroll / 01</span>
      </div>
    </section>
  );
}

function App() {
  const path = window.location.pathname;
  const pathParts = path.split('/').filter(Boolean);
  const productSlug = path.startsWith('/products/') ? pathParts[pathParts.length - 1] : null;
  const productPageKey =
    productSlug === 'intel' || productSlug === 'assets' || productSlug === 'tasks' ? productSlug : null;
  const isSignInPage = path === '/sign-in';
  const isDemoPage = path === '/request-demo';
  const isFundingPage = path === '/news/funding-announcement';
  const [activeProduct, setActiveProduct] = useState<ProductKey>('intel');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const product = products[activeProduct];

  useLayoutEffect(() => {
    const title = isFundingPage
      ? 'RiskNerve secures $600K in funding from Dlabs | RiskNerve'
      : 'RiskNerve | Threat intelligence made actionable';
    const description = isFundingPage
      ? 'RiskNerve has secured $600K in funding from Dlabs. Announcement dated Nov 7, 2025.'
      : 'RiskNerve turns noisy threat intelligence into clear asset context and prioritized security actions for EU security teams and MSSPs.';

    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute(
        'href',
        isFundingPage ? 'https://risknerve.com/news/funding-announcement' : 'https://risknerve.com/',
      );
  }, [isFundingPage]);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      if (document.querySelector('.entry-hero')) {
        const entryTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

        entryTimeline
          .from('.entry-topline', { opacity: 0, y: -12, duration: 0.55 })
          .from('.entry-kicker', { opacity: 0, y: 18, duration: 0.48 }, '-=0.22')
          .from('.entry-title > span', { opacity: 0, y: 44, duration: 0.78, stagger: 0.1 }, '-=0.16')
          .from('.entry-statement, .entry-button', { opacity: 0, y: 24, duration: 0.6, stagger: 0.1 }, '-=0.38')
          .from('.entry-resolver', { opacity: 0, scale: 0.76, duration: 0.7 }, '-=0.64')
          .from('.entry-signal', { opacity: 0, x: -28, duration: 0.5, stagger: 0.08 }, '-=0.4')
          .from('.entry-outcome', { opacity: 0, x: 24, duration: 0.5, stagger: 0.1 }, '-=0.36')
          .from('.entry-footerline', { opacity: 0, y: 12, duration: 0.5 }, '-=0.24');

        gsap.to('.entry-stage', {
          y: 34,
          opacity: 0.68,
          ease: 'none',
          scrollTrigger: {
            trigger: '.entry-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>('.reveal').forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 82%' },
          },
        );
      });

      if (document.querySelector('.signal-dot')) {
        gsap.to('.signal-dot', {
          x: 18,
          opacity: 0.35,
          duration: 1.8,
          stagger: 0.18,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
      }

      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((item) => {
        const target = Number(item.dataset.count || '0');
        const suffix = item.dataset.suffix || '';
        const state = { value: 0 };
        gsap.to(state, {
          value: target,
          duration: 1.15,
          ease: 'power2.out',
          scrollTrigger: { trigger: item, start: 'top 84%', once: true },
          onUpdate: () => {
            item.innerText = `${Math.round(state.value)}${suffix}`;
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  const testimonial = testimonials[activeTestimonial];
  const nextTestimonial = () => setActiveTestimonial((value) => (value + 1) % testimonials.length);
  const prevTestimonial = () =>
    setActiveTestimonial((value) => (value - 1 + testimonials.length) % testimonials.length);

  const navLinks = useMemo(
    () => [
      ['Platform', '/#platform'],
      ['Use cases', '/#use-cases'],
      ['Integrations', '/#integrations'],
      ['Pricing', '/#pricing'],
      ['News', '/news/funding-announcement'],
      ['Contact', '/request-demo'],
    ],
    [],
  );

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Primary navigation">
          <a className="logo-link" href="/" aria-label="RiskNerve home">
            <img src="/brand-assets/risknerve-logo.svg" alt="RiskNerve" />
          </a>
          <div className="nav-links" data-open={menuOpen}>
            <details className="product-menu">
              <summary>
                Products <ChevronDown size={15} />
              </summary>
              <div className="mega-menu" aria-label="RiskNerve products">
                <div className="mega-intro">
                  <p className="eyebrow">PLATFORM</p>
                  <h2>Three products, one clear operating loop.</h2>
                  <a href="/#platform" onClick={() => setMenuOpen(false)}>
                    View platform <ArrowRight size={16} />
                  </a>
                </div>
                <div className="mega-products">
                  {navProducts.map(({ name, copy, href, icon: Icon }) => (
                    <a key={name} href={href} onClick={() => setMenuOpen(false)}>
                      <Icon size={19} />
                      <span>
                        <strong>{name}</strong>
                        <small>{copy}</small>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </details>
            {navLinks.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <a className="nav-login" href="/sign-in">
              Sign in
            </a>
            <a className="button button-small" href="/request-demo">
              Request demo
            </a>
            <button
              className="menu-button"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      <main id="main">
        {productPageKey ? (
          <ProductPage activeKey={productPageKey} />
        ) : isSignInPage ? (
          <SignInPage />
        ) : isDemoPage ? (
          <RequestDemoPage submitted={submitted} setSubmitted={setSubmitted} />
        ) : isFundingPage ? (
          <FundingAnnouncementPage />
        ) : (
          <>
            <RiskNerveEntry />
            <section id="top" className="hero section-band">
          <ShootingStarsGrid />
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <p className="eyebrow">EU-FIRST THREAT INTELLIGENCE OPERATIONS</p>
              <h1>
                Turn threat intelligence noise into clear{' '}
                <span className="hero-highlight">security actions.</span>
              </h1>
              <p className="hero-text">
                RiskNerve helps security teams and MSSPs identify which threats matter, which
                assets are exposed, and what to do next.
              </p>
              <div className="hero-actions">
                <a className="button" href="/request-demo">
                  Request demo <ArrowRight size={18} />
                </a>
                <a className="button button-ghost" href="#platform">
                  Explore platform
                </a>
              </div>
              <div className="hero-proof" aria-label="RiskNerve platform coverage">
                <span>
                  <CheckCircle2 size={17} /> Intel
                </span>
                <span>
                  <CheckCircle2 size={17} /> Assets
                </span>
                <span>
                  <CheckCircle2 size={17} /> Tasks
                </span>
              </div>
            </div>
            <HeroConsole />
          </div>
        </section>

        <section className="trust reveal" aria-labelledby="trust-title">
          <div className="container">
            <div className="section-kicker" id="trust-title">
              Built for security teams across Poland and the EU
            </div>
            <div className="trust-rail" aria-label="Reference customer logo marquee">
              <div className="trust-track">
                {Array.from({ length: 3 }).flatMap((_, groupIndex) =>
                  trustLogos.map((logo) => (
                    <div
                      className="trust-logo"
                      key={`${logo.name}-${groupIndex}`}
                      aria-hidden={groupIndex > 0}
                    >
                      <img src={logo.src} alt={groupIndex === 0 ? `${logo.name} logo` : ''} loading="lazy" />
                    </div>
                  )),
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="platform" className="section-band product-section">
          <div className="container">
            <div className="section-heading reveal">
              <p className="eyebrow">THREE PRODUCTS, ONE RESPONSE LOOP</p>
              <h2>From signal to exposed asset to finished task.</h2>
              <p>
                RiskNerve keeps the analyst path visible: why a threat matters, where it touches
                the company, and who owns the fix.
              </p>
            </div>
            <div className="product-layout reveal">
              <div className="product-copy">
                <div className="tab-list" role="tablist" aria-label="RiskNerve products">
                  {(Object.keys(products) as ProductKey[]).map((key) => (
                    <button
                      key={key}
                      role="tab"
                      aria-selected={activeProduct === key}
                      className="product-tab"
                      onClick={() => setActiveProduct(key)}
                    >
                      {products[key].label}
                    </button>
                  ))}
                </div>
                <p className="eyebrow">{product.eyebrow}</p>
                <h3>{product.title}</h3>
                <p>{product.copy}</p>
                <ul className="capability-list">
                  {product.capabilities.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={18} />
                      {item}
                    </li>
                  ))}
                </ul>
              <a className="text-link" href={productPages[activeProduct].path}>
                  {product.cta} <ArrowRight size={17} />
                </a>
              </div>
              <ProductScreen product={product} activeProduct={activeProduct} />
            </div>
          </div>
        </section>

        <section className="problem dark-band reveal">
          <div className="container problem-grid">
            <div>
              <p className="eyebrow">THE PROBLEM</p>
              <h2>Threat intelligence is not scarce. Context is.</h2>
              <p>
                Teams receive indicators, alerts, advisories, and reports every day. The hard
                question is still simple: does this matter for our assets, and who should act?
              </p>
            </div>
            <div className="problem-cards">
              {[
                ['No context behind alerts', 'Signals point outside the company, but decisions happen inside it.'],
                ['Threat feeds age quickly', 'Static indicators lose value while adversary infrastructure moves.'],
                ['Asset exposure is incomplete', 'Cloud, subsidiaries, and vendors create blind spots.'],
                ['Ownership is unclear', 'Risk stalls when no one knows who should fix it.'],
              ].map(([title, copy]) => (
                <article className="dark-card" key={title}>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="workflow section-band reveal">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">HOW RISKNERVE WORKS</p>
              <h2>A clean operating model for noisy intelligence.</h2>
            </div>
            <div className="workflow-rail">
              {workflow.map(([title, copy], index) => (
                <article className="workflow-step" key={title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="use-cases" className="section-band use-cases">
          <div className="container">
            <div className="section-heading reveal">
              <p className="eyebrow">USE CASES</p>
              <h2>Designed for the daily pressure of security operations.</h2>
            </div>
            <div className="use-case-grid">
              {useCases.map(({ icon: Icon, title, copy }) => (
                <article className="use-case-card reveal" key={title}>
                  <Icon size={26} />
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="integrations" className="integrations dark-band">
          <div className="container integration-grid">
            <div className="reveal">
              <p className="eyebrow">INTEGRATIONS</p>
              <h2>Connect intelligence to the systems your team already trusts.</h2>
              <p>
                RiskNerve is built to sit between threat sources, asset systems, ticketing, and
                reporting. It makes the handoff visible instead of asking analysts to rebuild it
                manually.
              </p>
              <a className="button button-light" href="/request-demo">
                Map your stack <ArrowRight size={18} />
              </a>
            </div>
            <div className="integration-orbit reveal" aria-label="Integration map">
              <div className="orbit-core">
                <img src="/brand-assets/risknerve-mark.svg" alt="" />
                <span>RiskNerve</span>
              </div>
              {integrations.map(({ name, icon: Icon }, index) => (
                <div className={`integration-node node-${index + 1}`} key={name}>
                  <Icon size={19} />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="stats section-band reveal">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">MEASURED OPERATIONS</p>
              <h2>Track the outcomes analysts and executives both understand.</h2>
            </div>
            <div className="stat-grid">
              {stats.map((stat) => (
                <article className="stat-card" key={stat.label}>
                  <strong data-count={stat.value} data-suffix={stat.suffix}>
                    0{stat.suffix}
                  </strong>
                  <p>{stat.label}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="testimonial-section section-band reveal">
          <div className="container testimonial-shell">
            <div className="testimonial-copy">
              <p className="eyebrow">CUSTOMER STORIES</p>
              <h2>Built around practical operator language.</h2>
              <p>
                The first RiskNerve story should sound like a security team explaining what got
                easier, not a vendor inventing magic.
              </p>
              <div className="carousel-controls">
                <button aria-label="Previous case study" onClick={prevTestimonial}>
                  <ChevronLeft size={20} />
                </button>
                <button aria-label="Next case study" onClick={nextTestimonial}>
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
            <article className="testimonial-card" aria-live="polite">
              <span>{testimonial.label}</span>
              <blockquote>{testimonial.quote}</blockquote>
              <div className="testimonial-footer">
                <div className="avatar" aria-hidden="true">
                  {testimonial.person
                    .split(' ')
                    .map((part) => part[0])
                    .join('')}
                </div>
                <div>
                  <strong>{testimonial.person}</strong>
                  <p>{testimonial.role}</p>
                </div>
              </div>
              <div className="case-result">
                <TicketCheck size={19} />
                {testimonial.result}
              </div>
            </article>
          </div>
        </section>

        <section id="pricing" className="pricing section-band reveal">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">PRICING</p>
              <h2>Start narrow, then connect the whole response loop.</h2>
              <p>Pricing is structured for EU mid-market teams, MSSPs, and security teams that want operational clarity before platform sprawl.</p>
            </div>
            <div className="pricing-grid">
              {pricing.map((plan) => (
                <article className={`pricing-card ${plan.featured ? 'featured' : ''}`} key={plan.name}>
                  <div>
                    <h3>{plan.name}</h3>
                    <p>{plan.note}</p>
                  </div>
                  <div className="price">
                    <strong>{plan.price}</strong>
                    <span>{plan.period}</span>
                  </div>
                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2 size={17} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a className={plan.featured ? 'button' : 'button button-ghost'} href="/request-demo">
                    Talk to sales
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="funding-announcement section-band reveal" aria-labelledby="funding-title">
          <div className="container funding-announcement-grid">
            <div className="funding-amount" aria-label="$600K in funding">
              <span>Backed by Dlabs</span>
              <strong>$600K</strong>
              <small>in funding</small>
            </div>
            <div className="funding-copy">
              <div className="funding-meta">
                <span className="eyebrow">Funding announcement</span>
                <time dateTime="2025-11-07">Nov 7, 2025</time>
              </div>
              <h2 id="funding-title">
                <a href="/news/funding-announcement">RiskNerve secures $600K in funding from Dlabs.</a>
              </h2>
              <p>
                RiskNerve is part of Dlabs’ global portfolio of companies building threat intelligence for
                complex operating environments.
              </p>
              <div className="funding-actions">
                <a
                  className="button"
                  href="https://d-labs-site.vercel.app/companies"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  View Dlabs portfolio <ArrowUpRight size={18} />
                </a>
                <a className="text-link" href="/news/funding-announcement">
                  Read announcement <ArrowRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact dark-band">
          <div className="container contact-grid">
            <div className="reveal">
              <p className="eyebrow">REQUEST DEMO</p>
              <h2>Show us your threat and asset workflow. We will map the first response loop.</h2>
              <ul className="contact-points">
                <li>
                  <Search size={18} /> Review current signal sources
                </li>
                <li>
                  <GitBranch size={18} /> Map assets, owners, and dependencies
                </li>
                <li>
                  <TimerReset size={18} /> Leave with a practical rollout plan
                </li>
              </ul>
              <address>
                RiskNerve
                <br />
                3477 Center Run
                <br />
                Albuquerque, NM 87108
                <br />
                United States
                <br />
                Lat: 35.0884, Lng: -106.6495
                <br />
                hello@risknerve.com · (505) 876-5227
              </address>
            </div>
            <form
              className="demo-form reveal"
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
              }}
            >
              <label>
                Name
                <input name="name" placeholder="Marta Kowalska" required />
              </label>
              <label>
                Work email
                <input name="email" type="email" placeholder="marta@company.pl" required />
              </label>
              <label>
                Company
                <input name="company" placeholder="Company name" required />
              </label>
              <label>
                What should RiskNerve help with?
                <select name="interest" defaultValue="asset-priority">
                  <option value="asset-priority">Prioritize exposed assets</option>
                  <option value="noise">Reduce threat intel noise</option>
                  <option value="mssp">Scale MSSP client triage</option>
                  <option value="nis2">Prepare NIS2 response evidence</option>
                </select>
              </label>
              <label>
                Notes
                <textarea name="notes" placeholder="Tell us about your SOC, MSSP workflow, or current threat sources." />
              </label>
              <button className="button" type="submit">
                Send request <ArrowRight size={18} />
              </button>
              {submitted && <p className="form-success">Demo request prepared. We will connect this to CRM when the backend is ready.</p>}
            </form>
          </div>
        </section>
          </>
        )}
      </main>

      {!isSignInPage && (
        <footer className="site-footer">
          <div className="container footer-credibility" aria-label="RiskNerve funding and company profiles">
            <div>
              <span>Backed by Dlabs</span>
              <strong>$600K funding</strong>
            </div>
            <nav aria-label="Company credibility links">
              <a
                href="https://d-labs-site.vercel.app/companies"
                target="_blank"
                rel="noreferrer noopener"
              >
                Dlabs portfolio <ArrowUpRight size={14} />
              </a>
              <a
                href="https://www.linkedin.com/company/risknerve/"
                target="_blank"
                rel="noreferrer noopener"
              >
                LinkedIn <ArrowUpRight size={14} />
              </a>
              <a
                href="https://www.crunchbase.com/organization/risknerve"
                target="_blank"
                rel="noreferrer noopener"
              >
                Crunchbase <ArrowUpRight size={14} />
              </a>
            </nav>
          </div>
          <div className="container footer-grid">
            <div>
              <img src="/brand-assets/risknerve-logo-dark.svg" alt="RiskNerve" />
              <p>Threat intelligence made clear, mapped to assets, and turned into action.</p>
              <div className="social-links" aria-label="RiskNerve social links">
                <a
                  href="https://www.linkedin.com/company/risknerve/"
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="RiskNerve on LinkedIn"
                >
                  <span>in</span>
                </a>
                <a
                  href="https://x.com/risknerve"
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="RiskNerve on X"
                >
                  <span>X</span>
                </a>
                <a href="mailto:hello@risknerve.com" aria-label="Email RiskNerve">
                  <Mail size={18} />
                </a>
                <a href="/request-demo" aria-label="RiskNerve community">
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>
            <div>
              <h3>Platform</h3>
              <a href="/products/intel">RiskNerve Intel</a>
              <a href="/products/assets">RiskNerve Assets</a>
              <a href="/products/tasks">RiskNerve Tasks</a>
            </div>
            <div>
              <h3>Company</h3>
              <a href="/#use-cases">Use cases</a>
              <a href="/#pricing">Pricing</a>
              <a href="/news/funding-announcement">News</a>
              <a href="/request-demo">Request demo</a>
            </div>
            <div>
              <h3>Contact</h3>
              <p>
                3477 Center Run, Albuquerque, NM 87108, United States
                <br />Lat: 35.0884, Lng: -106.6495
              </p>
              <p>hello@risknerve.com</p>
            </div>
          </div>
        </footer>
      )}
    </>
  );
}

function FundingAnnouncementPage() {
  return (
    <article className="news-page">
      <header className="news-hero section-band">
        <div className="container news-hero-grid">
          <div className="reveal">
            <p className="eyebrow">Funding announcement</p>
            <div className="news-date">
              <CalendarDays size={17} />
              <time dateTime="2025-11-07">Nov 7, 2025</time>
            </div>
            <h1>RiskNerve secures $600K in funding from Dlabs.</h1>
            <p className="hero-text">
              RiskNerve has secured $600K in funding from Dlabs.
            </p>
          </div>
          <div className="news-proof reveal" aria-label="Funding record">
            <Newspaper size={28} />
            <span>Backed by</span>
            <strong>Dlabs</strong>
            <b>$600K funding</b>
          </div>
        </div>
      </header>

      <section className="news-body section-band">
        <div className="container news-body-grid">
          <aside>
            <span>Company</span>
            <strong>RiskNerve</strong>
            <span>Sector</span>
            <strong>Threat intelligence</strong>
            <span>Investor</span>
            <strong>Dlabs</strong>
            <span>Announcement date</span>
            <strong>Nov 7, 2025</strong>
          </aside>
          <div className="news-article-copy">
            <p>
              RiskNerve is part of Dlabs’ global portfolio of companies building threat intelligence for
              complex operating environments.
            </p>
            <a
              className="button"
              href="https://d-labs-site.vercel.app/companies"
              target="_blank"
              rel="noreferrer noopener"
            >
              View Dlabs portfolio <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}

function ProductPage({ activeKey }: { activeKey: ProductKey }) {
  const page = productPages[activeKey];
  const product = products[activeKey];

  return (
    <>
      <section className="page-hero product-page-hero section-band">
        <div className="container product-page-grid">
          <div className="reveal">
            <p className="eyebrow">{page.proof}</p>
            <h1>{page.hero}</h1>
            <p className="hero-text">{page.intro}</p>
            <div className="hero-actions">
              <a className="button" href="/request-demo">
                Request demo <ArrowRight size={18} />
              </a>
              <a className="button button-ghost" href="/#platform">
                View platform
              </a>
            </div>
          </div>
          <ProductScreen product={product} activeProduct={activeKey} />
        </div>
      </section>

      <section className="product-page-nav-wrap">
        <div className="container">
          <nav className="product-page-nav" aria-label="Product pages">
            {(Object.keys(products) as ProductKey[]).map((key) => (
              <a key={key} href={productPages[key].path} aria-current={activeKey === key ? 'page' : undefined}>
                <span>{products[key].eyebrow}</span>
                <strong>{products[key].label}</strong>
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="section-band">
        <div className="container">
          <div className="section-heading reveal">
            <p className="eyebrow">WHAT TEAMS GET</p>
            <h2>Clearer decisions before work leaves the SOC.</h2>
          </div>
          <div className="product-detail-grid">
            {page.outcomes.map(([title, copy]) => (
              <article className="detail-card reveal" key={title}>
                <CheckCircle2 size={24} />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-split section-band">
        <div className="container split-grid">
          <div className="reveal">
            <p className="eyebrow">OPERATING FLOW</p>
            <h2>Built for the way analysts actually move from signal to action.</h2>
            <p>
              Each product keeps the same RiskNerve discipline: preserve source context, connect it
              to the company, and make the next decision visible.
            </p>
          </div>
          <div className="product-flow">
            {page.workflow.map(([title, copy], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band product-use-section">
        <div className="container">
          <p className="eyebrow">COMMON USE CASES</p>
          <div className="use-chip-row">
            {page.useCases.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className="page-cta">
            <h2>Map {product.eyebrow} to your current workflow.</h2>
            <a className="button" href="/request-demo">
              Plan rollout <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function SignInPage() {
  return (
    <section className="auth-page dark-band">
      <div className="auth-lines" aria-hidden="true" />
      <div className="container auth-shell">
        <a className="auth-brand" href="/">
          <img src="/brand-assets/risknerve-logo-dark.svg" alt="RiskNerve" />
        </a>
        <form className="auth-card">
          <p className="eyebrow">PRIVATE BETA</p>
          <h1>Sign in to RiskNerve</h1>
          <p>Access your threat signal workspace, asset graph, response tasks, and evidence trail.</p>
          <div className="auth-providers" aria-label="Single sign-on options">
            <button type="button">Google</button>
            <button type="button">Microsoft</button>
            <button type="button">GitHub</button>
          </div>
          <div className="auth-divider">or continue with email</div>
          <label>
            Email
            <input type="email" placeholder="name@company.eu" />
          </label>
          <label>
            Password
            <input type="password" placeholder="••••••••••" />
          </label>
          <button className="button" type="button">
            Sign in <ArrowRight size={18} />
          </button>
          <div className="auth-links">
            <a href="/request-demo">Request access</a>
            <a href="mailto:security@risknerve.com">Security contact</a>
          </div>
        </form>
        <p className="auth-footer">
          RiskNerve | 3477 Center Run, Albuquerque, NM 87108, United States | Lat: 35.0884, Lng: -106.6495
        </p>
      </div>
    </section>
  );
}

function RequestDemoPage({
  submitted,
  setSubmitted,
}: {
  submitted: boolean;
  setSubmitted: (value: boolean) => void;
}) {
  return (
    <section className="demo-page section-band">
      <div className="container demo-page-grid">
        <div className="demo-page-copy reveal">
          <p className="eyebrow">REQUEST DEMO</p>
          <h1>Show us your threat and asset workflow. We will map the first response loop.</h1>
          <p>
            A RiskNerve walkthrough is focused on your environment: threat sources, exposed assets,
            ownership, MSSP handoffs, and NIS2 evidence needs.
          </p>
          <ul className="contact-points light">
            <li>
              <Search size={18} /> Review current signal sources
            </li>
            <li>
              <GitBranch size={18} /> Map assets, owners, and dependencies
            </li>
            <li>
              <TimerReset size={18} /> Leave with a practical rollout plan
            </li>
          </ul>
          <address>
            RiskNerve
            <br />
            3477 Center Run
            <br />
            Albuquerque, NM 87108
            <br />
            United States
            <br />
            Lat: 35.0884, Lng: -106.6495
            <br />
            hello@risknerve.com · (505) 876-5227
          </address>
        </div>
        <form
          className="demo-form demo-form-light reveal"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <label>
            Name
            <input name="name" placeholder="Marta Kowalska" required />
          </label>
          <label>
            Work email
            <input name="email" type="email" placeholder="marta@company.pl" required />
          </label>
          <label>
            Company
            <input name="company" placeholder="Company name" required />
          </label>
          <label>
            Team type
            <select name="team" defaultValue="security-team">
              <option value="security-team">Internal security team</option>
              <option value="mssp">MSSP / security provider</option>
              <option value="risk">Risk and compliance team</option>
            </select>
          </label>
          <label>
            What should RiskNerve help with?
            <select name="interest" defaultValue="asset-priority">
              <option value="asset-priority">Prioritize exposed assets</option>
              <option value="noise">Reduce threat intel noise</option>
              <option value="mssp">Scale MSSP client triage</option>
              <option value="nis2">Prepare NIS2 response evidence</option>
            </select>
          </label>
          <label>
            Notes
            <textarea name="notes" placeholder="Tell us about your SOC, MSSP workflow, or current threat sources." />
          </label>
          <button className="button" type="submit">
            Send request <ArrowRight size={18} />
          </button>
          {submitted && <p className="form-success">Demo request prepared. We will connect this to CRM when the backend is ready.</p>}
        </form>
      </div>
    </section>
  );
}

function HeroConsole() {
  return (
    <div className="hero-visual reveal" aria-label="RiskNerve product workflow preview">
      <div className="console-top">
        <span />
        <span />
        <span />
        <strong>RiskNerve Operations View</strong>
      </div>
      <div className="console-grid">
        <div className="signal-panel">
          <h2>Threat signals</h2>
          {['Exploit chatter', 'Leaked credential', 'Vendor advisory', 'Scanner noise'].map((item, index) => (
            <div className="signal-row" key={item}>
              <span className="signal-dot" />
              <div>
                <strong>{item}</strong>
                <small>{index === 3 ? 'Filtered' : 'Needs context'}</small>
              </div>
            </div>
          ))}
        </div>
        <div className="asset-map">
          <div className="map-ring" />
          <div className="map-node node-a">VPN</div>
          <div className="map-node node-b">CRM</div>
          <div className="map-node node-c">AWS</div>
          <div className="map-node node-d">Vendor</div>
          <strong>Context resolved</strong>
        </div>
        <div className="task-panel">
          <h2>Priority tasks</h2>
          <div className="priority-score">
            <strong>92</strong>
            <span>risk score</span>
          </div>
          <ul>
            <li>Patch exposed SSL VPN</li>
            <li>Notify asset owner</li>
            <li>Attach NIS2 evidence</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function ProductScreen({
  product,
  activeProduct,
}: {
  product: (typeof products)[ProductKey];
  activeProduct: ProductKey;
}) {
  return (
    <div className="product-screen" aria-label={`${product.eyebrow} screenshot`}>
      <div className="screen-sidebar">
        <img src="/brand-assets/risknerve-mark.svg" alt="" />
        <span />
        <span />
        <span />
      </div>
      <div className="screen-main">
        <div className="screen-header">
          <div>
            <small>{product.eyebrow}</small>
            <h4>{activeProduct === 'intel' ? 'Signal Workspace' : activeProduct === 'assets' ? 'Asset Exposure Graph' : 'Response Tasks'}</h4>
          </div>
          <button type="button">Export</button>
        </div>
        <div className="screen-metric">
          <span>{product.metric}</span>
          <strong>{product.accent}</strong>
        </div>
        <div className="screen-table">
          {product.rows.map((row) => (
            <div className="screen-row" key={row.name}>
              <span>{row.name}</span>
              <b className={`tone-${row.tone}`}>{row.value}</b>
            </div>
          ))}
        </div>
        <div className="screen-bottom">
          <div className="mini-chart">
            {Array.from({ length: 18 }).map((_, index) => (
              <span key={index} style={{ height: `${24 + ((index * 17) % 58)}px` }} />
            ))}
          </div>
          <div className="review-box">
            <small>Analyst note</small>
            <p>
              {activeProduct === 'tasks'
                ? 'Evidence ready for owner handoff and incident timeline.'
                : 'Signal requires asset-specific review before escalation.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
