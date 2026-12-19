# Deriva — guia para o Claude

RPG de ação espacial em primeira pessoa, retrô, em HTML + Canvas + JavaScript puro. Só humanos, androides, robôs e IAs (sem aliens). Idioma do projeto: **português do Brasil** (código, textos e documentos).

## Leia primeiro
- `GDD.md` — design (mundo, tripulação, assaltos, nêmesis, roteiro).
- `PROXIMOS_PASSOS.md` — pendências ordenadas. `APRENDIZADOS.md` — o que já deu certo ou errado.
- Demo principal: `demo.html` (um arquivo, ~2.150 linhas, script dentro de uma IIFE; **quebrar em `src/*.js` é o item 4 de `PROXIMOS_PASSOS.md`**). Os outros `.html` são experimentos de perspectiva.

## Como o jogo é (para não reaprender)
- **Controles na missão:** `WASD` anda, mouse olha, clique atira, `Espaço` esquiva, **`Q` troca de personagem** (também `Tab` e `1/2/3`; no celular o botão ⇄), **`R` habilidade** de quem você controla, `F` equipamento do time (uso único), segurar `E` hackeia o cofre; `E` também poupa quem pede clemência e, com o cofre aberto, perto da escotilha, sai sem o núcleo. O usuário pediu a troca no Q; foi ele quem decidiu.
- **Controles na nave:** `WASD` anda, mouse olha, `E` usa o que está na frente (numa pessoa começa a conversa ao vivo: `1/2/3` escolhem, `E` continua), `M` abre o menu antigo. Celular: joystick, arrastar para olhar, botão E.
- **Equipe:** `PERSONAGENS` (kai, rosa, ferro) com vida, velocidade, cadência, dano e habilidade. Na missão, `M.time` tem os três; `M.jog` é o ativo. Quem não é o ativo segura a posição e só atira em inimigo alertado (`atualizarAliado`). Estado por personagem (vida, recargas, `dashT`, escudo) fica no membro; ao trocar, zerar o que não pode ficar pendurado.
- **Androide x robô:** Sentinela, Ferro e nêmesis são androides (mesmo corpo de gente, `sprPessoa`); drones são robôs.
- **A nave se anda** (`NV`, `MAPA_NAVE`, `criarNave`, `atualizarNave`, `renderNave3D`, `hudNave`): `E` usa o ponto à frente (`NV.pontos`), `M` abre o menu (tela `menu`, o antigo `t-nave`). O motor de paredes e sprites é compartilhado com a missão (`desenharParedes`, `projetor`); `mundo()` escolhe o mapa ativo. Novo ponto na nave = entrada em `NV.pontos` + teste em `tools/testar-demo.js`.
- **Gente na nave:** Rosa e Ferro são pontos com `pessoa`, `casa`, `rota` e andam por `DESTINOS` (`atualizarPessoas`, `caminho`); drone em `NV.robo`. **Conversa ao vivo:** `falarCom(o)`/`fimDialogo()` reaproveitam `iniciarRosa`/`iniciarFerro` e os nós `NOS`/`NOS_F` com a classe `vivo` em `#t-rosa`; a `tela` segue `nave`. Novo personagem andando = ponto em `NV.pontos` + `DESTINOS` + linhas em `linhasAmbiente`.
- **Espelho (dilema central):** `IMPLANTES` têm custo `org` (% orgânico); `organico()` e `nivelCorpo()` alimentam a bancada, a ECO (`ECO_CORPO`), a Rosa (`ROSA_CORPO`) e a segunda conversa do Ferro (`NOS_F.espelho`). `S.postura` guarda as respostas sobre androides.
- **Estado salvo (`S`):** perfil, créditos, implantes, confiança, `postura`, `ferroFalou`, `ferroEspelho`, `espelhoEco`, `dicas`, `nem`, `hier`, `log`, `plano` (abordagem e equipamento; `parceiro` só existe em saves antigos), e os campos de 2026-12-19: `ultimaPartilha` (igual, rosa, tudo), `rosaAindaNao`, `fariaDeNovo` (lista de `{n, sim}`), `ecoLembrou`, `ferroNome` (seu, dele, apelido), `desligados` (implantes desligados), `halvardK` (escala da Halvard, 1,10 a 2,00) e, da 2ª leva, `kadePrevisao`/`kadeAcertos`/`kadeErros`, `poupados` (lista de `{tipo, nome, codigo, n}`), `desligouQuemPediu`, `rendidosPoupados`, `droneNome`, `hinoMentira`/`hinoUltima`, `nucleoDeixado` e `silencioRosa`. Efeito de implante na missão: `implAtivo(k)`, nunca `S.implantes.k` direto.

## Método
- **Quick win a quick win:** é o jeito de desenvolver (passos pequenos que já rodam no navegador). **Não** é mecânica do jogo: não inventar recompensas, notas ou ritmo para "parecer quick win".
- Fazer uma coisa pequena, verificar, mostrar. Abrir no navegador quando o usuário pedir ("abra").

## Verificar antes de dizer que funciona
1. Extrair o script e checar sintaxe (arquivo temporário no scratchpad da sessão): `sed -n '/^<script>$/,/^<\/script>$/p' demo.html | sed '1d;$d' > <scratchpad>/x.js && node --check <scratchpad>/x.js`
2. Rodar `node tools/testar-demo.js demo.html` (e `TOQUE=1 node tools/testar-demo.js demo.html` para o modo celular). Deve terminar com "TESTE CONCLUÍDO SEM EXCEÇÕES". Estender o teste quando surgir tela, botão ou estado novo.
3. **Olhar o jogo: `tools/fotos.sh <scratchpad> <sufixo> [cenas...]`** tira fotos com o Firefox sem janela (cenas `demo.html?cena=…`, que não mexem no save). Abrir os PNG com Read e conferir proporção, legibilidade e sobreposição. Celular: `EXTRA=toque=1 LARGURA=844 ALTURA=390 tools/fotos.sh …`. O Firefox é snap: só enxerga a pasta pessoal (o script já usa `~/snap/firefox/common`). **Teste em Node não pega problema visual**: o usuário já reclamou de inimigos gigantes e interface confusa que a simulação não viu.
4. Dizer com franqueza o que foi verificado (simulação, fotos) e o que falta (teste humano, celular de verdade).
- Não executar `lib/three.min.js` em scripts de teste no Node (código baixado). Só `node --check` no código próprio.

## Regras de conteúdo
- **Sem cenas sexuais explícitas.** Romance vai até o corte de cena (fade to black) e a manhã seguinte; pode ser intenso e sensual, não explícito. O usuário pode escrever a parte explícita por conta própria, em módulo separado.
- Usar só **mecânicas e atmosfera** das referências (Detroit: Become Human, Mass Effect 2, GTA V, Dark Souls, Shadow of Mordor, Cowboy Bebop, Duna, Cyberpunk 2077, Blade Runner; Attack on Titan e Game of Thrones só para estrutura do enredo, GDD 2.1). Nunca nomes, personagens, história, termos ou arte delas (ex.: nada de "ciberpsicose"). Chrono Trigger: só referência; Skyrim: em aberto.
- **Detroit: Become Human é referência principal** (tema: androides têm consciência ou são só IA num corpo?). O jogo não responde a pergunta. Não copiar: luz na têmpora, sangue azul, braçadeira, códigos de modelo, a palavra "divergente".
- **O espelho é o dilema central** (androides questionam a consciência, humanos viram máquina): o jogo não responde nem premia um lado; as reações da tripulação são espelho, não punição.
- **Androide x robô:** tudo que é feito para parecer gente é **androide** (Sentinelas, Ferro, nêmesis não humano). **Robô** só para máquinas que não imitam gente (drones). No código, `tipo: "robo"` do nêmesis continua por compatibilidade com saves; o texto visível diz "androide".
- **O jogo também é crítica/aviso sobre a vida real** (GDD seção 1.2): mostrar consequência, não pregar; sem lado certo; sem nomear empresas, governos ou pessoas reais; calibrar em vez de alarmar. Todo tema novo precisa de uma mecânica que o carregue.
- **Filosofia é lente, não conteúdo** (GDD seções 1.3, 1.4 e o **elenco filosófico na 6.1**: 10 tripulantes, 4 coadjuvantes e 4 antagonistas depois da fusão; cada filosofia é um personagem com enredo, mecânica e **contrato "Age assim": o personagem age estritamente segundo a filosofia**, pedido do usuário; nome e origem não vêm da cultura do filósofo; gente primeiro, filosofia depois; antagonistas defendem uma leitura, o jogo não condena o filósofo; banco de lentes: taoísmo, Ibn Arabi, Eckhart, Hölderlin, feministas, Fanon, Srinivasan, estoicos tardios): nenhum autor é citado dentro do jogo, sem termo técnico nos diálogos; cada voz (ECO, Ferro, Rosa, Kade, Velasco) defende uma lente, nenhuma é a certa. As sínteses do GDD são de memória: conferir nas obras antes de atribuir uma frase a alguém.
- **Mecânicas:** o usuário decidiu que todas entram; ficam em **12 sistemas no GDD 6.2** (Voltar, Soltar, Laços, Conversa, Encontro com androide, Corpo, Assalto, Combate, Mundo que lembra, A Halvard, Finais, Mundo e ritmo). Mecânica nova entra como face de um sistema existente, não como medidor novo. **Mecanismos universais (GDD 6.3):** "a pessoa decide" vale para toda relação e todo romance (ninguém é desbloqueável pela confiança); o "Age assim" é o motor de reações de todos os personagens, e a coluna "Fundo" (ética de Schelling) é a única exceção a ele, com gatilho fixo; toda escolha grande tem uma opção escura que funciona. **Finais (GDD 6.4):** bom e ruim em todos, em escada (Ascensão pior, Convivência melhor com perda); estrutura do final com as lentes tardias. **Romance só com humanos: Rosa e Vela** (ECO, Ferro e os outros androides e IAs não têm romance).
- **Protocolo "o que dá para universalizar" (fases tardias):** (1) o que o filósofo pensa na fase tardia, (2) o que já está no GDD, (3) universais novos, (4) como aparece em personagens, mecânicas e finais, (5) cuidados e fontes; juntar o que se repete (ex.: Nietzsche e "nada se desfaz") e registrar só com o sim. Decisão nova que substitui uma antiga: marcar a antiga como substituída e varrer o GDD, o `CLAUDE.md`, os próximos passos e a memória.
- **Pedidos de filosofia ("E X?"):** responder o que X pensa (obras, "tardio" quando se aplica), a ligação com o jogo e propor no formato do elenco (personagem, enredo, mecânica); **registrar no GDD só com o sim**; candidatos à espera ficam em `PROXIMOS_PASSOS.md`. Ler a seção 6 antes de dar traço a personagem existente. Ideologias odiosas só como lente de antagonista, sem reproduzir conteúdo racista ou discriminatório.
- Nada sexual com menores, em nenhum contexto.

## Git e publicação
- Repositório público: https://github.com/santtyan/deriva. **Nunca expor e-mail ou nome pessoal em commits.** Este repositório já tem `user.email` local de noreply do GitHub; conferir com `git log --format='%an <%ae>'` antes de enviar.
- Commits terminam com o `Co-Authored-By` indicado na sessão. **Push só quando o usuário pedir** (ele pediu nas duas vezes até agora).
- Artefato do claude.ai (cópia da demo, hoje **público**): slug `178352e8-07a2-48e3-b17d-46f6b26a3339`, link https://claude.ai/artifact/3uQKUCVoia1DrCnnuMQADe. Atualizar: `get_artifact` (versão), `list_files`, depois `publish_files` com `demo.html` como `index.html`, `base_version`, **`shared_live: "public"`** e `artifact_title: "Deriva — demo"`. Ele não acompanha o repositório: atualizar a cada versão que o usuário quiser mostrar, e avisar que está público.
- Não incluir arquivos pessoais da pasta pai ("Nova pasta" tem PDFs pessoais). O repositório é só esta pasta.

## Armadilhas já vistas
- Funções com o mesmo nome no mesmo escopo se sobrescrevem sem erro.
- Em CSS, `.tela.on` (2 classes) vence `.painelMissao` (1); `cqw` não vale no próprio container.
- Pointer lock só a partir de clique e pode ser recusado: sempre `try/catch` e manter setas para virar.
- `localStorage` pode falhar ou não ser compartilhado entre arquivos `file://`.
- Estado por personagem que fica pendurado ao trocar (ex.: `dashT`) vira invulnerabilidade ou bug; zerar em quem não é o ativo.
- Colegas parados só atiram em inimigo alertado, senão estragam a abordagem silenciosa.
- Fotos novas: `resultado`, `resultadoFalha`, `ferroVida`, `rosaAindaNao`, `ranking`, `bancadaDesligada`, `planoKade`, `missaoPede`, `resultadoRenuncia`, `resultadoPoupou`, `diario`, `naveDrone`.
- **Quem pede clemência** (`e.pediu`): `atualizarInimigo` e `atualizarAliado` o ignoram, `miraAssistida` também; E perto poupa (`poupar`), tiro depois da carência (`pedeT`) desliga. O drone da nave é um ponto (`id: "drone"`, `robo: true`) que segue `NV.robo` e não bloqueia o jogador.
- Cenas `?cena=…` usam `semSalvar` e texto de diálogo instantâneo; não confundir com o fluxo normal. Cenas da nave: `nave`, `naveGente`, `naveConversa`, `naveConversaFerro`, `naveComando`, `naveOficina`, `naveHangar`, `naveMenu`, `naveEspelho`.
- Conversa ao vivo: o mouse travado impede clicar nas respostas (`falarCom` solta o pointer lock); Enter e Espaço já ativam o botão em foco, então só `E` e `1/2/3` têm tratamento próprio (senão clica duas vezes).
- Teste de navegador de verdade não existe: foto é estática e a simulação usa DOM falso. Não baixar driver de navegador (regra de não executar código baixado); pedir ao usuário que jogue.
