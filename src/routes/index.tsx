import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import logo from "@/assets/logo.png.asset.json";
import heroVideo from "@/assets/video-hero.mp4.asset.json";
import heroPoster from "@/assets/video-hero-capa.jpg.asset.json";
import chamadaVideo from "@/assets/chamada-topo.mp4.asset.json";
import chamadaPoster from "@/assets/chamada-topo-capa.jpg.asset.json";
import meioVideo from "@/assets/apresentacao.mp4.asset.json";
import meioPoster from "@/assets/apresentacao-capa.jpg.asset.json";
import fundadorVideo from "@/assets/fundador-historia.mp4.asset.json";
import fundadorPoster from "@/assets/fundador-historia-capa.jpg.asset.json";
import phoneAdAsset from "@/assets/diferencial.png.asset.json";
const phoneAd = phoneAdAsset.url;
import jumperLogo from "@/assets/jumper-novo.png.asset.json";
import { offer } from "@/config/offer";
import { learningPlan } from "@/config/learning-plan";
import { FaqSection } from "@/components/faq-section";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Método Pizza e Renda: delivery de pizza na cozinha de casa" },
      { name: "description", content: "Uma opção de renda extra para quem trabalha com carteira assinada: comece um delivery de pizza em casa, com preparo, custos e divulgação organizados." },
      { property: "og:title", content: "Método Pizza e Renda" },
      { property: "og:description", content: "Comece seu delivery de pizza na cozinha de casa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const modules = [
  ["Utensílios", "O que você realmente precisa ter na cozinha para começar, e o que pode deixar para depois?"],
  ["Primeira compra", "Quanto comprar de ingredientes e embalagens para o volume de pizzas que você pretende produzir?"],
  ["Preparar a massa", "O que acontece entre misturar os ingredientes e abrir a massa? Descubra o papel da sova, da fermentação e do porcionamento."],
  ["Processar insumos", "O que deixar preparado antes do pedido chegar? Veja como organizar molhos, queijos e recheios em porções."],
  ["Rechear e assar", "Como distribuir o recheio e reconhecer o ponto da massa antes de finalizar a pizza para entrega?"],
  ["Montar um cardápio com 18 sabores", "Como combinar os 18 sabores em um cardápio que facilite a escolha de quem vai pedir?"],
  ["Planilha de precificação", "Seu preço cobre mais do que os ingredientes? Veja onde entram embalagem, taxas e a margem que você deseja."],
  ["Ficha técnica", "Quanto custa cada receita de verdade? Descubra o que registrar para acompanhar quantidades, rendimento e custo."],
  ["Criar sua loja no iFood e na 99Food", "O que preparar antes de publicar sua loja? Conheça o cadastro, o perfil e o cardápio, conforme a disponibilidade das plataformas na sua região."],
  ["Tráfego pago", "Como colocar seu cardápio na frente de quem mora perto? Veja como criar anúncios no Instagram e no Facebook para a sua região."],
  ["Acompanhamento pelo WhatsApp", "Travou no preparo ou na divulgação? Conte com um pizzaiolo e um gestor de tráfego profissional para tirar suas dúvidas."],
];

const steps = [
  ["Crie o anúncio", "com fotos, vídeos e uma oferta clara."],
  ["Escolha a região", "que seu delivery consegue atender."],
  ["Acompanhe os resultados", "para decidir o que ajustar e onde investir."],
];

const methodSteps = [
  ["Organizar a cozinha", "Escolha os utensílios essenciais e planeje a primeira compra."],
  ["Fazer pizzas na primeira semana", `Seguindo as aulas e praticando, você consegue preparar a massa, rechear e assar suas pizzas já na semana ${learningPlan.preparationWeek}.`],
  ["Calcular custos e preços", "Considere ingredientes, embalagens e taxas para definir o preço de venda."],
  ["Montar o cardápio", "Organize os sabores e prepare sua loja nas plataformas de delivery."],
  ["Buscar as primeiras 20 vendas", `Divulgue seu cardápio para quem mora perto e trabalhe com a meta de vender suas primeiras ${learningPlan.initialSalesTarget} pizzas.`],
];

const internalDialogue = [
  "O salário já está apertado. Será que terei retorno rápido?",
  "Saio do trabalho cansado. Onde vou encontrar tempo para aprender e produzir?",
  "E se a pizza ficar boa, mas ninguém descobrir que eu estou vendendo?",
];

const objections = [
  {
    question: "Meu trabalho toma quase todo o meu tempo. Como vou conseguir?",
    answer: "Reserve horários que caibam na sua rotina para assistir às aulas e praticar. Na produção, comece com uma quantidade de pedidos que consiga atender, inclusive só nas noites de fim de semana.",
  },
  {
    question: "Nunca fiz pizza. Vou conseguir acompanhar?",
    answer: "Não é preciso ter experiência. Comece pelo básico, pratique uma etapa de cada vez e tire suas dúvidas antes de avançar. Você não precisa acertar tudo na primeira tentativa.",
  },
  {
    question: "E se eu não tiver muito dinheiro para montar a operação?",
    answer: "Antes de comprar, veja o que já tem na cozinha e planeje uma produção pequena. Priorize o necessário para os primeiros pedidos e deixe as melhorias para quando fizerem sentido no seu orçamento. Nas dúvidas abaixo, você encontra a estimativa de investimento e as orientações sobre o forno.",
  },
  {
    question: "Por que comprar se existem receitas grátis na internet?",
    answer: "Uma receita pode ajudar no preparo, mas não resolve sozinha quanto cobrar ou como chegar a quem vai comprar. Aqui, essas decisões fazem parte do mesmo caminho, com materiais de apoio e pessoas a quem recorrer quando surgir uma dúvida.",
  },
];

const founderFacts = [
  "Ex-CLT",
  "10 anos de pizzaria",
  "4 lojas abertas",
  "Atendimento no WhatsApp",
];

const includedItems = [
  "Aulas de utensílios, primeira compra, massa, insumos, recheio e forno",
  "Cardápio com 18 sabores",
  "Planilha de precificação e ficha técnica",
  "Criação da loja no iFood e na 99Food, conforme a disponibilidade das plataformas na sua região",
  "Aulas de anúncios no Instagram e no Facebook",
  "Acompanhamento pelo WhatsApp com um pizzaiolo e um gestor de tráfego profissional",
];

function Index() {
  const hasCheckout = Boolean(offer.checkoutUrl);
  const topVideoRef = useRef<HTMLVideoElement>(null);

  // O navegador só deixa o vídeo começar sozinho se ele entrar silencioso.
  // No primeiro toque do visitante fora do player, o som entra ligado.
  useEffect(() => {
    const video = topVideoRef.current;
    if (!video) return;
    const events = ["pointerdown", "keydown", "wheel"] as const;
    const unmute = (event: Event) => {
      // Um clique no próprio player é o controle dele quem decide.
      const target = event.target;
      if (target instanceof Node && video.contains(target)) return;
      video.muted = false;
      try {
        const playing = video.play();
        if (playing && typeof playing.catch === "function") playing.catch(() => {});
      } catch {
        // Alguns ambientes não implementam play(); o som já foi ligado acima.
      }
      for (const name of events) window.removeEventListener(name, unmute);
    };
    for (const name of events) window.addEventListener(name, unmute, { passive: true });
    return () => {
      for (const name of events) window.removeEventListener(name, unmute);
    };
  }, []);

  return (
    <main className="overflow-x-hidden">
      {/* 1. Hero */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-6 md:grid-cols-2 md:items-center md:pt-10">
        <div>
          <img src={logo.url} alt="Método Pizza e Renda" width={140} height={140} className="mb-6 h-28 w-28 rounded-2xl bg-card object-contain p-1 shadow-[var(--shadow-subtle)] md:h-32 md:w-32" />
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">
            Você trabalha o mês inteiro, mas seus sonhos parecem cada vez mais longe?
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Com o Método Pizza e Renda, seu delivery pode começar na cozinha de casa, mesmo do zero e sem abandonar seu emprego.</p>
        </div>
        <div>
          <h2 className="mb-3 text-xl font-bold">Conheça o Método Pizza e Renda</h2>
          <video ref={topVideoRef} autoPlay muted playsInline controls preload="auto" poster={chamadaPoster.url} width={1280} height={720} aria-label="Apresentação do Método Pizza e Renda" className="w-full rounded-panel border border-gold/40 object-cover shadow-[var(--shadow-subtle)]">
            <source src={chamadaVideo.url} type="video/mp4" />
          </video>
          <h2 className="mb-3 mt-5 text-xl font-bold">Preparo da pizza</h2>
          <div className="relative">
            <video autoPlay muted loop playsInline controls preload="metadata" poster={heroPoster.url} width={1280} height={720} aria-label="Pizza artesanal sendo preparada numa cozinha de casa" className="w-full rounded-panel border border-gold/40 object-cover shadow-[var(--shadow-subtle)]">
              <source src={heroVideo.url} type="video/mp4" />
            </video>
            <span className="pointer-events-none absolute bottom-3 right-4 text-[10px] font-medium tracking-wide text-cream/35">Imagens ilustrativas</span>
          </div>
        </div>
      </section>

      {/* A realidade de quem busca renda extra */}
      <section className="px-5 pb-16 pt-8 md:pb-20 md:pt-10">
        <div className="mx-auto max-w-3xl">
          <div className="font-display text-2xl font-bold leading-relaxed text-gold md:text-3xl">
            <p>As contas ficam mais caras, o salário aperta e até a aposentadoria vira uma preocupação: será que vai ser suficiente para pagar as contas?</p>
          </div>
          <h2 className="mt-10 text-3xl font-bold leading-tight md:text-4xl">Você quer mais opções, não precisa largar tudo para começar.</h2>
          <div className="mt-6 space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>Uma renda extra pode ser o primeiro passo para ter mais escolhas ou construir seu próprio negócio. A ideia é aproveitar a cozinha que você já tem e começar com uma operação pequena, compatível com sua rotina e seu orçamento. E por que escolher a pizza?</p>
          </div>
        </div>
      </section>

      {/* 2. Mercado */}
      <section className="bg-muted px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold md:text-4xl">Pizza é um mercado bilionário no Brasil</h2>
          <p className="mt-4 font-display text-xl font-bold text-tomato md:text-2xl">Neste fim de semana, alguém no seu bairro pode pedir uma pizza. Pode ser a sua.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-panel border border-border border-t-2 border-t-tomato bg-card p-7 shadow-[var(--shadow-subtle)]">
              <p className="font-display text-5xl font-bold text-tomato">R$ 11 bilhões</p>
              <p className="mt-3 text-lg">movimentados pela categoria pizza no foodservice brasileiro nos 12 meses encerrados em março de 2026.</p>
              <a className="mt-4 inline-block text-sm font-semibold underline" target="_blank" rel="noopener noreferrer" href="https://foodbiz.com.br/dados-ifb/dia-da-pizza-consumo-foodservice-dados-crest-ifb/">Fonte: Instituto Foodservice Brasil, com dados da Circana</a>
            </div>
            <div className="rounded-panel border border-border border-t-2 border-t-gold bg-card p-7 shadow-[var(--shadow-subtle)]">
              <p className="font-display text-5xl font-bold text-gold">+50 milhões</p>
              <p className="mt-3 text-lg">de pedidos de pizza pelo iFood no primeiro semestre de 2026, uma média de cerca de <strong>8,3 milhões por mês</strong>.</p>
              <a className="mt-4 inline-block text-sm font-semibold underline" target="_blank" rel="noopener noreferrer" href="https://www.cnnbrasil.com.br/economia/money/negocios/dia-da-pizza-ifood-tem-50-milhoes-de-pedidos-no-1o-semestre/">Fonte: levantamento do iFood divulgado pela CNN Brasil</a>
            </div>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-panel border border-border border-t-2 border-t-tomato bg-card p-7 shadow-[var(--shadow-subtle)]">
              <p className="font-display text-5xl font-bold text-tomato">62%</p>
              <p className="mt-3 text-lg">dos brasileiros preferem pedir pizza entre sexta e domingo no iFood, e o <strong>sábado</strong> é o dia com mais compras. Dá para começar só nas noites de fim de semana, sem largar o emprego.</p>
              <p className="mt-4 text-sm font-semibold">Fonte: InfoMoney</p>
            </div>
            <div className="rounded-panel border border-border border-t-2 border-t-gold bg-card p-7 shadow-[var(--shadow-subtle)]">
              <p className="font-display text-5xl font-bold text-gold">95%</p>
              <p className="mt-3 text-lg">dos pedidos de pizza no iFood acontecem no <strong>jantar</strong>, considerando todos os dias da semana.</p>
              <p className="mt-4 text-sm font-semibold">Fonte: Mercado & Consumo</p>
            </div>
            <div className="rounded-panel border border-border border-t-2 border-t-tomato bg-card p-7 shadow-[var(--shadow-subtle)]">
              <p className="font-display text-5xl font-bold text-tomato">Bairro</p>
              <p className="mt-3 text-lg">As <strong>pizzarias de bairro</strong> são as preferidas dos brasileiros. Seu ponto de partida pode estar perto: nas pessoas que moram na sua região.</p>
              <p className="mt-4 text-sm font-semibold">Fonte: pesquisa do Instituto Foodservice Brasil</p>
            </div>
          </div>
          <p className="mt-8 text-lg font-semibold">Esses números mostram o tamanho do mercado, mas começar é outra questão: como encaixar a produção na sua vida e chegar aos primeiros clientes?</p>
        </div>
      </section>

      {/* Diálogo interno */}
      <section aria-labelledby="dialogo-interno-title" className="px-5 py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-center text-sm font-bold uppercase tracking-[0.15em] text-tomato">O que passa pela sua cabeça</p>
          <h2 id="dialogo-interno-title" className="mt-4 text-center text-3xl font-bold leading-tight md:text-4xl">A oportunidade existe. Mas será que cabe na sua rotina?</h2>
          <ul className="mt-10 space-y-6">
            {internalDialogue.map((thought) => (
              <li key={thought} className="border-l-2 border-gold pl-5 font-display text-xl leading-relaxed text-espresso md:text-2xl">“{thought}”</li>
            ))}
          </ul>
          <div className="mt-10 border-t border-border pt-8">
            <p className="text-lg leading-relaxed text-muted-foreground">Essas dúvidas fazem parte da decisão. Por isso, o começo precisa ser organizado: saber o que comprar, quanto produzir e quanto cobrar antes de aceitar os pedidos.</p>
            <p className="mt-5 font-display text-2xl font-bold leading-relaxed text-tomato">E não basta a pizza ficar boa. Quem mora perto precisa descobrir que você está vendendo.</p>
          </div>
        </div>
      </section>

      {/* 3. Diferencial */}
      <section className="bg-espresso px-5 py-20 text-cream">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="inline-block rounded-full bg-tomato px-4 py-1 text-sm font-bold uppercase tracking-wide">Nosso diferencial</span>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-sun md:text-5xl">Seu cardápio na frente de quem mora perto</h2>
            <p className="mt-5 text-lg opacity-90">
              Os anúncios pagos no Instagram e no Facebook permitem divulgar seu cardápio na região que você atende. Assim, a divulgação trabalha a seu favor: apresenta sua pizza a possíveis clientes e pode ajudar a transformar o interesse em pedidos.
            </p>
            <ol className="mt-8 space-y-4">
              {steps.map(([t, d], i) => (
                <li key={t} className="flex gap-4 rounded-panel border border-gold/25 p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold font-display text-xl font-bold text-espresso">{i + 1}</span>
                  <p className="min-w-0 pt-2"><strong className="text-sun">{t}</strong> {d}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative">
            <img src={phoneAd} alt="Ilustração de anúncio de pizza no celular" width={1024} height={1024} loading="lazy" className="w-full rounded-panel" />
            <span className="pointer-events-none absolute bottom-3 right-4 text-[10px] font-medium tracking-wide text-cream/35">Imagens ilustrativas</span>
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-6xl text-center">
          <h3 className="font-display text-2xl font-bold text-sun md:text-3xl">A tela real do Facebook, clique por clique</h3>
          <p className="mx-auto mt-3 max-w-2xl text-lg opacity-90">Você acompanha cada clique junto com a aula, bem de perto. É muito fácil de acompanhar.</p>
        </div>
      </section>

      {/* Vídeo do meio */}
      <section className="px-5 pt-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-5 text-3xl font-bold md:text-4xl">Veja como esse caminho funciona na prática com o Gil, fundador do método</h2>
          <video controls playsInline preload="metadata" poster={meioPoster.url} width={1280} height={720} aria-label="Vídeo do Método Pizza e Renda" className="w-full rounded-panel border border-gold/40 object-cover shadow-[var(--shadow-subtle)]">
            <source src={meioVideo.url} type="video/mp4" />
          </video>
        </div>
      </section>

      {/* Quem ensina: texto logo abaixo do vídeo do fundador */}
      <section aria-labelledby="fundador-title" className="px-5 pb-20 pt-10">
        <div className="mx-auto max-w-4xl rounded-panel border border-gold/40 bg-card p-8 shadow-[var(--shadow-subtle)] md:p-12">
          <p className="text-center text-sm font-bold uppercase tracking-[0.15em] text-tomato">Quem ensina</p>
          <h2 id="fundador-title" className="mt-4 text-center text-3xl font-bold leading-tight md:text-4xl">Gil, fundador do Método Pizza e Renda</h2>
          <video controls playsInline preload="metadata" poster={fundadorPoster.url} width={1280} height={720} aria-label="Vídeo da história do fundador" className="mt-8 w-full rounded-panel border border-gold/40 object-cover shadow-[var(--shadow-subtle)]">
            <source src={fundadorVideo.url} type="video/mp4" />
          </video>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>Sou o Gil. Antes da pizzaria, trabalhei com carteira assinada. Conheço a rotina de terminar o expediente e ainda pensar em como aumentar a renda.</p>
            <p>Minha experiência vem de 10 anos de pizzaria e quatro lojas abertas. Foi dessa prática que nasceu o Método Pizza e Renda: um caminho organizado para quem está dando os primeiros passos.</p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {founderFacts.map((fact) => (
              <li key={fact} className="flex items-center gap-3 rounded-panel border border-border bg-cream px-4 py-3">
                <Check aria-hidden="true" className="h-5 w-5 shrink-0 text-tomato" />
                <span className="font-semibold">{fact}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 border-t-2 border-gold pt-8">
            <h3 className="text-2xl font-bold md:text-3xl">Como funciona</h3>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">Você entra na plataforma Kiwify, assiste às aulas no seu ritmo e avança uma etapa de cada vez: organizar a cozinha, fazer as primeiras pizzas, calcular custos e preços, montar o cardápio e buscar as primeiras vendas.</p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">Sempre que surgir uma dúvida, você chama no WhatsApp e continua de onde parou.</p>
          </div>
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
          {!learningPlan.salesAreGuaranteed && (
            <p className="mt-6 text-sm text-muted-foreground">As primeiras 20 vendas são uma meta, sem prazo ou resultado garantido. Os pedidos dependem da sua execução e da demanda na sua região.</p>
          )}
          <h3 className="mt-12 text-2xl font-bold">As respostas que você vai encontrar em cada módulo</h3>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map(([t, d], i) => (
              <article key={t} className="rounded-panel border border-border bg-card p-6 shadow-[var(--shadow-subtle)]">
                <span className="font-display text-4xl font-bold text-tomato">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-muted-foreground">{d}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 border-t-2 border-gold pt-8">
            <h3 className="text-2xl font-bold md:text-3xl">Acompanhamento pelo WhatsApp</h3>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">Na hora de colocar em prática, você não precisa ficar parado por uma dúvida. Um pizzaiolo e um gestor de tráfego profissional acompanham você pelo WhatsApp, tanto no preparo quanto na divulgação.</p>
          </div>
        </div>
      </section>

      {/* Quebra das 4 objeções */}
      <section aria-labelledby="objecoes-title" className="bg-muted px-5 py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-center text-sm font-bold uppercase tracking-[0.15em] text-tomato">Dúvidas antes de começar</p>
          <h2 id="objecoes-title" className="mt-4 text-center text-3xl font-bold leading-tight md:text-4xl">Agora que você conhece o caminho, o que falta para começar?</h2>
          <div className="mt-10 divide-y divide-border border-y border-border">
            {objections.map(({ question, answer }, index) => (
              <article key={question} className="py-7">
                <h3 className="text-xl font-bold leading-relaxed"><span className="mr-2 font-display text-tomato">{String(index + 1).padStart(2, "0")}</span>{question}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />

      {/* Garantia antes da matrícula */}
      <section className="bg-cream px-5 py-20">
        <div className="mx-auto max-w-3xl rounded-panel border border-gold/40 bg-card p-8 shadow-[var(--shadow-subtle)] md:p-12">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold font-display text-2xl font-bold text-espresso">7</span>
            <h2 className="text-2xl font-bold text-espresso md:text-4xl">Garantia incondicional de 7 dias</h2>
          </div>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
             Entre no curso, assista às aulas e teste as receitas. Se em até 7 dias você achar que o Método Pizza e Renda não é para você, é só pedir o reembolso que devolvemos 100% do valor pago, sem perguntas e sem burocracia.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">O curso está hospedado na plataforma Kiwify.</p>
           <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Não garantimos retornos financeiros por depender de diversos fatores.</p>
        </div>
      </section>

      {/* 5. Matrícula */}
      <section id="oferta" className="scroll-mt-4 bg-espresso px-5 py-20 text-center text-cream">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.15em] text-sun">Sua matrícula</p>
          <h2 className="mt-4 text-3xl font-bold text-sun md:text-5xl">Tudo isso faz parte da sua matrícula</h2>
          <ul className="mt-10 border-y border-gold/25 text-left">
            {includedItems.map((item) => (
              <li key={item} className="flex items-start gap-3 border-b border-gold/25 py-5 last:border-b-0">
                <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-sun" />
                <span className="leading-relaxed">{item}</span>
                <span className="ml-auto shrink-0 pl-3 text-sm font-bold text-sun">Incluído</span>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-12 max-w-2xl">
            <h3 className="text-3xl font-bold text-sun md:text-4xl">Dê o primeiro passo no seu ritmo</h3>
            <p className="mt-5 text-lg opacity-90">Se esse caminho faz sentido para você, sua matrícula é o próximo passo. Comece pela primeira aula, organize sua cozinha e avance uma etapa de cada vez.</p>
            {offer.price && (
              <div className="mt-8 rounded-panel border border-gold/40 bg-card p-7 shadow-[var(--shadow-subtle)]">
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
