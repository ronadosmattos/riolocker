# Rio Locker — Especificação Base Atualizada

## Objetivo do projeto
Desenvolver um web app responsivo para o Rio Locker, serviço de locação de lockers para bagagens em Copacabana, com foco em reserva online, visualização do local, checkout e jornada clara no navegador.

---

## Bloco 1 — Negócio

### Nome oficial
Rio Locker

### Descrição curta
Serviço de locação de lockers para malas, mochilas e bolsas de viagem, com reserva online e acesso prático para viajantes em trânsito.

### Cidade/local
Rio de Janeiro — Copacabana

### Contexto operacional
A operação funciona dentro de uma galeria com segurança monitorada.

### Horário de funcionamento presencial
Segunda a sábado, das 8h às 19h.

### Regra de reserva
A reserva online deve funcionar 24h por dia.  
Fora do horário de funcionamento presencial, o usuário pode reservar normalmente, mas o início do uso deve ser ajustado automaticamente para o próximo horário disponível de operação.

---

## Bloco 2 — Estrutura real dos lockers

### Quantidade real de espaços
Com base no projeto técnico enviado, a unidade de Copacabana possui:

- 20 espaços de locação no total
- 18 espaços para mochilas, bolsas e malas de cabine
- 2 espaços para malas médias e grandes

### Distribuição
- 12 portas ESP
- 6 portas G
- 2 portas GG

### Tamanhos úteis
- ESP: 287 x 390 x 575 mm
- G: 287 x 390 x 575 mm
- GG: 924 x 390 x 575 mm

### Classificação operacional para o app
#### Pequeno / Cabine
- mochilas
- bolsas
- malas de bordo
- 18 vagas

#### Médio / Grande
- malas médias
- malas grandes compatíveis
- 2 vagas

### Regra de comunicação
Evitar prometer que qualquer mala de 23 kg sempre cabe.  
O app deve comunicar compatibilidade por dimensão/tipo de volume.

---

## Bloco 3 — Nova jornada aprovada

### Jornada principal
Home  
→ Página de detalhes do local  
→ Reserva / seleção de tempo e bagagens  
→ Review and pay  
→ Login / cadastro se necessário  
→ Pagamento  
→ Confirmação / acompanhamento

### Regra geral de design
As referências visuais devem ser usadas como base de:
- estrutura
- hierarquia
- fluxo
- composição

Não copiar o estilo visual das referências.

Manter:
- identidade do Rio Locker
- paleta original
- componentes próprios
- linguagem visual do projeto

---

## Bloco 4 — Home

### Direção aprovada
A Home deve seguir a nova estrutura de referência enviada pelo cliente, mantendo a identidade visual do Rio Locker.

### Comportamento principal da Home
Ao clicar em **Reservar**, o usuário não vai direto para o fluxo de reserva.  
Ele deve abrir primeiro a página de detalhes do local do Rio Locker em Copacabana.

### Referência principal da Home
- `docs/references/home.png`

---

## Bloco 5 — Página de detalhes do local

### Referências visuais
- `docs/references/rio-locker-copacabana-01.png`
- `docs/references/rio-locker-copacabana-02.png`
- `docs/references/rio-locker-copacabana-03.png`
- `docs/references/rio-locker-copacabana-04.png`

### Estrutura aprovada
A página de detalhes do local deve conter:

- mapa no topo
- marcador visual do Rio Locker
- informação de distância/tempo aproximado até a galeria
- nome do local: **Rio Locker Copacabana**
- blocos de informação rápida com ícones
- aviso de reserva online obrigatória, se aplicável
- seção de localização
- seção **How it works / Como funciona**
- seção de horário de funcionamento
- seção de proteção/segurança
- seção de FAQ
- seção de avaliações de clientes
- CTA fixo inferior com preço + botão de reservar

### Comportamento esperado
- layout mobile-first
- mapa acima da dobra
- blocos expansíveis
- reviews próximos da base
- CTA fixo inferior

---

## Bloco 6 — Fluxo Review and Pay

### Referências visuais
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

### Estrutura aprovada do fluxo
A etapa de checkout deve evoluir para uma experiência inspirada nessas referências, com:

- tela de **Review and pay**
- resumo do local
- resumo de data/horário
- resumo da quantidade de bagagens
- ações rápidas de edição
- seção **Price details**
- promo code
- taxa de proteção destacada
- total final
- CTA fixo inferior para pagamento

### Bottom sheets / modais aprovados
#### Modal de horário
- título **When?**
- seleção entre modos
- campos de check-in e checkout
- botão **Save**

#### Modal de promo code
- título **Add promo code**
- campo de entrada
- CTA próprio

#### Modal explicativo da taxa de proteção
- explicação da taxa
- benefícios listados
- CTA **Got it**

#### Modal de login / cadastro
- login com Google
- login por e-mail
- entrada de senha
- cadastro com nome, e-mail, senha e consentimento
- mensagem de sucesso após signup

---

## Bloco 7 — FAQ

### Referência visual
- `docs/references/faq.png`

### Direção aprovada
A área de FAQ deve seguir a organização estrutural da referência:
- lista expansível
- hierarquia clara de perguntas
- experiência simples e mobile-first

---

## Bloco 8 — Menu lateral

### Direção aprovada
O app deve incorporar um menu lateral mobile (drawer), mantendo o visual próprio do Rio Locker.

### Estado deslogado
- avatar
- chamada para login
- texto de apoio
- CTA de login

### Estado logado
- avatar
- nome do usuário
- My account
- Orders
- Log out

### Itens aprovados
#### Navegação
- Destinations

#### Conta
- My account
- Orders
- Log out

#### Ajuda
- FAQ
- Contacts
- Support

#### Preferências
- Language
- Currency
- Terms and Conditions
- Privacy policy

#### Rodapé
- versão do app

---

## Bloco 9 — Terms and Conditions / Privacy Policy

### Direção aprovada
As telas/páginas de:
- Terms and Conditions
- Privacy Policy

devem seguir a lógica estrutural das referências enviadas:
- cabeçalho simples
- texto longo
- seções bem definidas
- linguagem jurídica/informativa
- experiência mobile-first

### Observação importante
As imagens atuais dessas políticas foram recebidas como referência estrutural, mas não devem ser transcritas literalmente a partir de screenshots comprimidos. Quando houver fonte legível ou arquivo textual/PDF, o conteúdo final poderá ser consolidado com precisão.

---

## Bloco 10 — Identidade visual

### Cores obrigatórias do projeto
- cor principal: `#14314D`
- cor de acento: `#FD7801`
- branco gelo: `#EFF2EB`
- cinza neutro: `#6E7781`

### Regra visual
As referências externas orientam estrutura e fluxo, não o estilo visual.  
O Rio Locker deve manter:
- sua própria paleta
- sua tipografia
- seu sistema de componentes
- sua linguagem visual

---

## Bloco 11 — Referências de imagens no projeto

### Lista final de arquivos de referência
- `docs/references/faq.png`
- `docs/references/home.png`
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

---

## Diretriz final
O foco da próxima fase é reorganizar a jornada e a estrutura das telas com base nas referências aprovadas pelo cliente, mantendo a identidade do Rio Locker e evoluindo o produto para uma experiência mais madura, clara e comercial, sem copiar o estilo visual dos apps de referência.