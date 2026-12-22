import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Paperclip } from "lucide-react";
import { quoteBaseSchema, quoteSchema, submitQuote, type QuoteInput } from "@/lib/quote-submit";
import { trackPixel } from "@/lib/meta-pixel";
import { useContent } from "@/content";
import { useT } from "@/i18n";
import { langParam, useLocale } from "@/i18n/locale";
import { btn } from "./primitives";
import { cn } from "@/lib/utils";

const stepFields = [
  ["fullName", "clientType", "companyName", "phone", "email"],
  ["service", "location", "propertyType", "area", "budget"],
  ["description", "consent"],
] as const;

export function QuoteForm({ defaultService }: { defaultService?: string | undefined }) {
  const { quote: t } = useT();
  const locale = useLocale();
  const { services } = useContent();
  const steps = stepFields.map((fields, i) => ({ title: t.steps[i]!, fields }));
  const propertyTypes = t.propertyTypes;
  const budgets = t.budgets;
  const [step, setStep] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const navigate = useNavigate();
  const { register, handleSubmit, getValues, setError, clearErrors, watch, formState: { errors, isSubmitting } } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema(t.v)),
    defaultValues: { clientType: "individual", service: defaultService ?? "", email: "" },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });
  const clientType = watch("clientType");

  const next = () => {
    const fields = steps[step]!.fields.filter((f) => f !== "consent") as (keyof QuoteInput)[];
    const mask = Object.fromEntries(fields.map((f) => [f, true])) as { [K in keyof QuoteInput]?: true };
    const values = getValues();
    const r = quoteBaseSchema(t.v).pick(mask).safeParse(values);
    clearErrors(fields);
    let ok = r.success;
    if (!r.success) r.error.issues.forEach((i) => setError(i.path[0] as keyof QuoteInput, { message: i.message }));
    if (step === 0 && values.clientType === "company" && (values.companyName ?? "").trim().length < 2) {
      setError("companyName", { message: t.v.companyName });
      ok = false;
    }
    if (ok) setStep((s) => s + 1);
  };
  const onSubmit = async (data: QuoteInput) => {
    try { await submitQuote(data, locale === "en" ? "en" : "ar"); }
    catch { alert(locale === "en" ? "Sorry, the request could not be sent. Please try again or call us." : "عذرًا، تعذّر إرسال الطلب. حاول مرة أخرى أو اتصل بنا."); return; }
    window.__lovableEvents?.track?.("project.quote_request_submitted");
    trackPixel("Lead");
    void navigate({ to: "/{-$lang}/thank-you", params: { lang: langParam(locale) } });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-sm border bg-card p-6 md:p-10">
      <ol className="mb-10 grid grid-cols-3 gap-3" aria-label={t.stepsLabel}>
        {steps.map((s, i) => (
          <li key={s.title} aria-current={i === step ? "step" : undefined}>
            <div className={cn("h-1 rounded-full transition-colors", i <= step ? "bg-forest" : "bg-muted")} />
            <p className={cn("mt-3 flex items-center gap-2 text-sm", i === step ? "font-semibold text-forest" : "text-muted-foreground")}>
              <span className={cn("latin flex size-6 items-center justify-center rounded-full text-xs", i < step ? "bg-forest text-primary-foreground" : "border")}>{i < step ? <Check className="size-3.5" /> : i + 1}</span>
              {s.title}
            </p>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="grid gap-6 md:grid-cols-2">
          <Field label={t.fullName} error={errors.fullName?.message} className="md:col-span-2">
            <input {...register("fullName")} autoComplete="name" className={input} />
          </Field>
          <fieldset className="md:col-span-2">
            <legend className="mb-2 text-sm font-medium text-charcoal">{t.clientType}</legend>
            <div className="grid grid-cols-2 gap-3">
              {[{ v: "individual", l: t.individual }, { v: "company", l: t.company }].map((o) => (
                <label key={o.v} className={cn("flex cursor-pointer items-center gap-3 rounded-sm border p-4 transition-colors", clientType === o.v ? "border-forest bg-sage" : "hover:border-forest/40")}>
                  <input type="radio" value={o.v} {...register("clientType")} className="accent-forest" />
                  {o.l}
                </label>
              ))}
            </div>
          </fieldset>
          {clientType === "company" && (
            <Field label={t.companyName} error={errors.companyName?.message} className="md:col-span-2">
              <input {...register("companyName")} autoComplete="organization" className={input} />
            </Field>
          )}
          <Field label={t.phone} error={errors.phone?.message}>
            <input {...register("phone")} type="tel" inputMode="tel" dir="ltr" autoComplete="tel" placeholder="01x xxxx xxxx" className={cn(input, "text-start")} />
          </Field>
          <Field label={t.email} error={errors.email?.message}>
            <input {...register("email")} type="email" dir="ltr" autoComplete="email" className={cn(input, "text-start")} />
          </Field>
        </div>
      )}

      {step === 1 && (
        <div className="grid gap-6 md:grid-cols-2">
          <Field label={t.service} error={errors.service?.message} className="md:col-span-2">
            <select {...register("service")} className={input}>
              <option value="">{t.selectService}</option>
              {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
              <option value="multiple">{t.multipleServices}</option>
            </select>
          </Field>
          <Field label={t.location} error={errors.location?.message}>
            <input {...register("location")} placeholder={t.locationPlaceholder} className={input} />
          </Field>
          <Field label={t.propertyType} error={errors.propertyType?.message}>
            <select {...register("propertyType")} className={input}>
              <option value="">{t.selectPropertyType}</option>
              {propertyTypes[clientType ?? "individual"].map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
          <Field label={t.area} error={errors.area?.message}>
            <input {...register("area")} placeholder={t.areaPlaceholder} className={input} />
          </Field>
          <Field label={t.budget}>
            <select {...register("budget")} className={input}>
              <option value="">{t.selectBudget}</option>
              {budgets.map((b) => <option key={b}>{b}</option>)}
            </select>
          </Field>
        </div>
      )}

      {step === 2 && (
        <div className="grid gap-6">
          <Field label={t.description} error={errors.description?.message}>
            <textarea {...register("description")} rows={6} placeholder={t.descriptionPlaceholder} className={input} />
          </Field>
          <div>
            <p className="mb-2 text-sm font-medium text-charcoal">{t.attachment}</p>
            <label className="flex cursor-pointer items-center gap-3 rounded-sm border border-dashed p-5 text-muted-foreground hover:border-forest/40">
              <Paperclip className="size-5 text-leaf" aria-hidden />
              <span className="truncate">{file ? file.name : t.attachmentHint}</span>
              <input type="file" accept=".pdf,image/*" className="sr-only" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
            </label>
          </div>
          <Field error={errors.consent?.message}>
            <label className="flex items-start gap-3 text-sm leading-6 text-charcoal">
              <input type="checkbox" {...register("consent")} className="mt-1 size-4 accent-forest" />
              {t.consent}
            </label>
          </Field>
          <p className="rounded-sm bg-sage p-4 text-sm leading-6 text-forest">
            {t.demoDisclosure}
          </p>
        </div>
      )}

      <div className="mt-10 flex items-center justify-between gap-3 border-t pt-6">
        {step > 0 ? (
          <button type="button" onClick={() => setStep((s) => s - 1)} className={btn.outline}><ArrowRight className="size-4 ltr:-scale-x-100" aria-hidden />{t.back}</button>
        ) : <span />}
        {step < steps.length - 1 ? (
          <button type="button" onClick={next} className={btn.primary}>{t.continue}<ArrowLeft className="size-4 ltr:-scale-x-100" aria-hidden /></button>
        ) : (
          <button type="submit" disabled={isSubmitting} className={cn(btn.primary, "disabled:opacity-60")}>{isSubmitting ? t.submitting : t.submit}</button>
        )}
      </div>
    </form>
  );
}

const input = "w-full rounded-sm border bg-background px-4 py-3 text-[15px] outline-none transition-colors focus:border-forest aria-[invalid=true]:border-destructive";

function Field({ label, error, children, className }: { label?: string; error?: string | undefined; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      {label ? (
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-charcoal">{label}</span>
          {children}
        </label>
      ) : children}
      {error && <p role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
    </div>
  );
}
