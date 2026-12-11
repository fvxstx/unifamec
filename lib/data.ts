export type CourseType = {
  title: string;
  description: string;
};

export const courseTypes: CourseType[] = [
  {
    title: "Graduações",
    description:
      "Administração, Ciências Da Computação, Direito, Fisioterapia, Enfermagem, Engenharias, Pedagogia, Psicologia.",
  },
  {
    title: "Pós-Graduação",
    description:
      "Escolha a formação que mais combina com seus objetivos e com o futuro que você quer construir.",
  },
];

export type BeyondItem = {
  image: string;
  label: string;
  alt: string;
};

export const beyondItems: BeyondItem[] = [
  { image: "/images/places/library.jpg", label: "Biblioteca", alt: "Biblioteca da Unifamec" },
  { image: "/images/places/lab.jpg", label: "Laboratórios", alt: "Laboratórios" },
  { image: "/images/places/hospital.jpg", label: "Hospital Simulado", alt: "Hospital Simulado" },
  { image: "/images/places/lunch.jpg", label: "Cantina", alt: "Cantina da Unifamec" },
  { image: "/images/places/caa.jpg", label: "CAA e Salas de convivência", alt: "CAA e Salas de convivência da Unifamec" },
];

export type GalleryItem = {
  image: string;
  alt: string;
};

export const galleryItems: GalleryItem[] = [
  { image: "/images/gallery/UNIFAMEC-1.jpg", alt: "Sala de aula moderna" },
  { image: "/images/gallery/UNIFAMEC-2.jpg", alt: "Estudantes confraternizando" },
  { image: "/images/gallery/UNIFAMEC-3.jpg", alt: "Turma reunida em aula" },
  { image: "/images/gallery/UNIFAMEC-4.jpg", alt: "Formatura Unifamec" },
  { image: "/images/gallery/UNIFAMEC-5.jpg", alt: "Estudantes no campus" },
  { image: "/images/gallery/UNIFAMEC-6.jpg", alt: "Colação de grau" },
  { image: "/images/gallery/UNIFAMEC-7.jpg", alt: "Grupo de amigos no campus" },
  { image: "/images/gallery/UNIFAMEC-8.jpg", alt: "Estudante sorrindo" },
  { image: "/images/gallery/UNIFAMEC-9.jpg", alt: "Evento acadêmico" },
];

export type SocialPost = {
  image: string;
  handle: string;
  link: string;
};

export const socialPosts: SocialPost[] = [
  {
    image: "/images/instagram/insta-1.png",
    handle: "@unifamec_edu",
    link: "https://www.instagram.com/p/De2Jw3WjF4J/?img_index=1",
  },
  {
    image: "/images/instagram/insta-2.png",
    handle: "@unifamec_edu",
    link: "https://www.instagram.com/p/De9dgWaGxQe/?img_index=1",
  },
  {
    image: "/images/instagram/insta-3.png",
    handle: "@unifamec_edu",
    link: "https://www.instagram.com/p/Dgpm7aoMeyY/",
  },
  {
    image: "/images/instagram/insta-4.png",
    handle: "@unifamec_edu",
    link: "https://www.instagram.com/p/DgQm4iNIIKj/?img_index=1",
  },
  {
    image: "/images/instagram/insta-5.png",
    handle: "@unifamec_edu",
    link: "https://www.instagram.com/p/Df1_Pa9jfkg/?img_index=1",
  },
  {
    image: "/images/instagram/insta-6.png",
    handle: "@unifamec_edu",
    link: "https://www.instagram.com/p/DewbtgVjpYG/",
  },
  {
    image: "/images/instagram/insta-7.png",
    handle: "@unifamec_edu",
    link: "https://www.instagram.com/p/DeeaalDlXYP/",
  },
];

export const courseOptions = [
  "Graduação",
  "Graduação Tecnológica",
  "Pós-Graduação",
  "Curso Técnico",
];

export const modalityOptions = ["Presencial", "EAD", "Semipresencial"];

export const specificCourseOptions = [
  "Administração",
  "Direito",
  "Enfermagem",
  "Engenharia Civil",
  "Pedagogia",
  "Psicologia",
];

export type IngressOption = {
  title: string;
  description: string;
  href: string;
};

export type IngressTab = {
  label: string;
  options: IngressOption[];
};

export const ingressTabs: IngressTab[] = [
  {
    label: "Medicina",
    options: [
      { title: "ENEM", description: "Aproveite a sua nota do ENEM", href: "https://www.aietec.com.br/concurso/processo_seletivo/unifamec-processo-seletivo-medicina-aproveitamento-do-enem-20271" },
      { title: "PROVA ON-LINE", description: "Faça sua prova on-line de onde estiver", href: "https://www.aietec.com.br/concurso/processo_seletivo/unifamec-processo-seletivo-vestibular-tradicional-20271-online-1212" },
      { title: "TRANSFERÊNCIA EXTERNA", description: "Transfira o seu curso para a UniFamec", href: "https://www.aietec.com.br/concurso/processo_seletivo/unifamec-processo-seletivo-de-transferencia-externa-20271" },
      { title: "PORTADOR DE DIPLOMA", description: "Sua segunda graduação começa aqui", href: "https://www.aietec.com.br/concurso/processo_seletivo/unifamec-processo-seletivo-de-avaliao-de-desempenho-para-portador-de-diploma-20271" },
    ],
  },
  {
    label: "Demais Cursos",
    options: [
      { title: "ENEM", description: "Aproveite a sua nota do ENEM", href: "https://ivestibular.com.br/unifamec" },
      { title: "PROVA ON-LINE", description: "Faça sua prova on-line de onde estiver", href: "https://ivestibular.com.br/unifamec" },
      { title: "TRANSFERÊNCIA EXTERNA", description: "Transfira o seu curso para a UniFamec", href: "https://ivestibular.com.br/unifamec" },
      { title: "PORTADOR DE DIPLOMA", description: "Sua segunda graduação começa aqui", href: "https://ivestibular.com.br/unifamec" },
    ],
  },
];
