import type { Dict } from '../en';

export const dataSetup = {
  meta: {
    title: 'Configura MetaTrader 5, Interactive Brokers y Twelve Data',
    description: 'Cómo ver en DegenView tu bróker de MetaTrader 5, Interactive Brokers y Twelve Data. Pocos pasos cada uno, con lo que necesitas y lo que obtienes.',
    breadcrumbHome: 'Inicio',
    breadcrumbName: 'Configurar datos',
  },
  hero: {
    eyebrow: 'configurar datos',
    title: 'Conecta tus <span class="gradient-text">propios datos de mercado</span>',
    lead: 'Grafica tu bróker de MetaTrader 5, Interactive Brokers o Twelve Data junto a todo lo demás. Cada uno lleva unos minutos.',
  },
  labels: {
    need: 'Necesitas',
    get: 'Obtienes',
    docs: 'Lee la guía completa',
  },
  homeLink: 'Configura MetaTrader 5, Interactive Brokers o Twelve Data',
  metatrader: {
    lead: 'Divisas, metales, índices y acciones de tu bróker, con sus propios nombres de símbolo.',
    need: 'MetaTrader 5 con la sesión iniciada en una cuenta. Sirve una cuenta demo.',
    get: 'Gráficos, listas de seguimiento, alertas y Pine con los precios de tu bróker. DegenView solo lee y nunca envía órdenes.',
    steps: [
      'Abre MetaTrader 5 e inicia sesión en tu cuenta.',
      'En Windows, abre <strong class="font-semibold text-fg">Settings ▸ MetaTrader 5</strong> en DegenView y activa <strong class="font-semibold text-fg">Read MetaTrader 5</strong>.',
      'Abre la búsqueda de símbolos (⌘K o Ctrl+K) y escribe un símbolo. Los mercados de tu bróker aparecen en MetaTrader 5.',
    ],
    note: 'En macOS y Linux, el Expert Advisor gratuito <a class="font-medium text-accent-text underline underline-offset-4" href="https://github.com/degenview/mt5-bridge">MT5 Bridge</a> se ejecuta dentro del terminal y envía los precios a una fuente push que añades en <strong class="font-semibold text-fg">Settings ▸ Data Sources</strong>.',
  },
  ibkr: {
    lead: 'Acciones y fondos de EE. UU. desde tu propio Trader Workstation o IB Gateway.',
    need: 'Una cuenta de Interactive Brokers, con Trader Workstation o IB Gateway en el mismo ordenador.',
    get: 'Precios en tiempo real si tu cuenta tiene la suscripción de datos; si no, con retraso. Solo sesión regular. No se guarda ninguna clave ni contraseña.',
    steps: [
      'Abre Trader Workstation o IB Gateway e inicia sesión.',
      'En sus ajustes, abre <strong class="font-semibold text-fg">API ▸ Settings</strong> y activa <strong class="font-semibold text-fg">Enable ActiveX and Socket Clients</strong>. Deja <strong class="font-semibold text-fg">Read-Only API</strong> activado.',
      'En DegenView, abre <strong class="font-semibold text-fg">Settings ▸ Interactive Brokers</strong> y pulsa <strong class="font-semibold text-fg">Test Connection</strong>. Acepta la conexión si el programa lo pide.',
      'Busca una acción o ETF de EE. UU., como AAPL.',
    ],
    note: 'DegenView encuentra solo los puertos habituales (7496, 7497, 4001, 4002).',
  },
  twelveData: {
    lead: 'Acciones y ETF de EE. UU., pares de divisas, metales y monedas cripto con una clave de API.',
    need: 'Una cuenta de Twelve Data. El plan gratuito basta para empezar.',
    get: 'Estos mercados en la búsqueda, gráficos, listas, alertas y Pine. Las divisas y las cripto no tienen volumen.',
    steps: [
      'Crea una cuenta de Twelve Data y copia tu clave de API.',
      'En DegenView, abre <strong class="font-semibold text-fg">Settings ▸ Twelve Data</strong> y pégala en <strong class="font-semibold text-fg">API Key</strong>.',
      'Pulsa <strong class="font-semibold text-fg">Test Connection</strong>.',
      'Busca por nombre o ticker: apple, eurusd, gold o btc.',
    ],
    note: 'El plan gratuito permite 8 peticiones por minuto y 800 al día. DegenView respeta el límite de tu plan, así que las listas grandes se actualizan más despacio.',
  },
} satisfies Dict['dataSetup'];
