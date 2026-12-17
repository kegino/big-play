import { Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-16">
      <img
        src={heroBg}
        alt="Família reunida na sala assistindo ao Big Play em 4K"
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/75 via-background/55 to-background" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/60 via-transparent to-background/60" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-black/15" aria-hidden="true" />

      <div className="container-page relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-20 text-center sm:py-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-md">
          <span className="size-2 rounded-full bg-whatsapp animate-pulse" aria-hidden="true" />
          Para a casa toda — teste de 4 horas liberado
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-6 leading-tight">Big Play: Sua Central Gigante de Entretenimento IPTV em 4K</h1>

        <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          Um só lugar para o jogo do domingo, o filme em família e os desenhos das crianças: 2 telas ao mesmo tempo, catálogo em 4K e planos a partir de <strong className="text-foreground">R$35</strong>.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <WhatsAppButton keyword="Teste Grátis Big Play" label="Fazer Teste Grátis" variant="whatsapp" size="lg" />
          <WhatsAppButton href={CHECKOUT_URL} keyword="Assinatura Big Play" label="Assinar Agora" variant="primary" size="lg" />
        </div>

        <div className="mt-8 flex flex-col items-center gap-2">
          <p className="text-sm text-muted-foreground">
            Sala e quarto assistindo juntos, sem briga pelo controle no <strong className="text-foreground">Big Play</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
