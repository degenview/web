import {
  PLATFORMS, FORMATS, assetUrl, pickTag, releaseFromTag, REPO,
  type PlatformId, type ReleaseInfo,
} from '../data/platforms';

/** Runtime strings, emitted as JSON by Footer.astro (`<script type="application/json" id="dv-i18n">`). */
interface Strings {
  downloadFor?: string;
  chooseDownload?: string;
  mobileNote?: string;
}

function readStrings(): Strings {
  try {
    return JSON.parse(document.getElementById('dv-i18n')?.textContent ?? '{}') as Strings;
  } catch {
    return {};
  }
}

export interface Detection {
  id: PlatformId | null;
  note: string | null;
}

interface UAData {
  platform?: string;
  getHighEntropyValues?: (hints: string[]) => Promise<{ architecture?: string; platform?: string }>;
}

export async function detectPlatform(strings: Strings = readStrings()): Promise<Detection> {
  const ua = navigator.userAgent;
  const uaData = (navigator as unknown as { userAgentData?: UAData }).userAgentData;
  if (/iPhone|iPad|iPod|Android/i.test(ua)) return { id: null, note: strings.mobileNote ?? null };

  let arch: string | undefined;
  try {
    arch = (await uaData?.getHighEntropyValues?.(['architecture']))?.architecture;
  } catch {}
  const plat = uaData?.platform ?? navigator.platform ?? '';

  if (/mac/i.test(plat) || /Mac OS X|Macintosh/.test(ua)) {
    // There is no Intel build, so a Mac that says it is x86 is offered the list, not a file it cannot run.
    // Safari/Firefox hide the CPU; every Mac since late 2020 is Apple Silicon.
    return { id: arch === 'x86' ? null : 'macos-arm64', note: null };
  }
  if (/win/i.test(plat) || /Windows/.test(ua)) {
    return { id: arch === 'arm' ? 'windows-arm64' : 'windows-x64', note: null };
  }
  if (/linux|x11|cros/i.test(plat + ua)) {
    return { id: arch === 'arm' || /aarch64|arm/i.test(ua) ? 'linux-arm64' : 'linux-x64', note: null };
  }
  return { id: null, note: null };
}

async function refreshRelease(initial: ReleaseInfo): Promise<ReleaseInfo> {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=5`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) return initial;
    const tag = pickTag((await res.json()) as { tag_name?: string; draft?: boolean }[]);
    return tag ? releaseFromTag(tag) : initial;
  } catch {
    return initial;
  }
}

export async function initDownloads() {
  const root = document.documentElement;
  let release = releaseFromTag(root.dataset.releaseTag || null);
  const strings = readStrings();
  const detected = await detectPlatform(strings);
  const current = detected.id;

  const render = () => {
    const platform = PLATFORMS.find((p) => p.id === current);

    // Per-OS menus: fill links, highlight the detected OS, put the detected arch first and badge it.
    // An OS with a single file has no menu: its button is the one item (see DownloadButton.astro).
    document.querySelectorAll<HTMLElement>('[data-dl-menu]').forEach((menu) => {
      const isCurrentOs = menu.dataset.dlMenu === platform?.os;
      menu.toggleAttribute('data-selected', isCurrentOs);
      const panel = menu.querySelector<HTMLElement>('[role=menu]');
      const items = [...menu.querySelectorAll<HTMLAnchorElement>('[data-dl-item]')];
      for (const a of items) {
        const p = PLATFORMS.find((x) => x.id === a.dataset.platform)!;
        const f = FORMATS[p.os].find((x) => x.suffix === a.dataset.suffix)!;
        a.href = assetUrl(release.tag, p, f);
        const match = isCurrentOs && p.id === current;
        const rec = a.querySelector<HTMLElement>('[data-dl-rec]');
        if (rec) rec.hidden = !match || f !== p.formats[0];
      }
      if (isCurrentOs && panel) {
        const rank = (a: HTMLElement) => (a.dataset.platform === current ? 0 : 1);
        items.sort((a, b) => rank(a) - rank(b)).forEach((a) => panel.append(a));
      }
    });

    document.querySelectorAll<HTMLElement>('[data-dl-note]').forEach((n) => {
      n.textContent = detected.note ?? '';
      n.hidden = !detected.note;
    });
    document.querySelectorAll<HTMLElement>('[data-dl-version],[data-dl-tag]').forEach((v) => {
      if (release.tag) v.textContent = release.tag;
    });

    // Download page: one row per file, grouped by OS and architecture.
    document.querySelectorAll<HTMLAnchorElement>('[data-dl-file]').forEach((a) => {
      const p = PLATFORMS.find((x) => x.id === a.dataset.platform)!;
      const f = FORMATS[p.os].find((x) => x.suffix === a.dataset.suffix)!;
      a.href = assetUrl(release.tag, p, f);
    });
    document.querySelectorAll<HTMLElement>('[data-dl-os-card]').forEach((c) => c.toggleAttribute('data-selected', c.dataset.dlOsCard === platform?.os));
    document.querySelectorAll<HTMLElement>('[data-dl-arch]').forEach((g) => {
      const match = g.dataset.platform === current;
      g.toggleAttribute('data-selected', match);
      g.querySelector<HTMLElement>('[data-dl-recommended]')?.toggleAttribute('hidden', !match);
    });
    // Hero call to action: the detected platform's default file, or a link down to the full list.
    document.querySelectorAll<HTMLAnchorElement>('[data-dl-primary]').forEach((a) => {
      const label = a.querySelector<HTMLElement>('[data-dl-primary-label]');
      const meta = document.querySelector<HTMLElement>('[data-dl-primary-meta]');
      const file = platform && document.querySelector<HTMLAnchorElement>(`[data-dl-file][data-platform="${platform.id}"][data-default]`);
      a.querySelectorAll<HTMLElement>('[data-os-icon]').forEach((i) => (i.hidden = i.dataset.osIcon !== platform?.os));
      if (platform && file) {
        a.href = file.href;
        a.removeAttribute('data-anchor');
        if (label && strings.downloadFor) label.textContent = strings.downloadFor.replace('{os}', platform.os);
        if (meta) meta.textContent = file.dataset.meta ?? '';
      } else {
        a.href = '#all';
        if (label && strings.chooseDownload) label.textContent = strings.chooseDownload;
        if (meta) meta.textContent = '';
      }
    });
    // A newer release than the one this page was built for: its sizes and checksums are not on the page.
    const stale = !!release.tag && release.tag !== (root.dataset.releaseTag || null);
    document.querySelectorAll<HTMLElement>('[data-dl-static]').forEach((e) => (e.hidden = stale));
    document.querySelectorAll<HTMLElement>('[data-dl-stale]').forEach((e) => (e.hidden = !stale));
  };

  // One menu open at a time; close on outside click, Escape or after picking a file.
  const menus = [...document.querySelectorAll<HTMLDetailsElement>('details[data-dl-menu]')];
  const closeAll = (except?: Element | null) => menus.forEach((m) => m !== except && m.removeAttribute('open'));
  menus.forEach((m) => {
    m.addEventListener('toggle', () => m.open && closeAll(m));
    m.addEventListener('click', (e) => {
      if ((e.target as Element).closest('[data-dl-item]')) setTimeout(() => m.removeAttribute('open'), 0);
    });
  });
  document.addEventListener('click', (e) => closeAll((e.target as Element).closest('[data-dl-menu]')));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = menus.find((m) => m.open);
    if (!open) return;
    open.removeAttribute('open');
    open.querySelector<HTMLElement>('summary')?.focus();
  });

  render();
  const fresh = await refreshRelease(release);
  if (fresh.tag !== release.tag) {
    release = fresh;
    render();
  }
}
