# Rio Locker — Especificação Base para Codex

## Objetivo do projeto
Desenvolver um web app responsivo para o **Rio Locker**, serviço de locação de armários para malas, mochilas e bolsas de viagem, com foco em reserva online, pagamento e liberação de acesso.

## Bloco 1 — Negócio

**Nome oficial**  
Rio Locker

**Descrição curta**  
Serviço de locação de armários para malas, mochilas e bolsas de viagem, com reserva online e acesso prático para viajantes em trânsito.

**Cidade/local**  
Rio de Janeiro — Copacabana

**Contexto operacional**  
A operação funciona dentro de uma galeria com segurança monitorada.

**Horário de funcionamento**  
Segunda a sábado, das 8h às 19h.

**Quantidade de armários**  
1 unidade inicial em Copacabana, composta por 2 módulos de armários, com 15 compartimentos cada, totalizando 30 espaços.

**Tamanhos / categorias de uso**  
- **P** — bolsas, mochilas pequenas e itens pessoais  
- **M** — mochilas grandes e malas de cabine  
- **G** — malas grandes de viagem de até 23 kg

Observação: a distribuição final por tamanho poderá ser ajustada conforme a medição física dos compartimentos instalados.

**Regras de uso**  
1. O armário é de uso individual e temporário, válido apenas durante o período contratado.  
2. É proibido armazenar itens ilícitos, perecíveis, inflamáveis, explosivos, armas, dinheiro em espécie, joias ou objetos de alto valor.  
3. O usuário é responsável por guardar corretamente seus pertences e conferir o fechamento do compartimento após o uso.  
4. O acesso ao armário e à área dos lockers é permitido apenas mediante código válido gerado para a reserva.  
5. Em caso de término do prazo contratado, poderá haver tolerância curta e, após esse período, incidência de cobrança adicional por atraso.  
6. Armários não liberados dentro do prazo poderão gerar bloqueio de acesso automático e acionamento do suporte.  
7. O uso do serviço implica aceitação integral dos termos e condições da locação.

**Preços e tempos sugeridos**  
- Até 3 horas — R$ 30,00  
- Até 6 horas — R$ 45,00  
- Até 12 horas — R$ 60,00  
- Até 24 horas — R$ 80,00

**Regra de atraso sugerida**  
- Tolerância de 15 minutos  
- Após a tolerância, cobrança adicional de R$ 10,00 por hora ou fração

## Bloco 2 — Fluxo

**Jornada completa do usuário**  
O usuário acessa o web app do Rio Locker, escolhe o tempo de locação, informa os dados básicos e seleciona o tipo de bagagem. O sistema indica automaticamente um armário compatível disponível. Em seguida, o usuário visualiza o resumo da reserva, realiza o pagamento online e recebe a confirmação com os códigos de acesso. Ao chegar ao local, utiliza o código da porta principal para entrar no espaço dos lockers e, depois, o código do armário para abrir o compartimento reservado. Durante a locação, o app exibe o tempo restante e oferece opção de extensão, se houver disponibilidade. Ao retornar, o usuário acessa novamente o local, abre o armário, retira seus pertences e encerra a reserva.

**Códigos de acesso**  
O sistema gera dois códigos por reserva:
- código da porta principal
- código do armário

Sugestão para MVP:
- códigos numéricos de 6 dígitos
- visíveis no app e enviados por email
- válidos apenas durante o período da reserva
- mensagem de segurança: “Não compartilhe seus códigos.”

**Porta principal**  
A porta principal funciona como acesso ao espaço físico onde estão os armários. O usuário só recebe o código após pagamento confirmado. Esse acesso deve ficar liberado durante a vigência da reserva, inclusive para retorno e retirada dos pertences.

**Armário**  
O armário será atribuído automaticamente pelo sistema conforme o tipo de bagagem selecionado e a disponibilidade. O usuário visualiza no app:
- número do armário
- código de abertura
- status da reserva
- instruções rápidas de uso

**Tempo restante**  
O app deve exibir um contador visível com o tempo restante da reserva, com alertas automáticos quando faltarem:
- 30 minutos
- 15 minutos
- 5 minutos

Também deve existir o botão: **Estender tempo de uso**.

**Atraso**  
Após o fim do período contratado, o sistema entra em status de atraso. Sugestão:
- tolerância de 15 minutos
- depois, cobrança adicional automática por hora ou fração
- se o atraso persistir, exibir instrução para regularização e botão de suporte

**Suporte**  
Para o MVP, o canal principal de suporte deve ser:
- WhatsApp
- botão fixo de ajuda no app
- email como canal complementar

CTA sugerido: **Precisa de ajuda? Fale com o suporte.**

## Bloco 3 — Visual

**Cores principais já definidas**  
- Cor de acento: `#FD7801`  
- Cor principal: `#14314D`

**Cores complementares sugeridas**  
- Branco gelo: `#EFF2EB`  
- Cinza neutro: `#6E7781`

**Tom da marca**  
Segurança, praticidade, rapidez e confiança para quem está em trânsito.

## Assets da marca
- Logo principal: `public/brand/logo-rio-locker.svg`
- Logo alternativo escuro: `public/brand/logo-rio-locker-dark.svg`
- Usar a logo principal no header e na tela inicial.

**Observações visuais**  
A identidade deve transmitir confiança e facilidade de uso. O azul escuro deve ser a base da interface. O laranja deve ser usado para destaques, CTAs, estados ativos e elementos de atenção. O branco gelo deve ser usado em fundos claros e áreas de respiro. O cinza neutro deve ser usado em textos secundários, bordas, divisórias e estados auxiliares.

## Bloco 4 — Técnico

**Stack confirmada**  
- React
- Next.js

**Decisões para MVP**  
- Banco de dados: mock agora, arquitetura preparada para integração real depois  
- Pagamento: sandbox agora  
- Painel admin: depois  
- Prioridade atual: fluxo principal do usuário funcionando de ponta a ponta no navegador

## Bloco 5 — Prioridade

**O que entra no MVP**  
- escolha do tempo de locação  
- seleção do tipo de bagagem  
- indicação automática de armário disponível  
- pagamento online em ambiente sandbox  
- geração e exibição dos códigos de acesso  
- visualização do tempo restante  
- extensão de tempo  
- login rápido por email  
- ajuda e suporte

**O que fica para fase 2**  
- versão para lojas de apps  
- painel administrativo robusto  
- histórico de reservas  
- notificações push  
- múltiplas unidades  
- promoções/cupons  
- versões multilíngues  
- integrações avançadas com hardware

## Diretriz final para implementação
O foco do projeto deve ser construir primeiro um MVP funcional, simples, claro e seguro, priorizando a jornada principal: **locar o espaço, pagar, receber acesso e acompanhar o tempo restante**. Evitar complexidades desnecessárias nesta fase.

