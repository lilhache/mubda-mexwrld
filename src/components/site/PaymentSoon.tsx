import { CreditCard, Lock } from "lucide-react";
import { useLang } from "@/lib/i18n";

export function PaymentSoon() {
  const { lang } = useLang();
  const methods = ["Apple Pay", lang === "nl" ? "Creditcard" : "Card", "iDEAL"];
  return (
    <div className="pro space-y-3">
      <p className="text-sm font-medium">{lang === "nl" ? "Betaalmethoden" : "Payment methods"}</p>
      <ul className="grid grid-cols-3 gap-2">
        {methods.map((m) => (
          <li
            key={m}
            aria-disabled="true"
            className="flex flex-col items-center gap-1 border border-border bg-background/40 px-2 py-3 text-center opacity-70"
          >
            {m === "Apple Pay" ? (
              <span className="text-sm font-semibold"> Pay</span>
            ) : m === "iDEAL" ? (
              <span className="text-sm font-semibold">iDEAL</span>
            ) : (
              <CreditCard className="h-4 w-4" />
            )}
            <span className="text-[11px] text-muted-foreground">{m === "Apple Pay" || m === "iDEAL" ? "" : m}</span>
            <span className="text-[11px] uppercase tracking-wide text-muted-foreground">Available soon</span>
          </li>
        ))}
      </ul>
      <p className="flex items-center gap-2 text-xs text-muted-foreground">
        <Lock className="h-3.5 w-3.5" />
        {lang === "nl"
          ? "Veilig betalen wordt binnenkort geactiveerd. Er wordt nu niets afgeschreven."
          : "Secure payment will be activated soon. Nothing is charged now."}
      </p>
    </div>
  );
}
