import RedactedText from '../RedactedText';
import { PORTRAIT_IMAGE_URL } from '../../data/dossierData';

export default function ProfilePanel({ allDeclassified }) {
  return (
    <section
      role="tabpanel"
      id="panel-profile"
      tabIndex={0}
      className="dossier-panel animate-folder-reveal bg-paper text-on-paper border border-light-outline-variant rounded-sm p-gutter-lg md:p-section shadow-xl"
    >
      <header className="flex flex-wrap items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md mb-gutter-xl">
        <div>
          <span className="font-label text-label-sm text-olive uppercase tracking-widest">
            FILE 01 // SUBJECT IDENTIFICATION
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-paper mt-gutter-xs">
            Subject Profile
          </h2>
        </div>
        <span className="stamp-tilt px-gutter-md py-gutter-xs border-2 border-stamp text-stamp font-label text-label-md uppercase tracking-widest rounded-sm">
          VERIFIED IDENTITY
        </span>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        {/* Left: Pinned Mugshot & Quick Vitals */}
        <div className="lg:col-span-4 flex flex-col gap-gutter-lg">
          <div className="bg-paper-elevated border border-light-outline-variant p-gutter-md rounded-sm shadow-sm">
            <div className="aspect-[3/4] overflow-hidden rounded-sm border border-light-outline-variant mb-gutter-sm">
              <img
                src={PORTRAIT_IMAGE_URL}
                alt="Subject Sakshi portrait"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <p className="font-label text-label-sm text-on-paper-muted uppercase text-center">
              FIG 1.1 — SUBJECT AT 02:14 HRS
            </p>
          </div>

          <div className="bg-paper-muted border border-light-outline-variant p-gutter-md rounded-sm">
            <h3 className="font-label text-label-md text-on-paper uppercase tracking-wider mb-gutter-sm">
              IDENTIFICATION VITALS
            </h3>
            <dl className="flex flex-col gap-gutter-sm font-body text-body-sm">
              <div className="flex justify-between border-b border-light-outline-variant pb-gutter-xs">
                <dt className="text-on-paper-muted">Alias / Name</dt>
                <dd className="font-semibold text-on-paper">Sakshi</dd>
              </div>
              <div className="flex justify-between border-b border-light-outline-variant pb-gutter-xs">
                <dt className="text-on-paper-muted">Primary Focus</dt>
                <dd className="font-semibold text-on-paper">AI/ML &amp; GenAI</dd>
              </div>
              <div className="flex justify-between border-b border-light-outline-variant pb-gutter-xs">
                <dt className="text-on-paper-muted">Base of Ops</dt>
                <dd className="font-semibold text-on-paper">Bengaluru, India</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-on-paper-muted">Graduation</dt>
                <dd className="font-semibold text-olive">May 2027</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right: Narrative & Behavioral Observations */}
        <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
          <div className="paper-ruled p-gutter-md md:p-gutter-lg border border-light-outline-variant bg-paper-elevated rounded-sm">
            <h3 className="font-headline text-headline-md text-on-paper mb-gutter-md">
              Background Summary
            </h3>
            <div className="flex flex-col gap-gutter-md font-body text-body-lg text-on-paper max-w-prose text-pretty">
              <p>
                AI/ML undergraduate at Cambridge Institute of Technology, Bengaluru, with hands-on experience in fraud detection, LLM evaluation, and backend APIs.
              </p>
              <p>
                Skilled in Python, SQL, FastAPI, scikit-learn, XGBoost, and LightGBM, with a strong focus on rigorous evaluation: baselines, confidence intervals, and systematic error analysis.
              </p>
              <p>
                Field surveillance confirms she{' '}
                <RedactedText
                  secret="catches silent classifier fallbacks with confusion-matrix analysis"
                  allDeclassified={allDeclassified}
                  className="text-label-md"
                />{' '}
                and brings NCC Air Wing discipline to late-night debugging sessions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <article className="bg-paper-elevated border border-light-outline-variant p-gutter-md rounded-sm">
              <span className="font-label text-label-sm text-stamp uppercase">
                BEHAVIORAL NOTE #1
              </span>
              <p className="font-body text-body-md text-on-paper mt-gutter-xs text-pretty">
                "Research paper accepted for oral presentation at SmartCom 2026, Goa—and National Semi-Finalist at Flipkart Grid 8.0."
              </p>
            </article>
            <article className="bg-paper-elevated border border-light-outline-variant p-gutter-md rounded-sm">
              <span className="font-label text-label-sm text-olive uppercase">
                RECRUITER BRIEF
              </span>
              <p className="font-body text-body-md text-on-paper mt-gutter-xs text-pretty">
                Strong ownership across the ML lifecycle: data validation, cost-sensitive modeling, RAG guardrails, and production FastAPI serving.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
