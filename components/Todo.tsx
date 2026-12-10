/**
 * Marks copy the owner must confirm before launch. Shows a visible dashed "TODO" tag on previews and local builds
 * so it cannot be missed, and is never shown on the live production site (VERCEL_ENV=production).
 * Set NEXT_PUBLIC_HIDE_TODO=1 to hide it everywhere. Every use is listed in CLIENT-TO-CONFIRM.md.
 */
export default function Todo({ children }: { children?: React.ReactNode }) {
  if (process.env.VERCEL_ENV === "production" || process.env.NEXT_PUBLIC_HIDE_TODO === "1") return null;
  return (
    <span className="inline-block align-baseline border border-dashed border-straw text-straw px-2 py-0.5 text-sm font-semibold">
      TODO{children ? <>: {children}</> : null}
    </span>
  );
}
