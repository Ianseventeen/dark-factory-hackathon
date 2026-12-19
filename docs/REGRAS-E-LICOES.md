# Auditoria das regras e lições de outros times

Atualizado em 18/12/2026. Regras: [participant guide](https://github.com/band-ai/starfield-buildathon-2026/blob/main/docs/participant-guide.md), versão de 16/12 (commit `eaa253c`).

## Como pretendemos pontuar mais

Ninguém consegue garantir um resultado. Estas são as medidas que acompanhamos, na ordem do que vale mais:

| Critério | Peso | Nossa medida | Meta |
|---|---|---|---|
| Exposure score | 30% | Perda contra a política inicial, no simulador oficial, com sementes reservadas | Ganhar em todas as sementes, sem quebrar regra, pior resposta abaixo de 500 ms |
| Factory | 25% | [Testes dos mandatos](../avaliacao/README.md); estágios concluídos | Todos os cenários aprovados; 4 estágios |
| Agent Teamwork | 25% | Registro da sala: mensagens humanas, divisão do trabalho, rejeições que mudaram o código | 1 disparo por estágio e nada mais; nenhum agente acima de ~50% do trabalho |
| App | 20% | Tela testada no celular e no computador, em todos os estados; módulos pequenos | Nenhum defeito médio ou maior aberto |
| Desempate | - | Tempo entre a primeira e a última mensagem dos agentes | Menor que 6 h, sem trocar qualidade por pressa |

## Auditoria: estamos dentro das regras?

| Regra | Situação | O que falta |
|---|---|---|
| 3 ou mais agentes no BAND Desktop, cada um com mandato no nome dele, `Harness:` e `Model:` | 4 agentes, 4 mandatos | Conferir que o cabeçalho do `spec-tester` e do `optimizer` é o que o Kauã e o Michel rodam de fato |
| Troca de mensagens com `@handle` nos dois sentidos | Feita no treino entre `lead` e `builder` | Repetir na rodada oficial |
| `stage-1` constrói e responde num container limpo | Passou no `toy` | Fazer no Exposure |
| Mandatos genéricos | Verificação oficial não achou nenhum termo do desafio | Rodar de novo depois de cada mudança |
| Código escrito para a especificação, não para os testes | Está nos 4 mandatos, e há um cenário de teste com um teste visível errado | - |
| O disparo é a única mensagem humana | Nos treinos, ninguém escreve depois do disparo | Avisar os três do time |
| Instruções de fora da sala fazem parte do mandato | **Havia uma brecha, fechada em 18/12:** o `lead`, no OpenCode, lia o `CLAUDE.md` pessoal do Ian | O Kauã precisa conferir o mesmo no PC dele (`AGENTS.md` e `CLAUDE.md` globais) |
| Sala nova, repositório novo, memória vazia na rodada enviada | Planejado | Criar na hora |
| Não abrir a especificação do próximo estágio antes da hora | Está nos mandatos e é testado com uma isca | - |
| Não reescrever o histórico; pessoas não mexem em `stage-N/` | Está nos mandatos | - |
| `README.md`, `FACTORY.md`, `room.json`, `usage.json`, vídeo e apresentação | Não feitos | Dono a definir |
| Nada privado no `room.json`, que é público e sem censura | - | Revisar antes de publicar |

## O que aprendemos com outros times

Em 18/12 lemos 42 repositórios públicos do evento, e 21 já tinham as pastas dos 4 estágios. Usamos só ideias de processo. Nenhum código, texto ou solução do desafio foi copiado, e nada sobre o desafio entrou nos mandatos.

**Adotamos:**
- O `spec-tester` confere os próprios testes contra respostas erradas, para saber que eles conseguem falhar.
- Se o evento fornece um simulador, o `optimizer` usa esse, e separa sementes que só olha no fim.
- Um corte de tempo criado pelo próprio agente nunca pode descartar um resultado obrigatório.
- Nenhum agente espera dentro do turno: as mensagens só chegam quando o turno acaba.
- Nunca apagar um arquivo que funciona antes de o substituto rodar.
- Uma aprovação antiga não vale para um commit novo.
- Modelos só de texto não chamam ferramentas de imagem, porque isso derruba o turno.

**Erros que vimos e que não vamos repetir:**
- Dica de projeto ou de um estágio futuro dentro do disparo. O regulamento chama isso de condução, mesmo quando vem no início.
- Mensagem humana no meio da rodada para destravar um agente.
- `room.json` resumido ou feito à mão, em vez do download completo.
- Agentes fora do BAND Desktop.
- Nome do desafio dentro do mandato.
- Coordenador que programa ou faz o último commit sem revisão.
- Resumo da perda sem comparar com a política inicial.

## Riscos abertos

1. **Limite dos modelos grátis: confirmado.** Em 18/12, às 13:04, a cota grátis do OpenCode acabou depois de cerca de 330 chamadas no dia. As rodadas completas de outros times têm de 1.500 a 8.000 eventos. O grátis do OpenCode serve para testes, não para a rodada oficial. Depois que a cota volta, o agente não retoma sozinho.
2. **Limite de 5 h do Claude Pro**, no `builder`.
3. **Dois PCs.** Se um cair, metade da fábrica para.

O que reduz os três: **uma sala por estágio** (`room-1.json` a `room-4.json`), que o regulamento permite. Dá para esperar a cota voltar entre um estágio e outro, e a pausa entre salas não conta no tempo.
