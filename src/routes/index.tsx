import { createFileRoute, Link } from "@tanstack/react-router";
import { Zap, ShieldCheck, Tv, Film, Trophy, Headphones, Sparkles, ArrowRight } from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "Big Play — IPTV para a família com 2 telas e 30.000+ canais em 4K";
const DESCRIPTION =
  "Central de entretenimento da casa: canais ao vivo, filmes, séries, desenhos e futebol em 4K, em 2 telas simultâneas a partir de R$35. Teste grátis de 4 horas pelo WhatsApp.";

const BENEFITS = [
  { icon: Zap, title: "Jogo sem congelar", desc: "Servidor H265 pensado para o horário de pico, para a final não travar bem na hora do gol." },
  { icon: Tv, title: "Grade para todo mundo", desc: "Mais de 30 mil canais nacionais e internacionais, do jornal da manhã ao canal de música da madrugada." },
  { icon: Film, title: "Cinema em casa", desc: "Lançamentos dublados e legendados para a sessão de sexta-feira, renovados toda semana." },
  { icon: Trophy, title: "Esporte para reunir a turma", desc: "Brasileirão, Champions, UFC e F1 na TV da sala, com pay-per-view já incluso no plano." },
  { icon: ShieldCheck, title: "Assinatura sem susto", desc: "Pague no Pix, cartão ou boleto e receba o acesso em minutos, sem taxa escondida." },
  { icon: Headphones, title: "Ajuda de gente de verdade", desc: "Atendimento no WhatsApp todos os dias para instalar na TV da sala e no celular." },
];

const STEPS = [
  { n: "01", title: "Escolha o tamanho do plano", desc: "Mensal, trimestral, semestral ou anual — todos já vêm com 2 telas para a casa." },
  { n: "02", title: "Chame no WhatsApp", desc: "A gente confirma o pagamento e libera o acesso da família em poucos minutos." },
  { n: "03", title: "Aperte o play", desc: "Entre com seu login na Smart TV, TV Box ou celular e escolha o que assistir." },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp"
        }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: "Big Play — IPTV Premium",
            category: "Streaming IPTV",
            brand: { "@type": "Brand", name: "Big Play" },
            description: DESCRIPTION,
            image: `${SITE_URL}/og-image.webp`,
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "BRL",
              lowPrice: "35",
              highPrice: "300",
              offerCount: PLANS.length,
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
              offers: PLANS.map((p) => ({
                "@type": "Offer",
                name: `Big Play ${p.name}`,
                price: p.price.replace(/[^\d]/g, ""),
                priceCurrency: "BRL",
                url: `${SITE_URL}/planos`,
                availability: "https://schema.org/InStock"
        }))
        }
        })
        },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a }
        }))
        })
        },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Últimos artigos do blog Big Play",
          itemListElement: POSTS.slice(0, 6).map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title
        }))
        })
        },
    ]
        }),
  component: Index
        });

function Index() {
  return (
    <>
      <Hero />

      {/* Benefits */}
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Por que as famílias escolhem"
            title={<>Entretenimento para <span className="gradient-text">a casa inteira</span></>}
            description="Duas telas, catálogo completo e preço fechado: cada um assiste ao que gosta, ao mesmo tempo."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <article key={title} className="glass-card rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-primary/30">
                <div className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="planos" className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos para a família"
            title="Preço fechado, 2 telas inclusas"
            description="Do mensal ao anual, o catálogo é o mesmo; muda só o período e o desconto de quem fica mais tempo."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => <PlanCard key={p.id} plan={p} />)}
          </div>
          <div className="mt-10 text-center">
            <Link to="/planos" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              Ver detalhes completos dos planos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow="Como começar"
            title="Da assinatura ao sofá em 3 passos"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="relative glass-card rounded-2xl p-7">
                <span className="font-display text-4xl font-bold gradient-text">{s.n}</span>
                <h3 className="mt-3 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <div className="glass-card rounded-3xl overflow-hidden relative p-10 sm:p-16 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10" aria-hidden="true" />
            <div className="relative">
              <Sparkles className="mx-auto size-8 text-accent" aria-hidden="true" />
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-5xl">
                Peça o <span className="gradient-text">teste grátis de 4 horas</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Chame no WhatsApp, receba o acesso temporário e veja com a família se a imagem 4K roda lisa na sua internet.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <WhatsAppButton keyword="Teste Grátis Big Play" label="Quero Testar Grátis" variant="whatsapp" size="lg" />
                <WhatsAppButton keyword="Assinatura Big Play" href={CHECKOUT_URL} label="Assinar Agora" variant="primary" size="lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow="Perguntas frequentes"
            title="Dúvidas de quem vai assinar o Big Play"
          />
          <div className="mt-14">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Não encontrou sua dúvida?{" "}
              <Link to="/faq" className="text-primary hover:underline">Veja todas as perguntas</Link> ou{" "}
              <Link to="/contato" className="text-primary hover:underline">fale conosco</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
