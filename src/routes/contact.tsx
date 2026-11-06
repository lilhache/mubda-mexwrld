import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useLang } from "@/lib/i18n";
import { sendRequest } from "@/lib/forms.functions";
import { Layout } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — MEXWRLD" },
      { name: "description", content: "Neem contact op met MEXWRLD over bestellingen, maten of samenwerkingen." },
      { property: "og:title", content: "Contact — MEXWRLD" },
      { property: "og:description", content: "Neem contact op met MEXWRLD." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});

const field = "h-11 w-full border border-border bg-surface px-3";

function Contact() {
  const { t, lang } = useLang();
  const send = useServerFn(sendRequest);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  return (
    <Layout index="04" title={t("contact.title")} intro={t("contact.intro")}>
      <div className="pro grid gap-12 md:grid-cols-2">
        <Reveal>
          <dl className="space-y-6">
            <div>
              <dt className="label-tech mb-1">E-mail</dt>
              <dd>studio@mexwrld.nl</dd>
            </div>
            <div>
              <dt className="label-tech mb-1">Studio</dt>
              <dd>Keileweg 18, 3029 BS Rotterdam</dd>
            </div>
            <div>
              <dt className="label-tech mb-1">Instagram</dt>
              <dd>@mexwrld</dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={100}>
          {state === "sent" ? (
            <p role="status" className="enamel border border-ring/30 p-4">
              {t("contact.sent")}
            </p>
          ) : (
            <form
              className="space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                setState("sending");
                try {
                  await send({
                    data: {
                      kind: "contact",
                      name: String(fd.get("name")),
                      email: String(fd.get("email")),
                      message: String(fd.get("message")),
                    },
                  });
                  setState("sent");
                } catch {
                  setState("error");
                }
              }}
            >
              <div>
                <label className="mb-2 block" htmlFor="n">
                  {t("custom.name")}
                </label>
                <input id="n" name="name" required maxLength={100} className={field} />
              </div>
              <div>
                <label className="mb-2 block" htmlFor="e">
                  {t("custom.email")}
                </label>
                <input id="e" name="email" type="email" required maxLength={255} className={field} />
              </div>
              <div>
                <label className="mb-2 block" htmlFor="m">
                  {t("contact.message")}
                </label>
                <textarea
                  id="m"
                  name="message"
                  rows={5}
                  required
                  maxLength={2000}
                  className="w-full border border-border bg-surface p-3"
                />
              </div>
              {state === "error" && (
                <p role="alert" className="text-sm text-destructive">
                  {lang === "nl"
                    ? "Verzenden mislukt. Probeer het opnieuw of mail ons direct."
                    : "Sending failed. Please try again or email us directly."}
                </p>
              )}
              <button
                disabled={state === "sending"}
                className="enamel h-12 w-full border border-ring/30 font-medium transition-all hover:-translate-y-0.5 disabled:opacity-60"
              >
                {state === "sending" ? "…" : t("contact.send")}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </Layout>
  );
}
