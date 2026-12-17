export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "Como funciona o Big Play em 2 telas simultâneas na mesma casa?",
    a: "Todos os planos do Big Play já liberam 2 conexões simultâneas sem custo extra. Você pode assistir ao jogo na Smart TV da sala enquanto outra pessoa vê filmes ou desenhos no quarto ou no celular.",
  },
  {
    q: "O Big Play tem conteúdo infantil com controle parental?",
    a: "Sim. O catálogo inclui dezenas de canais infantis, desenhos e animações, além de senha parental para bloquear categorias adultas (+18) na TV da família.",
  },
  {
    q: "Posso testar o Big Play grátis por 4 horas antes de assinar?",
    a: "Sim! Peça seu teste grátis de 4 horas pelo WhatsApp sem precisar cadastrar cartão de crédito. Você valida a grade de canais, filmes e séries na sua própria internet.",
  },
  {
    q: "Quais são os valores dos planos do Big Play?",
    a: "Mensal R$35, Trimestral R$100, Semestral R$170 e Anual R$300 — todos com 2 telas simultâneas e o catálogo completo de 30.000+ conteúdos.",
  },
  {
    q: "Preciso de internet muito rápida para assistir em 4K no Big Play?",
    a: "Para HD, 15 Mbps já garantem fluidez. Para rodar 4K H265 em duas telas ao mesmo tempo, recomendamos conexão de 35 Mbps ou superior.",
  },
  {
    q: "Como é feita a ativação após o pagamento?",
    a: "No checkout automático ou pelo WhatsApp, assim que o pagamento é confirmado você recebe os dados de acesso e o passo a passo para liberar em minutos.",
  },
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
