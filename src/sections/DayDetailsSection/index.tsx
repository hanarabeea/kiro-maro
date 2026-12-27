import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import champagne from "@/assets/champagne.png";
import couplePhoto from "@/assets/couple-photo.jpg";
import { LocationCard } from "@/sections/DayDetailsSection/components/LocationCard";
import { LocationActions } from "@/sections/DayDetailsSection/components/LocationActions";

// The section's background is the couple photo's own cream paper color, so the
// photo and everything under it read as one continuous surface.
export const DayDetailsSection = () => {
  const { t } = useLanguage();
  return (
    <section className="bg-[linear-gradient(#96b2d7_20px,#ece2d0_20px)]">
      {/* Blend in: eases the countdown's blue into the photo's cream. It sits above
          the photo (never on it) and overlaps the section above by 1px so no
          hairline shows. */}
      <div
        aria-hidden="true"
        className="-mt-px h-20 md:h-36"
        style={{
          background:
            "linear-gradient(to bottom, #96b2d7 0%, #acbed5 25%, #c1cad4 50%, #d6d6d2 75%, #ece2d0 100%)",
        }}
      ></div>

      <Reveal>
        <img src={couplePhoto} alt="" className="block w-full" />
      </Reveal>

      <div className="px-4 pb-12 md:pb-20">
        <Reveal>
          <div id="details" className="mx-auto mb-10 max-w-md scroll-mt-6 text-center">
            <img src={champagne} alt="" className="mx-auto mb-10 mt-2 w-14 max-w-full md:w-16" />
            <h2 className="mb-3 font-classic_script_mn text-4xl leading-10 text-[#2c3e5a] md:text-6xl md:leading-[60px]">
              {t("day.title")}
            </h2>
            <p className="font-span text-sm uppercase leading-5 tracking-[1.4px] text-[#2c3e5a]/80">
              {t("day.subtitle")}
            </p>
          </div>
        </Reveal>
        <div className="mx-auto flex w-full max-w-md flex-col">
          <Reveal>
            <LocationCard event="church" />
          </Reveal>
          <Reveal className="mt-8">
            <LocationCard event="reception" />
          </Reveal>
          <Reveal delay={0.15}>
            <LocationActions />
          </Reveal>
        </div>
      </div>

      {/* Blend out: eases it back into the lighter cream of the sections below. */}
      <div
        aria-hidden="true"
        className="-mb-px h-20 md:h-36"
        style={{
          background:
            "linear-gradient(to bottom, #ece2d0 0%, #ede4d4 25%, #eee6d8 50%, #f0e9db 75%, #f1ebdf 100%)",
        }}
      ></div>
    </section>
  );
};
