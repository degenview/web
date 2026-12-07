// Incoming transfers to the addresses in WALLETS, read from public chain APIs at build time. The deploy workflow
// rebuilds every few hours, which is how new ones show up.
import { WALLETS, type Wallet } from './support';

export interface CryptoTip {
  coin: Wallet['id'];
  /** Asset received, e.g. "ETH" or "USDT". */
  symbol: string;
  amount: number;
  /** ENS name or shortened sender address. */
  from: string;
  /** Block explorer page of the transaction, so anyone can check it. */
  url: string;
  /** Milliseconds since the epoch. */
  created: number;
}

/** Your own wallets (full addresses): transfers from them are not donations and stay off the page. */
const IGNORED_SENDERS: string[] = [];

/** Smaller transfers are left out: anyone can send dust to get their address onto the page. */
const MINIMUM: Record<string, number> = { BTC: 0.00001, ETH: 0.0002, SOL: 0.005, USDC: 1, USDT: 1, DAI: 1 };

// Tokens are matched by contract, never by symbol: scam tokens call themselves "USDC" too.
const ETH_TOKENS: Record<string, string> = {
  '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48': 'USDC',
  '0xdac17f958d2ee523a2206206994597c13d831ec7': 'USDT',
  '0x6b175474e89094c44da98b954eedeac495271d0f': 'DAI',
};
const SOL_TOKENS: Record<string, string> = {
  EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v: 'USDC',
  Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB: 'USDT',
};

// Third-party JSON. A shape that doesn't match throws, and that chain is left out (see getCryptoTips).
type Json = any;

async function getJson(url: string, body?: object): Promise<Json> {
  const response = await fetch(url, {
    method: body ? 'POST' : 'GET',
    headers: { Accept: 'application/json', ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(12_000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

const short = (address: string) => `${address.slice(0, 6)}…${address.slice(-4)}`;

type Transfer = Omit<CryptoTip, 'coin' | 'from'> & { sender: string; ens?: string };

async function bitcoin(address: string): Promise<Transfer[]> {
  const txs: Json[] = await getJson(`https://mempool.space/api/address/${address}/txs`);
  return txs
    // Spending from this address also pays "change" back to it, which is not a donation.
    .filter((tx) => tx.status.confirmed && !tx.vin.some((i: Json) => i.prevout?.scriptpubkey_address === address))
    .map((tx) => ({
      symbol: 'BTC',
      amount: tx.vout.reduce((sum: number, o: Json) => sum + (o.scriptpubkey_address === address ? o.value : 0), 0) / 1e8,
      sender: tx.vin[0]?.prevout?.scriptpubkey_address ?? '',
      url: `https://mempool.space/tx/${tx.txid}`,
      created: tx.status.block_time * 1000,
    }));
}

/** A Blockscout explorer: native transfers, plus the listed tokens. Contract-internal transfers are not read. */
async function evm(address: string, api: string, explorer: string, tokens: Record<string, string>, query = ''): Promise<Transfer[]> {
  const base = `${api}/addresses/${address}`;
  const [native, token] = await Promise.all([
    getJson(`${base}/transactions?filter=to${query}`),
    Object.keys(tokens).length ? getJson(`${base}/token-transfers?filter=to&type=ERC-20${query}`) : { items: [] },
  ]);
  const transfer = (row: Json, hash: string, symbol: string, value: string, decimals: number): Transfer => ({
    symbol,
    amount: Number(value) / 10 ** decimals,
    sender: row.from.is_scam ? '' : row.from.hash,
    ens: row.from.ens_domain_name ?? undefined,
    url: `${explorer}/tx/${hash}`,
    created: Date.parse(row.timestamp),
  });
  return [
    ...native.items.filter((row: Json) => row.status === 'ok').map((row: Json) => transfer(row, row.hash, 'ETH', row.value, 18)),
    ...token.items.flatMap((row: Json) => {
      const symbol = tokens[String(row.token.address_hash).toLowerCase()];
      return symbol ? [transfer(row, row.transaction_hash, symbol, row.total.value, Number(row.total.decimals))] : [];
    }),
  ];
}

async function solana(address: string): Promise<Transfer[]> {
  const rpc = async (method: string, params: unknown[]) => {
    const body = await getJson('https://api.mainnet-beta.solana.com', { jsonrpc: '2.0', id: 1, method, params });
    if (body.error) throw new Error(body.error.message);
    return body.result;
  };
  // A token transfer names the wallet's token account, not the wallet, so ask for the history of both.
  const held = await rpc('getTokenAccountsByOwner', [address, { programId: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA' }, { encoding: 'jsonParsed' }]);
  const accounts = [address, ...held.value.filter((a: Json) => SOL_TOKENS[a.account.data.parsed.info.mint]).map((a: Json) => a.pubkey)];
  const signatures = new Map<string, number>();
  for (const account of accounts) {
    for (const s of await rpc('getSignaturesForAddress', [account, { limit: 15 }])) {
      if (!s.err && s.blockTime) signatures.set(s.signature, s.blockTime);
    }
  }

  const transfers: Transfer[] = [];
  // One at a time: the public endpoint is rate limited.
  for (const [signature, time] of [...signatures].sort((a, b) => b[1] - a[1]).slice(0, 15)) {
    const tx = await rpc('getTransaction', [signature, { encoding: 'jsonParsed', maxSupportedTransactionVersion: 1 }]);
    if (!tx) continue;
    const keys: string[] = tx.transaction.message.accountKeys.map((k: Json) => k.pubkey);
    const sender = keys[0]; // the fee payer
    if (sender === address) continue;
    const add = (symbol: string, amount: number) =>
      transfers.push({ symbol, amount, sender, url: `https://solscan.io/tx/${signature}`, created: time * 1000 });

    const index = keys.indexOf(address);
    if (index >= 0) add('SOL', (tx.meta.postBalances[index] - tx.meta.preBalances[index]) / 1e9);
    for (const [mint, symbol] of Object.entries(SOL_TOKENS)) {
      const balance = (rows: Json[]) =>
        rows.reduce((sum, r) => sum + (r.owner === address && r.mint === mint ? Number(r.uiTokenAmount.uiAmountString) : 0), 0);
      add(symbol, balance(tx.meta.postTokenBalances) - balance(tx.meta.preTokenBalances));
    }
  }
  return transfers;
}

function readers(): Record<Wallet['id'], ((address: string) => Promise<Transfer[]>) | undefined> {
  // Robinhood Chain's explorer only answers scripts through Blockscout's keyed API. Without a key it is skipped.
  const key = process.env.BLOCKSCOUT_API_KEY?.trim();
  return {
    btc: bitcoin,
    eth: (a) => evm(a, 'https://eth.blockscout.com/api/v2', 'https://eth.blockscout.com', ETH_TOKENS),
    sol: solana,
    robinhood: key
      ? (a) => evm(a, 'https://api.blockscout.com/4663/api/v2', 'https://robinhoodchain.blockscout.com', {}, `&apikey=${encodeURIComponent(key)}`)
      : undefined,
  };
}

/** Newest first. A chain that can't be read is left out with a warning; the build never fails over it. */
export async function getCryptoTips(): Promise<CryptoTip[]> {
  const read = readers();
  const ignored = new Set([...IGNORED_SENDERS, ...WALLETS.map((w) => w.address)].map((a) => a.toLowerCase()));
  const perWallet = await Promise.all(
    WALLETS.map(async ({ id, address }) => {
      try {
        const transfers = (await read[id]?.(address)) ?? [];
        return transfers
          .filter((t) => t.sender && !ignored.has(t.sender.toLowerCase()) && t.amount >= MINIMUM[t.symbol])
          .map(({ sender, ens, ...t }) => ({ ...t, coin: id, from: ens ?? short(sender) }));
      } catch (error) {
        console.warn(`[crypto-tips] Could not read ${id}: ${error instanceof Error ? error.message : error}`);
        return [];
      }
    }),
  );
  return perWallet.flat().sort((a, b) => b.created - a.created);
}
