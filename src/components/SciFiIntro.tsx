import { useEffect, useState } from 'react';

interface SciFiIntroProps {
  onComplete: () => void;
}

const BOOT_PHRASES = [
  'shaw & goswami',
  'initializing ai product suite',
  'entering sng.ai',
];

export default function SciFiIntro({ onComplete }: SciFiIntroProps) {
  const [typedBrand, setTypedBrand] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    const target = 'sng.ai';
    let charIdx = 0;
    const typeTimer = window.setInterval(() => {
      charIdx += 1;
      setTypedBrand(target.slice(0, charIdx));
      if (charIdx >= target.length) {
        window.clearInterval(typeTimer);
      }
    }, 85);

    const progressTimer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + 4));
    }, 75);

    const phraseTimer1 = window.setTimeout(() => setPhraseIndex(1), 850);
    const phraseTimer2 = window.setTimeout(() => setPhraseIndex(2), 1750);

    const openTimer = window.setTimeout(() => {
      setIsOpening(true);
    }, 2350);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 3050);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        setIsOpening(true);
        window.setTimeout(onComplete, 450);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearInterval(typeTimer);
      window.clearInterval(progressTimer);
      window.clearTimeout(phraseTimer1);
      window.clearTimeout(phraseTimer2);
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setIsOpening(true);
    window.setTimeout(onComplete, 450);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none pointer-events-auto transition-opacity duration-500 ${
        isOpening ? 'pointer-events-none' : ''
      }`}
      aria-label="sng.ai intro sequence"
    >
      {/* Top & Bottom Obsidian Aperture Shutters for spatial entry */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-[#050507] border-b border-white/[0.06] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpening ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:28px_28px] opacity-40" />
      </div>

      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-[#050507] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpening ? 'translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:28px_28px] opacity-40" />
      </div>

      {/* Subtle Corner Registration Marks */}
      <div
        className={`pointer-events-none absolute inset-6 sm:inset-10 transition-opacity duration-300 ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-white/20" />
        <div className="absolute top-0 right-0 h-2.5 w-2.5 border-t border-r border-white/20" />
        <div className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-white/20" />
        <div className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-white/20" />

        <div className="flex items-center justify-between text-[11px] font-mono lowercase tracking-[0.16em] text-zinc-500">
          <span>sys // 01</span>
          <span>sng-ai · shawandgoswami</span>
        </div>
      </div>

      {/* Center Minimalist Lowercase Readout + Sci-Fi Dots */}
      <div
        className={`relative z-10 flex flex-col items-center px-6 text-center transition-all duration-500 ease-out ${
          isOpening ? 'scale-110 opacity-0 blur-[2px]' : 'scale-100 opacity-100 blur-0'
        }`}
      >
        <div className="flex items-baseline gap-2.5 font-mono lowercase">
          <span className="text-lg sm:text-xl font-normal tracking-[0.18em] text-zinc-100">
            {typedBrand}
          </span>
          <span className="inline-flex items-center gap-1.5 ml-0.5" aria-hidden="true">
            <span className="sci-dot-1 h-1 w-1 rounded-full bg-emerald-400" />
            <span className="sci-dot-2 h-1 w-1 rounded-full bg-emerald-400" />
            <span className="sci-dot-3 h-1 w-1 rounded-full bg-emerald-400" />
          </span>
        </div>

        {/* Hair-thin Precision Progress Line */}
        <div className="mt-5 h-px w-48 sm:w-56 overflow-hidden bg-white/10">
          <div
            className="h-full bg-zinc-200 transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Lowercase Sub-Status */}
        <p className="mt-3.5 h-4 font-mono text-[11px] lowercase tracking-[0.16em] text-zinc-500 transition-all duration-300">
          {BOOT_PHRASES[phraseIndex]} <span className="text-zinc-600">...</span>
        </p>
      </div>

      {/* Skip Control */}
      <button
        type="button"
        onClick={handleSkip}
        className={`absolute bottom-6 right-6 sm:bottom-10 sm:right-10 z-20 font-mono text-[11px] lowercase tracking-[0.14em] text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
      >
        skip [esc]
      </button>
    </div>
  );
}
