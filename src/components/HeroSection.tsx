import heroImg from "../assets/hero/background.webp";
import OpenFilmsLogo from "../assets/logotipo.svg";

type NavItem = { label: string; href: string };

const NAV: NavItem[] = [
  { label: "ABOUT US", href: "#about" },
  { label: "FILMS", href: "#films" },
  { label: "PHOTO GALLERY", href: "#gallery" },
  { label: "EQUIPMENT", href: "#equipment" },
  { label: "BOOKING NOW", href: "#booking" },
];

function scrollToHash(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function HeroSection() {
  return (
    <section className="w-full">
      {/* HERO 100vh */}
      <div id="hero" className="relative w-full h-screen overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-no-repeat"
          style={{
            backgroundImage: `url("${heroImg}")`,
            backgroundPosition: "50% 35%",
          }}
        />

        {/* Contenido */}
        <div className="relative z-10 h-full">
          {/* 1440px max + margen lateral 50px */}
          <div className="mx-auto w-full max-w-[90rem] px-[3.125rem] pt-[3.75rem]">
            {/* LOGO SVG (si quieres el alto tipo Figma ~58px, cambia a h-[3.625rem]) */}
            <div className="text-white">
              <img
                src={OpenFilmsLogo}
                alt="Open Films Logo"
                className="h-[5.25rem] w-auto"
              />
            </div>
            <nav className="mt-[2.5rem]">
              <ul className="list-none p-0 m-0 flex flex-col gap-[0.75rem]">
                {NAV.map((item) => (
                  <li key={item.href} className="p-0 m-0">
                    <button
                      type="button"
                      onClick={() => scrollToHash(item.href)}
                      className="block text-left uppercase
                                 text-[1.25rem] font-medium leading-[1.6] tracking-normal
                                 text-[#EFEFEF]/70 hover:text-[#EFEFEF] transition"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
