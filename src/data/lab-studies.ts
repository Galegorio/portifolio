import type { LabStudy } from "@/types/content";

export const labStudies: Record<string, LabStudy> = {
  "little-universe": {
    about: {
      pt: "Um diorama vivo em pixel art: uma ilha procedural flutuando no espaço, com dois habitantes que vivem sozinhos nela. Cada universo nasce de uma semente, e nenhuma execução é igual à outra.",
      en: "A living pixel-art diorama: a procedural island floating in space, with two inhabitants living on it by themselves. Every universe grows from a seed, and no two runs are the same.",
    },
    highlights: [
      {
        title: { pt: "Mundos por semente", en: "Seeded worlds" },
        body: {
          pt: "Clima, vegetação, animais, lago e habitantes saem de um gerador pseudoaleatório. O endereço #universo-1234 recria exatamente o mesmo mundo.",
          en: "Climate, vegetation, animals, pond and inhabitants all come from a pseudo-random generator. The #universo-1234 address recreates the exact same world.",
        },
      },
      {
        title: { pt: "Habitantes com personalidade", en: "Inhabitants with personality" },
        body: {
          pt: "Cada um tem dois traços — curioso, preguiçoso, trabalhador, carinhoso… — e necessidades de energia, fome, convívio e diversão que pesam na escolha da próxima ação.",
          en: "Each has two traits — curious, lazy, hard-working, affectionate… — and needs for energy, food, company and fun that weigh on what they do next.",
        },
      },
      {
        title: { pt: "Tempo, estações e clima", en: "Time, seasons and weather" },
        body: {
          pt: "Ciclo de dia e noite, quatro estações, chuva, neve, neblina e tempestades com raios.",
          en: "A day–night cycle, four seasons, rain, snow, fog and thunderstorms.",
        },
      },
      {
        title: { pt: "Construções e diário", en: "Buildings and a diary" },
        body: {
          pt: "Os dois erguem fogueira, abrigo, horta e cabana. Um diário registra memórias e acontecimentos — auroras, meteoros, eclipses, uma raposa visitante, garrafas com mensagens.",
          en: "Together they build a campfire, a shelter, a garden and a cabin. A diary keeps memories and events — auroras, meteor showers, eclipses, a visiting fox, messages in bottles.",
        },
      },
      {
        title: { pt: "Imagem e som próprios", en: "Hand-made image and sound" },
        body: {
          pt: "Os pixels são desenhados num buffer com dithering ordenado, e a música é gerada com Web Audio — sem imagens nem arquivos de áudio.",
          en: "Pixels are drawn into a buffer with ordered dithering, and the music is generated with Web Audio — no images or audio files.",
        },
      },
    ],
    demo: {
      src: "/demos/little-universe.html",
      title: { pt: "Little Universe — demonstração ao vivo", en: "Little Universe — live demo" },
    },
    note: {
      pt: "Clique na ilha para soltar estrelas cadentes e em um habitante para acompanhá-lo no diário.",
      en: "The experiment's interface is in Portuguese. Click the island to launch shooting stars, or an inhabitant to follow them in the diary.",
    },
    techDetail: {
      pt: "Um único arquivo HTML, sem dependências: Canvas 2D, Web Audio e JavaScript puro.",
      en: "A single HTML file with no dependencies: Canvas 2D, Web Audio and plain JavaScript.",
    },
  },

  "gato-desktop": {
    about: {
      pt: "Um gatinho em pixel art que vive em cima da barra de tarefas do Windows. Ele anda, dorme, come, brinca, persegue o mouse e reage quando você mexe com ele.",
      en: "A pixel-art kitten that lives on top of the Windows taskbar. It walks, sleeps, eats, plays, chases the mouse and reacts when you mess with it.",
    },
    highlights: [
      {
        title: { pt: "Interações", en: "Interactions" },
        body: {
          pt: "Um clique e ele pula e mia; cliques demais e ele fica bravo. Passe o mouse por cima e ele ronrona. Dá para arrastá-lo — ao soltar, ele cai.",
          en: "Click it and it jumps and meows; click too much and it gets grumpy. Hover over it and it purrs. You can drag it around — let go and it falls.",
        },
      },
      {
        title: { pt: "Menu do gato", en: "The cat's menu" },
        body: {
          pt: "Com o botão direito: comida, novelo, caçar o mouse e dormir.",
          en: "Right-click for food, a ball of yarn, mouse hunting and nap time.",
        },
      },
      {
        title: { pt: "Personalização", en: "Customization" },
        body: {
          pt: "Nome, pelagem, personalidade e tamanho, salvos entre execuções.",
          en: "Name, fur, personality and size, saved between runs.",
        },
      },
    ],
    techDetail: {
      pt: "Python com apenas a biblioteca padrão (Tkinter), distribuído como executável com PyInstaller. Versão 1.1.0.",
      en: "Python using only the standard library (Tkinter), shipped as an executable with PyInstaller. Version 1.1.0.",
    },
  },
};
