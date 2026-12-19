# Modelos e cotas

Atualizado em 18/12/2026.

## Quem usa o quê

| Agente | PC e conta | Principal | Reserva |
|---|---|---|---|
| `lead` | Ian | Claude Haiku 5.5 (Pro) | NVIDIA grátis, pelo OpenCode |
| `builder` | Ian | Claude Sonnet 5.5 (Pro) | NVIDIA grátis, pelo OpenCode |
| `spec-tester` | Kauã | Codex (ChatGPT) | NVIDIA grátis, com a conta do Kauã |
| `optimizer` | Michel | Antigravity (conta Google) | o `optimizer` do Kauã, no Codex |

A cota grátis do OpenCode acaba com cerca de 330 chamadas. Ela serve só para testes.

O `lead` e o `builder` ficam no Claude. Antes de passar qualquer um para a NVIDIA, rodar os testes dele com o modelo novo ([avaliação](../avaliacao/README.md)). **Atenção ao Antigravity grátis:** a cota só renova uma vez por semana, e o Google não publica o número ([planos](https://antigravity.google/docs/plans)). Se o treino gastar tudo, não sobra para a rodada oficial. O Michel anota a cota antes e depois do treino (Settings > Models). Se o treino usar mais de 20%, o `optimizer` oficial é o do Kauã.

## Fila de modelos

O BAND não troca de modelo sozinho. A troca é feita por nós, **entre um estágio e outro**, nunca no meio:

1. O estágio termina, com o relatório final do `lead`.
2. Conferir a cota de cada conta. Se restar menos de 40%, esperar voltar ou passar para a reserva.
3. Trocar o modelo no BAND e o cabeçalho do mandato (`Harness:`, `Model:`, `Effort:`), porque os jurados comparam os dois.
4. Abrir a sala nova do estágio seguinte e disparar.

A pausa entre salas não conta no tempo de entrega. Se um modelo trocar entre estágios, o `FACTORY.md` diz qual rodou em cada um.

## Criar a reserva da NVIDIA (10 min, cada um com a sua conta)

1. Criar a conta em https://build.nvidia.com e gerar uma chave de API.
2. No PowerShell: `opencode.cmd auth login`, escolher **NVIDIA** e colar a chave ali. A chave nunca vai para o chat nem para o GitHub.
3. Conferir com `opencode.cmd models nvidia`.
