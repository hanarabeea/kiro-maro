import { HeroVideo } from "@/sections/HeroSection/components/HeroVideo";
import { HeroTitle } from "@/sections/HeroSection/components/HeroTitle";
import { HeroExploreButton } from "@/sections/HeroSection/components/HeroExploreButton";

export const HeroSection = () => {
  return (
    <section className="relative items-center bg-stone-200 box-border caret-transparent flex justify-center h-screen h-[100svh] outline-[3px] overflow-hidden">
      <div className="absolute box-border caret-transparent outline-[3px] inset-0">
        <HeroVideo />
      </div>
      <div className="absolute bg-black/60 box-border caret-transparent outline-[3px] z-[1] inset-0"></div>
      {/* Melts only the picture's very bottom, below the explore button, into the
          countdown's blue so the birds stay clear. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[clamp(2.25rem,calc(24svh-90px),7rem)]"
        style={{
          background:
            "linear-gradient(to top, #96b2d7 0%, #96b2d7 8%, rgb(150 178 215 / 0.86) 24%, rgb(150 178 215 / 0.6) 44%, rgb(150 178 215 / 0.28) 66%, rgb(150 178 215 / 0.08) 85%, rgb(150 178 215 / 0) 100%)",
        }}
      ></div>
      <HeroTitle />
      <HeroExploreButton />
    </section>
  );
};
