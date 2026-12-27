import { useEffect } from 'react';
import laptopFrontImg from '../../assets/laptop_front.png';

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    handle: 'github.com/SakshiVerma-19',
    href: 'https://github.com/SakshiVerma-19',
    icon: 'code',
    external: true,
  },
  {
    label: 'LinkedIn',
    handle: 'linkedin.com/in/sakshivermasv',
    href: 'https://linkedin.com/in/sakshivermasv',
    icon: 'work',
    external: true,
  },
  {
    label: 'Email',
    handle: 'sakshi.ve@outlook.com',
    href: 'mailto:sakshi.ve@outlook.com',
    icon: 'mail',
    external: false,
  },
  {
    label: 'Portfolio',
    handle: 'sakshi-aiml-portfolio.vercel.app',
    href: 'https://sakshi-aiml-portfolio.vercel.app',
    icon: 'language',
    external: true,
  },
];

export default function LaptopModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sakshi's Digital Footprint"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-dark-surface/85 backdrop-blur-sm flex items-center justify-center p-gutter-md"
    >
      <div className="relative w-full max-w-2xl animate-folder-reveal">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close laptop view"
          className="absolute top-4 right-4 z-30 inline-flex items-center justify-center w-9 h-9 bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant rounded-full hover:bg-stamp hover:text-on-stamp hover:border-stamp transition-colors cursor-pointer shadow-lg"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            close
          </span>
        </button>

        <img
          src={laptopFrontImg}
          alt="MacBook Pro front view"
          className="w-full h-auto drop-shadow-[0_32px_48px_rgba(0,0,0,0.85)] select-none pointer-events-none"
        />

        {/* Interactive Screen Overlay */}
        <div className="absolute top-[20.5%] left-[15.5%] right-[15.5%] bottom-[39.5%] bg-dark-surface-container text-dark-on-surface rounded-sm p-3 sm:p-4 flex flex-col justify-between overflow-y-auto border border-dark-outline-variant/40">
          <div className="flex items-center justify-between gap-2 border-b border-dark-outline-variant pb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-stamp inline-block" />
              <span className="w-2 h-2 rounded-full bg-yellow-500/80 inline-block" />
              <span className="w-2 h-2 rounded-full bg-dark-primary inline-block" />
              <span className="font-label text-[10px] sm:text-label-sm text-dark-on-surface-variant uppercase tracking-widest ml-2">
                DIGITAL FOOTPRINT // SAKSHI
              </span>
            </div>
            <span className="font-label text-[10px] text-dark-primary uppercase hidden sm:inline">
              ONLINE
            </span>
          </div>

          <div className="my-auto py-1.5 flex flex-col gap-1.5">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="flex items-center justify-between gap-2 px-2.5 py-1.5 bg-dark-surface-container-high border border-dark-outline-variant rounded-sm hover:border-dark-primary hover:bg-dark-surface transition-colors group"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="material-symbols-outlined text-[16px] text-dark-primary shrink-0"
                    aria-hidden="true"
                  >
                    {link.icon}
                  </span>
                  <div className="min-w-0">
                    <span className="font-title text-[12px] sm:text-body-sm text-dark-on-surface block leading-tight">
                      {link.label}
                    </span>
                    <span className="font-label text-[9px] sm:text-[10px] text-dark-on-surface-variant truncate block">
                      {link.handle}
                    </span>
                  </div>
                </div>
                <span
                  className="material-symbols-outlined text-[14px] text-dark-on-surface-variant group-hover:text-dark-primary transition-colors shrink-0"
                  aria-hidden="true"
                >
                  open_in_new
                </span>
              </a>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-dark-outline-variant text-[9px] sm:text-[10px] font-label text-dark-on-surface-variant uppercase">
            <span>CASE ID: SK-2026-042</span>
            <span>ESC TO CLOSE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
