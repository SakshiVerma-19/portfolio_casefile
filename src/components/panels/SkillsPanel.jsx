import RedactedText from '../RedactedText';

const SKILL_CATEGORIES = [
  {
    title: 'Agentic AI & GenAI',
    badge: 'PRIMARY WEAPONRY',
    badgeColor: 'text-stamp',
    skills: [
      'RAG Pipelines',
      'Vector Databases',
      'Prompt Engineering',
      'Pydantic',
      'OpenAI / Groq SDKs',
      'LLM Evaluation',
      'Guardrails (PII / Legal)',
    ],
    note: 'Note: Builds dual-trigger escalation guardrails so risky queries get routed for human review instead of hallucinated.',
  },
  {
    title: 'ML & Frameworks',
    badge: 'CORE ENGINE',
    badgeColor: 'text-olive',
    skills: [
      'Pandas',
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'XGBoost',
      'LightGBM',
      'SHAP',
      'OpenCV',
    ],
    redactedNote: true,
  },
  {
    title: 'Backend, Data & Cloud',
    badge: 'PRODUCTION',
    badgeColor: 'text-olive',
    skills: [
      'FastAPI',
      'RESTful APIs',
      'OAuth',
      'PostgreSQL',
      'MySQL',
      'Alembic',
      'Docker',
      'Git / GitHub',
      'GCP',
      'AWS IoT Core',
      'n8n',
    ],
    note: 'Note: Experienced handling real-time AWS IoT Core streams, asynchronous APIs, and database migrations.',
  },
  {
    title: 'Languages & Core CS',
    badge: 'FOUNDATIONS',
    badgeColor: 'text-olive',
    skills: [
      'Python',
      'SQL',
      'Java',
      'C / C++',
      'JavaScript',
      'R',
      'DSA',
      'DBMS',
      'Neural Networks',
      'Computer Vision',
    ],
    note: 'Note: Grounds every model decision in baselines, confidence intervals, and error analysis.',
  },
];

export default function SkillsPanel({ allDeclassified }) {
  return (
    <section
      role="tabpanel"
      id="panel-skills"
      tabIndex={0}
      className="dossier-panel animate-folder-reveal bg-paper text-on-paper border border-light-outline-variant rounded-sm p-gutter-lg md:p-section shadow-xl"
    >
      <header className="flex flex-wrap items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md mb-gutter-xl">
        <div>
          <span className="font-label text-label-sm text-olive uppercase tracking-widest">
            FILE 02 // TECHNICAL CAPABILITIES
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-paper mt-gutter-xs">
            Skill Assessment
          </h2>
        </div>
        <span className="px-gutter-md py-gutter-xs bg-olive text-on-olive font-label text-label-sm uppercase tracking-widest rounded-sm">
          EVALUATION: PASSED
        </span>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        {SKILL_CATEGORIES.map((category) => (
          <article
            key={category.title}
            className="bg-paper-elevated border border-light-outline-variant p-gutter-lg rounded-sm flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
              <h3 className="font-headline text-headline-md text-on-paper">
                {category.title}
              </h3>
              <span
                className={`font-label text-label-sm ${category.badgeColor} uppercase tabular-nums`}
              >
                {category.badge}
              </span>
            </div>

            <div className="flex flex-wrap gap-gutter-sm">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-gutter-sm py-gutter-xs bg-paper-muted border border-light-outline-variant font-label text-label-sm text-on-paper rounded-sm"
                >
                  {skill}
                </span>
              ))}
            </div>

            {category.redactedNote ? (
              <p className="font-body text-body-sm text-on-paper-muted italic">
                Note: Suspicious of any model that scores{' '}
                <RedactedText
                  secret="an initial AUC of 1.0 on synthetic data"
                  allDeclassified={allDeclassified}
                />
                .
              </p>
            ) : (
              <p className="font-body text-body-sm text-on-paper-muted italic">
                {category.note}
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
