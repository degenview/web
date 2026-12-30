import type { Dict } from '../en';

export const dataSetup = {
  meta: {
    title: 'MetaTrader 5, Interactive Brokers और Twelve Data सेटअप',
    description: 'DegenView में अपने MetaTrader 5 ब्रोकर, Interactive Brokers और Twelve Data के चार्ट कैसे देखें: कुछ आसान स्टेप, क्या चाहिए और क्या मिलेगा।',
    breadcrumbHome: 'होम',
    breadcrumbName: 'डेटा सेटअप',
  },
  hero: {
    eyebrow: 'डेटा सेटअप',
    title: 'अपना <span class="gradient-text">मार्केट डेटा जोड़ें</span>',
    lead: 'अपने MetaTrader 5 ब्रोकर, Interactive Brokers या Twelve Data को बाकी सब के साथ चार्ट करें। हर एक में बस कुछ मिनट लगते हैं।',
  },
  labels: {
    need: 'आपको चाहिए',
    get: 'आपको मिलेगा',
    docs: 'पूरी गाइड पढ़ें',
  },
  homeLink: 'MetaTrader 5, Interactive Brokers या Twelve Data सेटअप करें',
  metatrader: {
    lead: 'आपके ब्रोकर के फ़ॉरेक्स, धातु, इंडेक्स और शेयर, ब्रोकर के अपने सिंबल नामों के साथ।',
    need: 'किसी अकाउंट में साइन इन किया हुआ MetaTrader 5। डेमो अकाउंट भी चलेगा।',
    get: 'आपके ब्रोकर की कीमतों पर चार्ट, वॉचलिस्ट, अलर्ट और Pine। DegenView सिर्फ़ पढ़ता है, कभी ऑर्डर नहीं लगाता।',
    steps: [
      'MetaTrader 5 शुरू करें और अपने अकाउंट में साइन इन करें।',
      'Windows पर DegenView में <strong class="font-semibold text-fg">Settings ▸ MetaTrader 5</strong> खोलें और <strong class="font-semibold text-fg">Read MetaTrader 5</strong> चालू करें।',
      'सिंबल सर्च (⌘K या Ctrl+K) खोलें और कोई सिंबल लिखें। आपके ब्रोकर के मार्केट MetaTrader 5 के नीचे दिखते हैं।',
    ],
    note: 'macOS और Linux पर मुफ़्त <a class="font-medium text-accent-text underline underline-offset-4" href="https://github.com/degenview/mt5-bridge">MT5 Bridge</a> Expert Advisor टर्मिनल के अंदर चलता है और कीमतें उस push source को भेजता है जिसे आप <strong class="font-semibold text-fg">Settings ▸ Data Sources</strong> में जोड़ते हैं।',
  },
  ibkr: {
    lead: 'आपके अपने Trader Workstation या IB Gateway से अमेरिकी शेयर और फंड।',
    need: 'Interactive Brokers अकाउंट, और उसी कंप्यूटर पर Trader Workstation या IB Gateway।',
    get: 'अकाउंट में मार्केट डेटा सब्सक्रिप्शन हो तो रियल-टाइम कीमतें, वरना देरी से। सिर्फ़ रेगुलर सेशन। कोई कुंजी या पासवर्ड सेव नहीं होता।',
    steps: [
      'Trader Workstation या IB Gateway शुरू करें और साइन इन करें।',
      'उसकी सेटिंग में <strong class="font-semibold text-fg">API ▸ Settings</strong> खोलें और <strong class="font-semibold text-fg">Enable ActiveX and Socket Clients</strong> चालू करें। <strong class="font-semibold text-fg">Read-Only API</strong> चालू रहने दें।',
      'DegenView में <strong class="font-semibold text-fg">Settings ▸ Interactive Brokers</strong> खोलें और <strong class="font-semibold text-fg">Test Connection</strong> दबाएँ। प्रोग्राम पूछे तो कनेक्शन स्वीकार करें।',
      'कोई अमेरिकी शेयर या ETF खोजें, जैसे AAPL।',
    ],
    note: 'DegenView आम पोर्ट (7496, 7497, 4001, 4002) खुद ढूँढ लेता है।',
  },
  twelveData: {
    lead: 'एक API कुंजी से अमेरिकी शेयर और ETF, फ़ॉरेक्स जोड़े, धातु और कॉइन।',
    need: 'Twelve Data अकाउंट। शुरू करने के लिए मुफ़्त प्लान काफ़ी है।',
    get: 'ये मार्केट सर्च, चार्ट, वॉचलिस्ट, अलर्ट और Pine में। फ़ॉरेक्स और कॉइन में वॉल्यूम नहीं होता।',
    steps: [
      'Twelve Data अकाउंट बनाएँ और अपनी API कुंजी कॉपी करें।',
      'DegenView में <strong class="font-semibold text-fg">Settings ▸ Twelve Data</strong> खोलें और उसे <strong class="font-semibold text-fg">API Key</strong> में पेस्ट करें।',
      '<strong class="font-semibold text-fg">Test Connection</strong> दबाएँ।',
      'नाम या टिकर से खोजें: apple, eurusd, gold या btc।',
    ],
    note: 'मुफ़्त प्लान में हर मिनट 8 और हर दिन 800 रिक्वेस्ट मिलती हैं। DegenView आपके प्लान की सीमा में रहता है, इसलिए बड़ी वॉचलिस्ट धीरे अपडेट होती हैं।',
  },
} satisfies Dict['dataSetup'];
