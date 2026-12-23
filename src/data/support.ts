import { REPO, REPO_URL } from './platforms';

/** The marketing site's repository (translations, layout fixes). */
export const WEB_REPO_URL = 'https://github.com/degenview/web';
/** The user guide's repository. */
export const DOCS_REPO_URL = 'https://github.com/degenview/docs';
export const ISSUES_URL = `${REPO_URL}/issues`;

/**
 * Who the wallets belong to. Shown (folded away until clicked) beside every address: an exchange must ask its customer for the beneficiary's name
 * when they withdraw to a wallet (EU Transfer of Funds Regulation, in force since 30 Dec 2024), and a blank answer can
 * block the withdrawal. Must be the person who controls the wallets.
 */
export const RECIPIENT = 'Nicolas Oelgart';

/** One address people can send crypto to. */
export interface Wallet {
  /** Stable id: element ids, the brand mark in CryptoWallets.astro and the optional note in the dictionary. */
  id: 'btc' | 'eth' | 'sol' | 'robinhood';
  /** Name shown on the picker, e.g. "Bitcoin". Not translated. */
  name: string;
  /** Asset to send, e.g. "BTC". */
  ticker: string;
  /** Network the address lives on. Shown as a warning next to the address. */
  network: string;
  address: string;
}

/**
 * Crypto addresses shown on /support/, in picker order (the first one is preselected). The crypto section and the
 * "Send crypto" card hide themselves while the list is empty.
 *
 * Only paste addresses you control, and copy them from your wallet rather than typing them. A single wrong character
 * can lose a donor's money: check checksums (bech32, EIP-55) after any change.
 */
export const WALLETS: Wallet[] = [
  { id: 'btc', name: 'Bitcoin', ticker: 'BTC', network: 'Bitcoin', address: 'bc1q5875nt0n5fv0uumzu2auh2jy024pkd3spsfuzm' },
  { id: 'eth', name: 'Ethereum', ticker: 'ETH', network: 'Ethereum', address: '0x7BB22583e0632070A6A64D7fB16CbF1ffD2d3d9a' },
  { id: 'sol', name: 'Solana', ticker: 'SOL', network: 'Solana', address: '9tuRpjhb8ANDxCnBUGzLmJHNYYzxM44gW4VcJHyjW51d' },
  { id: 'robinhood', name: 'Robinhood Chain', ticker: 'ETH', network: 'Robinhood Chain', address: '0xdBb3de407be641DBBEf93be85109Eb7E1C7CD7c1' },
];

let stars: Promise<number | undefined> | undefined;

/** Build-time GitHub star count of the app repository. Never throws: the page just omits the number when it can't be read. */
export function getStars(): Promise<number | undefined> {
  stars ??= (async () => {
    try {
      const token = process.env.GITHUB_TOKEN;
      const res = await fetch(`https://api.github.com/repos/${REPO}`, {
        headers: {
          Accept: 'application/vnd.github+json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error(`GitHub API ${res.status}`);
      const n = ((await res.json()) as { stargazers_count?: unknown }).stargazers_count;
      return typeof n === 'number' && n > 0 ? n : undefined;
    } catch {
      return undefined;
    }
  })();
  return stars;
}
