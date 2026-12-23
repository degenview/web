export const dataSetup = {
  meta: {
    title: 'Set up MetaTrader 5, Interactive Brokers, Twelve Data',
    description: 'How to chart your MetaTrader 5 broker, Interactive Brokers and Twelve Data in DegenView. A few steps each, with what you need and what you get.',
    breadcrumbHome: 'Home',
    breadcrumbName: 'Data setup',
  },
  hero: {
    eyebrow: 'data setup',
    title: 'Connect your <span class="gradient-text">own market data</span>',
    lead: 'Chart your MetaTrader 5 broker, Interactive Brokers or Twelve Data next to everything else. Each takes a few minutes.',
  },
  labels: {
    need: 'You need',
    get: 'You get',
    docs: 'Read the full guide',
  },
  homeLink: 'Set up MetaTrader 5, Interactive Brokers or Twelve Data',
  metatrader: {
    lead: 'Your broker’s forex, metals, indices and shares, under your broker’s own symbol names.',
    need: 'MetaTrader 5 signed in to an account. A demo account works.',
    get: 'Charts, watchlists, alerts and Pine on your broker’s prices. DegenView only reads and never places orders.',
    steps: [
      'Start MetaTrader 5 and sign in to your account.',
      'On Windows, open <strong class="font-semibold text-fg">Settings ▸ MetaTrader 5</strong> in DegenView and turn on <strong class="font-semibold text-fg">Read MetaTrader 5</strong>.',
      'Open symbol search (⌘K or Ctrl+K) and type a symbol. Your broker’s markets are listed under MetaTrader 5.',
    ],
    note: 'On macOS and Linux, the free <a class="font-medium text-accent-text underline underline-offset-4" href="https://github.com/degenview/mt5-bridge">MT5 Bridge</a> Expert Advisor runs inside the terminal and sends prices to a push source you add in <strong class="font-semibold text-fg">Settings ▸ Data Sources</strong>.',
  },
  ibkr: {
    lead: 'US shares and funds from your own Trader Workstation or IB Gateway.',
    need: 'An Interactive Brokers account, with Trader Workstation or IB Gateway on the same computer.',
    get: 'Real-time prices where your account has the market data subscription, delayed otherwise. Regular session only. No key or password is stored.',
    steps: [
      'Start Trader Workstation or IB Gateway and sign in.',
      'In its settings, open <strong class="font-semibold text-fg">API ▸ Settings</strong> and turn on <strong class="font-semibold text-fg">Enable ActiveX and Socket Clients</strong>. Leave <strong class="font-semibold text-fg">Read-Only API</strong> on.',
      'In DegenView, open <strong class="font-semibold text-fg">Settings ▸ Interactive Brokers</strong> and click <strong class="font-semibold text-fg">Test Connection</strong>. Accept the connection if the program asks.',
      'Search a US stock or ETF, such as AAPL.',
    ],
    note: 'DegenView finds the usual ports (7496, 7497, 4001, 4002) by itself.',
  },
  twelveData: {
    lead: 'US stocks and ETFs, forex pairs, metals and coins with one API key.',
    need: 'A Twelve Data account. The free plan is enough to start.',
    get: 'These markets in search, charts, watchlists, alerts and Pine. Forex and coins have no volume.',
    steps: [
      'Create a Twelve Data account and copy your API key.',
      'In DegenView, open <strong class="font-semibold text-fg">Settings ▸ Twelve Data</strong> and paste it into <strong class="font-semibold text-fg">API Key</strong>.',
      'Click <strong class="font-semibold text-fg">Test Connection</strong>.',
      'Search by name or ticker: apple, eurusd, gold or btc.',
    ],
    note: 'The free plan allows 8 requests a minute and 800 a day. DegenView stays within your plan’s limit, so large watchlists refresh more slowly.',
  },
};
