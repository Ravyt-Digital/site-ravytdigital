# SEO da Ravyt Digital

Data da análise: 7 de dezembro de 2026. Domínio: https://ravytdigital.com.
Repositório confirmado pelo responsável: `Ravyt-Digital/site-ravytdigital`.
Base analisada: `a8cb0c6008172a46511689794cd715666d05291a`.

## Diagnóstico com evidências

| Verificação | Evidência observada | Decisão |
| --- | --- | --- |
| Página inicial | Um H1, idioma pt-BR, canonical próprio, description, Open Graph e Twitter presentes no DOM renderizado | Preservar a configuração existente |
| Dados estruturados | Organization com razão social, CNPJ, contatos e redes; WebSite, WebPage e Service presentes no navegador | Reutilizar a entidade de serviço nas duas páginas e ligar WebPage a mainEntity |
| Conteúdo comercial | Home e página de serviço atendiam à mesma busca; detalhes de preço existiam principalmente no simulador interativo | Distinguir a intenção da página de serviço com valores, escopo e preparação de materiais |
| Robots | Permite rastreamento geral; bloqueia /api/ e declara o sitemap; Cloudflare acrescenta sua política de robôs de treinamento | Preservar controles de treinamento; não confundir GPTBot com robôs de pesquisa |
| Sitemap | Três URLs: /, /site-profissional e /indique | Preservar; a proposta permanece noindex e os artigos do Blogger têm infraestrutura própria |
| Blog | https://blog.ravytdigital.com/ retornou ERR_CONNECTION_CLOSED no navegador desta sessão; a ferramenta web também falhou | Investigar DNS, HTTPS e configuração de domínio no Blogger; falha de acesso nesta sessão não comprova indisponibilidade global |
| Pesquisa pública | A consulta site:ravytdigital.com não trouxe resultados na ferramenta usada | Confirmar cobertura no Search Console; o resultado público não prova desindexação |
| Velocidade | Não houve medição de campo do CrUX, Lighthouse ou PageSpeed nesta análise | Não atribuir nota ou declarar aprovação dos Core Web Vitals |

## Alterações implementadas

- `/site-profissional`: título e descrição próprios para decisões de contratação; tabela de preços renderizada no servidor e alimentada por `pageOptions`, a mesma fonte do simulador.
- Distinção explícita entre valor da estrutura e custos de conteúdo, integrações e fornecedores. Sem criar oferta estruturada com preço parcial.
- Checklist de serviços, portfólio, contatos e responsabilidades; orientações de publicação e seis respostas às dúvidas de contratação.
- Home: resposta de preço consistente com o simulador e link para o detalhamento do investimento.
- Entidade Service compartilhada por home e serviço; WebPage.mainEntity e relação com BreadcrumbList na página de serviço.
- Sem avaliações, depoimentos, prazos, volumes de busca ou resultados comerciais inventados.

## Estratégia de conteúdo

Objetivo: gerar pedidos de orçamento de arquitetos, engenheiros e equipes em todo o Brasil. Conversão primária: conclusão do simulador e contato voluntário. Não foram acessados dados de conversão ou consultas da propriedade ravytdigital.com nesta etapa.

Os temas abaixo são hipóteses editoriais baseadas na oferta, nos exemplos conceituais e nas perguntas do site. Volume, dificuldade e demanda pagante não foram medidos.

| Pilar | Página responsável | Conteúdo complementar no Blogger | Próximo passo |
| --- | --- | --- | --- |
| Investimento e contratação | /site-profissional#investimento | Como definir o escopo do site de um escritório antes de pedir orçamento | Usar um exemplo de cálculo com o simulador real e discriminar custos externos |
| Portfólio de arquitetura | /site-profissional#materiais e /criacao-de-sites-para-arquitetos#projetos | Como explicar um projeto de arquitetura no portfólio, além das fotos | Demonstrar com Nina Valença, identificado como projeto conceitual |
| Apresentação de engenharia | /site-profissional#materiais e /criacao-de-sites-para-engenheiros#projetos | Como apresentar escopo, etapa e responsabilidade em um portfólio de engenharia | Demonstrar com Vértice Norte, sem tratá-lo como cliente real |
| Publicação e presença própria | /site-profissional#publicacao | Domínio, hospedagem e acessos: o que conferir na proposta do seu site | Explicar as opções reais e linkar o serviço correspondente |

### Sequência editorial sugerida

1. Resolver e verificar o acesso ao blog. Inventariar os artigos publicados antes de criar novos títulos ou URLs.
2. Consultar o Search Console do domínio correto e exportar páginas/consultas. Priorizar URLs que já recebam impressões, conforme intenção e conversão.
3. Revisar primeiro um artigo existente sobre portfólio ou contratação, se houver. Só criar um novo quando trouxer exemplo ou ferramenta próprios que ainda não estejam disponíveis.
4. Cada artigo deve ter autoria real, fontes necessárias, uma resposta clara à pergunta principal, títulos próprios e um link contextual para o trecho do serviço que ajuda na decisão.
5. Manter retorno do site para o blog e do blog para o serviço; verificar cada endereço antes de inserir links. Não publicar links de artigos adivinhados.
6. Comparar períodos de 28 dias e acompanhar impressões, cliques, CTR, consultas por tema e contatos válidos. Anotar data de publicação para não confundir mudança editorial com resultado comprovado.

## Busca com IA

As respostas de preço, escopo e materiais usam fatos da própria oferta. O mesmo serviço possui identidade e descrição consistentes nas páginas. Os conteúdos essenciais são renderizados no HTML, sem depender de interagir com o simulador para descobrir o preço-base.

Não há garantia de citação em assistentes. Nenhuma presença em ChatGPT, Perplexity ou AI Overviews foi medida. Não foi criado `llms.txt` como suposto requisito do Google. A documentação oficial recomenda conteúdo útil, rastreabilidade e SEO de base; não exige arquivo ou marcação especial para recursos de IA.

Fontes: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide e https://developers.google.com/search/docs/appearance/structured-data/organization.

## SEO programático

Não gerar páginas por cidade, profissão ou variações de palavras-chave nesta fase. O repositório consolidou intencionalmente as páginas de arquitetura e engenharia em seções da home e retirou os artigos locais em favor do Blogger. A implantação mantém esses redirecionamentos e respostas 410.

Condição para expansão: dados próprios suficientes para que cada URL resolva uma necessidade diferente, exemplos reais ou conceituais identificados, procura validada e revisão individual de conteúdo, canonical, navegação e sitemap. As primeiras opções são estudos de projetos com informações e imagens distintas, quando existirem e houver autorização, em vez de páginas clonadas por cidade.

## Pendências externas

- Confirmar a disponibilidade do domínio personalizado do Blogger e seu sitemap próprio.
- Conferir a propriedade **ravytdigital.com** no Google Search Console. A verificação realizada anteriormente em **marcaweb.pro** não verifica este domínio.
- Medir Core Web Vitals e desempenho em celular; não confundir resultado de build com medição de velocidade.
- Inspecionar as URLs após a publicação e observar recrawl e resultados ao longo das semanas.

## Validação e publicação

- Dependências instaladas com `npm ci --no-audit --no-fund` a partir do lockfile existente.
- CSS público sincronizado com `app/globals.css`.
- Build de produção concluído com `node node_modules/vinext/dist/cli.js build` no Windows. O script npm original depende de Bash; não foi alterado.
- Tipos do runtime gerados localmente com Wrangler; `node node_modules/typescript/bin/tsc --noEmit` aprovado. O arquivo de tipos gerado permanece ignorado pelo Git.
- `node --test tests/*.test.mjs`: 23 testes aprovados, incluindo navegação, canonical, sitemap, privacidade, formulários, preços renderizados e consistência das entidades.
- A prévia local iniciou, mas não ficou acessível ao navegador desta sessão; inspeção visual das alterações ainda não confirmada.
- O Worker de produção `site-ravyt-digital` está associado a `ravytdigital.com` e ao repositório confirmado. O painel da Cloudflare informou que o projeto está desconectado da conta Git. A CLI local também não está autenticada. Publicação pendente de restabelecer um desses meios de acesso, preservando a vinculação D1 comercial existente.

## Atualização de 23 de dezembro de 2026

- O domínio canônico passou a ser https://www.ravyt.digital. Na Cloudflare, ravytdigital.com redireciona por 301 para o mesmo caminho.
- `/criacao-de-sites-em-teresina` passa a responder à busca "criação de sites em Teresina". O título da home foi trocado para "Criação de Sites Profissionais" para as duas páginas não disputarem o mesmo termo.
- `/site-profissional` responde a "quanto custa um site profissional" logo no início e mostra os itens que mudam o preço. As somas usam `calculateEstimate`, a mesma função do simulador.
- Páginas para advogados e dentistas criadas depois de validar a procura em ferramenta de palavras-chave, como pedia a condição de expansão acima. Cada uma tem conteúdo próprio sobre as regras de publicidade da profissão, com link para a norma. Não há clientes, casos nem depoimentos.
- Revisar as regras da OAB e do CFO a cada seis meses. Em 2026 havia notícia de revisão do Provimento 205/2021.
- Pendente de decisão: `LocalBusiness` nos dados estruturados, que depende de confirmar endereço público, telefone e horários.

## Nichos avaliados em 24 de dezembro de 2026

- Critério: volume no Brasil (Semrush e Ubersuggest) e tipo de resultado na primeira página. Só entram nichos em que o Google mostra agências ou guias de criação de site.
- Páginas criadas: médicos, contabilidade, indústrias e corretoras de seguros.
- Descartados por intenção: psicólogos, nutricionistas, fisioterapeutas e barbearias (o Google mostra plataformas e aplicativos), arquitetura no termo "site para arquitetura" (programas de projeto) e casamento (sites de convite).
- Imobiliárias e corretores de imóveis têm muito volume, mas a primeira página é de sistemas com catálogo e CRM por assinatura. Só criar página se a Ravyt tiver uma oferta para isso.
- Revisar a Resolução CFM 2.336/2023 e a NBC PG 01 junto com as regras da OAB e do CFO. A Resolução CNSP 493/2026 muda o registro de corretores de seguros a partir de janeiro de 2027.

## Portfólio de projetos reais (24 de dezembro de 2026)

- `/projetos` reúne somente sites publicados de clientes, com dados em `lib/projects.ts`. Os estudos conceituais continuam nas páginas de arquitetura e engenharia, identificados como tal.
- A captura da Capoeira Haute-Savoie usa a segunda foto da galeria para não destacar menores de idade.
- O nome de cidade do CEREST aparece só no portfólio. A home e `/site-profissional` continuam sem citar a região, como já exigia o teste de geografia.
- Não publicar resultado, número ou depoimento sem dado e autorização do cliente.

## Links internos e artigo de custos (25 de dezembro de 2026)

- `/blog/quanto-custa-manter-um-site` usa os preços de `lib/site-upkeep.ts`, consultados em 25/12/2026. Revisar a cada seis meses e atualizar a data na legenda da tabela.
- A home e as páginas de serviço apontam para os guias do blog. Antes, os artigos só recebiam links do próprio blog e da página de preços.
- `app/loading.tsx` foi removido: dividia o HTML da home em pedaços fora de ordem para robôs que não executam JavaScript.
