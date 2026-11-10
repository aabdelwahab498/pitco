import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Sparkles, PhoneCall, Facebook, Instagram, LogOut, Mail, MessageCircle, Phone, Trash2 } from "lucide-react";
import { getContent } from "@/content";
import { useServerFn } from "@tanstack/react-start";
import { scoreLead } from "@/lib/lead-score.functions";
import { CALL_THRESHOLD, type LeadScore } from "@/lib/lead-scoring";
import { Logo } from "@/components/site/primitives";
import { demoAdmins, demoRequests, type AdminRole, type DemoRequest, type RequestStatus } from "@/components/admin/demo-data";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "لوحة التحكم — PITCO" },
      { name: "description", content: "لوحة إدارة موقع PITCO (نسخة تجريبية)." },
      { property: "og:title", content: "لوحة التحكم — PITCO" },
      { property: "og:description", content: "لوحة إدارة موقع PITCO (نسخة تجريبية)." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

const tabs = [
  { id: "requests", label: "طلبات العملاء" },
  { id: "contact", label: "التواصل والسوشيال" },
  { id: "projects", label: "المشروعات" },
  { id: "services", label: "الخدمات والعملاء" },
  { id: "users", label: "المشرفون" },
] as const;
type Tab = (typeof tabs)[number]["id"];

const statusLabel: Record<RequestStatus, string> = { new: "جديد", contacted: "تم التواصل", done: "منتهي" };
const card = "rounded-xl border border-border bg-card p-5";
const input = "w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
const selectCls = "rounded-lg border border-input bg-background px-3 py-2.5 text-sm";
const primary = "rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90";

function DemoNote() {
  return <p className="rounded-lg border border-border bg-muted px-4 py-3 text-sm text-muted-foreground">نسخة تجريبية: البيانات هنا أمثلة، وأي تعديل لا يُحفظ ولا يظهر على الموقع حتى يتم ربط قاعدة البيانات.</p>;
}

function AdminPage() {
  const [user, setUser] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("requests");
  if (!user) return <Login onLogin={setUser} />;
  return (
    <div dir="rtl" className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3"><Logo className="size-10" /><span className="font-medium">لوحة التحكم</span></div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="hidden sm:inline">{user}</span>
            <button onClick={() => setUser(null)} className="flex items-center gap-1 hover:text-foreground"><LogOut className="size-4" />خروج</button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm ${tab === t.id ? "border-primary font-medium text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>{t.label}</button>
          ))}
        </nav>
      </header>
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <DemoNote />
        {tab === "requests" && <Requests />}
        {tab === "contact" && <ContactSettings />}
        {tab === "projects" && <Projects />}
        {tab === "services" && <ServicesClients />}
        {tab === "users" && <Users />}
      </div>
    </div>
  );
}

function Login({ onLogin }: { onLogin: (e: string) => void }) {
  const [email, setEmail] = useState("");
  return (
    <div dir="rtl" className="flex min-h-screen items-center justify-center bg-background px-4">
      <form onSubmit={(e) => { e.preventDefault(); if (email.includes("@")) onLogin(email); }} className={`${card} w-full max-w-sm space-y-4`}>
        <Logo className="mx-auto size-16" />
        <h1 className="text-center text-xl font-medium">دخول المشرفين</h1>
        <label className="block space-y-1 text-sm">البريد الإلكتروني<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={input} /></label>
        <label className="block space-y-1 text-sm">كلمة المرور<input type="password" className={input} /></label>
        <button className={`${primary} w-full`}>دخول (تجريبي)</button>
        <p className="text-center text-xs text-muted-foreground">تجريبي: أي بريد يدخلك، ولا يوجد تحقق حقيقي بعد.</p>
      </form>
    </div>
  );
}

function Requests() {
  const [list, setList] = useState<DemoRequest[]>(demoRequests);
  const [filter, setFilter] = useState<RequestStatus | "all">("all");
  const score = useServerFn(scoreLead);
  const [scores, setScores] = useState<Record<string, LeadScore | { error: string } | "loading">>({});
  const run = async (r: DemoRequest) => {
    setScores((m) => ({ ...m, [r.id]: "loading" }));
    const res = await score({ data: { name: r.name, service: r.service, location: r.location, message: r.message, email: r.email, phone: r.phone } }).catch(() => ({ ok: false as const, error: "تعذّر التقييم." }));
    setScores((m) => ({ ...m, [r.id]: res.ok ? res.result : { error: res.error } }));
  };
  const runAll = () => list.forEach((r) => { if (!scores[r.id]) void run(r); });
  const shown = list.filter((r) => filter === "all" || r.status === filter);
  const count = (s: RequestStatus) => list.filter((r) => r.status === s).length;
  return (
    <section className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        {(["new", "contacted", "done"] as const).map((s) => (
          <div key={s} className={card}><p className="text-sm text-muted-foreground">{statusLabel[s]}</p><p className="mt-1 text-3xl font-light">{count(s)}</p></div>
        ))}
      </div>
      <div className={`${card} flex flex-wrap items-center justify-between gap-3`}>
        <p className="text-sm text-muted-foreground">تقييم Lovable AI لكل طلب مقابل العميل المثالي، مع ملخص قصير. الطلبات من {CALL_THRESHOLD}/100 فأكثر تُعلَّم "تستحق مكالمة".</p>
        <button onClick={runAll} className={`${primary} flex items-center gap-2`}><Sparkles className="size-4" />قيّم كل الطلبات</button>
      </div>
      <div className="flex flex-wrap gap-2">
        {(["all", "new", "contacted", "done"] as const).map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`rounded-full border px-4 py-1.5 text-sm ${filter === s ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{s === "all" ? "الكل" : statusLabel[s]}</button>
        ))}
      </div>
      {shown.map((r) => {
        const wa = `https://wa.me/2${r.phone}?text=${encodeURIComponent(`مرحبًا ${r.name}، نتواصل معك من PITCO بخصوص طلبك.`)}`;
        return (
          <article key={r.id} className={card}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-medium">{r.name}</h3>
                <p className="text-sm text-muted-foreground">{r.service} · {r.location} · <span className="latin">{r.date}</span></p>
              </div>
              <select value={r.status} onChange={(e) => setList((l) => l.map((x) => x.id === r.id ? { ...x, status: e.target.value as RequestStatus } : x))} className={selectCls}>
                {(["new", "contacted", "done"] as const).map((s) => <option key={s} value={s}>{statusLabel[s]}</option>)}
              </select>
            </div>
            <p className="mt-3 text-sm">{r.message}</p>
            <AiScore value={scores[r.id]} onRun={() => run(r)} />
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={`tel:${r.phone}`} className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted"><Phone className="size-4" />اتصال</a>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-sm text-white"><MessageCircle className="size-4" />واتساب</a>
              <a href={`mailto:${r.email}`} className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted"><Mail className="size-4" />إيميل</a>
            </div>
          </article>
        );
      })}
      {shown.length === 0 && <p className="text-sm text-muted-foreground">لا توجد طلبات.</p>}
    </section>
  );
}

function Field({ label, icon, defaultValue }: { label: string; icon?: ReactNode; defaultValue: string }) {
  return <label className="block space-y-1 text-sm"><span className="flex items-center gap-2">{icon}{label}</span><input dir="ltr" defaultValue={defaultValue} className={input} /></label>;
}

function Saved({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState(false);
  return (
    <form onSubmit={(e) => { e.preventDefault(); setMsg(true); }} className={`${card} space-y-4`}>
      {children}
      <div className="flex items-center gap-3"><button className={primary}>حفظ (تجريبي)</button>{msg && <span className="text-sm text-muted-foreground">لم يُحفظ شيء — نسخة تجريبية.</span>}</div>
    </form>
  );
}

function ContactSettings() {
  const { company } = getContent("ar");
  return (
    <Saved>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="رقم الهاتف" icon={<Phone className="size-4" />} defaultValue={company.phone} />
        <Field label="رابط واتساب" icon={<MessageCircle className="size-4" />} defaultValue={company.whatsapp} />
        <Field label="البريد الإلكتروني" icon={<Mail className="size-4" />} defaultValue={company.email} />
        <Field label="فيسبوك" icon={<Facebook className="size-4" />} defaultValue={company.facebook} />
        <Field label="إنستجرام" icon={<Instagram className="size-4" />} defaultValue={company.instagram} />
      </div>
    </Saved>
  );
}

function Projects() {
  const { projects, categoryLabel } = getContent("ar");
  const [list, setList] = useState(projects);
  return (
    <section className="space-y-3">
      <div className="flex justify-between"><h2 className="text-lg font-medium">{list.length} مشروع</h2><button className={primary} onClick={() => alert("تجريبي: إضافة مشروع تحتاج ربط قاعدة البيانات.")}>+ مشروع جديد</button></div>
      {list.map((p) => (
        <div key={p.slug} className={`${card} flex items-center justify-between gap-3 py-3`}>
          <div><p className="font-medium">{p.name}</p><p className="text-sm text-muted-foreground">{categoryLabel(p.category)}{p.location ? ` · ${p.location}` : ""}</p></div>
          <button aria-label="حذف" onClick={() => setList((l) => l.filter((x) => x.slug !== p.slug))} className="text-muted-foreground hover:text-destructive"><Trash2 className="size-4" /></button>
        </div>
      ))}
    </section>
  );
}

function ServicesClients() {
  const { services, clientGroups } = getContent("ar");
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section className="space-y-3"><h2 className="text-lg font-medium">الخدمات</h2>
        {services.map((s) => <div key={s.slug} className={`${card} py-3`}><p className="font-medium">{s.title}</p><p className="text-sm text-muted-foreground">{s.short}</p></div>)}
      </section>
      <section className="space-y-3"><h2 className="text-lg font-medium">العملاء</h2>
        {clientGroups.map((g) => <div key={g.title} className={`${card} py-3`}><p className="font-medium">{g.title}</p><p className="text-sm text-muted-foreground">{g.items.map((c) => c.name).join("، ")}</p></div>)}
      </section>
    </div>
  );
}

function Users() {
  const [list, setList] = useState(demoAdmins);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<AdminRole>("admin");
  return (
    <section className="space-y-4">
      <form onSubmit={(e) => { e.preventDefault(); if (email.includes("@")) { setList((l) => [...l, { email, role }]); setEmail(""); } }} className={`${card} flex flex-wrap items-end gap-3`}>
        <label className="flex-1 space-y-1 text-sm">إيميل المشرف الجديد<input type="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} className={input} /></label>
        <select value={role} onChange={(e) => setRole(e.target.value as AdminRole)} className={selectCls}><option value="admin">مشرف</option><option value="owner">صاحب المشروع</option></select>
        <button className={primary}>منح الصلاحية</button>
      </form>
      {list.map((a) => (
        <div key={a.email} className={`${card} flex items-center justify-between py-3`}>
          <div><p dir="ltr" className="text-start">{a.email}</p><p className="text-sm text-muted-foreground">{a.role === "owner" ? "صاحب المشروع" : "مشرف"}</p></div>
          {a.role !== "owner" && <button aria-label="إزالة" onClick={() => setList((l) => l.filter((x) => x.email !== a.email))} className="text-muted-foreground hover:text-destructive"><Trash2 className="size-4" /></button>}
        </div>
      ))}
    </section>
  );
}

function AiScore({ value, onRun }: { value: LeadScore | { error: string } | "loading" | undefined; onRun: () => void }) {
  if (!value) return <button onClick={onRun} className="mt-3 flex items-center gap-2 text-sm text-primary hover:underline"><Sparkles className="size-4" />تقييم بالذكاء الاصطناعي</button>;
  if (value === "loading") return <p className="mt-3 text-sm text-muted-foreground">جارٍ التقييم…</p>;
  if ("error" in value) return <p className="mt-3 text-sm text-destructive">{value.error}</p>;
  return (
    <div className="mt-3 rounded-lg border border-border bg-muted p-4 text-sm">
      <div className="flex flex-wrap items-center gap-3">
        <span className="latin text-2xl font-light">{value.score}<span className="text-sm text-muted-foreground">/100</span></span>
        {value.worthCall
          ? <span className="flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"><PhoneCall className="size-3.5" />تستحق مكالمة</span>
          : <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">أولوية أقل</span>}
      </div>
      <p className="mt-2">{value.summary}</p>
      {value.reasons.length > 0 && <ul className="mt-2 list-disc space-y-0.5 ps-5 text-muted-foreground">{value.reasons.map((x) => <li key={x}>{x}</li>)}</ul>}
    </div>
  );
}
