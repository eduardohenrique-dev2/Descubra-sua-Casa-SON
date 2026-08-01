/* =========================================================
   QUIZ-DATA.JS
   Conteúdo do quiz "Descubra sua Casa no SON": casas, perguntas,
   pesos e mensagens. Edite este arquivo livremente sem tocar
   na lógica em app.js.

   Estrutura do arquivo (nesta ordem):
     1. TRAITS            - as 10 características do quiz
     2. HOUSE_PROFILES     - vetor de características por Casa
     3. HOUSES              - conteúdo textual/visual das 3 Casas
     4. QUESTIONS            - as 12 perguntas de discernimento
     5. PROGRESS_MESSAGES     - mensagens de progresso
     6. LOADING_MESSAGES       - mensagens da tela de carregamento
     7. SVG HELPERS              - ícones das Casas (placeholder)
   ========================================================= */

/* =======================================================
   1. TRAITS
   As 10 características usadas em HOUSE_PROFILES e nos pesos
   das perguntas. Toda característica citada em QUESTIONS ou
   HOUSE_PROFILES DEVE estar nesta lista — nenhuma pode ficar
   órfã, e nenhuma pode existir fora daqui.
======================================================= */
const TRAITS = [
  "lideranca",
  "comunicacao",
  "missao",
  "iniciativa",
  "espiritualidade",
  "fraternidade",
  "acolhimento",
  "servico",
  "perseveranca",
  "sabedoria"
];

/* =======================================================
   2. HOUSE_PROFILES
   Cada Casa é descrita como um vetor com as 10 características
   de TRAITS, de 0 (não representa) a 5 (representa totalmente).
   O algoritmo compara o vetor do jovem com estes perfis usando
   similaridade de cosseno (ver app.js -> computeResult).

   Os pesos foram calibrados para que cada Casa tenha uma
   identidade clara em suas características-foco, mas sem
   zerar as demais — isso evita que o resultado fique
   concentrado demais em uma única Casa.
======================================================= */
const HOUSE_PROFILES = {

  // Águia — foco em liderança, visão, iniciativa, missão, comunicação
  aguia: {
    lideranca: 5,
    comunicacao: 5,
    missao: 5,
    iniciativa: 5,
    espiritualidade: 3,
    fraternidade: 2,
    acolhimento: 2,
    servico: 2,
    perseveranca: 3,
    sabedoria: 3
  },

  // Árvore da Vida — foco em espiritualidade, fraternidade, acolhimento, sabedoria
  arvore: {
    lideranca: 2,
    comunicacao: 3,
    missao: 3,
    iniciativa: 2,
    espiritualidade: 5,
    fraternidade: 5,
    acolhimento: 5,
    servico: 3,
    perseveranca: 4,
    sabedoria: 5
  },

  // Grão de Trigo — foco em serviço, perseverança, entrega discreta
  grao: {
    lideranca: 2,
    comunicacao: 2,
    missao: 4,
    iniciativa: 2,
    espiritualidade: 4,
    fraternidade: 3,
    acolhimento: 3,
    servico: 5,
    perseveranca: 5,
    sabedoria: 3
  }

};

/* =======================================================
   3. HOUSES
   Conteúdo textual e visual das 3 Casas oficiais.
======================================================= */
const HOUSES = {

  aguia: {
    name: "Casa Águia",
    tagline: "Visão que conduz",
    color: "#C9A24B",
    description:
      "Você nasceu para inspirar, liderar e enxergar além. Como a águia, Deus o chama a voar alto na fé e a conduzir outros pelo exemplo.",
    verse:
      '"Mas os que esperam no Senhor renovam as suas forças e voam alto como águias."',
    verseRef: "Isaías 40:31",
    whyFit:
      "Suas respostas revelam alguém que naturalmente enxerga o próximo passo antes dos outros, que se comunica com clareza e que não teme tomar a frente quando é preciso decidir e agir.",
    whatYouWillLive: [
      "Formação em liderança e discernimento vocacional",
      "Oportunidades reais de conduzir projetos e pequenos grupos",
      "Acompanhamento espiritual para lapidar sua visão a serviço da missão"
    ],
    nextSteps: [
      "Clique no botão do WhatsApp para falar com a Laura",
      "Converse com a Laura e tire suas dúvidas sobre a Casa Águia",
      "Entre no grupo da Casa Águia e comece sua caminhada"
    ],
    placeholderSvg: eagleSVG
  },

  arvore: {
    name: "Casa Árvore da Vida",
    tagline: "Permanecer para dar frutos",
    color: "#5FAF65",
    description:
      "Assim como a árvore plantada junto às águas, você demonstra estabilidade, profundidade espiritual e capacidade de sustentar outras pessoas com serenidade e esperança.",
    verse:
      '"É como árvore plantada junto às águas, que estende as suas raízes para o ribeiro..."',
    verseRef: "Jeremias 17:7-8",
    whyFit:
      "Suas respostas revelam alguém que cresce de forma constante, valoriza relacionamentos profundos, persevera na caminhada e inspira segurança em quem está ao seu redor.",
    whatYouWillLive: [
      "Formação espiritual contínua",
      "Vida fraterna profunda",
      "Crescimento na oração",
      "Missão vivida com constância"
    ],
    nextSteps: [
      "Clique no botão do WhatsApp para falar com a Laura",
      "Converse com a Laura e tire suas dúvidas sobre a Casa Árvore da Vida",
      "Entre no grupo da Casa Árvore da Vida e comece sua caminhada"
    ],
    placeholderSvg: treeSVG
  },

  grao: {
    name: "Casa Grão de Trigo",
    tagline: "Serviço que floresce",
    color: "#B7C79E",
    description:
      "Você nasceu para servir em silêncio e florescer onde é plantado. Como o grão que morre para dar fruto, sua entrega gera vida em quem está ao seu redor.",
    verse:
      '"Se o grão de trigo não cair na terra e morrer, fica ele só; mas, se morrer, dá muito fruto."',
    verseRef: "João 12:24",
    whyFit:
      "Suas respostas mostram alguém que ajuda sem precisar ser notado, que se doa nas pequenas coisas e que encontra em Deus a força para servir mesmo quando ninguém está olhando.",
    whatYouWillLive: [
      "Experiências práticas de serviço dentro e fora do grupo",
      "Uma comunidade que valoriza cada gesto discreto de cuidado",
      "Crescimento espiritual através da entrega e da perseverança"
    ],
    nextSteps: [
      "Clique no botão do WhatsApp para falar com a Laura",
      "Converse com a Laura e tire suas dúvidas sobre a Casa Grão de Trigo",
      "Entre no grupo da Casa Grão de Trigo e comece sua caminhada"
    ],
    placeholderSvg: wheatSVG
  }

};

/* =======================================================
   4. QUESTIONS
   12 perguntas de discernimento baseadas em situações reais
   vividas dentro do SON (encontros, retiros, missão, oração,
   acolhida, convivência, evangelização, organização, serviço).
   Cada alternativa distribui pesos entre 3 e 4 características,
   sem apontar diretamente para nenhuma Casa.
======================================================= */
const QUESTIONS = [

  {
    text: "Você chegou ao SON pela primeira vez. Enquanto espera o encontro começar, percebe que o ambiente ainda está sendo preparado. O que você faz naturalmente?",
    options: [
      {
        text: "Cumprimento as pessoas e começo a conhecer quem está por perto.",
        weights: { comunicacao: 2, fraternidade: 2, acolhimento: 2, iniciativa: 1 }
      },
      {
        text: "Observo primeiro como tudo funciona antes de decidir onde posso ajudar.",
        weights: { sabedoria: 2, espiritualidade: 2, perseveranca: 2, acolhimento: 1 }
      },
      {
        text: "Percebo que algumas pessoas estão organizando o espaço e me ofereço para colaborar.",
        weights: { servico: 3, perseveranca: 2, iniciativa: 1, fraternidade: 1 }
      },
      {
        text: "Procuro a coordenação para entender como posso contribuir durante o encontro.",
        weights: { lideranca: 2, missao: 2, comunicacao: 1, iniciativa: 2 }
      }
    ]
  },

  {
    text: "Pouco antes do encontro começar acontece um imprevisto. Qual seria sua reação mais natural?",
    options: [
      {
        text: "Organizo rapidamente quem pode resolver a situação.",
        weights: { lideranca: 2, iniciativa: 2, comunicacao: 2, missao: 1 }
      },
      {
        text: "Vou ajudar diretamente a resolver o problema.",
        weights: { servico: 3, perseveranca: 2, iniciativa: 1, missao: 1 }
      },
      {
        text: "Procuro tranquilizar quem ficou preocupado.",
        weights: { acolhimento: 3, fraternidade: 2, sabedoria: 1, espiritualidade: 1 }
      },
      {
        text: "Analiso a situação antes de decidir qual é a melhor solução.",
        weights: { sabedoria: 3, perseveranca: 2, lideranca: 1, iniciativa: 1 }
      }
    ]
  },

  {
    text: "Durante um momento de oração, qual atitude mais representa você?",
    options: [
      {
        text: "Sinto vontade de incentivar outras pessoas a se aproximarem de Deus.",
        weights: { comunicacao: 2, missao: 2, lideranca: 1, espiritualidade: 2 }
      },
      {
        text: "Permaneço em silêncio, buscando ouvir a voz de Deus.",
        weights: { espiritualidade: 3, sabedoria: 2, perseveranca: 2 }
      },
      {
        text: "Rezo especialmente pelas pessoas que estão passando por dificuldades.",
        weights: { acolhimento: 2, fraternidade: 2, espiritualidade: 2, servico: 1 }
      },
      {
        text: "Peço força para viver minha missão com fidelidade.",
        weights: { missao: 3, perseveranca: 2, espiritualidade: 2 }
      }
    ]
  },

  {
    text: "Você percebe um jovem que chegou sozinho e parece tímido. O que faz naturalmente?",
    options: [
      {
        text: "Vou conversar com ele e fazer com que se sinta bem-vindo.",
        weights: { acolhimento: 3, comunicacao: 2, fraternidade: 2 }
      },
      {
        text: "Convido outras pessoas para integrá-lo ao grupo.",
        weights: { lideranca: 2, fraternidade: 2, comunicacao: 2, missao: 1 }
      },
      {
        text: "Observo primeiro para entender como posso ajudá-lo da melhor forma.",
        weights: { sabedoria: 3, acolhimento: 2, espiritualidade: 1, perseveranca: 1 }
      },
      {
        text: "Encontro uma atividade para que ele participe desde o início.",
        weights: { iniciativa: 2, servico: 2, acolhimento: 2, missao: 1 }
      }
    ]
  },

  {
    text: "O SON vai realizar uma ação missionária na comunidade. Qual função mais combina com você?",
    options: [
      {
        text: "Organizar as equipes e definir como a missão acontecerá.",
        weights: { lideranca: 3, missao: 2, iniciativa: 2, comunicacao: 1 }
      },
      {
        text: "Conversar diretamente com as pessoas e anunciar a mensagem.",
        weights: { comunicacao: 3, missao: 2, acolhimento: 1, fraternidade: 1 }
      },
      {
        text: "Acompanhar quem demonstra mais dificuldade ou insegurança.",
        weights: { acolhimento: 2, fraternidade: 2, servico: 2, sabedoria: 1 }
      },
      {
        text: "Fazer qualquer tarefa necessária para que tudo aconteça bem.",
        weights: { servico: 3, perseveranca: 2, iniciativa: 1, missao: 1 }
      }
    ]
  },

  {
    text: "O encontro terminou, mas ainda há bastante trabalho para guardar tudo. Qual atitude mais representa você?",
    options: [
      {
        text: "Ajudo a organizar quem fará cada tarefa.",
        weights: { lideranca: 2, comunicacao: 2, iniciativa: 2, servico: 1 }
      },
      {
        text: "Começo imediatamente a ajudar no que estiver mais urgente.",
        weights: { servico: 3, perseveranca: 2, iniciativa: 2 }
      },
      {
        text: "Percebo quem está cansado e vou ajudá-lo primeiro.",
        weights: { acolhimento: 2, fraternidade: 2, servico: 2, espiritualidade: 1 }
      },
      {
        text: "Permaneço até que tudo esteja finalizado, mesmo que demore.",
        weights: { perseveranca: 3, servico: 2, missao: 1, espiritualidade: 1 }
      }
    ]
  },

  {
    text: "Durante uma reunião surgem opiniões diferentes sobre uma atividade. Como você costuma agir?",
    options: [
      {
        text: "Conduzo a conversa para que o grupo encontre uma decisão.",
        weights: { lideranca: 3, comunicacao: 2, sabedoria: 1, fraternidade: 1 }
      },
      {
        text: "Escuto todos antes de dar minha opinião.",
        weights: { sabedoria: 3, acolhimento: 2, espiritualidade: 1, fraternidade: 1 }
      },
      {
        text: "Busco uma solução que preserve a união entre todos.",
        weights: { fraternidade: 3, acolhimento: 2, comunicacao: 1, sabedoria: 1 }
      },
      {
        text: "Apoio a decisão tomada e ajudo para que ela aconteça.",
        weights: { servico: 2, perseveranca: 2, missao: 2, iniciativa: 1 }
      }
    ]
  },

  {
    text: "Durante um retiro você percebe que um integrante está desanimado. Qual atitude é mais natural para você?",
    options: [
      {
        text: "Converso com ele e procuro motivá-lo.",
        weights: { comunicacao: 2, acolhimento: 2, fraternidade: 2, lideranca: 1 }
      },
      {
        text: "Fico ao lado dele, mesmo sem dizer muitas palavras.",
        weights: { espiritualidade: 2, acolhimento: 2, sabedoria: 2, fraternidade: 1 }
      },
      {
        text: "Chamo outras pessoas para ajudá-lo também.",
        weights: { lideranca: 2, fraternidade: 2, comunicacao: 2, servico: 1 }
      },
      {
        text: "Rezo por ele e continuo acompanhando discretamente.",
        weights: { espiritualidade: 3, servico: 2, perseveranca: 2 }
      }
    ]
  },

  {
    text: "O SON decidiu iniciar um novo projeto de evangelização. Qual papel você assume naturalmente?",
    options: [
      {
        text: "Planejo como tudo será feito e ajudo a coordenar a equipe.",
        weights: { lideranca: 3, iniciativa: 2, missao: 2, comunicacao: 1 }
      },
      {
        text: "Penso em maneiras criativas de aproximar mais jovens do grupo.",
        weights: { comunicacao: 2, missao: 2, sabedoria: 2, iniciativa: 1 }
      },
      {
        text: "Quero garantir que todos se sintam parte do projeto.",
        weights: { acolhimento: 3, fraternidade: 2, servico: 1, espiritualidade: 1 }
      },
      {
        text: "Prefiro trabalhar nos bastidores para que tudo aconteça da melhor forma.",
        weights: { servico: 3, perseveranca: 2, espiritualidade: 1, fraternidade: 1 }
      }
    ]
  },

  {
    text: "Depois de algumas semanas, o projeto enfrenta dificuldades e parte da equipe desanima. O que você faz primeiro?",
    options: [
      {
        text: "Procuro um novo caminho e incentivo todos a continuar.",
        weights: { lideranca: 2, missao: 2, iniciativa: 2, perseveranca: 1 }
      },
      {
        text: "Converso individualmente com quem está desanimado.",
        weights: { acolhimento: 3, fraternidade: 2, comunicacao: 1, sabedoria: 1 }
      },
      {
        text: "Continuo fazendo minha parte com dedicação, dando exemplo.",
        weights: { servico: 3, perseveranca: 3, espiritualidade: 1 }
      },
      {
        text: "Analiso tudo o que aconteceu antes de sugerir mudanças.",
        weights: { sabedoria: 3, espiritualidade: 2, lideranca: 1, perseveranca: 1 }
      }
    ]
  },

  {
    text: "Imagine que Deus lhe confia uma missão importante dentro do SON. Qual atitude mais representa seu coração?",
    options: [
      {
        text: "Aceito o desafio e procuro conduzir outras pessoas pelo exemplo.",
        weights: { lideranca: 3, missao: 2, comunicacao: 2 }
      },
      {
        text: "Quero caminhar junto das pessoas, ajudando cada uma a crescer.",
        weights: { fraternidade: 3, acolhimento: 2, espiritualidade: 2 }
      },
      {
        text: "Estou disposto a servir onde houver necessidade, mesmo sem reconhecimento.",
        weights: { servico: 3, perseveranca: 2, espiritualidade: 2 }
      },
      {
        text: "Antes de qualquer decisão, busco compreender a vontade de Deus.",
        weights: { sabedoria: 3, espiritualidade: 3, missao: 1 }
      }
    ]
  },

  {
    text: "Ao terminar essa experiência, qual frase representa melhor o desejo que existe em seu coração?",
    options: [
      {
        text: "Quero inspirar outras pessoas a caminhar com Cristo.",
        weights: { lideranca: 2, missao: 3, comunicacao: 2 }
      },
      {
        text: "Quero construir amizades que fortaleçam a fé de todos.",
        weights: { fraternidade: 3, acolhimento: 2, espiritualidade: 2 }
      },
      {
        text: "Quero servir com alegria, mesmo nas pequenas tarefas.",
        weights: { servico: 3, perseveranca: 2, espiritualidade: 2 }
      },
      {
        text: "Quero crescer espiritualmente e descobrir cada vez mais meu chamado.",
        weights: { espiritualidade: 3, sabedoria: 2, missao: 2 }
      }
    ]
  }

];

/* =======================================================
   5. PROGRESS_MESSAGES
   Exibidas acima da pergunta conforme o avanço do quiz.
======================================================= */
const PROGRESS_MESSAGES = [
  { until: 0.15, text: "Estamos conhecendo sua caminhada…" },
  { until: 0.4,  text: "Cada resposta revela um pouco mais da sua missão…" },
  { until: 0.7,  text: "Discernindo seus dons…" },
  { until: 0.95, text: "Quase lá…" },
  { until: 1.01, text: "Preparando sua designação…" }
];

/* =======================================================
   6. LOADING_MESSAGES
   Exibidas durante a tela de carregamento final.
======================================================= */
const LOADING_MESSAGES = [
  "Discernindo sua caminhada…",
  "Analisando seus dons…",
  "Identificando a Casa preparada para você…",
  "Preparando sua revelação…"
];

/* =======================================================
   7. SVG HELPERS
   Ícones das 3 Casas, usados como placeholder caso a imagem
   real de /images/houses/ não exista ainda. Todos seguem o
   mesmo brasão de fundo (shieldWrap) e o mesmo viewBox, para
   manter consistência visual entre as Casas.
======================================================= */
function shieldWrap(inner) {
  return `<svg viewBox="0 0 160 190" xmlns="http://www.w3.org/2000/svg">
    <path d="M80 6 L146 34 V96 C146 138 116 166 80 184 C44 166 14 138 14 96 V34 Z" fill="#1a1424" stroke="#C9A24B" stroke-width="2.5"/>
    ${inner}
  </svg>`;
}

function eagleSVG() {
  return shieldWrap(`<path d="M80 55 L100 90 L80 130 L60 90 Z" fill="#C9A24B"/>
    <path d="M40 85 C55 75 65 78 80 90 C95 78 105 75 120 85 C105 100 95 100 80 92 C65 100 55 100 40 85 Z" fill="#E4C878" opacity="0.85"/>`);
}

function treeSVG() {
  return shieldWrap(`<path d="M80 150 V95" stroke="#5FAF65" stroke-width="4" stroke-linecap="round"/>
    <path d="M80 150 C68 150 60 158 54 168" stroke="#5FAF65" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M80 150 C92 150 100 158 106 168" stroke="#5FAF65" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="80" cy="70" r="30" fill="#5FAF65" opacity="0.9"/>
    <circle cx="55" cy="88" r="18" fill="#5FAF65" opacity="0.75"/>
    <circle cx="105" cy="88" r="18" fill="#5FAF65" opacity="0.75"/>`);
}

function wheatSVG() {
  return shieldWrap(`<line x1="80" y1="55" x2="80" y2="140" stroke="#C9A24B" stroke-width="3"/>
    <g fill="#C9A24B">
      <ellipse cx="68" cy="70" rx="7" ry="11"/><ellipse cx="92" cy="70" rx="7" ry="11"/>
      <ellipse cx="68" cy="92" rx="7" ry="11"/><ellipse cx="92" cy="92" rx="7" ry="11"/>
      <ellipse cx="68" cy="114" rx="7" ry="11"/><ellipse cx="92" cy="114" rx="7" ry="11"/>
      <circle cx="80" cy="50" r="7"/>
    </g>`);
}