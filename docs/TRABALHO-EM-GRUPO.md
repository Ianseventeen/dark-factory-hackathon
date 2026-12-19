# Como trabalhamos em grupo

Atualizado em 18/12/2026.

## De quem é cada agente

| Agente | Dono | Handle no BAND | Roda no PC de |
|---|---|---|---|
| `lead` | Ian | `@ianmoraiscosta/lead` | Ian |
| `builder` | Ian | `@ianmoraiscosta/builder` | Ian |
| `spec-tester` | Kauã | `@rodrigueskaua998/spec-tester` | Kauã |
| `optimizer` | Michel | `@michelhluce/optimizer` (ainda não criado) | Michel |

Reserva do `optimizer`: o do Kauã, `@rodrigueskaua998/optimizer`. Só um dos dois entra na sala.

Michel está na sala e é colaborador do `projeto-sepultura`. Nos estágios, ele:

1. **Roda o `optimizer` no PC dele, com o Antigravity.** Isso divide a cota do Kauã. Passo a passo em [Preparar o PC do Michel](#preparar-o-pc-do-michel).
2. **Testa cada treino como usuário:** abre a tela no celular e no computador, tenta quebrar e anota o que falhou.
3. **Mede os treinos no simulador oficial:** a perda do nosso serviço contra a política inicial, em várias sementes.

O que ele achar vira regra **genérica** nos mandatos, antes da rodada oficial. Ninguém escreve código em `stage-N/`: pela regra, esse código não contaria.

Cada pessoa usa só a própria conta (BAND, Claude, ChatGPT, OpenRouter). Ninguém compartilha conta nem senha.

## Os repositórios

| Repositório | Para quê | Quem escreve |
|---|---|---|
| [projeto-sepultura](https://github.com/Ianseventeen/projeto-sepultura) | Mandatos, documentos e checklist | Pessoas |
| [dark-factory-treino](https://github.com/Ianseventeen/dark-factory-treino) (privado, só do Ian) | Código do treino feito com `lead` e `builder` | Agentes do Ian |
| [projeto-sepultura-treino](https://github.com/Ianseventeen/projeto-sepultura-treino) | Código dos treinos com os 4 agentes | Agentes |
| Repositório da entrega (ainda não criado) | Rodada oficial: começa vazio e fica público na entrega | Agentes |

O mandato vale a partir do arquivo em `projeto-sepultura`. Depois de mudar um mandato, copie a versão nova para `mandates/` do repositório de resultado antes de começar a rodada.

## Como os agentes trocam código

Os agentes rodam em PCs diferentes, então um arquivo só existe para os outros depois do `git push`.

1. Cada PC tem o seu clone do repositório de resultado, e ele é o *Working directory* dos agentes daquele PC no BAND.
2. Antes de trabalhar ou testar: `git pull --no-rebase --no-edit`.
3. Depois de cada commit: `git push`. Se for recusado, fazer o `pull` do mesmo jeito e tentar de novo.
4. Nunca usar `amend`, `rebase` ou `push --force`: os jurados leem o histórico.
5. Nas mensagens vão o endereço do repositório, a branch e o hash completo, nunca um caminho local.

Essas regras estão nos 4 mandatos.

## Preparar o PC do Kauã

1. Aceitar o convite do [projeto-sepultura-treino](https://github.com/Ianseventeen/projeto-sepultura-treino/invitations).
2. Ter Git e Docker Desktop instalados, com o Docker aberto.
3. Clonar o repositório do grupo e testar o acesso:

   ```powershell
   git clone https://github.com/Ianseventeen/projeto-sepultura-treino "$HOME\band-work\projeto-sepultura-treino"
   git -C "$HOME\band-work\projeto-sepultura-treino" push --dry-run
   ```

4. No BAND, em `spec-tester` e `optimizer`: **Runtime > Configuration > Working directory** = a pasta do clone, com o caminho completo.
5. Se houver `AGENTS.md` ou `CLAUDE.md` pessoal (`~/.codex/AGENTS.md`, `~/.config/opencode/AGENTS.md`, `~/.claude/CLAUDE.md`), desligar para os agentes. A regra trata esse texto como parte do mandato. No OpenCode: variável de ambiente `OPENCODE_DISABLE_CLAUDE_CODE=1`.
6. Dar `git pull` no `projeto-sepultura` e recarregar os dois mandatos em **Instructions**. Depois, **Restart**.
7. Para o teste oficial, o `spec-tester` precisa do harness dentro do WSL. O script é [scripts/setup-wsl.sh](../scripts/setup-wsl.sh).
8. Se os agentes forem rodar no Codex, seguir [CODEX.md](CODEX.md) e atualizar o cabeçalho dos mandatos.

## Preparar o PC do Michel

O BAND Desktop aceita o Antigravity, mas precisa de um componente à parte (`antigravity-acp`), que não vem no aplicativo do Antigravity. Nós ainda não testamos esse caminho.

1. Instalar Git, Docker Desktop e BAND Desktop, e entrar no BAND com a própria conta.
2. No PowerShell, com o BAND aberto, instalar o componente:

   ```powershell
   & "$env:LOCALAPPDATA\Programs\jam\bin\band.exe" provider install antigravity-acp
   ```

3. Entrar com a conta Google (abre o navegador):

   ```powershell
   & "$env:LOCALAPPDATA\Programs\jam\bin\band.exe" provider sign-in antigravity-acp
   ```

4. Clonar o repositório do grupo:

   ```powershell
   git clone https://github.com/Ianseventeen/projeto-sepultura-treino "$HOME\band-work\projeto-sepultura-treino"
   ```

5. No BAND, criar o agente `optimizer`: rodar em **Google Antigravity**, *Working directory* = a pasta do clone, e colar [mandates/optimizer.md](../mandates/optimizer.md) em **Instructions**.
6. Escolher o **Gemini Helium**, com thinking **High**, que está no plano grátis. Mandar ao Ian o nome exato que aparece no BAND, porque ele vai no cabeçalho do mandato.
7. Pedir ao agente para criar e apagar um arquivo de teste. Se aparecer pedido de permissão, liberar no BAND: na rodada oficial ninguém pode clicar.
8. Tirar as regras globais, se existirem: `AGENTS.md` e `GEMINI.md` em `~/.gemini/` e `~/.gemini/config/`, e a pasta `~/.gemini/config/rules/`. A regra do evento trata esse texto como parte do mandato.

**Prazo: 19/12, 14:00.** Se não funcionar até lá, ou se a cota grátis (que só renova por semana) não aguentar, volta o `optimizer` do Kauã.

## Regras da sala

- **Nos treinos:** depois do disparo, ninguém escreve na sala até o relatório final do `lead`. Assim o treino imita a rodada oficial.
- **Na rodada oficial:** sala nova, repositório novo e memória dos agentes vazia. O disparo é a única mensagem humana.
- **Menções entre agentes** só funcionam com o handle completo da tabela acima. No treino de 18/12, `@builder` sozinho não foi entregue.
- **Os três PCs ligados e com internet** até o fim. Se um desligar, os agentes dele param.
- **Um teste pesado por vez**, porque testes em paralelo sobrecarregam o PC e falham por falta de tempo.

**Plano B:** se o treino com os 4 falhar por causa dos PCs separados, os 4 agentes rodam no PC do Ian, sem o Codex do Kauã.

## Relatório de uso (`usage.json`)

O comando `harness usage` lê os registros do Claude Code e do Codex do PC em que roda. O uso do Codex do Kauã fica no PC dele. O comando aceita outras pastas com `--home`, mas [A CONFIRMAR] com a organização como juntar dois PCs. O uso do OpenCode e do Antigravity não aparece ali e precisa ser escrito à mão no `FACTORY.md`.
