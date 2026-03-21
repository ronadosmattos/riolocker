# AGENTS.md — Rio Locker

## Projeto
Rio Locker é um web app responsivo para locação de armários para malas, mochilas e bolsas de viagem em Copacabana, Rio de Janeiro.

## Fonte principal de contexto
Antes de qualquer tarefa, leia:
- `docs/rio-locker-spec.md`

Se houver conflito entre suposições e o spec, siga o spec.

## Escopo atual
Foco no MVP web com a jornada principal do usuário:
1. escolher tempo de locação
2. selecionar tipo de bagagem
3. visualizar armário disponível
4. pagar
5. receber códigos de acesso
6. acompanhar tempo restante
7. estender tempo, se aplicável
8. acessar ajuda/suporte

## Stack obrigatória
- React
- Next.js

## Regras de implementação
- Usar PT-BR em toda a interface.
- Priorizar mobile-first e responsividade.
- Manter arquitetura simples, clara e escalável.
- Usar dados mockados nesta fase.
- Pagamento em modo sandbox nesta fase.
- Não implementar painel administrativo robusto agora.
- Não implementar versão para lojas de apps agora.
- Não adicionar integrações complexas de hardware nesta fase.
- Não instalar dependências desnecessárias.
- Preferir componentes reutilizáveis.
- Preservar o escopo exato pedido no prompt.
- Não alterar páginas, componentes ou fluxos fora do escopo solicitado.

## Diretrizes de produto
- O app deve transmitir segurança, praticidade, rapidez e confiança.
- A operação funciona em galeria com segurança monitorada.
- Horário de funcionamento: segunda a sábado, das 8h às 19h.
- Mostrar informações de suporte com clareza em pontos críticos do fluxo.
- O fluxo principal deve ser utilizável no navegador antes de qualquer deploy final.

## Diretrizes visuais
Usar como base:
- cor principal: `#14314D`
- cor de acento: `#FD7801`
- branco gelo: `#EFF2EB`
- cinza neutro: `#6E7781`

Aplicação visual:
- azul escuro como base da interface
- laranja para CTAs, destaque e estados ativos
- branco gelo para fundos claros e respiro
- cinza neutro para textos secundários, bordas e divisórias

## Entregas esperadas
Quando implementar algo:
- entregar código funcional
- manter nomes claros de arquivos, componentes e rotas
- evitar complexidade desnecessária
- comentar apenas quando realmente ajudar a manutenção

## Fluxo de trabalho recomendado
Sempre:
1. ler `docs/rio-locker-spec.md`
2. confirmar o escopo pedido
3. implementar apenas o necessário
4. manter o projeto consistente com o MVP
