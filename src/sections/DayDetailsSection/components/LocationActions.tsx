import { CalendarDays } from "lucide-react";
import { useLanguage } from "@/i18n";

// A real file (static/wedding.ics), not a data: link: phones open it in their own
// calendar app, while data: links are often blocked, e.g. in in-app browsers.
// Times in it are UTC (Cairo is UTC+2 that day). The reception's end time isn't
// announced: 11 PM only blocks out the evening.
const calendarUrl = `${import.meta.env.BASE_URL}wedding.ics`;

export const buttonClass =
  "font-span flex w-full items-center justify-center gap-2 rounded-md border border-[#2c3e5a]/15 bg-[#ece7da] px-4 py-2.5 text-sm text-[#2c3e5a]";

export const LocationActions = () => {
  const { t } = useLanguage();

  return (
    <div className="mx-auto mt-4 flex w-full max-w-md flex-col gap-3">
      <a href={calendarUrl} className={buttonClass}>
        <CalendarDays size={16} />
        {t("loc.calendar")}
      </a>
    </div>
  );
};
