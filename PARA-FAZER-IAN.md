# PARA FAZER — Ian

```
+==========================================================+
|   >>>  TRABALHO EM PARALELO  <<<                         |
|   [ ]-->[ ]-->[ ]    o que voce pode ir adiantando       |
+==========================================================+
```

Última atualização: 14/12/2026. O prazo é 21/12, 14:00 de Brasília (envio planejado até 12:00).

## Feito
- [x] Confirmar a composição do time (Ian e Kauã; Michel inscrito, mas ainda não ativo) e que todos têm 18 anos ou mais
- [x] Ubuntu 24.04 instalado no WSL2 (feito pelo Claude)
- [x] Repositório privado criado: https://github.com/Ianseventeen/dark-factory-hackathon

## Bloqueia o trabalho de amanhã (15/12)
- [ ] **Criar o usuário Linux.** Rode `wsl -d Ubuntu-24.04` e crie usuário e senha. *Por quê:* o harness oficial só roda no WSL. *~3 min.*
- [ ] **Ligar o Docker no Ubuntu.** No Docker Desktop: Settings → Resources → WSL integration → ativar Ubuntu-24.04. *Por quê:* sem isso não é possível testar os containers dos estágios (gate 3). *~3 min.*
- [ ] **Criar a conta no BAND e instalar o BAND Desktop.** Conta grátis em https://app.band.ai; instalador em https://docs.band.ai/band-desktop/install. *Por quê:* é o gate 1. *~20 min.*
- [ ] **Decidir os modelos** (ver docs/ARQUITETURA.md, seção Modelos). *Até:* 15/12 à noite. Enquanto você não decidir, sigo com a recomendação híbrida.
- [ ] **Criar a conta no OpenRouter e colocar crédito** (sugestão: US$ 10–20), só se você aprovar o modelo híbrido. A chave **não** vai no chat nem no repositório: vai no `opencode auth login`, que eu explico quando chegar a hora. *~10 min.*

## Não bloqueia
- [x] Convite de colaborador enviado ao Kauã (promie0421). Falta ele aceitar em https://github.com/Ianseventeen/dark-factory-hackathon/invitations
- [ ] Confirmar que o Kauã está no time na página do Starfield Labs.
- [ ] Ver o vídeo de boas-vindas: https://www.youtube.com/watch?v=9x3uJoTuqT4

## Perguntas para a organização (Discord do Starfield ou do BAND)
- [ ] O repositório da entrega precisa ser outro repo no GitHub, ou pode ser este com o histórico zerado?
- [ ] Usar uma assinatura (Claude Pro, ChatGPT Plus) num agente do BAND é aceito?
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
