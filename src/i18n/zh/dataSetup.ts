import type { Dict } from '../en';

export const dataSetup = {
  meta: {
    title: '设置 MetaTrader 5、Interactive Brokers 和 Twelve Data',
    description: '在 DegenView 中查看你的 MetaTrader 5 券商、Interactive Brokers 和 Twelve Data 行情。每项只需几步，并说明所需条件和可获得的内容。',
    breadcrumbHome: '首页',
    breadcrumbName: '数据设置',
  },
  hero: {
    eyebrow: '数据设置',
    title: '接入<span class="gradient-text">你自己的行情数据</span>',
    lead: '把你的 MetaTrader 5 券商、Interactive Brokers 或 Twelve Data 和其他市场放在一起看。每项只需几分钟。',
  },
  labels: {
    need: '你需要',
    get: '你将获得',
    docs: '阅读完整指南',
  },
  homeLink: '设置 MetaTrader 5、Interactive Brokers 或 Twelve Data',
  metatrader: {
    lead: '你的券商提供的外汇、贵金属、指数和股票，沿用券商自己的品种名称。',
    need: '已登录账户的 MetaTrader 5，模拟账户即可。',
    get: '用券商报价查看图表、自选列表、提醒和 Pine。DegenView 只读取数据，从不下单。',
    steps: [
      '启动 MetaTrader 5 并登录你的账户。',
      '在 Windows 上，于 DegenView 中打开 <strong class="font-semibold text-fg">Settings ▸ MetaTrader 5</strong>，开启 <strong class="font-semibold text-fg">Read MetaTrader 5</strong>。',
      '打开品种搜索（⌘K 或 Ctrl+K）并输入品种。券商的市场列在 MetaTrader 5 下。',
    ],
    note: '在 macOS 和 Linux 上，免费的 <a class="font-medium text-accent-text underline underline-offset-4" href="https://github.com/degenview/mt5-bridge">MT5 Bridge</a> Expert Advisor 在终端内运行，把价格发送到你在 <strong class="font-semibold text-fg">Settings ▸ Data Sources</strong> 中添加的推送数据源。',
  },
  ibkr: {
    lead: '来自你自己的 Trader Workstation 或 IB Gateway 的美股和基金。',
    need: 'Interactive Brokers 账户，并在同一台电脑上运行 Trader Workstation 或 IB Gateway。',
    get: '账户订阅了行情数据时为实时价格，否则为延迟价格。仅常规交易时段。不保存任何密钥或密码。',
    steps: [
      '启动 Trader Workstation 或 IB Gateway 并登录。',
      '在其设置中打开 <strong class="font-semibold text-fg">API ▸ Settings</strong>，开启 <strong class="font-semibold text-fg">Enable ActiveX and Socket Clients</strong>。保持 <strong class="font-semibold text-fg">Read-Only API</strong> 开启。',
      '在 DegenView 中打开 <strong class="font-semibold text-fg">Settings ▸ Interactive Brokers</strong>，点击 <strong class="font-semibold text-fg">Test Connection</strong>。如程序询问，请接受连接。',
      '搜索一只美股或 ETF，例如 AAPL。',
    ],
    note: 'DegenView 会自动查找常用端口（7496、7497、4001、4002）。',
  },
  twelveData: {
    lead: '一个 API 密钥即可使用美股和 ETF、外汇货币对、贵金属和加密货币。',
    need: '一个 Twelve Data 账户。免费套餐即可起步。',
    get: '这些市场会出现在搜索、图表、自选列表、提醒和 Pine 中。外汇和加密货币没有成交量。',
    steps: [
      '注册 Twelve Data 账户并复制你的 API 密钥。',
      '在 DegenView 中打开 <strong class="font-semibold text-fg">Settings ▸ Twelve Data</strong>，粘贴到 <strong class="font-semibold text-fg">API Key</strong>。',
      '点击 <strong class="font-semibold text-fg">Test Connection</strong>。',
      '按名称或代码搜索：apple、eurusd、gold 或 btc。',
    ],
    note: '免费套餐每分钟 8 次、每天 800 次请求。DegenView 会控制在你的套餐限额内，因此较大的自选列表刷新较慢。',
  },
} satisfies Dict['dataSetup'];
