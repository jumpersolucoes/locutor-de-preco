import { createFileRoute, Link } from "@tanstack/react-router";

import marca from "@/assets/marca.png.asset.json";
import { CookieConsent, COOKIE_PREFERENCES_EVENT } from "@/components/landing/cookie-consent";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    meta: [
      { title: "Política de privacidade | Método Pizza e Renda" },
      { name: "description", content: "Entenda como o Método Pizza e Renda trata dados pessoais, cookies de publicidade e escolhas de privacidade." },
      { property: "og:title", content: "Política de privacidade | Método Pizza e Renda" },
      { property: "og:description", content: "Informações sobre dados pessoais, cookies e seus direitos segundo a LGPD." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

const sections = [
  ["quem-somos", "1. Quem somos"],
  ["dados", "2. Dados que coletamos"],
  ["finalidades", "3. Para que usamos"],
  ["cookies", "4. Cookies"],
  ["compartilhamento", "5. Compartilhamento"],
  ["transferencia", "6. Transferência internacional"],
  ["retencao", "7. Por quanto tempo guardamos"],
  ["direitos", "8. Seus direitos"],
  ["seguranca", "9. Segurança"],
  ["contato", "10. Contato"],
];

function PrivacyPage() {
  return (
    <div className="legal-page">
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <header className="nav is-scrolled">
        <div className="wrap nav-inner">
          <Link className="brand" to="/" aria-label="Método Pizza e Renda, página inicial">
            <img className="brand-mark" src={marca.url} alt="" width={160} height={153} />
            <span className="brand-name"><small>Método</small>Pizza e Renda</span>
          </Link>
          <Link className="legal-back" to="/">Voltar para a página inicial</Link>
        </div>
      </header>

      <main id="conteudo">
        <section className="legal-hero">
          <div className="wrap">
            <p className="kicker"><span>§</span>LGPD · Privacidade</p>
            <h1 className="display legal-title">Política de <em>privacidade</em></h1>
            <p className="legal-meta">Atualizada em 3 de dezembro de 2026</p>
          </div>
        </section>

        <div className="legal-body">
          <div className="wrap legal-grid">
            <aside className="legal-toc" aria-label="Nesta política">
              <p>Nesta política</p>
              {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
            </aside>
            <article className="legal-text">
              <p className="legal-lede">Esta política explica como o site do <strong>Método Pizza e Renda</strong> trata dados pessoais, de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, a LGPD). Ela vale para este site. A compra e o acesso ao curso acontecem na plataforma Kiwify, que tem termos e política próprios.</p>

              <h2 id="quem-somos">1. Quem somos</h2>
              <p>O Método Pizza e Renda é um curso desenvolvido pela Jumper Soluções, responsável pelas decisões sobre os dados tratados neste site.</p>
              <p>Contato para assuntos de privacidade: <a href="mailto:pizzaerenda@gmail.com">pizzaerenda@gmail.com</a>.</p>

              <h2 id="dados">2. Dados que coletamos</h2>
              <ul>
                <li><strong>Dados de navegação:</strong> endereço IP, tipo de navegador e dispositivo, páginas visitadas e data e hora de acesso, registrados pela hospedagem.</li>
                <li><strong>Dados de publicidade, somente com o seu consentimento:</strong> identificadores de cookies e eventos como a visita ao site e o clique para ir ao pagamento, coletados pelo Meta Pixel e, se ativado, pelo Google Ads.</li>
                <li><strong>Dados que você nos envia:</strong> nome, e-mail, telefone e o conteúdo da mensagem quando fala com a gente por e-mail ou WhatsApp.</li>
              </ul>
              <p>Este site não tem formulários e não coleta dados de pagamento. Os dados da compra são informados diretamente na Kiwify.</p>

              <h2 id="finalidades">3. Para que usamos e com qual base legal</h2>
              <div className="legal-table"><table>
                <thead><tr><th>Finalidade</th><th>Dados</th><th>Base legal (LGPD)</th></tr></thead>
                <tbody>
                  <tr><td>Manter o site no ar, seguro e funcionando</td><td>Navegação</td><td>Legítimo interesse (art. 7º, IX)</td></tr>
                  <tr><td>Medir e melhorar nossos anúncios no Meta e no Google</td><td>Publicidade</td><td>Consentimento (art. 7º, I)</td></tr>
                  <tr><td>Responder dúvidas e dar suporte</td><td>Dados que você nos envia</td><td>Execução de contrato e procedimentos preliminares (art. 7º, V)</td></tr>
                  <tr><td>Cumprir obrigações legais</td><td>Navegação</td><td>Obrigação legal (art. 7º, II)</td></tr>
                </tbody>
              </table></div>

              <h2 id="cookies">4. Cookies</h2>
              <p>Cookies são pequenos arquivos guardados no seu navegador. Usamos estes tipos:</p>
              <div className="legal-table"><table>
                <thead><tr><th>Nome</th><th>Tipo</th><th>Quem</th><th>Para que</th><th>Duração</th></tr></thead>
                <tbody>
                  <tr><td><code>pr-consent</code></td><td>Essencial</td><td>Pizza e Renda</td><td>Guardar a sua escolha sobre cookies</td><td>6 meses</td></tr>
                  <tr><td><code>_fbp</code></td><td>Publicidade</td><td>Meta</td><td>Medir visitas e conversões vindas de anúncios</td><td>90 dias</td></tr>
                  <tr><td><code>_gcl_au</code></td><td>Publicidade</td><td>Google, se ativado</td><td>Medir conversões vindas de anúncios</td><td>90 dias</td></tr>
                </tbody>
              </table></div>
              <p>Os cookies de publicidade <strong>só são ativados se você clicar em “Aceitar”</strong> no aviso de cookies. Você pode mudar de ideia em <button className="legal-link" type="button" onClick={() => window.dispatchEvent(new Event(COOKIE_PREFERENCES_EVENT))}>Preferências de cookies</button> ou apagar os cookies nas configurações do navegador.</p>

              <h2 id="compartilhamento">5. Com quem compartilhamos</h2>
              <ul>
                <li><strong>Meta Platforms e Google:</strong> dados de publicidade, somente com o seu consentimento.</li>
                <li><strong>Kiwify:</strong> plataforma onde você faz a compra e assiste às aulas.</li>
                <li><strong>Google Fonts:</strong> ao carregar as fontes, seu navegador acessa os servidores do Google.</li>
                <li><strong>Hospedagem do site:</strong> registra os dados de navegação necessários para entregar e proteger as páginas.</li>
                <li><strong>WhatsApp / Meta:</strong> quando você fala com a gente por esse canal.</li>
                <li><strong>Autoridades:</strong> quando houver obrigação legal ou ordem judicial.</li>
              </ul>
              <p>Não vendemos dados pessoais.</p>

              <h2 id="transferencia">6. Transferência internacional</h2>
              <p>Meta, Google e os fornecedores de hospedagem podem armazenar dados em servidores fora do Brasil, principalmente nos Estados Unidos. Essas transferências seguem o art. 33 da LGPD e as garantias contratuais oferecidas por essas empresas.</p>

              <h2 id="retencao">7. Por quanto tempo guardamos</h2>
              <p>Guardamos os dados apenas pelo tempo necessário para cada finalidade: os cookies pelo prazo indicado na tabela, os registros de acesso por até 6 meses e as conversas de suporte enquanto forem úteis para o atendimento. Depois disso, eles são apagados ou anonimizados.</p>

              <h2 id="direitos">8. Seus direitos</h2>
              <p>Pela LGPD, você pode, a qualquer momento:</p>
              <ul>
                <li>confirmar se tratamos dados seus e ter acesso a eles;</li>
                <li>corrigir dados incompletos, inexatos ou desatualizados;</li>
                <li>pedir anonimização, bloqueio ou eliminação de dados desnecessários;</li>
                <li>pedir a portabilidade dos dados;</li>
                <li>saber com quem compartilhamos seus dados;</li>
                <li>revogar o consentimento, sem prejuízo do que foi feito antes da revogação.</li>
              </ul>
              <p>Para exercer esses direitos, escreva para <a href="mailto:pizzaerenda@gmail.com">pizzaerenda@gmail.com</a>. Você também pode reclamar à Autoridade Nacional de Proteção de Dados em <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer">gov.br/anpd</a>.</p>

              <h2 id="seguranca">9. Segurança</h2>
              <p>O site usa conexão criptografada (HTTPS) e fornecedores com práticas reconhecidas de segurança. Nenhum sistema é totalmente imune a incidentes. Se algum acontecer e puder trazer risco a você, avisaremos você e a ANPD, como manda a lei.</p>

              <h2 id="contato">10. Contato</h2>
              <p>Para dúvidas ou solicitações sobre privacidade e dados pessoais, escreva para <a href="mailto:pizzaerenda@gmail.com">pizzaerenda@gmail.com</a>.</p>
              <p>Esta política pode ser atualizada. A data no topo da página mostra a última versão.</p>
            </article>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="wrap f-bottom">
          <p>© 2026 Método Pizza e Renda · Não garantimos o resultado, por depender de múltiplos fatores.</p>
          <p className="f-legal"><Link to="/">Página inicial</Link><button type="button" onClick={() => window.dispatchEvent(new Event(COOKIE_PREFERENCES_EVENT))}>Preferências de cookies</button></p>
        </div>
      </footer>
      <CookieConsent />
    </div>
  );
}
