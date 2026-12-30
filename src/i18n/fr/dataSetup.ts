import type { Dict } from '../en';

export const dataSetup = {
  meta: {
    title: 'Configurer MetaTrader 5, Interactive Brokers et Twelve Data',
    description: 'Affichez votre courtier MetaTrader 5, Interactive Brokers et Twelve Data dans DegenView. Quelques étapes chacun, avec les prérequis et le résultat.',
    breadcrumbHome: 'Accueil',
    breadcrumbName: 'Configurer les données',
  },
  hero: {
    eyebrow: 'configurer les données',
    title: 'Connectez vos <span class="gradient-text">propres données de marché</span>',
    lead: 'Affichez votre courtier MetaTrader\u00a05, Interactive Brokers ou Twelve Data à côté du reste. Comptez quelques minutes pour chacun.',
  },
  labels: {
    need: 'Il vous faut',
    get: 'Vous obtenez',
    docs: 'Lire le guide complet',
  },
  homeLink: 'Configurer MetaTrader 5, Interactive Brokers ou Twelve Data',
  metatrader: {
    lead: 'Les devises, métaux, indices et actions de votre courtier, sous ses propres noms de symboles.',
    need: 'MetaTrader 5 connecté à un compte. Un compte de démonstration convient.',
    get: 'Graphiques, listes de suivi, alertes et Pine avec les prix de votre courtier. DegenView ne fait que lire et ne passe jamais d’ordre.',
    steps: [
      'Lancez MetaTrader 5 et connectez-vous à votre compte.',
      'Sous Windows, ouvrez <strong class="font-semibold text-fg">Settings ▸ MetaTrader 5</strong> dans DegenView et activez <strong class="font-semibold text-fg">Read MetaTrader 5</strong>.',
      'Ouvrez la recherche de symboles (⌘K ou Ctrl+K) et tapez un symbole. Les marchés de votre courtier sont listés sous MetaTrader 5.',
    ],
    note: 'Sous macOS et Linux, l’Expert Advisor gratuit <a class="font-medium text-accent-text underline underline-offset-4" href="https://github.com/degenview/mt5-bridge">MT5 Bridge</a> s’exécute dans le terminal et envoie les prix à une source push que vous ajoutez dans <strong class="font-semibold text-fg">Settings ▸ Data Sources</strong>.',
  },
  ibkr: {
    lead: 'Les actions et fonds américains de votre propre Trader Workstation ou IB Gateway.',
    need: 'Un compte Interactive Brokers, avec Trader Workstation ou IB Gateway sur le même ordinateur.',
    get: 'Des prix en temps réel si votre compte a l’abonnement aux données, différés sinon. Séance régulière uniquement. Aucune clé ni mot de passe n’est conservé.',
    steps: [
      'Lancez Trader Workstation ou IB Gateway et connectez-vous.',
      'Dans ses réglages, ouvrez <strong class="font-semibold text-fg">API ▸ Settings</strong> et activez <strong class="font-semibold text-fg">Enable ActiveX and Socket Clients</strong>. Laissez <strong class="font-semibold text-fg">Read-Only API</strong> activé.',
      'Dans DegenView, ouvrez <strong class="font-semibold text-fg">Settings ▸ Interactive Brokers</strong> et cliquez sur <strong class="font-semibold text-fg">Test Connection</strong>. Acceptez la connexion si le programme le demande.',
      'Cherchez une action ou un ETF américain, par exemple AAPL.',
    ],
    note: 'DegenView trouve seul les ports habituels (7496, 7497, 4001, 4002).',
  },
  twelveData: {
    lead: 'Actions et ETF américains, paires de devises, métaux et cryptos avec une seule clé API.',
    need: 'Un compte Twelve Data. L’offre gratuite suffit pour commencer.',
    get: 'Ces marchés dans la recherche, les graphiques, les listes, les alertes et Pine. Les devises et les cryptos n’ont pas de volume.',
    steps: [
      'Créez un compte Twelve Data et copiez votre clé API.',
      'Dans DegenView, ouvrez <strong class="font-semibold text-fg">Settings ▸ Twelve Data</strong> et collez-la dans <strong class="font-semibold text-fg">API Key</strong>.',
      'Cliquez sur <strong class="font-semibold text-fg">Test Connection</strong>.',
      'Cherchez par nom ou par code\u00a0: apple, eurusd, gold ou btc.',
    ],
    note: 'L’offre gratuite permet 8 requêtes par minute et 800 par jour. DegenView respecte la limite de votre offre, les grandes listes s’actualisent donc plus lentement.',
  },
} satisfies Dict['dataSetup'];
