import * as React from "react";
import {useState,useEffect} from "react";
import {Sparkles,PhoneCall,Facebook,Instagram,Mail,MessageCircle,Phone,Trash2,ExternalLink} from "lucide-react";
import {socialPlatforms,normalizeSocialUrl} from "@/lib/social-links";
import {useServerFn} from "@tanstack/react-start";
import {useQuery,useQueryClient} from "@tanstack/react-query";
import {supabase} from "@/integrations/supabase/client";
import {lovable} from "@/integrations/lovable/index";
import {rescoreRequest} from "@/lib/requests.functions";
import {grantAdmin,listAdmins,revokeAdmin} from "@/lib/admins.functions";
import {logOwnAccessEvent} from "@/lib/access-log.functions";
import {CALL_THRESHOLD} from "@/lib/lead-scoring";
import {Logo} from "@/components/site/primitives";
import {Button} from "@/components/ui/button";
import {toast} from "sonner";
type RequestStatus="new"|"contacted"|"done";
type AdminRole="owner"|"admin";
const statusLabel:Record<RequestStatus,string>={new:"جديد",contacted:"تم التواصل",done:"منتهي"};
const card="rounded-lg border border-border bg-card p-5";
const input="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
const selectCls="rounded-md border border-input bg-background px-3 py-2.5 text-sm";
const primary="rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90";
export function Login() {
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
        <Button type="button" onClick={google} className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-border bg-muted px-3 py-2.5 text-sm font-medium text-foreground">
          <svg aria-hidden="true" width="18" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.730-2.4 3.58v3h3.86c2.26-2.09 3.56-5.170 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.980 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
          الدخول بحساب Google
        </Button>
        <div className="text-center text-xs text-muted-foreground">أو بالبريد الإلكتروني</div>
        <label className="flex flex-col gap-1.5 text-sm">البريد الإلكتروني<input type="email" dir="ltr" required value={email} onChange={(e) => setEmail(e.target.value)} className={input} /></label>
        <label className="flex flex-col gap-1.5 text-sm">كلمة المرور<input type="password" dir="ltr" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className={input} /></label>
        <Button disabled={busy} className={`${primary} w-full disabled:opacity-60`}>{mode === "in" ? "دخول" : "إنشاء الحساب"}</Button>
        {msg && <p className="text-center text-sm text-muted-foreground">{msg}</p>}
        <Button variant="link" type="button" onClick={() => { setMode(mode === "in" ? "up" : "in"); setMsg(null); }} className="w-full text-center text-sm text-primary hover:underline">
          {mode === "in" ? "ليس لديك حساب؟ أنشئ حسابًا" : "لديك حساب؟ سجّل الدخول"}
        </Button>
      </form>
    </div>
  );
}

type ReqRow = { id: string; created_at: string; full_name: string; company_name: string | null; phone: string; email: string | null; service: string; location: string; property_type: string; area: string | null; budget: string | null; description: string; status: string; ai_score: number | null; ai_summary: string | null; ai_reasons: string[] | null; worth_call: boolean | null; ai_error: string | null };

export function Requests() {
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
    const {error}=await supabase.from("quote_requests").update({ status }).eq("id", id); if(error){toast.error("تعذر تغيير الحالة");return;}toast.success("تم تحديث حالة الطلب");
    void qc.invalidateQueries({ queryKey: ["requests"] });
  };
  const run = async (id: string) => {
    setBusy((b) => ({ ...b, [id]: true }));
    await rescore({ data: { id } }).catch(() => toast.error("تعذر إعادة التقييم"));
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
      <p className="sr-only">كل طلب جديد من الموقع يقيّمه Lovable AI تلقائيًا مقابل العميل المثالي ويكتب ملخصًا قصيرًا. الطلبات من {CALL_THRESHOLD}/100 فأكثر تُعلَّم "تستحق مكالمة".</p>
      <div className="flex flex-wrap gap-2">
        {(["all", "call", "new", "contacted", "done"] as const).map((s) => (
          <Button key={s} onClick={() => setFilter(s)} className={`rounded-full border px-4 py-1.5 text-sm ${filter === s ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{s === "all" ? "الكل" : s === "call" ? "تستحق مكالمة" : statusLabel[s]}</Button>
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
              <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground"><MessageCircle className="size-4" />واتساب</a>
              {r.email && <a href={`mailto:${r.email}`} className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted"><Mail className="size-4" />إيميل</a>}
            </div>
          </article>
        );
      })}
      {!q.isLoading && shown.length === 0 && <p className="text-sm text-muted-foreground">لا توجد طلبات بعد.</p>}
    </section>
  );
}

export function ContactSettings() {
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ["settings"], queryFn: async () => (await supabase.from("site_settings").select("*").eq("id", 1).single()).data });
  const [msg, setMsg] = useState<{ text: string; bad: boolean } | null>(null);
  const [values, setValues] = useState<Record<string, string>>({ phone: "", whatsapp: "", email: "", facebook: "", instagram: "" });
  useEffect(() => {
    if (!q.data) return;
    setValues({
      phone: q.data.phone ?? "",
      whatsapp: q.data.whatsapp ?? "",
      email: q.data.email ?? "",
      facebook: q.data.facebook ?? "",
      instagram: q.data.instagram ?? "",
    });
  }, [q.data]);
  if (!q.data) return <p className="text-sm text-muted-foreground">جارٍ التحميل…</p>;
  const contactFields = [
    { k: "phone", label: "رقم الهاتف", icon: <Phone className="size-4" /> },
    { k: "whatsapp", label: "رابط واتساب", icon: <MessageCircle className="size-4" /> },
    { k: "email", label: "البريد الإلكتروني", icon: <Mail className="size-4" /> },
  ] as const;
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    setMsg(null);
  };
  // Staff paste their company page / profile URL here; anything else is rejected on save.
  const socialState = socialPlatforms.map((p) => {
    const raw = values[p.key] ?? "";
    const resolved = normalizeSocialUrl(p.key, raw);
    return { ...p, raw, resolved, invalid: raw.trim().length > 0 && resolved === null };
  });
  const save = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const bad = socialState.filter((s) => s.invalid);
    if (bad.length) {
      setMsg({ text: `رابط غير مقبول: ${bad.map((b) => b.label).join("، ")}. لازم يكون رابط صفحة بيتكو على نفس الموقع.`, bad: true });
      return;
    }
    const patch: Record<string, string> = {
      phone: (values["phone"] ?? "").trim().slice(0, 100),
      whatsapp: (values["whatsapp"] ?? "").trim().slice(0, 300),
      email: (values["email"] ?? "").trim().slice(0, 200),
    };
    for (const s of socialState) patch[s.key] = s.resolved ?? "";
    const { error } = await supabase.from("site_settings").update({ ...patch, updated_at: new Date().toISOString() }).eq("id", 1);
    setMsg(error
      ? { text: "تعذّر الحفظ.", bad: true }
      : { text: "تم الحفظ. أزرار التواصل في الموقع تستخدم الروابط الجديدة فورًا.", bad: false });
    void qc.invalidateQueries({ queryKey: ["settings"] });
    void qc.invalidateQueries({ queryKey: ["site-settings"] });
    void qc.invalidateQueries({ queryKey: ["published-content"] });
  };
  return (
    <form onSubmit={(e) => void save(e)} className={`${card} space-y-6`}>
      <div>
        <h3 className="mb-4 flex items-center gap-2 text-sm font-medium"><PhoneCall className="size-4 text-primary" />بيانات التواصل</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {contactFields.map(({ k, label, icon }) => (
            <label key={k} className="flex flex-col gap-1.5 text-sm">
              <span className="flex items-center gap-2">{icon}{label}</span>
              <input name={k} dir="ltr" value={values[k] ?? ""} onChange={set(k)} className={input} />
            </label>
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-2 flex items-center gap-2 text-sm font-medium"><Facebook className="size-4 text-primary" />صفحات بيتكو الرسمية</h3>
        <p className="mb-4 text-xs leading-6 text-muted-foreground">الصق الرابط الكامل لصفحة الشركة على كل منصة (مثال: facebook.com/PITCO.Contracting). الرابط يُحفظ بصيغته الصحيحة، ومن غير رابط يبقى زرّ المنصة مخفي عن الزوار.</p>
        <div className="grid gap-4 md:grid-cols-2">
          {socialState.map((s) => (
            <div key={s.key} className="space-y-2 rounded-lg border border-border p-4">
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="flex items-center gap-2 font-medium">
                  {s.key === "facebook" ? <Facebook className="size-4 text-[#1877F2]" /> : <Instagram className="size-4 text-[#E4405F]" />}
                  {s.field}
                </span>
                <input name={s.key} dir="ltr" value={s.raw} onChange={set(s.key)} placeholder={s.placeholder} className={input} />
              </label>
              <p className="text-[11px] leading-5 text-muted-foreground">{s.hint}</p>
              {s.invalid ? (
                <p className="text-[11px] leading-5 text-destructive">الرابط لازم يكون صفحة بيتكو على {s.latin} — مثال: {s.placeholder}</p>
              ) : s.resolved ? (
                <p className="flex flex-wrap items-center gap-2 text-[11px] leading-5">
                  <a href={s.resolved} target="_blank" rel="noopener noreferrer" dir="ltr" className="inline-flex min-w-0 items-center gap-1 text-primary underline">
                    <span className="truncate">{s.resolved}</span><ExternalLink className="size-3 shrink-0" />
                  </a>
                  <span className="text-muted-foreground">مضاف — الزر ظاهر في الموقع</span>
                </p>
              ) : (
                <p className="text-[11px] leading-5 text-muted-foreground">لا يوجد رابط بعد — زر {s.latin} مخفي عن الزوار.</p>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button className={primary}>حفظ</Button>
        {msg && <span className={`text-sm ${msg.bad ? "text-destructive" : "text-muted-foreground"}`}>{msg.text}</span>}
      </div>
    </form>
  );
}


export function Users({ selfId }: { selfId: string }) {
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
        <Button className={primary}>منح الصلاحية</Button>
      </form>
      {msg && <p className="text-sm text-muted-foreground">{msg}</p>}
      <p className="text-sm text-muted-foreground">المشرف يرى الطلبات ويعدّل بيانات التواصل. صاحب المشروع يستطيع أيضًا منح الصلاحيات وسحبها.</p>
      {(q.data ?? []).map((a) => (
        <div key={a.userId + a.role} className={`${card} flex items-center justify-between py-3`}>
          <div><p dir="ltr" className="text-start">{a.email}</p><p className="text-sm text-muted-foreground">{a.role === "owner" ? "صاحب المشروع" : "مشرف"}</p></div>
          {a.userId !== selfId && <Button variant="ghost" size="icon" aria-label="إزالة" onClick={async () => { await revoke({ data: { userId: a.userId, role: a.role } }).catch(() => null); void qc.invalidateQueries({ queryKey: ["admins"] }); }} className="text-muted-foreground hover:text-destructive"><Trash2 className="size-4" /></Button>}
        </div>
      ))}
    </section>
  );
}

function AiScore({ row, busy, onRun }: { row: ReqRow; busy: boolean; onRun: () => void }) {
  const again = <Button variant="link" size="sm" onClick={onRun} disabled={busy} className="flex items-center gap-1 text-xs text-primary hover:underline disabled:opacity-50"><Sparkles className="size-3.5" />{busy ? "جارٍ التقييم…" : "إعادة التقييم"}</Button>;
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

export function AccessLog() {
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

export function ChangePassword({ email }: { email: string | null }) {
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
    const { error } = await supabase.auth.updateUser({ password: next, current_password: current });
    setBusy(false);
    if (error && /current|invalid|credentials/i.test(`${error.code ?? ""} ${error.message}`)) return setMsg({ ok: false, text: "كلمة المرور الحالية غير صحيحة." });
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
      <div className="flex flex-wrap items-center gap-3"><Button disabled={busy} className={primary}>{busy ? "جارٍ الحفظ…" : "تغيير كلمة المرور"}</Button>{msg && <span className={`text-sm ${msg.ok ? "text-muted-foreground" : "text-destructive"}`}>{msg.text}</span>}</div>
    </form>
  );
}
