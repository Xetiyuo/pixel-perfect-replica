import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  ArrowUpRight,
  ArrowRight,
  Play,
  Eye,
  Ear,
  MessageCircle,
  Accessibility,
  Globe,
  Check,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Bluetooth,
  Hand,
  Headphones,
  Glasses,
  Watch,
  Smartphone,
  Camera,
  Languages,
  MapPin,
  Heart,
  Settings,
  Volume2,
  UserRound,
  Menu,
  X,
  Sun,
  Moon,
  Type,
  Contrast,
  Activity,
  Mail,
  Send,
  Wifi,
  Signal,
  Battery,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { products, text, type Words, type Lang } from "@/lib/sezim";
import {
  Assistant,
  Translator,
  CameraDemo,
  AccessMap,
  Conversation,
  DemoBadge,
} from "@/components/sezim-demos";
import { sendContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact-schema";
import { AuthPanel, useSezimAuth } from "@/components/sezim-auth";
import { ProfilePanel } from "@/components/sezim-profile";
import { supabase } from "@/integrations/supabase/client";
import eco from "@/assets/eco.asset.json";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SEZIM AI — One World. Equal Opportunities." },
      {
        name: "description",
        content:
          "SEZIM AI — Қазақстандағы инклюзивті жасанды интеллект экожүйесі. Ақылды құрылғылар, қолжетімді байланыс және интерактивті демо.",
      },
      { property: "og:title", content: "SEZIM AI — One World. Equal Opportunities." },
      {
        property: "og:description",
        content:
          "Inclusive AI technology from Kazakhstan. Discover SEZIM smart devices and interactive prototypes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: eco.url },
      { name: "twitter:image", content: eco.url },
    ],
  }),
  component: Sezim,
});
function Brand() {
  return (
    <span className="brand">
      <span className="brand-symbol">
        <Activity size={24} />
      </span>
      <span>
        SEZIM <span className="brand-ai">AI</span>
      </span>
    </span>
  );
}
function Sezim() {
  const { user, loading: authLoading } = useSezimAuth();
  const queryClient = useQueryClient();
  const [lang, setLang] = useState<Lang>("kz");
  const t = (w: Words) => text(lang, w);
  const [ready, setReady] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [access, setAccess] = useState(false);
  const [light, setLight] = useState(false);
  const [contrast, setContrast] = useState(false);
  const [size, setSize] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [modal, setModal] = useState<string | null>(null);
  const [device, setDevice] = useState(0);
  const [appTab, setAppTab] = useState("home");
  const [demoTab, setDemoTab] = useState("assistant");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    setReady(true);
    try {
      const saved = localStorage.getItem("sezim-theme");
      setLight(
        saved ? saved === "light" : window.matchMedia("(prefers-color-scheme: light)").matches,
      );
    } catch {}
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "kz" ? "kk" : lang;
    document.documentElement.classList.toggle("light", light);
    document.documentElement.classList.toggle("high-contrast", contrast);
    document.documentElement.classList.toggle("reduce-motion", reduced);
    document.documentElement.style.fontSize = 16 + size * 2 + "px";
  }, [lang, light, contrast, reduced, size]);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem("sezim-theme", light ? "light" : "dark");
    } catch {}
  }, [light, ready]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("motion-enter");
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.08 },
    );
    document.querySelectorAll("main > section, .device-card").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setModal(null);
  }
  const nav: [string, Words][] = [
    ["home", ["Басты бет", "Главная", "Home"]],
    ["devices", ["Құрылғылар", "Устройства", "Devices"]],
    ["features", ["Мүмкіндіктер", "Возможности", "Features"]],
    ["how-it-works", ["Қалай жұмыс істейді?", "Как это работает?", "How it works"]],
    ["pricing", ["Бағалар", "Цены", "Pricing"]],
    ["contact", ["Байланыс", "Контакты", "Contact"]],
  ];
  useEffect(() => {
    if (user && modal === "login") setModal("profile");
    if (!user && modal === "profile") setModal("login");
  }, [user, modal]);
  const selected = products[device]!;
  const contact = useServerFn(sendContact);
  const mutation = useMutation({
    mutationFn: contact,
    onSuccess: (r) =>
      setNotice(
        t(
          r.ok
            ? [
                "Хабарламаңыз сақталды. Рақмет!",
                "Сообщение сохранено. Спасибо!",
                "Your message has been saved. Thank you!",
              ]
            : [
                "Хабарлама сақталмады. Қайталап көріңіз.",
                "Не удалось сохранить. Попробуйте ещё раз.",
                "Your message could not be saved. Please try again.",
              ],
        ),
      ),
    onError: () =>
      setNotice(
        t([
          "Қате орын алды. Қайталап көріңіз.",
          "Произошла ошибка. Повторите попытку.",
          "Something went wrong. Please try again.",
        ]),
      ),
  });
  const headings = (eyebrow: string, title: Words, desc: Words) => (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{t(title)}</h2>
      <p>{t(desc)}</p>
    </div>
  );
  const openApp = () => setModal("app");
  const appItems = [
    {
      id: "assistant",
      icon: Sparkles,
      label: ["AI көмекші", "AI помощник", "AI Assistant"] as Words,
    },
    {
      id: "devices",
      icon: Bluetooth,
      label: ["Құрылғылар", "Устройства", "Smart Devices"] as Words,
    },
    {
      id: "translate",
      icon: Languages,
      label: ["Аудармашы", "Переводчик", "Live Translate"] as Words,
    },
    { id: "sign", icon: Hand, label: ["Ым тілі", "Язык жестов", "Sign Language"] as Words },
    { id: "camera", icon: Camera, label: ["AI камера", "AI камера", "AI Camera"] as Words },
    {
      id: "sound",
      icon: Volume2,
      label: ["Дыбысты тану", "Распознавание звука", "Sound Recognition"] as Words,
    },
    { id: "avatar", icon: UserRound, label: ["AI аватар", "AI аватар", "AI Avatar"] as Words },
    {
      id: "map",
      icon: MapPin,
      label: ["Қолжетімді карта", "Доступная карта", "Accessible Map"] as Words,
    },
    {
      id: "family",
      icon: Heart,
      label: ["Отбасымен байланыс", "Связь с семьёй", "Family Connect"] as Words,
    },
    { id: "settings", icon: Settings, label: ["Баптаулар", "Настройки", "Settings"] as Words },
  ];
  const phone = (
    <div className="phone">
      <div className="phone-status">
        <b>9:41</b>
        <span>
          <Signal size={12} />
          <Wifi size={12} />
          <Battery size={15} />
        </span>
      </div>
      <div className="phone-island" />
      <div className="phone-header">
        <Brand />
        <span className="avatar">A</span>
      </div>
      <p className="phone-greeting">
        {t(["Қайырлы күн, Айдана!", "Добрый день, Айдана!", "Hello, Aidana!"])} <span>✦</span>
      </p>
      <h3>
        {t([
          "Бүгін әлемге бір қадам жақын.",
          "Сегодня на шаг ближе к миру.",
          "A little closer to the world.",
        ])}
      </h3>
      <button
        className="phone-assistant"
        onClick={() => {
          setAppTab("assistant");
          openApp();
        }}
      >
        <div className="mini-orb" />
        <div>
          <b>{t(["AI көмекші", "AI помощник", "AI Assistant"])}</b>
          <p>
            {t(["Мен сізге көмектесуге дайынмын", "Я готов помочь вам", "I’m here to help you"])}
          </p>
        </div>
        <ChevronRight size={17} />
      </button>
      <div className="phone-section-label">
        {t(["Сіздің мүмкіндіктеріңіз", "Ваши возможности", "Your possibilities"])}
      </div>
      <div className="phone-grid">
        {appItems.slice(1, 7).map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setAppTab(item.id);
              openApp();
            }}
          >
            <item.icon size={21} />
            <span>{t(item.label)}</span>
          </button>
        ))}
      </div>
      <div className="phone-connected">
        <Bluetooth size={15} />
        <span>SEZIM TOUCH</span>
        <span className="status-dot" />
        {t(["Қосылған · демо", "Подключено · демо", "Connected · demo"])}
      </div>
      <button
        className="sos-button"
        onClick={() => {
          setAppTab("sos");
          openApp();
        }}
      >
        <Heart size={15} />
        SOS <span>{t(["Жедел көмек", "Экстренная помощь", "Emergency help"])}</span>
      </button>
      <div className="phone-bottom">
        <Smartphone size={19} />
        <MapPin size={19} />
        <Heart size={19} />
        <Settings size={19} />
      </div>
      <div className="phone-homebar" />
    </div>
  );
  return (
    <>
      <a href="#main" className="skip-link">
        {t(["Мазмұнға өту", "Перейти к содержимому", "Skip to content"])}
      </a>
      <header className="site-header">
        <div className="nav-wrap">
          <a href="#home" aria-label="SEZIM AI home">
            <Brand />
          </a>
          <nav className={mobile ? "navigation open" : "navigation"} aria-label="Main navigation">
            {nav.map(([id, label]) => (
              <a key={id} href={"#" + id} onClick={() => setMobile(false)}>
                {t(label)}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <div className="language-switch" aria-label="Language">
              {(["kz", "ru", "en"] as Lang[]).map((l) => (
                <button
                  key={l}
                  aria-label={l === "kz" ? "Қазақша" : l === "ru" ? "Русский" : "English"}
                  aria-pressed={lang === l}
                  onClick={() => setLang(l)}
                  className={lang === l ? "active" : ""}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              className="icon-button theme-toggle"
              aria-label={t(
                light
                  ? ["Қараңғы режим", "Тёмная тема", "Dark mode"]
                  : ["Жарық режим", "Светлая тема", "Light mode"],
              )}
              aria-pressed={light}
              onClick={() => setLight(!light)}
            >
              {light ? <Moon size={19} /> : <Sun size={19} />}
            </button>
            <button
              className="login-button"
              disabled={authLoading}
              onClick={() => setModal(user ? "profile" : "login")}
            >
              {t(user ? ["Профиль", "Профиль", "Profile"] : ["Кіру", "Войти", "Log in"])}
              <ArrowUpRight size={15} />
            </button>
            <button className="button small header-app" onClick={openApp}>
              {t(["Қосымшаны көру", "Открыть приложение", "Explore the app"])}
              <ArrowUpRight size={15} />
            </button>
            <button
              aria-label="Open menu"
              className="mobile-toggle icon-button"
              onClick={() => setMobile(!mobile)}
            >
              {mobile ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="main">
        <section className="hero container" id="home">
          <div className="hero-copy">
            <span className="hero-tag">
              <span className="status-dot" />
              {t([
                "ҚАЗАҚСТАНДА ЖАСАЛҒАН ИНКЛЮЗИВТІ AI",
                "ИНКЛЮЗИВНЫЙ AI ИЗ КАЗАХСТАНА",
                "INCLUSIVE AI. MADE IN KAZAKHSTAN",
              ])}
            </span>
            <h1>
              {t(["Әлеммен байланысу —", "Связь с миром —", "Connecting with the world."])}
              <br />
              <span className="gradient-text">
                {t(["әр адамның құқығы.", "право каждого.", "A right for everyone."])}
              </span>
            </h1>
            <p className="hero-description">
              {t([
                "SEZIM AI — жасанды интеллект көмегімен адамдар арасындағы кедергілерді азайтатын инклюзивті технологиялық экожүйе.",
                "SEZIM AI — инклюзивная технологическая экосистема, которая сокращает барьеры между людьми с помощью искусственного интеллекта.",
                "SEZIM AI is an inclusive technology ecosystem that uses artificial intelligence to break down barriers between people.",
              ])}
            </p>
            <div className="hero-buttons">
              <a href="#devices" className="button">
                {t(["Жобамен танысу", "Узнать о проекте", "Discover SEZIM"])}
                <ArrowUpRight size={19} />
              </a>
              <button
                className="button secondary"
                onClick={() => {
                  document
                    .getElementById("demo")
                    ?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
                }}
              >
                <span className="play-circle">
                  <Play size={12} fill="currentColor" />
                </span>
                {t(["Демо нұсқасын көру", "Смотреть демо", "See it in action"])}
              </button>
            </div>
            <div className="hero-footnote">
              <span className="tiny-icons">
                <Eye size={15} />
                <Ear size={15} />
                <Hand size={15} />
              </span>
              <span>
                {t([
                  "Технология баршаға қолжетімді болуы керек.",
                  "Технологии должны быть доступны каждому.",
                  "Technology should include everyone.",
                ])}
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <img
              src={eco.url}
              alt={t([
                "SEZIM ақылды қолғап, құлаққап, көзілдірік, білезік және смартфон концептілері",
                "Концепты умной перчатки, наушников, очков, браслета и смартфона SEZIM",
                "SEZIM smart glove, headphones, glasses, bracelet and smartphone concepts",
              ])}
              fetchPriority="high"
            />
            <div className="visual-label label-touch">
              <span className="status-dot" />
              SEZIM TOUCH
            </div>
            <div className="visual-label label-sound">
              <span className="status-dot" />
              SEZIM SOUND
            </div>
            <div className="visual-label label-vision">
              <span className="status-dot" />
              SEZIM VISION
            </div>
            <div className="visual-label label-alert">
              <span className="status-dot" />
              SEZIM ALERT
            </div>
            <div className="visual-caption">
              <Sparkles size={13} />
              {t([
                "Бір экожүйе. Шексіз мүмкіндіктер.",
                "Одна экосистема. Безграничные возможности.",
                "One ecosystem. Endless possibilities.",
              ])}
            </div>
          </div>
        </section>
        <div className="promise-strip">
          <div className="container promise-inner">
            {(
              [
                [Globe, ["3 тілде сөйлейтін AI", "AI на трёх языках", "AI in 3 languages"]],
                [
                  ShieldCheck,
                  [
                    "Қолжетімділік — басты назарда",
                    "Доступность на первом месте",
                    "Accessibility first",
                  ],
                ],
                [Bluetooth, ["Біртұтас экожүйе", "Единая экосистема", "One connected ecosystem"]],
                [Heart, ["Адам үшін жасалған", "Создано для людей", "Designed for people"]],
              ] as const
            ).map(([Icon, label], i) => {
              const I = Icon as typeof Globe;
              return (
                <div key={i}>
                  <I size={20} />
                  <span>{t(label as Words)}</span>
                </div>
              );
            })}
          </div>
        </div>
        <section className="section container mission" id="features">
          {headings(
            "БІЗДІҢ МИССИЯ / OUR MISSION",
            [
              "Кедергі аз. Мүмкіндік көп.",
              "Меньше барьеров. Больше возможностей.",
              "Fewer barriers. More possibilities.",
            ],
            [
              "Әр адамның әлеммен байланысуға мүмкіндігі бар. Біз осы мүмкіндікті технологиямен кеңейтеміз.",
              "У каждого есть возможность быть частью мира. Мы расширяем её с помощью технологий.",
              "Everyone deserves to connect with the world. We use technology to make that possibility real.",
            ],
          )}
          <div className="accessibility-grid">
            {(
              [
                [
                  Eye,
                  ["Көру қолжетімділігі", "Доступность для зрения", "Visual accessibility"],
                  [
                    "Айналаны тану, мәтінді оқу және аудио сипаттама.",
                    "Распознавание окружения, чтение и аудиоописание.",
                    "Understand surroundings, read text and hear descriptions.",
                  ],
                ],
                [
                  Ear,
                  ["Есту қолжетімділігі", "Доступность для слуха", "Hearing accessibility"],
                  [
                    "Дыбысты мәтін мен дірілге айналдыру.",
                    "Преобразование звука в текст и вибрацию.",
                    "Turn everyday sounds into text and vibration.",
                  ],
                ],
                [
                  MessageCircle,
                  ["Сөйлеу қолжетімділігі", "Доступность речи", "Speech accessibility"],
                  [
                    "Ым тілінен еркін қарым-қатынасқа дейін.",
                    "От языка жестов к свободному общению.",
                    "From sign language to independent conversations.",
                  ],
                ],
                [
                  Accessibility,
                  ["Қозғалыс қолжетімділігі", "Доступность движения", "Mobility accessibility"],
                  [
                    "Кедергісіз орындар мен қолжетімді бағыттар.",
                    "Безбарьерные места и доступные маршруты.",
                    "Barrier-free places and accessible routes.",
                  ],
                ],
              ] as const
            ).map(([Icon, title, desc], i) => {
              const I = Icon as typeof Eye;
              return (
                <article className="accessibility-card" key={i}>
                  <span className={"mission-icon mission-" + i}>
                    <I size={23} />
                  </span>
                  <h3>{t(title as Words)}</h3>
                  <p>{t(desc as Words)}</p>
                </article>
              );
            })}
          </div>
        </section>
        <section className="section devices-section" id="devices">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <span className="eyebrow">SEZIM ECOSYSTEM</span>
                <h2>
                  {t([
                    "Төрт құрылғы. Бір ортақ мақсат.",
                    "Четыре устройства. Одна общая цель.",
                    "Four devices. One shared purpose.",
                  ])}
                </h2>
                <p>
                  {t([
                    "Сіздің тәуелсіздігіңіз үшін бірге жұмыс істейтін ақылды технологиялар.",
                    "Умные технологии, работающие вместе ради вашей независимости.",
                    "Smart technology working together for your independence.",
                  ])}
                </p>
              </div>
              <span className="outline-badge">
                {t(["Концепт құрылғылар", "Концепты устройств", "Concept devices"])}
                <Sparkles size={13} />
              </span>
            </div>
            <div className="product-grid">
              {products.map((p, i) => (
                <article className="product-card" key={p.name}>
                  <div className="product-image">
                    <span className="product-number">0{i + 1}</span>
                    <img src={p.image} alt={p.name + " — " + t(p.type)} loading="lazy" />
                    <span className="product-type">{t(p.type)}</span>
                  </div>
                  <div className="product-body">
                    <h3>{p.name}</h3>
                    <p>{t(p.description)}</p>
                    <ul>
                      {p.features.slice(0, 2).map((f) => (
                        <li key={f[0]}>
                          <Check size={13} />
                          {t(f)}
                        </li>
                      ))}
                    </ul>
                    <div className="product-price">
                      <strong>
                        {p.price.toLocaleString("en-US")} <span>₸</span>
                      </strong>
                      <span>{t(["Алдын ала баға", "Предварительная цена", "Planned price"])}</span>
                    </div>
                    <button
                      className="product-link"
                      onClick={() => {
                        setDevice(i);
                        setModal("device");
                      }}
                    >
                      {t(["Толығырақ", "Подробнее", "Explore device"])}
                      <ArrowUpRight size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section container app-section" id="app">
          <div className="app-copy">
            <span className="eyebrow">SEZIM APP</span>
            <h2>
              {t(["Бүкіл әлем.", "Весь мир.", "Your whole world."])}
              <br />
              <span className="gradient-text">
                {t(["Бір қосымшада.", "В одном приложении.", "In one app."])}
              </span>
            </h2>
            <p>
              {t([
                "Барлық құрылғыларыңызды біріктіретін, күнделікті өміріңізді жеңілдететін жеке цифрлық көмекшіңіз.",
                "Ваш цифровой помощник, который объединяет все устройства и делает повседневную жизнь проще.",
                "Your personal companion, connecting all your devices and making everyday life a little easier.",
              ])}
            </p>
            <div className="app-feature-list">
              {(
                [
                  [
                    Sparkles,
                    [
                      "Сізді түсінетін AI көмекші",
                      "AI помощник, который понимает вас",
                      "An AI assistant that understands you",
                    ],
                  ],
                  [
                    Languages,
                    [
                      "Үш тіл. Кедергісіз байланыс.",
                      "Три языка. Общение без барьеров.",
                      "Three languages. No barriers.",
                    ],
                  ],
                  [
                    Bluetooth,
                    [
                      "Құрылғылар әрдайым бірге",
                      "Все устройства работают вместе",
                      "All your devices, working together",
                    ],
                  ],
                  [
                    ShieldCheck,
                    [
                      "Сіздің деректеріңіз — сіздің бақылауыңызда",
                      "Ваши данные под вашим контролем",
                      "Your data, under your control",
                    ],
                  ],
                ] as const
              ).map(([Icon, label], i) => {
                const I = Icon as typeof Sparkles;
                return (
                  <div key={i}>
                    <span className="icon-box">
                      <I size={19} />
                    </span>
                    <span>{t(label as Words)}</span>
                  </div>
                );
              })}
            </div>
            <button className="button" onClick={openApp}>
              {t(["Қосымшаны байқап көру", "Попробовать приложение", "Try the app prototype"])}
              <ArrowUpRight size={18} />
            </button>
            <p className="fineprint">
              {t([
                "Интерактивті прототип · Жүктеу қажет емес",
                "Интерактивный прототип · Без установки",
                "Interactive prototype · No download needed",
              ])}
            </p>
          </div>
          <div className="phone-stage">
            <div className="phone-orbit" />
            {phone}
            <div className="phone-float float-one">
              <Bluetooth size={17} />
              <span>
                <b>{t(["Бәрі байланыста", "Всё связано", "All connected"])}</b>
                <small>SEZIM ecosystem</small>
              </span>
              <span className="status-dot" />
            </div>
            <div className="phone-float float-two">
              <Sparkles size={17} />
              <span>
                <b>{t(["Сіз үшін жасалған AI", "AI создан для вас", "AI, made for you"])}</b>
                <small>One World. Equal Opportunities.</small>
              </span>
            </div>
          </div>
        </section>
        <section className="section demo-section" id="demo">
          <div className="container">
            {headings(
              "EXPERIENCE SEZIM",
              [
                "Технологияны өзіңіз байқап көріңіз.",
                "Попробуйте технологию сами.",
                "A little demo. A world of possibilities.",
              ],
              [
                "Аккаунтқа кіріп, AI-мен сөйлесіңіз, мәтін аударыңыз және суретті сипаттаңыз.",
                "Войдите, чтобы общаться с AI, переводить текст и получать описания изображений.",
                "Sign in to chat with AI, translate text and describe images.",
              ],
            )}
            <div className="demo-tabs" role="tablist" aria-label="Interactive demos">
              {(
                [
                  ["assistant", Sparkles, ["AI көмекші", "AI помощник", "AI Assistant"]],
                  ["translate", Languages, ["Аударма", "Перевод", "Live Translate"]],
                  ["camera", Camera, ["AI камера", "AI камера", "AI Camera"]],
                ] as const
              ).map(([id, Icon, label]) => {
                const I = Icon as typeof Sparkles;
                return (
                  <button
                    key={id as string}
                    role="tab"
                    aria-selected={demoTab === id}
                    className={demoTab === id ? "active" : ""}
                    onClick={() => setDemoTab(id as string)}
                  >
                    <I size={17} />
                    {t(label as Words)}
                  </button>
                );
              })}
            </div>
            <div className="demo-layout">
              <div className="demo-explanation">
                <div className="large-orb">
                  <Sparkles size={35} />
                </div>
                <h3>
                  {t(
                    demoTab === "assistant"
                      ? [
                          "Түсінетін. Көмектесетін.",
                          "Понимает. Помогает.",
                          "Understanding. Empowering.",
                        ]
                      : demoTab === "translate"
                        ? [
                            "Тіл — кедергі емес.",
                            "Язык — не преграда.",
                            "Language is not a barrier.",
                          ]
                        : [
                            "Әлемді жаңа қырынан көріңіз.",
                            "Увидьте мир по-новому.",
                            "See the world differently.",
                          ],
                  )}
                </h3>
                <p>
                  {t([
                    "Сұрақ қойыңыз, мәтінді аударыңыз немесе суретті жүктеңіз. SEZIM мүмкіндіктерімен танысыңыз.",
                    "Задайте вопрос, переведите текст или загрузите фото. Откройте возможности SEZIM.",
                    "Ask a question, translate a phrase or upload a photo. Explore the possibilities of SEZIM.",
                  ])}
                </p>
                <span className="fineprint">
                  <ShieldCheck size={15} />
                  {t([
                    "AI қателесуі мүмкін. Маңызды ақпаратты тексеріңіз.",
                    "AI может ошибаться. Проверяйте важную информацию.",
                    "AI can make mistakes. Check important information.",
                  ])}
                </span>
              </div>
              <div role="tabpanel">
                {demoTab === "assistant" ? (
                  <Assistant lang={lang} />
                ) : demoTab === "translate" ? (
                  <Translator lang={lang} />
                ) : (
                  <CameraDemo lang={lang} />
                )}
              </div>
            </div>
          </div>
        </section>
        <section className="section container" id="how-it-works">
          {headings(
            "CONNECTED BY DESIGN",
            [
              "Әр құрылғы — бір үлкен байланыстың бөлігі.",
              "Каждое устройство — часть общей связи.",
              "Individually smart. Together, extraordinary.",
            ],
            [
              "Bluetooth арқылы қосылған құрылғылар SEZIM қосымшасымен бірге жұмыс істейді.",
              "Устройства подключаются по Bluetooth и работают вместе с приложением SEZIM.",
              "Connected through Bluetooth. Brought together by the SEZIM app.",
            ],
          )}
          <div className="ecosystem-flow">
            <div className="flow-devices">
              {(
                [
                  [Hand, "SEZIM TOUCH"],
                  [Glasses, "SEZIM VISION"],
                  [Watch, "SEZIM ALERT"],
                ] as const
              ).map(([Icon, label], i) => {
                const I = Icon as typeof Hand;
                return (
                  <button
                    key={i}
                    onClick={() => {
                      setDevice(i === 0 ? 0 : i === 1 ? 2 : 3);
                      setModal("device");
                    }}
                  >
                    <I size={22} />
                    {label as string}
                    <ChevronRight size={15} />
                  </button>
                );
              })}
            </div>
            <div className="flow-connector">
              <Bluetooth size={20} />
              <span>Bluetooth</span>
              <div />
            </div>
            <button className="flow-app" onClick={openApp}>
              <Brand />
              <Smartphone size={36} />
              <b>SEZIM APP</b>
              <small>AI ecosystem</small>
            </button>
            <div className="flow-connector">
              <div />
              <ArrowRight size={24} />
            </div>
            <div className="flow-devices outputs">
              <div>
                <Headphones size={21} />
                SEZIM SOUND
              </div>
              <div>
                <Volume2 size={21} />
                {t(["Аудио сипаттама", "Аудиоописание", "Audio description"])}
              </div>
              <div>
                <Activity size={21} />
                {t(["Діріл хабарламалары", "Виброуведомления", "Vibration alerts"])}
              </div>
            </div>
          </div>
          <Conversation lang={lang} />
        </section>
        <section className="section map-section" id="access">
          <div className="container">
            {headings(
              "SEZIM ACCESS",
              [
                "Қала баршаға қолжетімді болсын.",
                "Город, доступный каждому.",
                "A city that welcomes everyone.",
              ],
              [
                "Талғардан басталатын қолжетімді әлем. Демо картадан орындарды зерттеңіз.",
                "Доступный мир начинается с Талгара. Исследуйте места на демо-карте.",
                "A more accessible world, starting in Talgar. Explore our demonstration map.",
              ],
            )}
            <AccessMap lang={lang} />
          </div>
        </section>
        <section className="section container" id="pricing">
          {headings(
            "ACCESSIBLE BY DESIGN",
            [
              "Үлкен мүмкіндік. Қолжетімді баға.",
              "Большие возможности. Доступные цены.",
              "More possibilities. Within reach.",
            ],
            [
              "Бағалар — алдын ала жоспар. Құрылғылар әлі сатылымда жоқ.",
              "Предварительно запланированные цены. Устройства ещё не продаются.",
              "Preliminary planned prices. Devices are not available for purchase yet.",
            ],
          )}
          <div className="pricing-grid">
            {products.map((p, i) => (
              <div className="price-card" key={p.name}>
                <span className="eyebrow">{p.name}</span>
                <p>{t(p.type)}</p>
                <h3>
                  {p.price.toLocaleString("en-US")} <span>₸</span>
                </h3>
                <span className="fineprint">
                  {t(["Алдын ала баға", "Предварительная цена", "Planned price"])}
                </span>
                <ul>
                  {p.features.slice(0, 2).map((f) => (
                    <li key={f[0]}>
                      <Check size={15} />
                      {t(f)}
                    </li>
                  ))}
                </ul>
                <button
                  className="button secondary small"
                  onClick={() => {
                    setDevice(i);
                    setModal("order");
                  }}
                >
                  {t(["Тапсырыс беру", "Оставить заявку", "Express interest"])}
                  <ArrowUpRight size={15} />
                </button>
              </div>
            ))}
          </div>
          <div className="subscription-row">
            <div>
              <span className="icon-box">
                <Smartphone size={22} />
              </span>
              <div>
                <h3>SEZIM Basic</h3>
                <p>
                  {t([
                    "Негізгі мобильді қосымша",
                    "Базовое мобильное приложение",
                    "Essential mobile application",
                  ])}
                </p>
              </div>
              <strong>{t(["Тегін", "Бесплатно", "Free"])}</strong>
              <button className="button secondary small" onClick={openApp}>
                {t(["Таңдау", "Выбрать", "Explore"])}
              </button>
            </div>
            <div className="premium">
              <span className="icon-box">
                <Sparkles size={22} />
              </span>
              <div>
                <h3>SEZIM Premium</h3>
                <p>
                  {t([
                    "Кеңейтілген AI мүмкіндіктері · алдын ала",
                    "Расширенные AI функции · предварительно",
                    "Extended AI features · preliminary",
                  ])}
                </p>
              </div>
              <strong>
                1,490 ₸<small> / {t(["ай", "мес", "mo"])}</small>
              </strong>
              <button className="button small" onClick={() => setModal("premium")}>
                {t(["Таңдау", "Выбрать", "Explore"])}
              </button>
            </div>
          </div>
        </section>
        <section className="section contact-section" id="contact">
          <div className="container contact-layout">
            <div>
              <span className="eyebrow">LET’S CONNECT</span>
              <h2>
                {t(["Болашақты бірге", "Создадим будущее", "Let’s make the future"])}
                <br />
                <span className="gradient-text">
                  {t(["қолжетімді етейік.", "доступным вместе.", "more inclusive. Together."])}
                </span>
              </h2>
              <p>
                {t([
                  "Сұрағыңыз, ұсынысыңыз немесе серіктестік идеяңыз бар ма? Бізге жазыңыз.",
                  "Есть вопрос, предложение или идея для сотрудничества? Напишите нам.",
                  "A question, an idea, or a partnership in mind? We’d love to hear from you.",
                ])}
              </p>
              <div className="contact-location">
                <MapPin size={21} />
                <span>
                  <b>{t(["Талғар, Қазақстан", "Талгар, Казахстан", "Talgar, Kazakhstan"])}</b>
                  <small>SEZIM AI · One World. Equal Opportunities.</small>
                </span>
              </div>
            </div>
            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const parsed = contactSchema.safeParse({
                  name: data.get("name"),
                  email: data.get("email"),
                  message: data.get("message"),
                  trap: data.get("trap") ?? "",
                });
                if (!parsed.success) {
                  setNotice(
                    t([
                      "Барлық жолдарды дұрыс толтырыңыз.",
                      "Пожалуйста, заполните все поля правильно.",
                      "Please complete all fields correctly.",
                    ]),
                  );
                  return;
                }
                mutation.mutate({ data: parsed.data });
              }}
            >
              <label>
                {t(["Толық аты-жөніңіз", "Полное имя", "Full name"])}
                <input
                  name="name"
                  required
                  maxLength={100}
                  autoComplete="name"
                  placeholder={t(["Аты-жөніңіз", "Ваше имя", "Your name"])}
                />
              </label>
              <label>
                {t(["Электрондық пошта", "Электронная почта", "Email address"])}
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={255}
                  autoComplete="email"
                  placeholder="name@example.com"
                />
              </label>
              <label>
                {t(["Хабарлама", "Сообщение", "Your message"])}
                <textarea
                  name="message"
                  required
                  maxLength={2000}
                  placeholder={t([
                    "Сізге қалай көмектесе аламыз?",
                    "Чем мы можем помочь?",
                    "How can we help?",
                  ])}
                />
              </label>
              <input
                name="trap"
                className="honeypot"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <button className="button" disabled={mutation.isPending}>
                {mutation.isPending
                  ? t(["Жіберілуде…", "Отправка…", "Sending…"])
                  : t(["Хабарлама жіберу", "Отправить сообщение", "Send message"])}
                <ArrowUpRight size={18} />
              </button>
              <p className="fineprint">
                {t([
                  "Хабарламаңыз SEZIM AI жобасына жіберіліп, сақталады.",
                  "Ваше сообщение будет сохранено для проекта SEZIM AI.",
                  "Your message will be stored for the SEZIM AI project.",
                ])}
              </p>
              {notice && <p role="status">{notice}</p>}
            </form>
          </div>
        </section>
      </main>
      <footer>
        <div className="container footer-top">
          <div>
            <a href="#home">
              <Brand />
            </a>
            <p>One World. Equal Opportunities.</p>
          </div>
          <div className="footer-links">
            {nav.slice(1).map(([id, label]) => (
              <a key={id} href={"#" + id}>
                {t(label)}
              </a>
            ))}
            <button onClick={() => setModal("privacy")}>
              {t(["Құпиялық саясаты", "Конфиденциальность", "Privacy policy"])}
            </button>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} SEZIM AI.{" "}
            {t(["Барлық құқықтар қорғалған.", "Все права защищены.", "All rights reserved."])}
          </span>
          <span>
            <span className="status-dot" />
            {t([
              "Қазақстанда жасалған. Баршаға арналған.",
              "Создано в Казахстане. Для каждого.",
              "Made in Kazakhstan. Made for everyone.",
            ])}
          </span>
        </div>
      </footer>
      {ready && (
        <button
          className="accessibility-toggle"
          aria-label="Accessibility settings"
          onClick={() => setAccess(!access)}
        >
          <Accessibility size={23} />
        </button>
      )}
      {access && (
        <div className="access-panel">
          <h3>{t(["Қолжетімділік", "Доступность", "Accessibility"])}</h3>
          <div className="row">
            <Type size={18} />
            <span>{t(["Қаріп өлшемі", "Размер шрифта", "Font size"])}</span>
            <button aria-label="Decrease font size" onClick={() => setSize(Math.max(0, size - 1))}>
              A−
            </button>
            <button aria-label="Increase font size" onClick={() => setSize(Math.min(3, size + 1))}>
              A+
            </button>
          </div>
          <button aria-pressed={contrast} onClick={() => setContrast(!contrast)}>
            <Contrast size={18} />
            {t(["Жоғары контраст", "Высокий контраст", "High contrast"])}
            <span>{contrast ? "ON" : "OFF"}</span>
          </button>
          <button aria-pressed={light} onClick={() => setLight(!light)}>
            {light ? <Moon size={18} /> : <Sun size={18} />}{" "}
            {t(["Ашық тақырып", "Светлая тема", "Light theme"])}
            <span>{light ? "ON" : "OFF"}</span>
          </button>
          <button aria-pressed={reduced} onClick={() => setReduced(!reduced)}>
            <Activity size={18} />
            {t(["Қимылды азайту", "Меньше анимации", "Reduced motion"])}
            <span>{reduced ? "ON" : "OFF"}</span>
          </button>
        </div>
      )}
      <Dialog
        open={modal !== null}
        onOpenChange={(open) => {
          if (!open) setModal(null);
        }}
      >
        <DialogContent className={"sezim-modal " + (modal === "app" ? "wide-modal" : "")}>
          <DialogTitle>
            {modal === "device" || modal === "order"
              ? selected.name
              : modal === "app"
                ? "SEZIM APP"
                : modal === "privacy"
                  ? t(["Құпиялық туралы", "О конфиденциальности", "Privacy information"])
                  : modal === "login" || modal === "profile"
                    ? t(["SEZIM аккаунты", "Аккаунт SEZIM", "SEZIM account"])
                    : "SEZIM Premium"}
          </DialogTitle>
          <DialogDescription>
            {t([
              "SEZIM AI · Инклюзивті технология",
              "SEZIM AI · Инклюзивные технологии",
              "SEZIM AI · Inclusive technology",
            ])}
          </DialogDescription>
          {modal === "login" ? (
            <AuthPanel lang={lang} />
          ) : modal === "profile" ? (
            <ProfilePanel lang={lang} onSignOut={signOut} />
          ) : modal === "device" ? (
            <>
              <img className="modal-product" src={selected.image} alt={selected.name} />
              <p>{t(selected.description)}</p>
              <ul className="modal-features">
                {selected.features.map((f) => (
                  <li key={f[0]}>
                    <Check size={16} />
                    {t(f)}
                  </li>
                ))}
              </ul>
              <strong>
                {selected.price.toLocaleString("en-US")} ₸ ·{" "}
                {t(["Алдын ала баға", "Предварительная цена", "Planned price"])}
              </strong>
              <DemoBadge lang={lang} />
              <button className="button" onClick={() => setModal("order")}>
                {t(["Қызығушылық білдіру", "Оставить заявку", "Express interest"])}
              </button>
            </>
          ) : modal === "app" ? (
            <>
              <DemoBadge lang={lang} />
              <div className="app-modal-layout">
                <div className="app-modal-nav">
                  <button
                    className={appTab === "home" ? "active" : ""}
                    onClick={() => setAppTab("home")}
                  >
                    <Smartphone size={17} />
                    {t(["Басты бет", "Главная", "Dashboard"])}
                  </button>
                  {appItems.map((item) => (
                    <button
                      className={appTab === item.id ? "active" : ""}
                      key={item.id}
                      onClick={() => setAppTab(item.id)}
                    >
                      <item.icon size={17} />
                      {t(item.label)}
                    </button>
                  ))}
                  <button onClick={() => setAppTab("sos")}>
                    <Heart size={17} />
                    SOS
                  </button>
                </div>
                <div className="app-modal-content">
                  {appTab === "assistant" ? (
                    <Assistant lang={lang} />
                  ) : appTab === "translate" ? (
                    <Translator lang={lang} />
                  ) : appTab === "camera" ? (
                    <CameraDemo lang={lang} />
                  ) : appTab === "map" ? (
                    <AccessMap lang={lang} />
                  ) : appTab === "home" ? (
                    <>
                      <h3>
                        {t(["Сіздің мүмкіндіктеріңіз", "Ваши возможности", "Your possibilities"])}
                      </h3>
                      <div className="dashboard-grid">
                        {appItems.map((item) => (
                          <button key={item.id} onClick={() => setAppTab(item.id)}>
                            <item.icon size={25} />
                            {t(item.label)}
                          </button>
                        ))}
                      </div>
                    </>
                  ) : appTab === "devices" ? (
                    <>
                      <h3>{t(["Ақылды құрылғылар", "Умные устройства", "Smart devices"])}</h3>
                      {products.map((p) => (
                        <div className="demo-device-row" key={p.name}>
                          <Bluetooth size={18} />
                          {p.name}
                          <span>
                            {t([
                              "Демо · қосылмаған",
                              "Демо · не подключено",
                              "Demo · not connected",
                            ])}
                          </span>
                        </div>
                      ))}
                    </>
                  ) : appTab === "sign" || appTab === "avatar" ? (
                    <Conversation lang={lang} />
                  ) : appTab === "settings" ? (
                    <>
                      <h3>{t(["Баптаулар", "Настройки", "Settings"])}</h3>
                      <button className="button secondary" onClick={() => setLight(!light)}>
                        <Sun size={17} />
                        {t(["Тақырыпты өзгерту", "Изменить тему", "Change theme"])}
                      </button>
                      <button className="button secondary" onClick={() => setReduced(!reduced)}>
                        {t(["Қимылды азайту", "Меньше анимации", "Toggle reduced motion"])}
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="large-orb">
                        {appTab === "sos" ? (
                          <Heart size={35} />
                        ) : appTab === "sound" ? (
                          <Volume2 size={35} />
                        ) : (
                          <UserRound size={35} />
                        )}
                      </div>
                      <h3>
                        {appTab === "sos"
                          ? "SOS"
                          : t(
                              appTab === "sound"
                                ? ["Дыбысты тану", "Распознавание звука", "Sound Recognition"]
                                : ["Отбасымен байланыс", "Связь с семьёй", "Family Connect"],
                            )}
                      </h3>
                      <p>
                        {t(
                          appTab === "sos"
                            ? [
                                "Демо ғана. Ешқандай жедел сигнал жіберілмейді. Нақты төтенше жағдай үшін 112 нөміріне қоңырау шалыңыз.",
                                "Только демо. Сигнал не отправляется. При реальной экстренной ситуации звоните 112.",
                                "Demo only. No emergency signal is sent. For a real emergency, call 112.",
                              ]
                            : appTab === "sound"
                              ? [
                                  "Демо: есік қоңырауы танылды. Микрофон қолданылмайды.",
                                  "Демо: обнаружен дверной звонок. Микрофон не используется.",
                                  "Sample: doorbell detected. Your microphone is not used.",
                                ]
                              : [
                                  "Бұл болашақ мүмкіндік прототипі. Ешкімге хабарлама жіберілмейді.",
                                  "Прототип будущей функции. Никому не отправляются сообщения.",
                                  "A future feature prototype. No messages are sent to anyone.",
                                ],
                        )}
                      </p>
                    </>
                  )}
                </div>
              </div>
            </>
          ) : modal === "privacy" ? (
            <div className="privacy-copy">
              <p>
                {t([
                  "Байланыс формасы аты-жөніңізді, поштаңызды және хабарламаңызды SEZIM AI үшін Lovable Cloud-та сақтайды. Жоба иесіне хабарландыру жіберіледі.",
                  "Контактная форма сохраняет имя, email и сообщение для SEZIM AI в Lovable Cloud. Владельцу проекта отправляется уведомление.",
                  "The contact form stores your name, email and message in Lovable Cloud for SEZIM AI. A notification is sent to the project owner.",
                ])}
              </p>
              <p>
                {t([
                  "Профиль аты мен аватар түсі аккаунтыңызда сақталады. Чаттар мен карта демо нүктелері осы сессияда ғана. AI құралдары жіберген мәтінді өңдейді; сурет тек келісіміңізден кейін AI өңдеуіне жіберіледі.",
                  "Имя и цвет аватара сохраняются в аккаунте. Чаты и демо-точки карты — только в этой сессии. AI обрабатывает отправленный текст; фото передаётся AI только после вашего согласия.",
                  "Your display name and avatar color are saved in your account. Chats and sample map locations last this session only. Submitted text is processed by AI; images are sent for AI processing only with your consent.",
                ])}
              </p>
              <p>
                {t([
                  "Бұл бастапқы құпиялық ақпараты, бекітілген заңдық саясат емес. Деректерге қатысты сұрақ үшін байланыс формасын пайдаланыңыз.",
                  "Это предварительная информация, не утверждённая юридическая политика. По вопросам данных используйте контактную форму.",
                  "This is preliminary privacy information, not a finalized legal policy. Use the contact form for data-related questions.",
                ])}
              </p>
            </div>
          ) : (
            <>
              <DemoBadge lang={lang} />
              <p>
                {t([
                  "Бұл алдын ала ұсыныс, нақты тапсырыс немесе төлем емес. Қызығушылық білдіру үшін бізге жазыңыз.",
                  "Это предварительное предложение, не заказ и не оплата. Напишите нам, чтобы выразить интерес.",
                  "This is a preliminary concept, not an order or payment. Contact us to express your interest.",
                ])}
              </p>
              <button
                className="button"
                onClick={() => {
                  setModal(null);
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
                }}
              >
                {t(["Бізбен байланысу", "Связаться с нами", "Contact the team"])}
                <ArrowUpRight size={17} />
              </button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
