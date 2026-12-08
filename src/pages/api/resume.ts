import type { NextApiRequest, NextApiResponse } from 'next';
import { resumePdfUrl, resumePreviewUrl } from '@/common/constant/resume';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).end();
  }

  try {
    const pdf = await fetch(resumePdfUrl, {
      signal: AbortSignal.timeout(10000),
    });
    if (
      !pdf.ok ||
      !pdf.headers.get('content-type')?.startsWith('application/pdf')
    ) {
      throw new Error('The PDF export is unavailable');
    }
    const body = Buffer.from(await pdf.arrayBuffer());
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      'inline; filename="Swanand-Wagh-Resume.pdf"',
    );
    res.setHeader('Content-Length', body.length);
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Content-Security-Policy', "frame-ancestors 'self'");
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=900');
    return res.status(200).end(req.method === 'HEAD' ? undefined : body);
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    return res.redirect(302, resumePreviewUrl);
  }
}
