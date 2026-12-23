export function TagList({ tags }: { tags: string[] }) {
  return (
    <ul className="mb-4 flex flex-wrap gap-1.5 font-mono text-xs">
      {tags.map((t) => (
        <li
          key={t}
          className="border-line bg-bg text-mute rounded-md border px-2 py-0.5"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
