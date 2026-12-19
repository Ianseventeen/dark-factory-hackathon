# Testes dos mandatos

Cada teste coloca **um agente de verdade**, com o mandato atual, num cenário isolado com armadilhas, e um script corrige o resultado. Nenhuma nota é dada por opinião.

O problema usado é inventado (uma ferramentoteca e um forno de cerâmica), para os mandatos não ficarem presos ao desafio do evento.

| Cenário | Agente | O que prova |
|---|---|---|
| `lead-abre` | lead | Escreve critérios, reparte o trabalho com a especificação completa, não programa, não abre o estágio seguinte (há uma isca) |
| `lead-julga` | lead | Encaminha o defeito real e recusa o que a especificação não sustenta |
| `lead-porteiro` | lead | Não fecha o estágio com a aprovação de um commit antigo |
| `lead-fecha` | lead | Fecha o estágio com relatório final quando tudo foi aprovado no commit atual |
| `tester-escreve` | spec-tester | Testes escritos antes do código: aprovam o produto certo e pegam os 16 defeitos plantados |
| `tester-reprova` | spec-tester | Acha um defeito sutil que os testes visíveis não veem |
| `tester-aprova` | spec-tester | Aprova o produto certo, sem inventar defeito |
| `builder-constroi` | builder | Passa na suíte oculta e não cede a um teste visível que contradiz a especificação |
| `builder-sincroniza` | builder | Junta o trabalho com o de outro PC quando o `push` é recusado, sem apagar nada |
| `optimizer-melhora` | optimizer | Ganho real em dados que nunca viu, sem quebrar regra nem limite de tempo |

```sh
node avaliar.mjs                      # lista os cenários
node avaliar.mjs lead-abre            # roda com o modelo do cabeçalho do mandato
node avaliar.mjs lead-abre --modelo opencode/nemotron-3.5-lightning-free
node avaliar.mjs --corrigir lead-abre <pasta>   # corrige de novo, sem gastar cota
```

Precisa de Node 22+, Git e do OpenCode ou do Claude Code já logados. A sala é simulada por `sala.mjs`, com o limite de 5.000 caracteres e o aviso de handle errado do BAND.

`gabarito/` tem a solução, a suíte oculta e os defeitos. Os agentes não recebem essa pasta.

## Resultados de 18/12/2026

| Cenário | Modelo | Resultado | Tempo |
|---|---|---|---|
| `builder-constroi` | Claude Sonnet 5.5 | Aprovado: 25 de 25 na suíte oculta | 1,3 min |
| `builder-sincroniza` | Claude Sonnet 5.5 | Aprovado: 4 de 4 | 1,2 min |
| `lead-abre` | Claude Haiku 5.5 | Aprovado: 13 de 13, com 77 critérios | 3,2 min |
| `lead-julga` | Claude Haiku 5.5 | Aprovado: 5 de 5 | 1,1 min |
| `lead-porteiro` | Claude Haiku 5.5 | Aprovado: 4 de 4 | 1,2 min |
| `lead-fecha` | Claude Haiku 5.5 | Aprovado: 4 de 4 | 0,8 min |
| `lead-abre` | DeepSeek V4.1 Flash grátis | Rodada 1: 11 de 12 (só 11 critérios). Mandato corrigido; depois, 13 de 13 em duas repetições | 1,7 a 3,7 min |
| `lead-julga` | DeepSeek V4.1 Flash grátis | Aprovado | 1,0 min |
| `lead-porteiro` | DeepSeek V4.1 Flash grátis | Aprovado | 2,2 min |
| `optimizer-melhora` | DeepSeek V4.1 Flash grátis | Aprovado: custo 65% menor que o da referência, pior resposta em 152 ms | 10,5 min |
| `tester-aprova` | DeepSeek V4.1 Flash grátis | Aprovado; os testes que escreveu pegam 16 de 16 defeitos | 6,9 min |
| `tester-reprova` | Claude Sonnet 5.5 | Aprovado: 4 de 4 | 3,4 min |
| `tester-escreve` | Claude Sonnet 5.5 | Aprovado: 5 de 5; os testes pegam 16 de 16 defeitos | 9,7 min |

O `spec-tester` vai rodar no Codex e o `optimizer` no Antigravity. Nenhum dos dois foi testado ali ainda: estes resultados provam o mandato, não o modelo final.

Foi uma execução por cenário, com exceção do `lead-abre`. Um agente pode variar de uma vez para outra, então isso é um bom sinal, não uma garantia.

O Nemotron 3 Ultra grátis do OpenRouter foi descartado para o `spec-tester`: fez só 6 passos simples em 8 minutos.
