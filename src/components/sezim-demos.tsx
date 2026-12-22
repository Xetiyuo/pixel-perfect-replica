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
export { Assistant, Translator, CameraDemo } from "./sezim-live-tools";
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
