import React from "react";
import Image from "next/image";
import ContactIcons from "@/app/components/ContactIcons";

interface Props {
  data: HeroSection;
}

type SocialMedia = {
  [key: string]: string;
};

const heroBlue = "text-primary/80 dark:text-primary/80 sm:dark:text-primary/60";

const HeroSection = ({ data }: Props) => {
  const { my_name, job_title, title_description, social_media } = data;

  return (
    <div className="relative flex flex-col-reverse">
      <div className="mt-72 flex flex-col gap-3 rounded-md bg-background p-5 pt-3 sm:mb-0 sm:mt-40 sm:bg-transparent sm:p-0">
        <div className="relative space-y-10 max-sm:space-y-4 sm:-top-24">
          <p className="mt-2 animate-fade-left text-lg font-semibold leading-snug sm:mt-0 sm:text-2xl">
            Hello 👋, I&apos;m{" "}
            <span
              className="inline-block text-[clamp(1.45rem,2.8vw,2.25rem)] font-bold tracking-tight text-[#60A5FA]"
              style={{ fontFamily: '"Trebuchet MS", Verdana, sans-serif' }}
            >
              {my_name}
            </span>
          </p>

          <div className="w-fit max-w-full space-y-4 text-center sm:space-y-10">
            <h1
              className="animate-fade-left text-[clamp(2rem,5vw,4rem)] font-black leading-[1.05] tracking-[-0.045em] text-white"
              style={{ fontFamily: '"Arial Black", Arial, sans-serif' }}
            >
              {job_title.startsWith("EEA ") ? (
                <>
                  <span className="text-[#F28C45]">EEA</span>
                  {job_title.slice(3)}
                </>
              ) : (
                job_title
              )}
            </h1>

            <p className="animate-fade-left text-medium tracking-tight sm:text-3xl">
              {title_description.split(" • ").map((term, index) => (
                <React.Fragment key={`${term}-${index}`}>
                  {index > 0 && " • "}
                  <span className="text-[#F28C45]">{term.charAt(0)}</span>
                  {term.slice(1)}
                </React.Fragment>
              ))}
            </p>
          </div>
        </div>

        <div className="flex animate-fade-up gap-2 capitalize sm:gap-3">
          <ContactIcons socialMedia={social_media as SocialMedia} />
        </div>
      </div>

      <div>
        <svg
          aria-hidden="true"
          width="0"
          height="0"
          className={`pointer-events-none absolute ${heroBlue}`}
        >
          <defs>
            <filter
              id="hero-portrait-outline"
              x="-15%"
              y="-15%"
              width="130%"
              height="130%"
              primitiveUnits="userSpaceOnUse"
            >
              <feMorphology
                in="SourceAlpha"
                operator="dilate"
                radius="10"
                result="expanded"
              />
              <feFlood floodColor="currentColor" result="blue" />
              <feComposite
                in="blue"
                in2="expanded"
                operator="in"
                result="outline"
              />
              <feMerge>
                <feMergeNode in="outline" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        </svg>

        <Image
          priority
          alt={`Portrait de ${my_name}`}
          width={900}
          height={1200}
          className="absolute -top-4 right-0 -z-10 h-auto w-[20rem] animate-fade-right object-contain max-sm:left-1/2 max-sm:right-auto max-sm:-translate-x-[45%] sm:-top-10 sm:right-0 sm:w-[28rem]"
          src="/portfolio_hero.png"
          style={{ filter: "url(#hero-portrait-outline)" }}
        />
      </div>
    </div>
  );
};

export default HeroSection;