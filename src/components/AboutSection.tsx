import AboutVideo from "../assets/about/VID 1.mov";

export default function AboutSection() {
  return (
    <section id="about" className="w-full bg-[#F4F2EF]">
      {/* TOP */}
      <div className="mx-auto w-full max-w-[90rem] px-[2.5rem] pt-[3rem] pb-[2rem]">
        {/* Bloque centrado */}
        <div className="mx-auto w-full max-w-[1100px]">
          {/* 2 columnas como Figma */}
          <div className="grid grid-cols-1 md:grid-cols-[237px_1fr] gap-x-[72px]">
            {/* Título */}
            <h2
              className="
                text-[#111111]
                font-normal
                tracking-[0.10em]
                text-[40px]
                leading-[60px]
                antialiased
              "
              style={{
                fontFamily: "STIX Two Math, serif",
                WebkitFontSmoothing: "antialiased",
                MozOsxFontSmoothing: "grayscale",
              }}
            >
              ABOUT US
            </h2>

            {/* Texto (876px) */}
            <div
              className="
                w-full md:w-[876px]
                text-[#111111]
                text-[16px]
                leading-[24px]
                font-normal
                antialiased
              "
              style={{
                fontFamily: "Satoshi, Inter, system-ui, sans-serif",
                fontWeight: 400,
                WebkitFontSmoothing: "antialiased",
                MozOsxFontSmoothing: "grayscale",
              }}
            >
              <p className="mb-[16px]">
                Your wedding is a moment you&apos;ll want to relive forever.
              </p>

              <p className="mb-[16px]">
                At{" "}
                {/* ✅ “bold” controlado (no súper negrita) */}
                <span
                  className="text-[#111111]"
                  style={{ fontWeight: 600 }} // prueba 500 o 600
                >
                  Open Films®
                </span>{" "}
                we craft cinematic love stories, because every couple deserves more than
                a video; they deserve a timeless film that captures the emotion, beauty,
                and authenticity.
              </p>

              <p className="mb-[16px]">
                Our team of passionate creatives brings together cinematography,
                storytelling, and design to transform real moments into unforgettable
                experiences. Using cutting-edge technology — from cinematic cameras to
                refined optics and aerial imagery — we deliver films with exceptional
                visual quality and narrative depth.
              </p>

              <p>
                Because your love is one of a kind — and it deserves to be remembered
                like a film.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM: video */}
      <div className="w-full">
        <video
          className="w-full h-[420px] object-cover block"
          src={AboutVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>
    </section>
  );
}
