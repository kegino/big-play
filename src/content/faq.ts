export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    "q": "O que vem incluído na assinatura do Big Play?",
    "a": "O Big Play reúne canais ao vivo, esportes, filmes, séries, programação infantil e conteúdos legendados/dublados em 4K, Full HD, HD e SD em uma interface simples para toda a casa."
  },
  {
    "q": "Como solicito o teste grátis do Big Play?",
    "a": "Clique em qualquer botão de teste para falar no WhatsApp. Liberamos 4 horas de acesso completo, sem cartão de crédito, para você avaliar com calma na sua TV."
  },
  {
    "q": "O Big Play funciona em TVs antigas com TV Box ou Fire Stick?",
    "a": "Funciona perfeitamente. Basta conectar seu TV Box, Fire TV Stick ou Chromecast na entrada HDMI e instalar o app indicado pela nossa equipe."
  },
  {
    "q": "Preciso assinar contrato longo no Big Play?",
    "a": "Não. Você escolhe entre mensal, trimestral, semestral ou anual sem fidelidade e só renova se quiser continuar."
  },
  {
    "q": "Posso assistir futebol, filmes e desenhos no mesmo plano?",
    "a": "Sim, todos os planos do Big Play dão acesso ao catálogo completo, incluindo canais esportivos, filmes sob demanda, séries e seção infantil."
  },
  {
    "q": "Como recebo suporte se tiver dificuldade na instalação?",
    "a": "Nosso atendimento no WhatsApp funciona todos os dias e acompanha a configuração até a grade carregar normalmente na sua tela."
  }
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  ...[
  {
    "q": "Quantas telas vêm no plano padrão do Big Play?",
    "a": "Os planos promocionais já contam com 2 telas simultâneas para a família assistir junta."
  },
  {
    "q": "A renovação apaga meus filmes e séries salvos?",
    "a": "Não. Ao renovar pelo WhatsApp antes do vencimento, seu login e lista de favoritos continuam exatamente como estavam."
  }
]
];
