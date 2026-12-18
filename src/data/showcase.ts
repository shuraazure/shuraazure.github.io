export interface ShowcaseSlideData {
  id: string;
  tag: string;
  headlinePrefix: string;
  highlightPill: string;
  story: string;
  githubUrl?: string;
  accent: string;
  visual: 'supplyradar' | 'nebius' | 'cineanalytics' | 'arbitrage';
}

export const SHOWCASE_SLIDES: ShowcaseSlideData[] = [
  {
    id: 'supplyradar',
    tag: 'SYSTEM 01 // VAIGHAI AGRO',
    headlinePrefix: 'I BUILT SUPPLYRADAR BECAUSE',
    highlightPill: '$1.2M+ IN EXPORT ORDERS SHOULDN’T VANISH IN SPREADSHEETS.',
    story:
      'Monitors 200+ decentralized vendor nodes in real time, isolating 10,053 MT of deficits before shipments miss export cutoffs.',
    accent: '#f2b705',
    visual: 'supplyradar',
  },
  {
    id: 'nebius',
    tag: 'SYSTEM 02 // NEBIUS TOKEN FACTORY',
    headlinePrefix: 'I TUNED AGENT LOOPS BECAUSE',
    highlightPill: 'WAITING 2 MINUTES FOR ONE TOOL CALL BREAKS PRODUCTION.',
    story:
      'Moved multi-turn ReAct loops from 30 tok/s human chat speeds to ~250 tok/s P50 with >80% prefix KV-cache reuse and sub-second TTFT.',
    accent: '#4ade80',
    visual: 'nebius',
  },
  {
    id: 'cineanalytics',
    tag: 'SYSTEM 03 // DP-700 LAKEHOUSE',
    headlinePrefix: 'I BUILT CINEANALYTICS BECAUSE',
    highlightPill: '10M+ STREAMING ROWS NEED ZERO MANUAL INTERVENTION.',
    story:
      'Event-driven Medallion pipeline on ADLS Gen2 using Auto Loader, Delta SCD Type 2 MERGE INTO, and Z-Order clustering (-62% query latency).',
    githubUrl: 'https://github.com/shuraazure/Cineanalytics-azure',
    accent: '#38bdf8',
    visual: 'cineanalytics',
  },
  {
    id: 'arbitrage',
    tag: 'SYSTEM 04 // AUTONOMOUS NLP AGENT',
    headlinePrefix: 'I BUILT ARBITRAGE_<90S BECAUSE',
    highlightPill: '4-HOUR QUOTE DELAYS KILL HIGH-MARGIN REPLENISHMENT.',
    story:
      'Session-pooled polling daemon with NLP entity extraction (97.4% precision across 1,400+ quotes) securing inventory at 28% below fair market value.',
    accent: '#e06c50',
    visual: 'arbitrage',
  },
];
