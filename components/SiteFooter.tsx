import { blogLink } from '@/lib/blog';
import { homePath, contactHref } from '@/lib/services';
import { projectsPath } from '@/lib/projects';
import { whatsapp, WhatsIcon } from './Showcase';
export default function SiteFooter({ general = false }: { general?: boolean }) {
  return (
    <footer className="brand-footer">
      {!general && <a
        href={whatsapp}
        className="wa-float"
        data-contact-cta
        aria-label="Conversar com a Ravyt pelo WhatsApp"
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsIcon />
      </a>}
      <div className="frame">
        <div className="foot-grid">
          <div>
            <a href={homePath}>
              <img
                src="/brand/ravyt-logo-high-contrast.webp"
                alt="Ravyt Digital"
                width={900}
                height={300}
                loading="lazy"
              />
            </a>
            <p>Criação de sites profissionais, SEO e GEO.</p>
            <p>
              Teresina, Piauí
              <br />
              Atendimento em todo o Brasil.
            </p>
          </div>
          <div>
            <strong>Soluções</strong>
            <a href="/site-profissional">{general ? 'Valores e escopo dos sites' : 'Criação de sites'}</a>
            <a id={general ? 'aplicativos' : undefined} href="/desenvolvimento-de-aplicativos-em-teresina">Desenvolvimento de aplicativos</a>
            <a href={general ? '#simular-site' : contactHref}>Reformulação de sites</a>
            <a href="/criacao-de-sites-em-teresina">Criação de sites em Teresina</a>
            {general && <a href="/site-profissional#profissoes">Sites por profissão</a>}
            {!general && <>
              <a href="/criacao-de-sites-para-advogados">Sites para advogados</a>
              <a href="/criacao-de-sites-para-dentistas">Sites para dentistas</a>
            </>}
          </div>
          <div id="guias">
            <strong>Conheça a Ravyt</strong>
            <a href={projectsPath}>Projetos</a>
            <a href={blogLink}>Blog</a>
            <a href={general ? '#simular-site' : contactHref} data-quote-cta>
              {general ? 'Calcular orçamento' : 'Solicitar orçamento'}
            </a>
            <a href="/indique">Indique a Ravyt</a>
          </div>
          <div>
            <strong>Fale conosco</strong>
            {general ? <a href="#simular-site" data-quote-cta>Montar meu orçamento</a> : <a href={whatsapp} data-contact-cta>
              WhatsApp ↗
            </a>}
            <a href="https://www.instagram.com/ravyt.digital/">Instagram · @ravyt.digital ↗</a>
            <a href="https://www.linkedin.com/company/ravytdigital/">LinkedIn ↗</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} Ravyt Digital. Todos os direitos reservados.</span>
          <nav aria-label="Informações legais">
            <a href="#privacidade">Política de Privacidade</a>
            <a href="#termos">Termos de Uso</a>
          </nav>
        </div>
        <div className="dg-legal">
          <dialog id="privacidade" className="dg-legal-dialog" aria-labelledby="privacy-title">
            <div className="dg-legal-heading">
              <h2 id="privacy-title">Política de Privacidade</h2>
              <button type="button" data-close-legal>
                Fechar ×
              </button>
            </div>
            <div>
              <p className="dg-legal-date">Atualizada em 14 de novembro de 2026.</p>
              <h2>Responsável e finalidade</h2>
              <p>
                A Ravyt Digital, YTALA RAVENA DE SOUSA SILVA CABRAL CONTEUDO DIGITAL LTDA - ME, CNPJ
                26.114.696/0001-70, é responsável pelo tratamento das informações recebidas no atendimento. O site
                apresenta nossos serviços e recebe solicitações pelo formulário ou pelo WhatsApp.
              </p>
              <h2>Formulários de orçamento e parceria</h2>
              <p>
                Os formulários solicitam nome, empresa ou atividade, um contato e uma breve descrição. O formulário
                de orçamento também pede o tipo de projeto. A Ravyt usa essas informações para responder ao pedido
                e acompanhar o atendimento. Quando disponíveis, identificadores de campanha e códigos de indicação
                são usados para identificar a origem do pedido. Parceiros recebem apenas informações necessárias ao
                acompanhamento da indicação, conforme o acordo.
              </p>
              <h2>Serviços externos</h2>
              <p>
                O simulador calcula o orçamento no navegador. Ao abrir o resumo, as escolhas e o texto que você
                digitou são encaminhados ao WhatsApp para preencher a mensagem. Você decide se quer enviá-la à
                Ravyt. O uso do WhatsApp também fica sujeito à{' '}
                <a href="https://www.whatsapp.com/legal/privacy-policy" rel="noreferrer">
                  Política de Privacidade do WhatsApp
                </a>
                . A infraestrutura de hospedagem, Cloudflare e Sites, pode processar informações técnicas como IP e
                registros de segurança. Esses serviços podem tratar informações fora do Brasil conforme suas
                políticas e configurações.
              </p>
              <h2>Conservação e exclusão</h2>
              <p>
                Após o envio voluntário pelo formulário ou pelo WhatsApp, os dados recebidos pela Ravyt serão
                mantidos enquanto houver relacionamento entre você e a Ravyt, inclusive o atendimento da
                solicitação inicial. Após o encerramento desse relacionamento, os dados serão excluídos,
                ressalvados os registros cuja conservação seja exigida por obrigação legal ou regulatória. A
                exclusão é uma rotina operacional da Ravyt; este site não executa exclusão automática das mensagens
                ou dos registros mantidos pelos prestadores.
              </p>
              <h2>Proteção e seus direitos</h2>
              <p>
                Os eventos de medição implementados no site não incluem nome, telefone, conteúdo da conversa ou
                texto da mensagem. Evite informar senhas ou informações sensíveis. Você pode solicitar confirmação
                do tratamento, acesso, correção, informações sobre compartilhamento, revogação da autorização e
                exclusão quando aplicável. Escreva para <strong>contatoravyt@gmail.com</strong>, canal
                institucional de privacidade. Poderá ser necessário confirmar sua identidade para proteger seus
                dados.
              </p>
              <h2 id="cookies">Cookies e medição opcional</h2>
              <p>
                O armazenamento essencial lembra sua preferência de privacidade e a origem da campanha durante a
                sessão. Metricool, Google e Meta só são ativados com seu aceite para medir visitas e interações.
                Com seu aceite, o Google Analytics e o Google Ads podem usar cookies e identificadores de clique
                para atribuir ações a anúncios, sem incluir o conteúdo do formulário. Medimos a abertura do WhatsApp pela calculadora separadamente
                do envio do formulário. Esse clique não confirma o envio da mensagem. Não incluímos o texto do
                orçamento nesses eventos. Recusar a medição mantém o formulário disponível e a calculadora funciona normalmente.
                A escolha de medição pode ser revista no final da
                página.
              </p>
            </div>
          </dialog>
          <dialog id="termos" className="dg-legal-dialog" aria-labelledby="terms-title">
            <div className="dg-legal-heading">
              <h2 id="terms-title">Termos de Uso</h2>
              <button type="button" data-close-legal>
                Fechar ×
              </button>
            </div>
            <div>
              <p className="dg-legal-date">Atualizados em 14 de novembro de 2026.</p>
              <h2>Finalidade do site</h2>
              <p>
                Este site apresenta os serviços de criação de sites e aplicativos da Ravyt Digital para{' '}
                empresas e profissionais e recebe solicitações de orçamento pelo formulário ou pelo WhatsApp.
              </p>
              <h2>Limites e responsabilidades</h2>
              <p>
                Forneça informações corretas e contatos que você esteja autorizado a utilizar. O desempenho do
                projeto depende do escopo e das condições de uso. Prazos e responsabilidades de publicação são
                definidos na proposta.
              </p>
              <h2>Solicitação e contratação</h2>
              <p>
                O simulador informa o valor dos serviços selecionados. Quando há itens sob orçamento, o subtotal
                pode mudar após a avaliação desses itens. O formulário encaminha um pedido de orçamento à Ravyt. O
                protocolo identifica a solicitação para atendimento. Qualquer contratação depende de proposta e
                contrato próprios, com escopo, prazos e condições confirmados antes do início do serviço.
              </p>
              <h2>Uso dos materiais e disponibilidade</h2>
              <p>
                A marca, a identidade visual e os materiais da Ravyt são protegidos pelos direitos aplicáveis. Não
                utilize o site para spam, envio de dados de terceiros sem autorização ou tentativas de comprometer
                o serviço. Podem ocorrer manutenção e indisponibilidade temporária. Estas disposições não afastam
                direitos previstos na legislação aplicável.
              </p>
              <h2>Privacidade e canal institucional</h2>
              <p>
                O tratamento das informações segue a <a href="#privacidade">Política de Privacidade</a>. Dúvidas
                sobre privacidade podem ser encaminhadas a <strong>contatoravyt@gmail.com</strong>. Para
                atendimento comercial, use o formulário de orçamento.
              </p>
            </div>
          </dialog>
        </div>
      </div>
    </footer>
  );
}
