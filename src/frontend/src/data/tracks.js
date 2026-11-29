// api.js - API fake de uma playlist (dados inventados, imagens do picsum.photos)

const img = (seed) => `https://picsum.photos/seed/${seed}/300/300`;

export const tracks = [
  {
    id: 1,
    image: img("noite-azul"),
    name: "Noite Azul",
    description: "Ana Lima, Caio Reis",
    dateAdded: "2026-11-07",
    minutes: 4.48,
  },
  {
    id: 2,
    image: img("estrada-vazia"),
    name: "Estrada Vazia",
    description: "Banda Horizonte",
    dateAdded: "2026-11-05",
    minutes: 3.25,
  },
  {
    id: 3,
    image: img("cafe-com-chuva"),
    name: "Café com Chuva",
    description: "Duo Brisa, Marina Costa",
    dateAdded: "2026-10-30",
    minutes: 4.15,
  },
  {
    id: 4,
    image: img("ritmo-da-cidade"),
    name: "Ritmo da Cidade",
    description: "DJ Neon, Pedro Alves, Luma",
    dateAdded: "2026-10-22",
    minutes: 3.72,
  },
  {
    id: 5,
    image: img("sol-de-dezembro"),
    name: "Sol de Dezembro",
    description: "Los Verano",
    dateAdded: "2026-10-18",
    minutes: 2.95,
  },
  {
    id: 6,
    image: img("memoria-de-vidro"),
    name: "Memória de Vidro",
    description: "Helena Prado",
    dateAdded: "2026-10-10",
    minutes: 5.1,
  },
  {
    id: 7,
    image: img("saudade-eletrica"),
    name: "Saudade Elétrica",
    description: "Trio Vagalume, Bruno Faria",
    dateAdded: "2026-09-29",
    minutes: 4.02,
  },
  {
    id: 8,
    image: img("madrugada-sem-fim"),
    name: "Madrugada Sem Fim",
    description: "Rafa Moura, Isa Campos, Neto",
    dateAdded: "2026-09-15",
    minutes: 4.9,
  },
  {
    id: 9,
    image: img("vento-norte"),
    name: "Vento Norte",
    description: "Orquestra do Vale",
    dateAdded: "2026-08-27",
    minutes: 6.2,
  },
  {
    id: 10,
    image: img("ultimo-verao"),
    name: "Último Verão",
    description: "Clara Nunes Jr., Banda Maré",
    dateAdded: "2026-08-03",
    minutes: 3.58,
  },
];


