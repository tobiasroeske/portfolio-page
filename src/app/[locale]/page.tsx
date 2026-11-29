import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getContent } from "@/content";
import { isLocale } from "@/i18n/routing";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const content = getContent(locale);

  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-4xl font-bold">{content.name}</h1>
      <p className="mt-2 text-lg text-neutral-700">{content.role}</p>
    </main>
  );
}
