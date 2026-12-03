export const REPO = 'degenview/degenview';
export const REPO_URL = `https://github.com/${REPO}`;
/** The user guide, built from the degenview/docs repository. */
export const DOCS_URL = 'https://docs.degenview.app/';
/** The maintainer's Buy Me a Coffee page, the same one the app links to. */
export const COFFEE_URL = 'https://buymeacoffee.com/nicoswd';
/** The community subreddit. */
export const REDDIT_URL = 'https://www.reddit.com/r/degenview/';
/** The community Discord server (permanent invite, lands in #welcome). */
export const DISCORD_URL = 'https://discord.gg/ANVqhRxGFt';
export const YOUTUBE_URL = 'https://www.youtube.com/@DegenView';
export const X_HANDLE = '@degenview_app';
export const X_URL = 'https://x.com/degenview_app';
export const RELEASES_URL = `${REPO_URL}/releases`;
/** `/releases/latest` 404s while only pre-releases exist, so the fallback is the releases list. */
export const LATEST_URL = RELEASES_URL;

export type OsName = 'macOS' | 'Windows' | 'Linux';
export type Arch = 'arm64' | 'x64';
export type PlatformId = 'macos-arm64' | 'macos-x64' | 'windows-x64' | 'windows-arm64' | 'linux-x64' | 'linux-arm64';

/** One downloadable file kind. The first format of an OS is its default. */
export type FormatKind = 'diskImage' | 'installer' | 'tarball' | 'flatpak';

export interface Format {
  /** Key of the translated name in `common.platforms.formats`. */
  kind: FormatKind;
  /** Appended to `DegenView-<tag>-<platform id>` to form the asset name. */
  suffix: string;
  /** English name; use `formatName()` to render it in the page language. */
  name: string;
  /** File extension shown as a label; omitted for the obvious installer formats (.dmg, .exe). */
  ext?: string;
}

export interface Platform {
  id: PlatformId;
  os: OsName;
  arch: Arch;
  label: string;
  /** Short architecture label, e.g. "Apple Silicon". */
  short: string;
  formats: [Format, ...Format[]];
}

export const FORMATS: Record<OsName, [Format, ...Format[]]> = {
  macOS: [
    { kind: 'diskImage', suffix: '.dmg', name: 'Disk image' },
  ],
  Windows: [
    { kind: 'installer', suffix: '-setup.exe', name: 'Installer' },
  ],
  Linux: [
    { kind: 'tarball', suffix: '.tar.gz', name: 'Tarball', ext: 'tar.gz' },
    { kind: 'flatpak', suffix: '.flatpak', name: 'Flatpak', ext: 'flatpak' },
  ],
};

const platform = (id: PlatformId, os: OsName, arch: Arch, short: string): Platform => ({
  id,
  os,
  arch,
  short,
  label: `${os} (${short})`,
  formats: FORMATS[os],
});

export const PLATFORMS: Platform[] = [
  platform('macos-arm64', 'macOS', 'arm64', 'Apple Silicon'),
  platform('macos-x64', 'macOS', 'x64', 'Intel'),
  platform('windows-x64', 'Windows', 'x64', 'x64'),
  platform('windows-arm64', 'Windows', 'arm64', 'ARM64'),
  platform('linux-x64', 'Linux', 'x64', 'x64'),
  platform('linux-arm64', 'Linux', 'arm64', 'ARM64'),
];

/** Translated display name of a download format. `t` is `useT(lang).common`. */
export function formatName(t: { platforms: { formats: Record<FormatKind, string> } }, f: Format): string {
  return t.platforms.formats[f.kind];
}

export const OS_NAMES: OsName[] = ['Windows', 'macOS', 'Linux'];

export interface ReleaseInfo {
  /** e.g. `v0.6.0-rc.14`, or null when the API was unreachable at build time */
  tag: string | null;
  /** Default download per platform. */
  urls: Record<PlatformId, string>;
}

/** Asset naming comes from the app repo's release workflow. */
export function assetUrl(tag: string | null, p: Platform, f: Format): string {
  return tag ? `${RELEASES_URL}/download/${tag}/DegenView-${tag}-${p.id}${f.suffix}` : LATEST_URL;
}

export function releaseFromTag(tag: string | null): ReleaseInfo {
  const urls = {} as Record<PlatformId, string>;
  for (const p of PLATFORMS) urls[p.id] = assetUrl(tag, p, p.formats[0]);
  return { tag, urls };
}

/** Newest published release, pre-releases included (the API lists newest first). */
export function pickTag(releases: { tag_name?: string; draft?: boolean }[]): string | null {
  return releases.find((r) => !r.draft && r.tag_name)?.tag_name ?? null;
}
