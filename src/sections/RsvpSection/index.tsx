import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import couplePhoto from "@/assets/couple-rings.jpg";
import { RsvpForm } from "@/sections/RsvpSection/components/RsvpForm";

export const RsvpSection = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-[#f1ebdf] py-16 md:py-24">
      <div className="mx-auto max-w-md px-4">
        <Reveal>
          <p className="mb-6 text-center font-classic_script_mn text-4xl leading-[48px] text-[#2c3e5a] md:text-5xl md:leading-[60px]">
            {t("photo.caption")}
          </p>
          <img
            src={couplePhoto}
            alt=""
            className="mx-auto mb-10 aspect-[2/3] w-56 rounded-[50%] border-4 border-[#faf8f4] object-cover shadow-md md:w-64"
          />
        </Reveal>
        <Reveal>
          <div className="mb-8 text-center">
            <h2 className="mb-3 font-classic_script_mn text-4xl leading-10 text-[#2c3e5a] md:text-6xl md:leading-[60px]">
              {t("hero.rsvp")}
            </h2>
            <p className="font-span text-sm uppercase leading-5 tracking-[1.4px] text-[#2c3e5a]/80">
              {t("rsvp.subtitle")}
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <RsvpForm />
        </Reveal>
      </div>
    </section>
  );
};
