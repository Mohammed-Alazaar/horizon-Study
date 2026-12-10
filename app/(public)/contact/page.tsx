"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";
import { site } from "@/lib/site";
import { useI18n } from "@/lib/i18n/client";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const { t: d } = useI18n();
  const t = d.contact;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      // Simple WhatsApp redirect — replace with API call if you want email handling
      const text = encodeURIComponent(
        `${t.waGreeting}\n\n${t.waName}: ${form.name}\n${t.waEmail}: ${form.email}\n${t.waPhone}: ${form.phone}\n${t.waService}: ${form.service}\n\n${t.waMessage}: ${form.message}`
      );
      window.open(`https://wa.me/${site.whatsappNumber}?text=${text}`, "_blank");
      setSuccess(true);
      setForm({ name: "", email: "", phone: "", service: "", message: "" });
    } catch {
      setError(t.error);
    } finally {
      setLoading(false);
    }
  }

  const label = "mb-1.5 block text-[14px] font-medium text-ink";

  return (
    <>
      <section className="border-b border-line bg-subtle">
        <div className="container-site py-14 md:py-20">
          <div className="eyebrow mb-4">{t.eyebrow}</div>
          <h1 className="font-display text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.1] tracking-[-0.025em] text-ink">{t.title}</h1>
          <p className="lead mt-5 max-w-2xl">{t.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          {/* Office details */}
          <div className="flex flex-col gap-6">
            <div className="card divide-y divide-line">
              <div className="px-6 py-5">
                <h2 className="font-display text-xl font-bold text-ink">{t.officeTitle}</h2>
                <p className="mt-1 text-[14px] text-muted">{t.officeDesc}</p>
              </div>
              {[
                { icon: "pin", label: d.common.address, value: d.common.address_full, href: site.mapsUrl, external: true, ltr: false },
                ...site.phones.map((p, i) => ({ icon: "phone", label: `${d.common.phone} ${i + 1}`, value: p.display, href: `tel:${p.tel}`, external: false, ltr: true })),
                { icon: "mail", label: d.common.email, value: site.email, href: `mailto:${site.email}`, external: false, ltr: true },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-subtle"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-accent dark:bg-brand-900/50">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[12px] font-medium uppercase tracking-[0.1em] text-muted">{item.label}</span>
                    <span className="block text-[15px] font-medium text-ink" dir={item.ltr ? "ltr" : undefined}>{item.value}</span>
                  </span>
                </a>
              ))}
            </div>

            <div className="rounded-xl border border-[#25D366]/30 bg-[#25D366]/[0.07] p-6">
              <div className="text-[16px] font-semibold text-ink">{t.fastestTitle}</div>
              <p className="mb-4 mt-1 text-[14px] text-muted">{t.fastestDesc}</p>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-[#25D366] px-5 py-2.5 text-[14px] text-white hover:bg-[#1fb957]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                {t.whatsappButton}
              </a>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="card flex flex-col gap-5 p-7 md:p-9">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink">{t.formTitle}</h2>
              <p className="mt-1 text-[14px] text-muted">{t.requiredNote}</p>
            </div>

            {success && (
              <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-[14px] text-green-800">
                <Icon name="checkCircle" className="h-4 w-4" /> {t.success}
              </div>
            )}
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">{error}</div>
            )}

            <div>
              <label htmlFor="name" className={label}>{t.name}</label>
              <input id="name" type="text" required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="field" />
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className={label}>{t.emailField}</label>
                <input id="email" type="email" dir="ltr" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="field" />
              </div>
              <div>
                <label htmlFor="phone" className={label}>{t.phoneField}</label>
                <input id="phone" type="tel" dir="ltr" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="field" />
              </div>
            </div>
            <div>
              <label htmlFor="service" className={label}>{t.service}</label>
              <select id="service" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="field">
                <option value="">{t.selectService}</option>
                {d.services.map((s) => (
                  <option key={s.slug} value={s.title}>{s.title}</option>
                ))}
                <option value={t.other}>{t.other}</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className={label}>{t.message}</label>
              <textarea id="message" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="field resize-none" />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 disabled:opacity-60">
              {loading ? t.sending : t.send}
            </button>
            <p className="flex items-start gap-2 text-[13px] text-muted">
              <Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{t.privacyNoteStart} <a href="/privacy" className="text-accent hover:underline">{t.privacyNoteLink}</a>.</span>
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
