export default function EmptyState({ text = "Aún no hay datos." }: { text?: string }) {
  return <div className="text-sm text-neutral-500">{text}</div>;
}
