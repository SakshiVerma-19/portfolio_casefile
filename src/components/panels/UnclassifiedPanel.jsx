import { useState } from 'react';

export default function UnclassifiedPanel() {
  const [stampClicks, setStampClicks] = useState(0);

  return (
    <section
      role="tabpanel"
      id="panel-unclassified"
      tabIndex={0}
      className="dossier-panel animate-folder-reveal bg-paper text-on-paper border border-light-outline-variant rounded-sm p-gutter-lg md:p-section shadow-xl"
    >
      <header className="flex flex-wrap items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md mb-gutter-xl">
        <div>
          <span className="font-label text-label-sm text-olive uppercase tracking-widest">
            FILE 07 // HUMAN FACTORS &amp; EASTER EGGS
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-paper mt-gutter-xs">
            Unclassified Information
          </h2>
        </div>
        <button
          id="easter-egg-stamp"
          type="button"
          onClick={() => setStampClicks((c) => c + 1)}
          className="note-tilt px-gutter-md py-gutter-xs border-2 border-stamp text-stamp font-label text-label-sm uppercase tracking-widest rounded-sm hover:bg-stamp hover:text-on-stamp transition-colors duration-state-change cursor-pointer"
          title="Click 3 times for internal memo"
        >
          DECLASSIFIED (CLICK 3X)
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        <div className="bg-paper-elevated border border-light-outline-variant p-gutter-lg rounded-sm flex flex-col gap-gutter-md">
          <h3 className="font-headline text-headline-md text-on-paper">
            Off-Duty Observations
          </h3>
          <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-paper">
            <li>• NCC “C” Certificate holder, Air Wing (2023–2026).</li>
            <li>• Research paper accepted for oral presentation at SmartCom 2026, Goa.</li>
            <li>• National Semi-Finalist, Flipkart Grid 8.0 &amp; academic excellence medalist.</li>
          </ul>
        </div>

        <div className="bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant p-gutter-lg rounded-sm flex flex-col justify-between gap-gutter-md">
          <div>
            <span className="font-label text-label-sm text-dark-primary uppercase">
              DIRECT CONTACT LINE
            </span>
            <h3 className="font-headline text-headline-md text-dark-on-surface mt-gutter-xs">
              Summon the Subject
            </h3>
            <p className="font-body text-body-sm text-dark-on-surface-variant mt-gutter-sm">
              sakshi.ve@outlook.com • +91 9187554665
            </p>
          </div>
          <div className="flex flex-wrap gap-gutter-sm">
            <a
              href="mailto:sakshi.ve@outlook.com"
              className="px-gutter-md py-gutter-sm bg-olive text-on-olive rounded-sm font-label text-label-sm uppercase hover:bg-light-primary transition-colors duration-state-change"
            >
              Email
            </a>
            <a
              href="https://github.com/SakshiVerma-19"
              target="_blank"
              rel="noopener noreferrer"
              className="px-gutter-md py-gutter-sm bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant rounded-sm font-label text-label-sm uppercase hover:bg-dark-surface transition-colors duration-state-change"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/sakshivermasv"
              target="_blank"
              rel="noopener noreferrer"
              className="px-gutter-md py-gutter-sm bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant rounded-sm font-label text-label-sm uppercase hover:bg-dark-surface transition-colors duration-state-change"
            >
              LinkedIn
            </a>
            <a
              href="https://sakshi-aiml-portfolio.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="px-gutter-md py-gutter-sm bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant rounded-sm font-label text-label-sm uppercase hover:bg-dark-surface transition-colors duration-state-change"
            >
              Portfolio
            </a>
          </div>
        </div>
      </div>

      {stampClicks >= 3 && (
        <div
          id="secret-memo"
          className="mt-gutter-lg bg-paper-muted border-2 border-stamp p-gutter-md rounded-sm animate-folder-reveal"
        >
          <p className="font-label text-label-sm text-stamp uppercase mb-gutter-xs">
            INTERNAL MEMO // CLEARANCE LEVEL OMEGA
          </p>
          <p className="font-body text-body-md text-on-paper">
            "If you clicked the stamp three times, you have the exact level of curiosity Sakshi looks for in an engineering team. Case status: hireable."
          </p>
        </div>
      )}
    </section>
  );
}
