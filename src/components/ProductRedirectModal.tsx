import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Globe, X } from 'lucide-react';
import type { ProductItem } from '../data/siteData';

interface ProductRedirectModalProps {
  product: ProductItem | null;
  isDark: boolean;
  onClose: () => void;
}

export default function ProductRedirectModal({
  product,
  isDark,
  onClose,
}: ProductRedirectModalProps) {
  const [customUrl, setCustomUrl] = useState('');
  const [copied, setCopied] = useState(false);

  if (!product) return null;

  const activeUrl = customUrl.trim() || product.externalUrl;

  const handleCopy = () => {
    navigator.clipboard?.writeText(activeUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-lg border p-6 sm:p-8 transition-colors ${
          isDark
            ? 'bg-[#0b0b0e] border-white/15 text-zinc-100'
            : 'bg-white border-zinc-200 text-zinc-900 shadow-xl'
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span
              className={`font-mono text-[11px] lowercase tracking-[0.15em] ${
                isDark ? 'text-emerald-400' : 'text-emerald-700'
              }`}
            >
              {product.index} · standalone product redirect
            </span>
            <h3 className="mt-1.5 text-xl font-medium tracking-tight">
              {product.codename}
            </h3>
            <p
              className={`mt-0.5 text-xs ${
                isDark ? 'text-zinc-400' : 'text-zinc-500'
              }`}
            >
              {product.category}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`p-1.5 border transition-colors cursor-pointer ${
              isDark
                ? 'border-white/10 text-zinc-400 hover:text-white hover:border-white/25'
                : 'border-zinc-200 text-zinc-500 hover:text-zinc-900 hover:border-zinc-400'
            }`}
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p
          className={`mt-5 text-sm leading-relaxed ${
            isDark ? 'text-zinc-300' : 'text-zinc-600'
          }`}
        >
          {product.description}
        </p>

        <div className="mt-5 space-y-2">
          {product.capabilities.map((cap) => (
            <div
              key={cap}
              className={`flex items-center gap-2.5 text-xs font-mono ${
                isDark ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              <span className="h-1 w-1 rounded-full bg-emerald-500 shrink-0" />
              <span>{cap}</span>
            </div>
          ))}
        </div>

        {/* Standalone Product Domain Routing Box */}
        <div
          className={`mt-6 border p-4 ${
            isDark
              ? 'border-white/10 bg-white/[0.02]'
              : 'border-zinc-200 bg-zinc-50'
          }`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono lowercase tracking-wider">
            <span className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>
              destination product domain
            </span>
            <span className={isDark ? 'text-emerald-400' : 'text-emerald-700'}>
              hub → spoke redirect
            </span>
          </div>

          <div className="mt-2.5 flex items-center gap-2">
            <Globe
              className={`h-3.5 w-3.5 shrink-0 ${
                isDark ? 'text-zinc-500' : 'text-zinc-400'
              }`}
            />
            <input
              type="text"
              value={customUrl || product.externalUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              className={`w-full bg-transparent font-mono text-xs focus:outline-none ${
                isDark ? 'text-zinc-200' : 'text-zinc-800'
              }`}
              aria-label="Target standalone product URL"
            />
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-mono border cursor-pointer ${
                isDark
                  ? 'border-white/10 text-zinc-400 hover:text-white'
                  : 'border-zinc-300 text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              {copied ? 'copied' : 'copy'}
            </button>
          </div>
          <p
            className={`mt-2 text-[11px] leading-normal ${
              isDark ? 'text-zinc-500' : 'text-zinc-500'
            }`}
          >
            In production on <span className="font-mono">sng-ai</span>,{' '}
            <span className="font-mono">shawandgoswami.com</span>, and{' '}
            <span className="font-mono">.in</span>, clicking this product routes
            visitors directly to its dedicated product website above.
          </p>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className={`px-4 py-2 text-xs font-mono lowercase border cursor-pointer ${
              isDark
                ? 'border-white/15 text-zinc-300 hover:bg-white/5'
                : 'border-zinc-300 text-zinc-700 hover:bg-zinc-100'
            }`}
          >
            back to sng.ai
          </button>
          <a
            href={activeUrl}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono lowercase transition-colors ${
              isDark
                ? 'bg-zinc-100 text-zinc-950 hover:bg-white'
                : 'bg-zinc-900 text-white hover:bg-zinc-800'
            }`}
          >
            open {product.externalDomain}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
