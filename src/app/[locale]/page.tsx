import { getContent } from "@/content";
import { resolveLocale } from "@/i18n/resolve-locale";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const content = getContent(await resolveLocale(params));

  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-4xl font-bold">{content.name}</h1>
      <p className="mt-2 text-lg text-neutral-700">{content.role}</p>
    </main>
  );
}
