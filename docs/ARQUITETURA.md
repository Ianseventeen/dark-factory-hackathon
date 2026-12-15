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

## Modelos [decisão do Ian]

- **Recomendado (híbrido):** builder e optimizer no Claude Code. spec-tester e lead num modelo open-weight de código via OpenCode + OpenRouter; o modelo exato será escolhido em teste no toy track. Ter modelos diferentes no revisor ajuda a pegar erros diferentes, e ainda conversa com o foco open-weight do evento.
- **Risco:** o Claude Pro tem limite de uso por janela de horas. Uma rodada completa com 2 agentes no Claude pode estourar esse limite no meio, e na rodada enviada não pode haver reinício. Mitigação: usar Sonnet nos agentes Claude, ou uma chave de API com orçamento fechado [A CONFIRMAR medindo no toy track].
- Os termos de uso de assinatura (Claude Pro, ChatGPT Plus) como agente dentro do BAND ainda estão [A CONFIRMAR]. O BAND diz que cada agente usa "a sua própria assinatura ou chave". Ninguém usa a conta do outro: um agente Codex do Kauã roda na máquina e na conta dele.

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
