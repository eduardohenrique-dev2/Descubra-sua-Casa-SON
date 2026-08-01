/* =========================================================
   QUIZ-DATA.JS
   Conteúdo do quiz: casas, perguntas, pesos e mensagens.
   Edite este arquivo livremente sem tocar na lógica em app.js.
   ========================================================= */

/* ---------------------------------------------------------
   1) PERFIL IDEAL DE CADA CASA
   Cada casa é descrita como um vetor de 7 características,
   de 0 (não representa) a 5 (representa totalmente).
   O algoritmo compara o vetor do jovem com estes perfis
   usando similaridade de cosseno (ver app.js -> computeResult).
--------------------------------------------------------- */
const TRAITS = [
    "lideranca",
    "servico",
    "perseveranca",
    "espiritualidade",
    "comunicacao",
    "iniciativa",
    "missao",
    "fraternidade",
    "acolhimento",
    "sabedoria"
];

const HOUSE_PROFILES = {

    aguia: {
        lideranca: 5,
        servico: 2,
        perseveranca: 3,
        espiritualidade: 3,
        comunicacao: 5,
        iniciativa: 5,
        missao: 5,
        fraternidade: 2,
        acolhimento: 2,
        sabedoria: 3
    },

    arvore: {
        lideranca: 2,
        servico: 4,
        perseveranca: 5,
        espiritualidade: 5,
        comunicacao: 3,
        iniciativa: 2,
        missao: 3,
        fraternidade: 5,
        acolhimento: 5,
        sabedoria: 5
    },

    grao: {
        lideranca: 1,
        servico: 5,
        perseveranca: 5,
        espiritualidade: 4,
        comunicacao: 2,
        iniciativa: 2,
        missao: 4,
        fraternidade: 4,
        acolhimento: 3,
        sabedoria: 3
    }

};


/* ---------------------------------------------------------
   2) CONTEÚDO DE CADA CASA
--------------------------------------------------------- */
const HOUSES = {
  aguia: {
    name: 'Casa Águia',
    tagline: 'Visão que conduz',
    color: '#C9A24B',
    description: 'Você nasceu para inspirar, liderar e enxergar além. Como a águia, Deus o chama a voar alto na fé e conduzir outros pelo exemplo.',
    verse: '"Mas os que esperam no Senhor renovam as suas forças e voam alto como águias."',
    verseRef: 'Isaías 40:31',
    whyFit: 'Suas respostas revelam alguém que naturalmente enxerga o próximo passo antes dos outros, que se comunica com clareza e que não teme tomar a frente quando é preciso decidir e agir.',
    whatYouWillLive: [
      'Formação em liderança e discernimento vocacional',
      'Oportunidades reais de conduzir projetos e pequenos grupos',
      'Acompanhamento espiritual para lapidar sua visão a serviço da missão'
    ],
    nextSteps: [
      'Você receberá o convite para o grupo da Casa Águia',
      'Um líder da Casa vai te chamar para uma conversa de boas-vindas',
      'No próximo encontro, você já poderá participar como membro'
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

    verseRef:
      "Jeremias 17:7-8",

    whyFit:
      "Suas respostas revelam alguém que cresce de forma constante, valoriza relacionamentos profundos, persevera na caminhada e inspira segurança para quem está ao seu redor.",

    whatYouWillLive: [
      "Formação espiritual contínua",
      "Vida fraterna profunda",
      "Crescimento na oração",
      "Missão vivida com constância"
    ],

    nextSteps: [
      "Você será acolhido pela liderança da Casa Árvore da Vida.",
      "Receberá informações sobre o próximo encontro.",
      "Começará sua caminhada junto à sua nova família."
    ],

    placeholderSvg: treeSVG
},
  grao: {
    name: 'Casa Grão de Trigo',
    tagline: 'Serviço que floresce',
    color: '#B7C79E',
    description: 'Você nasceu para servir em silêncio e florescer onde é plantado. Como o grão que morre para dar fruto, sua entrega gera vida em quem está ao seu redor.',
    verse: '"Se o grão de trigo não cair na terra e morrer, fica ele só; mas, se morrer, dá muito fruto."',
    verseRef: 'João 12:24',
    whyFit: 'Suas respostas mostram alguém que ajuda sem precisar ser notado, que se doa nas pequenas coisas e que encontra em Deus a força para servir mesmo quando ninguém está olhando.',
    whatYouWillLive: [
      'Experiências práticas de serviço dentro e fora do grupo',
      'Uma comunidade que valoriza cada gesto discreto de cuidado',
      'Crescimento espiritual através da entrega e da humildade'
    ],
    nextSteps: [
      'Você receberá o convite para o grupo da Casa Grão de Trigo',
      'Um líder da Casa vai te chamar para uma conversa de boas-vindas',
      'No próximo encontro, você já poderá participar como membro'
    ],
    placeholderSvg: wheatSVG
  },
   
    nextSteps: [
      'Você receberá o convite para o grupo da Casa Cruz',
      'Um líder da Casa vai te chamar para uma conversa de boas-vindas',
      'No próximo encontro, você já poderá participar como membro'
    ],
    placeholderSvg: crossSVG
  }
        

/* ---------------------------------------------------------
   3) PERGUNTAS
   12 perguntas de discernimento. Cada alternativa distribui
   pontos entre 1 e 3 traits (não aponta a casa diretamente),
   tornando o resultado menos óbvio e mais fiel ao perfil real.
--------------------------------------------------------- */
const QUESTIONS = [
  {
    text: 'Quando você entra em um ambiente novo, o que costuma acontecer primeiro?',
    options: [
      { text: 'As pessoas começam a perguntar sua opinião sobre o que fazer.', weights: { lideranca: 3, comunicacao: 2 } },
      { text: 'Você repara em quem está sozinho e se aproxima.', weights: { servico: 3, espiritualidade: 1 } },
      { text: 'Você observa tudo com calma antes de agir.', weights: { perseveranca: 2, espiritualidade: 2 } }
    ]
  },
  {
    text: 'O que mais te incomoda diante de uma tarefa mal feita?',
    options: [
      { text: 'Saber que o resultado poderia ser melhor se alguém tivesse tomado a frente.', weights: { lideranca: 3, iniciativa: 2 } },
      { text: 'Saber que alguém vai sofrer com isso depois.', weights: { servico: 3, espiritualidade: 1 } },
      { text: 'Saber que desistiram antes da hora.', weights: { perseveranca: 3, missao: 1 } }
    ]
  },
  {
    text: 'Numa correria de última hora, qual costuma ser o seu impulso?',
    options: [
      { text: 'Tomar decisões rápidas para reorganizar tudo.', weights: { lideranca: 2, iniciativa: 3 } },
      { text: 'Fazer, em silêncio, o que for necessário para resolver.', weights: { servico: 3, iniciativa: 1 } },
      { text: 'Manter a calma e sustentar o ânimo dos outros.', weights: { perseveranca: 3, comunicacao: 1 } }
    ]
  },
  {
    text: 'O que te dá mais satisfação depois de um dia cheio?',
    options: [
      { text: 'Perceber que seu direcionamento fez diferença.', weights: { lideranca: 2, missao: 2 } },
      { text: 'Saber que ajudou alguém sem que ninguém percebesse.', weights: { servico: 3, espiritualidade: 2 } },
      { text: 'Saber que não desistiu, mesmo cansado(a).', weights: { perseveranca: 3 } }
    ]
  },
  {
    text: 'Se pudesse escolher uma forma de servir a Deus hoje, qual escolheria?',
    options: [
      { text: 'Anunciar a Palavra com ousadia para muitos.', weights: { comunicacao: 3, missao: 2 } },
      { text: 'Cuidar de alguém que ninguém mais cuida.', weights: { servico: 3, espiritualidade: 1 } },
      { text: 'Oferecer meu cansaço e continuar firme na fé.', weights: { perseveranca: 3, espiritualidade: 2 } }
    ]
  },
  {
    text: 'Quando alguém discorda de você dentro de um grupo, você costuma...',
    options: [
      { text: 'Argumentar com convicção até ser ouvido(a).', weights: { comunicacao: 3, lideranca: 1 } },
      { text: 'Ceder facilmente para manter a paz entre todos.', weights: { servico: 2, espiritualidade: 1 } },
      { text: 'Manter sua posição com calma, sem entrar em conflito.', weights: { perseveranca: 2, comunicacao: 1 } }
    ]
  },
  {
    text: 'O que as pessoas mais costumam pedir de você?',
    options: [
      { text: 'Que tome a frente de um projeto ou decisão.', weights: { lideranca: 3, iniciativa: 2 } },
      { text: 'Que ajude com algo prático, de confiança.', weights: { servico: 3 } },
      { text: 'Que dê um conselho ou uma palavra de ânimo.', weights: { comunicacao: 2, espiritualidade: 2 } }
    ]
  },
  {
    text: 'Numa oração silenciosa, o que mais aparece na sua mente?',
    options: [
      { text: 'Pessoas que você precisa guiar ou ajudar a decidir algo.', weights: { lideranca: 2, missao: 2 } },
      { text: 'Pessoas que sofrem em silêncio, longe dos olhos dos outros.', weights: { servico: 2, espiritualidade: 3 } },
      { text: 'Um pedido de força para continuar mais um dia.', weights: { perseveranca: 3, espiritualidade: 2 } }
    ]
  },
  {
    text: 'Se pudesse escolher uma missão de um mês, qual toparia primeiro?',
    options: [
      { text: 'Organizar e liderar um grande evento do zero.', weights: { lideranca: 3, iniciativa: 3 } },
      { text: 'Cuidar dos bastidores para que tudo funcione bem.', weights: { servico: 3, iniciativa: 1 } },
      { text: 'Visitar e acompanhar pessoas em dificuldade toda semana.', weights: { perseveranca: 2, espiritualidade: 2, servico: 1 } }
    ]
  },
  {
    text: 'Qual frase soa mais como você?',
    options: [
      { text: '"Eu costumo enxergar o caminho antes dos outros."', weights: { lideranca: 3, missao: 1 } },
      { text: '"Eu faço o que precisa ser feito, mesmo quando ninguém vê."', weights: { servico: 3 } },
      { text: '"Eu não solto a mão de quem está comigo."', weights: { perseveranca: 3, missao: 1 } }
    ]
  },
  {
    text: 'O que te faz sentir mais vivo(a)?',
    options: [
      { text: 'Conduzir uma conversa importante ou falar para um grupo.', weights: { comunicacao: 3, lideranca: 1 } },
      { text: 'Um momento simples e verdadeiro de ajuda a alguém.', weights: { servico: 2, espiritualidade: 2 } },
      { text: 'Superar algo que parecia impossível.', weights: { perseveranca: 3, iniciativa: 1 } }
    ]
  },
  {
    text: 'Se Deus te chamasse agora para uma tarefa, você imagina que seria...',
    options: [
      { text: 'Liderar algo novo, do início ao fim.', weights: { lideranca: 3, missao: 2 } },
      { text: 'Servir de forma simples e constante, sem alarde.', weights: { servico: 3, missao: 1 } },
      { text: 'Perseverar numa luta longa, ao lado de alguém.', weights: { perseveranca: 3, missao: 2 } }
    ]
  }
];

/* ---------------------------------------------------------
   4) MENSAGENS DE PROGRESSO
   Exibidas acima da pergunta conforme o avanço do quiz.
--------------------------------------------------------- */
const PROGRESS_MESSAGES = [
  { until: 0.15, text: 'Estamos conhecendo você…' },
  { until: 0.4,  text: 'Cada resposta revela um pouco mais do seu chamado…' },
  { until: 0.7,  text: 'Estamos discernindo sua missão…' },
  { until: 0.95, text: 'Quase lá…' },
  { until: 1.01, text: 'Última pergunta…' }
];

/* Mensagens exibidas durante a tela de carregamento final */
const LOADING_MESSAGES = [
  'Discernindo sua missão…',
  'Observando seus dons…',
  'Deus está revelando o seu lugar…'
];

/* ---------------------------------------------------------
   5) ÍCONES SVG (placeholders elegantes caso a imagem real
   de /images/houses/ não exista ainda)
--------------------------------------------------------- */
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
function wheatSVG() {
  return shieldWrap(`<line x1="80" y1="55" x2="80" y2="140" stroke="#C9A24B" stroke-width="3"/>
    <g fill="#C9A24B">
      <ellipse cx="68" cy="70" rx="7" ry="11"/><ellipse cx="92" cy="70" rx="7" ry="11"/>
      <ellipse cx="68" cy="92" rx="7" ry="11"/><ellipse cx="92" cy="92" rx="7" ry="11"/>
      <ellipse cx="68" cy="114" rx="7" ry="11"/><ellipse cx="92" cy="114" rx="7" ry="11"/>
      <circle cx="80" cy="50" r="7"/>
    </g>`);
}
function crossSVG() {
  return shieldWrap(`<rect x="72" y="45" width="16" height="95" rx="3" fill="#C9A24B"/>
    <rect x="48" y="75" width="64" height="16" rx="3" fill="#C9A24B"/>`);
}
