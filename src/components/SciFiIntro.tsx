import { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import SGLogo from './SGLogo';

interface SciFiIntroProps {
  onComplete: () => void;
}

export default function SciFiIntro({ onComplete }: SciFiIntroProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const completed = useRef(false);
  const complete = () => {
    if (completed.current) return;
    completed.current = true;
    onComplete();
  };

  useLayoutEffect(() => {
    const node = dialog.current!;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    node.showModal();
    const finish = () => {
      if (!completed.current) {
        completed.current = true;
        onComplete();
      }
    };
    const timer = window.setTimeout(finish, 2700);
    const handleMotion = () => { if (motion.matches) finish(); };
    motion.addEventListener('change', handleMotion);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener('change', handleMotion);
      node.close();
    };
  }, [onComplete]);

  return (
    <dialog ref={dialog} className="intro" aria-label="sng.ai introduction"
      onCancel={event => { event.preventDefault(); complete(); }}
      onKeyDown={event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          complete();
        }
      }}>
      <div className="intro-field" aria-hidden="true" />
      <div className="intro-signature" aria-hidden="true">
        <SGLogo size={42} className="intro-crest" />
        <div className="intro-wordmark">sng.ai<span className="intro-dots"><i /><i /><i /></span></div>
        <div className="intro-track"><span /></div>
        <p>shaw &amp; goswami ai</p>
      </div>
      <button type="button" className="button secondary intro-skip" onClick={complete}>
        Skip intro <kbd>Esc</kbd><ArrowRight size={15} />
      </button>
    </dialog>
  );
}
