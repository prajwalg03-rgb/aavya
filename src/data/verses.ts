import type { StageId, Verse } from './types';

/**
 * Ten Gita verses for each life stage, in the order they are shown, one a day.
 * The Sanskrit is in gita-sanskrit.json. The meanings and daily lines are original
 * writing for Aavya, not taken from a published translation.
 */
export const versesByStage: Record<StageId, Verse[]> = {
  students: [
    {
      ref: '6.5',
      meaning: {
        kn: 'ನಿನ್ನನ್ನು ನೀನೇ ಮೇಲೆತ್ತಿಕೋ, ನಿನ್ನನ್ನು ನೀನೇ ಕುಗ್ಗಿಸಿಕೊಳ್ಳಬೇಡ. ನಿನಗೆ ನೀನೇ ಬಂಧು, ನಿನಗೆ ನೀನೇ ಶತ್ರು.',
        hi: 'अपने आप को स्वयं ऊपर उठाओ, अपने आप को गिरने मत दो। तुम स्वयं ही अपने मित्र हो और स्वयं ही अपने शत्रु।',
        en: 'Lift yourself up by your own self, and do not let yourself sink. You are your own friend, and you are your own enemy.',
      },
      today: {
        kn: 'ಇಂದು ಕಷ್ಟವೆನಿಸುವ ಒಂದು ಪಾಠವನ್ನು ನೀವೇ ಶುರುಮಾಡಿ.',
        hi: 'आज जो पाठ कठिन लगता है, उसे स्वयं शुरू कीजिए।',
        en: 'Pick the lesson you find hard, and make the first move yourself today.',
      },
    },
    {
      ref: '2.41',
      meaning: {
        kn: 'ಅರ್ಜುನ, ಈ ಮಾರ್ಗದಲ್ಲಿ ದೃಢ ನಿಶ್ಚಯವುಳ್ಳ ಬುದ್ಧಿ ಒಂದೇ ಗುರಿಯನ್ನು ಹೊಂದಿರುತ್ತದೆ. ನಿಶ್ಚಯವಿಲ್ಲದವರ ಬುದ್ಧಿ ಕೊನೆಯಿಲ್ಲದ ಕವಲುಗಳಾಗಿ ಹರಡುತ್ತದೆ.',
        hi: 'हे अर्जुन, इस मार्ग में निश्चय वाली बुद्धि एक ही होती है। जिनका निश्चय नहीं, उनकी बुद्धि अनगिनत शाखाओं में बँट जाती है।',
        en: 'Arjuna, on this path a mind that has decided is a single mind. The thoughts of those who have not decided branch out without end.',
      },
      today: {
        kn: 'ಒಂದು ಗಂಟೆ ಒಂದೇ ವಿಷಯವನ್ನು ಓದಿ. ಫೋನ್ ದೂರವಿಡಿ.',
        hi: 'एक घंटा एक ही विषय पढ़िए और फ़ोन दूर रखिए।',
        en: 'Study one subject for one hour, with the phone in another room.',
      },
    },
    {
      ref: '6.26',
      meaning: {
        kn: 'ಚಂಚಲವೂ ಅಸ್ಥಿರವೂ ಆದ ಮನಸ್ಸು ಎಲ್ಲೆಲ್ಲಿಗೆ ಅಲೆದು ಹೋಗುತ್ತದೆಯೋ, ಅಲ್ಲಲ್ಲಿಂದ ಅದನ್ನು ಹಿಂದಕ್ಕೆ ತಂದು ಆತ್ಮದಲ್ಲೇ ನೆಲೆಗೊಳಿಸಬೇಕು.',
        hi: 'चंचल और अस्थिर मन जहाँ-जहाँ भटके, वहाँ-वहाँ से उसे लौटाकर आत्मा में ही टिकाना चाहिए।',
        en: 'Wherever the restless, unsteady mind wanders off, bring it back from there and settle it in the self.',
      },
      today: {
        kn: 'ಓದುವಾಗ ಮನಸ್ಸು ಅಲೆದರೆ ಬೇಸರಪಡಬೇಡಿ. ಮೆಲ್ಲಗೆ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ.',
        hi: 'पढ़ते समय मन भटके तो खुद को मत कोसिए, धीरे से पन्ने पर लौट आइए।',
        en: 'When your mind drifts from the page, skip the scolding and simply come back to it.',
      },
    },
    {
      ref: '6.35',
      meaning: {
        kn: 'ಅರ್ಜುನ, ಮನಸ್ಸು ಚಂಚಲ ಮತ್ತು ಅದನ್ನು ಹಿಡಿಯುವುದು ಕಷ್ಟ, ಇದರಲ್ಲಿ ಸಂಶಯವಿಲ್ಲ. ಆದರೆ ಅಭ್ಯಾಸದಿಂದ ಮತ್ತು ವೈರಾಗ್ಯದಿಂದ ಅದು ಹತೋಟಿಗೆ ಬರುತ್ತದೆ.',
        hi: 'हे अर्जुन, मन चंचल है और उसे वश में करना कठिन है, इसमें संदेह नहीं। पर अभ्यास और वैराग्य से वह वश में आता है।',
        en: 'Without doubt, Arjuna, the mind is restless and hard to hold. Yet with practice and with letting go, it can be held.',
      },
      today: {
        kn: 'ನಿನ್ನೆ ಓದಿದ ಸಮಯಕ್ಕೇ ಇಂದೂ ಓದಲು ಕುಳಿತುಕೊಳ್ಳಿ.',
        hi: 'कल जिस समय पढ़ने बैठे थे, आज भी उसी समय बैठिए।',
        en: 'Sit down to study at the same time as yesterday. That is practice.',
      },
    },
    {
      ref: '4.34',
      meaning: {
        kn: 'ನಮಸ್ಕಾರ, ಪ್ರಶ್ನೆ ಮತ್ತು ಸೇವೆಯ ಮೂಲಕ ಅದನ್ನು ಕಲಿತುಕೋ. ಸತ್ಯವನ್ನು ಕಂಡ ಜ್ಞಾನಿಗಳು ನಿನಗೆ ಜ್ಞಾನವನ್ನು ಉಪದೇಶಿಸುತ್ತಾರೆ.',
        hi: 'प्रणाम करके, प्रश्न पूछकर और सेवा करके उस ज्ञान को जानो। सत्य को देख चुके ज्ञानी तुम्हें ज्ञान का उपदेश देंगे।',
        en: 'Learn it by bowing, by asking and by serving. The wise, who have seen the truth, will teach you.',
      },
      today: {
        kn: 'ಅರ್ಥವಾಗದ ಒಂದು ಪ್ರಶ್ನೆಯನ್ನು ಇಂದು ಶಿಕ್ಷಕರಿಗೆ ಕೇಳಿ.',
        hi: 'जो समझ में न आया हो, वह एक प्रश्न आज अपने शिक्षक से पूछिए।',
        en: 'Ask a teacher the one question you have been holding back.',
      },
    },
    {
      ref: '4.39',
      meaning: {
        kn: 'ಶ್ರದ್ಧೆಯುಳ್ಳವನು, ಅದರಲ್ಲೇ ತೊಡಗಿದವನು, ಇಂದ್ರಿಯಗಳನ್ನು ಹತೋಟಿಯಲ್ಲಿ ಇಟ್ಟವನು ಜ್ಞಾನವನ್ನು ಪಡೆಯುತ್ತಾನೆ. ಜ್ಞಾನವನ್ನು ಪಡೆದು ಬೇಗನೆ ಪರಮ ಶಾಂತಿಯನ್ನು ಸೇರುತ್ತಾನೆ.',
        hi: 'जिसमें श्रद्धा है, जो उसी में लगा है और जिसकी इंद्रियाँ वश में हैं, वह ज्ञान पाता है। ज्ञान पाकर वह शीघ्र ही परम शांति पा लेता है।',
        en: 'One who has faith, who is devoted to it and who governs the senses gains knowledge. Having gained it, that person soon reaches the highest peace.',
      },
      today: {
        kn: 'ಇಂದು ಓದುವ ಮೊದಲು, ನಾನು ಕಲಿಯಬಲ್ಲೆ ಎಂದು ಹೇಳಿಕೊಳ್ಳಿ.',
        hi: 'आज पढ़ने से पहले अपने आप से कहिए, मैं यह सीख सकता हूँ या सीख सकती हूँ।',
        en: 'Before you open the book today, tell yourself that you can learn this.',
      },
    },
    {
      ref: '6.17',
      meaning: {
        kn: 'ಆಹಾರ ಮತ್ತು ವಿಹಾರದಲ್ಲಿ, ಕೆಲಸಗಳಲ್ಲಿ, ನಿದ್ರೆ ಮತ್ತು ಎಚ್ಚರದಲ್ಲಿ ಮಿತವಾಗಿರುವವನಿಗೆ ಯೋಗವು ದುಃಖವನ್ನು ಕಳೆಯುತ್ತದೆ.',
        hi: 'जिसका खाना-पीना और घूमना-फिरना, काम, सोना और जागना संतुलित है, उसके लिए योग दुख दूर करने वाला होता है।',
        en: 'For one who is measured in food and recreation, in work, in sleep and in waking, yoga ends sorrow.',
      },
      today: {
        kn: 'ಪರೀಕ್ಷೆ ಹತ್ತಿರವಿದ್ದರೂ ಇಂದು ಸಮಯಕ್ಕೆ ಊಟ ಮಾಡಿ, ಸಾಕಷ್ಟು ನಿದ್ರೆ ಮಾಡಿ.',
        hi: 'परीक्षा पास हो तब भी आज समय पर खाइए और पूरी नींद लीजिए।',
        en: 'Even with exams close, eat on time and sleep enough tonight.',
      },
    },
    {
      ref: '6.25',
      meaning: {
        kn: 'ಧೈರ್ಯದಿಂದ ಕೂಡಿದ ಬುದ್ಧಿಯಿಂದ ಮೆಲ್ಲಮೆಲ್ಲನೆ ಶಾಂತನಾಗಬೇಕು. ಮನಸ್ಸನ್ನು ಆತ್ಮದಲ್ಲಿ ನೆಲೆಗೊಳಿಸಿ, ಬೇರೇನನ್ನೂ ಚಿಂತಿಸಬಾರದು.',
        hi: 'धैर्य से थामी हुई बुद्धि के द्वारा धीरे-धीरे शांत होना चाहिए। मन को आत्मा में टिकाकर और कुछ भी नहीं सोचना चाहिए।',
        en: 'Little by little, with an understanding held firm by patience, become still. Settle the mind in the self and think of nothing else.',
      },
      today: {
        kn: 'ಓದುವ ಮೊದಲು ಎರಡು ನಿಮಿಷ ಕಣ್ಣು ಮುಚ್ಚಿ ಸುಮ್ಮನೆ ಕುಳಿತುಕೊಳ್ಳಿ.',
        hi: 'पढ़ने से पहले दो मिनट आँखें बंद करके चुपचाप बैठिए।',
        en: 'Sit quietly with your eyes closed for two minutes before you study.',
      },
    },
    {
      ref: '2.14',
      meaning: {
        kn: 'ಅರ್ಜುನ, ಇಂದ್ರಿಯಗಳು ವಿಷಯಗಳನ್ನು ಮುಟ್ಟಿದಾಗ ಚಳಿ, ಸೆಕೆ, ಸುಖ, ದುಃಖಗಳು ಉಂಟಾಗುತ್ತವೆ. ಅವು ಬರುತ್ತವೆ, ಹೋಗುತ್ತವೆ, ಉಳಿಯುವುದಿಲ್ಲ. ಅವುಗಳನ್ನು ಸಹಿಸಿಕೋ.',
        hi: 'हे अर्जुन, इंद्रियों का विषयों से संपर्क ही सर्दी, गर्मी, सुख और दुख देता है। ये आते-जाते हैं, टिकते नहीं। इन्हें सह लो।',
        en: 'Arjuna, it is the touch of the senses on things that brings cold and heat, pleasure and pain. They come and go and do not last. Bear them.',
      },
      today: {
        kn: 'ಒಂದು ಕಡಿಮೆ ಅಂಕ ಶಾಶ್ವತವಲ್ಲ. ಮುಂದಿನ ಪುಟಕ್ಕೆ ಹೋಗಿ.',
        hi: 'एक बार के कम अंक हमेशा नहीं रहते। अगले पन्ने पर बढ़िए।',
        en: 'One poor mark will pass, as a hot day does. Turn to the next page.',
      },
    },
    {
      ref: '4.38',
      meaning: {
        kn: 'ಈ ಲೋಕದಲ್ಲಿ ಜ್ಞಾನದಷ್ಟು ಪವಿತ್ರಗೊಳಿಸುವುದು ಬೇರೇನೂ ಇಲ್ಲ. ಯೋಗದಲ್ಲಿ ಪರಿಪಕ್ವನಾದವನು ಕಾಲಕ್ರಮೇಣ ಅದನ್ನು ತನ್ನೊಳಗೇ ಕಂಡುಕೊಳ್ಳುತ್ತಾನೆ.',
        hi: 'इस संसार में ज्ञान के समान पवित्र करने वाला कुछ नहीं है। योग में परिपक्व व्यक्ति समय आने पर उसे अपने भीतर ही पा लेता है।',
        en: 'Nothing in this world purifies as knowledge does. One made ready by yoga finds it within, in time.',
      },
      today: {
        kn: 'ಅಂಕಕ್ಕಾಗಿ ಅಲ್ಲದೆ, ತಿಳಿಯುವ ಆಸೆಗಾಗಿ ಇಂದು ಒಂದು ವಿಷಯ ಕಲಿಯಿರಿ.',
        hi: 'आज एक बात अंकों के लिए नहीं, केवल जानने की खुशी के लिए सीखिए।',
        en: 'Learn one thing today that will not be in the exam.',
      },
    },
  ],
  pregnancy: [
    {
      ref: '10.20',
      meaning: {
        kn: 'ಅರ್ಜುನ, ಎಲ್ಲ ಜೀವಿಗಳ ಹೃದಯದಲ್ಲಿ ನೆಲೆಸಿರುವ ಆತ್ಮ ನಾನು. ಜೀವಿಗಳ ಆದಿ, ಮಧ್ಯ ಮತ್ತು ಅಂತ್ಯವೂ ನಾನೇ.',
        hi: 'हे अर्जुन, सब प्राणियों के हृदय में बसा हुआ आत्मा मैं हूँ। प्राणियों का आदि, मध्य और अंत भी मैं ही हूँ।',
        en: 'Arjuna, I am the self that lives in the heart of every being. I am their beginning, their middle and their end.',
      },
      today: {
        kn: 'ಹೊಟ್ಟೆಯ ಮೇಲೆ ಕೈಯಿಟ್ಟು, ಒಳಗಿರುವ ಪುಟ್ಟ ಜೀವಕ್ಕೆ ನಮಸ್ಕಾರ ಹೇಳಿ.',
        hi: 'पेट पर हाथ रखकर भीतर के नन्हे जीवन को प्रणाम कहिए।',
        en: 'Rest a hand on your belly and greet the small life within.',
      },
    },
    {
      ref: '6.19',
      meaning: {
        kn: 'ಗಾಳಿಯಿಲ್ಲದ ಸ್ಥಳದಲ್ಲಿರುವ ದೀಪ ಅಲುಗಾಡುವುದಿಲ್ಲ. ಮನಸ್ಸನ್ನು ಹತೋಟಿಯಲ್ಲಿಟ್ಟು ಆತ್ಮಯೋಗದಲ್ಲಿ ತೊಡಗಿದ ಯೋಗಿಗೆ ಇದೇ ಹೋಲಿಕೆ.',
        hi: 'जहाँ हवा न हो, वहाँ रखा दीपक नहीं काँपता। मन को वश में रखकर आत्मा के योग में लगे योगी की यही उपमा है।',
        en: 'A lamp in a place without wind does not flicker. That is the likeness given for a yogi of steady mind, practising the yoga of the self.',
      },
      today: {
        kn: 'ಸಂಜೆ ದೀಪ ಹಚ್ಚಿ, ಅದರ ಮುಂದೆ ಐದು ನಿಮಿಷ ಶಾಂತವಾಗಿ ಕುಳಿತುಕೊಳ್ಳಿ.',
        hi: 'शाम को दीपक जलाकर पाँच मिनट उसके सामने शांति से बैठिए।',
        en: 'Light a lamp this evening and sit calmly near it for five minutes.',
      },
    },
    {
      ref: '9.26',
      meaning: {
        kn: 'ಒಂದು ಎಲೆ, ಒಂದು ಹೂವು, ಒಂದು ಹಣ್ಣು ಅಥವಾ ಸ್ವಲ್ಪ ನೀರನ್ನು ಯಾರು ಭಕ್ತಿಯಿಂದ ನನಗೆ ಅರ್ಪಿಸುತ್ತಾರೋ, ಆ ಶುದ್ಧ ಮನಸ್ಸಿನವರ ಭಕ್ತಿಯ ಕಾಣಿಕೆಯನ್ನು ನಾನು ಸ್ವೀಕರಿಸುತ್ತೇನೆ.',
        hi: 'जो मुझे भक्ति से पत्ता, फूल, फल या जल अर्पित करता है, उस शुद्ध मन वाले की भक्ति-भरी भेंट मैं स्वीकार करता हूँ।',
        en: 'Whoever offers me with love a leaf, a flower, a fruit or water, I accept that loving gift from a pure heart.',
      },
      today: {
        kn: 'ದೊಡ್ಡ ಪೂಜೆ ಬೇಕಿಲ್ಲ. ಇಂದು ಒಂದು ಹೂವನ್ನು ಪ್ರೀತಿಯಿಂದ ಅರ್ಪಿಸಿ.',
        hi: 'बड़ी पूजा ज़रूरी नहीं। आज प्रेम से एक फूल चढ़ाइए।',
        en: 'If you are tired, a single flower offered with love is a full pooja.',
      },
    },
    {
      ref: '2.65',
      meaning: {
        kn: 'ಮನಸ್ಸು ಪ್ರಸನ್ನವಾದಾಗ ಎಲ್ಲ ದುಃಖಗಳೂ ಕೊನೆಯಾಗುತ್ತವೆ. ಪ್ರಸನ್ನ ಮನಸ್ಸಿನವನ ಬುದ್ಧಿ ಬೇಗನೆ ಸ್ಥಿರವಾಗುತ್ತದೆ.',
        hi: 'मन प्रसन्न होने पर सब दुखों का अंत हो जाता है। प्रसन्न चित्त वाले की बुद्धि शीघ्र ही स्थिर हो जाती है।',
        en: 'In serenity all sorrows come to an end. When the mind is serene, understanding soon grows steady.',
      },
      today: {
        kn: 'ನಿಮ್ಮ ಮನಸ್ಸಿಗೆ ಸಂತೋಷ ಕೊಡುವ ಒಂದು ಹಾಡನ್ನು ಇಂದು ಕೇಳಿ.',
        hi: 'आज मन को अच्छा लगने वाला एक गीत सुनिए।',
        en: 'Listen to one song today that leaves you peaceful.',
      },
    },
    {
      ref: '17.8',
      meaning: {
        kn: 'ಆಯುಷ್ಯ, ಸತ್ತ್ವ, ಬಲ, ಆರೋಗ್ಯ, ಸುಖ ಮತ್ತು ಪ್ರೀತಿಯನ್ನು ಹೆಚ್ಚಿಸುವ, ರಸಭರಿತ, ಜಿಡ್ಡಿನಂಶವುಳ್ಳ, ಪುಷ್ಟಿಕರ ಹಾಗೂ ಮನಸ್ಸಿಗೆ ಹಿತವಾದ ಆಹಾರಗಳು ಸಾತ್ತ್ವಿಕರಿಗೆ ಪ್ರಿಯ.',
        hi: 'आयु, सत्त्व, बल, आरोग्य, सुख और प्रीति बढ़ाने वाले, रसीले, चिकनाई वाले, पोषक और मन को भाने वाले भोजन सात्त्विक लोगों को प्रिय होते हैं।',
        en: 'Foods that add to life, clarity, strength, health, happiness and delight, that are juicy, smooth, sustaining and pleasing to the heart, are dear to the sattvic.',
      },
      today: {
        kn: 'ಇಂದಿನ ಊಟವನ್ನು ನಿಧಾನವಾಗಿ, ಸಂತೋಷದಿಂದ ಮಾಡಿ. ಏನು ತಿನ್ನಬೇಕು ಎಂಬುದಕ್ಕೆ ವೈದ್ಯರ ಸಲಹೆ ಪಾಲಿಸಿ.',
        hi: 'आज का भोजन धीरे-धीरे और खुशी से कीजिए। क्या खाना है, इसमें डॉक्टर की सलाह मानिए।',
        en: 'Eat slowly and with pleasure today. For what to eat, follow your doctor.',
      },
    },
    {
      ref: '9.22',
      meaning: {
        kn: 'ಬೇರೆ ಯಾವುದನ್ನೂ ನೆನೆಯದೆ ನನ್ನನ್ನೇ ಚಿಂತಿಸುತ್ತಾ ಪೂಜಿಸುವ, ಸದಾ ನನ್ನಲ್ಲಿ ನೆಲೆಸಿದ ಜನರ ಯೋಗಕ್ಷೇಮವನ್ನು ನಾನೇ ಹೊರುತ್ತೇನೆ.',
        hi: 'जो लोग और किसी का नहीं, केवल मेरा चिंतन करते हुए मुझे पूजते हैं, सदा मुझमें लगे उन लोगों का योगक्षेम मैं स्वयं वहन करता हूँ।',
        en: 'For those who worship me and think of nothing else, who are always joined to me, I myself carry what they need and guard what they have.',
      },
      today: {
        kn: 'ಮನಸ್ಸಿನ ಒಂದು ಚಿಂತೆಯನ್ನು ಇಂದು ದೇವರ ಮುಂದಿಡಿ, ಮನೆಯವರ ಜೊತೆಗೂ ಹಂಚಿಕೊಳ್ಳಿ.',
        hi: 'मन की एक चिंता आज भगवान के सामने रखिए और घर में किसी को भी बताइए।',
        en: 'Place one worry before God today, and share it with someone at home too.',
      },
    },
    {
      ref: '7.8',
      meaning: {
        kn: 'ಅರ್ಜುನ, ನೀರಿನಲ್ಲಿ ರುಚಿ ನಾನು, ಚಂದ್ರ ಸೂರ್ಯರಲ್ಲಿ ಬೆಳಕು ನಾನು, ಎಲ್ಲ ವೇದಗಳಲ್ಲಿ ಓಂಕಾರ ನಾನು, ಆಕಾಶದಲ್ಲಿ ಶಬ್ದ ಮತ್ತು ಮನುಷ್ಯರಲ್ಲಿ ಸಾಮರ್ಥ್ಯ ನಾನು.',
        hi: 'हे अर्जुन, जल में रस मैं हूँ, चंद्रमा और सूर्य में प्रकाश मैं हूँ, सब वेदों में ओंकार मैं हूँ, आकाश में शब्द और मनुष्यों में सामर्थ्य मैं हूँ।',
        en: 'Arjuna, I am the taste in water and the light in the moon and the sun. I am Om in all the Vedas, sound in space and strength in people.',
      },
      today: {
        kn: 'ನೀರು ಕುಡಿಯುವಾಗ ಒಂದು ಕ್ಷಣ ನಿಂತು ಅದರ ರುಚಿಯನ್ನು ಗಮನಿಸಿ.',
        hi: 'पानी पीते समय एक पल रुककर उसका स्वाद महसूस कीजिए।',
        en: 'Pause over a glass of water today and notice how it tastes.',
      },
    },
    {
      ref: '17.16',
      meaning: {
        kn: 'ಮನಸ್ಸಿನ ಪ್ರಸನ್ನತೆ, ಸೌಮ್ಯತೆ, ಮೌನ, ಆತ್ಮಸಂಯಮ ಮತ್ತು ಭಾವನೆಗಳ ಶುದ್ಧಿ, ಇವನ್ನು ಮನಸ್ಸಿನ ತಪಸ್ಸು ಎನ್ನುತ್ತಾರೆ.',
        hi: 'मन की प्रसन्नता, सौम्यता, मौन, आत्मसंयम और भावों की शुद्धि, इसे मन का तप कहते हैं।',
        en: 'A serene mind, gentleness, silence, self-restraint and purity of feeling: this is called the discipline of the mind.',
      },
      today: {
        kn: 'ಇಂದು ಹತ್ತು ನಿಮಿಷ ಟಿವಿ, ಫೋನ್ ಇಲ್ಲದೆ ಮೌನವಾಗಿರಿ.',
        hi: 'आज दस मिनट टीवी और फ़ोन के बिना मौन रहिए।',
        en: 'Give yourself ten minutes of silence, away from the TV and the phone.',
      },
    },
    {
      ref: '15.14',
      meaning: {
        kn: 'ನಾನು ವೈಶ್ವಾನರ ಅಗ್ನಿಯಾಗಿ ಜೀವಿಗಳ ದೇಹದಲ್ಲಿ ನೆಲೆಸಿ, ಪ್ರಾಣ ಮತ್ತು ಅಪಾನಗಳೊಂದಿಗೆ ಸೇರಿ ನಾಲ್ಕು ಬಗೆಯ ಆಹಾರವನ್ನು ಜೀರ್ಣಿಸುತ್ತೇನೆ.',
        hi: 'मैं वैश्वानर अग्नि बनकर प्राणियों के शरीर में रहता हूँ और प्राण तथा अपान के साथ मिलकर चार प्रकार के अन्न को पचाता हूँ।',
        en: 'I become the fire called Vaishvanara in the bodies of living beings. Joined with the breath flowing in and out, I digest the four kinds of food.',
      },
      today: {
        kn: 'ಊಟಕ್ಕೆ ಮೊದಲು ಕೈಮುಗಿದು, ಈ ಅನ್ನ ಇಬ್ಬರಿಗೂ ಎಂದು ನೆನೆಯಿರಿ.',
        hi: 'खाने से पहले हाथ जोड़कर सोचिए, यह अन्न हम दोनों के लिए है।',
        en: 'Fold your hands before a meal and remember that this food is for you both.',
      },
    },
    {
      ref: '2.70',
      meaning: {
        kn: 'ಎಲ್ಲ ಕಡೆಯಿಂದ ನೀರು ತುಂಬಿ ಬಂದರೂ ಸಮುದ್ರ ಅಲುಗದೆ ನಿಲ್ಲುತ್ತದೆ. ಹಾಗೆಯೇ ಆಸೆಗಳು ತನ್ನೊಳಗೆ ಬಂದರೂ ಅಲುಗದವನು ಶಾಂತಿಯನ್ನು ಪಡೆಯುತ್ತಾನೆ, ಆಸೆಗಳ ಹಿಂದೆ ಓಡುವವನಲ್ಲ.',
        hi: 'चारों ओर से जल भरता रहे, तब भी समुद्र अचल रहता है। वैसे ही जिसमें इच्छाएँ आकर समा जाती हैं, वह शांति पाता है, इच्छाओं के पीछे भागने वाला नहीं।',
        en: 'Waters pour in and fill the ocean, and it stays unmoved. One whom desires enter in the same way finds peace, and not one who runs after them.',
      },
      today: {
        kn: 'ಸಲಹೆಗಳು ಎಲ್ಲ ಕಡೆಯಿಂದ ಬರುತ್ತವೆ. ಇಂದು ಸಮುದ್ರದಂತೆ ಶಾಂತವಾಗಿ ಕೇಳಿ.',
        hi: 'सलाह हर ओर से आएगी। आज समुद्र की तरह शांत रहकर सुनिए।',
        en: 'Advice will flow in from everyone. Be the ocean today, and stay calm.',
      },
    },
  ],
  newborn: [
    {
      ref: '9.17',
      meaning: {
        kn: 'ಈ ಜಗತ್ತಿಗೆ ತಂದೆ ನಾನು, ತಾಯಿ ನಾನು, ಪೋಷಕ ನಾನು, ಅಜ್ಜ ನಾನು. ತಿಳಿಯಬೇಕಾದದ್ದು, ಪವಿತ್ರವಾದದ್ದು, ಓಂಕಾರ, ಋಗ್ವೇದ, ಸಾಮವೇದ ಮತ್ತು ಯಜುರ್ವೇದವೂ ನಾನೇ.',
        hi: 'इस जगत का पिता मैं हूँ, माता मैं हूँ, पालने वाला मैं हूँ, पितामह मैं हूँ। जानने योग्य, पवित्र, ओंकार, ऋग्वेद, सामवेद और यजुर्वेद भी मैं ही हूँ।',
        en: 'I am the father of this world, its mother, its sustainer and its grandfather. I am what is to be known, what purifies, the syllable Om, and the Rig, Sama and Yajur Vedas.',
      },
      today: {
        kn: 'ಮಗುವನ್ನು ಎತ್ತಿಕೊಂಡಾಗ, ಜಗತ್ತಿನ ತಂದೆತಾಯಿ ನಿಮ್ಮನ್ನೂ ಎತ್ತಿಕೊಂಡಿದ್ದಾರೆ ಎಂದು ನೆನೆಯಿರಿ.',
        hi: 'बच्चे को गोद में लेते समय याद रखिए कि जगत के माता-पिता ने आपको भी थाम रखा है।',
        en: 'As you hold your baby, remember that you are being held too.',
      },
    },
    {
      ref: '15.7',
      meaning: {
        kn: 'ಜೀವಲೋಕದಲ್ಲಿ ಜೀವವಾಗಿರುವುದು ನನ್ನದೇ ಸನಾತನ ಅಂಶ. ಅದು ಪ್ರಕೃತಿಯಲ್ಲಿರುವ ಐದು ಇಂದ್ರಿಯಗಳನ್ನೂ ಆರನೆಯದಾದ ಮನಸ್ಸನ್ನೂ ತನ್ನ ಕಡೆಗೆ ಸೆಳೆಯುತ್ತದೆ.',
        hi: 'जीवों के संसार में जीव बना हुआ मेरा ही सनातन अंश है। वह प्रकृति में स्थित पाँच इंद्रियों और छठे मन को अपनी ओर खींचता है।',
        en: 'An eternal part of me becomes the living soul in the world of the living. It draws to itself the five senses and the mind, the sixth, which rest in nature.',
      },
      today: {
        kn: 'ಮಗುವಿನ ಕಣ್ಣುಗಳನ್ನು ಒಂದು ನಿಮಿಷ ಸುಮ್ಮನೆ ನೋಡಿ. ಅಲ್ಲಿ ದೇವರ ಅಂಶವಿದೆ.',
        hi: 'एक मिनट बच्चे की आँखों में देखिए। वहाँ भगवान का अंश है।',
        en: 'Look into your baby’s eyes for a minute. A part of God looks back.',
      },
    },
    {
      ref: '12.13',
      meaning: {
        kn: 'ಯಾವ ಜೀವಿಯನ್ನೂ ದ್ವೇಷಿಸದವನು, ಸ್ನೇಹ ಮತ್ತು ಕರುಣೆಯುಳ್ಳವನು, ನನ್ನದೆಂಬ ಭಾವ ಮತ್ತು ಅಹಂಕಾರವಿಲ್ಲದವನು, ಸುಖದುಃಖಗಳಲ್ಲಿ ಸಮನಾಗಿರುವವನು, ಕ್ಷಮಿಸುವವನು ನನಗೆ ಪ್ರಿಯ.',
        hi: 'जो किसी प्राणी से द्वेष नहीं करता, जो मित्र और दयालु है, जिसमें ममता और अहंकार नहीं, जो सुख-दुख में समान और क्षमाशील है, वह मुझे प्रिय है।',
        en: 'One who hates no being, who is friendly and kind, free of “mine” and of pride, even in pain and in pleasure, and forgiving, is dear to me.',
      },
      note: {
        kn: '“ನನಗೆ ಪ್ರಿಯ” ಎಂಬ ಮಾತು ಮುಂದಿನ ಶ್ಲೋಕದಲ್ಲಿ (12.14) ಬರುತ್ತದೆ.',
        hi: '“मुझे प्रिय है” यह बात अगले श्लोक (12.14) में आती है।',
        en: 'The words “dear to me” come from the next verse, 12.14, which completes this one.',
      },
      today: {
        kn: 'ರಾತ್ರಿ ನಿದ್ರೆ ಕೆಟ್ಟಾಗ ನಿಮ್ಮನ್ನೂ ಸಂಗಾತಿಯನ್ನೂ ಕ್ಷಮಿಸಿ.',
        hi: 'रात की नींद टूटे तो अपने आप को और अपने साथी को क्षमा कीजिए।',
        en: 'After a broken night, forgive yourself, and forgive your partner.',
      },
    },
    {
      ref: '3.21',
      meaning: {
        kn: 'ಶ್ರೇಷ್ಠನು ಏನನ್ನು ಮಾಡುತ್ತಾನೋ ಅದನ್ನೇ ಇತರ ಜನರೂ ಮಾಡುತ್ತಾರೆ. ಅವನು ಯಾವುದನ್ನು ಮಾದರಿಯಾಗಿ ಇಡುತ್ತಾನೋ, ಲೋಕ ಅದನ್ನೇ ಅನುಸರಿಸುತ್ತದೆ.',
        hi: 'श्रेष्ठ व्यक्ति जो-जो करता है, दूसरे लोग भी वही करते हैं। वह जो आदर्श रखता है, संसार उसी के पीछे चलता है।',
        en: 'Whatever a great person does, others do as well. The standard that person sets is the one the world follows.',
      },
      today: {
        kn: 'ನಿಮ್ಮ ಮಗು ನಿಮ್ಮನ್ನೇ ನೋಡಿ ಕಲಿಯುತ್ತದೆ. ಇಂದು ಮನೆಯಲ್ಲಿ ಮೃದುವಾಗಿ ಮಾತನಾಡಿ.',
        hi: 'आपका बच्चा आपको देखकर ही सीखेगा। आज घर में मीठा बोलिए।',
        en: 'Your child will learn from watching you. Speak softly at home today.',
      },
    },
    {
      ref: '7.7',
      meaning: {
        kn: 'ಧನಂಜಯ, ನನಗಿಂತ ಮೇಲಾದದ್ದು ಬೇರೇನೂ ಇಲ್ಲ. ದಾರದಲ್ಲಿ ಮಣಿಗಳನ್ನು ಪೋಣಿಸಿದಂತೆ ಇದೆಲ್ಲವೂ ನನ್ನಲ್ಲಿ ಪೋಣಿಸಲ್ಪಟ್ಟಿದೆ.',
        hi: 'हे धनंजय, मुझसे परे और कुछ नहीं है। जैसे धागे में मणियाँ पिरोई होती हैं, वैसे ही यह सब मुझमें पिरोया हुआ है।',
        en: 'Dhananjaya, there is nothing higher than me. All this is strung on me, like beads on a thread.',
      },
      today: {
        kn: 'ಅಜ್ಜಿ ಅಥವಾ ತಾತನಿಗೆ ಕರೆ ಮಾಡಿ, ಮಗುವಿನ ಧ್ವನಿ ಕೇಳಿಸಿ.',
        hi: 'दादा-दादी या नाना-नानी को फ़ोन करके बच्चे की आवाज़ सुनाइए।',
        en: 'Call a grandparent and let them hear the baby. One thread joins you all.',
      },
    },
    {
      ref: '9.18',
      meaning: {
        kn: 'ನಾನೇ ಗುರಿ, ಪೋಷಕ, ಪ್ರಭು, ಸಾಕ್ಷಿ, ನೆಲೆ, ಆಶ್ರಯ ಮತ್ತು ಗೆಳೆಯ. ನಾನೇ ಹುಟ್ಟು, ಲಯ, ಆಧಾರ, ನಿಧಿ ಮತ್ತು ಎಂದೂ ಅಳಿಯದ ಬೀಜ.',
        hi: 'मैं ही लक्ष्य, पालनकर्ता, स्वामी, साक्षी, निवास, शरण और मित्र हूँ। मैं ही उत्पत्ति, प्रलय, आधार, निधि और अविनाशी बीज हूँ।',
        en: 'I am the goal, the supporter, the lord, the witness, the home, the shelter and the friend. I am the origin and the end, the ground, the treasure and the seed that never dies.',
      },
      today: {
        kn: 'ಮಗುವಿಗೆ ನೀವೇ ಮನೆ. ನಿಮಗೂ ಇಂದು ಯಾರಾದರೂ ಆಸರೆಯಾಗಲಿ, ಸಹಾಯ ಕೇಳಿ.',
        hi: 'बच्चे के लिए आप ही घर हैं। आज आप भी किसी का सहारा लीजिए, मदद माँगिए।',
        en: 'You are your baby’s shelter. Ask someone to be yours for an hour today.',
      },
    },
    {
      ref: '6.32',
      meaning: {
        kn: 'ಅರ್ಜುನ, ಸುಖವಾಗಲಿ ದುಃಖವಾಗಲಿ, ಎಲ್ಲರಲ್ಲೂ ತನ್ನಂತೆಯೇ ಸಮವಾಗಿ ಕಾಣುವವನು ಪರಮ ಯೋಗಿ ಎಂದು ನನ್ನ ಅಭಿಪ್ರಾಯ.',
        hi: 'हे अर्जुन, सुख हो या दुख, जो सब में अपने ही समान देखता है, उसे मैं परम योगी मानता हूँ।',
        en: 'Arjuna, one who measures the joy and the pain of all beings by their own I hold to be the highest yogi.',
      },
      today: {
        kn: 'ಮಗು ಅತ್ತಾಗ, ಅದು ಏನನ್ನು ಹೇಳುತ್ತಿದೆ ಎಂದು ಅದರ ಜಾಗದಲ್ಲಿ ನಿಂತು ಯೋಚಿಸಿ.',
        hi: 'बच्चा रोए तो उसकी जगह खुद को रखकर सोचिए कि वह क्या कह रहा है।',
        en: 'When the baby cries, imagine for a moment how the world feels from there.',
      },
    },
    {
      ref: '7.10',
      meaning: {
        kn: 'ಅರ್ಜುನ, ಎಲ್ಲ ಜೀವಿಗಳ ಸನಾತನ ಬೀಜ ನಾನೆಂದು ತಿಳಿ. ಬುದ್ಧಿವಂತರ ಬುದ್ಧಿ ನಾನು, ತೇಜಸ್ವಿಗಳ ತೇಜಸ್ಸು ನಾನು.',
        hi: 'हे अर्जुन, मुझे सब प्राणियों का सनातन बीज जानो। बुद्धिमानों की बुद्धि मैं हूँ, तेजस्वियों का तेज मैं हूँ।',
        en: 'Arjuna, know me as the eternal seed of all beings. I am the wisdom of the wise and the radiance of the radiant.',
      },
      today: {
        kn: 'ಬೀಜ ತನ್ನ ಸಮಯಕ್ಕೆ ಮೊಳೆಯುತ್ತದೆ. ಮಗುವನ್ನು ಬೇರೆ ಮಕ್ಕಳೊಂದಿಗೆ ಹೋಲಿಸಬೇಡಿ.',
        hi: 'बीज अपने समय पर ही फूटता है। बच्चे की तुलना दूसरे बच्चों से मत कीजिए।',
        en: 'A seed opens in its own time. Leave the comparing with other babies for today.',
      },
    },
    {
      ref: '6.30',
      meaning: {
        kn: 'ಯಾರು ಎಲ್ಲೆಡೆ ನನ್ನನ್ನು ಕಾಣುತ್ತಾರೋ ಮತ್ತು ಎಲ್ಲವನ್ನೂ ನನ್ನಲ್ಲಿ ಕಾಣುತ್ತಾರೋ, ಅವರಿಂದ ನಾನು ದೂರವಾಗುವುದಿಲ್ಲ, ಅವರೂ ನನ್ನಿಂದ ದೂರವಾಗುವುದಿಲ್ಲ.',
        hi: 'जो मुझे सब जगह देखता है और सब कुछ मुझमें देखता है, उससे मैं दूर नहीं होता और वह भी मुझसे दूर नहीं होता।',
        en: 'Whoever sees me everywhere, and sees everything in me, is never lost to me, and I am never lost to them.',
      },
      today: {
        kn: 'ಸ್ನಾನ ಮಾಡಿಸುವುದು, ಉಣಿಸುವುದು, ಮಲಗಿಸುವುದು, ಇಂದು ಇವೇ ನಿಮ್ಮ ಪೂಜೆ.',
        hi: 'नहलाना, खिलाना, सुलाना, आज यही आपकी पूजा है।',
        en: 'Bathing, feeding, rocking to sleep: let these be your pooja today.',
      },
    },
    {
      ref: '9.29',
      meaning: {
        kn: 'ನಾನು ಎಲ್ಲ ಜೀವಿಗಳಲ್ಲೂ ಸಮನಾಗಿದ್ದೇನೆ. ನನಗೆ ಯಾರೂ ದ್ವೇಷ್ಯರಲ್ಲ, ಯಾರೂ ಹೆಚ್ಚು ಪ್ರಿಯರಲ್ಲ. ಆದರೆ ಭಕ್ತಿಯಿಂದ ನನ್ನನ್ನು ಭಜಿಸುವವರು ನನ್ನಲ್ಲಿದ್ದಾರೆ, ನಾನೂ ಅವರಲ್ಲಿದ್ದೇನೆ.',
        hi: 'मैं सब प्राणियों में समान हूँ। न कोई मेरा अप्रिय है, न कोई अधिक प्रिय। पर जो भक्ति से मुझे भजते हैं, वे मुझमें हैं और मैं उनमें हूँ।',
        en: 'I am the same to all beings. None is hateful to me and none is a favourite. But those who worship me with love are in me, and I am in them.',
      },
      today: {
        kn: 'ದೊಡ್ಡ ಮಗುವಿದ್ದರೆ, ಇಂದು ಅದಕ್ಕೂ ಹತ್ತು ನಿಮಿಷ ಪೂರ್ತಿ ಗಮನ ಕೊಡಿ.',
        hi: 'घर में बड़ा बच्चा हो, तो आज दस मिनट पूरा ध्यान उसे भी दीजिए।',
        en: 'If there is an older child at home, give them ten minutes that are only theirs.',
      },
    },
  ],
  business: [
    {
      ref: '2.47',
      meaning: {
        kn: 'ಕರ್ಮ ಮಾಡುವುದರಲ್ಲಿ ಮಾತ್ರ ನಿನಗೆ ಅಧಿಕಾರ, ಅದರ ಫಲಗಳಲ್ಲಿ ಎಂದಿಗೂ ಇಲ್ಲ. ಫಲಕ್ಕಾಗಿಯೇ ಕರ್ಮ ಮಾಡುವವನಾಗಬೇಡ, ಕರ್ಮ ಮಾಡದಿರುವುದರಲ್ಲೂ ಆಸಕ್ತನಾಗಬೇಡ.',
        hi: 'तुम्हारा अधिकार केवल कर्म करने में है, उसके फलों में कभी नहीं। फल के लिए ही कर्म करने वाले मत बनो, और कर्म न करने में भी मन मत लगाओ।',
        en: 'Your right is to the work alone, and never to its fruits. Do not let the fruits be your reason to act, and do not cling to inaction either.',
      },
      today: {
        kn: 'ಇಂದಿನ ಮಾರಾಟದ ಲೆಕ್ಕ ಬಿಡಿ. ಮುಂದಿರುವ ಗ್ರಾಹಕರಿಗೆ ಚೆನ್ನಾಗಿ ಸೇವೆ ಮಾಡಿ.',
        hi: 'आज बिक्री का हिसाब छोड़िए और सामने खड़े ग्राहक की अच्छी सेवा कीजिए।',
        en: 'Forget the day’s sales figure and serve the customer in front of you well.',
      },
    },
    {
      ref: '3.8',
      meaning: {
        kn: 'ನಿನಗೆ ನಿಯತವಾದ ಕರ್ಮವನ್ನು ಮಾಡು. ಸುಮ್ಮನಿರುವುದಕ್ಕಿಂತ ಕರ್ಮ ಮಾಡುವುದು ಮೇಲು. ಕರ್ಮವಿಲ್ಲದೆ ನಿನ್ನ ದೇಹದ ನಿರ್ವಹಣೆಯೂ ಸಾಗುವುದಿಲ್ಲ.',
        hi: 'अपना नियत कर्म करो। कर्म न करने से कर्म करना श्रेष्ठ है। कर्म के बिना तो तुम्हारे शरीर का निर्वाह भी नहीं हो सकता।',
        en: 'Do the work that is yours to do, for action is better than inaction. Without action you could not even keep your body going.',
      },
      today: {
        kn: 'ಬಹಳ ದಿನದಿಂದ ಮುಂದೂಡಿದ ಒಂದು ಕೆಲಸವನ್ನು ಬೆಳಿಗ್ಗೆಯೇ ಮುಗಿಸಿ.',
        hi: 'कई दिनों से टलता हुआ एक काम आज सुबह ही निपटाइए।',
        en: 'Finish the one task you keep putting off, before lunch.',
      },
    },
    {
      ref: '2.48',
      meaning: {
        kn: 'ಧನಂಜಯ, ಯೋಗದಲ್ಲಿ ನೆಲೆಸಿ, ಆಸಕ್ತಿಯನ್ನು ಬಿಟ್ಟು, ಗೆಲುವು ಸೋಲುಗಳಲ್ಲಿ ಸಮನಾಗಿದ್ದು ಕರ್ಮಗಳನ್ನು ಮಾಡು. ಆ ಸಮಭಾವವೇ ಯೋಗ.',
        hi: 'हे धनंजय, योग में स्थित होकर, आसक्ति छोड़कर, सफलता और असफलता में समान रहकर कर्म करो। यही समता योग कहलाती है।',
        en: 'Dhananjaya, act while rooted in yoga, letting go of attachment and staying even in success and in failure. That evenness is called yoga.',
      },
      today: {
        kn: 'ಆರ್ಡರ್ ಸಿಕ್ಕರೂ ತಪ್ಪಿದರೂ, ಮುಂದಿನ ಕರೆಯನ್ನು ಅದೇ ಶಾಂತಿಯಿಂದ ಮಾಡಿ.',
        hi: 'ऑर्डर मिले या छूट जाए, अगला फ़ोन उसी शांति से कीजिए।',
        en: 'Whether you win the order or lose it, make the next call in the same calm voice.',
      },
    },
    {
      ref: '16.21',
      meaning: {
        kn: 'ಕಾಮ, ಕ್ರೋಧ ಮತ್ತು ಲೋಭ, ಇವು ಆತ್ಮನಾಶ ಮಾಡುವ ನರಕದ ಮೂರು ಬಾಗಿಲುಗಳು. ಆದ್ದರಿಂದ ಈ ಮೂರನ್ನೂ ಬಿಡಬೇಕು.',
        hi: 'काम, क्रोध और लोभ, ये आत्मा का नाश करने वाले नरक के तीन द्वार हैं। इसलिए इन तीनों को छोड़ देना चाहिए।',
        en: 'Craving, anger and greed are the three gates of hell that destroy the self. So give up all three.',
      },
      today: {
        kn: 'ಕೋಪದಲ್ಲಿ ಬರೆದ ಸಂದೇಶವನ್ನು ಕಳಿಸಬೇಡಿ. ಒಂದು ಗಂಟೆ ಕಾಯಿರಿ.',
        hi: 'गुस्से में लिखा संदेश मत भेजिए। एक घंटा रुकिए।',
        en: 'If you write a message in anger today, wait an hour before you send it.',
      },
    },
    {
      ref: '2.50',
      meaning: {
        kn: 'ಸಮಬುದ್ಧಿಯುಳ್ಳವನು ಪುಣ್ಯ ಪಾಪಗಳೆರಡನ್ನೂ ಇಲ್ಲಿಯೇ ಬಿಡುತ್ತಾನೆ. ಆದ್ದರಿಂದ ಯೋಗದಲ್ಲಿ ತೊಡಗು. ಕರ್ಮಗಳಲ್ಲಿನ ಕುಶಲತೆಯೇ ಯೋಗ.',
        hi: 'समबुद्धि वाला व्यक्ति पुण्य और पाप दोनों को यहीं छोड़ देता है। इसलिए योग में लग जाओ। कर्मों में कुशलता ही योग है।',
        en: 'One of even understanding leaves behind both good and bad deeds here in this life. So take up yoga. Yoga is skill in action.',
      },
      today: {
        kn: 'ದಿನವೂ ಮಾಡುವ ಒಂದು ಕೆಲಸವನ್ನು ಇಂದು ಇನ್ನಷ್ಟು ಅಚ್ಚುಕಟ್ಟಾಗಿ ಮಾಡಿ.',
        hi: 'रोज़ का कोई एक काम आज और भी सफ़ाई से कीजिए।',
        en: 'Take one routine job, such as packing or billing, and do it beautifully.',
      },
    },
    {
      ref: '4.22',
      meaning: {
        kn: 'ತಾನಾಗಿ ಬಂದದ್ದರಲ್ಲಿ ತೃಪ್ತನಾದವನು, ದ್ವಂದ್ವಗಳನ್ನು ಮೀರಿದವನು, ಅಸೂಯೆಯಿಲ್ಲದವನು, ಗೆಲುವು ಸೋಲುಗಳಲ್ಲಿ ಸಮನಾದವನು ಕರ್ಮ ಮಾಡಿದರೂ ಬಂಧನಕ್ಕೆ ಒಳಗಾಗುವುದಿಲ್ಲ.',
        hi: 'जो अपने आप मिले उसमें संतुष्ट है, द्वंद्वों से परे है, ईर्ष्या से मुक्त है और सफलता-असफलता में समान है, वह कर्म करके भी नहीं बँधता।',
        en: 'One who is content with what comes, beyond the pairs of opposites, free of envy and even in success and failure is not bound, even while acting.',
      },
      today: {
        kn: 'ಪ್ರತಿಸ್ಪರ್ಧಿಯನ್ನು ನೋಡಿ ಅಳೆಯಬೇಡಿ. ಇಂದು ನಿಮ್ಮ ವ್ಯಾಪಾರದ ಒಂದು ಒಳ್ಳೆಯದನ್ನು ಬರೆದಿಡಿ.',
        hi: 'दूसरों की दुकान से तुलना छोड़िए। आज अपने व्यापार की एक अच्छी बात लिखिए।',
        en: 'Stop checking the competitor for a day. Write down one thing your own business does well.',
      },
    },
    {
      ref: '18.26',
      meaning: {
        kn: 'ಆಸಕ್ತಿಯಿಂದ ಮುಕ್ತನಾದ, ನಾನೇ ಎಂದು ಹೇಳಿಕೊಳ್ಳದ, ಧೈರ್ಯ ಮತ್ತು ಉತ್ಸಾಹವುಳ್ಳ, ಗೆಲುವು ಸೋಲುಗಳಲ್ಲಿ ವಿಚಲಿತನಾಗದ ಕರ್ತೃವನ್ನು ಸಾತ್ತ್ವಿಕ ಎನ್ನುತ್ತಾರೆ.',
        hi: 'जो आसक्ति से मुक्त है, अपना बखान नहीं करता, धैर्य और उत्साह से भरा है और सफलता-असफलता में विचलित नहीं होता, वह कर्ता सात्त्विक कहलाता है।',
        en: 'A doer who is free of attachment, who does not boast, who is full of steadiness and zeal and is unmoved by success or failure is called sattvic.',
      },
      today: {
        kn: 'ಇಂದಿನ ಯಶಸ್ಸಿನ ಶ್ರೇಯಸ್ಸನ್ನು ನಿಮ್ಮ ತಂಡದ ಒಬ್ಬರಿಗೆ ಕೊಡಿ.',
        hi: 'आज की सफलता का श्रेय अपनी टीम के किसी साथी को दीजिए।',
        en: 'Give the credit for something good today to a person on your team, by name.',
      },
    },
    {
      ref: '17.20',
      meaning: {
        kn: 'ಕೊಡುವುದು ಕರ್ತವ್ಯವೆಂದು ತಿಳಿದು, ಪ್ರತಿಫಲ ಕೊಡಲಾಗದವರಿಗೆ, ಸರಿಯಾದ ಸ್ಥಳದಲ್ಲಿ, ಸರಿಯಾದ ಕಾಲದಲ್ಲಿ, ಯೋಗ್ಯರಿಗೆ ಕೊಡುವ ದಾನವನ್ನು ಸಾತ್ತ್ವಿಕ ದಾನ ಎನ್ನುತ್ತಾರೆ.',
        hi: 'देना कर्तव्य है, ऐसा समझकर, बदले में कुछ न दे सकने वाले योग्य व्यक्ति को, उचित स्थान और समय पर दिया गया दान सात्त्विक माना गया है।',
        en: 'A gift given because it is right to give, to a worthy person who can do nothing in return, at the right place and time, is held to be sattvic.',
      },
      today: {
        kn: 'ಇಂದಿನ ಗಳಿಕೆಯ ಒಂದು ಸಣ್ಣ ಭಾಗವನ್ನು ಸದ್ದಿಲ್ಲದೆ ದಾನಕ್ಕೆ ತೆಗೆದಿಡಿ.',
        hi: 'आज की कमाई का एक छोटा हिस्सा चुपचाप दान के लिए अलग रखिए।',
        en: 'Set aside a small part of today’s earnings to give, and tell nobody.',
      },
    },
    {
      ref: '5.10',
      meaning: {
        kn: 'ಕರ್ಮಗಳನ್ನು ಬ್ರಹ್ಮನಿಗೆ ಅರ್ಪಿಸಿ, ಆಸಕ್ತಿಯನ್ನು ಬಿಟ್ಟು ಕರ್ಮ ಮಾಡುವವನಿಗೆ ಪಾಪ ಅಂಟುವುದಿಲ್ಲ, ತಾವರೆ ಎಲೆಗೆ ನೀರು ಅಂಟದಂತೆ.',
        hi: 'जो अपने कर्म ब्रह्म को अर्पित करके, आसक्ति छोड़कर कर्म करता है, उसे पाप नहीं छूता, जैसे कमल के पत्ते को जल नहीं छूता।',
        en: 'One who acts by placing every action in Brahman and letting go of attachment is not stained by wrong, as a lotus leaf is not wetted by water.',
      },
      today: {
        kn: 'ಅಂಗಡಿ ಅಥವಾ ಕಚೇರಿ ತೆರೆಯುವಾಗ ದಿನದ ಮೊದಲ ಕೆಲಸವನ್ನು ದೇವರಿಗೆ ಅರ್ಪಿಸಿ.',
        hi: 'दुकान या दफ़्तर खोलते समय दिन का पहला काम भगवान को अर्पित कीजिए।',
        en: 'As you open the shop or the laptop, offer the first task of the day to God.',
      },
    },
    {
      ref: '3.19',
      meaning: {
        kn: 'ಆದ್ದರಿಂದ ಆಸಕ್ತಿಯಿಲ್ಲದೆ, ಮಾಡಬೇಕಾದ ಕರ್ಮವನ್ನು ಸದಾ ಚೆನ್ನಾಗಿ ಮಾಡು. ಆಸಕ್ತಿಯಿಲ್ಲದೆ ಕರ್ಮ ಮಾಡುವವನು ಪರಮಪದವನ್ನು ಪಡೆಯುತ್ತಾನೆ.',
        hi: 'इसलिए आसक्ति छोड़कर, जो कर्म करना चाहिए उसे सदा अच्छी तरह करो। बिना आसक्ति के कर्म करने वाला परम पद पाता है।',
        en: 'So always do well the work that has to be done, without attachment. One who works without attachment reaches the highest.',
      },
      today: {
        kn: 'ಮಾಡುವುದಾಗಿ ಮಾತು ಕೊಟ್ಟ ಒಂದು ಕೆಲಸವನ್ನು, ಯಾರೂ ನೆನಪಿಸುವ ಮೊದಲೇ ಮಾಡಿ.',
        hi: 'जिस काम का वचन दिया है, उसे किसी के याद दिलाने से पहले कर दीजिए।',
        en: 'Keep one promise to a customer before they have to remind you.',
      },
    },
  ],
};
