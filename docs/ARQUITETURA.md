# Proposta de arquitetura (14/12/2026)

Fonte das regras: [participant guide](https://github.com/band-ai/starfield-buildathon-2026/blob/main/docs/participant-guide.md).
O que não foi confirmado numa fonte está marcado como [A CONFIRMAR].

## Onde estão os pontos

| Critério | Peso | Para onde ele empurra |
|---|---|---|
| Exposure score | 30% | Escolher bem as atualizações do plano diário (§11 e §14 do stage-1) e passar nos testes escondidos. Os estágios 3 e 4 valem 70% desse critério. |
| Factory | 25% | Mandatos genéricos, chegar longe nos estágios e um FACTORY.md com custo, tempo e defeitos pegos. |
| Agent Teamwork | 25% | Trabalho dividido entre os agentes, revisões que mudam algo, zero intervenção humana na rodada enviada. |
| App | 20% | O dashboard do estágio 2. |

## O que os concorrentes fazem

Vimos 4 repositórios: mrpkk, Samson1371, Alkaid472 e sabeerhub.

- Todos montam a fábrica para cumprir um processo (Planner, Builder, Verifier) e nenhum mede a qualidade das decisões do serviço.
- **Samson1371** é o mais forte: Opus em todos os agentes, cada requisito do spec vira um critério de aceite numerado, e Reviewer e Verifier precisam aprovar o mesmo commit.
- **Alkaid472** usa um modelo open-weight gratuito pequeno e impõe os papéis dos agentes com permissões do OpenCode, não só com texto.
- Pontos fracos comuns: o FACTORY.md ainda está cheio de TODO, não há resultado de nenhum estágio e ninguém fala do Exposure score.

## O diferencial recomendado: "a fábrica que mede antes de entregar"

1. **Testes a partir do spec, antes do código.** Um agente lê o spec e transforma cada "deve" num teste caixa-preta, antes de ver qualquer implementação. Só 3–9% dos testes oficiais vêm no pacote, e cada teste escondido que falha tira pontos do Exposure.
2. **Simulador no ciclo.** Quando o job traz uma ferramenta de avaliação, um agente Otimizador mede a política do serviço contra a política inicial do spec. Ele só aceita uma mudança de política se ela reduzir a perda sem quebrar nenhuma regra. O resultado vai para o FACTORY.md em números: perda da política inicial × a nossa, por estágio.

As duas coisas são escritas de forma genérica no mandato ("quando o job trouxer uma ferramenta de avaliação, meça contra ela"). Assim, outro time poderia apontar a fábrica para outro problema.

### Alternativas consideradas

| Opção | Custo | Ganho | Decisão |
|---|---|---|---|
| A. Simulador no ciclo (Otimizador) | ~1,5 dia | Exposure 30% + Factory "Effective" | **Recomendada** |
| B. Testes a partir do spec, antes do código | ~1 dia | Testes escondidos (que também afetam o Exposure) | **Recomendada, junto com A** |
| C. Falhas plantadas para provar que o revisor pega | ~0,5–1 dia | Narrativa "catches bad work" | Só se sobrar tempo em 20/12, nos treinos |
| MCP de memória entre jobs | ~1–2 dias | Nenhum critério; vai contra "saved agent memory empty" | **Fora da entrega** |

## Agentes (seats) do BAND Desktop

| Seat | É dono de | Não pode |
|---|---|---|
| `lead` | Lê o spec, cria a lista numerada de critérios de aceite, despacha e libera os estágios, cuida das tags do git | Escrever código do produto |
| `builder` | API, armazenamento, durabilidade, contrato HTTP, dashboard | Aprovar o próprio trabalho |
| `spec-tester` | Testes caixa-preta escritos a partir do spec antes de ver o código; roda o harness em modo isolado; aprova ou rejeita | Alterar código do produto |
| `optimizer` | Módulo de decisão (política) e o benchmark contra a política inicial; revisa o código do builder | Mexer na API sem passar pelo lead |

Builder e optimizer escrevem código e revisam o código um do outro. Isso deixa o trabalho dividido de verdade, que é o que o critério Teamwork lê do log.

## Proposta de Kauã para o treino com Codex

A tabela abaixo registra o plano anterior dos dois agentes de Kauã. A migração
depende da [verificação no computador que executa os agentes](CODEX.md).
Os cabeçalhos dos mandatos devem refletir a execução real antes do envio.

## Modelos: grátis, com o Claude Pro no builder (atualizado em 18/12)

Decisões: em 17/12, "não gastar dinheiro" (só modelos grátis); em 18/12, usar a assinatura Claude Pro do Ian no builder.

| Agente | Harness | Modelo | Custo |
|---|---|---|---|
| lead | OpenCode | `opencode/deepseek-v4.1-flash-free` | grátis |
| builder | Claude Code | `claude-sonnet-5-5` (effort medium) | sai do limite do plano Pro |
| spec-tester | OpenCode | `openrouter/nvidia/nemotron-3-ultra-550b-a55b:free` | grátis |
| optimizer | OpenCode | `opencode/deepseek-v4.1-flash-free` | grátis |

- O Claude Code roda logado no Pro do Ian, o que a Anthropic permite (binário original e assinatura do próprio usuário). Os usage credits ficam desligados: ao bater o limite, ele para em vez de cobrar. O limite de 5 h e o semanal são compartilhados com qualquer outro uso do Claude.
- A pasta de trabalho do builder tem um `.claude/settings.local.json` (fora do git) que desliga o `CLAUDE.md` global, os plugins pessoais, os conectores do claude.ai e as skills pessoais, e fixa respostas em inglês. Assim o builder só segue o próprio mandato, como a regra exige.
- O `usage.json` registra o builder, porque o harness lê sessões do Claude Code; os agentes no OpenCode vão à mão no FACTORY.md.
- As seções abaixo são o plano antigo de 14/12, mantido como histórico.

### Plano de 14/12 (substituído)

Todos os agentes rodam no **OpenCode**, que é um runtime suportado como seat no BAND Desktop, usando o **OpenRouter** como provedor [A CONFIRMAR: OpenRouter configurado dentro do OpenCode].
Rodar modelo local está descartado: o notebook tem um i5-8365U, 16 GB de RAM e nenhuma GPU dedicada, e o guia avisa que um modelo local disputa CPU com os checks.

Preços consultados na API do OpenRouter em 14/12/2026 (US$ por milhão de tokens, entrada/saída):

| Uso | Agente | Modelo (a validar no toy track) | Preço |
|---|---|---|---|
| Treinos | todos | `z-ai/glm-5.3:free`, `nvidia/nemotron-3-ultra-550b-a55b:free` | grátis |
| Rodada oficial | builder, optimizer | `deepseek/deepseek-v4-pro` | 0,73 / 1,58 |
| Rodada oficial | lead | `deepseek/deepseek-v4-flash` | 0,09 / 0,18 |
| Rodada oficial | spec-tester | `qwen/qwen3-coder-next` (outra família, para revisar com outro "olhar") | 0,12 / 0,80 |

- **Por que não usar 100% grátis na rodada oficial:** os modelos `:free` têm limite de requisições por minuto e por dia [A CONFIRMAR os números exatos]. Uma rodada com 4 agentes e 4 estágios faz milhares de chamadas, e se o limite travar no meio não dá para recomeçar a rodada enviada. O grátis serve para os treinos.
- **Orçamento estimado:** US$ 10–20 no total [A CONFIRMAR medindo no toy track]. Esse custo entra no FACTORY.md, que pede custo medido.
- O `usage.json` do harness só lê sessões do Claude Code e do Codex. Para o OpenCode, os tokens e o custo precisam ser reportados à mão no FACTORY.md, a partir do painel do OpenRouter.
- **Trade-off assumido:** modelos open-weight costumam errar mais que os fechados de ponta, e isso aumenta o risco de não chegar aos estágios 3 e 4. A mitigação é o próprio desenho da fábrica (testes a partir do spec, revisão cruzada e simulador). Ponto a favor: o evento declara foco em open-weight.

## Linguagem do serviço

Python com SQLite (modo WAL). O estado precisa sobreviver a um kill do container, e cada resposta tem limite de 1 s. O simulador (`world_N.py`) também é Python, então o optimizer consegue importá-lo direto [A CONFIRMAR que a performance atende o limite de 1 s com 50 requisições simultâneas].

## MCP

- O BAND já tem salas, tarefas e um plano por sala. A memória dele (Memory API) é só do plano Enterprise. Agentes conseguem se conectar a servidores MCP próprios (aba MCP do agente).
- Um MCP de memória entre jobs é justamente o que a regra "memória vazia" proíbe. Um MCP que começa vazio a cada rodada duplicaria o que a sala do BAND já faz. **Conclusão: o MCP fica fora da entrega.** Pode virar um projeto depois do hackathon.

## Cronograma

| Dia | Meta |
|---|---|
| 15/12 | BAND Desktop + 4 agentes + toy track de ponta a ponta |
| 16/12 | Mandatos v1; treino nos estágios 1 e 2 do Exposure |
| 17–18/12 | Treinos com os 4 estágios; ajustes nos mandatos; benchmark do optimizer funcionando |
| 18/12 à noite ou 19/12 | **Rodada oficial** (sala nova, repositório novo) |
| 20/12 | Folga para uma segunda rodada oficial, se precisar; room.json, usage.json, FACTORY.md, PDF, vídeo |
| 21/12 até 12:00 | Envio |
