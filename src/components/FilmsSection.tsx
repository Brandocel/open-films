import { useMemo, useRef, useState } from "react";

import Video1 from "../assets/films/VIDEOS OPEN 1.mov";
import Video2 from "../assets/films/VIDEOS OPEN 2.mov";
import Video3 from "../assets/films/VIDEO OPEN 3.mov";
import Video4 from "../assets/films/VIDEO OPEN 4.mov";
import Video5 from "../assets/films/VIDEO OPEN 5.mov";
import Video6 from "../assets/films/VIDEO OPEN 6.mov";

type FilmItem = { id: string; src: string };

function PlayIcon() {
  // ✅ Círculo y flecha centrados
  // Centro (50,50). Triángulo centrado: punta (66,50), base vertical 36..64 en x=44
  return (
    <svg viewBox="0 0 100 100" className="block h-full w-full" fill="none" aria-hidden="true">
      <circle cx="50" cy="50" r="38" stroke="white" strokeWidth="4" opacity="0.95" />
      <path d="M44 36 L66 50 L44 64 Z" fill="white" opacity="0.95" />
    </svg>
  );
}

export default function FilmsSection() {
  const items = useMemo<FilmItem[]>(
    () => [
      { id: "v1", src: Video1 },
      { id: "v2", src: Video2 },
      { id: "v3", src: Video3 },
      { id: "v4", src: Video4 },
      { id: "v5", src: Video5 },
      { id: "v6", src: Video6 },
    ],
    []
  );

  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [readyMap, setReadyMap] = useState<Record<string, boolean>>({});

  // ✅ controla si la tarjeta está “reproduciendo” (hover activo)
  const [hoveringId, setHoveringId] = useState<string | null>(null);

  function playOnHover(id: string) {
    setHoveringId(id);

    const v = videoRefs.current[id];
    if (!v) return;

    v.play().catch(() => {});
  }

  function stopOnLeave(id: string) {
    setHoveringId((prev) => (prev === id ? null : prev));

    const v = videoRefs.current[id];
    if (!v) return;

    v.pause();
    v.currentTime = 0;
  }

  return (
    <section id="films" className="w-full bg-[#EFEFEF]">
      <div className="mx-auto w-full max-w-[90rem] px-[2.5rem] py-[4rem]">
        <h2
          className="text-center text-[#111111] text-[40px] md:text-[48px] leading-none tracking-[0.06em] antialiased"
          style={{
            fontFamily: "STIX Two Math, serif",
            WebkitFontSmoothing: "antialiased",
            MozOsxFontSmoothing: "grayscale",
          }}
        >
          FILMS/TEASERS
        </h2>

        <div className="mt-[3rem] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[2.5rem] gap-y-[2rem]">
          {items.map((item) => {
            const isReady = !!readyMap[item.id];
            const isPlaying = hoveringId === item.id; // ✅ si está en hover, “reproduciendo”

            return (
              <div
                key={item.id}
                className="relative w-full overflow-hidden bg-[#d9d9d9]"
                style={{ aspectRatio: "16 / 9" }}
                onMouseEnter={() => playOnHover(item.id)}
                onMouseLeave={() => stopOnLeave(item.id)}
              >
                {/* ✅ placeholder suave mientras carga */}
                {!isReady && <div className="absolute inset-0 bg-black/10 animate-pulse" />}

                {/* ✅ preview video */}
                <video
                  ref={(el) => {
                    videoRefs.current[item.id] = el;
                  }}
                  className={[
                    "absolute inset-0 w-full h-full object-cover transition-opacity duration-200",
                    isReady ? "opacity-100" : "opacity-0",
                  ].join(" ")}
                  src={item.src}
                  muted
                  playsInline
                  loop
                  preload="auto"
                  onCanPlay={() => setReadyMap((p) => ({ ...p, [item.id]: true }))}
                />

                {/* ✅ overlay suave */}
                <div className="absolute inset-0 bg-black/10" />

                {/* ✅ ICONO: SOLO cuando NO está reproduciendo */}
                {!isPlaying && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="h-[84px] w-[84px] flex items-center justify-center opacity-95">
                      <PlayIcon />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
