import ResourceCard from "./resource-card";
import { ReactNode } from "react";

type Item = {
  title: string;
  description?: string;
  href?: string;
  icon?: ReactNode;
  ctaLabel?: string;
  disabled?: boolean;
};

export default function ResourceGrid({ items }: { items: Item[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((it) => (
        <ResourceCard key={it.title} {...it} />
      ))}
    </div>
  );
}
