export function CafeStatusBadge({
  isOpen,
  label,
}: {
  isOpen: boolean;
  label: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${
        isOpen
          ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-300"
          : "border-zinc-500/30 bg-zinc-500/10 text-zinc-300"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isOpen ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" : "bg-zinc-400"
        }`}
      />
      {label}
    </span>
  );
}
