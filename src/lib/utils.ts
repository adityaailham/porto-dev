// Minimal class-names helper (no clsx / tailwind-merge installed).
// Joins truthy class strings; it does not de-duplicate conflicting
// Tailwind classes the way tailwind-merge would.
export function cn(
  ...inputs: Array<string | undefined | null | false>
): string {
  return inputs.filter(Boolean).join(" ");
}
