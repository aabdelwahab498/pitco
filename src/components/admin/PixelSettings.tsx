import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CircleCheck, CircleOff, CircleSlash, FlaskConical, Power, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cmsSchemas } from "@/content/cms-schema";
import { getAdminContent, saveContent } from "@/lib/cms.functions";
import { isValidPixelId, testPixel } from "@/lib/meta-pixel";

const INVALID = "الرقم لازم يكون أرقام فقط وطوله 15 أو 16 رقم.";

export function PixelSettings() {
  const get = useServerFn(getAdminContent);
  const save = useServerFn(saveContent);
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ["cms-admin"], queryFn: () => get() });
  const row = q.data?.find((r) => r.key === "tracking");
  const parsed = cmsSchemas.tracking.safeParse(row?.published);
  const saved = parsed.success ? parsed.data : { pixelId: "", enabled: false };
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [testResult, setTestResult] = useState("");
  useEffect(() => {
    setDraft(saved.pixelId);
    setError("");
  }, [saved.pixelId, row?.updated_at]);

  async function persist(value: { pixelId: string; enabled: boolean }, done: string) {
    setBusy(true);
    setTestResult("");
    try {
      await save({ data: { key: "tracking", value, publish: true, expected: row?.updated_at ?? null } });
      await qc.invalidateQueries({ queryKey: ["cms-admin"] });
      await qc.invalidateQueries({ queryKey: ["published-content"] });
      toast.success(done);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "تعذر الحفظ");
    } finally {
      setBusy(false);
    }
  }
  const candidate = draft.trim();
  function checked(): string | null {
    if (!isValidPixelId(candidate)) {
      setError(INVALID);
      return null;
    }
    setError("");
    return candidate;
  }
  async function runTest() {
    const id = checked();
    if (!id) return;
    setBusy(true);
    setTestResult("جارٍ الاختبار…");
    const result = await testPixel(id);
    setBusy(false);
    setTestResult(
      result === "sent"
        ? "كود Meta اتحمّل في المتصفح ده واتبعت حدث PageView تجريبي. تأكيد وصوله يظهر في Meta Events Manager."
        : "المتصفح ده منع تحميل كود Meta (غالبًا مانع إعلانات). جرّب من متصفح تاني.",
    );
  }

  if (q.isLoading) return <p className="py-12 text-muted-foreground">جارٍ تحميل الإعدادات…</p>;
  if (q.error) return <div className="py-10"><p>تعذر تحميل الإعدادات.</p><Button onClick={() => void q.refetch()}>إعادة المحاولة</Button></div>;

  const status = !saved.pixelId
    ? { icon: CircleSlash, tone: "text-muted-foreground", title: "غير مربوط", detail: "مفيش رقم بيكسل محفوظ، ومفيش أي كود بيكسل بيتحمّل في الموقع." }
    : saved.enabled
      ? { icon: CircleCheck, tone: "text-primary", title: "مربوط وشغّال", detail: `البيكسل ${saved.pixelId} بيتحمّل في الموقع وبيبعت الأحداث.` }
      : { icon: CircleOff, tone: "text-destructive", title: "الرقم محفوظ لكن البيكسل موقوف", detail: `الرقم ${saved.pixelId} محفوظ، ومفيش كود بيكسل بيتحمّل لحد ما تشغّله.` };

  return (
    <section className="max-w-3xl space-y-6">
      <div className="flex items-start gap-3 rounded-lg border border-border bg-card p-5" role="status">
        <status.icon className={`mt-0.5 size-6 shrink-0 ${status.tone}`} aria-hidden="true" />
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">حالة البيكسل</p>
          <p className="mt-1 text-base font-medium">{status.title}</p>
          <p className="mt-1 text-sm leading-7 text-muted-foreground" dir="auto">{status.detail}</p>
        </div>
      </div>

      <div className="space-y-4 rounded-lg border border-border bg-card p-5">
        <label className="block space-y-2 text-sm">
          <span>رقم Pixel ID / Dataset ID</span>
          <input
            dir="ltr"
            inputMode="numeric"
            autoComplete="off"
            value={draft}
            onChange={(e) => { setDraft(e.target.value); setError(""); setTestResult(""); }}
            aria-invalid={error ? true : undefined}
            aria-describedby="pixel-id-help"
            placeholder="123456789012345"
            className="w-full min-w-0 rounded-md border border-input bg-background px-3 py-2.5 text-sm"
          />
        </label>
        <p id="pixel-id-help" className={`text-xs leading-6 ${error ? "text-destructive" : "text-muted-foreground"}`} role={error ? "alert" : undefined}>
          {error || "أرقام فقط، 15 أو 16 رقم. الرقم موجود في Meta Events Manager."}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button disabled={busy} onClick={() => { const id = checked(); if (id) void persist({ pixelId: id, enabled: saved.enabled }, "تم حفظ رقم البيكسل"); }}><Save />حفظ الرقم</Button>
          {saved.enabled ? (
            <Button variant="outline" disabled={busy} onClick={() => void persist({ pixelId: saved.pixelId, enabled: false }, "تم إيقاف البيكسل")}><Power />إيقاف البيكسل</Button>
          ) : (
            <Button variant="outline" disabled={busy} onClick={() => { const id = checked(); if (id) void persist({ pixelId: id, enabled: true }, "تم تشغيل البيكسل"); }}><Power />تشغيل البيكسل</Button>
          )}
          <Button variant="outline" disabled={busy} onClick={() => void runTest()}><FlaskConical />اختبار</Button>
          <Button variant="ghost" disabled={busy || !saved.pixelId} onClick={() => { if (confirm("حذف رقم البيكسل وإيقاف التتبع؟")) void persist({ pixelId: "", enabled: false }, "تم حذف رقم البيكسل"); }}><Trash2 />حذف الرقم</Button>
        </div>
        {testResult && <p className="border-s-2 border-primary bg-muted p-3 text-sm leading-7" role="status">{testResult}</p>}
      </div>

      <p className="border-s-2 border-primary bg-muted p-4 text-sm leading-7">
        البيكسل بيبعت مشاهدة الصفحة مع كل تنقل، وحدث Lead عند إرسال طلب عرض سعر بنجاح، وحدث Contact عند إرسال نموذج التواصل أو الضغط على واتساب أو الاتصال، من غير أي بيانات عن العملاء. مفيش رسالة موافقة بتظهر للزوار: التتبع متوقف تلقائيًا في الدول اللي بتشترط موافقة أو لو الدولة مش معروفة، وبيحترم رفض المتصفح للتتبع. الحالة هنا مش تأكيد لوصول الأحداث إلى Meta.
      </p>
    </section>
  );
}
