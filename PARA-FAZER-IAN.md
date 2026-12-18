# PARA FAZER — Ian

```
+==========================================================+
|   >>>  TRABALHO EM PARALELO  <<<                         |
|   [ ]-->[ ]-->[ ]    o que voce pode ir adiantando       |
+==========================================================+
```

Última atualização: 18/12/2026. O prazo é 21/12, 14:00 de Brasília (envio planejado até 12:00).

## Agora: bloqueia o treino com os 4 agentes

- [ ] **Escolher o repositório do grupo** (decisão sua, 2 min). *Por quê:* os agentes do Kauã precisam ler e enviar código, e o `dark-factory-treino` é privado e só seu. *Opções:* um repositório público (recomendado para o `toy`, que não vale pontos) ou um privado com o Kauã convidado.
- [ ] **Kauã preparar o PC dele** (~20 min). *Por quê:* sem o clone do repositório do treino, os agentes dele não enxergam o código. *Como:* [passo a passo](docs/TRABALHO-EM-GRUPO.md#preparar-o-pc-do-kauã).
- [ ] **Kauã confirmar em que os agentes dele rodam**, OpenCode ou Codex (~10 min). *Por quê:* o cabeçalho do mandato tem que bater com o uso real, e os jurados comparam. *Como:* [CODEX.md](docs/CODEX.md).

## Antes da rodada oficial (19/12)

- [ ] **Deixar os "usage credits" desligados** em claude.ai → Settings → Usage (2 min). *Por quê:* se o limite do Pro acabar, o Claude Code para em vez de cobrar.
- [ ] **Não usar o Claude em outras conversas durante a rodada.** *Por quê:* o limite de 5 h e o semanal são os mesmos para tudo.
- [ ] **Copiar o `.claude/settings.local.json`** de `band-work\toy-result` para a pasta da rodada oficial. *Por quê:* ele impede que o seu `CLAUDE.md` global, plugins e conectores entrem no builder.
- [ ] Confirmar que Kauã e Michel estão no time na página do Starfield Labs (5 min). *Por quê:* sem isso, eles podem ficar fora da entrega.

## Decisões suas

- [ ] **Função do Michel.** Recomendação: cuidar da entrega (vídeo, PDF e `FACTORY.md`), que não depende dos agentes e hoje não tem dono. Alternativa: testar o dashboard do estágio 2 nos treinos. Decidir até 19/12.
- [ ] **Deixar o `dark-factory-hackathon` privado até 20/12?** Hoje ele está público, com os mandatos e a estratégia à vista dos concorrentes. Recomendação: voltar para privado; o time não perde acesso.

## Não bloqueia

- [ ] Ver o vídeo de boas-vindas: https://www.youtube.com/watch?v=9x3uJoTuqT4

## Perguntas para a organização (Discord do Starfield ou do BAND)

- [ ] O repositório da entrega precisa ser outro repo no GitHub, ou pode ser este com o histórico zerado?
- [ ] Um script de benchmark nosso fora de `stage-N/` conta como "código escrito à mão"?
- [ ] Com agentes em dois PCs, como juntar o uso dos dois no `usage.json`?
- [ ] Existe lista de modelos proibidos no evento? (O harness tem essa verificação, mas a lista não está no repositório.)

## Feito

- [x] Time: Ian, Kauã e Michel Hilario (entrou em 18/12). Todos com 18 anos ou mais.
- [x] Ubuntu 24.04 no WSL2, Docker e harness funcionando.
- [x] BAND Desktop, OpenCode e OpenRouter funcionando. Crédito no OpenRouter cancelado: a decisão é não gastar dinheiro.
- [x] Claude Code logado com o plano Pro, e o builder rodando nele com o Sonnet 5.5.
- [x] Pasta do builder isolada das suas configurações pessoais (testado em 18/12).
- [x] Treino do `toy` estágio 1 com lead e builder: aprovado no teste oficial em 18/12.
- [x] PR do Kauã (spec-tester, optimizer e Codex) revisado e mesclado.
- [x] Repositório privado do treino criado, só seu: https://github.com/Ianseventeen/dark-factory-treino
- [x] Kauã e Michel com permissão de escrita no `dark-factory-hackathon`.

---

```
+==========================================================+
|        ___                                               |
|   __  /   \  __      QUESTOES LEGAIS                     |
|  |  |/_____\|  |     o essencial para este projeto       |
|  |__|       |__|                                        |
+==========================================================+
```

Não é aconselhamento jurídico.

- **Licença MIT.** O evento exige entrega "MIT-compliant", e o LICENSE já está no repositório. Toda biblioteca usada precisa ter licença compatível. Fonte: página do evento, seção Prizes.
- **Propriedade do projeto.** Vocês continuam donos de tudo. O Starfield recebe uma licença para exibir o projeto e os jurados podem avaliá-lo. Fonte: https://starfieldlabs.ai/terms, seção 7.
- **Dados pessoais no repositório público.** O `room.json` sai do BAND **sem nenhuma censura**. Revisar antes de publicar (chaves, e-mails, caminhos com nome de usuário). Nos commits dos dois repositórios, o e-mail é o noreply do GitHub. Em 18/12, uma busca por padrões de chaves e senhas no histórico do projeto não achou nada; falta rodar o gitleaks.
- **Termos dos provedores de IA.** Cada um usa a própria conta. A Anthropic permite usar a assinatura no Claude Code original: https://code.claude.com/docs/en/legal-and-compliance. Para o Codex com a assinatura do ChatGPT, falta conferir os termos da OpenAI [A CONFIRMAR].
- **Prêmio e impostos.** Os vencedores podem ter que comprovar identidade e cuidam dos próprios impostos. O pagamento pode levar até 90 dias. Se houver prêmio, consulte um contador sobre a declaração de rendimento recebido do exterior. Fonte: https://starfieldlabs.ai/terms, seção 5.
