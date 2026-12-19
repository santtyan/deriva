---
name: deriva-dev
description: Fluxo de trabalho no jogo Deriva (demo.html, GDD): editar, verificar com simulação e fotos de tela, atualizar o artefato, commitar com segurança e respeitar os limites de conteúdo e das referências. Use ao mexer no jogo, no GDD ou ao publicar a demo.
---

# Deriva — fluxo de desenvolvimento

Leia `CLAUDE.md`, `PROXIMOS_PASSOS.md` e a seção relevante do `GDD.md` antes de mexer.

## 1. Escolha um quick win
Um passo pequeno, jogável, que já roda no navegador. Prefira o primeiro item aberto de `PROXIMOS_PASSOS.md`, a não ser que o usuário peça outra coisa. A ordem sugerida está no topo de `PROXIMOS_PASSOS.md` ("Esquecemos de algo?"). Se uma decisão de design depender do usuário (Skyrim, tamanho do jogo, ECO jogável), pergunte em vez de assumir; se ele corrigir o plano no meio do trabalho, leia o pedido novo antes de continuar.

## 1b. Design e filosofia (quando o pedido é ideia, não código)
- O GDD guarda a intenção (1.2: o jogo como aviso sobre a vida real), as lentes (1.3, 1.4) e o **elenco filosófico (6.1)**: cada filosofia vira personagem + enredo (missão de lealdade) + mecânica.
- Para "E X?": diga o que X pensa (curto, com obras; período tardio quando fizer sentido), ligue ao jogo e proponha no formato do elenco. **Só registre com o "sim"**; candidatos à espera vão para `PROXIMOS_PASSOS.md`.
- Sínteses de memória vêm marcadas "conferir"; não invente traço de personagem existente (leia a seção 6); a pergunta pode ser sobre a vida real e não sobre o jogo.
- Personagem do elenco age estritamente segundo a filosofia: antes de escrever fala ou reação, ler a coluna "Age assim" do GDD 6.1. Mecânica nova: encaixar como face de um sistema do GDD 6.2; se duas lentes ou mecânicas dizem a mesma coisa, propor fundir.
- **Universalizar (rotina):** para cada filósofo na fase tardia: o que pensa, o que já está no GDD, universais novos, aplicação em personagens, mecânicas e finais, cuidados; juntar sobreposições; registrar só com o sim. O Heidegger e o Nietzsche tardios já estão no GDD 6.3b.
- Mudança de design que afeta a demo (ex.: a Rosa poder recusar) vira item em `PROXIMOS_PASSOS.md`, não mudança silenciosa no código.

- **Fundir ou renomear personagem (checklist):** tabelas do elenco (6.1) e "O que a fusão fez" com seta, banco de lentes (1.4), sistemas (6.2), aplicações (6.3, 6.3b, 6.3c), finais e cenas (6.4), espinha (2.1, 2.2), seção 12, `CLAUDE.md`, `PROXIMOS_PASSOS.md`, memória; na demo, nomes visíveis e migração de saves em `iniciar`. Nomes só românicos ou brasileiros.
- **Pergunta com obra de referência ("tipo Duna?", "quantos são os…?"):** dar o fato da obra, o que a estrutura ensina, como fica no Deriva e o que não copiar; registrar só com o sim.

## 2. Edite
- Mudanças em `demo.html`: edições pontuais. O script é uma IIFE com seções comentadas: utilidades, dados do mundo (`IMPLANTES`, `PERSONAGENS`), estado, retratos, telas, cena da Rosa, cena do Ferro, missão (raycasting, `M.time`), desenho, HUD, loop e cenas de foto (`cenaDepuracao`).
- Texto do jogo em português do Brasil. Romance: sensual e intenso até o corte de cena, nunca explícito.
- Mecânicas novas entram como dados (ex.: `FORCAS`, `FRAQUEZAS`, `IMPLANTES`, `OPCOES_PLANO`) quando possível.

## 3. Verifique (simulação e fotos)
```bash
sed -n '/^<script>$/,/^<\/script>$/p' demo.html | sed '1d;$d' > <scratchpad>/demo.js && node --check <scratchpad>/demo.js
node tools/testar-demo.js demo.html
TOQUE=1 node tools/testar-demo.js demo.html
tools/fotos.sh <scratchpad> <sufixo> [cenas...]     # e depois abrir os PNG com Read
EXTRA=toque=1 LARGURA=844 ALTURA=390 tools/fotos.sh <scratchpad> toque missao   # celular
```
Se mudou algo que o teste não alcança (nova tela, novo botão, novo estado, novo ponto ou personagem na nave), estenda `tools/testar-demo.js` (ele já prova: pontos da nave alcançáveis, ninguém sai do chão nem entra em móvel, cada ponto abre o que deve, conversa ao vivo abre e encerra) e, para o que é visual, adicione uma cena em `cenaDepuracao` e em `tools/fotos.sh`. Ao refatorar o motor compartilhado (`desenharParedes`, `projetor`), tire foto da missão **antes e depois** e compare. **Olhe as fotos antes de dizer que ficou bom**: a simulação não vê proporção nem legibilidade. Nunca execute `lib/three.min.js` no Node. Diga ao usuário o que foi verificado e que falta playtest humano.

Pedido do usuário no formato "é possível?": responda sim em uma frase, diga como será e faça o menor quick win reaproveitando o que já existe (ex.: a conversa ao vivo reaproveitou `NOS`/`NOS_F`). Mensagem do usuário no meio do trabalho ("abra o jogo", "conseguimos?"): responda curto sobre o andamento e siga.

## 4. Mostre
Se o usuário pedir ("abra"): `xdg-open demo.html`. Se quiser o link do artefato: `get_artifact` com o slug de `CLAUDE.md`, `list_files`, depois `publish_files` com `demo.html` como `index.html`, `base_version`, `shared_live` e `artifact_title` (o artefato hoje é público). O artefato não acompanha o repositório: atualize quando o usuário pedir o link. Diga "atualizei o artefato".

## 5. Registre
- Atualize `PROXIMOS_PASSOS.md` (marque o que fez, anote o que descobriu faltando), `APRENDIZADOS.md` (resultado, armadilha nova), `README.md` se mudaram controles ou arquivos, e a memória do projeto (`project_game-status`: commit, versão do artefato e o que ainda não foi publicado; `project_game-vision`: decisões novas do usuário).
- Se mudou design, atualize o `GDD.md`.

## 6. Commit
- Confira o autor: `git log --format='%an <%ae>'` deve mostrar noreply do GitHub. Nunca e-mail ou nome pessoal.
- Mensagem em português, curta, no estilo do histórico, terminando com o `Co-Authored-By` indicado na sessão.
- **Não faça push sem pedido do usuário.** O repositório é público. Antes do push: `git status`, autor noreply, nenhum arquivo pessoal, e só os arquivos desta pasta.

## Limites
- Sem sexo explícito. Sem nomes, personagens, história, termos ou arte de outras obras (Detroit é referência principal só de tema e mecânica). Sem sexualização de menores.
- O espelho (androides x humanos-máquina) não tem lado certo: as reações são espelho, não punição.
- Não adicionar arquivos pessoais ao repositório.
