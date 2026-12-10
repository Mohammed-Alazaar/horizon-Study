import type { Metadata } from "next";
import LegalPage from "@/components/ui/LegalPage";
import { getDict } from "@/lib/i18n/server";

export function generateMetadata(): Metadata {
  const t = getDict().legal.privacy;
  return { title: t.title, description: t.metaDesc };
}

export default function Page() {
  return <LegalPage kind="privacy" />;
}
