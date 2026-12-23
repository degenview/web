import type { Dict } from '../en';

export const support: Dict['support'] = {
  meta: {
    title: 'DegenView को सपोर्ट करें – फ़्री और ओपन सोर्स',
    description:
      'DegenView फ़्री और ओपन सोर्स है, और इसे एक अकेला इंसान बनाता है। कॉफ़ी पिलाएँ, क्रिप्टो भेजें, प्रोजेक्ट को स्टार करें या दूसरों को बताएँ।',
  },
  breadcrumbs: { home: 'होम', support: 'सहयोग' },

  hero: {
    eyebrow: 'सहयोग',
    title: 'इसे <span class="gradient-text">फ़्री</span> रखें',
    lead: 'न विज्ञापन, न पेवॉल, और पीछे सिर्फ़ एक इंसान। अगर DegenView आपकी स्क्रीन पर जगह बना पाया है, तो इसे चलते रहने में ऐसे मदद करें।',
    star: 'GitHub पर स्टार करें',
    note: 'कोई दबाव नहीं। DegenView इस्तेमाल करना ही मदद है, और सब कुछ हर हाल में फ़्री रहेगा।',
  },

  chipIn: {
    eyebrow: 'योगदान दें',
    title: 'काम को दें <span class="gradient-text">ईंधन</span>',
    lead: 'आपका सहयोग सीधे मेंटेनर तक जाता है और DegenView के लिए ज़्यादा समय बनता है। कोई भी रक़म स्वागत योग्य है, किसी की अपेक्षा नहीं।',
    coffee: {
      tag: 'कोई भी रक़म',
      title: 'मुझे एक कॉफ़ी पिलाएँ',
      body: 'शुक्रिया कहने का सबसे तेज़ तरीक़ा: Buy Me a Coffee से एक बार की कॉफ़ी, बस एक मिनट में।',
    },
    crypto: {
      tag: 'On-chain',
      title: 'क्रिप्टो भेजें',
      body: 'वॉलेट से भेजना पसंद है? एड्रेस कॉपी करें और सीधे भेजें। बीच में कोई नहीं, नेटवर्क की फ़ीस के सिवा कोई शुल्क नहीं।',
      button: 'एड्रेस देखें',
    },
  },

  supporters: {
    title: 'हाल के <span class="gradient-text">समर्थक</span>',
    lead: 'योगदान देने और DegenView को मुफ़्त बनाए रखने में मदद करने के लिए धन्यवाद।',
    anonymous: 'गुमनाम समर्थक',
  },

  crypto: {
    eyebrow: 'क्रिप्टो',
    title: 'ऑन-चेन <span class="gradient-text">शुक्रिया</span>',
    lead: 'नेटवर्क चुनें, फिर कोड स्कैन करें या एड्रेस कॉपी करें। ग़लत नेटवर्क पर भेजे गए फ़ंड वापस नहीं मिल सकते, इसलिए भेजने से पहले जाँच लें।',
    list: 'क्रिप्टो एड्रेस',
    copy: 'एड्रेस कॉपी करें',
    copyAria: '{name} एड्रेस कॉपी करें',
    copied: 'कॉपी हो गया',
    copyFailed: '⌘/Ctrl+C दबाएँ',
    network: '{ticker} सिर्फ़ {network} नेटवर्क पर भेजें।',
    networkLines: {
      eth: '{ticker} या कोई भी token {network} या layer 2 पर भेजें।',
      sol: '{ticker} या कोई भी दूसरा token {network} नेटवर्क पर भेजें।',
      robinhood: '{ticker} या कोई भी दूसरा token {network} नेटवर्क पर भेजें।',
    },
    addressLabel: '{name} एड्रेस',
    /** Label of the name an exchange asks for when the donor withdraws to the address. The name itself is `RECIPIENT`. */
    recipientLabel: 'प्राप्तकर्ता',
    /** The name is folded away: these label the toggle in its closed and open state. */
    recipientShow: 'दिखाएँ',
    recipientHide: 'छिपाएँ',
    /** Why the name is shown: exchanges (EU travel rule) ask the donor for the beneficiary's name. */
    recipientNote: 'एक्सचेंज पूछते हैं कि निकासी किसके लिए है। यह नाम ठीक वैसे ही दर्ज करें जैसा यहाँ दिखता है।',
    safety: 'एड्रेस सिर्फ़ इसी पेज से कॉपी करें, और पेस्ट करने के बाद पहले और आख़िरी अक्षर मिलाकर देखें।',
    choose: 'नेटवर्क चुनें',
    scan: 'अपने वॉलेट ऐप से स्कैन करें',
    qrAlt: '{name} एड्रेस का QR कोड',
    notes: {
      eth: 'Base, Arbitrum, Optimism जैसे layer 2 भी चलते हैं। USDC, USDT और दूसरे token इन सभी पर इसी एड्रेस पर पहुँचते हैं। Robinhood Chain के लिए उसका अपना एड्रेस इस्तेमाल करें।',
      sol: 'USDC, USDT और दूसरे SPL token इसी एड्रेस पर पहुँचते हैं।',
      robinhood: 'token इसी एड्रेस पर पहुँचते हैं। Ethereum या किसी और layer 2 के लिए Ethereum एड्रेस इस्तेमाल करें।',
    },
  },

  free: {
    eyebrow: 'मुफ़्त तरीक़े',
    title: 'वॉलेट नहीं है? <span class="gradient-text">कोई बात नहीं</span>',
    lead: 'ये भी उतनी ही मदद करते हैं, और हर एक में लगभग एक मिनट लगता है।',
    badge: 'फ़्री',
    star: {
      title: 'प्रोजेक्ट को स्टार करें',
      body: 'लोग ओपन सोर्स प्रोजेक्ट स्टार देखकर ही खोजते हैं। एक क्लिक से और ट्रेडर DegenView तक पहुँचते हैं।',
      button: 'GitHub पर स्टार करें',
      count: '{count} स्टार',
    },
    share: {
      title: 'दूसरों को बताएँ',
      body: 'किसी ट्रेडर दोस्त को बताएँ, स्क्रीनशॉट पोस्ट करें, या «फ़्री TradingView विकल्प?» वाले थ्रेड में जवाब दें। कम्युनिटी Reddit पर मिलती है।',
      x: 'X पर शेयर करें',
      /** Pre-filled post text. The page URL is appended by X. */
      xText: 'DegenView: आपके डेस्कटॉप के लिए फ़्री और ओपन सोर्स TradingView विकल्प।',
    },
    feedback: {
      title: 'बग बताएँ, आइडिया शेयर करें',
      body: 'आपका बताया हर बग सबके लिए ठीक होता है। बताएँ कि क्या अटका, या आगे क्या देखना चाहेंगे।',
      button: 'Issue खोलें',
    },
    contribute: {
      title: 'योगदान करें',
      body: 'कोड, डॉक्स या अनुवाद। DegenView छह भाषाओं में है, और मूल भाषा बोलने वालों के सुधारों का बहुत स्वागत है।',
      code: 'सोर्स कोड',
      translations: 'अनुवाद',
      docs: 'डॉक्स',
    },
  },

  good: {
    eyebrow: 'जानने लायक़',
    title: 'छोटे <span class="gradient-text">अक्षरों</span> में',
    items: [
      { claim: 'कुछ भी लॉक नहीं', text: 'हर फ़ीचर सबके लिए फ़्री है। सहयोग एक धन्यवाद है, ख़रीद नहीं, और इससे कुछ अनलॉक नहीं होता।' },
      { claim: 'मेंटेनर तक जाता है', text: 'आपका सहयोग DegenView को बनाने, टेस्ट करने और सँभालने में लगने वाले समय का ख़र्च उठाता है, एक अकेले इंसान का समय।' },
      { claim: 'हमेशा फ़्री', text: 'DegenView GPL-3.0 के तहत ओपन सोर्स है। न विज्ञापन, न पेवॉल, अभी भी और आगे भी।' },
    ],
  },

  cta: {
    title: 'आपका <span class="gradient-text">धन्यवाद</span>',
    lead: 'आप सहयोग दें, रेपो को स्टार करें या बस इस्तेमाल करें: यह आपकी वजह से ही है।',
  },
};
