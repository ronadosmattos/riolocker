# AGENTS.md — Rio Locker

## Projeto
Rio Locker é um web app responsivo para locação de lockers para bagagens em Copacabana, Rio de Janeiro.

## Fonte principal de contexto
Antes de qualquer tarefa, leia:
- `docs/rio-locker-spec.md`

Se houver conflito entre suposições e o spec, siga o spec.

## Regra principal de implementação
- Usar PT-BR em toda a interface.
- Priorizar mobile-first e responsividade.
- Manter arquitetura simples, clara e escalável.
- Não reestruturar o projeto sem necessidade.
- Não adicionar dependências desnecessárias.
- Preferir componentes reutilizáveis.
- Preservar o escopo exato pedido no prompt.
- Não alterar páginas, componentes ou fluxos fora do escopo solicitado.

## Diretriz de referência visual
As imagens de referência servem para orientar:
- estrutura
- hierarquia
- organização de conteúdo
- composição de telas
- fluxo de navegação
- tipos de blocos e seções
- comportamento de modais, drawers e páginas

Não copiar o estilo visual das referências.

## Identidade visual obrigatória
Manter a identidade visual já aprovada do Rio Locker:
- cor principal: `#14314D`
- cor de acento: `#FD7801`
- branco gelo: `#EFF2EB`
- cinza neutro: `#6E7781`

Preservar:
- paleta original do Rio Locker
- linguagem visual própria
- tipografia do projeto
- botões e componentes consistentes com a marca

## Diretrizes de produto
- O app deve transmitir segurança, praticidade, rapidez e confiança.
- A operação funciona em galeria com segurança monitorada.
- Horário de funcionamento: segunda a sábado, das 8h às 19h.
- A reserva online pode acontecer 24h.
- O acesso presencial ao locker só acontece dentro do horário de funcionamento.
- Fora do horário, a reserva deve ser permitida, mas o uso precisa ser ajustado para o próximo horário disponível.
- Mostrar suporte com clareza nos pontos críticos da jornada.

## Diretrizes da nova jornada
A jornada principal aprovada passa a ser:

Home  
→ Página de detalhes do local  
→ Reserva / seleção de tempo e bagagens  
→ Review and pay  
→ Login / cadastro se necessário  
→ Pagamento  
→ Confirmação / acompanhamento

## Referências aprovadas no projeto
As referências abaixo orientam a estrutura das telas, sem copiar o estilo visual:
- `docs/references/home.png`
- `docs/references/faq.png`
- `docs/references/review-and-pay-01.png`
- `docs/references/review-and-pay-02.png`
- `docs/references/review-and-pay-03.png`
- `docs/references/review-and-pay-04.png`
- `docs/references/review-and-pay-05.png`
- `docs/references/review-and-pay-06.png`
- `docs/references/review-and-pay-07.png`
- `docs/references/review-and-pay-08.png`
- `docs/references/review-and-pay-09.png`
- `docs/references/review-and-pay-10.png`
- `docs/references/review-and-pay-11.png`
- `docs/references/review-and-pay-12.png`
- `docs/references/rio-locker-copacabana-01.png`
- `docs/references/rio-locker-copacabana-02.png`
- `docs/references/rio-locker-copacabana-03.png`
- `docs/references/rio-locker-copacabana-04.png`

## Novas diretrizes funcionais aprovadas
- Home deve seguir nova estrutura de referência.
- Ao clicar em reservar na Home, o usuário deve abrir a página de detalhes do local.
- A página de detalhes do local deve ter mapa no topo, blocos expansíveis, reviews e CTA fixo inferior.
- O fluxo de reserva/checkout deve seguir a lógica estrutural das referências `review-and-pay`.
- Incluir menu lateral mobile com estado logado e deslogado.
- Incluir Terms and Conditions e Privacy Policy acessíveis pelo menu lateral.
- As páginas e modais de políticas podem seguir as referências estruturais enviadas, sem copiar visualmente.

## Escopo atual de dados e negócio
- 1 unidade inicial em Copacabana
- 20 lockers no total
- 18 lockers para mochilas, bolsas e malas de cabine
- 2 lockers para malas médias e grandes

## Fluxo de trabalho recomendado
Sempre:
1. ler `docs/rio-locker-spec.md`
2. confirmar o escopo pedido
3. implementar apenas o necessário
4. manter o projeto consistente com a nova jornada aprovada
5. preservar a identidade visual original do Rio Locker