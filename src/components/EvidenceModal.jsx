import { useEffect } from 'react';
import { EXHIBIT_DATA } from '../data/dossierData';

export default function EvidenceModal({ exhibitKey, onClose }) {
  const data = exhibitKey ? EXHIBIT_DATA[exhibitKey] : null;

  useEffect(() => {
    if (!data) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [data, onClose]);

  if (!data) return null;

  const paragraphs = Array.isArray(data.body) ? data.body : [data.body];
  const findings = Array.isArray(data.findings) ? data.findings : [data.findings];

  return (
    <div
      id="evidence-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-dark-surface/85 backdrop-blur-sm flex items-center justify-center p-gutter-md"
    >
      <div className="bg-paper text-on-paper border border-light-outline-variant rounded-sm max-w-2xl w-full max-h-[85vh] overflow-y-auto p-gutter-lg shadow-2xl animate-folder-reveal">
        <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-sm mb-gutter-md">
          <div>
            <span
              id="modal-eyebrow"
              className="font-label text-label-sm text-stamp uppercase block"
            >
              {data.eyebrow}
            </span>
            <h3
              id="modal-title"
              className="font-headline text-headline-md text-on-paper mt-gutter-xs"
            >
              {data.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close exhibit modal"
            className="inline-flex items-center justify-center w-9 h-9 shrink-0 bg-paper-muted text-on-paper border border-light-outline-variant rounded-sm hover:bg-light-outline-variant transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Stack Pills */}
        {data.stack && data.stack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-gutter-md">
            {data.stack.map((tech) => (
              <span
                key={tech}
                className="px-gutter-sm py-0.5 bg-paper-muted border border-light-outline-variant font-label text-[11px] text-on-paper rounded-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Full Description */}
        <div
          id="modal-body"
          className="flex flex-col gap-gutter-sm font-body text-body-md text-on-paper text-pretty mb-gutter-md"
        >
          {paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Analyst Findings */}
        <div className="bg-paper-muted border border-light-outline-variant p-gutter-md rounded-sm mb-gutter-lg">
          <span className="font-label text-label-sm text-olive uppercase block mb-gutter-xs">
            ANALYST FINDINGS &amp; IMPACT
          </span>
          <ul
            id="modal-findings"
            className="flex flex-col gap-1.5 font-body text-body-sm text-on-paper list-disc list-inside"
          >
            {findings.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Links & Close */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex flex-wrap gap-gutter-sm">
            {data.github && (
              <a
                href={data.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-sm bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant rounded-sm font-label text-label-sm uppercase hover:bg-dark-surface transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  code
                </span>
                GitHub
              </a>
            )}
            {data.demo && (
              <a
                href={data.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-sm bg-stamp text-on-stamp rounded-sm font-label text-label-sm uppercase hover:bg-olive transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  open_in_new
                </span>
                Live Demo
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-gutter-sm bg-olive text-on-olive rounded-sm font-label text-label-sm uppercase hover:bg-light-primary cursor-pointer"
          >
            Close Exhibit
          </button>
        </div>
      </div>
    </div>
  );
}
