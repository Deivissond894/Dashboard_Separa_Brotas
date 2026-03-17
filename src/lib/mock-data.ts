export const kpiData = {
  deals: {
    total: 124,
    open: 42,
    trend: 12,
  },
  revenue: {
    actual: 1250000,
    expected: 1840000,
    trend: 8.5,
  },
  winRate: {
    percentage: 64,
    trend: 2.1,
  }
};

export const quarterlyComparison = [
  { quarter: 'Q1', revenue: 450000, deals: 28 },
  { quarter: 'Q2', revenue: 520000, deals: 32 },
  { quarter: 'Q3', revenue: 490000, deals: 29 },
  { quarter: 'Q4', revenue: 680000, deals: 45 },
];

export const pipelineData = [
  { stage: 'Leads', value: 500, percentage: 100, fill: 'var(--chart-1)' },
  { stage: 'Qualified', value: 320, percentage: 64, fill: 'var(--chart-2)' },
  { stage: 'Proposal', value: 180, percentage: 36, fill: 'var(--chart-3)' },
  { stage: 'Negotiation', value: 90, percentage: 18, fill: 'var(--chart-4)' },
  { stage: 'Closed Won', value: 65, percentage: 13, fill: 'var(--chart-5)' },
];
