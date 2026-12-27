import { CalendarDays } from "lucide-react";
import { useLanguage } from "@/i18n";

// Apple devices: a real file (static/wedding.ics) that opens straight in Calendar
// with both events. Its times are UTC (Cairo is UTC+2 that day).
const icsUrl = `${import.meta.env.BASE_URL}wedding.ics`;

// Android and everything else: Google Calendar's own link, because Android often
// just downloads .ics files. It takes one event only, so the reception is in the
// details. The end time isn't announced: 11 PM only blocks out the evening.
const googleUrl = `https://calendar.google.com/calendar/render?${new URLSearchParams({
  action: "TEMPLATE",
  text: "Kiro & Maro's Wedding",
  dates: "20270206T163000/20270206T230000",
  ctz: "Africa/Cairo",
  location: "Saint Mary Church, Ard El-Golf, Heliopolis, Cairo",
  details: [
    "4:30 PM - Wedding ceremony, Saint Mary Church, Ard El-Golf",
    "https://maps.app.goo.gl/W3g1iZ6yanYmtN1P8",
    "",
    "6:30 PM - Reception, Ramses Hall, Triumph Plaza Hotel",
    "https://maps.app.goo.gl/pYDKqCt9PfGDSxH78",
  ].join("\n"),
})}`;

// iPads report themselves as "Macintosh"; Macs open .ics files in Calendar too.
const isApple = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);

export const buttonClass =
  "font-span flex w-full items-center justify-center gap-2 rounded-md border border-[#2c3e5a]/15 bg-[#ece7da] px-4 py-2.5 text-sm text-[#2c3e5a]";

export const LocationActions = () => {
  const { t } = useLanguage();
  const apple = { href: icsUrl };
  const google = { href: googleUrl, target: "_blank", rel: "noopener noreferrer" };

  return (
    <div className="mx-auto mt-4 flex w-full max-w-md flex-col gap-1">
      <a {...(isApple ? apple : google)} className={buttonClass}>
        <CalendarDays size={16} />
        {t("loc.calendar")}
      </a>
      <a
        {...(isApple ? google : apple)}
        className="font-span mx-auto px-3 py-2 text-xs text-[#2c3e5a]/80 underline underline-offset-4"
      >
        {t(isApple ? "loc.calendarGoogle" : "loc.calendarApple")}
      </a>
    </div>
  );
};
