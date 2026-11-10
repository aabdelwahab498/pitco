import { createFileRoute } from "@tanstack/react-router";
import * as React from "react";
import { useState } from "react";
import { Sparkles, PhoneCall, Facebook, Instagram, LogOut, Mail, MessageCircle, Phone, Trash2 } from "lucide-react";
import { getContent } from "@/content";
import { useServerFn } from "@tanstack/react-start";
import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { rescoreRequest } from "@/lib/requests.functions";
import { grantAdmin, listAdmins, revokeAdmin } from "@/lib/admins.functions";
import { logOwnAccessEvent } from "@/lib/access-log.functions";
import { CALL_THRESHOLD } from "@/lib/lead-scoring";
import { Logo } from "@/components/site/primitives";
type RequestStatus = "new" | "contacted" | "done";
type AdminRole = "owner" | "admin";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "لوحة التحكم — PITCO" },
      { name: "description", content: "لوحة إدارة موقع PITCO: طلبات العملاء وبيانات التواصل والمشرفين." },
      { property: "og:title", content: "لوحة التحكم — PITCO" },
      { property: "og:description", content: "لوحة إدارة موقع PITCO: طلبات العملاء وبيانات التواصل والمشرفين." },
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
  { id: "log", label: "سجل الدخول والصلاحيات" },
  { id: "security", label: "كلمة المرور" },
] as const;
type Tab = (typeof tabs)[number]["id"];

const statusLabel: Record<RequestStatus, string> = { new: "جديد", contacted: "تم التواصل", done: "منتهي" };
const card = "rounded-xl border border-border bg-card p-5";
const input = "w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
const selectCls = "rounded-lg border border-input bg-background px-3 py-2.5 text-sm";
const primary = "rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90";

function DemoNote() {
  return <p className="rounded-lg border border-border bg-muted px-4 py-3 text-sm text-muted-foreground">للعرض فقط حاليًا: تعديل هذه القائمة من لوحة التحكم غير متاح بعد.</p>;
}

function useSession() {
  const [state, setState] = useState<{ ready: boolean; email: string | null; userId: string | null }>({ ready: false, email: null, userId: null });
  useEffect(() => {
    const apply = (u: { id: string; email?: string } | null | undefined) => setState({ ready: true, email: u?.email ?? null, userId: u?.id ?? null });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => apply(session?.user));
    supabase.auth.getUser().then(({ data }) => apply(data.user));
    return () => sub.subscription.unsubscribe();
  }, []);
  return state;
}

function AdminPage() {
  const { ready, email, userId } = useSession();
  const [tab, setTab] = useState<Tab>("requests");
  const roles = useQuery({
    queryKey: ["my-roles", userId],
    enabled: !!userId,
    queryFn: async () => (await supabase.from("user_roles").select("role").eq("user_id", userId!)).data?.map((r) => r.role) ?? [],
  });
  const qc = useQueryClient();
  const logEvent = useServerFn(logOwnAccessEvent);
  const isStaff = !!roles.data?.length;
  useEffect(() => {
    if (!userId || !isStaff) return;
    const key = `pitco-admin-signin-logged:${userId}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    void logEvent({ data: { event: "sign_in" } }).catch(() => sessionStorage.removeItem(key));
  }, [userId, isStaff, logEvent]);
  const signOut = async () => { qc.clear(); if (userId) sessionStorage.removeItem(`pitco-admin-signin-logged:${userId}`); await supabase.auth.signOut(); };
  if (!ready || (userId && roles.isLoading)) return <div className="min-h-screen bg-background" />;
  if (!userId) return <Login />;
  const isOwner = roles.data?.includes("owner") ?? false;
  if (!roles.data?.length) return (
    <div dir="rtl" className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className={`${card} max-w-sm space-y-4 text-center`}>
        <p>حسابك <span dir="ltr">{email}</span> ليس لديه صلاحية دخول لوحة التحكم.</p>
        <p className="text-sm text-muted-foreground">اطلب من صاحب المشروع منحك الصلاحية.</p>
        <button onClick={signOut} className={primary}>خروج</button>
      </div>
    </div>
  );
  const visible = tabs.filter((t) => (t.id !== "users" && t.id !== "log") || isOwner);
  return (
    <div dir="rtl" className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3"><Logo className="size-14" /><span className="font-medium">لوحة التحكم</span></div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="hidden sm:inline" dir="ltr">{email}</span>
            <span className="rounded-full border border-border px-2 py-0.5 text-xs">{isOwner ? "صاحب المشروع" : "مشرف"}</span>
            <button onClick={signOut} className="flex items-center gap-1 hover:text-foreground"><LogOut className="size-4" />خروج</button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4">
          {visible.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm ${tab === t.id ? "border-primary font-medium text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>{t.label}</button>
          ))}
        </nav>
      </header>
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        {tab === "requests" && <Requests />}
        {tab === "contact" && <ContactSettings />}
        {tab === "projects" && <><DemoNote /><Projects /></>}
        {tab === "services" && <><DemoNote /><ServicesClients /></>}
        {tab === "users" && isOwner && <Users selfId={userId} />}
        {tab === "log" && isOwner && <AccessLog />}
        {tab === "security" && <ChangePassword email={email} />}
      </div>
    </div>
  );
}

function Login() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setMsg(null);
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setMsg("البريد أو كلمة المرور غير صحيحة، أو لم يتم تأكيد البريد بعد.");
    } else {
      const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/admin` } });
      setMsg(error ? error.message : "تم إنشاء الحساب. افتح بريدك واضغط رابط التأكيد، ثم سجّل الدخول.");
    }
    setBusy(false);
  };
  const google = async () => {
    const r = await lovable.auth.signInWithOAuth("google", { redirect_uri: `${window.location.origin}/admin` });
    if (r.error) setMsg("تعذّر الدخول بحساب Google.");
  };
  return (
    <div dir="rtl" className="flex min-h-screen items-center justify-center bg-background px-4">
      <form onSubmit={submit} className={`${card} w-full max-w-sm space-y-4`}>
        <Logo className="mx-auto size-32" />
        <h1 className="text-center text-xl font-medium">{mode === "in" ? "دخول المشرفين" : "إنشاء حساب مشرف"}</h1>
        <button type="button" onClick={google} className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-[#8E918F] bg-[#131314] px-3 py-2.5 text-sm font-medium text-[#E3E3E3]">
          <svg aria-hidden="true" width="18" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.730-2.4 3.58v3h3.86c2.26-2.09 3.56-5.170 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.980 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
          Continue with Google
        </button>
        <div className="text-center text-xs text-muted-foreground">أو بالبريد الإلكتروني</div>
        <label className="flex flex-col gap-1.5 text-sm">البريد الإلكتروني<input type="email" dir="ltr" required value={email} onChange={(e) => setEmail(e.target.value)} className={input} /></label>
        <label className="flex flex-col gap-1.5 text-sm">كلمة المرور<input type="password" dir="ltr" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className={input} /></label>
        <button disabled={busy} className={`${primary} w-full disabled:opacity-60`}>{mode === "in" ? "دخول" : "إنشاء الحساب"}</button>
        {msg && <p className="text-center text-sm text-muted-foreground">{msg}</p>}
        <button type="button" onClick={() => { setMode(mode === "in" ? "up" : "in"); setMsg(null); }} className="w-full text-center text-sm text-primary hover:underline">
          {mode === "in" ? "ليس لديك حساب؟ أنشئ حسابًا" : "لديك حساب؟ سجّل الدخول"}
        </button>
      </form>
    </div>
  );
}

type ReqRow = { id: string; created_at: string; full_name: string; company_name: string | null; phone: string; email: string | null; service: string; location: string; property_type: string; area: string | null; budget: string | null; description: string; status: string; ai_score: number | null; ai_summary: string | null; ai_reasons: string[] | null; worth_call: boolean | null; ai_error: string | null };

function Requests() {
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["requests"],
    queryFn: async () => {
      const { data, error } = await supabase.from("quote_requests").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data as ReqRow[];
    },
  });
  useEffect(() => {
    const ch = supabase.channel(`requests-${Math.random().toString(36).slice(2)}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "quote_requests" }, () => qc.invalidateQueries({ queryKey: ["requests"] }))
      .subscribe();
    return () => { void supabase.removeChannel(ch); };
  }, [qc]);
  const rescore = useServerFn(rescoreRequest);
  const [busy, setBusy] = useState<Record<string, boolean>>({});
  const [filter, setFilter] = useState<RequestStatus | "all" | "call">("all");
  const list = q.data ?? [];
  const shown = list.filter((r) => filter === "all" || (filter === "call" ? r.worth_call : r.status === filter));
  const count = (s: RequestStatus) => list.filter((r) => r.status === s).length;
  const setStatus = async (id: string, status: string) => {
    await supabase.from("quote_requests").update({ status }).eq("id", id);
    void qc.invalidateQueries({ queryKey: ["requests"] });
  };
  const run = async (id: string) => {
    setBusy((b) => ({ ...b, [id]: true }));
    await rescore({ data: { id } }).catch(() => null);
    setBusy((b) => ({ ...b, [id]: false }));
    void qc.invalidateQueries({ queryKey: ["requests"] });
  };
  return (
    <section className="space-y-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <div className={card}><p className="text-sm text-muted-foreground">تستحق مكالمة</p><p className="mt-1 text-3xl font-light">{list.filter((r) => r.worth_call).length}</p></div>
        {(["new", "contacted", "done"] as const).map((s) => (
          <div key={s} className={card}><p className="text-sm text-muted-foreground">{statusLabel[s]}</p><p className="mt-1 text-3xl font-light">{count(s)}</p></div>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">كل طلب جديد من الموقع يقيّمه Lovable AI تلقائيًا مقابل العميل المثالي ويكتب ملخصًا قصيرًا. الطلبات من {CALL_THRESHOLD}/100 فأكثر تُعلَّم "تستحق مكالمة".</p>
      <div className="flex flex-wrap gap-2">
        {(["all", "call", "new", "contacted", "done"] as const).map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`rounded-full border px-4 py-1.5 text-sm ${filter === s ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{s === "all" ? "الكل" : s === "call" ? "تستحق مكالمة" : statusLabel[s]}</button>
        ))}
      </div>
      {q.isLoading && <p className="text-sm text-muted-foreground">جارٍ التحميل…</p>}
      {q.error && <p className="text-sm text-destructive">تعذّر تحميل الطلبات.</p>}
      {shown.map((r) => {
        const intl = r.phone.replace(/[^0-9]/g, "").replace(/^0/, "20");
        const wa = `https://wa.me/${intl}?text=${encodeURIComponent(`مرحبًا ${r.full_name}، نتواصل معك من PITCO بخصوص طلبك.`)}`;
        return (
          <article key={r.id} className={card}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-medium">{r.full_name}{r.company_name ? ` — ${r.company_name}` : ""}</h3>
                <p className="text-sm text-muted-foreground">{r.service} · {r.location} · {r.property_type}{r.area ? ` · ${r.area}` : ""} · <span className="latin">{new Date(r.created_at).toLocaleDateString("en-GB")}</span></p>
              </div>
              <select value={r.status} onChange={(e) => void setStatus(r.id, e.target.value)} className={selectCls}>
                {(["new", "contacted", "done"] as const).map((s) => <option key={s} value={s}>{statusLabel[s]}</option>)}
              </select>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm">{r.description}</p>
            {r.budget && <p className="mt-1 text-sm text-muted-foreground">الميزانية: {r.budget}</p>}
            <AiScore row={r} busy={!!busy[r.id]} onRun={() => void run(r.id)} />
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={`tel:${r.phone}`} className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted"><Phone className="size-4" />اتصال <span dir="ltr" className="latin text-muted-foreground">{r.phone}</span></a>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-sm text-white"><MessageCircle className="size-4" />واتساب</a>
              {r.email && <a href={`mailto:${r.email}`} className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted"><Mail className="size-4" />إيميل</a>}
            </div>
          </article>
        );
      })}
      {!q.isLoading && shown.length === 0 && <p className="text-sm text-muted-foreground">لا توجد طلبات بعد.</p>}
    </section>
  );
}

function ContactSettings() {
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ["settings"], queryFn: async () => (await supabase.from("site_settings").select("*").eq("id", 1).single()).data });
  const [msg, setMsg] = useState<string | null>(null);
  if (!q.data) return <p className="text-sm text-muted-foreground">جارٍ التحميل…</p>;
  const fields = [
    { k: "phone", label: "رقم الهاتف", icon: <Phone className="size-4" /> },
    { k: "whatsapp", label: "رابط واتساب", icon: <MessageCircle className="size-4" /> },
    { k: "email", label: "البريد الإلكتروني", icon: <Mail className="size-4" /> },
    { k: "facebook", label: "فيسبوك", icon: <Facebook className="size-4" /> },
    { k: "instagram", label: "إنستجرام", icon: <Instagram className="size-4" /> },
  ] as const;
  const save = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const patch = Object.fromEntries(fields.map(({ k }) => [k, String(f.get(k) ?? "").trim().slice(0, 300)]));
    const { error } = await supabase.from("site_settings").update({ ...patch, updated_at: new Date().toISOString() }).eq("id", 1);
    setMsg(error ? "تعذّر الحفظ." : "تم الحفظ. أزرار التواصل في الموقع تستخدم البيانات الجديدة.");
    void qc.invalidateQueries({ queryKey: ["settings"] });
    void qc.invalidateQueries({ queryKey: ["site-settings"] });
  };
  return (
    <form onSubmit={save} className={`${card} space-y-4`}>
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map(({ k, label, icon }) => (
          <label key={k} className="flex flex-col gap-1.5 text-sm"><span className="flex items-center gap-2">{icon}{label}</span><input name={k} dir="ltr" defaultValue={q.data?.[k] ?? ""} className={input} /></label>
        ))}
      </div>
      <div className="flex items-center gap-3"><button className={primary}>حفظ</button>{msg && <span className="text-sm text-muted-foreground">{msg}</span>}</div>
    </form>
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

function Users({ selfId }: { selfId: string }) {
  const list = useServerFn(listAdmins), grant = useServerFn(grantAdmin), revoke = useServerFn(revokeAdmin);
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ["admins"], queryFn: () => list() });
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<AdminRole>("admin");
  const [msg, setMsg] = useState<string | null>(null);
  const add = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg(null);
    const r = await grant({ data: { email, role } }).catch(() => ({ ok: false as const, error: "failed" }));
    if (r.ok) { setEmail(""); setMsg("تم منح الصلاحية."); }
    else setMsg(r.error === "no_account" ? "لا يوجد حساب بهذا البريد. اطلب منه إنشاء حساب من صفحة /admin أولًا، ثم امنحه الصلاحية." : "تعذّر منح الصلاحية.");
    void qc.invalidateQueries({ queryKey: ["admins"] });
  };
  return (
    <section className="space-y-4">
      <form onSubmit={add} className={`${card} flex flex-wrap items-end gap-3`}>
        <label className="flex flex-1 flex-col gap-1.5 text-sm">إيميل المشرف الجديد<input type="email" required dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} className={input} /></label>
        <select value={role} onChange={(e) => setRole(e.target.value as AdminRole)} className={selectCls}><option value="admin">مشرف</option><option value="owner">صاحب المشروع</option></select>
        <button className={primary}>منح الصلاحية</button>
      </form>
      {msg && <p className="text-sm text-muted-foreground">{msg}</p>}
      <p className="text-sm text-muted-foreground">المشرف يرى الطلبات ويعدّل بيانات التواصل. صاحب المشروع يستطيع أيضًا منح الصلاحيات وسحبها.</p>
      {(q.data ?? []).map((a) => (
        <div key={a.userId + a.role} className={`${card} flex items-center justify-between py-3`}>
          <div><p dir="ltr" className="text-start">{a.email}</p><p className="text-sm text-muted-foreground">{a.role === "owner" ? "صاحب المشروع" : "مشرف"}</p></div>
          {a.userId !== selfId && <button aria-label="إزالة" onClick={async () => { await revoke({ data: { userId: a.userId, role: a.role } }).catch(() => null); void qc.invalidateQueries({ queryKey: ["admins"] }); }} className="text-muted-foreground hover:text-destructive"><Trash2 className="size-4" /></button>}
        </div>
      ))}
    </section>
  );
}

function AiScore({ row, busy, onRun }: { row: ReqRow; busy: boolean; onRun: () => void }) {
  const again = <button onClick={onRun} disabled={busy} className="flex items-center gap-1 text-xs text-primary hover:underline disabled:opacity-50"><Sparkles className="size-3.5" />{busy ? "جارٍ التقييم…" : "إعادة التقييم"}</button>;
  if (row.ai_score == null) return (
    <div className="mt-3 flex items-center gap-3 text-sm text-muted-foreground">
      {row.ai_error ? <span className="text-destructive">تعذّر التقييم بالذكاء الاصطناعي.</span> : <span>لم يُقيَّم بعد.</span>}{again}
    </div>
  );
  return (
    <div className="mt-3 rounded-lg border border-border bg-muted p-4 text-sm">
      <div className="flex flex-wrap items-center gap-3">
        <span className="latin text-2xl font-light">{row.ai_score}<span className="text-sm text-muted-foreground">/100</span></span>
        {row.worth_call
          ? <span className="flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"><PhoneCall className="size-3.5" />تستحق مكالمة</span>
          : <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">أولوية أقل</span>}
        <span className="ms-auto">{again}</span>
      </div>
      {row.ai_summary && <p className="mt-2">{row.ai_summary}</p>}
      {row.ai_reasons && row.ai_reasons.length > 0 && <ul className="mt-2 list-disc space-y-0.5 ps-5 text-muted-foreground">{row.ai_reasons.map((x) => <li key={x}>{x}</li>)}</ul>}
    </div>
  );
}

const eventLabel: Record<string, string> = { sign_in: "تسجيل دخول", password_change: "تغيير كلمة المرور", grant_role: "منح صلاحية", revoke_role: "سحب صلاحية" };

function AccessLog() {
  const q = useQuery({
    queryKey: ["access-log"],
    queryFn: async () => (await supabase.from("admin_access_log").select("*").order("created_at", { ascending: false }).limit(200)).data ?? [],
  });
  if (q.isLoading) return <p className="text-sm text-muted-foreground">جارٍ التحميل…</p>;
  if (!q.data?.length) return <p className="text-sm text-muted-foreground">لا توجد أحداث مسجلة بعد.</p>;
  return (
    <section className="space-y-3">
      <p className="text-sm text-muted-foreground">آخر 200 حدث: دخول المشرفين وأصحاب المشروع، وتغيير كلمات المرور، ومنح الصلاحيات وسحبها. لا يمكن تعديل السجل أو حذفه من اللوحة.</p>
      {q.data.map((r) => (
        <div key={r.id} className={`${card} grid gap-1 py-3 sm:grid-cols-[10rem_minmax(0,1fr)_auto] sm:items-center sm:gap-4`}>
          <span className="font-medium">{eventLabel[r.event] ?? r.event}</span>
          <span className="min-w-0 text-sm">
            <span dir="ltr" className="break-all">{r.actor_email ?? "—"}</span>
            {r.target_email && <> ← <span dir="ltr" className="break-all">{r.target_email}</span>{r.role && ` (${r.role === "owner" ? "صاحب المشروع" : "مشرف"})`}</>}
          </span>
          <time className="text-sm text-muted-foreground" dir="ltr">{new Date(r.created_at).toLocaleString("en-GB", { timeZone: "Africa/Cairo" })}</time>
        </div>
      ))}
    </section>
  );
}

function ChangePassword({ email }: { email: string | null }) {
  const logEvent = useServerFn(logOwnAccessEvent);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setMsg(null);
    const form = e.currentTarget;
    const f = new FormData(form);
    const current = String(f.get("current") ?? ""), next = String(f.get("next") ?? ""), confirm = String(f.get("confirm") ?? "");
    if (next.length < 10) return setMsg({ ok: false, text: "كلمة المرور الجديدة يجب ألا تقل عن 10 أحرف." });
    if (next !== confirm) return setMsg({ ok: false, text: "تأكيد كلمة المرور غير مطابق." });
    if (next === current) return setMsg({ ok: false, text: "اختر كلمة مرور مختلفة عن الحالية." });
    if (!email) return;
    setBusy(true);
    const check = await supabase.auth.signInWithPassword({ email, password: current });
    if (check.error) { setBusy(false); return setMsg({ ok: false, text: "كلمة المرور الحالية غير صحيحة." }); }
    const { error } = await supabase.auth.updateUser({ password: next });
    setBusy(false);
    if (error) return setMsg({ ok: false, text: "تعذّر تغيير كلمة المرور. جرّب كلمة أقوى." });
    void logEvent({ data: { event: "password_change" } }).catch(() => null);
    form.reset();
    setMsg({ ok: true, text: "تم تغيير كلمة المرور. استخدم الجديدة في المرة القادمة." });
  };
  return (
    <form onSubmit={submit} className={`${card} max-w-md space-y-4`}>
      <p className="text-sm text-muted-foreground">غيّر كلمة المرور لحسابك <span dir="ltr">{email}</span>. لو دخلت بحساب Google فقط، فلا توجد كلمة مرور لتغييرها.</p>
      <label className="flex flex-col gap-1.5 text-sm">كلمة المرور الحالية<input name="current" type="password" required autoComplete="current-password" dir="ltr" className={input} /></label>
      <label className="flex flex-col gap-1.5 text-sm">كلمة المرور الجديدة (10 أحرف على الأقل)<input name="next" type="password" required minLength={10} autoComplete="new-password" dir="ltr" className={input} /></label>
      <label className="flex flex-col gap-1.5 text-sm">تأكيد كلمة المرور الجديدة<input name="confirm" type="password" required minLength={10} autoComplete="new-password" dir="ltr" className={input} /></label>
      <div className="flex flex-wrap items-center gap-3"><button disabled={busy} className={primary}>{busy ? "جارٍ الحفظ…" : "تغيير كلمة المرور"}</button>{msg && <span className={`text-sm ${msg.ok ? "text-muted-foreground" : "text-destructive"}`}>{msg.text}</span>}</div>
    </form>
  );
}
