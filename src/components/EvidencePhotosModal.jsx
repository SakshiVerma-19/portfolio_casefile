import { useEffect } from 'react';
import { EVIDENCE_PHOTOS } from '../data/dossierData';

export default function EvidencePhotosModal({ isOpen, onClose }) {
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
      aria-label="Evidence Photos"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-dark-surface/85 backdrop-blur-sm flex items-center justify-center p-gutter-md"
    >
      <div className="bg-paper text-on-paper border border-light-outline-variant rounded-sm max-w-4xl w-full max-h-[88vh] overflow-y-auto p-gutter-lg shadow-2xl animate-folder-reveal">
        <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-sm mb-gutter-lg">
          <div>
            <span className="font-label text-label-sm text-stamp uppercase block">
              EVIDENCE BAG // FIELD PHOTOGRAPHS
            </span>
            <h3 className="font-headline text-headline-md text-on-paper mt-gutter-xs">
              Photographic Evidence
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close evidence photos"
            className="inline-flex items-center justify-center w-9 h-9 shrink-0 bg-paper-muted text-on-paper border border-light-outline-variant rounded-sm hover:bg-light-outline-variant transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg">
          {EVIDENCE_PHOTOS.map((photo, idx) => (
            <figure
              key={photo.id}
              className={`polaroid-frame p-2.5 pb-4 border border-light-outline-variant transition-transform duration-200 hover:rotate-0 hover:scale-[1.02] ${
                idx === 0 ? '-rotate-2' : idx === 1 ? 'rotate-1' : '-rotate-1'
              }`}
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-dark-surface border border-light-outline-variant">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-center">
                <span className="font-label text-[10px] text-stamp uppercase tracking-wider block">
                  {photo.tag}
                </span>
                <span className="font-body text-body-sm text-on-paper block mt-0.5">
                  {photo.caption}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
