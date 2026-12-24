import type { Dict } from '../en';

export const dataSetup = {
  meta: {
    title: 'MetaTrader 5, Interactive Brokers, Twelve Data einrichten',
    description: 'So zeigst du deinen MetaTrader-5-Broker, Interactive Brokers und Twelve Data in DegenView. Je ein paar Schritte, mit Voraussetzungen und Ergebnis.',
    breadcrumbHome: 'Start',
    breadcrumbName: 'Daten einrichten',
  },
  hero: {
    eyebrow: 'daten einrichten',
    title: 'Verbinde deine <span class="gradient-text">eigenen Marktdaten</span>',
    lead: 'Zeige deinen MetaTrader-5-Broker, Interactive Brokers oder Twelve Data neben allem anderen. Jedes dauert nur wenige Minuten.',
  },
  labels: {
    need: 'Du brauchst',
    get: 'Du bekommst',
    docs: 'Die ganze Anleitung lesen',
  },
  homeLink: 'MetaTrader 5, Interactive Brokers oder Twelve Data einrichten',
  metatrader: {
    lead: 'Devisen, Metalle, Indizes und Aktien deines Brokers, unter seinen eigenen Symbolnamen.',
    need: 'MetaTrader 5, bei einem Konto angemeldet. Ein Demokonto genügt.',
    get: 'Charts, Watchlists, Alarme und Pine mit den Kursen deines Brokers. DegenView liest nur und platziert nie Orders.',
    steps: [
      'Starte MetaTrader 5 und melde dich bei deinem Konto an.',
      'Öffne unter Windows in DegenView <strong class="font-semibold text-fg">Settings ▸ MetaTrader 5</strong> und schalte <strong class="font-semibold text-fg">Read MetaTrader 5</strong> ein.',
      'Öffne die Symbolsuche (⌘K oder Ctrl+K) und tippe ein Symbol. Die Märkte deines Brokers stehen unter MetaTrader 5.',
    ],
    note: 'Unter macOS und Linux läuft der kostenlose Expert Advisor <a class="font-medium text-accent-text underline underline-offset-4" href="https://github.com/degenview/mt5-bridge">MT5 Bridge</a> im Terminal und sendet die Kurse an eine Push-Quelle, die du unter <strong class="font-semibold text-fg">Settings ▸ Data Sources</strong> anlegst.',
  },
  ibkr: {
    lead: 'US-Aktien und -Fonds aus deiner eigenen Trader Workstation oder dem IB Gateway.',
    need: 'Ein Interactive-Brokers-Konto, mit Trader Workstation oder IB Gateway auf demselben Rechner.',
    get: 'Echtzeitkurse, wenn dein Konto das Marktdaten-Abo hat, sonst verzögert. Nur reguläre Handelszeit. Es wird kein Schlüssel und kein Passwort gespeichert.',
    steps: [
      'Starte Trader Workstation oder IB Gateway und melde dich an.',
      'Öffne in den Einstellungen <strong class="font-semibold text-fg">API ▸ Settings</strong> und schalte <strong class="font-semibold text-fg">Enable ActiveX and Socket Clients</strong> ein. Lass <strong class="font-semibold text-fg">Read-Only API</strong> eingeschaltet.',
      'Öffne in DegenView <strong class="font-semibold text-fg">Settings ▸ Interactive Brokers</strong> und klicke auf <strong class="font-semibold text-fg">Test Connection</strong>. Bestätige die Verbindung, falls das Programm fragt.',
      'Suche eine US-Aktie oder einen ETF, zum Beispiel AAPL.',
    ],
    note: 'DegenView findet die üblichen Ports (7496, 7497, 4001, 4002) selbst.',
  },
  twelveData: {
    lead: 'US-Aktien und ETFs, Devisenpaare, Metalle und Coins mit einem API-Schlüssel.',
    need: 'Ein Twelve-Data-Konto. Der kostenlose Tarif reicht für den Anfang.',
    get: 'Diese Märkte in Suche, Charts, Watchlists, Alarmen und Pine. Devisen und Coins haben kein Volumen.',
    steps: [
      'Lege ein Twelve-Data-Konto an und kopiere deinen API-Schlüssel.',
      'Öffne in DegenView <strong class="font-semibold text-fg">Settings ▸ Twelve Data</strong> und füge ihn bei <strong class="font-semibold text-fg">API Key</strong> ein.',
      'Klicke auf <strong class="font-semibold text-fg">Test Connection</strong>.',
      'Suche nach Name oder Ticker: apple, eurusd, gold oder btc.',
    ],
    note: 'Der kostenlose Tarif erlaubt 8 Anfragen pro Minute und 800 pro Tag. DegenView bleibt innerhalb deines Limits, große Watchlists aktualisieren sich deshalb langsamer.',
  },
} satisfies Dict['dataSetup'];
