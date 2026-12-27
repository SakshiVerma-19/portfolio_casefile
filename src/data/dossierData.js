import sakshiImg from '../../assets/sakshi.png';
import beachImg from '../../assets/beach.jpeg';
import catImg from '../../assets/cat.jpeg';
import sunsetImg from '../../assets/sunset.jpeg';

export const TAB_ORDER = [
  'profile',
  'skills',
  'evidence',
  'field',
  'academic',
  'leads',
  'unclassified',
];

export const CASE_TITLES = {
  profile: 'CASE #01 // SUBJECT PROFILE',
  skills: 'CASE #02 // SKILL ASSESSMENT',
  evidence: 'CASE #03 // PROJECT EVIDENCE',
  field: 'CASE #04 // FIELD REPORTS',
  academic: 'CASE #05 // ACADEMIC RECORDS',
  leads: 'CASE #06 // FUTURE LEADS',
  unclassified: 'CASE #07 // UNCLASSIFIED INFO',
};

export const STICKY_NOTES = [
  {
    verdict: 'VERDICT #01',
    text: '"Guilty of being dangerously creative—turned a portfolio into a whole crime scene."',
    author: '— Detective R.',
  },
  {
    verdict: 'VERDICT #02',
    text: '"Guilty in the first degree for shipping RAG pipelines that actually cite sources."',
    author: '— Witness A.K.',
  },
  {
    verdict: 'VERDICT #03',
    text: '"Charged with obsessive attention to detail and suspiciously clean UI at 2 AM."',
    author: '— Lab Chief M.',
  },
];

export const PORTRAIT_IMAGE_URL = sakshiImg;

export const EVIDENCE_IMAGE_URL = beachImg;

// Replace with any Spotify track or playlist embed URL
// Tip: change "open.spotify.com/track/ID" -> "open.spotify.com/embed/track/ID"
export const SPOTIFY_EMBED_URL =
  'https://open.spotify.com/embed/playlist/37i9dQZF1DWWQRwui0ExPn?utm_source=generator&theme=0';

export const EVIDENCE_PHOTOS = [
  {
    id: 'beach',
    src: beachImg,
    tag: 'EXHIBIT P-01',
    caption: 'Shoreline at golden hour',
  },
  {
    id: 'cat',
    src: catImg,
    tag: 'EXHIBIT P-02',
    caption: 'Suspicious feline witness',
  },
  {
    id: 'sunset',
    src: sunsetImg,
    tag: 'EXHIBIT P-03',
    caption: 'Dusk surveillance shot',
  },
];

export const EXHIBIT_DATA = {
  kavach: {
    eyebrow: 'EXHIBIT A // AI-POWERED CRIME ANALYTICS',
    title: 'KAVACH — Knowledge-Augmented Visual and Analytics Crime Hub',
    badge: '4-TIER RBAC',
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'Leaflet GIS', 'Zustand'],
    body: [
      "KAVACH is a full-stack crime analytics and decision support platform contextualized for Karnataka Police and Bengaluru's urban jurisdiction. It transforms relational police records into actionable investigative intelligence through an integrated command center.",
      'The platform enforces four-tier role-based access control (Investigator, Analyst, Supervisor, Policymaker) with server-side authorization and automated PII masking. Its conversational intelligence module supports bilingual English-Kannada FIR retrieval with voice STT/TTS interactions.',
      'Investigators can explore criminal relationships via a physics-based entity network graph, trace multi-hop financial transactions, map crime hotspots with GIS filters, review explainable Routine Activity Theory (RAT) risk scores, and export clearance-aware PDF intelligence dossiers.',
    ],
    findings: [
      '4-tier RBAC with server-side authorization and role-specific PII protection.',
      'Integrated 6+ investigative capabilities into a unified command center.',
      'Bilingual English-Kannada conversational FIR retrieval with voice interaction.',
      'Custom physics-based criminal entity network graph & multi-hop financial tracing.',
      'GIS crime hotspot mapping with category, severity, and time-based filters.',
      'Explainable RAT-based suspect risk scoring with offline rule-based fallbacks.',
    ],
    github: 'https://github.com/SakshiVerma-19/Kavach',
    demo: 'https://kavach-shqwijxl.onslate.in/',
  },
  suspicious: {
    eyebrow: 'EXHIBIT B // COMPUTER VISION & SURVEILLANCE',
    title: 'Real-Time Suspicious Object Detection',
    badge: 'YOLOV8N',
    stack: ['Python', 'YOLOv8', 'OpenCV', 'PyTorch', 'Streamlit'],
    body: [
      'Developed a real-time suspicious object detection prototype to automate identification of potentially dangerous sharp objects—including knives and scissors—directly from live webcam surveillance footage.',
      'Uses a custom-trained YOLOv8n model fine-tuned on a sharp-object dataset, wrapped in an interactive multi-page Streamlit interface that renders red bounding boxes and live confidence scores for immediate operator feedback.',
    ],
    findings: [
      'Real-time sharp-object detection using a custom-trained YOLOv8n model.',
      'Live webcam-based surveillance and frame-by-frame processing with OpenCV.',
      'Confidence scores and bounding-box visualization for detected threats.',
      'Interactive multi-page Streamlit proof-of-concept for security monitoring.',
    ],
    github: 'https://github.com/SakshiVerma-19/suspicious-object-detector',
    demo: '',
  },
  lossfunction: {
    eyebrow: 'EXHIBIT C // ML & FINTECH FRAUD ANALYTICS',
    title: 'LossFunction — Cost-Optimized Transaction Fraud Engine',
    badge: '0.7779 PR-AUC',
    stack: ['Python', 'LightGBM', 'XGBoost', 'SHAP', 'FastAPI', 'React'],
    body: [
      'Built for the Razorpay Buildathon as a two-tier fraud triage platform addressing the limits of static probability thresholds. Tier 1 runs LightGBM for ultra-fast scoring while Tier 2 routes only ambiguous transactions to XGBoost with SHAP explanations.',
      'Its cost-sensitive decision engine computes merchant-specific dynamic thresholds using transaction amount, margins, chargeback fees, churn costs, and review expenses—paired with a React Risk Operations dashboard and SQLite analyst audit trails.',
    ],
    findings: [
      '0.7779 PR-AUC and 0.9850 ROC-AUC on the unaltered 284,807-row Kaggle benchmark.',
      '2.84ms single-row Tier-1 inference latency via LightGBM.',
      '~32× reduction in Tier-2 compute routing on the synthetic Indian BFSI prototype.',
      '$5,162.38 lower expected cost than Allow All on Kaggle (₹17.8L on synthetic BFSI).',
      'Merchant-specific dynamic thresholds, SHAP reason codes, and SQLite audit trails.',
    ],
    github: 'https://github.com/SakshiVerma-19/Razorpay-LossFunction',
    demo: '',
  },
  safetweet: {
    eyebrow: 'EXHIBIT D // GENERATIVE AI, AGENTIC AI & RAG',
    title: 'SafeTweet — Autonomous Support AI & Eval Engine',
    badge: '0.93 RECALL',
    stack: ['Python', 'Gemini / Groq', 'ChromaDB', 'Sentence Transformers', 'Pydantic'],
    body: [
      'End-to-end AI customer support pipeline built on 5,000 historical AmazonHelp conversations. Combines Pydantic-structured multi-label intent classification, ChromaDB dense retrieval, and contextual response generation within a strict 240-character budget.',
      'Includes multi-stage safety guardrails detecting PII exposure, legal risks, hostile sentiment, compound tickets, and missing order IDs—plus multi-provider LLM support (Gemini, Groq, OpenRouter, local Qwen) and a 150-sample evaluation harness.',
    ],
    findings: [
      '0.91 weighted intent F1-score vs. 0.77 for the keyword baseline.',
      'Escalation recall improved from 0.47 to 0.93 (14/15 labeled risk cases caught).',
      'Grounding score improved from 2.0 to 3.2 over the zero-shot baseline.',
      'Persistent vector retrieval over 5,000 historical support resolutions.',
      'Reproducible evaluation harness with baseline comparisons and local fallback.',
    ],
    github: '',
    demo: '',
  },
};
