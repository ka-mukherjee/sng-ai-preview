import { useCallback, useRef, useState, type FormEvent } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Calendar, Check, Download,
  Menu, Moon, Pencil, Plus, RotateCcw, Sun, X,
} from 'lucide-react';
import SciFiIntro from './components/SciFiIntro';
import ProductRedirectModal from './components/ProductRedirectModal';
import InteractiveTerrain from './components/InteractiveTerrain';
import SGLogo from './components/SGLogo';
import {
  CALENDLY_URL, INITIAL_CLIENTS, PRODUCTS, SERVICE_PILLARS, TRANSFORMATION_STAGES,
  type ClientSlot, type ProductItem,
} from './data/siteData';

const navigation = [
  ['products', 'Products'], ['transformation', 'Transformation'],
  ['deployments', 'Clients'], ['briefing', 'Briefing'],
] as const;

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Shaw & Goswami AI home">
      <SGLogo size={34} />
      <span>sng.ai</span>
    </a>
  );
}

function ProductArt({ id }: { id: string }) {
  return (
    <svg className="product-art" viewBox="0 0 260 138" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      {id === 'cyber' ? (
        <g transform="translate(130 69)">
          {[16, 29, 42, 55].map(r => <circle key={r} r={r} opacity={r === 42 ? .9 : .42} />)}
          <circle r="49" strokeDasharray="1 4" />
          <path d="M-75 0H75M0-63V63M-43 43 43-43M-43-43 43 43" opacity=".35" />
          <path d="M0 0 39-39A55 55 0 0 1 55 0Z" fill="currentColor" fillOpacity=".16" />
          <path d="M-34 18-12-13 13 15 35-21" />
          {[[0, 0], [-34, 18], [-12, -13], [13, 15], [35, -21]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.5" fill="currentColor" />)}
        </g>
      ) : id === 'legal' ? (
        <g transform="translate(130 62)">
          {[22, 11, 0].map((offset, i) => (
            <g key={offset} transform={`translate(0 ${offset})`} opacity={.45 + i * .26}>
              <path d="M-60 8 14-42 60-12-14 38Z" fill="var(--panel)" />
              <path d="M-60 8v4l46 30 74-50v-4M-14 38v4" />
            </g>
          ))}
          <path d="m5-28 29 19M-4-22 25-3M-13-16 16 3M-22-10 7 9M-31-4-2 15M-40 2-25 12" />
          <path d="m-22-10 29 19" strokeWidth="4" />
          <path d="M16 4h46l12-12" strokeDasharray="3 3" />
          <circle cx="74" cy="-8" r="2.5" fill="currentColor" />
        </g>
      ) : id === 'infra' ? (
        <g>
          {Array.from({ length: 17 }, (_, i) => (
            <path key={i} opacity={.28 + i * .04} d={`M23 ${58 + i * 2}Q56 ${54 + i * 3} 79 ${73 + i}T121 ${38 + i * 3}T160 ${68 + i}T195 ${52 + i * 1.5}L237 ${61 + i * 1.5}`} />
          ))}
          <path d="M79 30V110M121 15V121M195 25V115" strokeDasharray="2 4" />
          <circle cx="121" cy="38" r="5" fill="var(--panel)" />
          <circle cx="121" cy="38" r="2" fill="currentColor" />
        </g>
      ) : (
        <g transform="translate(130 69)">
          {[-22, 0, 22].map((y, i) => (
            <g key={y} transform={`translate(0 ${y})`}>
              <path d="M0-31 55 0 0 31-55 0Z" fill="var(--panel)" fillOpacity=".8" />
              <path d="M-55 0v7L0 38 55 7V0M0 31v7" />
              {i === 0 && <path d="m-37-10 55 31M-18-21l55 31M-37 10l55-31M-18 21l55-31" opacity=".6" />}
            </g>
          ))}
          <path d="M-55-22V22M55-22V22M0-53v44" strokeDasharray="2 3" />
          <circle cy="-9" r="3" fill="currentColor" />
        </g>
      )}
    </svg>
  );
}

function SectionLabel({ number, children }: { number: string; children: string }) {
  return <div className="eyebrow"><span>{number}</span><i />{children}</div>;
}

function ClientCard({ client }: { client: ClientSlot }) {
  const [name, setName] = useState(client.name);
  const [draft, setDraft] = useState(name);
  const [editing, setEditing] = useState(false);
  const editButton = useRef<HTMLButtonElement>(null);
  const finish = (save: boolean, restoreFocus: boolean) => {
    if (save && draft.trim()) setName(draft.trim());
    setEditing(false);
    if (restoreFocus) requestAnimationFrame(() => editButton.current?.focus());
  };
  const resolvedLogoUrl = client.logoUrl
    ? client.logoUrl.startsWith('/')
      ? `${import.meta.env.BASE_URL}${client.logoUrl.slice(1)}`
      : client.logoUrl
    : undefined;
  return (
    <article className="client-card">
      <div className="client-card-top">
        <div className="client-region">{client.region}</div>
        {resolvedLogoUrl ? (
          <div className="client-logo-chip">
            <img src={resolvedLogoUrl} alt={`${name} logo`} loading="lazy" />
          </div>
        ) : client.isNew ? (
          <span className="client-new-badge">new</span>
        ) : null}
      </div>
      {editing ? (
        <form className="name-edit" onSubmit={event => { event.preventDefault(); finish(true, true); }}
          onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) finish(true, false); }}
          onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); finish(false, true); } }}>
          <input autoFocus aria-label="Client name" value={draft} maxLength={100}
            onFocus={event => event.currentTarget.select()} onChange={event => setDraft(event.target.value)} />
          <button className="icon-button" type="submit" aria-label="Save client name"><Check size={17} /></button>
        </form>
      ) : client.isNew ? (
        <button className="edit-name" type="button" ref={editButton} aria-label={`Edit client name, ${name}`}
          onClick={() => { setDraft(name); setEditing(true); }}>
          {name}<Pencil size={15} aria-hidden="true" />
        </button>
      ) : <h3>{name}</h3>}
      <p>{client.sector}</p>
    </article>
  );
}

const briefFields = [
  { key: 'name', label: 'Full name', autocomplete: 'name' },
  { key: 'organization', label: 'Organization', autocomplete: 'organization' },
  { key: 'email', label: 'Work email', autocomplete: 'email' },
  { key: 'context', label: 'What would you like to explore?', autocomplete: 'off' },
] as const;
type Field = typeof briefFields[number]['key'];

function Briefing() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [brief, setBrief] = useState('');
  const preview = useRef<HTMLDivElement>(null);
  const prepare = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const next: Partial<Record<Field, string>> = {};
    const lines = briefFields.map(({ key, label }) => {
      const value = String(data.get(key) ?? '').trim();
      if (!value) next[key] = key === 'context' ? 'Describe the workflow or product you want to discuss.' : `Enter your ${label.toLowerCase()}.`;
      else if (key === 'email' && (!/^\S+@[^\s@]+\.[^\s@]+$/.test(value) || !form.querySelector<HTMLInputElement>('#brief-email')?.validity.valid)) {
        next.email = 'Enter an email address such as name@company.com.';
      }
      return `${label}\n${value}`;
    });
    setErrors(next);
    const first = briefFields.find(field => next[field.key]);
    if (first) {
      setBrief('');
      form.querySelector<HTMLElement>(`#brief-${first.key}`)?.focus();
      return;
    }
    setBrief(['Shaw & Goswami AI — Briefing', ...lines].join('\n\n'));
    requestAnimationFrame(() => preview.current?.focus());
  };
  return (
    <section id="briefing" className="section split-section">
      <div>
        <SectionLabel number="04">Briefing</SectionLabel>
        <h2>Plan a briefing</h2>
        <p className="section-copy">Tell us which decision, process or system you want to improve, or book a direct 30-minute strategy call with our team.</p>
        <div className="calendly-box">
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="button secondary">
            <Calendar size={16} /> Schedule 30-min call <ArrowUpRight size={15} />
          </a>
        </div>
        <p className="local-note">Your draft stays in this browser. This form does not send information to Shaw &amp; Goswami.</p>
      </div>
      <form noValidate onSubmit={prepare} className="brief-form">
        {briefFields.map(({ key, label, autocomplete }) => {
          const props = {
            id: `brief-${key}`, name: key, required: true, autoComplete: autocomplete,
            'aria-invalid': Boolean(errors[key]),
            'aria-describedby': errors[key] ? `error-${key}` : undefined,
            onChange: () => { setBrief(''); setErrors(previous => ({ ...previous, [key]: undefined })); },
          };
          return (
            <div className={key === 'context' || key === 'email' ? 'full-field' : ''} key={key}>
              <label htmlFor={props.id}>{label}</label>
              {key === 'context' ? <textarea {...props} rows={4} maxLength={3000} /> :
                <input {...props} type={key === 'email' ? 'email' : 'text'} maxLength={254} />}
              {errors[key] && <p className="error" id={`error-${key}`} role="alert">{errors[key]}</p>}
            </div>
          );
        })}
        <div className="full-field"><button type="submit" className="button primary">Prepare briefing <ArrowRight size={16} /></button></div>
        {brief && (
          <div className="full-field preview" ref={preview} tabIndex={-1} aria-label="Briefing draft">
            <p role="status">Your draft is ready. Nothing has been sent.</p>
            <pre>{brief}</pre>
            <a className="button secondary" download="sng-ai-briefing.txt" href={`data:text/plain;charset=utf-8,${encodeURIComponent(brief)}`}>
              Download draft <Download size={16} />
            </a>
          </div>
        )}
      </form>
    </section>
  );
}

export default function App() {
  const [showIntro, setShowIntro] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const finishIntro = useCallback(() => setShowIntro(false), []);
  const [isDark, setIsDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const replayButton = useRef<HTMLButtonElement>(null);
  const productButton = useRef<HTMLButtonElement | null>(null);
  const closeProduct = () => {
    setSelectedProduct(null);
    requestAnimationFrame(() => productButton.current?.focus({ preventScroll: true }));
  };
  return (
    <div className="site" id="top" data-theme={isDark ? 'obsidian' : 'paper'}>
      <a className="skip-link" href="#main">Skip to content</a>
      {showIntro && <SciFiIntro onComplete={finishIntro} />}
      <header className="site-header"
        onKeyDown={event => {
          if (event.key === 'Escape' && menuOpen) { setMenuOpen(false); menuButton.current?.focus(); }
        }}
        onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false); }}>
        <div className="wrap header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.slice(0, 3).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <button ref={replayButton} type="button" className="icon-button" aria-label="Replay intro" title="Replay intro"
              onClick={() => { setMenuOpen(false); replayButton.current?.focus(); setShowIntro(true); }}><RotateCcw size={17} /></button>
            <button type="button" className="icon-button" aria-label={`Switch to ${isDark ? 'Paper' : 'Obsidian'} theme`}
              title={`Switch to ${isDark ? 'Paper' : 'Obsidian'}`} onClick={() => setIsDark(dark => !dark)}>
              {isDark ? <Sun size={19} /> : <Moon size={18} />}
            </button>
            <a className="button secondary header-brief" href="#briefing">Plan a briefing <ArrowUpRight size={15} /></a>
            <button type="button" ref={menuButton} className="icon-button mobile-toggle" aria-controls="mobile-nav"
              aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(open => !open)}>
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        <nav id="mobile-nav" className="mobile-nav" hidden={!menuOpen} aria-label="Mobile navigation">
          {navigation.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}<ArrowDown size={16} /></a>)}
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <div className="hero-boundary">
          <section className="wrap hero" aria-labelledby="hero-title">
            <div className="hero-content">
              <div className="eyebrow hero-label"><i />Shaw &amp; Goswami AI</div>
              <h1 id="hero-title">Enterprise AI for<br />critical operations<span>.</span></h1>
              <p>Shaw &amp; Goswami builds AI platforms for cybersecurity, legal intelligence, energy infrastructure and private enterprise intelligence.</p>
              <div className="hero-actions">
                <a href="#products" className="button primary">Explore products <ArrowDown size={16} /></a>
                <a href="#transformation" className="text-link">Transformation services <ArrowRight size={16} /></a>
              </div>
            </div>
            <InteractiveTerrain isDark={isDark} />
          </section>
        </div>
        <div className="wrap">
          <section id="products" className="section products-section">
            <div className="section-head">
              <div><SectionLabel number="01">Products</SectionLabel><h2>Flagship platforms</h2></div>
              <p>Choose a platform to review its capabilities and visit its dedicated site.</p>
            </div>
            <div className="product-grid">
              {PRODUCTS.map((product, index) => (
                <article key={product.id} className="product-card">
                  <div className="art-frame">
                    <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <ProductArt id={product.id} />
                  </div>
                  <div className="product-body">
                    <h3><button type="button" className="product-trigger" aria-haspopup="dialog"
                      onClick={event => { productButton.current = event.currentTarget; setSelectedProduct(product); }}>
                      {product.codename.replace(/^sng\s*·\s*/i, '')}<ArrowUpRight size={19} aria-hidden="true" />
                    </button></h3>
                    <p>{product.description}</p>
                    <div className="product-status"><span />{product.status}</div>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section id="transformation" className="section">
            <div className="split-section">
              <div>
                <SectionLabel number="02">Services</SectionLabel>
                <h2>Enterprise transformation</h2>
                <p className="section-copy">We work with leadership and delivery teams to choose where AI can help, prepare the data and introduce new workflows into daily operations.</p>
              </div>
              <div className="pillars">
                {SERVICE_PILLARS.map(pillar => (
                  <details key={pillar.index}>
                    <summary><span>{pillar.index}</span><span>{pillar.title}</span><Plus size={19} aria-hidden="true" /></summary>
                    <p>{pillar.summary}</p>
                    <ul>{pillar.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
                  </details>
                ))}
              </div>
            </div>
            <div className="lifecycle">
              <h3>Transformation lifecycle</h3>
              <ol>{TRANSFORMATION_STAGES.map((stage, index) => (
                <li key={stage}>{stage}{index < TRANSFORMATION_STAGES.length - 1 && <ArrowRight size={17} aria-hidden="true" />}</li>
              ))}</ol>
            </div>
          </section>
          <section id="deployments" className="section">
            <div className="section-head">
              <div><SectionLabel number="03">Clients</SectionLabel><h2>Clients and sectors</h2></div>
              <p>Use the pencil to edit either partner name for this session. Reloading restores the original names.</p>
            </div>
            <div className="client-grid">{INITIAL_CLIENTS.map(client => <ClientCard key={client.id} client={client} />)}</div>
          </section>
          <Briefing />
        </div>
      </main>
      <footer className="wrap site-footer">
        <Brand /><span>Shaw &amp; Goswami AI</span>
        <a className="text-link" href="#top">Back to top <ArrowUp size={15} /></a>
      </footer>
      <ProductRedirectModal product={selectedProduct} isDark={isDark} onClose={closeProduct} />
    </div>
  );
}
