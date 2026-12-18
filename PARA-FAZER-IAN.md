# PARA FAZER — Ian

```
+==========================================================+
|   >>>  TRABALHO EM PARALELO  <<<                         |
|   [ ]-->[ ]-->[ ]    o que voce pode ir adiantando       |
+==========================================================+
```

Última atualização: 17/12/2026. O prazo é 21/12, 14:00 de Brasília (envio planejado até 12:00).

## Feito
- [x] Confirmar a composição do time (Ian e Kauã; Michel inscrito, mas ainda não ativo) e que todos têm 18 anos ou mais
- [x] Ubuntu 24.04 instalado no WSL2 (feito pelo Claude)
- [x] Repositório privado criado: https://github.com/Ianseventeen/dark-factory-hackathon

## Bloqueia o trabalho de amanhã (15/12)
- [x] Criar o usuário Linux (`cliente`).
- [x] Ligar o Docker no Ubuntu (testado: Docker 29.6.2 responde de dentro do WSL).
- [x] Rodar o setup do harness (verificado: Python 3.12, harness e Playwright funcionando).
- [x] Conta no BAND criada e BAND Desktop instalado (verificado: `band-desktop.exe` rodando).
- [x] Decidir os modelos: open-weight grátis (OpenCode + OpenRouter) e, no builder, o Claude Pro (decisão de 18/12).
- [x] Claude Code logado com o plano Pro (`claude auth status` mostra `subscriptionType: pro`).
- [x] Pasta de teste isolada: `toy-result/.claude/settings.local.json` desliga o seu `CLAUDE.md` global, os plugins `ecc`/`neon`, os conectores do claude.ai e as suas skills, e fixa o inglês (testado em 18/12). Repetir esse arquivo na pasta da rodada oficial.
- [x] Builder no BAND trocado para Claude Code + Claude Sonnet, "Use my Claude setup", permissão Auto (feito pelo Claude em 18/12; o builder respondeu "claude-sonnet-5-5" na sala).
- [ ] **Deixar os "usage credits" desligados** em claude.ai → Settings → Usage. *Por quê:* se o limite do Pro acabar, o Claude Code para em vez de cobrar.
- [ ] **Na rodada oficial, não usar o Claude Code em outras conversas.** *Por quê:* o limite de 5 h e o semanal são os mesmos para tudo.
- [x] Conta no OpenRouter criada.
- [x] OpenCode 1.19.6 instalado e ligado ao OpenRouter (verificado com `opencode.cmd auth list`). No PowerShell, use `opencode.cmd`.
- [x] ~~Colocar crédito no OpenRouter~~: cancelado em 17/12, a decisão é não gastar dinheiro.
- [x] OpenCode ativo no BAND Desktop (o lead e o builder responderam).

## Não bloqueia
- [x] Kauã (promie0421) aceitou o convite: colaborador com permissão de escrita (conferido em 18/12).
- [x] Passar ao Kauã o que ele precisa fazer (Ian conversou com ele em 15/12).
- [ ] Confirmar que o Kauã está no time na página do Starfield Labs.
- [ ] Ver o vídeo de boas-vindas: https://www.youtube.com/watch?v=9x3uJoTuqT4

## Perguntas para a organização (Discord do Starfield ou do BAND)
- [ ] O repositório da entrega precisa ser outro repo no GitHub, ou pode ser este com o histórico zerado?
- [ ] Um script de benchmark nosso fora de `stage-N/` conta como "código escrito à mão"?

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
- **Dados pessoais no repositório público.** O `room.json` sai do BAND **sem nenhuma censura**. Revisar antes de publicar (chaves, e-mails, caminhos com nome de usuário). Nos commits deste repositório, o e-mail é o noreply do GitHub.
- **Termos dos provedores de IA.** Usar conta de outra pessoa é proibido; cada um usa a própria conta. O uso de assinatura em automação está [A CONFIRMAR] nos termos da Anthropic e da OpenAI.
- **Prêmio e impostos.** Os vencedores podem ter que comprovar identidade e cuidam dos próprios impostos. O pagamento pode levar até 90 dias. Se houver prêmio, consulte um contador sobre a declaração de rendimento recebido do exterior. Fonte: https://starfieldlabs.ai/terms, seção 5.
