import { useEffect } from 'react';
import { SPOTIFY_EMBED_URL } from '../data/dossierData';

export default function SpotifyPlayerModal({ isOpen, onClose }) {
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
      aria-label="Audio Evidence — Spotify Player"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-dark-surface/80 backdrop-blur-sm flex items-center justify-center p-gutter-md"
    >
      <div className="relative w-full max-w-md bg-dark-surface-container border border-dark-outline-variant rounded-md p-gutter-md shadow-[0_32px_64px_rgba(0,0,0,0.85)] animate-folder-reveal">
        <div className="flex items-center justify-between gap-gutter-sm border-b border-dark-outline-variant pb-gutter-sm mb-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-[18px] text-[#1DB954]"
              aria-hidden="true"
            >
              headphones
            </span>
            <div>
              <span className="font-label text-[10px] text-dark-primary uppercase tracking-widest block">
                AUDIO LOG // AIRPODS PRO
              </span>
              <span className="font-title text-title-md text-dark-on-surface block leading-tight">
                Lab Soundtrack
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close music player"
            className="inline-flex items-center justify-center w-8 h-8 bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant rounded-full hover:bg-stamp hover:text-on-stamp hover:border-stamp transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <iframe
          title="Spotify Player"
          src={SPOTIFY_EMBED_URL}
          width="100%"
          height="352"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          className="rounded-md border border-dark-outline-variant/40 bg-[#121212]"
        />

        <div className="mt-gutter-sm flex items-center justify-between font-label text-[10px] text-dark-on-surface-variant uppercase">
          <span>CASE ID: SK-2026-042</span>
          <span>ESC OR CLICK OUTSIDE TO CLOSE</span>
        </div>
      </div>
    </div>
  );
}
