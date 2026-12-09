import type { NextApiRequest, NextApiResponse } from 'next';

import calendar from '@/data/github-calendar.json';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const type = Array.isArray(req.query.type)
    ? req.query.type[0]
    : req.query.type;
  if (type !== 'personal') {
    return res.status(400).json({ error: 'Invalid GitHub account type' });
  }

  res.setHeader(
    'Cache-Control',
    'public, s-maxage=900, stale-while-revalidate=3600',
  );
  return res
    .status(200)
    .json({ contributionsCollection: { contributionCalendar: calendar } });
}
