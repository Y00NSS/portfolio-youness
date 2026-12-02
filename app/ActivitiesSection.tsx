"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { CircleMarker, LatLngTuple, Map as LeafletMap } from "leaflet";

const locations = {
  mantes: { label: "Mantes-en-Yvelines, France", position: [48.99, 1.71] },
  paris: { label: "Paris, France", position: [48.86, 2.35] },
  cachan: { label: "Cachan, France", position: [48.79, 2.33] },
  brest: { label: "Brest, France", position: [48.39, -4.49] },
  grenoble: { label: "Grenoble, France", position: [45.19, 5.72] },
  basel: { label: "Basel, Switzerland", position: [47.56, 7.59] },
  zurich: { label: "Zurich, Switzerland", position: [47.38, 8.54] },
  bilbao: { label: "Bilbao, Spain", position: [43.26, -2.93] },
  casablanca: { label: "Casablanca, Morocco", position: [33.57, -7.59] },
} satisfies Record<string, { label: string; position: LatLngTuple }>;

type LocationId = keyof typeof locations;

const countryFlags: Record<LocationId, string> = {
  mantes: "fr",
  paris: "fr",
  cachan: "fr",
  brest: "fr",
  grenoble: "fr",
  basel: "ch",
  zurich: "ch",
  bilbao: "es",
  casablanca: "ma",
};

type Activity = {
  photoNumber: number;
  title: string;
  poster: string;
  location: LocationId;
};

const activities: Activity[] = [
  { photoNumber: 21, title: "LeRobot Bilbao Hackathon · RoboChess Demo", poster: "K9.png", location: "bilbao" },
  { photoNumber: 22, title: "Bilbao European Robotics Week · Humanoid Robotics", poster: "K9.png", location: "bilbao" },
  { photoNumber: 23, title: "LeRobot Bilbao Hackathon · RoboChess Team", poster: "K9.png", location: "bilbao" },
  { photoNumber: 24, title: "RoboChess · Vision and Hardware Integration", poster: "K9.png", location: "bilbao" },
  { photoNumber: 17, title: "BaselHack 2026 · Find My Bike Slot", poster: "K8.png", location: "basel" },
  { photoNumber: 18, title: "BaselHack 2026 · Edge Computer Vision", poster: "K8.png", location: "basel" },
  { photoNumber: 19, title: "BaselHack 2026 · Rapid Prototyping", poster: "K8.png", location: "basel" },
  { photoNumber: 20, title: "BaselHack 2026 · Parking Recommendations", poster: "K8.png", location: "basel" },
  { photoNumber: 5, title: "Line-Following Robot · Track Testing", poster: "K2.png", location: "cachan" },
  { photoNumber: 6, title: "Line-Following Robot Competition · Cachan", poster: "K2.png", location: "cachan" },
  { photoNumber: 2, title: "Global Industrie · Industrial Robotics", poster: "K4.png", location: "paris" },
  { photoNumber: 3, title: "Global Industrie · Automated Material Handling", poster: "K4.png", location: "paris" },
  { photoNumber: 12, title: "European Defense Tech Hub Hackathon", poster: "K3.png", location: "paris" },
  { photoNumber: 13, title: "FPV Drone Workshop · Hardware Assembly", poster: "K3.png", location: "paris" },
  { photoNumber: 14, title: "FPV Drone Workshop · Flight Control", poster: "K3.png", location: "paris" },
  { photoNumber: 15, title: "EDTH Hackathon · Computer Vision Project", poster: "K3.png", location: "paris" },
  { photoNumber: 16, title: "EDTH Hackathon · Project Pitch", poster: "K3.png", location: "paris" },
  { photoNumber: 4, title: "AI Tinker Hackathon", poster: "K5.png", location: "paris" },
  { photoNumber: 7, title: "Handi-Créathon · Electronics Assembly", poster: "K6.png", location: "brest" },
  { photoNumber: 8, title: "Handi-Créathon · Assistive Technology", poster: "K6.png", location: "brest" },
  { photoNumber: 10, title: "Handi-Créathon · Prototype Testing", poster: "K6.png", location: "brest" },
  { photoNumber: 1, title: "DefInSpace 2025", poster: "K1.png", location: "mantes" },
  { photoNumber: 9, title: "OCP · Industrial Control Internship", poster: "K7.png", location: "casablanca" },
  { photoNumber: 11, title: "OCP · Control Room Operations", poster: "K7.png", location: "casablanca" },
];

const intervalMs = 3000;
const orange = "#F28C45";

const inactiveMarker = {
  color: "#AEC5DF",
  fillColor: "#7194B9",
  fillOpacity: 0.9,
  weight: 1,
};

const arrowClassName =
  "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border text-xl shadow-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28C45]";

function ActivityMap({ location }: { location: LocationId }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef(new Map<LocationId, CircleMarker>());
  const [map, setMap] = useState<LeafletMap | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let instance: LeafletMap | undefined;
    let resizeObserver: ResizeObserver | undefined;
    const markers = markersRef.current;

    async function initializeMap(element: HTMLDivElement) {
      try {
        const L = await import("leaflet");
        if (cancelled) return;

        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        const activityMap = L.map(element, {
          scrollWheelZoom: false,
          minZoom: 3,
          maxZoom: 8,
          zoomSnap: 0.25,
          zoomControl: false,
          zoomAnimation: !prefersReducedMotion,
        });

        instance = activityMap;

        L.control.zoom({ position: "topright" }).addTo(activityMap);

        const bounds = L.latLngBounds(
          Object.values(locations).map(({ position }) => position)
        );

        activityMap.fitBounds(bounds, {
          padding: [36, 36],
          animate: false,
        });

        const tiles = L.tileLayer(
          "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
          {
            maxNativeZoom: 19,
            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          }
        );

        tiles.on("tileerror", () => {
          if (!cancelled) setHasError(true);
        });

        tiles.on("tileload", () => {
          if (!cancelled) setHasError(false);
        });

        tiles.addTo(activityMap);

        for (const id of Object.keys(locations) as LocationId[]) {
          const { label, position } = locations[id];

          const marker = L.circleMarker(position, {
            ...inactiveMarker,
            radius: 5,
          })
            .bindTooltip(label, { direction: "top" })
            .addTo(activityMap);

          markers.set(id, marker);
        }

        resizeObserver = new ResizeObserver(() => {
          activityMap.invalidateSize({ pan: false });
        });
        resizeObserver.observe(element);

        setMap(activityMap);
      } catch {
        instance?.remove();
        instance = undefined;
        markers.clear();
        if (!cancelled) setHasError(true);
      }
    }

    void initializeMap(container);

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      instance?.remove();
      markers.clear();
    };
  }, []);

  useEffect(() => {
    if (!map) return;

    markersRef.current.forEach((marker) => {
  marker.closeTooltip();
  marker.setRadius(5).setStyle(inactiveMarker);
});

    const activeMarker = markersRef.current.get(location);
    if (!activeMarker) return;

    activeMarker
      .setRadius(9)
      .setStyle({
        color: "#FFFFFF",
        fillColor: orange,
        fillOpacity: 1,
        weight: 2,
      })
      .bringToFront();

    map.panInside(activeMarker.getLatLng(), {
      padding: [72, 48],
      animate: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });

    activeMarker.openTooltip();
  }, [map, location]);

  return (
    <div className="relative isolate overflow-hidden rounded-2xl border border-white/15 bg-[#081225] shadow-xl">
      <div
        ref={containerRef}
        role="region"
        aria-label={`Activity map. Current location: ${locations[location].label}`}
        className="h-[21rem] w-full bg-[#081225] sm:h-[28rem] lg:h-[32rem]"
      />

      <p className="pointer-events-none absolute bottom-7 left-3 z-[500] rounded-lg border border-white/15 bg-[#081225]/95 px-3 py-2 text-sm font-semibold text-white sm:left-5">
        <span
          aria-hidden="true"
          className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#F28C45]"
        />
        {locations[location].label}
      </p>

      {hasError && (
        <p className="pointer-events-none absolute left-3 top-3 z-[500] rounded-md bg-[#081225]/95 px-3 py-2 text-sm text-white">
          Map background unavailable
        </p>
      )}
    </div>
  );
}

export default function ActivitiesSection() {
  const [index, setIndex] = useState(0);
  const [autoplayEnabled, setAutoplayEnabled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);

  const total = activities.length;
  const { photoNumber, title, poster, location } = activities[index];
  const isPlaying = autoplayEnabled && !isHovered && !hasFocus;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function updateAutoplay() {
      setAutoplayEnabled(!motion.matches);
    }

    updateAutoplay();
    motion.addEventListener("change", updateAutoplay);

    return () => motion.removeEventListener("change", updateAutoplay);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % total);
    }, intervalMs);

    return () => window.clearTimeout(timer);
  }, [index, isPlaying, total]);

  function move(direction: number) {
    setIndex((current) => (current + direction + total) % total);
  }

  return (
    <section id="activities" className="scroll-mt-20 px-6 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="section-heading-accent mb-8 text-2xl font-bold sm:text-4xl">
          Experiences &amp; Technical Activities
        </h2>

        <div
          className="space-y-4"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setHasFocus(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setHasFocus(false);
            }
          }}
        >
          <ActivityMap location={location} />

          <div
            aria-live={isPlaying ? "off" : "polite"}
            aria-atomic="true"
            className="flex min-h-[7rem] items-center justify-between gap-5 rounded-2xl border border-white/15 bg-card px-5 py-4 shadow-lg sm:min-h-[8.5rem] sm:px-8 sm:py-5"
          >
            <h3 className="min-w-0 border-l-2 border-[#F28C45] pl-4 text-xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
              {title}{" "}
<Image
  src={`https://flagcdn.com/48x36/${countryFlags[location]}.png`}
  alt=""
  width={24}
  height={18}
  unoptimized
  className="ml-1 inline-block rounded-sm align-middle"
/>
            </h3>

            <Image
              src={`/activities/posters/${poster}`}
              alt=""
              width={96}
              height={96}
              className="h-20 w-20 shrink-0 rounded-lg border border-[#F28C45]/30 object-contain sm:h-24 sm:w-24"
            />
          </div>

          <div className="relative h-[clamp(16rem,60vw,38rem)] overflow-hidden rounded-2xl border border-white/15 bg-[#081225] shadow-xl">
            <Image
              src={`/activities/P${photoNumber}.png`}
              alt={title}
              fill
              sizes="(max-width: 1328px) calc(100vw - 48px), 1280px"
              className="object-contain"
            />

            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => move(-1)}
              className={`${arrowClassName} left-3 border-white/30 bg-[#081225]/90 text-white hover:border-[#F28C45] hover:text-[#F28C45] sm:left-5`}
            >
              <span aria-hidden="true">←</span>
            </button>

            <button
              type="button"
              aria-label="Next photo"
              onClick={() => move(1)}
              className={`${arrowClassName} right-3 border-[#F28C45] bg-[#F28C45] text-[#081225] hover:bg-[#FFAA72] sm:right-5`}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}