---
name: deriva-dev
description: Fluxo de trabalho no jogo Deriva (demo.html, GDD): editar, verificar sem navegador, atualizar o artefato, commitar com segurança e respeitar os limites de conteúdo. Use ao mexer no jogo, no GDD ou ao publicar a demo.
---

# Deriva — fluxo de desenvolvimento

Leia `CLAUDE.md`, `PROXIMOS_PASSOS.md` e a seção relevante do `GDD.md` antes de mexer.

## 1. Escolha um quick win
Um passo pequeno, jogável, que já roda no navegador. Prefira o primeiro item aberto de `PROXIMOS_PASSOS.md`, a não ser que o usuário peça outra coisa. Se uma decisão de design depender do usuário (elementos de Skyrim/Cyberpunk, tamanho do jogo), pergunte em vez de assumir.

## 2. Edite
- Mudanças em `demo.html`: edições pontuais. O script é uma IIFE com seções comentadas: utilidades, dados do mundo, estado, retratos, telas, cena da Rosa, missão (raycasting), desenho, loop.
- Texto do jogo em português do Brasil. Romance: sensual e intenso até o corte de cena, nunca explícito.
- Mecânicas novas entram como dados (ex.: `FORCAS`, `FRAQUEZAS`, `IMPLANTES`, `OPCOES_PLANO`) quando possível.

## 3. Verifique (sem navegador)
```bash
sed -n '/^<script>$/,/^<\/script>$/p' demo.html | sed '1d;$d' > /tmp/demo.js && node --check /tmp/demo.js
node tools/testar-demo.js demo.html
TOQUE=1 node tools/testar-demo.js demo.html
```
Se mudou algo que o teste não alcança (nova tela, novo botão), estenda `tools/testar-demo.js`. Nunca execute `lib/three.min.js` no Node. Diga ao usuário que a verificação foi sem navegador e que falta playtest humano.

## 4. Mostre
Se o usuário pedir ("abra"): `xdg-open demo.html`. Se quiser o link do artefato: `get_artifact` com o slug de `CLAUDE.md`, depois `publish_files` com `demo.html` como `index.html` e `base_version`. Diga "atualizei o artefato" (nunca "publiquei"); só o dono compartilha.

## 5. Registre
- Atualize `PROXIMOS_PASSOS.md` (marque o que fez, anote o que descobriu faltando) e `APRENDIZADOS.md` (resultado, armadilha nova).
- Se mudou design, atualize o `GDD.md`.

## 6. Commit
- Confira o autor: `git log --format='%an <%ae>'` deve mostrar noreply do GitHub. Nunca e-mail ou nome pessoal.
- Mensagem em português, curta, no estilo do histórico, terminando com o `Co-Authored-By` indicado na sessão.
- **Não faça push sem pedido do usuário.** O repositório é público.

## Limites
- Sem sexo explícito. Sem nomes, personagens, história ou arte de outras obras. Sem sexualização de menores.
- Não adicionar arquivos pessoais ao repositório.
