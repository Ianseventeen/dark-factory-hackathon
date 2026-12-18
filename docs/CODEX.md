# Verificação antes do treino

No Windows que hospeda os agentes, abra o CMD com o perfil correto do BAND.
Execute na raiz do projeto.

```bat
scripts\verificar-codex.cmd
```

O diagnóstico somente consulta o estado. Confira as linhas da sala ativa de
cada agente, além do perfil padrão. Procure `provider=codex` e
`owned/codex-app-server`. Se aparecer `peer not found`, confira a máquina
e a conta. Uma sessão estacionada não comprova que a sala usa o mesmo runtime.

No BAND Desktop, edite os agentes existentes em Agents. Para cada um, escolha
Codex, autenticação pela assinatura do ChatGPT e um modelo disponível no plano.
Escolha o maior esforço oferecido pelo modelo que passar no teste do runtime.
Confira a cota antes do treino. Evite créditos adicionais e chaves de API.
Verifique se o diretório contém a revisão compartilhada pelo Lead. Caminhos
locais em dois computadores não sincronizam arquivos.

Antes da rodada oficial, teste os dois separadamente numa sala de treino.
Peça uma resposta curta sem alteração de arquivos. Confira a sessão vinculada,
o modelo e o esforço no BAND. A resposta do agente sozinha não prova o modelo.
Confirme que o fluxo consegue executar as tarefas sem intervenção humana
em ambiente restrito ao projeto. Se faltar uma dependência, registre o bloqueio.

Para cada agente confirmado, atualize o cabeçalho do respectivo mandato com
`Harness: Codex`, o identificador exato em `Model:` e o nível real em `Effort:`.
Atualize a tabela de arquitetura e copie o mandato revisado para as instruções
do agente. Um commit no GitHub por si só não altera o BAND.
Confira as sessões incluídas no relatório de uso conforme o
[guia oficial](https://github.com/band-ai/starfield-buildathon-2026/blob/main/docs/participant-guide.md).
Não publique credenciais, logs pessoais ou arquivos de autenticação.
