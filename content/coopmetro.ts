// Coopmetro concept: an unsolicited redesign of the home page of a real cooperative
// (Coopmetro, transport cooperative in Belo Horizonte), made to pitch the work.
// It is NOT their official site: the page says so at the top and is kept out of search
// engines and out of the portfolio listings until Coopmetro agrees to show it.
//
// Every fact here comes from their public site (coopmetro.com.br) or Instagram, read on
// 2026-11-30. Nothing is invented: when the chat doesn't know, it sends to a person.

export const coopPath = "/demos/coopmetro";
export const officialSite = "https://coopmetro.com.br/site/";

export type KnowledgeEntry = { topic: string; question: string; answer: string };

export const knowledge: KnowledgeEntry[] = [
  {
    topic: "quem somos",
    question: "O que é a Coopmetro?",
    answer:
      "Uma cooperativa de transporte e logística com sede em Belo Horizonte e atuação nacional. Começou em 1999, quando 22 transportadores se uniram para competir formalmente no mercado e eliminar intermediários. Hoje mais de 5.000 famílias estão envolvidas. A Coopmetro se apresenta como a maior cooperativa de transporte do Brasil.",
  },
  {
    topic: "contato",
    question: "Onde fica e como falo com a Coopmetro?",
    answer:
      "A sede administrativa fica na Av. Del Rey, 111, 3º andar, Alto Caiçaras, Belo Horizonte (MG), CEP 30775-240. Telefone e WhatsApp da central: (31) 3408-8300. O site também lista a central e as filiais, os pontos de apoio e os postos de abastecimento.",
  },
  {
    topic: "cooperar",
    question: "Como faço para me tornar cooperado?",
    answer:
      "O primeiro passo é o pré-cadastro no site (página Quero me cooperar). Ele pede o estado, a categoria da sua CNH e os dados do veículo: marca, tipo, modelo, tipo de carga e tipo de carroceria. Depois a equipe da Coopmetro entra em contato. Requisitos, documentos e valores são confirmados com a equipe.",
  },
  {
    topic: "cooperar",
    question: "Quais veículos e cargas aparecem no pré-cadastro?",
    answer:
      "Tipos de veículo no formulário: caminhão 3/4, toco, truck e bitruck. Tipos de carga: seca, refrigerada e tanque. Carrocerias: aberta, fechada/baú, graneleira e porta-contêiner. Estar na lista não garante a entrada: a equipe avalia cada caso. Ano do veículo e outras exigências a equipe confirma.",
  },
  {
    topic: "benefícios",
    question: "Quais as vantagens de ser cooperado?",
    answer:
      "A Coopmetro divulga estes benefícios: busca de maior rentabilidade para o transportador, descontos em produtos e seguros, abastecimento com desconto em postos, pontos de apoio na estrada e o PAV, programa de renovação de frota. Valores e condições de cada benefício a equipe explica.",
  },
  {
    topic: "PAV",
    question: "O que é o PAV?",
    answer:
      "PAV é o Programa de Renovação de Frotas. O cooperado aluga um veículo novo com opção de compra depois de um período determinado. É feito em intercooperação com instituições financeiras e fornecedores e inclui treinamentos, capacitação financeira e suporte técnico. Condições, prazos e quem pode entrar a equipe informa.",
  },
  {
    topic: "serviços",
    question: "Quais serviços de transporte a Coopmetro oferece?",
    answer:
      "Transporte de carga seca e de carga refrigerada, e-commerce com frota dedicada, coleta e transporte de leite in natura e de amostras de qualidade do leite, distribuição fracionada e venda direta, delivery e cross docking. A atuação é nacional.",
  },
  {
    topic: "cotação",
    question: "Como peço uma cotação de frete?",
    answer:
      "Pelo formulário da página Seja nosso cliente ou falando direto com o setor comercial pelo WhatsApp. Preço, prazo e disponibilidade dependem da carga e da rota, por isso só o comercial informa.",
  },
  {
    topic: "cooperado",
    question: "Já sou cooperado. Onde acesso meus dados?",
    answer:
      "No portal: botão Meu portal, no topo do site. Ele tem a Área do Cooperado e a Área do Colaborador. Para problemas de acesso, fale com a central.",
  },
  {
    topic: "trabalhe conosco",
    question: "Como trabalhar na Coopmetro (CLT, escritório)?",
    answer: "As vagas ficam na página Trabalhe Conosco, que leva ao sistema de vagas da Coopmetro.",
  },
  {
    topic: "fornecedor",
    question: "Quero ser fornecedor da Coopmetro.",
    answer: "Existe um cadastro próprio para fornecedores, em Seja nosso parceiro, Seja nosso fornecedor. A política de suprimentos também está publicada no site.",
  },
  {
    topic: "ESG",
    question: "A Coopmetro tem ações de sustentabilidade?",
    answer:
      "Sim. Tem gestão socioambiental e página de ESG, conquistou o Selo Prata no Programa Brasileiro GHG Protocol (inventário de emissões) e participou da COP31, em Antália, na Turquia. O PAV também ajuda a reduzir emissões com caminhões mais novos.",
  },
];

/** The knowledge as plain text for the system prompt, one block per entry. */
export function knowledgeText(entries: KnowledgeEntry[]) {
  return entries.map((e) => `<entrada tema="${e.topic}">\nPergunta: ${e.question}\nResposta: ${e.answer}\n</entrada>`).join("\n\n");
}

/** Three real recent headlines from their news page, to show the page keeps their content. */
export const news = [
  { date: "09/11/2026", title: "Coopmetro marca presença na FENATRAN 2026" },
  { date: "07/11/2026", title: "Coopmetro participa do 3º Workshop do Transporte e fortalece o debate sobre o futuro do setor" },
  { date: "05/11/2026", title: "Coopmetro recebe representantes da Unidas na sede administrativa" },
];
