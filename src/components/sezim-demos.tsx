import { useState, useEffect } from "react";
import {
  Sparkles,
  Send,
  ArrowRightLeft,
  Copy,
  Volume2,
  Upload,
  Camera,
  MapPin,
  Plus,
  Minus,
  RotateCcw,
  Check,
  Bluetooth,
  Hand,
  Headphones,
  Smartphone,
  MessageCircle,
  Play,
  ArrowRight,
} from "lucide-react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { text, translateDemo, type Lang, type Words } from "@/lib/sezim";
export function LanguageSelect({
  value,
  onChange,
  label,
}: {
  value: Lang;
  onChange: (v: Lang) => void;
  label: string;
}) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as Lang)}>
      <SelectTrigger aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="kz">Қазақша</SelectItem>
        <SelectItem value="ru">Русский</SelectItem>
        <SelectItem value="en">English</SelectItem>
      </SelectContent>
    </Select>
  );
}
export function DemoBadge({ lang }: { lang: Lang }) {
  return (
    <span className="demo-badge">
      <span />
      {text(lang, ["Интерактивті прототип", "Интерактивный прототип", "Interactive prototype"])}
    </span>
  );
}
export function Assistant({ lang }: { lang: Lang }) {
  const t = (w: Words) => text(lang, w);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ user: boolean; value: string }[]>([]);
  const prompts: Words[] = [
    ["Менің алдымда не бар?", "Что передо мной?", "What is in front of me?"],
    ["Мына мәтінді оқып бер", "Прочитай этот текст", "Read this text"],
    ["Ағылшын тіліне аудар", "Переведи на английский", "Translate into English"],
    ["Маған көмектес", "Помоги мне", "Help me"],
  ];
  function send(value: string) {
    if (!value.trim()) return;
    let reply = t([
      "Бұл — демонстрация. Мен мәтінді оқу, аудару және құрылғыларды қосу жолдарын көрсете аламын. Нақты AI қосылмаған.",
      "Это демонстрация. Я могу показать чтение, перевод и подключение устройств. Настоящий AI не подключён.",
      "This is a demonstration. I can show reading, translation and device connection. No live AI is connected.",
    ]);
    if (prompts.slice(0, 2).some((p) => t(p) === value))
      reply = t([
        "Демо мысал: «Алдыңызда үстел мен орындық бар». Бұл нақты камера талдауы емес.",
        "Демо-пример: «Перед вами стол и стул». Это не анализ камеры.",
        "Sample response: “There is a table and a chair ahead.” This is not a camera analysis.",
      ]);
    if (value === t(prompts[2]!))
      reply =
        "“Please help me.” — " + t(["мысал аударма", "пример перевода", "example translation"]);
    setMessages((m) => [...m, { user: true, value }, { user: false, value: reply }]);
    setInput("");
  }
  return (
    <div className="chat-demo">
      <div className="chat-top">
        <span className="icon-box">
          <Sparkles size={20} />
        </span>
        <div>
          <b>SEZIM Assistant</b>
          <p>
            {t([
              "Сіздің цифрлық көмекшіңіз",
              "Ваш цифровой помощник",
              "Your everyday AI companion",
            ])}
          </p>
        </div>
        <DemoBadge lang={lang} />
      </div>
      <div className="messages" aria-live="polite">
        <div className="message ai">
          {t([
            "Сәлем! Мен SEZIM көмекшісімін. Қалай көмектесе аламын?",
            "Здравствуйте! Я помощник SEZIM. Чем могу помочь?",
            "Hello! I’m your SEZIM assistant. How can I help?",
          ])}
        </div>
        {messages.map((m, i) => (
          <div key={i} className={"message " + (m.user ? "user" : "ai")}>
            {m.value}
          </div>
        ))}
      </div>
      <div className="quick-prompts">
        {prompts.map((p) => (
          <button key={p[0]} onClick={() => send(t(p))}>
            {t(p)} <ArrowRight size={12} />
          </button>
        ))}
      </div>
      <form
        className="chat-input"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <input
          aria-label={t(["Хабарлама", "Сообщение", "Chat message"])}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t(["Сұрағыңызды жазыңыз…", "Напишите вопрос…", "Ask me anything…"])}
          maxLength={1000}
        />
        <button
          className="send-button"
          aria-label={t(["Жіберу", "Отправить", "Send message"])}
          disabled={!input.trim()}
        >
          <Send size={19} />
        </button>
      </form>
    </div>
  );
}
export function Translator({ lang }: { lang: Lang }) {
  const t = (w: Words) => text(lang, w);
  const [from, setFrom] = useState<Lang>("en");
  const [to, setTo] = useState<Lang>("kz");
  const [input, setInput] = useState("Where is the nearest bus stop?");
  const [copied, setCopied] = useState(false);
  const [speech, setSpeech] = useState(false);
  useEffect(() => setSpeech("speechSynthesis" in window), []);
  const output = translateDemo(input, from, to);
  return (
    <div className="translation-demo">
      <DemoBadge lang={lang} />
      <p className="muted">
        {t([
          "4 дайын сөйлемді аудару: аялдама, сәлемдесу, көмек, рақмет.",
          "Перевод 4 готовых фраз: остановка, приветствие, помощь, спасибо.",
          "Four sample phrases: bus stop, hello, help and thank you.",
        ])}
      </p>
      <div className="language-pair">
        <LanguageSelect label="Source language" value={from} onChange={setFrom} />
        <button
          className="icon-button"
          aria-label="Swap languages"
          onClick={() => {
            setFrom(to);
            setTo(from);
            if (output) setInput(output);
          }}
        >
          <ArrowRightLeft size={18} />
        </button>
        <LanguageSelect label="Target language" value={to} onChange={setTo} />
      </div>
      <textarea
        aria-label={t(["Аударылатын мәтін", "Текст для перевода", "Text to translate"])}
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          setCopied(false);
        }}
        maxLength={1000}
      />
      <div className="translation-output" aria-live="polite">
        {output ??
          t([
            "Бұл сөйлем демода жоқ. Дайын мысалды қолданыңыз.",
            "Этой фразы нет в демо. Используйте готовый пример.",
            "This phrase is not in the demo. Try a sample phrase.",
          ])}
      </div>
      <div className="row">
        <button
          className="button small secondary"
          disabled={!output}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(output!);
              setCopied(true);
            } catch {
              setCopied(false);
            }
          }}
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}{" "}
          {t(copied ? ["Көшірілді", "Скопировано", "Copied"] : ["Көшіру", "Копировать", "Copy"])}
        </button>
        <button
          className="button small secondary"
          disabled={!output || !speech}
          onClick={() => {
            const utterance = new SpeechSynthesisUtterance(output!);
            utterance.lang = to === "kz" ? "kk-KZ" : to === "ru" ? "ru-RU" : "en-US";
            window.speechSynthesis.speak(utterance);
          }}
        >
          <Volume2 size={16} />
          {t(["Тыңдау", "Слушать", "Listen"])}
        </button>
      </div>
      <p className="fineprint">
        {t([
          "Дауыстап оқу браузердегі дауыстарға байланысты.",
          "Озвучивание зависит от голосов браузера.",
          "Speech playback depends on your browser’s available voices.",
        ])}
      </p>
    </div>
  );
}
export function CameraDemo({ lang }: { lang: Lang }) {
  const t = (w: Words) => text(lang, w);
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(false);
  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url],
  );
  return (
    <div className="camera-demo">
      <DemoBadge lang={lang} />
      <label className="upload-zone">
        {url ? (
          <img
            src={url}
            alt={t(["Жүктелген сурет", "Загруженное изображение", "Uploaded image"])}
          />
        ) : (
          <>
            <Upload size={32} />
            <b>{t(["Суретті жүктеңіз", "Загрузите изображение", "Upload an image"])}</b>
            <span>JPG, PNG, WEBP · 5 MB</span>
          </>
        )}
        <input
          aria-label="Upload image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            if (
              file.size > 5 * 1024 * 1024 ||
              !["image/jpeg", "image/png", "image/webp"].includes(file.type)
            ) {
              setError(
                t([
                  "5 MB дейінгі JPG, PNG немесе WEBP таңдаңыз.",
                  "Выберите JPG, PNG или WEBP до 5 MB.",
                  "Choose a JPG, PNG or WEBP under 5 MB.",
                ]),
              );
              return;
            }
            setError("");
            setUrl(URL.createObjectURL(file));
            setResult(false);
          }}
        />
      </label>
      {error && <p role="alert">{error}</p>}
      <button className="button" disabled={!url} onClick={() => setResult(true)}>
        <Camera size={17} />
        {t(["AI арқылы анықтау", "Определить с AI", "Describe with AI"])}
      </button>
      {result && (
        <div className="translation-output" aria-live="polite">
          {t([
            "Демо сипаттама: жарық бөлмеде үстел мен орындық орналасқан. Бұл дайын мысал, жүктелген суреттің нақты талдауы емес. Сурет құрылғыңыздан жіберілмейді.",
            "Демо-описание: стол и стул в светлой комнате. Это готовый пример, а не анализ вашего изображения. Фото не покидает ваше устройство.",
            "Sample description: a table and chair in a bright room. This is a preset example, not an analysis of your image. Your image stays on your device.",
          ])}
        </div>
      )}
    </div>
  );
}
export function AccessMap({ lang }: { lang: Lang }) {
  const t = (w: Words) => text(lang, w);
  const [filter, setFilter] = useState(-1);
  const [selected, setSelected] = useState(-1);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [points, setPoints] = useState([
    { name: "Demo 01", x: 180, y: 130, category: 0 },
    { name: "Demo 02", x: 410, y: 210, category: 1 },
    { name: "Demo 03", x: 285, y: 330, category: 2 },
    { name: "Demo 04", x: 530, y: 380, category: 3 },
  ]);
  const cats: Words[] = [
    ["Пандустар", "Пандусы", "Ramps"],
    ["Қолжетімді кіреберістер", "Доступные входы", "Accessible entrances"],
    ["Лифттер", "Лифты", "Elevators"],
    ["Тұрақтар", "Парковки", "Parking"],
    ["Дәретханалар", "Туалеты", "Accessible toilets"],
    ["Кедергісіз жолдар", "Безбарьерные маршруты", "Barrier-free routes"],
    ["Оқу орындары", "Учебные заведения", "Educational institutions"],
  ];
  return (
    <div className="access-map">
      <div className="map-sidebar">
        <DemoBadge lang={lang} />
        <h3>{t(["Талғар, Қазақстан", "Талгар, Казахстан", "Talgar, Kazakhstan"])}</h3>
        <p className="muted">
          {t([
            "Тексерілмеген демо нүктелер. Бұл навигация құралы емес.",
            "Непроверенные демо-точки. Не использовать для навигации.",
            "Unverified sample locations. Not a navigation tool.",
          ])}
        </p>
        <button
          className={"map-filter " + (filter === -1 ? "selected" : "")}
          onClick={() => setFilter(-1)}
        >
          {t(["Барлығы", "Все", "All locations"])}
        </button>
        {cats.map((c, i) => (
          <button
            className={"map-filter " + (filter === i ? "selected" : "")}
            key={c[0]}
            onClick={() => setFilter(i)}
          >
            <MapPin size={15} />
            {t(c)}
          </button>
        ))}
        <button className="button small" onClick={() => setAdding(!adding)}>
          <Plus size={16} />
          {t(["Орын қосу", "Добавить место", "Add location"])}
        </button>
        {adding && (
          <form
            className="map-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (!name.trim()) return;
              setPoints((p) => [
                ...p,
                { name: name.trim(), x: 340, y: 245, category: filter < 0 ? 0 : filter },
              ]);
              setName("");
              setAdding(false);
            }}
          >
            <input
              required
              maxLength={80}
              aria-label="Location name"
              placeholder={t(["Орын атауы", "Название места", "Location name"])}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <button className="button small">
              {t(["Демоға қосу", "Добавить в демо", "Add to demo"])}
            </button>
          </form>
        )}
      </div>
      <div className="map-canvas">
        <TransformWrapper minScale={0.7} maxScale={3} wheel={{ step: 0.08 }}>
          <>
            {/* controls live inside the transform context */}
            <MapControls />
            <TransformComponent wrapperStyle={{ width: "100%", height: "100%" }}>
              <svg
                viewBox="0 0 700 480"
                width="700"
                height="480"
                aria-label="Talgar schematic demonstration map"
              >
                <defs>
                  <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
                    <path
                      d="M 48 0 L 0 0 0 48"
                      fill="none"
                      stroke="var(--border)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="700" height="480" fill="var(--secondary)" />
                <rect width="700" height="480" fill="url(#grid)" />
                <path
                  d="M 550 -20 Q 430 160 590 300 T 560 510"
                  stroke="var(--primary)"
                  opacity=".2"
                  strokeWidth="45"
                  fill="none"
                />
                {[100, 220, 350].map((y) => (
                  <path
                    key={y}
                    d={`M 0 ${y} L 700 ${y + 40}`}
                    stroke="var(--border)"
                    strokeWidth="14"
                  />
                ))}
                {[140, 310, 460].map((x) => (
                  <path
                    key={x}
                    d={`M ${x} 0 L ${x + 45} 480`}
                    stroke="var(--border)"
                    strokeWidth="12"
                  />
                ))}
                <text x="300" y="90" fill="var(--muted-foreground)" fontSize="24" letterSpacing="6">
                  ТАЛҒАР
                </text>
                {points.map(
                  (p, i) =>
                    (filter === -1 || filter === p.category) && (
                      <g
                        key={i}
                        role="button"
                        tabIndex={0}
                        aria-label={p.name}
                        onClick={() => setSelected(i)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") setSelected(i);
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        <circle cx={p.x} cy={p.y} r="23" fill="var(--primary)" opacity=".15" />
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r="12"
                          fill="var(--primary)"
                          stroke="var(--foreground)"
                          strokeWidth="2"
                        />
                      </g>
                    ),
                )}
              </svg>
            </TransformComponent>
          </>
        </TransformWrapper>
        <span className="map-caption">
          {t([
            "Схемалық демо карта · географиялық дәлдік жоқ",
            "Схематическая демо-карта · не географически точная",
            "Schematic demo map · not geographically accurate",
          ])}
        </span>
        {selected >= 0 && (
          <div className="map-popup">
            <b>{points[selected]?.name}</b>
            <p>
              {t([
                "Демо деректер — қолжетімділік тексерілмеген",
                "Демо-данные — доступность не проверена",
                "Demo data — accessibility not verified",
              ])}
            </p>
            <button
              className="icon-button"
              aria-label="Close location"
              onClick={() => setSelected(-1)}
            >
              ×
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
function MapControls() {
  return <TransformWrapperControls />;
}
import { useControls } from "react-zoom-pan-pinch";
function TransformWrapperControls() {
  const { zoomIn, zoomOut, resetTransform } = useControls();
  return (
    <div className="map-controls">
      <button aria-label="Zoom in" onClick={() => zoomIn()}>
        <Plus size={18} />
      </button>
      <button aria-label="Zoom out" onClick={() => zoomOut()}>
        <Minus size={18} />
      </button>
      <button aria-label="Reset map" onClick={() => resetTransform()}>
        <RotateCcw size={16} />
      </button>
    </div>
  );
}
export function Conversation({ lang }: { lang: Lang }) {
  const t = (w: Words) => text(lang, w);
  const [step, setStep] = useState(0);
  const steps: Words[] = [
    ["Қолғап қимылды таниды", "Перчатка распознаёт жест", "The glove recognizes a gesture"],
    [
      "AI қимылды сөзге айналдырады",
      "AI превращает жест в речь",
      "AI converts the gesture into speech",
    ],
    [
      "Құлаққап аударманы ойнатады",
      "Наушники воспроизводят перевод",
      "Headphones play the translation",
    ],
    [
      "Жауап сөйлеу арқылы беріледі",
      "Собеседник отвечает голосом",
      "The other person responds by speaking",
    ],
    [
      "AI жауапты мәтінге айналдырады",
      "AI превращает ответ в текст",
      "AI transcribes the spoken response",
    ],
    [
      "Хабарлама смартфонда көрінеді",
      "Сообщение появляется на смартфоне",
      "The message appears on the phone",
    ],
  ];
  return (
    <div className="conversation">
      <DemoBadge lang={lang} />
      <div className="conversation-people">
        <div className={"person " + (step < 3 ? "active" : "")}>
          <Hand size={36} />
          <b>SEZIM TOUCH</b>
          <div className="speech-bubble">
            {t(["Сәлем! Қалайсыз?", "Здравствуйте! Как дела?", "Hello! How are you?"])}
          </div>
        </div>
        <div className="connection-line">
          <Bluetooth size={22} />
          <ArrowRight size={26} />
          <Smartphone size={34} />
        </div>
        <div className={"person " + (step >= 3 ? "active" : "")}>
          <Headphones size={36} />
          <b>SEZIM SOUND</b>
          <div className="speech-bubble">
            {step >= 3 ? t(["Жақсы, рақмет!", "Хорошо, спасибо!", "Great, thank you!"]) : "…"}
          </div>
        </div>
      </div>
      <div className="step-dots">
        {steps.map((s, i) => (
          <button
            key={s[0]}
            aria-label={t(s)}
            onClick={() => setStep(i)}
            className={step === i ? "active" : ""}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <p className="step-caption" aria-live="polite">
        {step + 1}. {t(steps[step]!)}
      </p>
      <button className="button secondary small" onClick={() => setStep((step + 1) % 6)}>
        <Play size={15} />
        {t(["Келесі қадам", "Следующий шаг", "Next step"])}
      </button>
    </div>
  );
}
