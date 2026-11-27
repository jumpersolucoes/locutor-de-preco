import { useRef, useState } from "react";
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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Método Pizza e Renda — delivery de pizza na cozinha de casa" },
      { name: "description", content: "Venda as primeiras 30 pizzas da sua cozinha, só na sexta e no sábado. Aulas curtas, da massa ao anúncio." },
      { property: "og:title", content: "Método Pizza e Renda" },
      { property: "og:description", content: "Venda as primeiras 30 pizzas da sua cozinha, só na sexta e no sábado." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const stats = [
  { n: "R$ 11 bilhões", t: "movimentados pela categoria pizza no Brasil em 12 meses", c: "text-tomato", b: "border-tomato", src: "Fonte: Instituto Foodservice Brasil, com dados da Circana", href: "https://foodbiz.com.br/dados-ifb/dia-da-pizza-consumo-foodservice-dados-crest-ifb/" },
  { n: "50 milhões", t: "de pedidos de pizza no iFood no primeiro semestre de 2026", c: "text-gold", b: "border-gold", src: "Fonte: levantamento do iFood divulgado pela CNN Brasil", href: "https://www.cnnbrasil.com.br/economia/money/negocios/dia-da-pizza-ifood-tem-50-milhoes-de-pedidos-no-1o-semestre/" },
  { n: "95%", t: "dos pedidos de pizza são no jantar, e 62% das pessoas preferem pedir de sexta a domingo", c: "text-tomato", b: "border-tomato", src: "Fontes: Mercado & Consumo e InfoMoney" },
];

const problems = [
  ["A pizza sai diferente a cada vez.", "Um dia a massa fica boa, no outro fica dura. Cliente que recebe uma pizza ruim não pede de novo."],
  ["O ingrediente some sem controle.", "Sem porção certa, o queijo e o recheio acabam antes da hora e o custo de cada pizza dispara."],
  ["O preço está errado.", "A pizza sai a R$ 35, mas ninguém contou o gás, a embalagem e a taxa do aplicativo. No fim do sábado, não sobrou nada."],
];

const modules = [
  ["Utensílios", "o que você precisa ter na cozinha para começar, aproveitando o que já tem em casa."],
  ["Massa", "a massa do Gil, passo a passo."],
  ["Processar os insumos", "como cortar, porcionar e guardar os ingredientes para montar rápido no dia da venda."],
  ["Rechear", "a quantidade certa de cada recheio, para a pizza ficar bonita e o custo não fugir do controle."],
  ["Assar", "o ponto certo no forno, para a pizza sair dourada e chegar boa na casa do cliente."],
];

const deliverables = [
  ["5 aulas em vídeo", "utensílios, massa, processar os insumos, rechear e assar."],
  ["Aula de tráfego pago", "o anúncio feito na tela real do Facebook, clique por clique, para a sua pizza chegar no bairro inteiro."],
  ["Aulas bônus surpresa", "conteúdos extras liberados dentro do curso."],
  ["PDF Lista de Utensílios", "tudo o que você precisa ter na cozinha, para conferir item por item."],
  ["PDF Lista de Insumos", "o que comprar para começar, pronto para levar ao mercado."],
  ["Planilha de Precificação", "você coloca o custo de cada ingrediente e ela mostra o preço certo de cada pizza."],
];

const forWho = [
  "Para quem faz pizza só para a família e nunca vendeu.",
  "Para quem nunca fez uma pizza e quer começar do zero.",
  "Para quem tem emprego e quer renda extra só na sexta e no sábado.",
];
const notForWho = [
  "Para quem já tem pizzaria e quer gestão avançada.",
  "Para quem procura dinheiro rápido sem trabalhar.",
  "Para quem não tem nenhuma noite livre na semana.",
];

function Index() {
  const hasCheckout = Boolean(offer.checkoutUrl);
  const ctaHref = hasCheckout ? offer.checkoutUrl : "#metodo";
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
      {/* 1. Topo */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-6 md:grid-cols-2 md:items-center md:pt-10">
        <div>
          <img src={logo.url} alt="Método Pizza e Renda" width={140} height={140} className="mb-6 h-28 w-28 rounded-2xl bg-card object-contain p-1 shadow-[var(--shadow-warm)] md:h-32 md:w-32" />
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">Venda as primeiras 30 pizzas da sua cozinha, só na sexta e no sábado.</h1>
          <p className="mt-5 text-lg text-muted-foreground">O caminho que eu usei quando era CLT e o salário acabava antes das contas. Hoje eu tenho 4 lojas. Tudo em aulas curtas, da massa ao anúncio.</p>
          <a href={ctaHref} className="btn-cta mt-8 w-full sm:w-auto">Quero vender minhas primeiras pizzas</a>
          <p className="mt-3 text-sm font-semibold text-muted-foreground">Acesso imediato · Garantia de 7 dias · 12x de R$ 19,90</p>
        </div>
        <div>
          <video controls playsInline preload="metadata" poster={chamadaPoster.url} width={1280} height={720} aria-label="Apresentação do Método Pizza e Renda" className="w-full rounded-3xl border-4 border-gold object-cover shadow-[var(--shadow-warm)]">
            <source src={chamadaVideo.url} type="video/mp4" />
          </video>
          <div className="relative mt-5">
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

      {/* 2. O problema */}
      <section className="bg-cream px-5 py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-espresso">
          <h2 className="text-3xl font-bold md:text-4xl">A conta não fecha mais</h2>
          <div className="mt-6 space-y-4 text-lg text-muted-foreground">
            <p>Todo mês o mercado fica mais caro. A conta de luz sobe, o aluguel sobe, a gasolina sobe. O salário não acompanha.</p>
            <p>E a distância entre o que você sonha e o que você ganha fica maior a cada dia: a viagem com a família, a casa própria, a escola dos filhos.</p>
            <p>Até a aposentadoria ficou mais longe e mais difícil. Contar só com ela para ter folga deixou de ser um plano seguro.</p>
          </div>
          <p className="mt-8 rounded-3xl border-l-8 border-tomato bg-card p-6 text-xl font-bold shadow-[var(--shadow-warm)]">Por isso tanta gente está buscando uma segunda renda. E muitas vezes ela está mais perto do que parece: na cozinha de casa.</p>
        </div>
      </section>

      {/* 3. A oportunidade */}
      <section className="bg-muted px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold md:text-4xl">Pizza é um mercado bilionário no Brasil</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {stats.map((s) => (
              <div key={s.n} className={`rounded-3xl border-t-8 ${s.b} bg-card p-7 shadow-[var(--shadow-warm)]`}>
                <p className={`font-display text-5xl font-bold ${s.c}`}>{s.n}</p>
                <p className="mt-3 text-lg">{s.t}</p>
                {s.href ? (
                  <a className="mt-4 inline-block text-sm font-semibold underline" target="_blank" rel="noopener noreferrer" href={s.href}>{s.src}</a>
                ) : (
                  <p className="mt-4 text-sm font-semibold">{s.src}</p>
                )}
              </div>
            ))}
          </div>
          <p className="mt-8 text-lg font-semibold">O brasileiro come pizza toda semana. E o horário que mais vende é justamente quando você está livre do trabalho.</p>
        </div>
      </section>

      {/* 4. A virada */}
      <section className="bg-espresso px-5 py-20 text-cream">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
          <div className="space-y-4 text-lg">
            <p className="font-display text-2xl font-bold text-sun md:text-3xl">O Gil era CLT. Todo mês pagava uma conta e atrasava outra.</p>
            <p className="opacity-90">Ele começou a fazer pizza na cozinha de casa para vender no fim de semana. Primeiro para os vizinhos, depois para o bairro todo.</p>
            <p className="font-bold text-sun">Isso foi há 10 anos. Hoje são 4 lojas físicas.</p>
            <p className="opacity-90">O Método Pizza e Renda é esse começo organizado em passos, para você não precisar descobrir tudo errando.</p>
          </div>
          <video controls playsInline preload="metadata" poster={meioPoster.url} width={1280} height={720} aria-label="Vídeo do Método Pizza e Renda" className="w-full rounded-3xl border-4 border-gold object-cover shadow-[var(--shadow-warm)]">
            <source src={meioVideo.url} type="video/mp4" />
          </video>
        </div>
      </section>

      {/* 5. Por que não vira renda */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold md:text-4xl">Por que a pizza caseira não vira renda</h2>
          <p className="mt-5 text-lg text-muted-foreground">Muita gente faz uma pizza boa em casa. A família elogia, os amigos pedem. E mesmo assim a venda não dá dinheiro.</p>
          <p className="mt-3 text-lg font-semibold">Quase sempre o motivo é um destes três:</p>
          <ol className="mt-6 space-y-4">
            {problems.map(([t, d], i) => (
              <li key={t} className="flex gap-4 rounded-3xl border-2 border-border bg-card p-5 shadow-[var(--shadow-warm)]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-tomato font-display text-xl font-bold text-cream">{i + 1}</span>
                <p className="min-w-0 pt-1"><strong className="block text-lg">{t}</strong> <span className="text-muted-foreground">{d}</span></p>
              </li>
            ))}
          </ol>
          <p className="mt-8 rounded-3xl border-l-8 border-gold bg-card p-6 text-xl font-bold shadow-[var(--shadow-warm)]">Nenhum desses erros é falta de talento. Eles são falta de método.</p>
        </div>
      </section>

      {/* 6. O método */}
      <section id="metodo" className="scroll-mt-4 bg-muted px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold md:text-4xl">O método em 5 etapas, uma aula para cada</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map(([t, d], i) => (
              <article key={t} className="rounded-3xl border-2 border-border bg-card p-6 shadow-[var(--shadow-warm)]">
                <span className="font-display text-4xl font-bold text-tomato">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-muted-foreground">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. O que você recebe */}
      <section className="bg-espresso px-5 py-20 text-cream">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-3xl font-bold leading-tight text-sun md:text-5xl">O que você recebe</h2>
            <ul className="mt-8 space-y-4">
              {deliverables.map(([t, d]) => (
                <li key={t} className="rounded-2xl border border-gold/40 p-4">
                  <strong className="text-sun">{t}:</strong> {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <img src={phoneAd} alt="Ilustração de anúncio de pizza no celular" width={1024} height={1024} loading="lazy" className="w-full rounded-3xl" />
            <span className="pointer-events-none absolute bottom-3 right-4 text-[10px] font-medium tracking-wide text-cream/35">Imagens ilustrativas</span>
          </div>
        </div>
      </section>

      {/* 8. Quem ensina */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-3xl rounded-3xl border-4 border-gold bg-card p-8 shadow-[var(--shadow-warm)] md:p-12">
          <h2 className="text-3xl font-bold md:text-4xl">Quem ensina</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Gil. Foi CLT e conhece o salário que acaba no dia 20. Faz pizza há mais de 10 anos, começou na cozinha de casa e hoje tem 4 lojas físicas.</p>
        </div>
      </section>

      {/* 9. Para quem é */}
      <section className="bg-muted px-5 py-20">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <div className="rounded-3xl border-t-8 border-gold bg-card p-7 shadow-[var(--shadow-warm)]">
            <h2 className="text-2xl font-bold md:text-3xl">Para quem é</h2>
            <ul className="mt-5 space-y-3 text-lg">
              {forWho.map((t) => <li key={t} className="flex gap-3"><span aria-hidden="true" className="font-bold text-gold">✓</span>{t}</li>)}
            </ul>
          </div>
          <div className="rounded-3xl border-t-8 border-tomato bg-card p-7 shadow-[var(--shadow-warm)]">
            <h2 className="text-2xl font-bold md:text-3xl">Para quem não é</h2>
            <ul className="mt-5 space-y-3 text-lg">
              {notForWho.map((t) => <li key={t} className="flex gap-3"><span aria-hidden="true" className="font-bold text-tomato">✕</span>{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* 10. Investimento */}
      <section className="bg-espresso px-5 py-20 text-center text-cream">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold text-sun md:text-5xl">Investimento</h2>
          {offer.price && (
            <div className="mt-8 rounded-3xl border-4 border-gold bg-card p-7 text-espresso shadow-[var(--shadow-warm)]">
              <p className="font-display text-5xl font-bold leading-none sm:text-6xl md:text-7xl">{offer.installments}</p>
              <p className="mt-4 font-display text-2xl font-bold">ou {offer.price} à vista</p>
              <p className="mt-4 text-lg text-muted-foreground">É menos do que você cobraria por 5 pizzas.</p>
            </div>
          )}
          {hasCheckout ? (
            <a href={offer.checkoutUrl} className="btn-cta mt-8 w-full sm:w-auto">Quero começar agora</a>
          ) : (
            <p className="mt-8 rounded-full border border-gold/50 px-6 py-4 font-display text-lg">Matrículas abrem em breve</p>
          )}
        </div>
      </section>

      {/* 11. Garantia */}
      <section className="bg-cream px-5 py-20">
        <div className="mx-auto max-w-3xl rounded-3xl border-4 border-gold bg-card p-8 shadow-[var(--shadow-warm)] md:p-12">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold font-display text-2xl font-bold text-espresso">7</span>
            <h2 className="text-2xl font-bold text-espresso md:text-4xl">Garantia incondicional de 7 dias</h2>
          </div>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Você tem 7 dias para assistir às aulas. Se achar que o método não é para você, pede o reembolso e recebe 100% de volta, sem perguntas.</p>
        </div>
      </section>

      {/* 12. FAQ */}
      <FaqSection />

      {/* 13. Fechamento */}
      <section className="bg-espresso px-5 py-20 text-center text-cream">
        <div className="mx-auto max-w-2xl">
          <p className="font-display text-3xl font-bold leading-tight text-sun md:text-5xl">Na próxima sexta, alguém do seu bairro vai pedir pizza. A pergunta é se vai pedir para você.</p>
          <a href={ctaHref} className="btn-cta mt-8 w-full sm:w-auto">Quero vender minhas primeiras 30 pizzas</a>
        </div>
      </section>

      <footer className="px-5 py-10 text-center text-sm text-muted-foreground">
        <div className="mx-auto flex max-w-xs flex-col items-center gap-3">
          <img src={jumperLogo.url} alt="Jumper Solutions" width={94} height={112} loading="lazy" className="h-28 w-auto" />
          <p className="font-display text-base font-bold text-espresso">Um curso desenvolvido pela Jumper Soluções</p>
        </div>
        <p className="mt-6">© Método Pizza e Renda</p>
        <p className="mt-2">Contato: <a className="font-semibold underline" href="mailto:pizzaerenda@gmail.com">pizzaerenda@gmail.com</a></p>
        <p className="mt-2 text-xs">Os resultados dependem de cada pessoa. Não garantimos ganhos financeiros.</p>
      </footer>
    </main>
  );
}
