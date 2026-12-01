export interface Prompt {
  id: string;
  titleEn: string;
  titleAr: string;
  body: string;
  tags: string[];
}

export interface Experiment {
  id: string;
  titleEn: string;
  titleAr: string;
  goal: string;
  status: 'idea' | 'running' | 'done';
}

export interface Tool {
  name: string;
  url: string;
  what: string;
  kind: 'model' | 'image' | 'code' | 'speech' | 'data';
}

export const prompts: Prompt[] = [
  {
    id: 'code-review',
    titleEn: 'Strict code review',
    titleAr: 'مراجعة كود صارمة',
    body: 'Review this code as a senior engineer. List the bugs first, then the design problems, then the style issues. For each finding give the line, why it matters and the smallest fix. Do not rewrite the whole file.',
    tags: ['engineering', 'review'],
  },
  {
    id: 'explain-concept',
    titleEn: 'Explain a concept in three passes',
    titleAr: 'شرح مفهوم في ثلاث مراحل',
    body: 'Explain <concept> three times: once to a beginner in five sentences, once to an engineer with the equations, and once as the one sentence I should remember. Say which parts are approximations.',
    tags: ['learning', 'engineering'],
  },
  {
    id: 'debug-plan',
    titleEn: 'Debug plan from a symptom',
    titleAr: 'خطة تشخيص من عرض',
    body: 'I see this symptom: <symptom>. Give me the five most likely causes ordered by probability, the cheapest test that eliminates each one, and what result would confirm it.',
    tags: ['engineering', 'debugging'],
  },
  {
    id: 'spec-writer',
    titleEn: 'Turn an idea into a spec',
    titleAr: 'تحويل فكرة إلى مواصفات',
    body: 'Turn this idea into a one-page spec: problem, user, scope, out of scope, data model, API surface, risks and the first milestone that can ship. Flag anything I have left undefined instead of inventing it.',
    tags: ['product', 'planning'],
  },
  {
    id: 'arabic-edit',
    titleEn: 'Arabic copy edit',
    titleAr: 'تحرير نص عربي',
    body: 'Edit this Arabic text for clarity and natural Egyptian tone, keep the meaning and the technical terms, and show the changes as a short list of what you changed and why.',
    tags: ['writing', 'arabic'],
  },
  {
    id: 'ui-critique',
    titleEn: 'Interface critique',
    titleAr: 'نقد واجهة',
    body: 'Critique this screen as a product designer: hierarchy, spacing, contrast, states, and what a first-time user would misunderstand. Rank the fixes by impact and give one concrete change per fix.',
    tags: ['design', 'ui'],
  },
];

export const experiments: Experiment[] = [
  {
    id: 'prompt-eval',
    titleEn: 'Prompt evaluation sheet',
    titleAr: 'ورقة تقييم المطالبات',
    goal: 'Score the same task across three prompt shapes and record which one produces a usable answer on the first try.',
    status: 'running',
  },
  {
    id: 'arabic-embeddings',
    titleEn: 'Arabic text similarity',
    titleAr: 'تشابه النصوص العربية',
    goal: 'Check whether short Arabic notes cluster sensibly with an embedding model, and where the dialect confuses it.',
    status: 'idea',
  },
  {
    id: 'site-helper',
    titleEn: 'Site assistant prototype',
    titleAr: 'نموذج مساعد الموقع',
    goal: 'A chat that answers from this site content only, with citations back to the page it used.',
    status: 'idea',
  },
];

export const tools: Tool[] = [
  { name: 'ChatGPT', url: 'https://chat.openai.com', what: 'General reasoning and drafting.', kind: 'model' },
  { name: 'Claude', url: 'https://claude.ai', what: 'Long-document reading and careful editing.', kind: 'model' },
  { name: 'Gemini', url: 'https://gemini.google.com', what: 'Multimodal questions and search grounding.', kind: 'model' },
  { name: 'Stable Diffusion', url: 'https://stability.ai', what: 'Local image generation.', kind: 'image' },
  { name: 'GitHub Copilot', url: 'https://github.com/features/copilot', what: 'Inline code completion.', kind: 'code' },
  { name: 'Whisper', url: 'https://github.com/openai/whisper', what: 'Speech to text, including Arabic.', kind: 'speech' },
];
