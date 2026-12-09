import axios from 'axios';

import { GITHUB_USERNAME } from '@/common/constant/github';
import { parseContributionCalendar } from './github-calendar';

export async function getGithubUser(type: string) {
  if (type !== 'personal') {
    return { status: 400, error: 'Invalid GitHub account type' };
  }

  try {
    // This is the same anonymous calendar GitHub renders for visitors to the profile.
    const { data: html } = await axios.get<string>(
      `https://github.com/users/${GITHUB_USERNAME}/contributions`,
      {
        headers: { Accept: 'text/html', 'Accept-Language': 'en-US' },
        responseType: 'text',
        timeout: 6000,
        maxContentLength: 2_000_000,
      },
    );
    const contributionCalendar = parseContributionCalendar(html);
    return {
      status: 200,
      data: { contributionsCollection: { contributionCalendar } },
    };
  } catch {
    return { status: 502, error: 'GitHub profile calendar unavailable' };
  }
}
