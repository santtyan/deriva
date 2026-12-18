# Deriva — guia para o Claude

RPG de ação espacial em primeira pessoa, retrô, em HTML + Canvas + JavaScript puro. Só humanos, androides, robôs e IAs (sem aliens). Idioma do projeto: **português do Brasil** (código, textos e documentos).

## Leia primeiro
- `GDD.md` — design (mundo, tripulação, assaltos, nêmesis, roteiro).
- `PROXIMOS_PASSOS.md` — pendências ordenadas. `APRENDIZADOS.md` — o que já deu certo ou errado.
- Demo principal: `demo.html` (um arquivo, ~1.500 linhas, script dentro de uma IIFE). Os outros `.html` são experimentos de perspectiva.

## Método
- **Quick win a quick win:** é o jeito de desenvolver (passos pequenos que já rodam no navegador). **Não** é mecânica do jogo: não inventar recompensas, notas ou ritmo para "parecer quick win".
- Fazer uma coisa pequena, verificar, mostrar. Abrir no navegador quando o usuário pedir ("abra").

## Verificar antes de dizer que funciona
1. Extrair o script e checar sintaxe: `sed -n '/^<script>$/,/^<\/script>$/p' demo.html | sed '1d;$d' > /tmp/x.js && node --check /tmp/x.js`
2. Rodar `node tools/testar-demo.js demo.html` (e `TOQUE=1 node tools/testar-demo.js demo.html` para o modo celular). Deve terminar com "TESTE CONCLUÍDO SEM EXCEÇÕES".
3. Dizer com franqueza que a verificação foi **sem navegador**; nenhum humano jogou a demo inteira ainda.
- Não executar `lib/three.min.js` em scripts de teste no Node (código baixado). Só `node --check` no código próprio.

## Regras de conteúdo
- **Sem cenas sexuais explícitas.** Romance vai até o corte de cena (fade to black) e a manhã seguinte; pode ser intenso e sensual, não explícito. O usuário pode escrever a parte explícita por conta própria, em módulo separado.
- Usar só **mecânicas e atmosfera** das referências (Detroit: Become Human, Mass Effect 2, GTA V, Dark Souls, Shadow of Mordor, Cowboy Bebop, Duna, Cyberpunk 2077). Nunca nomes, personagens, história, termos ou arte delas.
- **Detroit: Become Human é referência principal** (tema: androides têm consciência ou são só IA num corpo?). O jogo não responde a pergunta. Não copiar: luz na têmpora, sangue azul, braçadeira, códigos de modelo, a palavra "divergente".
- **Androide x robô:** tudo que é feito para parecer gente é **androide** (Sentinelas, Ferro, nêmesis não humano). **Robô** só para máquinas que não imitam gente (drones). No código, `tipo: "robo"` do nêmesis continua por compatibilidade com saves; o texto visível diz "androide".
- Nada sexual com menores, em nenhum contexto.

## Git e publicação
- Repositório público: https://github.com/santtyan/deriva. **Nunca expor e-mail ou nome pessoal em commits.** Este repositório já tem `user.email` local de noreply do GitHub; conferir com `git log --format='%an <%ae>'` antes de enviar.
- Commits terminam com o `Co-Authored-By` indicado na sessão. **Push só quando o usuário pedir.**
- Artefato do claude.ai (cópia da demo): slug `178352e8-07a2-48e3-b17d-46f6b26a3339`. Para atualizar: `get_artifact` (pega a versão) e `publish_files` com `demo.html` como `index.html`. O artefato nasce privado; só o dono compartilha.
- Não incluir arquivos pessoais da pasta pai ("Nova pasta" tem PDFs pessoais). O repositório é só esta pasta.

## Armadilhas já vistas
- Funções com o mesmo nome no mesmo escopo se sobrescrevem sem erro.
- Em CSS, `.tela.on` (2 classes) vence `.painelMissao` (1); `cqw` não vale no próprio container.
- Pointer lock só a partir de clique e pode ser recusado: sempre `try/catch` e manter setas para virar.
- `localStorage` pode falhar ou não ser compartilhado entre arquivos `file://`.
