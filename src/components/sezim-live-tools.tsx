import { useState, useEffect, useRef } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { Sparkles, Send, Copy, Check, ArrowRightLeft, Upload, Camera, Volume2 } from "lucide-react";
import { askAI } from "@/lib/ai.functions";
import type { AIInput } from "@/lib/ai-schema";
import { text, type Lang, type Words } from "@/lib/sezim";
import { AuthPanel, useSezimAuth } from "./sezim-auth";
import { LanguageSelect } from "./sezim-demos";
function useAI(lang: Lang) {
  const call = useServerFn(askAI);
  const mutation = useMutation({ mutationFn: (data: AIInput) => call({ data }), retry: false });
  const error = mutation.isError
    ? text(lang, [
        "Сұрау орындалмады. Аккаунтқа қайта кіріп көріңіз.",
        "Запрос не выполнен. Попробуйте войти снова.",
        "Request failed. Try signing in again.",
      ])
    : mutation.data?.error
      ? text(
          lang,
          mutation.data.error === "credits"
            ? [
                "AI үшін қолжетімді қаражат таусылды.",
                "Доступные средства для AI закончились.",
                "AI credits are exhausted.",
              ]
            : mutation.data.error === "busy"
              ? [
                  "AI бос емес. Кейінірек қайталаңыз.",
                  "AI занят. Попробуйте позже.",
                  "AI is busy. Try later.",
                ]
              : [
                  "AI жауабы аяқталмады. Кейінірек қайталаңыз.",
                  "AI не завершил ответ. Попробуйте позже.",
                  "AI did not complete its response. Try later.",
                ],
        )
      : "";
  return { ...mutation, errorText: error };
}
function LiveBadge({ lang }: { lang: Lang }) {
  return (
    <span className="demo-badge live-badge">
      <span />
      {text(lang, ["AI қосылған", "AI подключён", "Live AI"])}
    </span>
  );
}
function Loading({ lang }: { lang: Lang }) {
  return (
    <p className="ai-loading" role="status">
      {text(lang, ["AI жауап дайындауда…", "AI готовит ответ…", "AI is preparing a response…"])}
    </p>
  );
}
export function Assistant({ lang }: { lang: Lang }) {
  const t = (w: Words) => text(lang, w);
  const { user, loading } = useSezimAuth();
  const ai = useAI(lang);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([]);
  const lock = useRef(false);
  const userId = user?.id;
  useEffect(() => {
    setMessages([]);
    setInput("");
    ai.reset();
  }, [userId]);
  async function send(value: string) {
    if (!value.trim() || lock.current || !user) return;
    lock.current = true;
    const history = messages.slice(-12).map((m) => ({ ...m, content: m.content.slice(0, 6000) }));
    setMessages((m) => [...m, { role: "user", content: value }]);
    setInput("");
    try {
      const result = await ai.mutateAsync({ kind: "chat", lang, text: value, history });
      if (result.output) setMessages((m) => [...m, { role: "assistant", content: result.output }]);
    } catch {
      setInput(value);
    } finally {
      lock.current = false;
    }
  }
  return (
    <div className="chat-demo">
      <div className="chat-top">
        <span className="icon-box">
          <Sparkles size={20} />
        </span>
        <div>
          <b>SEZIM Assistant</b>
          <p>{t(["Сіздің AI көмекшіңіз", "Ваш AI помощник", "Your AI companion"])}</p>
        </div>
        <LiveBadge lang={lang} />
      </div>
      {!user ? (
        loading ? (
          <Loading lang={lang} />
        ) : (
          <AuthPanel lang={lang} />
        )
      ) : (
        <>
          <div className="messages" aria-live="polite">
            <div className="message ai">
              {t([
                "Сәлем! Қалай көмектесе аламын?",
                "Здравствуйте! Чем могу помочь?",
                "Hello! How can I help?",
              ])}
            </div>
            {messages.map((m, i) => (
              <div key={i} className={"message " + (m.role === "user" ? "user" : "ai")}>
                {m.content}
              </div>
            ))}
            {ai.isPending && <Loading lang={lang} />}
          </div>
          {ai.errorText && <p role="alert">{ai.errorText}</p>}
          <div className="quick-prompts">
            {(
              [
                ["Маған көмектес", "Помоги мне", "Help me"],
                ["SEZIM туралы айтып бер", "Расскажи о SEZIM", "Tell me about SEZIM"],
              ] satisfies Words[]
            ).map((p) => (
              <button key={p[0]} disabled={ai.isPending} onClick={() => send(t(p))}>
                {t(p)}
              </button>
            ))}
          </div>
          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
          >
            <input
              aria-label={t(["Хабарлама", "Сообщение", "Chat message"])}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t(["Сұрағыңызды жазыңыз…", "Напишите вопрос…", "Ask me anything…"])}
              maxLength={4000}
            />
            <button
              className="send-button"
              aria-label={t(["Жіберу", "Отправить", "Send message"])}
              disabled={!input.trim() || ai.isPending}
            >
              <Send size={19} />
            </button>
          </form>
          <p className="fineprint">
            {t([
              "Мәтініңіз AI өңдеуіне жіберіледі. AI қателесуі мүмкін. Чат тарихы тек осы сессияда.",
              "Текст передаётся AI для обработки. AI может ошибаться. История — только в этой сессии.",
              "Your text is sent for AI processing. AI can make mistakes. History lasts only this session.",
            ])}
          </p>
        </>
      )}
    </div>
  );
}
export function Translator({ lang }: { lang: Lang }) {
  const t = (w: Words) => text(lang, w);
  const { user, loading } = useSezimAuth();
  const ai = useAI(lang);
  const [from, setFrom] = useState<Lang>("en");
  const [to, setTo] = useState<Lang>("kz");
  const [input, setInput] = useState("Where is the nearest bus stop?");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);
  const [speech, setSpeech] = useState(false);
  useEffect(() => setSpeech("speechSynthesis" in window), []);
  useEffect(() => {
    setOutput("");
    ai.reset();
  }, [user?.id]);
  function clear() {
    setOutput("");
    setCopied(false);
    ai.reset();
  }
  return (
    <div className="translation-demo">
      <LiveBadge lang={lang} />
      {!user ? (
        loading ? (
          <Loading lang={lang} />
        ) : (
          <AuthPanel lang={lang} />
        )
      ) : (
        <>
          <div className="language-pair">
            <LanguageSelect
              label="Source language"
              value={from}
              onChange={(v) => {
                setFrom(v);
                clear();
              }}
            />
            <button
              className="icon-button"
              disabled={ai.isPending}
              aria-label="Swap languages"
              onClick={() => {
                setFrom(to);
                setTo(from);
                if (output) setInput(output);
                clear();
              }}
            >
              <ArrowRightLeft size={18} />
            </button>
            <LanguageSelect
              label="Target language"
              value={to}
              onChange={(v) => {
                setTo(v);
                clear();
              }}
            />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (ai.isPending) return;
              void ai
                .mutateAsync({ kind: "translate", lang, text: input, from, to })
                .then((r) => setOutput(r.output))
                .catch(() => {});
            }}
          >
            <textarea
              disabled={ai.isPending}
              aria-label={t(["Аударылатын мәтін", "Текст для перевода", "Text to translate"])}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                clear();
              }}
              maxLength={4000}
            />
            <button className="button small" disabled={!input.trim() || ai.isPending}>
              {t(["Аудару", "Перевести", "Translate"])}
            </button>
          </form>
          {ai.isPending && <Loading lang={lang} />}{" "}
          {ai.errorText && <p role="alert">{ai.errorText}</p>}
          <div className="translation-output" aria-live="polite">
            {output ||
              t([
                "Аударма осында көрінеді.",
                "Здесь появится перевод.",
                "Your translation appears here.",
              ])}
          </div>
          <div className="row">
            <button
              className="button small secondary"
              disabled={!output}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(output);
                  setCopied(true);
                } catch {
                  setCopied(false);
                }
              }}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}{" "}
              {t(
                copied ? ["Көшірілді", "Скопировано", "Copied"] : ["Көшіру", "Копировать", "Copy"],
              )}
            </button>
            <button
              className="button small secondary"
              disabled={!output || !speech}
              onClick={() => {
                window.speechSynthesis.cancel();
                const u = new SpeechSynthesisUtterance(output);
                u.lang = to === "kz" ? "kk-KZ" : to === "ru" ? "ru-RU" : "en-US";
                window.speechSynthesis.speak(u);
              }}
            >
              <Volume2 size={16} />
              {t(["Тыңдау", "Слушать", "Listen"])}
            </button>
          </div>
          <p className="fineprint">
            {t([
              "Мәтін AI өңдеуіне жіберіледі. Дауыстап оқу браузердегі дауыстарға байланысты.",
              "Текст передаётся AI. Озвучивание зависит от голосов браузера.",
              "Text is sent to AI. Speech depends on browser voices.",
            ])}
          </p>
        </>
      )}
    </div>
  );
}
export function CameraDemo({ lang }: { lang: Lang }) {
  const t = (w: Words) => text(lang, w);
  const { user, loading } = useSezimAuth();
  const ai = useAI(lang);
  const [image, setImage] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [output, setOutput] = useState("");
  useEffect(() => {
    setImage("");
    setConsent(false);
    setOutput("");
    ai.reset();
  }, [user?.id]);
  return (
    <div className="camera-demo">
      <LiveBadge lang={lang} />
      {!user ? (
        loading ? (
          <Loading lang={lang} />
        ) : (
          <AuthPanel lang={lang} />
        )
      ) : (
        <>
          <label className="upload-zone">
            {image ? (
              <img
                src={image}
                width="640"
                height="360"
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
              disabled={ai.isPending}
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
                      "Choose JPG, PNG or WEBP under 5 MB.",
                    ]),
                  );
                  setImage("");
                  return;
                }
                setError("");
                setImage("");
                setOutput("");
                setConsent(false);
                ai.reset();
                const reader = new FileReader();
                reader.onload = () => {
                  if (typeof reader.result === "string") setImage(reader.result);
                };
                reader.readAsDataURL(file);
              }}
            />
          </label>
          <label className="ai-consent">
            <input
              type="checkbox"
              checked={consent}
              disabled={ai.isPending}
              onChange={(e) => setConsent(e.target.checked)}
            />
            <span>
              {t([
                "Осы суретті AI өңдеуіне жіберуге келісемін. Жеке немесе құпия суреттерді жібермеңіз.",
                "Разрешаю передать это фото AI для обработки. Не отправляйте личные или секретные изображения.",
                "I agree to send this image for AI processing. Do not send private or sensitive images.",
              ])}
            </span>
          </label>
          <button
            className="button"
            disabled={!image || !consent || ai.isPending}
            onClick={() => {
              if (ai.isPending) return;
              void ai
                .mutateAsync({ kind: "vision", lang, text: "", image, consent })
                .then((r) => setOutput(r.output))
                .catch(() => {});
            }}
          >
            <Camera size={17} />
            {t(["AI арқылы анықтау", "Определить с AI", "Describe with AI"])}
          </button>
          {ai.isPending && <Loading lang={lang} />}{" "}
          {(error || ai.errorText) && <p role="alert">{error || ai.errorText}</p>}
          {output && (
            <div className="translation-output" aria-live="polite">
              {output}
            </div>
          )}
          <p className="fineprint">
            {t([
              "AI сипаттамасы қателесуі мүмкін. Қауіпсіз навигация үшін пайдаланбаңыз.",
              "AI может ошибаться. Не используйте описание для безопасной навигации.",
              "AI descriptions can be wrong. Do not use them for safety-critical navigation.",
            ])}
          </p>
        </>
      )}
    </div>
  );
}
