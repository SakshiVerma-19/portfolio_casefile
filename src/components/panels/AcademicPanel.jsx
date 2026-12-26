export default function AcademicPanel() {
  return (
    <section
      role="tabpanel"
      id="panel-academic"
      tabIndex={0}
      className="dossier-panel animate-folder-reveal bg-paper text-on-paper border border-light-outline-variant rounded-sm p-gutter-lg md:p-section shadow-xl"
    >
      <header className="flex flex-wrap items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md mb-gutter-xl">
        <div>
          <span className="font-label text-label-sm text-olive uppercase tracking-widest">
            FILE 05 // CREDENTIALS &amp; TRANSCRIPT
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-paper mt-gutter-xs">
            Academic Records
          </h2>
        </div>
        <span className="font-label text-label-md text-olive uppercase tracking-widest tabular-nums">
          CGPA: 8.82 // CIT BENGALURU
        </span>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <div className="bg-paper-elevated border border-light-outline-variant p-gutter-lg rounded-sm">
            <span className="font-label text-label-sm text-stamp uppercase">
              PRIMARY DEGREE
            </span>
            <h3 className="font-headline text-headline-md text-on-paper mt-gutter-xs">
              BE in Artificial Intelligence &amp; Machine Learning
            </h3>
            <p className="font-title text-title-md text-olive mt-gutter-xs">
              Cambridge Institute of Technology, Bengaluru
            </p>
            <p className="font-label text-label-md text-on-paper-muted mt-gutter-xs tabular-nums">
              GRADUATION: MAY 2027 // CGPA: 8.82
            </p>
            <p className="font-body text-body-sm text-on-paper mt-gutter-md text-pretty">
              Core Coursework: Data Structures &amp; Algorithms, DBMS, Neural Networks &amp; Deep Learning, Computer Vision.
            </p>
          </div>

          <div className="bg-paper-muted border border-light-outline-variant p-gutter-lg rounded-sm">
            <h3 className="font-label text-label-md text-on-paper uppercase tracking-wider mb-gutter-sm">
              CERTIFICATIONS
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {[
                'System Design – GFG',
                'Prompt Design in Vertex AI – Google Cloud',
                'Gen AI Academy – Hack2Skill',
                'AI Foundation Associate – Oracle Cloud',
                'Data Science for Engineers – NPTEL',
                'DSA with Java – NPTEL',
              ].map((cert) => (
                <span
                  key={cert}
                  className="px-gutter-sm py-1 bg-paper-elevated border border-light-outline-variant font-label text-[11px] text-on-paper rounded-sm"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-paper-muted border border-light-outline-variant p-gutter-lg rounded-sm flex flex-col gap-gutter-md">
          <h3 className="font-label text-label-md text-on-paper uppercase tracking-wider">
            ACCOMPLISHMENTS &amp; HONORS
          </h3>
          <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-on-paper">
            <li className="border-b border-light-outline-variant pb-gutter-xs">
              Research paper accepted for oral presentation at SmartCom 2026, Goa
            </li>
            <li className="border-b border-light-outline-variant pb-gutter-xs">
              National Semi-Finalist, Flipkart Grid 8.0
            </li>
            <li className="border-b border-light-outline-variant pb-gutter-xs">
              AMD Slingshot 2026 Campus Days Prompt-a-thon: participant
            </li>
            <li className="border-b border-light-outline-variant pb-gutter-xs">
              Medal for academic excellence, Cambridge Institute of Technology
            </li>
            <li>NCC “C” Certificate holder, Air Wing (2023–2026)</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
