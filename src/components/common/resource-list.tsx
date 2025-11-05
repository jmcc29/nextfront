import Link from "next/link";

type Item = {
  id: string;
  label: string;
  href: string;
  sublabel?: string;
};

export default function ResourceList({ items, emptyText = "Sin datos" }: {
  items: Item[];
  emptyText?: string;
}) {
  if (!items.length) {
    return <div className="text-sm text-neutral-500">{emptyText}</div>;
  }

  return (
    <ul className="space-y-2">
      {items.map((it) => (
        <li
          key={it.id}
          className="p-3 rounded-md border bg-white hover:bg-default-50 transition-colors"
        >
          <Link href={it.href} className="block">
            <div className="font-medium text-base">{it.label}</div>
            {it.sublabel && (
              <div className="text-sm text-neutral-500">{it.sublabel}</div>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
