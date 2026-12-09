// Live Discord numbers. The page ships build-time figures (src/data/community.ts); this swaps in the current ones from
// Discord's public invite endpoint (CORS-enabled, no key) on load and then once a minute while the tab is visible.
// Every element carrying data-discord-stat gets its `{count}` template filled; elements that had no build-time number
// start hidden and are revealed here. Any failure leaves the page as it was.
import { DISCORD_URL } from '../data/platforms';

const stats = document.querySelectorAll<HTMLElement>('[data-discord-stat]');
const code = new URL(DISCORD_URL).pathname.split('/').filter(Boolean).pop();
const REFRESH_MS = 60_000;

async function refresh() {
  try {
    const res = await fetch(`https://discord.com/api/v10/invites/${code}?with_counts=true`, { signal: AbortSignal.timeout(8_000) });
    if (!res.ok) return;
    const d = (await res.json()) as { approximate_member_count?: unknown; approximate_presence_count?: unknown };
    const values = { members: d.approximate_member_count, online: d.approximate_presence_count };
    if (typeof values.members !== 'number' || values.members <= 0 || typeof values.online !== 'number') return;
    for (const el of stats) {
      const n = values[el.dataset.discordStat as 'members' | 'online'];
      const tpl = el.dataset.tpl;
      const out = el.querySelector<HTMLElement>('[data-v]');
      if (typeof n !== 'number' || !tpl || !out) continue;
      out.textContent = tpl.replace('{count}', new Intl.NumberFormat(el.dataset.locale).format(n));
      el.hidden = false;
    }
    document.querySelectorAll<HTMLElement>('[data-discord-dot]').forEach((dot) => (dot.hidden = false));
  } catch {
    /* keep the build-time numbers */
  }
}

if (stats.length && code) {
  void refresh();
  setInterval(() => {
    if (!document.hidden) void refresh();
  }, REFRESH_MS);
}
