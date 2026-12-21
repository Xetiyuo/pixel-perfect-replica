import touch from "@/assets/touch.asset.json";
import sound from "@/assets/sound.asset.json";
import vision from "@/assets/vision.asset.json";
import alert from "@/assets/alert.asset.json";
export type Lang = "kz" | "ru" | "en";
export type Words = readonly [string, string, string];
export const text = (lang: Lang, words: Words) => words[lang === "kz" ? 0 : lang === "ru" ? 1 : 2];
export const products = [
  {
    name: "SEZIM TOUCH",
    image: touch.url,
    price: 24990,
    type: ["Ақылды қолғап", "Умная перчатка", "Smart glove"] as Words,
    description: [
      "Әр қимылдың өз дауысы бар. Ым тілін сөзге айналдырыңыз.",
      "У каждого жеста есть голос. Превратите жесты в речь.",
      "Every gesture has a voice. Turn sign language into speech.",
    ] as Words,
    features: [
      [
        "Ым тілін сөзге және мәтінге айналдыру",
        "Жесты в речь и текст",
        "Sign language to speech and text",
      ],
      [
        "Қазақ, орыс және ағылшын тілдері",
        "Казахский, русский и английский",
        "Kazakh, Russian and English",
      ],
      [
        "Жеке қимылдарды үйренетін AI",
        "AI изучает личные жесты",
        "AI learns personalized gestures",
      ],
      [
        "SOS сигналы және діріл арқылы кері байланыс",
        "SOS и виброотклик",
        "Emergency signals and vibration feedback",
      ],
    ] as Words[],
  },
  {
    name: "SEZIM SOUND",
    image: sound.url,
    price: 19990,
    type: ["AI құлаққап", "AI наушники", "AI headphones"] as Words,
    description: [
      "Тыңдаңыз. Түсініңіз. Тілге қарамастан байланысыңыз.",
      "Слушайте. Понимайте. Общайтесь без языковых барьеров.",
      "Listen. Understand. Connect beyond language barriers.",
    ] as Words,
    features: [
      [
        "Нақты уақыттағы сөйлеуді тану және аудару",
        "Распознавание речи и перевод",
        "Real-time speech recognition and translation",
      ],
      [
        "Мәтінді дауыстап оқу және хабарландырулар",
        "Чтение текста и уведомлений",
        "Text-to-speech and phone notifications",
      ],
      [
        "Шуды азайту және дауыстық командалар",
        "Шумоподавление и голосовые команды",
        "Noise reduction and voice commands",
      ],
      [
        "SEZIM құрылғыларымен байланысу",
        "Подключение устройств SEZIM",
        "Connects with other SEZIM devices",
      ],
    ] as Words[],
  },
  {
    name: "SEZIM VISION",
    image: vision.url,
    price: 39990,
    type: ["Ақылды көзілдірік", "Умные очки", "Smart glasses"] as Words,
    description: [
      "Әлемді жаңа қырынан сезініңіз. AI сіздің көмекшіңіз.",
      "Ощутите мир по-новому. AI рядом с вами.",
      "Experience a new perspective. Let AI be your guide.",
    ] as Words,
    features: [
      [
        "Нысандарды, түстерді және банкноттарды тану",
        "Распознавание объектов, цветов и банкнот",
        "Object, color and banknote recognition",
      ],
      ["Құжаттар мен белгілерді оқу", "Чтение документов и вывесок", "Read documents and signs"],
      [
        "Айналаны AI арқылы сипаттау",
        "AI-описание окружающего мира",
        "AI descriptions of surroundings",
      ],
      [
        "Көрінетін кедергілерді анықтау",
        "Обнаружение видимых препятствий",
        "Detects visible obstacles",
      ],
    ] as Words[],
  },
  {
    name: "SEZIM ALERT",
    image: alert.url,
    price: 14990,
    type: ["Ақылды білезік", "Умный браслет", "Smart bracelet"] as Words,
    description: [
      "Маңызды сәттерді жіберіп алмаңыз. Дыбысты сезініңіз.",
      "Не упускайте важное. Почувствуйте звук.",
      "Never miss what matters. Feel the sound around you.",
    ] as Words,
    features: [
      [
        "Есік қоңырауы және телефон қоңырауы",
        "Дверной звонок и телефон",
        "Doorbell and phone call notifications",
      ],
      [
        "Көлік сигналы мен өрт дабылы",
        "Автомобильный сигнал и пожарная тревога",
        "Car horn and fire alarm alerts",
      ],
      [
        "Қоршаған ортадағы маңызды дыбыстар",
        "Важные звуки вокруг",
        "Important environmental sounds",
      ],
      ["Әртүрлі діріл үлгілері", "Разные вибрационные паттерны", "Distinct vibration patterns"],
    ] as Words[],
  },
];
const phrases: Words[] = [
  [
    "Ең жақын автобус аялдамасы қай жерде?",
    "Где ближайшая автобусная остановка?",
    "Where is the nearest bus stop?",
  ],
  ["Сәлем!", "Здравствуйте!", "Hello!"],
  ["Маған көмектесіңізші.", "Помогите мне, пожалуйста.", "Please help me."],
  ["Рақмет!", "Спасибо!", "Thank you!"],
];
export function translateDemo(input: string, from: Lang, to: Lang): string | null {
  if (from === to) return input;
  const phrase = phrases.find((p) => text(from, p).toLowerCase() === input.trim().toLowerCase());
  return phrase ? text(to, phrase) : null;
}
