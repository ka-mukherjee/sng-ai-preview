import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Moon,
  Pencil,
  RotateCcw,
  Sun,
} from 'lucide-react';
import SciFiIntro from './components/SciFiIntro';
import ProductRedirectModal from './components/ProductRedirectModal';
import {
  INITIAL_CLIENTS,
  PRODUCTS,
  SERVICE_PILLARS,
  type ClientSlot,
  type ProductItem,
} from './data/siteData';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [introKey, setIntroKey] = useState(0);
  const [isDark, setIsDark] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [clients, setClients] = useState<ClientSlot[]>(INITIAL_CLIENTS);
  const [editingClientId, setEditingClientId] = useState<string | null>(null);
  const [briefSent, setBriefSent] = useState(false);

  const replayIntro = () => {
    setIntroKey((prev) => prev + 1);
    setShowIntro(true);
  };

  const handleClientNameChange = (id: string, value: string) => {
    setClients((prev) =>
      prev.map((c) => (c.id === id ? { ...c, name: value } : c))
    );
  };

  const borderMuted = isDark ? 'border-white/[0.08]' : 'border-zinc-200';
  const textPrimary = isDark ? 'text-zinc-100' : 'text-zinc-950';
  const textSecondary = isDark ? 'text-zinc-400' : 'text-zinc-600';
  const textMuted = isDark ? 'text-zinc-500' : 'text-zinc-400';
  const surfaceHover = isDark ? 'hover:bg-white/[0.02]' : 'hover:bg-zinc-50/90';
  const navLinkClass = isDark
    ? 'text-zinc-400 hover:text-zinc-100 transition-colors'
    : 'text-zinc-600 hover:text-zinc-950 transition-colors';

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? 'bg-[#09090b] text-zinc-100' : 'bg-[#fafafa] text-zinc-950'
      }`}
    >
      {showIntro && (
        <SciFiIntro key={introKey} onComplete={() => setShowIntro(false)} />
      )}

      {/* Top Architectural Navigation */}
      <header
        className={`sticky top-0 z-30 backdrop-blur-md border-b ${borderMuted} ${
          isDark ? 'bg-[#09090b]/85' : 'bg-[#fafafa]/85'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3.5">
            <a
              href="#"
              className={`font-mono text-sm lowercase tracking-[0.14em] font-medium ${textPrimary}`}
            >
              sng.ai
            </a>
            <span className={`h-3.5 w-px ${isDark ? 'bg-white/15' : 'bg-zinc-300'}`} />
            <span className={`hidden sm:inline text-xs tracking-wide ${textMuted}`}>
              Shaw &amp; Goswami AI
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-mono lowercase tracking-wider">
            <a href="#products" className={navLinkClass}>
              01 · products
            </a>
            <a href="#transformation" className={navLinkClass}>
              02 · transformation
            </a>
            <a href="#deployments" className={navLinkClass}>
              03 · clients
            </a>
            <a href="#briefing" className={navLinkClass}>
              04 · contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={replayIntro}
              title="Replay signature lowercase sci-fi intro"
              className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[11px] lowercase tracking-wider transition-colors cursor-pointer ${
                isDark
                  ? 'border-white/12 text-zinc-300 hover:border-white/30 hover:text-white'
                  : 'border-zinc-300 text-zinc-700 hover:border-zinc-500 hover:text-zinc-950'
              }`}
            >
              <RotateCcw className="h-3 w-3" />
              <span>intro ···</span>
            </button>

            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              title="Switch Obsidian / Paper Minimalist palette"
              className={`inline-flex items-center justify-center border p-1.5 transition-colors cursor-pointer ${
                isDark
                  ? 'border-white/12 text-zinc-400 hover:text-white hover:border-white/30'
                  : 'border-zinc-300 text-zinc-600 hover:text-zinc-950 hover:border-zinc-500'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        {/* HERO SECTION — AI Product Company First + Services Pillar */}
        <section className={`py-20 sm:py-28 border-b ${borderMuted}`}>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] lowercase tracking-[0.15em]">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className={isDark ? 'text-emerald-400' : 'text-emerald-700'}>
                ai product company
              </span>
            </span>
            <span className={textMuted}>/</span>
            <span className={textSecondary}>enterprise transformation pillar</span>
          </div>

          <h1
            className={`mt-6 max-w-4xl text-3xl sm:text-5xl lg:text-[54px] font-normal tracking-[-0.03em] leading-[1.1] ${textPrimary}`}
          >
            Applied AI products built for critical operations.{' '}
            <span className={textSecondary}>
              Backed by enterprise transformation.
            </span>
          </h1>

          <p className={`mt-6 max-w-2xl text-base sm:text-lg leading-relaxed font-light ${textSecondary}`}>
            Shaw &amp; Goswami engineers standalone AI platforms across cybersecurity,
            legal intelligence, and critical infrastructure—while partnering with
            leadership teams to re-architect how their organizations run.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#products"
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono lowercase tracking-wider transition-colors ${
                isDark
                  ? 'bg-zinc-100 text-zinc-950 hover:bg-white'
                  : 'bg-zinc-950 text-white hover:bg-zinc-800'
              }`}
            >
              explore product suite
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#transformation"
              className={`inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-mono lowercase tracking-wider transition-colors ${
                isDark
                  ? 'border-white/15 text-zinc-300 hover:border-white/35 hover:text-white'
                  : 'border-zinc-300 text-zinc-700 hover:border-zinc-600 hover:text-zinc-950'
              }`}
            >
              transformation services
            </a>
          </div>

          {/* Two-Pillar Operating Architecture Summary Strip */}
          <div className={`mt-16 grid grid-cols-1 md:grid-cols-2 border ${borderMuted}`}>
            <div className={`p-6 sm:p-8 border-b md:border-b-0 md:border-r ${borderMuted}`}>
              <div className="flex items-center justify-between font-mono text-[11px] lowercase tracking-wider">
                <span className={isDark ? 'text-zinc-300' : 'text-zinc-800'}>
                  pillar i · core focus
                </span>
                <span className={textMuted}>standalone platforms</span>
              </div>
              <h2 className="mt-3 text-lg font-medium tracking-tight">
                Proprietary AI Product Ecosystem
              </h2>
              <p className={`mt-2 text-sm leading-relaxed ${textSecondary}`}>
                Dedicated software products—each operating on its own specialized
                domain—purpose-built for cyber defense, legal GRC, infrastructure
                protection, and private LLM orchestration.
              </p>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between font-mono text-[11px] lowercase tracking-wider">
                <span className={isDark ? 'text-zinc-300' : 'text-zinc-800'}>
                  pillar ii · strategic advisory
                </span>
                <span className={textMuted}>end-to-end execution</span>
              </div>
              <h2 className="mt-3 text-lg font-medium tracking-tight">
                Organizational AI Transformation
              </h2>
              <p className={`mt-2 text-sm leading-relaxed ${textSecondary}`}>
                Executive AI strategy, modern data lakehouse engineering, workflow
                re-design, and governance—ensuring intelligence translates into real
                enterprise outcomes.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 01 — FLAGSHIP AI PRODUCT SUITE (HUB -> SPOKE REDIRECTS) */}
        <section id="products" className={`py-20 sm:py-24 border-b ${borderMuted}`}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className={`font-mono text-[11px] lowercase tracking-[0.16em] ${textMuted}`}>
                01 / flagship ai products
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-normal tracking-[-0.02em]">
                Standalone platforms. Specialized by domain.
              </h2>
            </div>
            <p className={`max-w-md text-xs font-mono leading-relaxed ${textMuted}`}>
              Each product operates on an independent web property. Select any
              platform below to inspect capabilities or launch its dedicated site.
            </p>
          </div>

          <div className={`mt-10 grid grid-cols-1 md:grid-cols-2 border-t border-l ${borderMuted}`}>
            {PRODUCTS.map((product) => (
              <article
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className={`group flex flex-col justify-between border-r border-b ${borderMuted} p-6 sm:p-8 transition-colors cursor-pointer ${surfaceHover}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] lowercase tracking-wider">
                    <span className={textMuted}>{product.index}</span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 border ${
                        isDark
                          ? 'border-white/10 text-zinc-300'
                          : 'border-zinc-200 text-zinc-700'
                      }`}
                    >
                      <span className="h-1 w-1 rounded-full bg-emerald-500" />
                      {product.externalDomain}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-medium tracking-tight flex items-center justify-between">
                    <span>{product.codename}</span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${textMuted}`}
                    />
                  </h3>
                  <p className={`mt-1 text-xs font-mono ${textMuted}`}>
                    {product.category}
                  </p>

                  <p className={`mt-4 text-sm leading-relaxed ${textSecondary}`}>
                    {product.description}
                  </p>

                  <ul className="mt-5 space-y-1.5">
                    {product.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className={`text-xs flex items-center gap-2 ${textSecondary}`}
                      >
                        <span
                          className={`h-px w-2.5 ${
                            isDark ? 'bg-zinc-600' : 'bg-zinc-400'
                          }`}
                        />
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-8 pt-4 border-t ${borderMuted} flex items-center justify-between font-mono text-xs lowercase`}
                >
                  <span className={textMuted}>{product.status}</span>
                  <span
                    className={`inline-flex items-center gap-1 ${
                      isDark
                        ? 'text-zinc-200 group-hover:text-emerald-400'
                        : 'text-zinc-900 group-hover:text-emerald-700'
                    } transition-colors`}
                  >
                    visit product site
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 02 — ENTERPRISE TRANSFORMATION SERVICES PILLAR */}
        <section id="transformation" className={`py-20 sm:py-24 border-b ${borderMuted}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <span className={`font-mono text-[11px] lowercase tracking-[0.16em] ${textMuted}`}>
                02 / transformation pillar
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-normal tracking-[-0.02em]">
                Services that wire AI into the organization.
              </h2>
              <p className={`mt-4 text-sm leading-relaxed ${textSecondary}`}>
                Technology alone rarely transforms an enterprise. Alongside our
                product suite, our advisory and engineering practices partner with
                CXOs to modernize data foundations, redesign workflows, and govern AI
                at scale.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-0 border-t lg:border-t-0">
              {SERVICE_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.index}
                  className={`py-6 ${idx !== 0 ? `border-t ${borderMuted}` : ''} ${
                    idx === 0 ? 'lg:pt-0' : ''
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-4">
                      <span className={`font-mono text-xs ${textMuted}`}>
                        {pillar.index}
                      </span>
                      <h3 className="text-base sm:text-lg font-medium tracking-tight">
                        {pillar.title}
                      </h3>
                    </div>
                  </div>
                  <p className={`mt-2 sm:pl-8 text-sm leading-relaxed ${textSecondary}`}>
                    {pillar.summary}
                  </p>
                  <div className="mt-3.5 sm:pl-8 flex flex-wrap gap-2">
                    {pillar.deliverables.map((item) => (
                      <span
                        key={item}
                        className={`px-2.5 py-1 text-[11px] font-mono border ${
                          isDark
                            ? 'border-white/10 text-zinc-400'
                            : 'border-zinc-200 text-zinc-600'
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 03 — UPDATED CLIENTS & SECTOR FOOTPRINT (+2 NEW CLIENT SLOTS) */}
        <section id="deployments" className={`py-20 sm:py-24 border-b ${borderMuted}`}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className={`font-mono text-[11px] lowercase tracking-[0.16em] ${textMuted}`}>
                03 / enterprise deployments &amp; clients
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-normal tracking-[-0.02em]">
                Trusted across high-consequence sectors.
              </h2>
            </div>
            <p className={`text-xs font-mono ${textMuted}`}>
              Click either <span className="text-emerald-400">new</span> partner card
              to type live client names during review.
            </p>
          </div>

          <div className={`mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l ${borderMuted}`}>
            {clients.map((client) => {
              const isEditing = editingClientId === client.id;
              return (
                <div
                  key={client.id}
                  onClick={() => {
                    if (client.isNew && !isEditing) {
                      setEditingClientId(client.id);
                    }
                  }}
                  className={`border-r border-b ${borderMuted} p-5 flex flex-col justify-between min-h-[132px] transition-colors ${
                    client.isNew ? `${surfaceHover} cursor-pointer` : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] lowercase tracking-wider">
                    <span className={textMuted}>{client.region}</span>
                    {client.isNew && (
                      <span
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 border ${
                          isDark
                            ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
                            : 'border-emerald-600/30 text-emerald-700 bg-emerald-50'
                        }`}
                      >
                        <Pencil className="h-2.5 w-2.5" />
                        new client
                      </span>
                    )}
                  </div>

                  <div className="mt-4">
                    {isEditing ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          autoFocus
                          value={client.name}
                          onChange={(e) =>
                            handleClientNameChange(client.id, e.target.value)
                          }
                          onBlur={() => setEditingClientId(null)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') setEditingClientId(null);
                          }}
                          className={`w-full border-b bg-transparent text-sm font-medium focus:outline-none ${
                            isDark
                              ? 'border-emerald-400 text-white'
                              : 'border-emerald-700 text-zinc-950'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingClientId(null);
                          }}
                          className="p-1 text-emerald-400"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <p className="text-sm font-medium tracking-tight">
                        {client.name}
                      </p>
                    )}
                    <p className={`mt-1 text-xs ${textMuted}`}>{client.sector}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 04 — EXECUTIVE BRIEFING / CONTACT */}
        <section id="briefing" className="py-20 sm:py-24">
          <div className={`grid grid-cols-1 lg:grid-cols-12 border ${borderMuted}`}>
            <div className={`lg:col-span-6 p-8 sm:p-10 border-b lg:border-b-0 lg:border-r ${borderMuted}`}>
              <span className={`font-mono text-[11px] lowercase tracking-[0.16em] ${textMuted}`}>
                04 / initiate briefing
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-normal tracking-[-0.02em]">
                Deploy a product or architect your AI roadmap.
              </h2>
              <p className={`mt-4 text-sm leading-relaxed ${textSecondary}`}>
                Speak directly with Shaw &amp; Goswami product engineers and
                transformation principals regarding standalone platform trials or
                enterprise engagements.
              </p>

              <div className="mt-8 space-y-2 font-mono text-xs">
                <p className={textSecondary}>
                  direct:{' '}
                  <a
                    href="mailto:info@shawandgoswami.in"
                    className={`underline underline-offset-4 ${textPrimary}`}
                  >
                    info@shawandgoswami.in
                  </a>
                </p>
                <p className={textMuted}>
                  domains: sng-ai · shawandgoswami.com · shawandgoswami.in
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setBriefSent(true);
              }}
              className="lg:col-span-6 p-8 sm:p-10 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block font-mono text-[11px] lowercase ${textMuted}`}>
                    name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Alex Morgan"
                    className={`mt-1.5 w-full border px-3 py-2 text-sm bg-transparent focus:outline-none ${
                      isDark
                        ? 'border-white/15 focus:border-white/40'
                        : 'border-zinc-300 focus:border-zinc-700'
                    }`}
                  />
                </div>
                <div>
                  <label className={`block font-mono text-[11px] lowercase ${textMuted}`}>
                    work email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@enterprise.com"
                    className={`mt-1.5 w-full border px-3 py-2 text-sm bg-transparent focus:outline-none ${
                      isDark
                        ? 'border-white/15 focus:border-white/40'
                        : 'border-zinc-300 focus:border-zinc-700'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className={`block font-mono text-[11px] lowercase ${textMuted}`}>
                  inquiry track
                </label>
                <select
                  className={`mt-1.5 w-full border px-3 py-2 text-sm focus:outline-none ${
                    isDark
                      ? 'border-white/15 bg-[#09090b] text-zinc-200 focus:border-white/40'
                      : 'border-zinc-300 bg-white text-zinc-900 focus:border-zinc-700'
                  }`}
                >
                  <option>Product Evaluation — Cyber Defense / Legal / Infra / Nexus</option>
                  <option>Enterprise AI Transformation &amp; Advisory</option>
                  <option>Strategic Partnership</option>
                </select>
              </div>

              <div>
                <label className={`block font-mono text-[11px] lowercase ${textMuted}`}>
                  brief context
                </label>
                <textarea
                  rows={3}
                  placeholder="Outline operational scope or target deployment..."
                  className={`mt-1.5 w-full border px-3 py-2 text-sm bg-transparent focus:outline-none ${
                    isDark
                      ? 'border-white/15 focus:border-white/40'
                      : 'border-zinc-300 focus:border-zinc-700'
                  }`}
                />
              </div>

              <div className="pt-1 flex items-center justify-between gap-4">
                {briefSent ? (
                  <span className="font-mono text-xs text-emerald-400">
                    request logged · team will respond shortly.
                  </span>
                ) : (
                  <span className={`font-mono text-[11px] ${textMuted}`}>
                    nda-ready · sovereign &amp; enterprise deployments
                  </span>
                )}
                <button
                  type="submit"
                  className={`px-5 py-2.5 font-mono text-xs lowercase tracking-wider cursor-pointer transition-colors ${
                    isDark
                      ? 'bg-zinc-100 text-zinc-950 hover:bg-white'
                      : 'bg-zinc-950 text-white hover:bg-zinc-800'
                  }`}
                >
                  request briefing
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* MINIMALIST UNIFIED MULTI-DOMAIN FOOTER */}
      <footer className={`border-t ${borderMuted} py-8`}>
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] lowercase">
          <div className="flex items-center gap-3">
            <span className={textPrimary}>sng.ai</span>
            <span className={textMuted}>·</span>
            <span className={textMuted}>shaw &amp; goswami consulting</span>
          </div>
          <div className={`flex flex-wrap items-center gap-4 ${textMuted}`}>
            <span>sng-ai</span>
            <span>shawandgoswami.com</span>
            <span>shawandgoswami.in</span>
          </div>
        </div>
      </footer>

      <ProductRedirectModal
        product={selectedProduct}
        isDark={isDark}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
