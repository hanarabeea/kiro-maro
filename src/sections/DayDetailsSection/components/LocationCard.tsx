import { Church, Clock, MapPin, PartyPopper } from "lucide-react";
import { useLanguage } from "@/i18n";
import { buttonClass } from "@/sections/DayDetailsSection/components/LocationActions";

const events = {
  church: {
    icon: Church,
    mapsUrl: "https://maps.app.goo.gl/W3g1iZ6yanYmtN1P8",
    coords: "30.0825805,31.3332824",
  },
  reception: {
    icon: PartyPopper,
    mapsUrl: "https://maps.app.goo.gl/pYDKqCt9PfGDSxH78",
    coords: "30.0862166,31.3058207",
  },
} as const;

export const LocationCard = ({ event }: { event: keyof typeof events }) => {
  const { t } = useLanguage();
  const { icon: Icon, mapsUrl, coords } = events[event];

  return (
    <div className="mx-auto w-full max-w-md rounded-xl bg-[#faf8f4] font-span px-5 pb-6 pt-8 text-center shadow-sm">
      <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#e6e2d6] text-[#2c3e5a]">
        <Icon size={24} strokeWidth={1.75} />
      </span>
      <h3 className="mb-2 text-2xl leading-8 text-[#2c3e5a]">{t(`${event}.title`)}</h3>
      <p className="mb-1 text-lg leading-7 text-[#2c3e5a]">{t(`${event}.name`)}</p>
      {event === "reception" && (
        <p className="mb-1 text-base font-semibold leading-6 text-[#2c3e5a]">{t("reception.hall")}</p>
      )}
      <p className="mb-2 text-sm leading-6 text-[#2c3e5a]/80">{t(`${event}.address`)}</p>
      <p className="mb-5 flex items-center justify-center gap-2 text-sm text-[#2c3e5a]/80">
        <Clock size={14} />
        <span>{t(`${event}.time`)}</span>
      </p>
      <iframe
        title={t(`${event}.name`)}
        src={`https://www.google.com/maps?q=${coords}&z=17&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-44 w-full rounded-lg border-0"
      ></iframe>
      <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={`${buttonClass} mt-4`}>
        <MapPin size={16} />
        {t("loc.maps")}
      </a>
    </div>
  );
};
