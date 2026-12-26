export default function EvidencePanel({ onOpenExhibit }) {
  return (
    <section
      role="tabpanel"
      id="panel-evidence"
      tabIndex={0}
      className="dossier-panel animate-folder-reveal bg-paper text-on-paper border border-light-outline-variant rounded-sm p-gutter-lg md:p-section shadow-xl"
    >
      <header className="flex flex-wrap items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md mb-gutter-xl">
        <div>
          <span className="font-label text-label-sm text-olive uppercase tracking-widest">
            FILE 03 // COLLECTED EXHIBITS
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-paper mt-gutter-xs">
            Project Evidence
          </h2>
        </div>
        <span className="font-label text-label-md text-stamp uppercase tracking-widest tabular-nums">
          04 EXHIBITS CATALOGUED
        </span>
      </header>

      {/* Featured Evidence Banner: Exhibit A (KAVACH) */}
      <div className="mb-gutter-lg bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-4 bg-gradient-to-br from-[#232622] via-[#1B1C1A] to-[#2F1D1D] p-gutter-lg flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-dark-outline-variant min-h-[160px]">
          <div className="flex items-center justify-between">
            <span className="font-label text-[10px] text-dark-secondary uppercase tracking-widest">
              PRIORITY FILE
            </span>
            <span className="material-symbols-outlined text-[20px] text-dark-primary" aria-hidden="true">
              shield
            </span>
          </div>
          <div>
            <span className="font-display text-headline-lg text-dark-on-surface tracking-wide block">
              KAVACH
            </span>
            <span className="font-label text-[10px] text-dark-on-surface-variant uppercase tracking-widest">
              4-TIER RBAC • 6+ MODULES • BILINGUAL
            </span>
          </div>
        </div>

        <div className="lg:col-span-8 p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-gutter-sm">
              <span className="font-label text-label-sm text-dark-primary uppercase tracking-widest">
                EXHIBIT A // AI-POWERED CRIME ANALYTICS
              </span>
              <span className="font-label text-label-sm text-dark-secondary uppercase">
                FEATURED
              </span>
            </div>
            <h3 className="font-headline text-headline-md text-dark-on-surface mb-gutter-sm">
              KAVACH — Knowledge-Augmented Visual &amp; Analytics Crime Hub
            </h3>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              Enterprise-grade crime intelligence command center for law enforcement, uniting bilingual FIR retrieval, entity network graphs, GIS hotspot mapping, financial forensics, and explainable risk scoring.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-dark-outline-variant">
            <span className="font-label text-label-sm text-dark-on-surface-variant uppercase tabular-nums">
              NEXT.JS • FASTAPI • SQLALCHEMY • LEAFLET GIS
            </span>
            <div className="flex items-center gap-gutter-sm">
              <a
                href="https://kavach-shqwijxl.onslate.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-gutter-sm py-gutter-sm bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant rounded-sm font-label text-label-sm uppercase hover:bg-dark-surface transition-colors"
              >
                Live Demo
              </a>
              <button
                type="button"
                onClick={() => onOpenExhibit('kavach')}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-olive text-on-olive rounded-sm font-label text-label-sm uppercase hover:bg-light-primary transition-colors duration-state-change cursor-pointer"
              >
                <span>Inspect Exhibit</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Exhibits Grid (B, C, D) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
        {/* Exhibit B */}
        <article className="bg-paper-elevated border border-light-outline-variant rounded-sm p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-md h-full">
          <div>
            <header className="flex items-start justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm mb-gutter-sm">
              <div>
                <span className="font-label text-[10px] text-on-paper-muted uppercase block">
                  EXHIBIT B // COMPUTER VISION
                </span>
                <h3 className="font-headline text-title-lg text-on-paper mt-0.5 leading-snug">
                  Suspicious Object Detection
                </h3>
              </div>
              <span className="font-label text-[10px] text-olive border border-olive px-1.5 py-0.5 rounded-sm uppercase shrink-0">
                YOLOv8n
              </span>
            </header>
            <p className="font-body text-body-sm text-on-paper text-pretty">
              Real-time surveillance prototype detecting sharp objects (knives, scissors) from live webcam footage with bounding boxes and confidence scores.
            </p>
          </div>
          <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-xs">
            <span className="font-label text-[10px] text-on-paper-muted uppercase">
              OPENCV • PYTORCH
            </span>
            <button
              type="button"
              onClick={() => onOpenExhibit('suspicious')}
              className="inline-flex items-center gap-1 px-gutter-sm py-1.5 bg-olive text-on-olive rounded-sm font-label text-[10px] uppercase hover:bg-light-primary transition-colors cursor-pointer"
            >
              Inspect →
            </button>
          </footer>
        </article>

        {/* Exhibit C */}
        <article className="bg-paper-elevated border border-light-outline-variant rounded-sm p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-md h-full">
          <div>
            <header className="flex items-start justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm mb-gutter-sm">
              <div>
                <span className="font-label text-[10px] text-on-paper-muted uppercase block">
                  EXHIBIT C // FINTECH ML
                </span>
                <h3 className="font-headline text-title-lg text-on-paper mt-0.5 leading-snug">
                  LossFunction Fraud Engine
                </h3>
              </div>
              <span className="font-label text-[10px] text-stamp border border-stamp px-1.5 py-0.5 rounded-sm uppercase shrink-0">
                0.778 PR
              </span>
            </header>
            <p className="font-body text-body-sm text-on-paper text-pretty">
              Two-tier LightGBM + XGBoost fraud engine with SHAP explainability and dynamic merchant cost-sensitive thresholds at 2.84ms Tier-1 latency.
            </p>
          </div>
          <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-xs">
            <span className="font-label text-[10px] text-on-paper-muted uppercase">
              LIGHTGBM • SHAP
            </span>
            <button
              type="button"
              onClick={() => onOpenExhibit('lossfunction')}
              className="inline-flex items-center gap-1 px-gutter-sm py-1.5 bg-olive text-on-olive rounded-sm font-label text-[10px] uppercase hover:bg-light-primary transition-colors cursor-pointer"
            >
              Inspect →
            </button>
          </footer>
        </article>

        {/* Exhibit D */}
        <article className="bg-paper-elevated border border-light-outline-variant rounded-sm p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-md h-full">
          <div>
            <header className="flex items-start justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-sm mb-gutter-sm">
              <div>
                <span className="font-label text-[10px] text-on-paper-muted uppercase block">
                  EXHIBIT D // GENAI &amp; RAG
                </span>
                <h3 className="font-headline text-title-lg text-on-paper mt-0.5 leading-snug">
                  SafeTweet Support Agent
                </h3>
              </div>
              <span className="font-label text-[10px] text-olive border border-olive px-1.5 py-0.5 rounded-sm uppercase shrink-0">
                0.93 REC
              </span>
            </header>
            <p className="font-body text-body-sm text-on-paper text-pretty">
              Autonomous support pipeline combining Pydantic intent classification, ChromaDB retrieval, and safety guardrails evaluated on 150 labeled samples.
            </p>
          </div>
          <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-xs">
            <span className="font-label text-[10px] text-on-paper-muted uppercase">
              CHROMADB • LLMS
            </span>
            <button
              type="button"
              onClick={() => onOpenExhibit('safetweet')}
              className="inline-flex items-center gap-1 px-gutter-sm py-1.5 bg-olive text-on-olive rounded-sm font-label text-[10px] uppercase hover:bg-light-primary transition-colors cursor-pointer"
            >
              Inspect →
            </button>
          </footer>
        </article>
      </div>
    </section>
  );
}
