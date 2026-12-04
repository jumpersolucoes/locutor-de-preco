import type { CSSProperties } from "react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const questions = [
  {
    question: "Preciso abrir um MEI para começar?",
    answer: "Para cadastrar seu delivery na 99Food, você precisa de um CNPJ. No iFood, o cadastro com CPF está disponível em algumas regiões, conforme as condições da plataforma. O MEI pode ser uma opção de formalização para quem atende aos requisitos. A abertura é gratuita e feita pela internet, no Portal do Empreendedor. Se decidir encerrar, a baixa também pode ser pedida online, com a regularização das obrigações e declarações devidas.",
    link: { label: "Acessar o Portal do Empreendedor ↗", href: "https://www.gov.br/mei" },
  },
  {
    question: "Preciso comprar um forno especial?",
    answer: "Você pode começar usando o forno do seu fogão. Para ganhar produtividade e ter mais controle sobre o preparo, recomendamos considerar um forno paulistano ou similar, adequado para pizzas. Dá para pesquisar opções usadas na OLX e no Facebook Marketplace, comparando preços e estado de conservação.",
  },
  {
    question: "Vou precisar de um investimento inicial?",
    answer: "Sim. Nossa estimativa para uma operação inicial enxuta é de aproximadamente R$ 1.500, aproveitando a estrutura que você já tem em casa. O valor depende dos utensílios disponíveis, dos preços na sua região e da quantidade que pretende produzir.",
  },
  {
    question: "O curso serve para fazer pizzas para a família e os amigos?",
    answer: "Sim. As receitas também podem ser usadas para preparar pizzas para a família e os amigos, mesmo que você não pretenda vender.",
  },
  {
    question: "Preciso investir para anunciar no Facebook e no Instagram?",
    answer: "Sim, os anúncios pagos exigem um orçamento separado. Comece com testes pequenos, usando R$ 15 como referência inicial, conforme as condições disponíveis na sua conta. Ajuste o orçamento à sua realidade e aos resultados das campanhas.",
  },
];

export function FaqSection() {
  return (
    <div className="faq">
      <div className="faq-side" data-reveal="">
        <h3 className="display h3">Ainda tem <em>dúvidas?</em></h3>
        <p>Confira os detalhes sobre estrutura, investimento e divulgação.</p>
      </div>
      <Accordion type="single" collapsible className="qa-list" data-reveal="" style={{ "--d": "80ms" } as CSSProperties}>
        {questions.map(({ question, answer, link }, index) => (
          <AccordionItem key={question} value={`faq-${index}`} className="qa">
            <AccordionTrigger className="qa-summary" icon={<span aria-hidden="true" className="qa-icon" />}>
              {question}
            </AccordionTrigger>
            <AccordionContent className="qa-a">
              <p>{answer}</p>
              {link && <p><a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a></p>}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
