"use client";

import { useRef, useState } from "react";
import Image from "next/image";

const sports = [
  "Kickboxing",
  "Swimming",
  "Tennis",
  "Kayaking",
  "Surfing",
  "Taekwondo",
];

type Photo = {
  src: string;
  alt: string;
  label: string;
};

const diploma: Photo = {
  src: "/passions/taekwondo-diploma.png",
  alt: "My taekwondo black belt diploma",
  label: "Taekwondo Black Belt 🥋",
};

const photos: Photo[] = [
  {
    src: "/passions/surf.jpeg",
    alt: "Our group with surfboards on the beach",
    label: "Surfing 🏄‍♂️",
  },
  {
    src: "/passions/kayak.jpeg",
    alt: "View from my kayak beneath a bridge",
    label: "Kayaking 🛶",
  },
];

export default function PassionsSection() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activePhoto, setActivePhoto] = useState<Photo | null>(null);

  function openPhoto(photo: Photo) {
    setActivePhoto(photo);
    dialogRef.current?.showModal();
  }

  return (
    <section
      id="passions"
      aria-labelledby="passions-heading"
      className="scroll-mt-20 px-6 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="passions-heading"
          className="section-heading-accent mb-8 text-2xl font-bold sm:text-4xl"
        >
          Sports &amp; Passions
        </h2>

        <div className="overflow-hidden rounded-2xl border border-white/15 bg-card shadow-xl">
          <div className="p-6 sm:p-8">
            <p className="mb-5 max-w-3xl text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-2xl">
              Alongside my studies and projects, I enjoy staying active through
              sports:
            </p>

            <ul className="flex flex-wrap gap-2.5">
              {sports.map((sport) => (
                <li
                  key={sport}
                  className="rounded-full border border-[#F28C45]/30 px-4 py-2 text-sm text-foreground"
                >
                  {sport}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 border-t border-white/15 p-6 sm:p-8 md:grid-cols-[2fr_3fr]">
            <button
              type="button"
              onClick={() => openPhoto(diploma)}
              aria-label="Enlarge taekwondo black belt diploma"
              aria-haspopup="dialog"
              className="relative min-h-[20rem] w-full cursor-zoom-in overflow-hidden rounded-xl bg-[#081225] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28C45]"
            >
              <Image
                src={diploma.src}
                alt={diploma.alt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-contain"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-3 left-3 z-10 rounded-md bg-[#081225]/90 px-3 py-1 text-sm font-semibold text-white"
              >
                {diploma.label}
              </span>
            </button>

            <div className="grid min-w-0 gap-3">
              {photos.map((photo) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => openPhoto(photo)}
                  aria-label={`Enlarge ${photo.label} photo`}
                  aria-haspopup="dialog"
                  className="group relative aspect-[2/1] w-full cursor-zoom-in overflow-hidden rounded-xl bg-[#081225] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28C45]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className="object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 left-3 rounded-md bg-[#081225]/90 px-3 py-1 text-sm font-medium text-white"
                  >
                    {photo.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={activePhoto?.label ?? "Photo preview"}
        onClose={() => setActivePhoto(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#081225] p-0 text-white shadow-2xl backdrop:bg-black/85"
      >
        <div className="p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="text-sm font-semibold">{activePhoto?.label}</p>

            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Close photo"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/25 text-2xl leading-none hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F28C45]"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          {activePhoto && (
            <div className="relative h-[72dvh] w-full">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(min-width: 1024px) 992px, 100vw"
                className="object-contain"
              />
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}