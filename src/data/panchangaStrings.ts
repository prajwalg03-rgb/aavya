import type { Localized } from './types';

/** Turns three matching lists into one, so names stay easy to compare across languages. */
function zip(en: string, kn: string, hi: string): Localized[] {
  const [e, k, h] = [en, kn, hi].map((list) => list.trim().split(/\s*,\s*/));
  return e.map((name, i) => ({ kn: k[i], hi: h[i], en: name }));
}

/** Sunday first. */
export const weekdays = zip(
  'Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday',
  'ಭಾನುವಾರ, ಸೋಮವಾರ, ಮಂಗಳವಾರ, ಬುಧವಾರ, ಗುರುವಾರ, ಶುಕ್ರವಾರ, ಶನಿವಾರ',
  'रविवार, सोमवार, मंगलवार, बुधवार, गुरुवार, शुक्रवार, शनिवार',
);

export const calendarMonths = zip(
  'January, February, March, April, May, June, July, August, September, October, November, December',
  'ಜನವರಿ, ಫೆಬ್ರವರಿ, ಮಾರ್ಚ್, ಏಪ್ರಿಲ್, ಮೇ, ಜೂನ್, ಜುಲೈ, ಆಗಸ್ಟ್, ಸೆಪ್ಟೆಂಬರ್, ಅಕ್ಟೋಬರ್, ನವೆಂಬರ್, ಡಿಸೆಂಬರ್',
  'जनवरी, फ़रवरी, मार्च, अप्रैल, मई, जून, जुलाई, अगस्त, सितंबर, अक्टूबर, नवंबर, दिसंबर',
);

/** Lunar months. The English spellings match those in festivals.ts. */
export const lunarMonths = zip(
  'Chaitra, Vaishakha, Jyeshtha, Ashadha, Shravana, Bhadrapada, Ashvayuja, Karthika, Margashira, Pushya, Magha, Phalguna',
  'ಚೈತ್ರ, ವೈಶಾಖ, ಜ್ಯೇಷ್ಠ, ಆಷಾಢ, ಶ್ರಾವಣ, ಭಾದ್ರಪದ, ಆಶ್ವಯುಜ, ಕಾರ್ತಿಕ, ಮಾರ್ಗಶಿರ, ಪುಷ್ಯ, ಮಾಘ, ಫಾಲ್ಗುಣ',
  'चैत्र, वैशाख, ज्येष्ठ, आषाढ़, श्रावण, भाद्रपद, आश्विन, कार्तिक, मार्गशीर्ष, पौष, माघ, फाल्गुन',
);

/** The fourteen shared by both halves of the month, then full moon and new moon. */
const tithis = zip(
  'Padya, Bidige, Tadige, Chaturthi, Panchami, Shashti, Saptami, Ashtami, Navami, Dashami, Ekadashi, Dwadashi, Trayodashi, Chaturdashi, Hunnime, Amavasya',
  'ಪಾಡ್ಯ, ಬಿದಿಗೆ, ತದಿಗೆ, ಚತುರ್ಥಿ, ಪಂಚಮಿ, ಷಷ್ಠಿ, ಸಪ್ತಮಿ, ಅಷ್ಟಮಿ, ನವಮಿ, ದಶಮಿ, ಏಕಾದಶಿ, ದ್ವಾದಶಿ, ತ್ರಯೋದಶಿ, ಚತುರ್ದಶಿ, ಹುಣ್ಣಿಮೆ, ಅಮಾವಾಸ್ಯೆ',
  'प्रतिपदा, द्वितीया, तृतीया, चतुर्थी, पंचमी, षष्ठी, सप्तमी, अष्टमी, नवमी, दशमी, एकादशी, द्वादशी, त्रयोदशी, चतुर्दशी, पूर्णिमा, अमावस्या',
);

/** `index` runs from 0 to 29, starting at the day after new moon. */
export function tithiLabel(index: number): Localized {
  if (index === 29) return tithis[15];
  return index === 14 ? tithis[14] : tithis[index % 15];
}

export const nakshatras = zip(
  'Ashwini, Bharani, Krittika, Rohini, Mrigashira, Ardra, Punarvasu, Pushya, Ashlesha, Magha, Purva Phalguni, Uttara Phalguni, Hasta, Chitra, Swati, Vishakha, Anuradha, Jyeshtha, Mula, Purvashadha, Uttarashadha, Shravana, Dhanishta, Shatabhisha, Purva Bhadrapada, Uttara Bhadrapada, Revati',
  'ಅಶ್ವಿನಿ, ಭರಣಿ, ಕೃತ್ತಿಕಾ, ರೋಹಿಣಿ, ಮೃಗಶಿರ, ಆರಿದ್ರಾ, ಪುನರ್ವಸು, ಪುಷ್ಯ, ಆಶ್ಲೇಷ, ಮಖಾ, ಪುಬ್ಬ, ಉತ್ತರ, ಹಸ್ತ, ಚಿತ್ತಾ, ಸ್ವಾತಿ, ವಿಶಾಖ, ಅನುರಾಧ, ಜ್ಯೇಷ್ಠ, ಮೂಲ, ಪೂರ್ವಾಷಾಢ, ಉತ್ತರಾಷಾಢ, ಶ್ರವಣ, ಧನಿಷ್ಠ, ಶತಭಿಷ, ಪೂರ್ವಾಭಾದ್ರ, ಉತ್ತರಾಭಾದ್ರ, ರೇವತಿ',
  'अश्विनी, भरणी, कृत्तिका, रोहिणी, मृगशिरा, आर्द्रा, पुनर्वसु, पुष्य, आश्लेषा, मघा, पूर्वा फाल्गुनी, उत्तरा फाल्गुनी, हस्त, चित्रा, स्वाति, विशाखा, अनुराधा, ज्येष्ठा, मूल, पूर्वाषाढ़ा, उत्तराषाढ़ा, श्रवण, धनिष्ठा, शतभिषा, पूर्वा भाद्रपद, उत्तरा भाद्रपद, रेवती',
);

export const yogas = zip(
  'Vishkambha, Priti, Ayushman, Saubhagya, Shobhana, Atiganda, Sukarma, Dhriti, Shula, Ganda, Vriddhi, Dhruva, Vyaghata, Harshana, Vajra, Siddhi, Vyatipata, Variyan, Parigha, Shiva, Siddha, Sadhya, Shubha, Shukla, Brahma, Indra, Vaidhriti',
  'ವಿಷ್ಕಂಭ, ಪ್ರೀತಿ, ಆಯುಷ್ಮಾನ್, ಸೌಭಾಗ್ಯ, ಶೋಭನ, ಅತಿಗಂಡ, ಸುಕರ್ಮ, ಧೃತಿ, ಶೂಲ, ಗಂಡ, ವೃದ್ಧಿ, ಧ್ರುವ, ವ್ಯಾಘಾತ, ಹರ್ಷಣ, ವಜ್ರ, ಸಿದ್ಧಿ, ವ್ಯತೀಪಾತ, ವರೀಯಾನ್, ಪರಿಘ, ಶಿವ, ಸಿದ್ಧ, ಸಾಧ್ಯ, ಶುಭ, ಶುಕ್ಲ, ಬ್ರಹ್ಮ, ಐಂದ್ರ, ವೈಧೃತಿ',
  'विष्कम्भ, प्रीति, आयुष्मान, सौभाग्य, शोभन, अतिगण्ड, सुकर्मा, धृति, शूल, गण्ड, वृद्धि, ध्रुव, व्याघात, हर्षण, वज्र, सिद्धि, व्यतीपात, वरीयान, परिघ, शिव, सिद्ध, साध्य, शुभ, शुक्ल, ब्रह्म, इन्द्र, वैधृति',
);

/** Seven that repeat through the month, then the four that come once. */
const karanas = zip(
  'Bava, Balava, Kaulava, Taitila, Gara, Vanija, Vishti, Shakuni, Chatushpada, Naga, Kimstughna',
  'ಬವ, ಬಾಲವ, ಕೌಲವ, ತೈತಿಲ, ಗರ, ವಣಿಜ, ವಿಷ್ಟಿ, ಶಕುನಿ, ಚತುಷ್ಪಾದ, ನಾಗ, ಕಿಂಸ್ತುಘ್ನ',
  'बव, बालव, कौलव, तैतिल, गर, वणिज, विष्टि, शकुनि, चतुष्पाद, नाग, किंस्तुघ्न',
);

/** `index` counts half tithis from new moon, 0 to 59. */
export function karanaLabel(index: number): Localized {
  if (index === 0) return karanas[10];
  return index > 56 ? karanas[index - 50] : karanas[(index - 1) % 7];
}

export const panchangaStrings = {
  tab: { kn: 'ಪಂಚಾಂಗ', hi: 'पंचांग', en: 'Panchanga' },
  todayTab: { kn: 'ಇಂದು', hi: 'आज', en: 'Today' },
  today: { kn: 'ಇಂದಿನ ಪಂಚಾಂಗ', hi: 'आज का पंचांग', en: 'Today’s Panchanga' },
  backToToday: { kn: 'ಇಂದಿಗೆ ಹಿಂತಿರುಗಿ', hi: 'आज पर लौटें', en: 'Back to today' },
  previousDay: { kn: 'ಹಿಂದಿನ ದಿನ', hi: 'पिछला दिन', en: 'Previous day' },
  followingDay: { kn: 'ಮುಂದಿನ ದಿನ', hi: 'अगला दिन', en: 'Next day' },
  place: { kn: 'ಸ್ಥಳ', hi: 'स्थान', en: 'Place' },
  waxing: { kn: 'ಶುಕ್ಲ ಪಕ್ಷ', hi: 'शुक्ल पक्ष', en: 'Shukla paksha' },
  waning: { kn: 'ಕೃಷ್ಣ ಪಕ್ಷ', hi: 'कृष्ण पक्ष', en: 'Krishna paksha' },
  extra: { kn: 'ಅಧಿಕ', hi: 'अधिक', en: 'Adhika' },
  sunrise: { kn: 'ಸೂರ್ಯೋದಯ', hi: 'सूर्योदय', en: 'Sunrise' },
  sunset: { kn: 'ಸೂರ್ಯಾಸ್ತ', hi: 'सूर्यास्त', en: 'Sunset' },
  avoid: { kn: 'ಶುಭ ಕಾರ್ಯ ಆರಂಭಿಸಬಾರದ ಸಮಯ', hi: 'शुभ कार्य शुरू न करने का समय', en: 'Avoid starting new work' },
  rahu: { kn: 'ರಾಹು ಕಾಲ', hi: 'राहु काल', en: 'Rahu Kala' },
  yamaganda: { kn: 'ಯಮಗಂಡ ಕಾಲ', hi: 'यमगंड काल', en: 'Yamaganda' },
  gulika: { kn: 'ಗುಳಿಕ ಕಾಲ', hi: 'गुलिक काल', en: 'Gulika Kala' },
  limbs: { kn: 'ಪಂಚ ಅಂಗಗಳು', hi: 'पाँच अंग', en: 'The five parts' },
  weekday: { kn: 'ವಾರ', hi: 'वार', en: 'Vara' },
  tithi: { kn: 'ತಿಥಿ', hi: 'तिथि', en: 'Tithi' },
  nakshatra: { kn: 'ನಕ್ಷತ್ರ', hi: 'नक्षत्र', en: 'Nakshatra' },
  yoga: { kn: 'ಯೋಗ', hi: 'योग', en: 'Yoga' },
  karana: { kn: 'ಕರಣ', hi: 'करण', en: 'Karana' },
  unchecked: {
    kn: 'ಈ ಸಮಯಗಳನ್ನು ಲಾಹಿರಿ ಅಯನಾಂಶದಿಂದ ಲೆಕ್ಕ ಹಾಕಲಾಗಿದೆ. ಇನ್ನೂ ಪುರೋಹಿತರು ಪರಿಶೀಲಿಸಿಲ್ಲ.',
    hi: 'ये समय लाहिरी अयनांश से निकाले गए हैं। अभी किसी पुरोहित ने इनकी जाँच नहीं की है।',
    en: 'Times are calculated with the Lahiri ayanamsa and have not been checked by a priest yet.',
  },
} satisfies Record<string, Localized>;
