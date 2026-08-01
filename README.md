# Descubra sua Casa | SON — v2

## Estrutura do projeto

```
son-quiz/
├── index.html              → landing + quiz + captura + resultado
├── admin.html               → painel dos líderes (protegido por senha)
├── assets/
│   ├── css/styles.css       → todo o visual (identidade preto/dourado/roxo)
│   └── js/
│       ├── config.js         → ⚠️ ÚNICO arquivo que você precisa editar
│       ├── quiz-data.js      → casas, perguntas, pesos e mensagens
│       ├── local-store.js    → salva os resultados no navegador
│       ├── app.js            → navegação e lógica do quiz
│       └── admin.js          → lógica do painel
└── images/houses/           → coloque aqui aguia.png, grao.png, cruz.png (opcional)
```

## Como publicar

Não precisa de banco de dados, servidor nem chaves externas. É só:

1. Abrir `assets/js/config.js` e trocar `ADMIN_PASSWORD` pela senha que
   sua liderança vai usar, e (se já tiver) colar os links de WhatsApp de
   cada Casa em `HOUSE_LINKS`.
2. Subir a pasta inteira em qualquer host estático (Vercel, Netlify,
   GitHub Pages, Cloudflare Pages) — ou até abrir o `index.html` direto
   no navegador para testar.

## Como os dados são guardados agora

Os resultados de cada jovem (nome, telefone, instagram, casa, respostas)
são salvos com `localStorage`, direto no navegador — **sem Supabase, sem
chaves de API, sem erros de configuração externa**.

**Importante entender a limitação**: como é armazenamento local, os dados
só ficam disponíveis *no mesmo navegador/dispositivo* em que o quiz foi
respondido. Isso funciona muito bem se:
- vocês aplicam o quiz num tablet/notebook fixo (ex: na recepção de um
  encontro), e consultam o painel `admin.html` nesse mesmo aparelho; ou
- o objetivo principal é a experiência do jovem, e a coleta de dados é um
  extra local.

Se cada jovem responde no próprio celular e vocês precisam ver tudo
centralizado num só painel, será necessário voltar a usar um banco de
dados real (Supabase, Firebase, Google Sheets via API, etc.). Posso
implementar isso quando fizer sentido para o formato de aplicação de
vocês — é só avisar.

## O que foi melhorado (resumo)

### Experiência e UX
- Preloader elegante, halos de luz sutis na tela inicial, microinterações
  em botões, transições cinematográficas entre telas.
- Botão de **voltar** durante o quiz, mensagens de progresso dinâmicas
  ("Estamos conhecendo você…", "Quase lá…"), leitura de tela (`aria-live`).
- Tela de carregamento com mensagens alternadas antes de revelar o escudo.

### Perguntas e algoritmo
- 12 perguntas de discernimento real (no lugar das 10 antigas, óbvias):
  cada alternativa distribui pesos entre **7 características** (liderança,
  serviço, perseverança, espiritualidade, comunicação, iniciativa, missão)
  em vez de apontar direto para uma Casa.
- Resultado calculado por **similaridade de cosseno** entre o perfil do
  jovem e o perfil ideal de cada Casa (`HOUSE_PROFILES` em `quiz-data.js`).

### Resultado
- Escudo, nome, versículo, descrição, **"Por que esta Casa combina com
  você"**, **"O que você viverá nesta Casa"**, **"Próximos passos"**.
- Botões **Entrar na Casa**, **Compartilhar resultado** (Web Share API com
  fallback de copiar link) e **Refazer o teste**.

### Captura de dados
- Nome, telefone (com máscara automática) e Instagram (opcional), com
  validação inline, salvos localmente ao final do quiz.

### Painel administrativo (`admin.html`)
- Protegido por senha (`ADMIN_PASSWORD` em `config.js`).
- Mostra: total de testes, novos jovens (7 dias), taxa de conclusão, casa
  mais escolhida, distribuição visual por Casa e tabela dos últimos jovens
  — tudo lido do armazenamento local do navegador.

### Performance, SEO e acessibilidade
- Código modularizado (HTML / CSS / JS separados), sem dependências
  externas de terceiros além das fontes do Google.
- Scripts com `defer`, imagens do resultado com `loading="lazy"`.
- Meta tags de SEO e Open Graph revisadas; `admin.html` marcado como
  `noindex`.
- `:focus-visible` em todos os elementos interativos, `aria-live` nas
  mensagens de progresso, `prefers-reduced-motion` respeitado.

## O que foi mantido do projeto original
- Paleta preto/dourado/roxo, tipografia Cinzel + Jost, telas de
  loading/resultado com feixe de luz e confete, geração de escudos em SVG
  como placeholder — nada foi reescrito do zero, apenas reorganizado e
  ampliado.
