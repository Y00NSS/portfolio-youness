import Image from "next/image";
import education from "../change_data/education.json";
import { Badge } from "@/components/ui/badge";

type EducationEntry = {
  from: string;
  to: string;
  title: string;
  company: string;
  logo: string;
  description?: string;
  programs?: {
    period: string;
    name: string;
    description: string;
  }[];
  media?: {
    src: string;
    alt: string;
    href: string;
  }[];
};

const entries: EducationEntry[] = education;

export default function EducationTimeline() {
  return (
    <div className="flex flex-col animate-fade-right py-5 sm:py-10">
      <h2 className="section-heading-accent mb-5 text-2xl font-semibold tracking-tighter sm:mb-10 sm:justify-center sm:text-3xl">
        Education
      </h2>

      {entries.map((item) => (
        <div
          key={item.title}
          className="relative flex grid-cols-3 px-3 sm:grid lg:grid-cols-[1fr_minmax(0,6fr)_7.5rem]"
        >
          <p className="absolute bottom-2 right-0 mt-3 self-start justify-self-end sm:relative sm:mr-6">
            <span className="inline-block rounded-sm bg-[#B54708] px-2.5 py-1 text-sm font-semibold leading-tight text-white">
              {item.from} – {item.to}
            </span>
          </p>

          <ol className="relative col-span-2 min-w-0 border-s-2 border-primary dark:border-primary lg:col-span-1 lg:pr-6">
            <li className="mb-10 ms-6">
              <span className="absolute -start-[15px] flex h-7 w-7 items-center justify-center rounded-full border-2 border-primary bg-primary-foreground shadow-xl shadow-primary transition-all dark:bg-background">
                <svg
                  className="h-2.5 w-2.5 text-primary dark:text-primary"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M20 4a2 2 0 0 0-2-2h-2V1a1 1 0 0 0-2 0v1h-3V1a1 1 0 0 0-2 0v1H6V1a1 1 0 0 0-2 0v1H2a2 2 0 0 0-2 2v2h20V4ZM0 18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8H0v10Zm5-8h10a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2Z" />
                </svg>
              </span>

              <div className="mb-1 flex items-center text-sm font-semibold capitalize text-gray-900 dark:text-white sm:text-lg">
                {item.title}
                <Badge className="ms-3 bg-primary uppercase text-white dark:bg-primary/50">
                  {item.company}
                </Badge>
              </div>

              {item.description && (
                <p className="text-sm font-normal text-muted-foreground sm:text-base">
                  {item.description}
                </p>
              )}

              {item.media?.map((photo) => (
                <a
                  key={photo.src}
                  href={photo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View the EEA program (opens in a new tab)"
                  className="relative mt-3 block h-16 w-28 overflow-hidden rounded-lg border border-border hover:border-[#F28C45] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28C45]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={112}
                    height={64}
                    className="block h-full w-full object-cover"
                    style={{ clipPath: "inset(0 round 7px)" }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-1 top-1 rounded bg-black/75 px-1.5 text-sm text-white"
                  >
                    ↗
                  </span>
                </a>
              ))}

              {item.programs && (
                <ul className="mt-2 space-y-3 text-sm sm:text-base">
                  {item.programs.map((program) => (
                    <li key={program.period}>
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <span className="font-semibold text-[#F28C45]">
                          {program.period}
                        </span>
                        <span className="font-medium text-foreground">
                          {program.name}
                        </span>
                      </div>
                      <p className="mt-0.5 text-muted-foreground">
                        {program.description}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ol>

          <div className="hidden items-start justify-center pt-1 lg:flex">
            <div
              style={{
                filter: "drop-shadow(0 3px 7px rgb(242 140 69 / 40%))",
              }}
            >
              <Image
                src={item.logo}
                alt=""
                width={96}
                height={56}
                className="block h-auto w-auto max-h-14 max-w-24"
                style={{ clipPath: "inset(0 round 12px)" }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}