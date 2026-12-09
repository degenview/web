import { DISCORD_URL, REPO_URL } from './platforms';
import { getStars } from './support';
import { fmt, localeMeta, useT, type Lang } from '../i18n';

export interface DiscordStats {
  /** Total members of the server. */
  members: number;
  /** Members online when the site was built. */
  online: number;
}

let discord: Promise<DiscordStats | undefined> | undefined;

/**
 * Build-time member and online counts of the Discord server, read from the public invite endpoint (no token needed;
 * the invite is permanent). Never throws. These are only the first paint: the browser refreshes them live
 * (src/scripts/discord.ts), and fills them in itself when this lookup failed.
 */
export function getDiscordStats(): Promise<DiscordStats | undefined> {
  discord ??= (async () => {
    try {
      const code = new URL(DISCORD_URL).pathname.split('/').filter(Boolean).pop();
      if (!code) return undefined;
      const res = await fetch(`https://discord.com/api/v10/invites/${code}?with_counts=true`, {
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error(`Discord API ${res.status}`);
      const d = (await res.json()) as { approximate_member_count?: unknown; approximate_presence_count?: unknown };
      const { approximate_member_count: members, approximate_presence_count: online } = d;
      if (typeof members !== 'number' || members <= 0) return undefined;
      return { members, online: typeof online === 'number' ? online : 0 };
    } catch (err) {
      console.warn(`[community] Discord stats unavailable: ${err}`);
      return undefined;
    }
  })();
  return discord;
}

/** One figure on a card. The Discord ones are refreshed in the browser (src/scripts/discord.ts) from `tpl` + `key`. */
export interface CommunityStat {
  /** Formatted text from the build-time number; empty when the API was unreachable (the browser then fills it in). */
  label: string;
  /** Marks the "online" figure (shown with a green dot). */
  live: boolean;
  /** Set on the figures the browser refreshes live. */
  key?: 'online' | 'members';
  /** Dictionary template with a `{count}` placeholder, for the live update. */
  tpl?: string;
}

export interface CommunityCard {
  os: 'Discord' | 'GitHub';
  title: string;
  href: string;
  cta: string;
  /** BCP 47 tag the numbers are formatted with, so the live update matches the build-time text. */
  locale: string;
  stats: CommunityStat[];
}

/**
 * The Discord and GitHub cards (home section and header popovers), in the page language. Numbers are build-time
 * snapshots: Discord's are replaced by live ones in the browser, GitHub's stay as built (stars move slowly).
 */
export async function getCommunityCards(lang: Lang): Promise<CommunityCard[]> {
  const t = useT(lang).home.community;
  const [discord, stars] = await Promise.all([getDiscordStats(), getStars()]);
  const locale = localeMeta[lang].intl;
  const num = new Intl.NumberFormat(locale);
  const label = (tpl: string, n: number | undefined) => (n === undefined ? '' : fmt(tpl, { count: num.format(n) }));
  return [
    {
      os: 'Discord',
      title: t.discord.title,
      href: DISCORD_URL,
      cta: t.discord.cta,
      locale,
      // Always present, even when the build-time lookup failed, so the live update has somewhere to write.
      stats: [
        { key: 'online', tpl: t.discord.online, live: true, label: label(t.discord.online, discord?.online) },
        { key: 'members', tpl: t.discord.members, live: false, label: label(t.discord.members, discord?.members) },
      ],
    },
    {
      os: 'GitHub',
      title: t.github.title,
      href: REPO_URL,
      cta: t.github.cta,
      locale,
      stats: stars ? [{ label: label(t.github.stars, stars), live: false }] : [],
    },
  ];
}
