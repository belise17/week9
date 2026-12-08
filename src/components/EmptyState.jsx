import { Search, ShoppingBag, CheckCircle2 } from "lucide-react";

const icons = {
  search: Search,
  bag: ShoppingBag,
  done: CheckCircle2,
};

export default function EmptyState({
  icon = "bag",
  title,
  description,
  action,
}) {
  const Icon = icons[icon] || ShoppingBag;

  return (
    <section className="state-panel empty-panel">
      <span className="empty-icon"><Icon size={34} aria-hidden="true" /></span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {action && <div className="state-action">{action}</div>}
    </section>
  );
}
