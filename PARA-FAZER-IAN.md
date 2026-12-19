# PARA FAZER — Ian

```
+==========================================================+
|   >>>  TRABALHO EM PARALELO  <<<                         |
|   [ ]-->[ ]-->[ ]    o que voce pode ir adiantando       |
+==========================================================+
```

Última atualização: 18/12/2026. O prazo é 21/12, 14:00 de Brasília (envio planejado até 12:00).

## Agora: bloqueia o treino com os 4 agentes

- [ ] **Reiniciar o roteador** (5 min). *Por quê:* em 18/12 às 23h o Wi-Fi estava sem internet IPv4. Sem ela, o GitHub não abre e os agentes não trocam código. *Como:* tirar da tomada por 30 s, ligar e abrir https://github.com.
- [ ] **Abrir o BAND e ligar `lead` e `builder`** (1 min). *Por quê:* os dois estavam parados em 18/12 às 23h.
- [ ] **Kauã aceitar o convite** (1 min): https://github.com/Ianseventeen/projeto-sepultura-treino/invitations
- [ ] **Kauã preparar o PC** e informar o modelo exato do Codex (~30 min). *Como:* [passo a passo](docs/TRABALHO-EM-GRUPO.md#preparar-o-pc-do-kauã).
- [ ] **Michel preparar o PC com o Antigravity** até 19/12, 14:00 (~40 min). *Por quê:* ele vai rodar o `optimizer`. Se não der, volta o do Kauã. *Como:* [passo a passo](docs/TRABALHO-EM-GRUPO.md#preparar-o-pc-do-michel).

## Antes da rodada oficial (19/12)

- [ ] **Não usar o Claude em outras conversas durante a rodada.** *Por quê:* o limite de 5 h e o semanal são os mesmos para tudo.
- [ ] **Copiar o `.claude/settings.local.json`** de `band-work\toy-result` para a pasta da rodada oficial. *Por quê:* ele impede que o seu `CLAUDE.md` global, plugins e conectores entrem no builder.
- [ ] Confirmar que Kauã e Michel estão no time na página do Starfield Labs (5 min). *Por quê:* sem isso, eles podem ficar fora da entrega.

- [ ] **Criar a conta da NVIDIA** (10 min), como reserva do `lead` e do `builder`. *Como:* [passo a passo](docs/MODELOS-E-COTAS.md#criar-a-reserva-da-nvidia-10-min-cada-um-com-a-sua-conta). Antes de trocar, avise: o modelo novo precisa passar nos testes.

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
- [x] Modelos decididos em 18/12: `lead` no Claude Haiku, `builder` no Claude Sonnet, `spec-tester` no Codex do Kauã e `optimizer` no Antigravity do Michel.
- [x] Michel aceitou o convite do repositório do grupo.
- [x] Claude Code logado com o plano Pro, e o builder rodando nele com o Sonnet 5.5.
- [x] Usage credits desligados (conferido em 18/12).
- [x] 4 mandatos reescritos e testados com 8 cenários ([resultados](avaliacao/README.md)). Faltam 2 cenários do `spec-tester`.
- [x] Pasta do builder isolada das suas configurações pessoais (testado em 18/12).
- [x] Treino do `toy` estágio 1 com lead e builder: aprovado no teste oficial em 18/12.
- [x] PR do Kauã (spec-tester, optimizer e Codex) revisado e mesclado.
- [x] Repositório privado do treino criado, só seu: https://github.com/Ianseventeen/dark-factory-treino
- [x] Kauã e Michel com permissão de escrita no `projeto-sepultura` (nome novo do repositório, público).
- [x] Repositório público do grupo criado: https://github.com/Ianseventeen/projeto-sepultura-treino
- [x] Brecha fechada: o `lead` lia o seu `CLAUDE.md` pessoal pelo OpenCode (18/12).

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
