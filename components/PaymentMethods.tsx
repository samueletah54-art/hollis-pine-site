// The ways customers can pay. Edit this list to add or remove a method everywhere on the site.
export const PAYMENT_METHODS = ["Apple Pay", "Bank of America", "Cash App"] as const;

export default function PaymentMethods({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <div className={className}>
      <p className={`label mb-2 ${dark ? "text-paper/60" : "text-muted"}`}>We accept</p>
      <ul className="flex flex-wrap gap-2" aria-label="Accepted payment methods">
        {PAYMENT_METHODS.map((m) => (
          <li
            key={m}
            className={`px-3 py-1.5 text-sm border rounded-full ${dark ? "border-paper/40 text-paper" : "border-ink/30 text-ink"}`}
          >
            {m}
          </li>
        ))}
      </ul>
    </div>
  );
}
