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
- [x] Criar o usuário Linux (`cliente`).
- [x] Ligar o Docker no Ubuntu (testado: Docker 29.6.2 responde de dentro do WSL).
- [ ] **Rodar o setup do harness** (pede a sua senha do Linux uma vez). *Por quê:* instala o que falta para rodar os testes oficiais. *~10 min.*
  `wsl -d Ubuntu-24.04 -- bash /mnt/c/Users/Cliente/Downloads/Ian/Hackathons/DarkFactory/scripts/setup-wsl.sh`
- [ ] **Criar a conta no BAND e instalar o BAND Desktop.** Conta grátis em https://app.band.ai; instalador em https://docs.band.ai/band-desktop/install. *Por quê:* é o gate 1. *~20 min.*
- [x] Decidir os modelos: só open-weight (via OpenCode + OpenRouter).
- [ ] **Criar a conta no OpenRouter** (https://openrouter.ai). Os modelos grátis bastam para os treinos. *Por quê:* todos os agentes usam modelos por ele. *~5 min.*
- [ ] **Colocar US$ 10 de crédito no OpenRouter até 17/12.** *Por quê:* os modelos grátis têm limite de uso e podem travar a rodada oficial no meio; os pagos open-weight custam centavos por milhão de tokens. A chave **não** vai no chat nem no repositório: vai no `opencode auth login`, que eu explico quando chegar a hora.
- [ ] **Instalar o OpenCode** no Windows: `npm install -g opencode-ai`. *~2 min.*

## Não bloqueia
- [x] Convite de colaborador enviado ao Kauã (promie0421). Falta ele aceitar em https://github.com/Ianseventeen/dark-factory-hackathon/invitations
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
