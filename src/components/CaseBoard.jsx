export default function CaseBoard({ onOpenPage }) {
  return (
    <section id="stage-board" className="w-full animate-folder-reveal">
      {/* Investigation Corkboard with Red Strings & Scattered Compact Notes */}
      <div className="relative corkboard-surface border-2 border-dark-outline-variant rounded-sm p-gutter-md md:p-0 md:h-[460px] overflow-hidden">
        {/* Red Thread Network (connects center photo to every node + messy cross-links) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 460"
          preserveAspectRatio="none"
          className="hidden md:block absolute inset-0 w-full h-full pointer-events-none"
        >
          <g
            stroke="#B8322E"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.9"
            style={{ filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.6))' }}
          >
            {/* Threads radiating from Center Subject Photo pin (500, 145) */}
            <line x1="500" y1="145" x2="145" y2="55" />
            <line x1="500" y1="145" x2="865" y2="48" />
            <line x1="500" y1="145" x2="115" y2="215" />
            <line x1="500" y1="145" x2="885" y2="205" />
            <line x1="500" y1="145" x2="255" y2="355" />
            <line x1="500" y1="145" x2="755" y2="352" />

            {/* Slightly messy cross-threads between outer nodes */}
            <line x1="145" y1="55" x2="865" y2="48" strokeOpacity="0.45" strokeDasharray="none" />
            <line x1="145" y1="55" x2="115" y2="215" strokeOpacity="0.7" />
            <line x1="865" y1="48" x2="885" y2="205" strokeOpacity="0.7" />
            <line x1="115" y1="215" x2="255" y2="355" strokeOpacity="0.65" />
            <line x1="885" y1="205" x2="755" y2="352" strokeOpacity="0.65" />
            <line x1="255" y1="355" x2="755" y2="352" strokeOpacity="0.45" />
          </g>
        </svg>

        {/* Nodes Container */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm md:block md:w-full md:h-full">
          {/* CENTER: Subject Photo Placeholder Polaroid (CASE #01) */}
          <button
            type="button"
            onClick={() => onOpenPage('profile')}
            className="board-item relative sm:col-span-2 md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-full sm:max-w-[180px] sm:mx-auto md:w-[170px] text-left polaroid-frame text-on-paper p-2 pb-2.5 -rotate-2 cursor-pointer flex flex-col gap-1.5 z-20"
          >
            <span
              className="push-pin absolute -top-2 left-1/2 -translate-x-1/2 z-30 scale-90"
              aria-hidden="true"
            />
            <span
              aria-hidden="true"
              className="masking-tape absolute -top-1.5 -left-2 w-8 h-2.5 -rotate-12 z-20"
            />
            <div className="flex items-center justify-between pt-0.5">
              <span className="font-label text-[9px] text-stamp uppercase tracking-wider">
                CASE #01
              </span>
              <span className="font-label text-[9px] text-on-paper-muted uppercase">
                SUBJECT
              </span>
            </div>
            {/* Clean Portrait Placeholder */}
            <div className="aspect-[4/4] w-full bg-paper-muted border border-dashed border-light-outline flex flex-col items-center justify-center gap-1 text-on-paper-muted">
              <span
                className="material-symbols-outlined text-[36px] opacity-60"
                aria-hidden="true"
              >
                person
              </span>
              <span className="font-label text-[9px] uppercase tracking-wider opacity-75">
                Your Photo
              </span>
            </div>
            <div className="text-center">
              <h3 className="font-headline text-[14px] text-on-paper leading-tight">
                Sakshi
              </h3>
              <p className="font-body text-[10px] text-on-paper-muted leading-tight mt-0.5">
                Profile &amp; vitals
              </p>
            </div>
            <span className="font-label text-[9px] text-olive uppercase text-center border-t border-light-outline-variant pt-1">
              Know more →
            </span>
          </button>

          {/* Top-Left: CASE #02 Skill Assessment (Sticky Note) */}
          <button
            type="button"
            onClick={() => onOpenPage('skills')}
            className="board-item relative md:absolute md:left-[5%] md:top-[9%] w-full md:w-[162px] text-left sticky-note text-on-paper p-2.5 -rotate-[5deg] cursor-pointer flex flex-col justify-between gap-1.5"
          >
            <span
              className="push-pin absolute -top-2 left-1/2 -translate-x-1/2 z-20 scale-75"
              aria-hidden="true"
            />
            <div>
              <span className="font-label text-[9px] text-stamp uppercase block">
                CASE #02
              </span>
              <h3 className="font-headline text-[14px] text-on-paper leading-tight mt-0.5">
                Skill Assessment
              </h3>
              <p className="font-body text-[10px] text-on-paper leading-snug mt-0.5">
                Python, FastAPI, RAG, XGBoost &amp; LightGBM.
              </p>
            </div>
            <span className="font-label text-[9px] text-olive uppercase pt-1 border-t border-light-outline/60">
              Know more →
            </span>
          </button>

          {/* Top-Right: CASE #03 Project Evidence (Taped Card) */}
          <button
            type="button"
            onClick={() => onOpenPage('evidence')}
            className="board-item relative md:absolute md:right-[5%] md:top-[7%] w-full md:w-[164px] text-left polaroid-frame text-on-paper p-2.5 rotate-[4deg] cursor-pointer flex flex-col justify-between gap-1.5"
          >
            <span
              className="push-pin absolute -top-2 left-1/2 -translate-x-1/2 z-20 scale-75"
              aria-hidden="true"
            />
            <span
              aria-hidden="true"
              className="masking-tape absolute -top-1.5 right-2 w-8 h-2.5 rotate-12"
            />
            <div>
              <span className="font-label text-[9px] text-stamp uppercase block">
                CASE #03
              </span>
              <h3 className="font-headline text-[14px] text-on-paper leading-tight mt-0.5">
                Project Evidence
              </h3>
              <p className="font-body text-[10px] text-on-paper-muted leading-snug mt-0.5">
                KAVACH, LossFunction, SafeTweet &amp; more.
              </p>
            </div>
            <span className="font-label text-[9px] text-olive uppercase pt-1 border-t border-light-outline-variant">
              Know more →
            </span>
          </button>

          {/* Mid-Left: CASE #04 Field Reports (Ruled Index Card) */}
          <button
            type="button"
            onClick={() => onOpenPage('field')}
            className="board-item relative md:absolute md:left-[2%] md:top-[44%] w-full md:w-[160px] text-left ruled-index-card text-on-paper border border-light-outline-variant p-2.5 shadow-xl rotate-[3deg] cursor-pointer flex flex-col justify-between gap-1.5"
          >
            <span
              className="push-pin-brass absolute -top-2 left-1/2 -translate-x-1/2 z-20 scale-75"
              aria-hidden="true"
            />
            <div>
              <span className="font-label text-[9px] text-stamp uppercase block">
                CASE #04
              </span>
              <h3 className="font-headline text-[14px] text-on-paper leading-tight mt-0.5">
                Field Reports
              </h3>
              <p className="font-body text-[10px] text-on-paper-muted leading-snug mt-0.5">
                SmartSkale &amp; ISRO x CRP Project logs.
              </p>
            </div>
            <span className="font-label text-[9px] text-olive uppercase pt-1 border-t border-light-outline-variant">
              Know more →
            </span>
          </button>

          {/* Mid-Right: CASE #05 Academic Records (Manila Envelope) */}
          <button
            type="button"
            onClick={() => onOpenPage('academic')}
            className="board-item relative md:absolute md:right-[2%] md:top-[42%] w-full md:w-[162px] text-left manila-envelope text-on-paper border border-light-outline p-2.5 -rotate-[3deg] cursor-pointer flex flex-col justify-between gap-1.5"
          >
            <span
              className="push-pin absolute -top-2 left-1/2 -translate-x-1/2 z-20 scale-75"
              aria-hidden="true"
            />
            <div>
              <div className="flex items-center justify-between">
                <span className="font-label text-[9px] text-stamp uppercase">
                  CASE #05
                </span>
                <span className="px-1 border border-stamp text-stamp font-label text-[8px] uppercase rounded-sm">
                  SEALED
                </span>
              </div>
              <h3 className="font-headline text-[14px] text-on-paper leading-tight mt-0.5">
                Academic Records
              </h3>
              <p className="font-body text-[10px] text-on-paper leading-snug mt-0.5">
                BE AI/ML (CIT Bengaluru) • 8.82 CGPA.
              </p>
            </div>
            <span className="font-label text-[9px] text-olive uppercase pt-1 border-t border-light-outline/60">
              Know more →
            </span>
          </button>

          {/* Bottom-Left: CASE #06 Future Leads (Taped Memo) */}
          <button
            type="button"
            onClick={() => onOpenPage('leads')}
            className="board-item relative md:absolute md:left-[16%] md:bottom-[5%] w-full md:w-[160px] text-left bg-paper paper-ruled text-on-paper border border-light-outline-variant p-2.5 shadow-xl -rotate-[4deg] cursor-pointer flex flex-col justify-between gap-1.5"
          >
            <span
              className="push-pin-brass absolute -top-2 left-1/2 -translate-x-1/2 z-20 scale-75"
              aria-hidden="true"
            />
            <span
              aria-hidden="true"
              className="masking-tape absolute -top-1.5 left-2 w-8 h-2.5 -rotate-6"
            />
            <div>
              <span className="font-label text-[9px] text-stamp uppercase block">
                CASE #06
              </span>
              <h3 className="font-headline text-[14px] text-on-paper leading-tight mt-0.5">
                Future Leads
              </h3>
              <p className="font-body text-[10px] text-on-paper-muted leading-snug mt-0.5">
                Interpretability, vLLM &amp; roles.
              </p>
            </div>
            <span className="font-label text-[9px] text-olive uppercase pt-1 border-t border-light-outline-variant">
              Know more →
            </span>
          </button>

          {/* Bottom-Right: CASE #07 Unclassified Info (Evidence Tag) */}
          <button
            type="button"
            onClick={() => onOpenPage('unclassified')}
            className="board-item relative md:absolute md:right-[15%] md:bottom-[5%] w-full md:w-[162px] text-left bg-paper-elevated text-on-paper border-2 border-stamp p-2.5 shadow-xl rotate-[5deg] cursor-pointer flex flex-col justify-between gap-1.5"
          >
            <span
              className="push-pin absolute -top-2 left-1/2 -translate-x-1/2 z-20 scale-75"
              aria-hidden="true"
            />
            <div>
              <div className="flex items-center justify-between">
                <span className="font-label text-[9px] text-stamp uppercase">
                  CASE #07
                </span>
                <span className="stamp-tilt px-1 border border-stamp text-stamp font-label text-[8px] uppercase rounded-sm">
                  TAG
                </span>
              </div>
              <h3 className="font-headline text-[14px] text-on-paper leading-tight mt-0.5">
                Unclassified Info
              </h3>
              <p className="font-body text-[10px] text-on-paper-muted leading-snug mt-0.5">
                Fun facts, contact &amp; memo.
              </p>
            </div>
            <span className="font-label text-[9px] text-stamp uppercase pt-1 border-t border-light-outline-variant">
              Know more →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
