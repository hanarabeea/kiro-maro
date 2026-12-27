import { useEffect, useRef, useState, type FormEvent } from "react";
import { CircleCheck, Send } from "lucide-react";
import { useLanguage } from "@/i18n";
import { DrawingPad } from "@/sections/RsvpSection/components/DrawingPad";
import { AttendanceOptions } from "@/sections/RsvpSection/components/AttendanceOptions";

const fieldClass =
  "w-full rounded-md border border-[#2c3e5a]/10 bg-[#ebe6d9] px-4 py-3 text-sm text-[#2c3e5a] placeholder:text-[#2c3e5a]/40 outline-none focus:border-[#2c3e5a]/40";
const labelClass = "mb-2 block text-sm text-[#2c3e5a]";

export const RsvpForm = () => {
  const { t } = useLanguage();
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  // What was sent, once the server confirms the email really went out.
  const [sent, setSent] = useState<{ name: string; attending: "yes" | "no"; message: boolean } | null>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);

  // The form is much taller than the confirmation: bring it into view.
  useEffect(() => {
    if (!sent) return;
    confirmationRef.current?.focus({ preventScroll: true });
    confirmationRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [sent]);

  const [messageType, setMessageType] = useState<"written" | "drawn">("written");
  const [drawing, setDrawing] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data: Record<string, string> = Object.fromEntries(
      Array.from(new FormData(event.currentTarget).entries()).map(([k, v]) => [k, String(v)]),
    );
    if (messageType === "drawn" && drawing) data.drawing = drawing;
    setSending(true);
    setError(false);
    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      // Only the RSVP server answers { ok: true }, so guests never see a false "sent".
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error("Request failed");
      setSent({ name: data.name.trim(), attending, message: Boolean(data.message?.trim() || data.drawing) });
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div
        ref={confirmationRef}
        role="status"
        tabIndex={-1}
        className="font-span rounded-xl bg-[#faf8f4] px-6 py-10 text-center text-[#2c3e5a] shadow-sm outline-none"
      >
        <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#96b2d7]">
          <CircleCheck size={32} strokeWidth={1.5} />
        </span>
        <p className="mb-3 break-words text-2xl font-semibold leading-8">
          {t("rsvp.thanks")} <bdi>{sent.name}</bdi>
        </p>
        <p className="text-lg leading-7">{t(sent.attending === "yes" ? "rsvp.sentYes" : "rsvp.sentNo")}</p>
        {sent.message && <p className="mt-2 text-lg leading-7">{t("rsvp.sentMessage")}</p>}
        <button
          type="button"
          onClick={() => {
            setSent(null);
            setAttending("yes");
            setMessageType("written");
            setDrawing(null);
          }}
          className="mt-6 px-3 py-2 text-sm underline underline-offset-4"
        >
          {t("rsvp.another")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="font-span rounded-xl bg-[#faf8f4] px-6 py-8 shadow-sm">
      <div className="mb-5">
        <label htmlFor="rsvp-name" className={labelClass}>
          {t("rsvp.name")}
        </label>
        <input
          id="rsvp-name"
          name="name"
          type="text"
          required
          maxLength={100}
          placeholder={t("rsvp.namePh")}
          className={fieldClass}
        />
      </div>

      <AttendanceOptions value={attending} onChange={setAttending} />

      {attending === "yes" && (
        <div className="mb-5">
          <label htmlFor="rsvp-guests" className={labelClass}>
            {t("rsvp.guests")}
          </label>
          <input
            id="rsvp-guests"
            name="guests"
            type="number"
            min={1}
            max={10}
            defaultValue={1}
            className={`${fieldClass} w-24`}
          />
        </div>
      )}

      <div className="mb-6">
        <span className={labelClass}>{t("rsvp.message")}</span>
        <div className="mb-3 flex gap-3">
          {(["written", "drawn"] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setMessageType(type)}
              aria-pressed={messageType === type}
              className={`flex-1 rounded-md border py-2 text-xs ${
                messageType === type
                  ? "border-[#96b2d7] bg-[#96b2d7] text-[#2c3e5a]"
                  : "border-[#2c3e5a]/20 bg-transparent text-[#2c3e5a]"
              }`}
            >
              {t(type === "written" ? "rsvp.written" : "rsvp.drawn")}
            </button>
          ))}
        </div>
        {messageType === "written" ? (
          <textarea
            id="rsvp-message"
            name="message"
            rows={4}
            maxLength={500}
            placeholder={t("rsvp.messagePh")}
            className={fieldClass}
          ></textarea>
        ) : (
          <DrawingPad onChange={setDrawing} />
        )}
      </div>

      {error && <p role="alert" className="mb-4 text-center text-sm text-red-700">{t("rsvp.error")}</p>}

      <button
        type="submit"
        disabled={sending}
        className="flex w-full items-center justify-center gap-2 rounded-md bg-[#96b2d7] px-4 py-3 text-sm font-semibold text-[#2c3e5a] disabled:opacity-60"
      >
        <Send size={16} />
        {sending ? t("rsvp.sending") : t("rsvp.send")}
      </button>
    </form>
  );
};
