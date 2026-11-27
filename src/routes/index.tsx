import { useRef, useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/logo.png.asset.json";
import heroVideo from "@/assets/video-hero.mp4.asset.json";
import heroPoster from "@/assets/video-hero-capa.jpg.asset.json";
import chamadaVideo from "@/assets/chamada-topo.mp4.asset.json";
import chamadaPoster from "@/assets/chamada-topo-capa.jpg.asset.json";
import meioVideo from "@/assets/apresentacao.mp4.asset.json";
import meioPoster from "@/assets/apresentacao-capa.jpg.asset.json";
import phoneAdAsset from "@/assets/diferencial.png.asset.json";
const phoneAd = phoneAdAsset.url;
import jumperLogo from "@/assets/jumper-novo.png.asset.json";
import { offer } from "@/config/offer";
import { FaqSection } from "@/components/faq-section";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Método Pizza e Renda — delivery de pizza na cozinha de casa" },
      { name: "description", content: "Aprenda do zero a preparar pizzas, montar cardápio, precificar e divulgar seu delivery no bairro." },
      { property: "og:title", content: "Método Pizza e Renda" },
      { property: "og:description", content: "Comece seu delivery de pizza na cozinha de casa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const modules = [
  ["Utensílios", "Identifique o que é essencial para começar e o que pode ficar para depois."],
  ["Primeira compra", "Monte sua lista inicial de ingredientes e embalagens de acordo com o volume que pretende produzir."],
  ["Preparar a massa", "Aprenda a misturar, sovar, fermentar, porcionar e abrir a massa."],
  ["Processar insumos", "Organize o preparo e o porcionamento de molhos, queijos e recheios."],
  ["Rechear e assar", "Aprenda a distribuir os ingredientes, controlar o ponto da massa e finalizar a pizza para entrega."],
  ["Montar um cardápio com 18 sabores", "Aprenda a preparar 18 sabores e a organizar o cardápio do seu delivery."],
  ["Planilha de precificação", "Calcule o preço de venda considerando ingredientes, embalagem, taxas e margem desejada."],
  ["Ficha técnica", "Registre ingredientes, quantidades, rendimento e custo por receita."],
  ["Criar sua loja no iFood e na 99Food", "Entenda o cadastro, organize o perfil da loja e prepare o cardápio para publicar conforme a disponibilidade das plataformas na sua região."],
  ["Tráfego pago", "Aprenda a criar anúncios no Instagram e no Facebook para atrair clientes da sua região para o seu delivery."],
  ["Acompanhamento pelo WhatsApp", "Tire suas dúvidas com um pizzaiolo e um gestor de tráfego profissional pelo WhatsApp."],
];

const steps = [
  ["Crie o anúncio", "com fotos, vídeos e uma oferta clara."],
  ["Escolha a região", "que seu delivery consegue atender."],
  ["Acompanhe os resultados", "para decidir o que ajustar e onde investir."],
];

function Janela({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-gold/30 bg-card text-espresso shadow-[var(--shadow-warm)]">
      <div className="flex items-center gap-1.5 border-b border-border bg-muted px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-tomato" />
        <span className="h-2 w-2 rounded-full bg-gold" />
        <span className="h-2 w-2 rounded-full bg-gold/50" />
        <span className="ml-2 truncate rounded-full bg-background px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">{url}</span>
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}

const fbTelas = [
  {
    titulo: "Abra o Gerenciador de Anúncios",
    texto: "Você entra no Gerenciador de Anúncios do Facebook e clica no botão Criar.",
    url: "facebook.com/ads/manager",
    tela: (
      <Janela url="facebook.com/ads/manager">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold">Gerenciador de Anúncios</p>
          <span className="rounded-md bg-facebook px-3 py-1 text-xs font-bold text-cream ring-2 ring-gold">+ Criar</span>
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="h-2 w-full rounded bg-muted" />
          <div className="h-2 w-4/5 rounded bg-muted" />
          <div className="h-2 w-3/5 rounded bg-muted" />
        </div>
      </Janela>
    ),
  },
  {
    titulo: "Escolha o objetivo do anúncio",
    texto: "Você seleciona o objetivo de receber mensagens de quem quer pedir pizza.",
    url: "facebook.com/ads/manager/objetivo",
    tela: (
      <Janela url="facebook.com/ads/manager/objetivo">
        <p className="text-xs font-bold">Escolha um objetivo</p>
        <div className="mt-2 space-y-1.5">
          <div className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5 text-[11px]">
            <span className="h-3 w-3 shrink-0 rounded-full border-2 border-muted-foreground/40" /> Reconhecimento
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5 text-[11px]">
            <span className="h-3 w-3 shrink-0 rounded-full border-2 border-muted-foreground/40" /> Tráfego
          </div>
          <div className="flex items-center gap-2 rounded-lg border-2 border-facebook bg-facebook-soft px-2 py-1.5 text-[11px] font-bold">
            <span className="grid h-3 w-3 shrink-0 place-items-center rounded-full bg-facebook"><span className="h-1 w-1 rounded-full bg-cream" /></span> Mensagens
          </div>
        </div>
      </Janela>
    ),
  },
  {
    titulo: "Defina a região e o orçamento",
    texto: "Você escolhe as pessoas que moram perto de você e um orçamento de teste.",
    url: "facebook.com/ads/manager/publico",
    tela: (
      <Janela url="facebook.com/ads/manager/publico">
        <div className="space-y-2">
          <div className="rounded-lg border border-border p-2">
            <p className="text-[10px] font-bold uppercase text-muted-foreground">Público</p>
            <p className="mt-0.5 text-[11px] font-semibold">Pessoas que moram perto de você · raio de 5 km</p>
          </div>
          <div className="rounded-lg border border-border p-2">
            <p className="text-[10px] font-bold uppercase text-muted-foreground">Orçamento</p>
            <p className="mt-0.5 text-[11px] font-semibold">R$ 20 por dia</p>
          </div>
          <span className="inline-block rounded-md bg-facebook px-3 py-1 text-[11px] font-bold text-cream ring-2 ring-gold">Próximo</span>
        </div>
      </Janela>
    ),
  },
  {
    titulo: "Publique e acompanhe os pedidos",
    texto: "Você publica o anúncio e vê quantas conversas e pedidos ele gerou.",
    url: "facebook.com/ads/manager/resultados",
    tela: (
      <Janela url="facebook.com/ads/manager/resultados">
        <div className="rounded-lg border border-border p-2">
          <p className="text-[11px] font-bold">Sua pizzaria · anúncio</p>
          <div className="mt-1 grid h-10 place-items-center rounded bg-muted text-[10px] text-muted-foreground">foto da pizza</div>
          <p className="mt-1 text-[10px]">Pizza grande a R$ 35 com entrega no bairro</p>
          <span className="mt-1 inline-block rounded-md bg-facebook px-2 py-0.5 text-[10px] font-bold text-cream">Enviar mensagem</span>
        </div>
        <div className="mt-2 flex items-center justify-between rounded-lg bg-facebook-soft px-2 py-1.5 text-[10px] font-bold">
          <span>Investimento R$ 20</span>
          <span>Conversas 12</span>
          <span>Pedidos 5</span>
        </div>
        <span className="mt-2 inline-block rounded-md bg-facebook px-3 py-1 text-[11px] font-bold text-cream ring-2 ring-gold">Publicar</span>
      </Janela>
    ),
  },
];

const methodSteps = [
  ["Organizar a cozinha", "Escolha os utensílios essenciais e planeje a primeira compra."],
  ["Preparar as pizzas", "Aprenda a preparar a massa, os recheios e a assar suas pizzas."],
  ["Calcular custos e preços", "Considere ingredientes, embalagens e taxas para definir o preço de venda."],
  ["Montar o cardápio", "Organize os sabores e prepare sua loja nas plataformas de delivery."],
  ["Divulgar no bairro", "Aprenda a criar anúncios para pessoas da região que você atende."],
];

function Index() {
  const hasCheckout = Boolean(offer.checkoutUrl);
  const heroRef = useRef<HTMLVideoElement>(null);
  const [somLigado, setSomLigado] = useState(false);

  const alternarSom = () => {
    const v = heroRef.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) {
      v.volume = 1;
      void v.play().catch(() => {});
    }
    setSomLigado(!v.muted);
  };

  return (
    <main className="overflow-x-hidden">
      {/* 1. Hero */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-6 md:grid-cols-2 md:items-center md:pt-10">
        <div>
          <img src={logo.url} alt="Método Pizza e Renda" width={140} height={140} className="mb-6 h-28 w-28 rounded-2xl bg-card object-contain p-1 shadow-[var(--shadow-warm)] md:h-32 md:w-32" />
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">
            Você trabalha o mês inteiro. Mas seus sonhos parecem cada vez mais longe.
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            O mercado pesa mais no bolso. As contas consomem o salário. E aquela viagem, a reforma da casa ou uma reserva para o futuro vão ficando para depois.
          </p>
        </div>
        <div>
          <h2 className="mb-3 text-xl font-bold">Conheça o Método Pizza e Renda</h2>
          <video controls playsInline preload="metadata" poster={chamadaPoster.url} width={1280} height={720} aria-label="Apresentação do Método Pizza e Renda" className="w-full rounded-3xl border-4 border-gold object-cover shadow-[var(--shadow-warm)]">
            <source src={chamadaVideo.url} type="video/mp4" />
          </video>
          <h2 className="mb-3 mt-5 text-xl font-bold">Preparo da pizza</h2>
          <div className="relative">
            <video ref={heroRef} autoPlay muted loop playsInline controls preload="metadata" poster={heroPoster.url} width={1280} height={720} aria-label="Pizza artesanal sendo preparada numa cozinha de casa" className="w-full rounded-3xl border-4 border-gold object-cover shadow-[var(--shadow-warm)]">
              <source src={heroVideo.url} type="video/mp4" />
            </video>
            <span className="pointer-events-none absolute bottom-3 right-4 text-[10px] font-medium tracking-wide text-cream/35">Imagens ilustrativas</span>
          </div>
          <button type="button" onClick={alternarSom} aria-pressed={somLigado} className="mt-3 inline-flex items-center gap-2 rounded-full border-2 border-gold bg-card px-4 py-2 text-sm font-bold text-espresso transition hover:bg-sun/20">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 5 6 9H3v6h3l5 4V5z" />
              {somLigado ? (
                <>
                  <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                  <path d="M18.5 5.5a9 9 0 0 1 0 13" />
                </>
              ) : (
                <path d="M22 9l-6 6M16 9l6 6" />
              )}
            </svg>
            {somLigado ? "Som ligado — tocar para silenciar" : "Ativar som do vídeo"}
          </button>
        </div>
      </section>

      {/* A realidade de quem busca renda extra */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>Você tem emprego, se esforça e cumpre suas responsabilidades. Mesmo assim, sente que depender só do salário está deixando pouco espaço para construir a vida que deseja.</p>
            <p>Até a aposentadoria, que deveria trazer tranquilidade, virou uma preocupação: quando vou conseguir parar? E será que a renda vai ser suficiente?</p>
          </div>
          <h2 className="mt-10 text-3xl font-bold leading-tight md:text-4xl">Para você que não quer abandonar seu emprego, mas quer ter mais opções ou criar seu próprio negócio começando com pouco dinheiro.</h2>
          <div className="mt-6 space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>Uma renda extra pode ajudar a abrir espaço no orçamento e tirar alguns planos do papel. Mas começar traz dúvidas: o que vender, quanto investir e como conseguir os primeiros clientes?</p>
            <p>O Método Pizza e Renda ensina você a começar um delivery de pizza em casa: preparar as pizzas, calcular os preços, montar o cardápio e divulgar para pessoas da sua região.</p>
          </div>
        </div>
      </section>

      {/* 2. Mercado */}
      <section className="bg-muted px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold md:text-4xl">Pizza é um mercado bilionário no Brasil</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border-t-8 border-tomato bg-card p-7 shadow-[var(--shadow-warm)]">
              <p className="font-display text-5xl font-bold text-tomato">R$ 11 bilhões</p>
              <p className="mt-3 text-lg">movimentados pela categoria pizza no foodservice brasileiro nos 12 meses encerrados em março de 2026.</p>
              <a className="mt-4 inline-block text-sm font-semibold underline" target="_blank" rel="noopener noreferrer" href="https://foodbiz.com.br/dados-ifb/dia-da-pizza-consumo-foodservice-dados-crest-ifb/">Fonte: Instituto Foodservice Brasil, com dados da Circana</a>
            </div>
            <div className="rounded-3xl border-t-8 border-gold bg-card p-7 shadow-[var(--shadow-warm)]">
              <p className="font-display text-5xl font-bold text-gold">+50 milhões</p>
              <p className="mt-3 text-lg">de pedidos de pizza pelo iFood no primeiro semestre de 2026, uma média de cerca de <strong>8,3 milhões por mês</strong>.</p>
              <a className="mt-4 inline-block text-sm font-semibold underline" target="_blank" rel="noopener noreferrer" href="https://www.cnnbrasil.com.br/economia/money/negocios/dia-da-pizza-ifood-tem-50-milhoes-de-pedidos-no-1o-semestre/">Fonte: levantamento do iFood divulgado pela CNN Brasil</a>
            </div>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border-t-8 border-tomato bg-card p-7 shadow-[var(--shadow-warm)]">
              <p className="font-display text-5xl font-bold text-tomato">62%</p>
              <p className="mt-3 text-lg">dos brasileiros preferem pedir pizza entre sexta e domingo no iFood, e o <strong>sábado</strong> é o dia com mais compras. Dá para começar só nas noites de fim de semana, sem largar o emprego.</p>
              <p className="mt-4 text-sm font-semibold">Fonte: InfoMoney</p>
            </div>
            <div className="rounded-3xl border-t-8 border-gold bg-card p-7 shadow-[var(--shadow-warm)]">
              <p className="font-display text-5xl font-bold text-gold">95%</p>
              <p className="mt-3 text-lg">dos pedidos de pizza no iFood acontecem no <strong>jantar</strong>, considerando todos os dias da semana.</p>
              <p className="mt-4 text-sm font-semibold">Fonte: Mercado & Consumo</p>
            </div>
            <div className="rounded-3xl border-t-8 border-tomato bg-card p-7 shadow-[var(--shadow-warm)]">
              <p className="font-display text-5xl font-bold text-tomato">Bairro</p>
              <p className="mt-3 text-lg">As <strong>pizzarias de bairro</strong> são as preferidas dos brasileiros. Vender para quem mora perto é exatamente o que o método ensina.</p>
              <p className="mt-4 text-sm font-semibold">Fonte: pesquisa do Instituto Foodservice Brasil</p>
            </div>
          </div>
          <p className="mt-8 text-lg font-semibold">O Método Pizza e Renda ensina como começar em pequena escala e apresentar seu cardápio a quem pode comprar de você no seu bairro.</p>
        </div>
      </section>

      {/* 3. Diferencial */}
      <section className="bg-espresso px-5 py-20 text-cream">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="inline-block rounded-full bg-tomato px-4 py-1 text-sm font-bold uppercase tracking-wide">Nosso diferencial</span>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-sun md:text-5xl">Aprenda a colocar sua pizza na frente de quem mora perto de você</h2>
            <p className="mt-5 text-lg opacity-90">
              No Método Pizza e Renda, você aprende a criar anúncios pagos no Instagram e no Facebook para divulgar seu cardápio na sua região. Veja como produzir fotos e vídeos que abrem o apetite, definir um orçamento de teste e acompanhar quais anúncios geram conversas e pedidos.
            </p>
            <ol className="mt-8 space-y-4">
              {steps.map(([t, d], i) => (
                <li key={t} className="flex gap-4 rounded-2xl border border-gold/40 p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold font-display text-xl font-bold text-espresso">{i + 1}</span>
                  <p className="min-w-0 pt-2"><strong className="text-sun">{t}</strong> {d}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative">
            <img src={phoneAd} alt="Ilustração de anúncio de pizza no celular" width={1024} height={1024} loading="lazy" className="w-full rounded-3xl" />
            <span className="pointer-events-none absolute bottom-3 right-4 text-[10px] font-medium tracking-wide text-cream/35">Imagens ilustrativas</span>
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-6xl">
          <h3 className="font-display text-2xl font-bold text-sun md:text-3xl">A tela real do Facebook, clique por clique</h3>
          <p className="mt-3 max-w-2xl text-lg opacity-90">Você acompanha cada clique junto com a aula, bem de perto. É muito fácil de acompanhar.</p>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2">
            {fbTelas.map((t, i) => (
              <li key={t.titulo} className="rounded-3xl border border-gold/40 bg-espresso/60 p-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold font-display text-lg font-bold text-espresso">{i + 1}</span>
                  <p className="font-display text-lg font-bold text-sun">{t.titulo}</p>
                </div>
                <p className="mt-2 text-sm opacity-90">{t.texto}</p>
                {t.tela}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Vídeo do meio */}
      <section className="px-5 pt-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-5 text-3xl font-bold md:text-4xl">Entenda a proposta do curso</h2>
          <video controls playsInline preload="metadata" poster={meioPoster.url} width={1280} height={720} aria-label="Vídeo do Método Pizza e Renda" className="w-full rounded-3xl border-4 border-gold object-cover shadow-[var(--shadow-warm)]">
            <source src={meioVideo.url} type="video/mp4" />
          </video>
        </div>
      </section>

      {/* 4. Grade */}
      <section id="grade" className="scroll-mt-4 px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold md:text-4xl">Da primeira compra aos primeiros pedidos</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {methodSteps.map(([title, description], i) => (
              <li key={title} className="border-t-4 border-gold pt-4">
                <span className="font-display text-3xl font-bold text-tomato">{i + 1}</span>
                <h3 className="mt-2 text-xl font-bold">{title}</h3>
                <p className="mt-2 text-muted-foreground">{description}</p>
              </li>
            ))}
          </ol>
          <h3 className="mt-12 text-2xl font-bold">O que você vai aprender em cada módulo</h3>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map(([t, d], i) => (
              <article key={t} className="rounded-3xl border-2 border-border bg-card p-6 shadow-[var(--shadow-warm)]">
                <span className="font-display text-4xl font-bold text-tomato">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-muted-foreground">{d}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 border-t-2 border-gold pt-8">
            <h3 className="text-2xl font-bold md:text-3xl">Acompanhamento pelo WhatsApp</h3>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">Além das aulas, você pode tirar dúvidas com um pizzaiolo e um gestor de tráfego profissional pelo WhatsApp: apoio para o preparo das pizzas e para a divulgação do seu delivery.</p>
          </div>
        </div>
      </section>

      <FaqSection />

      {/* 5. Matrícula */}
      <section className="bg-espresso px-5 py-20 text-center text-cream">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold text-sun md:text-5xl">Seu primeiro delivery pode começar na sua cozinha</h2>
          <p className="mt-5 text-lg opacity-90">Aprenda a produzir, precificar, divulgar e vender suas pizzas com um passo a passo pensado para quem está começando.</p>
          {offer.price && (
            <div className="mt-8 rounded-3xl border-4 border-gold bg-card p-7 shadow-[var(--shadow-warm)]">
              <p className="font-display text-4xl font-bold leading-tight text-espresso sm:text-5xl md:text-6xl">{offer.price}</p>
            </div>
          )}
          <p className="mt-5 text-sm font-semibold">O valor é do curso. Ingredientes, utensílios, embalagens e anúncios têm custos separados.</p>
          {hasCheckout ? (
            <Button asChild className="btn-cta mt-8 h-auto w-full whitespace-normal sm:w-auto">
              <a href={offer.checkoutUrl}>Quero entrar no Método Pizza e Renda</a>
            </Button>
          ) : (
            <p className="mt-8 rounded-full border border-gold/50 px-6 py-4 font-display text-lg">Matrículas abrem em breve</p>
          )}
        </div>
      </section>

      {/* 6. Garantia */}
      <section className="bg-cream px-5 py-20">
        <div className="mx-auto max-w-3xl rounded-3xl border-4 border-gold bg-card p-8 shadow-[var(--shadow-warm)] md:p-12">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold font-display text-2xl font-bold text-espresso">7</span>
            <h2 className="text-2xl font-bold text-espresso md:text-4xl">Garantia incondicional de 7 dias</h2>
          </div>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Entre no curso, assista às aulas e teste as receitas. Se em até 7 dias você achar que o Método Pizza e Renda não é para você, é só pedir o reembolso que devolvemos 100% do valor pago, sem perguntas e sem burocracia.
          </p>
           <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Não garantimos retornos financeiros por depender de diversos fatores.</p>
        </div>
      </section>

      <footer className="px-5 py-10 text-center text-sm text-muted-foreground">
        <div className="mx-auto flex max-w-xs flex-col items-center gap-3">
          <img src={jumperLogo.url} alt="Jumper Solutions" width={94} height={112} loading="lazy" className="h-28 w-auto" />
          <p className="font-display text-base font-bold text-espresso">Um curso desenvolvido pela Jumper Soluções</p>
        </div>
        <p className="mt-6">© Método Pizza e Renda</p>
        <p className="mt-2">Contato: <a className="font-semibold underline" href="mailto:pizzaerenda@gmail.com">pizzaerenda@gmail.com</a></p>
        <p className="mt-2 text-xs">Não garantimos o resultado, por depender de múltiplos fatores.</p>
      </footer>
    </main>
  );
}
