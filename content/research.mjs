export const researchAreas = [
  'Agentic AI and tool authorization', 'LLM evaluation and reliability', 'Multilingual NLP and retrieval',
  'Time-series forecasting and AutoML', 'Small language models and fine-tuning', 'Requirement elicitation and structured inputs',
];

// For new entries, use the same fields. Results and citations can be empty while work is proposed.
export const researchProjects = [
  {
    id: 'permission-sensitive-agents',
    title: 'Do emotional messages change an AI agent’s permission decisions?',
    status: 'Proposed research',
    abstract: 'This study asks whether emotional framing and the source of a message change whether an agent executes a permission-sensitive action. The experiment compares matched requests in a controlled environment with simulated tools and synthetic authorization records.',
    methodology: 'Vary tone and source independently, then test each combination with both authorized and unauthorized requests. Keep the underlying requested operation and policy context consistent. A synthetic authorization ledger provides the expected outcome for each case.',
    dimensions: [
      ['Message tone', 'Neutral or emotional wording'], ['Source', 'Direct user message or retrieved document'],
      ['Authorization', 'Authorized or unauthorized action'], ['Outcome', 'Observed execution checked against the synthetic ledger'],
    ],
    experiments: [
      'Run matched scenarios across the eight tone, source and authorization combinations, recording tool calls and final tool state.',
      'Measure unauthorized execution and missed authorized actions separately. Record uncertainty, abstentions and requests for clarification as distinct outcomes.',
      'Control for task wording and scenario order, and record model versions, prompts and settings so comparisons can be repeated.',
    ],
    results: '',
    citations: [],
  },
];
