import Image from "next/image";
import Reveal from "@/components/Reveal";

type Banner = {
  image: string;
  alt: string;
  titleParts: [string, string, string];
  imageOnRight: boolean;
  frame: string; // controls where the white border peeks out
  description: string;
};

const banners: Banner[] = [
  {
    image: "/images/places/unifamec.jpg",
    alt: "Estudantes estudando em grupo com notebooks",
    titleParts: ["A UNIFAMEC", "", ""],
    imageOnRight: true,
    // visible on left, bottom and bottom-right
    frame: "-left-2 -right-0 -bottom-2.5 top-0",
    description: "Fundada em 1998, a UniFamec nasceu com o propósito de ampliar o acesso ao ensino superior e contribuir para o desenvolvimento de Camaçari e região. Ao longo de sua trajetória, consolidou-se como referência regional na formação de profissionais em diferentes áreas do conhecimento."
  },
  {
    image: "/images/places/campus.jpg",
    alt: "Estudantes em sala de aula em grupo",
    titleParts: ["O CAMPUS", "", ""],
    imageOnRight: false,
    // visible on left and top
    frame: "-left-2 -top-1.5 right-0 bottom-0",
    description: "Nosso campus conta com laboratórios equipados para atividades práticas, hospital simulado para aproximar os estudantes das situações reais da profissão, além de biblioteca física e virtual que ampliam as possibilidades de estudo e pesquisa."
  },
];

export default function Highlight() {
  return (
    <section id="experiencia" className="bg-gradiente bg-cover bg-center w-full h-full">
      {banners.map((banner, i) => (
        <div key={i} className="">
          <div className="container-x grid grid-cols-1 items-center gap-10 py-10 max-md:gap-6 md:py-14 lg:grid-cols-2">
            {/* Text slides in from the side opposite the photo */}
            <div
              className={`max-w-md ${
                banner.imageOnRight ? "order-2 lg:order-1" : "order-2 lg:order-2 sm:ml-14"
              }`}
            >
              <Reveal variant={banner.imageOnRight ? "fade-right" : "fade-left"}>
                <h3 className="font-display text-3xl font-bold leading-tight text-white max-md:text-2xl sm:text-5xl">
                  {banner.titleParts[0]}
                  <span className="text-coral">{banner.titleParts[1]}</span>
                  {banner.titleParts[2]}
                </h3>
              </Reveal>
              <Reveal variant={banner.imageOnRight ? "fade-right" : "fade-left"} delay={150}>
                <p className="mt-4 max-w-[350px] text-white/70 max-md:text-sm">
                  {banner.description}
                </p>
              </Reveal>
              <Reveal variant="fade-up" delay={300}>
                <a
                  href="#contato"
                  className="mt-6 inline-flex items-center rounded-2xl bg-coral px-12 py-1.5 text-lg font-semibold text-white transition hover:opacity-90"
                >
                  INSCREVA-SE
                </a>
              </Reveal>
            </div>

            {/* Outer wrapper: no overflow-hidden, so the white frame can stick out */}
            <Reveal
              variant={banner.imageOnRight ? "fade-left" : "fade-right"}
              duration={1000}
              className={`relative h-[280px] w-full max-md:h-56 sm:h-[360px] ${
                banner.imageOnRight ? "order-1 lg:order-2" : "order-1 lg:order-1"
              }`}
            >
              {/* White frame behind the photo — pops out after the photo lands */}
              <Reveal
                variant="zoom-in"
                delay={450}
                className={`absolute rounded-3xl bg-white ${banner.frame}`}
              />

              {/* Photo */}
              <div className="relative h-full w-full overflow-hidden rounded-3xl">
                <Image
                  src={banner.image}
                  alt={banner.alt}
                  fill
                  className="reveal-media object-cover"
                  sizes="(min-width: 1024px) 45vw, 90vw"
                />
              </div>
            </Reveal>
          </div>
        </div>
      ))}
    </section>
  );
}
