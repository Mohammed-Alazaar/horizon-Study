import type { Metadata } from "next";
import { getDict } from "@/lib/i18n/server";

export function generateMetadata(): Metadata {
  const t = getDict().contact;
  return { title: t.metaTitle, description: t.metaDesc };
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
