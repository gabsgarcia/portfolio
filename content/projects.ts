// Every project in the portfolio lives here.
// To add one: copy an entry, fill both languages, and pick a cover
// (or add a new one in components/Cover.tsx). Projects with `caseStudy`
// get their own page; the others link straight to the site or the code.

import type { Lang } from "@/lib/i18n";

type T = Record<Lang, string>;

export type CoverKind = "rongalong" | "kissa" | "prumo" | "players";

export type Project = {
  slug: string;
  title: string;
  tag: T;
  summary: T;
  stack: string[];
  cover: CoverKind;
  live?: string;
  code?: string;
  caseStudy?: {
    lead: T;
    /** One line on what Gabi did, shown under the lead. */
    role: T;
    /** Desktop + phone picture shown at the top instead of the drawn cover.
     *  Files live in public/cases/<slug>/: vitrine.webp and vitrine-en.webp. */
    showcase?: { alt: T };
    /** Short muted loops, public/cases/<slug>/<name>(-en).mp4 + .webm + -poster.webp.
     *  Keep each under ~1 MB and 5 to 10 seconds.
     *  device "panel" = a tall widget (no phone bezel). aspect = the video's own "w / h" when it isn't 16 / 10.
     *  oneVersion = the same file for both languages (no -en copy), e.g. recordings of a Portuguese UI. */
    clips?: { name: string; device: "desktop" | "phone" | "panel"; caption: T; aspect?: string; oneVersion?: boolean }[];
    problem: Record<Lang, string[]>;
    solution: Record<Lang, string[]>;
    decisions: Record<Lang, { name: string; text: string }[]>;
  };
};

export const projects: Project[] = [
  {
    slug: "rongalong",
    title: "RongAlong",
    tag: { pt: "Produto com IA", en: "AI product" },
    summary: {
      pt: "Fãs cantam músicas tailandesas sem saber ler tailandês: romanização e tradução linha por linha, aviso onde a IA não tem certeza e karaokê com o vídeo oficial, que a IA tenta sincronizar sozinha.",
      en: "Fans sing Thai songs without reading Thai: line-by-line romanization and translation, a warning where the AI isn't sure, and karaoke with the official video that the AI tries to sync on its own.",
    },
    stack: ["Next.js", "Supabase", "Claude API", "Gemini API", "Vercel"],
    cover: "rongalong",
    live: "https://rongalong.vercel.app",
    caseStudy: {
      lead: {
        pt: "Cante músicas tailandesas no dia em que saem, mesmo sem ler tailandês.",
        en: "Sing Thai songs the day they come out, even if you can't read Thai.",
      },
      role: {
        pt: "Produto meu, do começo ao fim: ideia, design, código, banco de dados e uso da IA.",
        en: "My own product, end to end: idea, design, code, database and the AI integration.",
      },
      showcase: {
        alt: {
          pt: "O RongAlong no computador e no celular, no modo karaokê: o vídeo oficial da música e a letra em tailandês, com a romanização acendendo em rosa e a tradução embaixo.",
          en: "RongAlong on a computer and a phone, in karaoke mode: the song's official video and the Thai lyrics, with the romanization lighting up in pink and the translation below.",
        },
      },
      clips: [
        { name: "romanizar", device: "desktop", aspect: "960 / 790", oneVersion: true, caption: { pt: "A fã pede a romanização e, uns 30 segundos depois (cortados aqui), cada verso volta romanizado e traduzido. O verso incerto vem marcado \"IA em dúvida\".", en: "The fan asks for the romanization and, about 30 seconds later (cut here), every line comes back romanized and translated. The uncertain line is flagged \"AI unsure\". Interface in Portuguese." } },
        { name: "celular", device: "phone", aspect: "540 / 1050", oneVersion: true, caption: { pt: "O modo karaokê no celular, com o vídeo oficial: cada sílaba acende no ritmo, com a tradução embaixo. Interface em inglês.", en: "Karaoke mode on a phone, with the official video: each syllable lights up on the beat, with the translation below." } },
      ],
      problem: {
        pt: [
          "Fãs latinos e europeus de séries e música tailandesa querem cantar as trilhas, mas não leem o alfabeto tailandês. Ficam presos a imitar o som de ouvido, numa língua muito diferente da sua.",
          "Romanizações feitas por fãs existem para as músicas mais famosas, demoram a sair e quase nunca dizem onde podem estar erradas.",
        ],
        en: [
          "Latin American and European fans of Thai series and music want to sing the soundtracks, but can't read the Thai alphabet. They end up copying the sound by ear, in a language very different from their own.",
          "Fan-made romanizations exist for the biggest hits, take a while to appear and rarely say where they might be wrong.",
        ],
      },
      solution: {
        pt: [
          "A fã cola a letra em tailandês. O app limpa a colagem, e a IA devolve cada linha com a romanização para cantar, a tradução e um nível de confiança.",
          "Linhas incertas aparecem com o aviso \"IA em dúvida\" e as palavras duvidosas destacadas. A fã corrige a linha, e cada correção fica salva no histórico.",
          "No modo karaokê, a fã cola o link do vídeo oficial do YouTube, que fica salvo com a música. O Gemini assiste ao vídeo e dá um primeiro palpite de quando cada linha começa. Se o palpite errar, ela ajusta a linha com Antes / Depois ou sincroniza tocando no ritmo, e os tempos ficam salvos para qualquer aparelho.",
          "A interface é em português e inglês, a tradução da letra também, e quem só quer conhecer pode entrar como visitante, sem criar conta, com uma música de demonstração pronta para cantar.",
        ],
        en: [
          "A fan pastes the Thai lyrics. The app cleans the paste, and the AI returns each line with a romanization to sing, a translation and a confidence level.",
          "Uncertain lines get an \"AI unsure\" warning with the doubtful words highlighted. The fan fixes the line, and every correction is kept in the history.",
          "In karaoke mode, the fan pastes the official YouTube link, which is saved with the song. Gemini watches the video and makes a first guess of when each line starts. If the guess is off, the fan nudges a line with Earlier / Later or syncs by tapping along, and the timings are saved for any device.",
          "The interface is in Portuguese and English, so is the lyric translation, and anyone who just wants a look can come in as a guest, no account needed, with a demo song ready to sing.",
        ],
      },
      decisions: {
        pt: [
          { name: "A IA diz quando não tem certeza", text: "O pior erro é uma romanização errada com cara de certa. Por isso cada linha traz um nível de confiança, e a correção pela fã é central no produto." },
          { name: "Guardrails antes de salvar", text: "A resposta da IA é conferida antes de entrar no banco, linhas repetidas vão uma vez só e linhas em inglês nem passam pela IA. Custo: cerca de US$ 0,08 por música." },
          { name: "Uma convenção própria de romanização", text: "\"RTGS para cantar\": vogais longas dobradas, hífen entre sílabas, sem marcas de tom, porque a melodia decide." },
          { name: "A IA chuta, a fã decide", text: "Antes de construir, testei o palpite do Gemini contra a minha própria sincronia por toque. Ele roda em segundo plano, com um modelo reserva se o primeiro estiver ocupado, lê o vídeo pelo link público sem baixar o áudio e é só um ponto de partida: a fã sempre pode corrigir." },
          { name: "Visitante com limites", text: "Recrutadores e curiosos testam sem cadastro, com login anônimo do Supabase. Visitantes têm até 3 músicas e não usam o palpite automático, para o custo de IA não fugir do controle." },
          { name: "Direito autoral e privacidade", text: "Sem catálogo público de letras. Cada fã vê só as próprias músicas, garantido por Row Level Security no banco." },
          { name: "Acessibilidade desde o início", text: "Idioma declarado em cada camada, aviso com ícone e texto, tailandês com no mínimo 18px e contraste conferido por script." },
        ],
        en: [
          { name: "The AI says when it isn't sure", text: "The worst failure is a wrong romanization that looks right. So every line carries a confidence level, and fan corrections are central to the product." },
          { name: "Guardrails before saving", text: "The AI's answer is checked before it reaches the database, repeated lines go once, and English-only lines skip the AI. Cost: about US$0.08 per song." },
          { name: "Its own romanization convention", text: "\"RTGS for singing\": doubled long vowels, hyphens between syllables, no tone marks, because the melody decides." },
          { name: "The AI guesses, the fan decides", text: "Before building it, I tested Gemini's guess against my own tap-to-sync. It runs in the background, with a backup model when the first one is busy, reads the video from its public link without downloading the audio, and is only a starting point: the fan can always fix it." },
          { name: "Guests with limits", text: "Recruiters and the curious can try it without signing up, through Supabase anonymous sign-in. Guests get up to 3 songs and no automatic guess, so AI costs stay under control." },
          { name: "Copyright and privacy", text: "No public lyrics catalogue. Each fan only sees their own songs, enforced by Row Level Security in the database." },
          { name: "Accessible from day one", text: "Language declared on every layer, warnings with icon and text, Thai at 18px minimum and contrast checked by a script." },
        ],
      },
    },
  },
  {
    slug: "kissa",
    title: "Kissa",
    tag: { pt: "Landing page", en: "Landing page" },
    summary: {
      pt: "Site de um café japonês de bairro, fictício, na Vila Mariana: cardápio na página, horário, como chegar e pedido pelo iFood, com identidade visual própria.",
      en: "Website for a fictional Japanese neighbourhood café in São Paulo: menu on the page, hours, directions and iFood ordering, with its own visual identity.",
    },
    stack: ["Next.js", "CSS", "Vercel"],
    cover: "kissa",
    live: "/demos/kissa",
    code: "https://github.com/gabsgarcia/portfolio/tree/main/components/kissa",
    caseStudy: {
      lead: {
        pt: "Um café de bairro com cara de lugar de verdade, não de template.",
        en: "A neighbourhood café that looks like a real place, not a template.",
      },
      role: {
        pt: "Tudo, do conceito ao site no ar: identidade visual, textos, fotos feitas com IA e código.",
        en: "Everything from concept to launch: visual identity, copy, AI-made photos and code.",
      },
      showcase: {
        alt: {
          pt: "O site do Kissa no computador e no celular: o nome Kissa em verde matcha, o carimbo vermelho 喫茶 e a foto de um matcha latte na janela.",
          en: "The Kissa site on a computer and a phone: the name Kissa in matcha green, the red 喫茶 stamp and a photo of a matcha latte by the window.",
        },
      },
      clips: [
        { name: "folhas", device: "desktop", caption: { pt: "A sombra de folhas balança devagar sobre a foto do topo.", en: "A leaf shadow sways slowly over the top photo." } },
        { name: "cardapio", device: "phone", caption: { pt: "O cardápio no celular, com o botão do iFood sempre à mão.", en: "The menu on a phone, with the iFood button always within reach." } },
      ],
      problem: {
        pt: [
          "Os sites de cafeteria costumam ter os mesmos problemas: o cardápio é um PDF pesado e desatualizado, o horário não aparece na página inicial e o visual é o mesmo bege com caramelo de sempre.",
          "O Kissa é um café fictício, criado para mostrar o que eu entrego para um pequeno negócio de comida. Ele é um kissaten, o café de bairro japonês, com dois públicos: jovens que amam cultura japonesa e as famílias nikkeis da região, que reparam se algo é falso.",
        ],
        en: [
          "Café websites tend to share the same problems: the menu is a heavy, outdated PDF, the opening hours aren't on the home page, and the look is the same beige and caramel as everyone else's.",
          "Kissa is a fictional café, made to show what I deliver for a small food business. It is a kissaten, the Japanese neighbourhood café, with two audiences: young fans of Japanese culture and the local Japanese-Brazilian families, who notice when something is fake.",
        ],
      },
      solution: {
        pt: [
          "Uma página só, com o que o cliente procura: cardápio, horário com o dia de hoje marcado, \"aberto agora\" no horário de São Paulo, como chegar a partir do metrô e o botão do iFood sempre à mão no celular.",
          "A identidade vem do próprio assunto: verde matcha profundo, papel cru, tinta sumi e um carimbo hanko vermelho com 喫茶. O nome japonês vem explicado logo no topo e na prévia do link, para quem não lê japonês.",
        ],
        en: [
          "One page with what customers look for: the menu, opening hours with today highlighted, \"open now\" in São Paulo time, directions from the metro and the iFood button always within reach on a phone.",
          "The identity comes from the subject: deep matcha green, raw paper, sumi ink and a red hanko stamp reading 喫茶. The Japanese name is explained right at the top and in the link preview, for people who don't read Japanese.",
        ],
      },
      decisions: {
        pt: [
          { name: "Cardápio na página, não em PDF", text: "Carrega na hora no celular, o Google consegue ler e não existe o risco de dois PDFs diferentes no ar. Cada nome japonês tem uma linha dizendo o que é." },
          { name: "Um só momento de movimento", text: "O carimbo é \"carimbado\" ao abrir e a sombra de folhas balança devagar sobre a foto. O resto fica quieto, como um kissaten. Quem pede menos movimento vê tudo parado." },
          { name: "Cultura japonesa sem caricatura", text: "Nada de sakura ou samurai. Detalhes reais: escrita vertical, carimbo hanko, cortina noren, nomes do cardápio em japonês correto." },
          { name: "Fotos de detalhe, não do salão", text: "Fotos de perto, a 45 graus, com luz de janela. Detalhes do espaço no lugar de fotos do salão inteiro, que a IA costuma errar." },
          { name: "Pronto para crescer", text: "Os botões de pedido viram links reais no site de um cliente. O próximo passo é um cardápio que o dono edita sozinho, ou um sistema de pedidos próprio, sem a comissão do iFood." },
        ],
        en: [
          { name: "Menu on the page, not a PDF", text: "It loads at once on a phone, Google can read it, and there is no risk of two different PDFs online. Every Japanese name has a line saying what it is." },
          { name: "One moment of motion", text: "The stamp is pressed onto the page as it opens and a leaf shadow sways slowly over the photo. Everything else stays still, like a kissaten. Visitors who ask for less motion see it all static." },
          { name: "Japanese culture without caricature", text: "No cherry blossoms or samurai. Real details: vertical writing, a hanko stamp, a noren curtain, menu names in correct Japanese." },
          { name: "Detail shots, not the dining room", text: "Close photos at 45 degrees in window light. Details of the space instead of wide room shots, which AI tends to get wrong." },
          { name: "Ready to grow", text: "On a client's site the order buttons become real links. The next step is a menu the owner edits alone, or an ordering system of their own, without iFood's commission." },
        ],
      },
    },
  },
  {
    slug: "prumo",
    title: "Prumo",
    tag: { pt: "Site com assistente de IA", en: "Website with an AI assistant" },
    summary: {
      pt: "Site de um estúdio de pilates clínico, fictício, em Belo Horizonte, com um assistente de IA que responde só com as informações do estúdio e passa para a recepção quando não sabe.",
      en: "Website for a fictional clinical pilates studio in Belo Horizonte, with an AI assistant that answers only from the studio's own information and hands over to reception when it doesn't know.",
    },
    stack: ["Next.js", "Claude API", "Supabase", "Vercel"],
    cover: "prumo",
    live: "/demos/prumo",
    code: "https://github.com/gabsgarcia/portfolio/tree/main/components/prumo",
    caseStudy: {
      lead: {
        pt: "Um estúdio de saúde que tira o medo da primeira aula, e um assistente que sabe quando chamar uma pessoa.",
        en: "A health studio that takes the fear out of the first class, and an assistant that knows when to call a person.",
      },
      role: {
        pt: "Tudo, do conceito ao site no ar: identidade visual, textos, a base de respostas do assistente, a integração com a IA e o código.",
        en: "Everything from concept to launch: visual identity, copy, the assistant's knowledge base, the AI integration and the code.",
      },
      showcase: {
        alt: {
          pt: "O site do Prumo no computador e no celular: o título \"Pilates para voltar a se mexer sem medo\" em azul sobre papel milimetrado e o desenho de um corpo com o fio de prumo.",
          en: "The Prumo site on a computer and a phone: the headline about getting back to moving without fear in blue on graph paper, and a drawing of a body with the plumb line.",
        },
      },
      clips: [
        { name: "primeira-aula", device: "desktop", caption: { pt: "A primeira aula passo a passo: o boneco se endireita enquanto a pessoa lê.", en: "The first class step by step: the stick figure straightens up as you read." } },
        { name: "chat", device: "panel", aspect: "474 / 800", oneVersion: true, caption: { pt: "O assistente responde sobre hérnia e oferece a avaliação. Sobre ônibus ele não tem a informação, então diz isso e passa para a recepção.", en: "The assistant answers about a herniated disc and offers the assessment. It has no bus information, so it says so and hands over to reception. Interface in Portuguese." } },
      ],
      problem: {
        pt: [
          "Quem procura pilates clínico quase sempre chega com dor, uma cirurgia recente ou uma recomendação médica, e com receio: não sabe o que vai acontecer na primeira aula nem se o corpo aguenta.",
          "A recepção de um estúdio pequeno responde as mesmas perguntas o dia todo pelo WhatsApp: se pode com hérnia, quanto custa, se aceita plano de saúde. O Prumo é um estúdio fictício, criado para mostrar o que eu entrego para clínicas e consultórios.",
        ],
        en: [
          "People looking for clinical pilates almost always arrive with pain, a recent surgery or a doctor's recommendation, and with some fear: they don't know what will happen in the first class or whether their body can take it.",
          "The front desk of a small studio answers the same questions all day on WhatsApp: can I come with a herniated disc, how much is it, do you take health plans. Prumo is a fictional studio, made to show what I deliver for clinics and practices.",
        ],
      },
      solution: {
        pt: [
          "Uma página com um objetivo só: agendar a avaliação inicial. A primeira aula é contada passo a passo, com o tempo de cada etapa, e um boneco de traço vai se endireitando enquanto a pessoa lê.",
          "O assistente responde com uma base de respostas escrita pelo estúdio, que o dono pode editar. Ele não dá diagnóstico, manda procurar um médico diante de sinais de alerta e, quando não sabe, diz isso e oferece a recepção.",
        ],
        en: [
          "One page with a single goal: booking the first assessment. The first class is told step by step, with the time each part takes, and a stick figure straightens up as the visitor reads.",
          "The assistant answers from a knowledge base written by the studio, which the owner can edit. It never diagnoses, points to a doctor when there are warning signs and, when it doesn't know, says so and offers reception.",
        ],
      },
      decisions: {
        pt: [
          { name: "Prancha de anatomia, não branco de hospital", text: "Papel milimetrado, tinta azul e um fio de prumo vermelho: a linha que o estúdio usa para avaliar a postura virou a marca. O laranja tijolo aparece só no botão de agendar." },
          { name: "Um assistente que admite quando não sabe", text: "Ele responde só com as informações do estúdio. Pergunta fora disso vira um botão para a recepção. Nenhum dado pessoal é pedido nem guardado." },
          { name: "Custo sob controle", text: "Modelo rápido e barato, a base inteira em cache, limite de perguntas por visitante e por dia, e teto de gasto na conta. O cliente sabe quanto vai pagar no mês." },
          { name: "Um só momento de movimento", text: "O fio de prumo desce ao abrir a página, e um boneco de traço, como o da ficha de avaliação, se endireita enquanto a pessoa lê a primeira aula. Quem pede menos movimento vê tudo parado." },
          { name: "Mapa só quando pedido", text: "O mapa do Google carrega só com um toque: a página fica mais leve e nada vai para o Google antes disso. O formulário tem uma armadilha invisível para robôs de spam." },
        ],
        en: [
          { name: "An anatomy plate, not hospital white", text: "Graph paper, blue ink and a red plumb line: the line the studio uses to assess posture became the brand. Brick orange appears only on the booking button." },
          { name: "An assistant that admits when it doesn't know", text: "It answers only from the studio's information. Anything else becomes a button to reception. No personal data is asked for or stored." },
          { name: "Costs under control", text: "A fast, low-cost model, the whole knowledge base cached, a daily question limit per visitor and for the whole site, and a spending cap on the account. The client knows what the month will cost." },
          { name: "One moment of motion", text: "The plumb line drops as the page opens, and a stick figure, like the one on an assessment sheet, straightens up as the visitor reads about the first class. Visitors who ask for less motion see it all static." },
          { name: "Map only when asked", text: "Google's map loads only on a tap: the page is lighter and nothing goes to Google before that. The form has an invisible trap for spam bots." },
        ],
      },
    },
  },
  {
    slug: "players4players",
    title: "Players4Players",
    tag: { pt: "Meu primeiro full-stack", en: "My first full-stack app" },
    summary: {
      pt: "Meu projeto final da Le Wagon, em 2021: um app em Rails para quem tem pouco tempo marcar partidas online com outros jogadores, com chat em tempo real. Em 2026 voltei a ele, consertei, escrevi testes e coloquei no ar.",
      en: "My Le Wagon final project, from 2021: a Rails app for busy people to schedule online games with other players, with real-time chat. In 2026 I came back to it, fixed it, added tests and put it online.",
    },
    stack: ["Ruby on Rails", "PostgreSQL", "Action Cable", "Docker", "GitHub Actions", "Render"],
    cover: "players",
    live: "https://players4players.onrender.com",
    code: "https://github.com/gabsgarcia/players4players",
    caseStudy: {
      lead: {
        pt: "Meu primeiro app full-stack, feito no fim do bootcamp e terminado anos depois.",
        en: "My first full-stack app, built at the end of bootcamp and finished years later.",
      },
      role: {
        pt: "No bootcamp, construí a maior parte do app e apresentei sozinha. Em 2026, consertei, escrevi os testes e coloquei no ar.",
        en: "At bootcamp I built most of the app and presented it alone. In 2026 I fixed it, wrote the tests and put it online.",
      },
      showcase: {
        alt: {
          pt: "O Players4Players no computador e no celular: a lista de sessões de jogos com capas e datas, e a home com o título em letras de pixel e os botões para entrar.",
          en: "Players4Players on a computer and a phone: the list of game sessions with covers and dates, and the home page with the pixel-letter title and the buttons to get in.",
        },
      },
      clips: [
        { name: "sessoes", device: "desktop", aspect: "1280 / 616", oneVersion: true, caption: { pt: "Entrar numa sessão: a pessoa escolhe o jogo, entra no grupo e manda mensagem no chat, que chega na hora para todo mundo.", en: "Joining a session: pick the game, join the group and send a message in the chat, which reaches everyone in real time." } },
        { name: "listas", device: "phone", aspect: "540 / 1080", oneVersion: true, caption: { pt: "No celular: entrar como visitante e montar uma lista de jogos com as capas.", en: "On a phone: come in as a guest and build a list of games with their covers." } },
      ],
      problem: {
        pt: [
          "Quem trabalha e estuda tem pouco tempo para jogar, e é difícil achar gente para jogar junto no mesmo horário. O Players4Players junta essas pessoas: você escolhe um jogo, marca dia e hora, e outros jogadores entram na sessão.",
          "Foi o projeto final do meu bootcamp na Le Wagon, em 2021, e o meu primeiro projeto full-stack. Começou em equipe, mas parte do time saiu no meio do caminho: construí a maior parte do app, consertei o chat para funcionar de ponta a ponta e apresentei sozinha no Demo Day.",
        ],
        en: [
          "People who work and study have little time to play, and it's hard to find others free at the same hour. Players4Players brings them together: you pick a game, set a day and time, and other players join the session.",
          "It was my final project at the Le Wagon bootcamp, in 2021, and my first full-stack project. It started as a team project, but part of the team left along the way: I built most of the app, fixed the chat so it worked end to end and presented it alone on Demo Day.",
        ],
      },
      solution: {
        pt: [
          "Uma biblioteca de jogos gratuitos vinda da API FreeToGame, com busca, filtros, listas pessoais e avaliações com estrelas. Cada jogo mostra as próximas sessões marcadas para ele.",
          "Cada sessão mostra quem criou e quem vai jogar, e tem um chat em tempo real para combinar a partida.",
          "Em 2026 voltei ao código: consertei entrar numa sessão, que nunca tinha funcionado, escrevi testes automatizados, criei um login de convidado e coloquei o app no ar. Ele roda num plano gratuito, então a primeira visita pode levar cerca de um minuto para acordar.",
        ],
        en: [
          "A library of free games from the FreeToGame API, with search, filters, personal lists and star ratings. Every game shows the upcoming sessions planned for it.",
          "Each session shows who created it and who is playing, with a real-time chat to plan the match.",
          "In 2026 I came back to the code: I fixed joining a session, which had never worked, wrote automated tests, added a guest login and put the app online. It runs on a free plan, so the first visit can take about a minute to wake up.",
        ],
      },
      decisions: {
        pt: [
          { name: "Consertar o código antigo, sem reescrever", text: "O app segue no Rails 6 da época. Em vez de recomeçar do zero, li o código, achei o que estava quebrado e consertei aos poucos, em pull requests pequenos. É o trabalho mais comum em projetos reais: manter e melhorar o que já existe." },
          { name: "Testes antes de mexer", text: "Escrevi testes para cada coisa que ia consertar. O GitHub Actions roda todos e monta a imagem Docker a cada pull request, então um conserto não quebra outra parte sem eu ver." },
          { name: "Chat em tempo real sem custo extra", text: "O chat usa Action Cable sem Redis pago, o que basta para um servidor só. Docker no Render, banco Postgres no Neon e imagens no Cloudinary, tudo em planos gratuitos." },
          { name: "Entrar sem criar conta", text: "Quem chega pelo portfólio só quer olhar. O botão \"Explore as guest\" entra numa conta de demonstração com sessões, conversas e avaliações de exemplo." },
          { name: "O visual pixel da época, mantido", text: "O fundo em pixel art animado e os títulos em fonte de fliperama são a cara do projeto. Mantive o estilo e arrumei só o que atrapalhava o uso, como estrelas de avaliação que funcionam pelo teclado." },
        ],
        en: [
          { name: "Fixing old code instead of rewriting it", text: "The app still runs the Rails 6 of its time. Instead of starting over, I read the code, found what was broken and fixed it step by step, in small pull requests. That is the most common work on real projects: keeping what exists running and making it better." },
          { name: "Tests before changes", text: "I wrote tests for each thing I was about to fix. GitHub Actions runs them all and builds the Docker image on every pull request, so a fix can't quietly break something else." },
          { name: "Real-time chat at no extra cost", text: "The chat uses Action Cable without a paid Redis, which is enough for a single server. Docker on Render, Postgres on Neon and images on Cloudinary, all on free plans." },
          { name: "Look around without signing up", text: "Visitors coming from my portfolio just want to look. The \"Explore as guest\" button opens a demo account with sample sessions, chats and reviews." },
          { name: "The original pixel look, kept", text: "The animated pixel-art background and arcade-font headings are the project's personality. I kept the style and only fixed what got in the way, like star ratings that work from the keyboard." },
        ],
      },
    },
  },
];

/** A live link on this site gets the /en prefix in English; outside links stay as they are. */
export function liveHref(project: Project, lang: Lang) {
  const live = project.live;
  if (!live || !live.startsWith("/")) return live;
  return lang === "en" ? `/en${live}` : live;
}

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
