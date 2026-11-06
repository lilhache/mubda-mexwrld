import { useLang, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="nav-link flex items-center gap-1 text-xs" role="group" aria-label="Language">
      {(["nl", "en"] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            "px-2 py-1 uppercase transition-colors",
            lang === l ? "text-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
