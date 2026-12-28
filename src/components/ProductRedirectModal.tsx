import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { isValidProductUrl, type ProductItem } from '../data/siteData';

interface ProductRedirectModalProps {
  product: ProductItem | null;
  isDark: boolean;
  onClose: () => void;
}

function DestinationDialog({ product, isDark, onClose }: ProductRedirectModalProps & { product: ProductItem }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [customUrl, setCustomUrl] = useState(product.externalUrl);
  const [copyState, setCopyState] = useState<'idle' | 'pending' | 'copied' | 'failed'>('idle');
  const currentCopy = useRef(0);
  const activeUrl = customUrl.trim();
  const valid = isValidProductUrl(activeUrl, product.externalDomain);

  useLayoutEffect(() => {
    const node = dialog.current!;
    const previous = document.activeElement;
    node.showModal();
    node.querySelector<HTMLButtonElement>('button')?.focus();
    return () => {
      currentCopy.current += 1;
      node.close();
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
    };
  }, []);

  const changeUrl = (value: string) => {
    currentCopy.current += 1;
    setCustomUrl(value);
    setCopyState('idle');
  };

  const copyDestination = async () => {
    if (!valid) return;
    const request = ++currentCopy.current;
    setCopyState('pending');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(activeUrl);
      if (request === currentCopy.current) setCopyState('copied');
    } catch {
      if (request === currentCopy.current) setCopyState('failed');
    }
  };

  return (
    <dialog ref={dialog} className="product-dialog" data-theme={isDark ? 'obsidian' : 'paper'}
      aria-labelledby="product-title" aria-describedby="product-description"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={event => {
        if (event.key !== 'Tab') return;
        const controls = event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), input, a[href]');
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }}>
      <div className="dialog-content">
        <div className="dialog-heading">
          <div>
            <div className="eyebrow">{product.category}</div>
            <h2 id="product-title">{product.codename}</h2>
          </div>
          <button type="button" className="icon-button" aria-label="Close modal" onClick={onClose}><X size={21} /></button>
        </div>
        <p id="product-description">{product.description}</p>
        <h3>Capabilities</h3>
        <ul>{product.capabilities.map(capability => <li key={capability}>{capability}</li>)}</ul>
        <div className="destination">
          <label htmlFor="product-url">Product URL</label>
          <div className="destination-input">
            <input type="url" inputMode="url" spellCheck={false} autoComplete="off" id="product-url"
              value={customUrl} onChange={event => changeUrl(event.target.value)}
              aria-invalid={!valid} aria-describedby={valid ? 'product-domain' : 'url-error'} />
            <button type="button" className="button secondary" onClick={copyDestination} disabled={!valid || copyState === 'pending'}>
              {copyState === 'copied' ? <Check size={15} /> : <Copy size={15} />} Copy
            </button>
          </div>
          {!valid && <p role="alert" id="url-error" className="error">Enter a valid HTTPS URL on {product.externalDomain}.</p>}
          <div className="destination-meta">
            <span id="product-domain">{product.externalDomain}</span>
            {customUrl !== product.externalUrl && <button type="button" onClick={() => changeUrl(product.externalUrl)}>Reset URL</button>}
          </div>
          <p role="status" className={copyState === 'failed' ? 'error' : 'copy-feedback'}>
            {copyState === 'failed' ? 'Could not copy the URL. Select the address and copy it manually.' : copyState === 'copied' ? 'URL copied.' : copyState === 'pending' ? 'Copying…' : ''}
          </p>
        </div>
        <div className="dialog-actions">
          <button type="button" className="button secondary" onClick={onClose}>Back to sng.ai</button>
          {valid ? (
            <a href={activeUrl} target="_blank" rel="noopener noreferrer" className="button primary">
              Open product site <ArrowUpRight size={16} /><span className="sr-only"> in a new tab</span>
            </a>
          ) : <button type="button" className="button primary" disabled>Open product site <ArrowUpRight size={16} /></button>}
        </div>
      </div>
    </dialog>
  );
}

export default function ProductRedirectModal({ product, isDark, onClose }: ProductRedirectModalProps) {
  if (!product) return null;
  return <DestinationDialog key={`${product.id}:${product.externalUrl}`} product={product} isDark={isDark} onClose={onClose} />;
}
