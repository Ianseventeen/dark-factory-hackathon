# Como trabalhamos em grupo

Atualizado em 18/12/2026.

## De quem é cada agente

| Agente | Dono | Handle no BAND | Roda no PC de |
|---|---|---|---|
| `lead` | Ian | `@ianmoraiscosta/lead` | Ian |
| `builder` | Ian | `@ianmoraiscosta/builder` | Ian |
| `spec-tester` | Kauã | `@rodrigueskaua998/spec-tester` | Kauã |
| `optimizer` | Kauã | `@rodrigueskaua998/optimizer` | Kauã |

Michel está na sala e é colaborador do `dark-factory-hackathon`. A função dele ainda não foi definida.

Cada pessoa usa só a própria conta (BAND, Claude, ChatGPT, OpenRouter). Ninguém compartilha conta nem senha.

## Os repositórios

| Repositório | Para quê | Quem escreve |
|---|---|---|
| [dark-factory-hackathon](https://github.com/Ianseventeen/dark-factory-hackathon) | Mandatos, documentos e checklist | Pessoas |
| [dark-factory-treino](https://github.com/Ianseventeen/dark-factory-treino) (privado, só do Ian) | Código do treino feito com `lead` e `builder` | Agentes do Ian |
| Repositório do grupo (a definir) | Código dos treinos com os 4 agentes; precisa ser acessível ao Ian e ao Kauã | Agentes |
| Repositório da entrega (ainda não criado) | Rodada oficial: começa vazio e fica público na entrega | Agentes |

O mandato vale a partir do arquivo em `dark-factory-hackathon`. Depois de mudar um mandato, copie a versão nova para `mandates/` do repositório de resultado antes de começar a rodada.

## Como os agentes trocam código

Os agentes rodam em PCs diferentes, então um arquivo só existe para os outros depois do `git push`.

1. Cada PC tem o seu clone do repositório de resultado, e ele é o *Working directory* dos agentes daquele PC no BAND.
2. Antes de trabalhar ou testar: `git pull --no-rebase --no-edit`.
3. Depois de cada commit: `git push`. Se for recusado, fazer o `pull` do mesmo jeito e tentar de novo.
4. Nunca usar `amend`, `rebase` ou `push --force`: os jurados leem o histórico.
5. Nas mensagens vão o endereço do repositório, a branch e o hash completo, nunca um caminho local.

Essas regras estão nos 4 mandatos.

## Preparar o PC do Kauã

Depende da escolha do repositório do grupo. Nos comandos, troque `REPOSITORIO` pelo nome dele.

1. Ter permissão de escrita no repositório do grupo.
2. Ter Git e Docker Desktop instalados, com o Docker aberto.
3. Clonar o repositório do grupo e testar o acesso:

   ```powershell
   git clone https://github.com/Ianseventeen/REPOSITORIO "$HOME\band-work\REPOSITORIO"
   git -C "$HOME\band-work\REPOSITORIO" push --dry-run
   ```

4. No BAND, em `spec-tester` e `optimizer`: **Runtime > Configuration > Working directory** = a pasta do clone, com o caminho completo.
5. Dar `git pull` no `dark-factory-hackathon` e recarregar os dois mandatos em **Instructions**. Depois, **Restart**.
6. Para o teste oficial, o `spec-tester` precisa do harness dentro do WSL. O script é [scripts/setup-wsl.sh](../scripts/setup-wsl.sh).
7. Se os agentes forem rodar no Codex, seguir [CODEX.md](CODEX.md) e atualizar o cabeçalho dos mandatos.

## Regras da sala

- **Nos treinos:** depois do disparo, ninguém escreve na sala até o relatório final do `lead`. Assim o treino imita a rodada oficial.
- **Na rodada oficial:** sala nova, repositório novo e memória dos agentes vazia. O disparo é a única mensagem humana.
- **Menções entre agentes** só funcionam com o handle completo da tabela acima. No treino de 18/12, `@builder` sozinho não foi entregue.
- **Os dois PCs ligados e com internet** até o fim. Se um desligar, os agentes dele param.
- **Um teste pesado por vez**, porque testes em paralelo sobrecarregam o PC e falham por falta de tempo.

**Plano B:** se o treino com os 4 falhar por causa dos dois PCs, os 4 agentes rodam no PC do Ian, sem o Codex do Kauã.

## Relatório de uso (`usage.json`)

O comando `harness usage` lê os registros do Claude Code e do Codex do PC em que roda. O uso do Codex do Kauã fica no PC dele. O comando aceita outras pastas com `--home`, mas [A CONFIRMAR] com a organização como juntar dois PCs. O uso do OpenCode não aparece ali e precisa ser escrito à mão no `FACTORY.md`.
