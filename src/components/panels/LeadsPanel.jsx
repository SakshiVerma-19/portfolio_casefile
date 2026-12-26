const LEADS = [
  {
    id: 'LEAD #01',
    color: 'text-stamp',
    title: 'Mechanistic Interpretability',
    description:
      'Exploring sparse autoencoders to figure out what transformer layers are actually thinking when they hallucinate.',
  },
  {
    id: 'LEAD #02',
    color: 'text-olive',
    title: 'Low-Latency Inference',
    description:
      'Diving into vLLM, speculative decoding, and quantization so small models punch way above their parameter count.',
  },
  {
    id: 'LEAD #03',
    color: 'text-olive',
    title: 'Target Roles',
    description:
      'Seeking AI/ML Engineering or Applied GenAI teams where research meets shipping real, resilient products.',
  },
];

export default function LeadsPanel() {
  return (
    <section
      role="tabpanel"
      id="panel-leads"
      tabIndex={0}
      className="dossier-panel animate-folder-reveal bg-paper text-on-paper border border-light-outline-variant rounded-sm p-gutter-lg md:p-section shadow-xl"
    >
      <header className="flex flex-wrap items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md mb-gutter-xl">
        <div>
          <span className="font-label text-label-sm text-olive uppercase tracking-widest">
            FILE 06 // ACTIVE INVESTIGATIONS
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-paper mt-gutter-xs">
            Future Leads
          </h2>
        </div>
        <span className="font-label text-label-md text-stamp uppercase tracking-widest">
          OPEN CASES
        </span>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
        {LEADS.map((lead) => (
          <article
            key={lead.id}
            className="bg-paper-elevated border border-light-outline-variant p-gutter-lg rounded-sm flex flex-col gap-gutter-sm"
          >
            <span className={`font-label text-label-sm ${lead.color} uppercase`}>
              {lead.id}
            </span>
            <h3 className="font-headline text-headline-md text-on-paper">
              {lead.title}
            </h3>
            <p className="font-body text-body-md text-on-paper-muted text-pretty">
              {lead.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
