# Modelo do disparo oficial

O disparo é a **única** mensagem humana da rodada. Mandamos um por estágio, cada um numa sala nova, só depois do relatório final do estágio anterior.

## Pode e não pode

| Pode | Não pode |
|---|---|
| O que construir, onde e com qual especificação | Escolher algoritmo, banco ou desenho |
| Como os agentes devem trabalhar | Contar o que falhou em treinos |
| Como rodar a verificação oficial | Citar ou adiantar algo de um estágio futuro |
| Quem está na sala | Escrever de novo porque algo travou |

Um disparo repetido conta como nova tentativa, e um "pode continuar" conta como condução.

## Texto (trocar o que está entre `< >`)

```text
@<handle do lead> Lead stage <N> of this job with your band. This message is the only human input; nobody will answer questions.

Result repository: <URL>, branch main. Each seat works in its own clone and shares work by push and pull.
Stage folder: stage-<N>/, a complete service with its own source, Dockerfile and RUN.md. <Só do estágio 2 em diante: Start by copying stage-<N-1>/ unchanged. Do not change earlier stage folders.>
Acceptance tests: tests/stage-<N>/. Working notes: NOTES.md.

Specification of this stage: <caminho>/challenges/exposure/spec/stage-<N>.md
Supplied checks and simulator of this stage: <caminho>/challenges/exposure/test/stage_<N>/ and world_<N>.py. Open only these files of that folder, by their exact path. They are a small part of what will be judged.

Official check, one run at a time, with a new name after --out every time:
<comando completo do harness, em WSL, com --stage <N>>
For the final verification of the stage add: --mode isolated
The last suite it runs belongs to the next stage and is expected to fail. The stage is claimed when it prints "claimed stage: <N>".

Seats in this room: <handles completos dos 4>.
Run independent work in parallel. Finish with your final report.
```

## Antes de enviar

- [ ] Sala nova, só com os 4 agentes e quem precisa ver. Todos do time avisados para não escrever.
- [ ] Repositório novo, com `mandates/` na versão final, commitado antes do disparo.
- [ ] Os 4 agentes reiniciados, sem memória, e com o modelo igual ao do cabeçalho do mandato.
- [ ] Clone atualizado e `git push` testado nos dois PCs. Docker aberto.
- [ ] Cota do Claude e dos outros modelos com folga.
- [ ] O texto cabe em 5.000 caracteres. Enviar em **uma** mensagem.
