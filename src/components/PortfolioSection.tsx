import vestidoImg from "../assets/portafolio/vestido.webp";
import camaraImg from "../assets/portafolio/camara.webp";
import manoImg from "../assets/portafolio/mano.webp";

type PortfolioItem = {
  id: "films" | "equipment" | "gallery";
  title: string;
  description: string;
  image: string;
  alt: string;
};

const ITEMS: PortfolioItem[] = [
  {
    id: "films",
    title: "FILMS",
    description:
      "Our films are crafted as cinematic love stories. Through movement, sound and rhythm, we capture the essence of each couple and transform their day into a timeless film.",
    image: vestidoImg,
    alt: "Films",
  },
  {
    id: "equipment",
    title: "EQUIPMENT",
    description:
      "Our team uses cinematic technology and creative expertise to turn your story into a true work of art.",
    image: camaraImg,
    alt: "Equipment",
  },
  {
    id: "gallery",
    title: "PHOTO GALLERY",
    description:
      "Our photography focuses on connection, emotion, and detail. Each image is composed with an editorial eye, allowing moments to live beyond the day and become lasting memories.",
    image: manoImg,
    alt: "Photo Gallery",
  },
];

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="w-full bg-[#EFEFEF] text-[#111111]">
      <div className="mx-auto w-full max-w-[90rem] px-[3.125rem] py-[5.5rem]">
        <h2 className="text-center font-serif text-[2.75rem] leading-none tracking-[0.02em]">
          PORTFOLIO
        </h2>

        <div className="mt-[3.25rem] grid grid-cols-1 gap-y-[3.5rem] md:grid-cols-3 md:gap-x-[4.5rem] md:gap-y-0">
          {ITEMS.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="flex flex-col items-center text-center"
            >
              <div className="w-full max-w-[18.75rem]">
                {/* ✅ Wrapper con hover REAL (Firefox friendly) */}
                <div
                  className={[
                    "group aspect-[4/5] w-full overflow-hidden bg-black/5",

                    // ✅ BN por defecto (aplicado al contenedor)
                    "[filter:grayscale(1)]",

                    // ✅ hover => vuelve a color (aplicado al MISMO elemento)
                    "hover:[filter:grayscale(0)]",

                    // ✅ transición SOLO de filter aquí
                    "transition-[filter] duration-500 ease-out",

                    // ✅ forzar aceleración / repintado (Firefox)
                    "[transform:translateZ(0)] [backface-visibility:hidden]",
                  ].join(" ")}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    draggable={false}
                    className={[
                      "h-full w-full object-cover",

                      // ✅ zoom suave (solo transform aquí)
                      "transition-transform duration-500 ease-out",
                      "group-hover:scale-[1.02]",

                      // ✅ también ayuda a Firefox
                      "[transform:translateZ(0)] [backface-visibility:hidden]",
                    ].join(" ")}
                  />
                </div>

                <h3 className="mt-[1.25rem] text-[0.875rem] font-medium tracking-[0.08em]">
                  {item.title}
                </h3>

                <p className="mt-[0.75rem] text-[0.75rem] leading-[1.65] text-[#111111]/80 max-w-[17.625rem] mx-auto">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
