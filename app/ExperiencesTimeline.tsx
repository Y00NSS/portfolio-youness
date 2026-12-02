import Image from "next/image";
import experience from "../change_data/experience.json";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type ExperiencePhoto = {
  src: string;
  alt: string;
  href?: string;
};

type Experience = {
  from: string;
  title: string;
  company: string;
  description: string;
  logo?: string;
  media?: ExperiencePhoto[];
};

const experiences: Experience[] = experience;

const transformerPhoto: ExperiencePhoto = {
  src: "/experience/ocp-transformer.jpeg",
  alt: "Industrial power transformer at OCP",
};

const thumbnailClassName =
  "block h-16 w-28 overflow-hidden rounded-lg border border-border hover:border-[#F28C45] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28C45]";

export default function ExperiencesTimeline() {
  return (
    <div className="flex flex-col animate-fade-right py-5 sm:py-10">
      <h2 className="section-heading-accent mb-5 text-2xl font-semibold tracking-tighter sm:mb-10 sm:justify-center sm:text-3xl">
        Experience
      </h2>

      {experiences.map((item) => {
        const photos = item.media ?? [];
        const isOcpInternship =
          item.title === "Industrial Control Systems Intern" &&
          item.company === "OCP SA, Morocco";

        const media =
          isOcpInternship &&
          !photos.some((photo) => photo.src === transformerPhoto.src)
            ? [...photos, transformerPhoto]
            : photos;

        return (
          <div
            key={item.title}
            className="relative flex grid-cols-3 px-3 sm:grid lg:grid-cols-[1fr_minmax(0,6fr)_7.5rem]"
          >
            <p className="absolute bottom-2 right-0 mt-3 self-start justify-self-end sm:relative sm:mr-6">
  <span className="inline-block rounded-sm bg-[#B54708] px-2.5 py-1 text-center text-sm font-semibold leading-tight text-white">
    {item.from}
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

                <p className="text-sm font-normal text-muted-foreground sm:text-base">
                  {item.description}
                </p>

                {media.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {media.map((photo) => {
                      const thumbnail = (
                        <Image
                          src={photo.src}
                          alt=""
                          width={112}
                          height={64}
                          className="block h-full w-full object-cover"
                          style={{ clipPath: "inset(0 round 7px)" }}
                        />
                      );

                      if (photo.href) {
                        return (
                          <a
                            key={photo.src}
                            href={photo.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${photo.alt} website (opens in a new tab)`}
                            className={`relative ${thumbnailClassName}`}
                          >
                            {thumbnail}
                            <span
                              aria-hidden="true"
                              className="absolute right-1 top-1 rounded bg-black/75 px-1.5 text-sm text-white"
                            >
                              ↗
                            </span>
                          </a>
                        );
                      }

                      return (
                        <Dialog key={photo.src}>
                          <DialogTrigger asChild>
                            <button
                              type="button"
                              aria-label={`Enlarge: ${photo.alt}`}
                              className={`cursor-zoom-in ${thumbnailClassName}`}
                            >
                              {thumbnail}
                            </button>
                          </DialogTrigger>

                          <DialogContent
                            aria-describedby={undefined}
                            className="w-11/12 max-w-4xl"
                          >
                            <DialogTitle className="pr-6">
                              {photo.alt}
                            </DialogTitle>
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              width={1200}
                              height={photo.src === transformerPhoto.src ? 900 : 800}
                              className="h-auto max-h-[72vh] w-full object-contain"
                            />
                          </DialogContent>
                        </Dialog>
                      );
                    })}
                  </div>
                )}
              </li>
            </ol>

            <div className="hidden items-start justify-center pt-1 lg:flex">
              {item.logo && (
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
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}