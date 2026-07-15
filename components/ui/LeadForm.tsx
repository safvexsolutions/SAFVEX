"use client";

import { useRef, useState, type FormEvent } from "react";
import emailjsSdk from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { emailjs, wa, waMessages } from "@/lib/site";
import { EASE_OUT } from "@/lib/animations";

const inputCls =
  "w-full rounded-2xl border border-line bg-white px-5 py-3.5 text-ink placeholder:text-ink-faint transition-[border-color,box-shadow] duration-200 focus:border-cobalt focus:shadow-[0_0_0_3px_rgba(39,66,245,0.12)] focus:outline-none";

export type LeadField = {
  name: string; // must match your EmailJS template variable
  label: string;
  placeholder: string;
  type?: "text" | "tel" | "email" | "textarea";
  required?: boolean;
  autoComplete?: string;
};

interface LeadFormProps {
  /** Sent as `form_name` so you can tell submissions apart in your inbox. */
  formName: string;
  fields: LeadField[];
  submitLabel: string;
  successTitle: string;
  successBody: string;
}

/**
 * One form component, two forms (Contact + Free Business Analysis).
 * Submits via EmailJS with loading, success, and error states; the hidden
 * `company` field is a honeypot that silently drops bot submissions.
 */
export default function LeadForm({
  formName,
  fields,
  submitLabel,
  successTitle,
  successBody,
}: LeadFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    // Honeypot: pretend success so bots move on
    const honeypot = form.elements.namedItem("company") as HTMLInputElement;
    if (honeypot?.value) {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    setError("");

    try {
      await emailjsSdk.sendForm(emailjs.serviceId, emailjs.templateId, form, {
        publicKey: emailjs.publicKey,
      });
      setStatus("sent");
      form.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
      setError(
        "Couldn't send your message right now. Please try again, or message us on WhatsApp — it's instant."
      );
    }
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } }}
            className="rounded-4xl border border-line bg-white p-10 text-center shadow-soft md:p-14"
            role="status"
          >
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-gradient-soft">
              <CheckCircle2 className="h-7 w-7 text-cobalt" aria-hidden />
            </span>
            <h3 className="mt-6 font-display text-2xl font-semibold text-ink">
              {successTitle}
            </h3>
            <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink-muted">
              {successBody}
            </p>
            <div className="mt-8">
              <Button href={wa(waMessages.contact)} external variant="whatsapp">
                Continue on WhatsApp
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={onSubmit}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="rounded-4xl border border-line bg-white p-8 shadow-soft md:p-10"
            aria-label={formName}
          >
            {/* Tells you which form the lead came from, via EmailJS template */}
            <input type="hidden" name="form_name" value={formName} />

            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((f) => {
                const isTextarea = f.type === "textarea";
                const shared = {
                  id: f.name,
                  name: f.name,
                  required: f.required !== false,
                  placeholder: f.placeholder,
                  autoComplete: f.autoComplete,
                  className: inputCls,
                };
                return (
                  <div
                    key={f.name}
                    className={isTextarea ? "sm:col-span-2" : undefined}
                  >
                    <label
                      htmlFor={f.name}
                      className="mb-2 block text-sm font-medium text-ink"
                    >
                      {f.label}
                    </label>
                    {isTextarea ? (
                      <textarea rows={4} {...shared} />
                    ) : (
                      <input type={f.type ?? "text"} {...shared} />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Honeypot — hidden from humans, catnip for bots */}
            <div className="absolute left-[-9999px] top-0" aria-hidden>
              <label htmlFor={`${formName}-company`}>Company</label>
              <input
                id={`${formName}-company`}
                name="company"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            {status === "error" && (
              <p role="alert" className="mt-4 text-sm text-signal">
                {error}
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              className="mt-7 w-full"
              disabled={status === "sending"}
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  Sending…
                </>
              ) : (
                submitLabel
              )}
            </Button>
            <p className="mt-4 text-center text-xs text-ink-faint">
              We reply within one business day. No spam, ever.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
