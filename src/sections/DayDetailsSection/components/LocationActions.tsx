import { useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import { useLanguage } from "@/i18n";

// iPhone Calendar: a real file (static/wedding.ics) that opens straight in Calendar
// with both events. Its times are UTC (Cairo is UTC+2 that day).
const icsUrl = `${import.meta.env.BASE_URL}wedding.ics`;

// Google Calendar's own link, because Android often just downloads .ics files. It takes one event only, so the reception is in the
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

export const buttonClass =
  "font-span flex w-full items-center justify-center gap-2 rounded-md border border-[#2c3e5a]/15 bg-[#ece7da] px-4 py-2.5 text-sm text-[#2c3e5a]";

const optionClass =
  "font-span flex min-h-12 items-center justify-center rounded-md bg-[#96b2d7] px-2 py-2.5 text-center text-sm font-semibold text-[#2c3e5a]";

export const LocationActions = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <div className="mx-auto mt-4 w-full max-w-md">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="calendar-options"
        className={buttonClass}
      >
        <CalendarDays size={16} />
        {t("loc.calendar")}
        <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div id="calendar-options" className="mt-3 grid grid-cols-2 gap-3">
          <a href={googleUrl} target="_blank" rel="noopener noreferrer" className={optionClass}>
            {t("loc.calendarGoogle")}
          </a>
          <a href={icsUrl} className={optionClass}>
            {t("loc.calendarApple")}
          </a>
        </div>
      )}
    </div>
  );
};
