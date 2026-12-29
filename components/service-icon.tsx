import type { ServiceIcon as Name } from "@/content/site";

const PATHS: Record<Name, string> = {
  design: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z",
  hardware:
    "M6 6h12v12H6zM10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4",
  coding: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  web: "M3 4h18v16H3zM3 9h18M6.5 6.5h.01M9.5 6.5h.01",
  mobile: "M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18.5h2",
  support:
    "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1zM20 14h-3v5h2a1 1 0 0 0 1-1zM19 19c0 2-2 3-5 3",
};

export function ServiceIcon({ name }: { name: Name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-10 text-brand"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
