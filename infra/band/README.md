# Piloto de integração do BAND

Escopo de treino. O Worker recebe um POST autenticado de um agente offline
e pede ao GitHub que confira o cabeçalho do mandato em main. O 202 significa
apenas que o GitHub aceitou o disparo. Acompanhe o resultado em Actions.
O piloto não executa Codex, não acorda o agente, não lê tarefas nem responde à sala.
Não habilite durante a rodada oficial. As execuções e o nome do agente podem
ficar visíveis no repositório público. O conteúdo da mensagem é descartado.

## Teste sem credenciais

Na raiz, execute node infra/band/test.mjs com Node 24. A rede é simulada.
Confira as mudanças na branch e abra um PR. O workflow_dispatch só fica
disponível depois que o workflow estiver na branch padrão. Após revisão pelo
time, valide manualmente em Actions > Band mandate check > Run workflow,
em main, uma vez por agente. Se a política do repositório bloquear Actions,
pare e consulte o administrador.

## Teste opcional com o BAND

1. Use uma conta individual em um ambiente confiável. No Cloudflare Workers,
   crie um Worker de módulo com worker.mjs. Deixe ENABLED ausente.
   Desabilite logs de requisições e configure limitação de tráfego antes de testar.
2. Crie dois segredos aleatórios diferentes, por exemplo com 32 bytes cada
   codificados em hexadecimal. Salve como secrets SPEC_TOKEN e OPT_TOKEN.
   Use GH_TOKEN como secret com um token GitHub de curta duração limitado a
   este repositório e Actions: write. Essa permissão permite disparar outros
   fluxos também. Revogue ao terminar. Não inclua credenciais no Git,
   na URL ou em mensagens. Não use tokens do ChatGPT.
3. Defina ENABLED=yes somente durante o teste. No BAND Desktop da máquina
   responsável, em Runtime > Advanced > Wake this agent up with a webhook,
   use a URL HTTPS do Worker com /wake/spec-tester ou /wake/optimizer.
   Use o respectivo segredo no modo bearer. O piloto espera Authorization:
   Bearer <segredo>. Se o cliente usar assinatura Standard Webhooks, pare.
   Nunca remova a autenticação. Confirme a entrega real numa sala de treino
   com o agente offline. Teste uma menção por vez. Não use segredos reais
   no terminal da faculdade.
4. Verifique Actions. 401 indica credencial divergente, 503 configuração
   incompleta ou desativada, 502 falha de comunicação ou recusa pelo GitHub.
   Não repita automaticamente. Entregas repetidas podem disparar mais de uma
   execução. O grupo de concorrência serializa, mas não elimina repetições.
5. Para desligar, remova ENABLED, desmarque os webhooks no BAND, revogue o
   token do GitHub e remova os segredos e o Worker. Não há serviço persistente
   criado por este pacote.

Documentação
- https://docs.band.ai/band-desktop/agents
- https://docs.github.com/en/rest/actions/workflows#create-a-workflow-dispatch-event
- https://developers.openai.com/codex/github-action/
