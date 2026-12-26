import RedactedText from '../RedactedText';

export default function FieldPanel({ allDeclassified }) {
  return (
    <section
      role="tabpanel"
      id="panel-field"
      tabIndex={0}
      className="dossier-panel animate-folder-reveal bg-paper text-on-paper border border-light-outline-variant rounded-sm p-gutter-lg md:p-section shadow-xl"
    >
      <header className="flex flex-wrap items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md mb-gutter-xl">
        <div>
          <span className="font-label text-label-sm text-olive uppercase tracking-widest">
            FILE 04 // DEPLOYMENT HISTORY
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-paper mt-gutter-xs">
            Field Reports
          </h2>
        </div>
        <span className="font-label text-label-md text-on-paper-muted uppercase tracking-widest tabular-nums">
          LOGS: 2025 — 2026
        </span>
      </header>

      <div className="flex flex-col gap-gutter-lg">
        <article className="bg-paper-elevated border border-light-outline-variant p-gutter-lg rounded-sm grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
          <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-light-outline-variant pb-gutter-sm md:pb-0 md:pr-gutter-md">
            <span className="font-label text-label-sm text-stamp uppercase tabular-nums">
              JUNE 2026 — OCTOBER 2026
            </span>
            <h3 className="font-headline text-headline-md text-on-paper mt-gutter-xs">
              Fullstack Gen AI Intern
            </h3>
            <p className="font-title text-title-md text-olive mt-gutter-xs">
              SmartSkale
            </p>
          </div>
          <div className="md:col-span-8 flex flex-col gap-gutter-sm">
            <ul className="flex flex-col gap-1.5 font-body text-body-md text-on-paper list-disc list-inside text-pretty">
              <li>
                Contributed to an AI-assisted interview pipeline by managing databases, OAuth integration, and dynamic question generation; assisted in a complete UI revamp.
              </li>
              <li>
                Engineered asynchronous URL fetching and backend APIs leveraging the Groq API for sub-second, dynamic question generation.
              </li>
              <li>
                Communicated complex technical backend concepts clearly to recruitment team managers and project stakeholders.
              </li>
            </ul>
          </div>
        </article>

        <article className="bg-paper-elevated border border-light-outline-variant p-gutter-lg rounded-sm grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
          <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-light-outline-variant pb-gutter-sm md:pb-0 md:pr-gutter-md">
            <span className="font-label text-label-sm text-stamp uppercase tabular-nums">
              NOV 2025 — FEB 2026
            </span>
            <h3 className="font-headline text-headline-md text-on-paper mt-gutter-xs">
              System Engineering &amp; Data Analytics Intern
            </h3>
            <p className="font-title text-title-md text-olive mt-gutter-xs">
              ISRO x CRP Project
            </p>
          </div>
          <div className="md:col-span-8 flex flex-col gap-gutter-sm">
            <ul className="flex flex-col gap-1.5 font-body text-body-md text-on-paper list-disc list-inside text-pretty">
              <li>
                Processed geospatial datasets and real-time AWS IoT Core streams to extract spatial structures and build risk-prediction models.
              </li>
              <li>
                Implemented automated data validation, exception handling, and anomaly detection routines in Python to handle noisy time-series signals.
              </li>
            </ul>
            <p className="font-body text-body-sm text-on-paper-muted pt-gutter-xs border-t border-light-outline-variant">
              Field Annotation: Proven calm when handling{' '}
              <RedactedText
                secret="noisy real-time telemetry streams from IoT sensors"
                allDeclassified={allDeclassified}
              />
              .
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
