import HeaderLogo from "../assets/header/logo.svg";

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

  const headerHeight = 56; // header compacto como el diseño
  const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;

  window.scrollTo({ top, behavior: "smooth" });
}

export default function StickyHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#EFEFEF]">
      <div
        className="
          mx-auto w-full max-w-[90rem]
          px-[2.5rem]
          h-[3.5rem]
          flex items-center
        "
      >
        {/* LOGO (IZQUIERDA) */}
        <div className="shrink-0">
          <img
            src={HeaderLogo}
            alt="Open Films"
            className="h-[1.125rem] w-auto"
          />
        </div>

        {/* NAV (DERECHA EN DESKTOP) */}
        <nav className="hidden md:flex ml-auto items-center gap-[3rem]">
          {NAV.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => scrollToHash(item.href)}
              className="
                uppercase
                text-[0.75rem]
                font-medium
                tracking-[0.02em]
                text-[#111111]/90 hover:text-[#111111]
                transition
                leading-none
                whitespace-nowrap
              "
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* MOBILE */}
        <button
          type="button"
          className="
            md:hidden ml-auto
            uppercase text-[0.75rem]
            font-medium tracking-[0.02em]
            text-[#111111]/80
          "
        >
          Menu
        </button>
      </div>
    </header>
  );
}
