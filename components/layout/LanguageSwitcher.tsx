"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n/client";
import { LOCALE_COOKIE } from "@/lib/i18n/config";
import Icon from "@/components/ui/Icon";

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, t } = useI18n();
  const [pending, setPending] = useState(false);

  function toggle() {
    const next = locale === "ar" ? "en" : "ar";
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    setPending(true);
    // Full reload so <html lang/dir>, fonts and metadata all switch together.
    window.location.reload();
  }

  return (
    <button
      onClick={toggle}
      disabled={pending}
      aria-label={t.common.switchLanguageAria}
      lang={locale === "ar" ? "en" : "ar"}
      className={`flex h-9 items-center gap-1.5 rounded-md px-2.5 text-[14px] font-semibold text-muted transition-colors hover:bg-subtle hover:text-ink disabled:opacity-60 ${className}`}
    >
      <Icon name="globe" className="h-[18px] w-[18px]" />
      {t.common.switchLanguage}
    </button>
  );
}
