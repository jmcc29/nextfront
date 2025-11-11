import ResourceCard from "./resource-card";
import { ReactNode } from "react";
import { Can } from "./can";

type Item = {
  title: string;
  description?: string;
  href?: string;
  icon?: ReactNode;
  ctaLabel?: string;
  rsname: string;
  scope: string;
  disabled?: boolean;
};

export default function ResourceGrid({ items }: { items: Item[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((it) => (
        <Can key={it.rsname} rsname={it.rsname} scope={it.scope}>
          <ResourceCard key={it.title} {...it} />
        </Can>
      ))}
    </div>
  );
}
