import { useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import ReactMarkdown from "react-markdown";
import { Leaf, Send, Square, X } from "lucide-react";
import { useLocale } from "@/i18n/locale";

const copy = {
  ar: { open: "اسأل مساعد بيتكو", title: "مساعد بيتكو", hint: "مساعد آلي يجيب من معلومات الموقع. للأسعار والتفاصيل تواصل مع الفريق.", ph: "اكتب سؤالك…", hello: "أهلًا! أقدر أساعدك في معرفة خدمات بيتكو وسابقة أعمالها وطريقة طلب عرض سعر.", err: "تعذّر الرد الآن. حاول مرة أخرى بعد قليل أو تواصل عبر واتساب.", ex: ["ما الخدمات التي تقدمونها؟", "هل نفّذتم ملاعب رياضية؟", "كيف أطلب عرض سعر؟"] },
  en: { open: "Ask PITCO's assistant", title: "PITCO assistant", hint: "An automated assistant answering from this site's information. For prices and details, contact the team.", ph: "Type your question…", hello: "Hi! I can help with PITCO's services, past work and how to request a quote.", err: "Couldn't answer right now. Please try again shortly or reach us on WhatsApp.", ex: ["What services do you offer?", "Have you built sports fields?", "How do I request a quote?"] },
};

export function AssistantChat() {
  const locale = useLocale();
  const t = copy[locale];
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const { messages, sendMessage, status, stop } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
    onError: () => setError(t.err),
  });
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => { if (open) inputRef.current?.focus(); }, [open, status]);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [messages, status]);

  const send = (q: string) => {
    const v = q.trim();
    if (!v || busy) return;
    setError(null); setText("");
    void sendMessage({ text: v.slice(0, 1000) });
  };

  return (
    <>
      {!open && (
        <button onClick={() => setOpen(true)} aria-label={t.open}
          className="fixed bottom-20 start-4 z-40 flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-lg transition-transform hover:scale-105 lg:bottom-6 lg:start-6">
          <Leaf className="size-5" aria-hidden /><span className="hidden sm:inline">{t.open}</span>
        </button>
      )}
      {open && (
        <section role="dialog" aria-label={t.title}
          className="fixed inset-x-3 bottom-20 z-50 flex max-h-[75vh] flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-2xl sm:inset-x-auto sm:start-6 sm:w-[380px] lg:bottom-6 lg:h-[560px]">
          <header className="flex items-start justify-between gap-3 border-b border-border px-4 py-3">
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Leaf className="size-4" aria-hidden /></span>
              <div className="min-w-0"><p className="font-medium">{t.title}</p><p className="text-xs text-muted-foreground">{t.hint}</p></div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close" className="shrink-0 text-muted-foreground hover:text-foreground"><X className="size-5" /></button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm">
            <p className="leading-relaxed">{t.hello}</p>
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {t.ex.map((q) => <button key={q} onClick={() => send(q)} className="rounded-full border border-border px-3 py-1.5 text-xs hover:bg-muted">{q}</button>)}
              </div>
            )}
            {messages.map((m) => {
              const body = m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
              return m.role === "user"
                ? <div key={m.id} className="ms-auto w-fit max-w-[85%] rounded-2xl bg-primary px-3 py-2 text-primary-foreground">{body}</div>
                : <div key={m.id} className="space-y-2 leading-relaxed text-foreground [&_a]:text-primary [&_a]:underline [&_ul]:list-disc [&_ul]:ps-5 [&_ol]:list-decimal [&_ol]:ps-5 [&_strong]:font-semibold"><ReactMarkdown>{body}</ReactMarkdown></div>;
            })}
            {status === "submitted" && <p className="animate-pulse text-muted-foreground">…</p>}
            {error && <p className="text-destructive">{error}</p>}
            <div ref={endRef} />
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex items-end gap-2 border-t border-border p-3">
            <textarea ref={inputRef} value={text} rows={1} maxLength={1000} placeholder={t.ph}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(text); } }}
              className="max-h-28 min-h-10 flex-1 resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            {busy
              ? <button type="button" onClick={() => void stop()} aria-label="Stop" className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border"><Square className="size-4" /></button>
              : <button type="submit" aria-label="Send" disabled={!text.trim()} className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground disabled:opacity-50"><Send className="size-4 rtl:-scale-x-100" /></button>}
          </form>
        </section>
      )}
    </>
  );
}
