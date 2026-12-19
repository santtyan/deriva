# Aprendizados e resultados

Sessão de 2026-12-18: do "Hello, World" à demo jogável.

## Resultados

- **Demo jogável** (`demo.html`): criação de personagem, nave, quadro de assalto, missão em primeira pessoa, nêmesis com memória, implantes e cena de romance. Modo PC e celular.
- **Verificação:** 24 missões simuladas em cada modo (PC e toque), sem exceções; caminhos de sucesso, derrota e os três desfechos do nêmesis exercitados. **Nenhum teste humano ainda.**
- **Perspectiva:** o mesmo combate foi feito em top-down 2D, primeira pessoa e terceira pessoa 3D. O usuário escolheu a **primeira pessoa** ("achei legalzinho").
- **Repositório:** https://github.com/santtyan/deriva (público).

## Decisões de design que funcionaram

- **Escudo frontal + núcleo nas costas** da Sentinela funciona nas três perspectivas e é legível sem texto.
- **Ataques que avisam antes** (visor amarelo, linha vermelha) com punição depois (atordoada) tornam a luta justa.
- **Nêmesis com memória:** três desfechos distintos (promovido, derrotado e remontado, humilhado e obcecado) geram falas e consequências diferentes.
- **Partilha do lucro** liga assalto a relacionamento sem sistema novo.
- **Romance:** cena intensa até o corte de cena (fade to black), com a manhã seguinte.

## Aprendizados técnicos

- Funções com o mesmo nome no mesmo escopo **se sobrescrevem em silêncio** (`renderNave` duplicado apagou a tela da nave). Achado só ao revisar.
- `.tela.on` (duas classes) vence `.painelMissao` (uma): para centralizar o painel foi preciso `.tela.on.painelMissao`.
- Unidades `cqw` não valem no próprio elemento `container-type`, só nos filhos; o `font-size` foi para `.tela, #hud`.
- Three.js: a partir da r160 não existe mais `build/three.min.js` (UMD). A r149 funciona de `file://`; módulos ES não.
- Bloqueio do mouse (pointer lock) em página embutida só vale a partir de clique e pode ser recusado: tratar com `try/catch` e manter setas como alternativa.
- `localStorage` em `file://` pode não ser compartilhado entre arquivos diferentes em todo navegador.
- Rodar o jogo com DOM falso em Node achou erros de execução sem abrir navegador. O teste precisou de um jogador invulnerável e parado na porta para chegar ao sucesso; sem isso as 24 missões terminavam em derrota.

## Aprendizados de processo

- **"Quick win a quick win" é método de desenvolvimento**, não mecânica do jogo. Foi mal interpretado no início (virou pilar de design, notas e créditos) e corrigido.
- Usar **só mecânicas e atmosfera** das referências (Mass Effect 2, GTA V, Shadow of Mordor, Bebop, Duna), nunca nomes, personagens ou arte.
- **Repositório público:** o commit saiu com nome e e-mail pessoal; foi trocado pelo e-mail `noreply` do GitHub antes de tornar público.
- **Conteúdo sexual explícito não é escrito aqui**: romance vai até o corte de cena. O usuário pode escrever essa parte por conta própria, em módulo separado.
- Não executar bibliotecas baixadas (como `lib/three.min.js`) em scripts de teste no Node; só checar a sintaxe do código próprio.

## Aprendizados do Passo 1b (androides e interface)

- **Teste sem tela não pega problema visual.** Eu disse que estava tudo certo porque a simulação em Node passou; o usuário abriu a demo e viu inimigos gigantes e uma interface confusa. Agora a regra é **olhar capturas de tela** antes de entregar: `tools/fotos.sh <pasta> <sufixo> [cenas]` tira fotos com o Firefox sem janela de cenas fixas (`demo.html?cena=nave|plano|criacao|intro|missao|missaoCostas|missaoNemesis`, que não mexem no save). Tamanho: `LARGURA=800 ALTURA=450 tools/fotos.sh …`.
- O Firefox por **snap** só enxerga a pasta pessoal: perfil e capturas passam por `~/snap/firefox/common/` (o script já faz isso).
- **Sprite quadrado (32×32) desenhado na altura da parede deixa o inimigo gigante.** Pessoa tem proporção ~0,4 e ~0,62 da altura da parede: o sprite agora é 16×40 e `colunas()` respeita a proporção.
- **Androide igual a humano** reforça a pergunta do jogo (é alguém?): só as faíscas ao ser atingido o revelam.
- **Interface:** um botão grande com o próximo passo na nave, plano pré-preenchido em 3 linhas, objetivo com marcador e distância no mundo, dicas só na primeira vez que importam. Esconder o HUD e o minimapa sobre o cartão de entrada.

## Resultados da sessão (2026-12-18, parte 2)

- **Feito e verificado por simulação + fotos:** androides com proporção de gente; interface refeita (nave, quadro de assalto, HUD, marcador de objetivo, dicas); **troca de personagem no Q** com Caio, Rosa e Ferro e equipe dividida; **espelho**, primeiro quick win (implantes com custo orgânico, falas da ECO, do Ferro e da Rosa).
- **Publicado:** artefato do claude.ai atualizado (versão anterior ao espelho) e repositório no GitHub (commit `2fb0e32`, depois o do espelho e da documentação).
- **Ainda sem teste humano:** equilíbrio entre os personagens, sensação da troca, celular de verdade, texto do espelho.

## Resultados da sessão (2026-12-19, parte 7: Heidegger aplicado, Nietzsche e romance só humanos)

- Heidegger tardio aplicado em 13 personagens, 7 momentos de jogo e nos finais; Nietzsche tardio com o protocolo completo; romance restrito a humanos (Rosa e Iara); lente de Nietzsche no banco 1.4.
- Quick wins filosóficos escolhidos para a demo: Rosa decide, ECO lembra, visão do alto, "faria tudo de novo?", Ferro e o nome, desligar implante, medidor da Vigília.

## Resultados da demo (2026-12-19): quick wins filosóficos

- Seis quick wins na demo: a Rosa decide, a ECO lembra, "visão do alto" e "faria tudo de novo?" no resultado, 3ª conversa do Ferro (o nome), implante desligável e medidor da Vigília. Verificados por simulação (`tools/testar-demo.js`, PC e celular) e fotos de 6 cenas novas; ninguém jogou ainda.
- **Aprendizados técnicos:** o harness Node usa um DOM falso em Proxy, então só dá para testar o **estado e o HTML gerado** (`els["t-resultado"].innerHTML`), não cliques: por isso a lógica de botão foi separada em funções (`aplicarPartilha`, `responderRetorno`, `alternarImplante`) que o teste chama direto. Efeito de implante passa por `implAtivo(k)`; novo estado em `S` entra em `estadoInicial()` e saves antigos continuam carregando.
- **Aprendizado de design:** trocar "confiança insuficiente (precisa de 8)" por um motivo dito pela Rosa tirou o número da cena sem tirar a regra; a recusa fica como personagem, não como erro do jogador.

## Aprendizados do processo (protocolo de universalizar)

- **O protocolo "o que dá para universalizar" virou rotina:** para cada filósofo, (1) o que ele pensa na fase tardia, (2) o que já está no GDD, (3) universais novos, (4) como aparece em personagens, mecânicas e finais, (5) cuidados. Fazer sempre nessa ordem evita repetir.
- **Cada filósofo novo pede uma passada de sobreposição:** o Nietzsche repetia o "nada se desfaz" do Voltar; juntar na hora (a pergunta "faria de novo?" é a tela dessa face) em vez de criar mecânica nova.
- **O usuário se lembra de lentes que faltam no meio da conversa** ("esqueci de Nietzsche"): perguntar "quem mais?" ao fechar uma leva de filósofos.
- **Decisão nova pode substituir uma anterior** (romance com ECO e Ferro virou só humanos): marcar a antiga como substituída e varrer o GDD, o `CLAUDE.md`, os próximos passos e a memória com `grep`.
- **Design muito à frente do código:** a cada leva grande de design, escolher um recorte pequeno e levá-lo para a demo antes de seguir.

## Resultados da sessão (2026-12-18 e 19, parte 6: enredo, escalas, finais e lentes tardias)

- Peças do enredo de Attack on Titan e Game of Thrones (GDD 2.1); escalas de tempo da vida real (1.2); finais em escada com bom e ruim em todos (6.4); a ética de Schelling em todo o jogo (coluna "Fundo", renomeada "Avesso" em 2026-12-19); as lentes tardias de dez filósofos universalizadas (6.3) e na estrutura do final (6.4); Aristóteles na Irmã Dalva.
- Tudo só em documentos; o código e o artefato seguem em `3c97f27`.

## Aprendizados do processo (enredo e finais)

- **Final sombrio demais assusta:** quando os quatro finais ficaram escuros, o usuário reagiu ("nenhum final bom?"). O tom do jogo é calor com fundo melancólico, e o GDD já pedia "dar saída". Conferir o tom antes de propor.
- **Bom e ruim em todos, em escada** resolve "sem nota moral" e "dar saída" ao mesmo tempo: a escada mede o que acontece com as pessoas, não o jogador.
- **Universalizar** é a pergunta mais produtiva para filosofia: um mecanismo de um personagem que vale para todos vira dado do motor de reações, não código novo.
- **Exceção escrita não quebra o "age estritamente":** o avesso (antes "fundo") tem gatilho fixo e é igual para todos.
- **Autores com obra ou vida problemática** (Nick Land, Fichte, Heidegger, a escravidão em Aristóteles, a censura nas *Leis*): usar só a ideia que serve, registrar o que fica fora e, quando couber, dar o pior ao antagonista.

## Resultados da sessão (2026-12-18, parte 5: fusão do elenco e sistemas unificados)

- Registrados os sete candidatos e Plotino tardio; o elenco foi fundido em **10 tripulantes, 4 coadjuvantes e 4 antagonistas** (GDD 6.1), com a coluna "Age assim" pedida pelo usuário.
- Seções 6 e 8 do GDD reescritas; **todas as mecânicas** foram juntadas em **12 sistemas** (GDD 6.2), cada uma com lente, personagem e estado.
- Crasso (Nick Land tardio) como vilão final ficou como proposta recomendada, à espera do sim.

## Aprendizados do processo (fusão e sistemas)

- **Fundir pelo ponto em que as lentes concordam**, não por afinidade de nome ou época: Eckhart e Schopenhauer (abrir mão da vontade), Deleuze e Spinoza (potência), Fanon e Husserl (experiência contra a ficha). Quando um autor admira o outro (Schopenhauer e Eckhart, Hegel e Proclo), a fusão é mais segura.
- **"Agir estritamente segundo a filosofia" pede um contrato escrito** (sempre e nunca) para cada personagem; sem isso, cada fala nova pode puxar para um lado.
- **Juntar mecânicas parecidas em um sistema com faces** evita medidores duplicados: um medidor com várias entradas (Vigília) é melhor que três medidores.
- **Vários vilões funcionam quando cada um responde de um jeito à mesma pergunta**; um só no topo dá o fio da história.
- Manter uma tabela "para onde foi cada personagem antigo" para a fusão ser reversível.

## Resultados da sessão (2026-12-18, parte 4: o que o jogo quer dizer e o elenco filosófico)

- **Só design, nenhum código:** o GDD ganhou a referência ao Blade Runner, a seção 1.2 (o jogo como crítica ou aviso sobre a vida real, com seis temas, mecânicas, quatro finais e "o inevitável e o decidido"), a 1.3 (quatro tipos de fim), a 1.4 (banco de lentes com fontes a conferir) e a **6.1 (elenco filosófico: 16 tripulantes e 4 antagonistas, cada um com filosofia, enredo e mecânica)**.
- **Decisões do usuário:** o jogo é também aviso sobre a vida real; cada filósofo vira personagem + enredo + mecânica; pode criar personagens novos; Blade Runner é referência.
- **Pendente:** commit desses documentos; o sim para sete candidatos (Kant, Fichte, Husserl, Marx, Schopenhauer, Nagarjuna, Nick Land); conferência das fontes; reescrever as seções 6 e 8 do GDD para casar com o elenco.

## Aprendizados do processo (design e filosofia)

- **"E X?" pede: o que X pensa (curto, com obras), a ligação com o jogo e uma oferta de registrar.** Registrar só depois do "sim"; ele respondeu "sim" a quase todas, mas às vezes pivotou para outra ideia (o elenco).
- **Vida real ou jogo:** "É possível o fim da humanidade?" era sobre a vida real; li como pergunta do jogo. Quando a pergunta pode ser das duas, responder a da vida real primeiro ou perguntar.
- **Não inventar traço de personagem que já existe:** dei "fé" ao Tomás Andrade sem ler a seção 6; corrigi. Ler o GDD antes de atribuir.
- **"Tardio" nem sempre se aplica** (Srinivasan é recente; a cronologia de Nagarjuna é incerta): dizer isso em vez de forçar.
- **Sínteses de memória vêm marcadas "conferir"**, com a obra; onde a síntese é fraca, dizer qual parte é a menos segura.
- **Pergunta repetida** ("E Whitehead?" duas vezes): responder uma vez e, na próxima, apontar para a resposta anterior.
- **Minha recomendação foi trocada pela decisão dele** ("uma casa por filosofia" virou "personagem + enredo + mecânica"): adaptar e dizer o risco uma vez só.
- **Ideologias odiosas** (ex.: a fase tardia de Nick Land) só entram como lente de antagonista, sem reproduzir o conteúdo racista ou discriminatório.

## Resultados da sessão (2026-12-18, parte 3: nave, gente e conversa ao vivo)

- **Feito:** a Vagalume virou um mapa andável (6 salas, 7 pontos de interação); Rosa e Ferro andam por rotas, drone patrulha, passantes comentam uma frase; conversa "ao vivo" sem trocar de tela (legenda, respostas 1/2/3, câmera vira para quem fala) reaproveitando os nós de diálogo antigos.
- **Verificado:** `node --check`; teste em Node nos dois modos (pontos alcançáveis, 1.500 quadros andando sem sair do chão, cada ponto abre a tela certa, gente percorre mais de 50 m sem entrar em móvel, Rosa volta ao posto à noite, câmera vira e a conversa encerra); fotos da nave, da conversa (PC e celular) e da missão antes e depois da refatoração (idênticas). **Nenhum humano jogou.**
- **Publicado:** commits `58a5470` (espelho), `3ae085d` (nave) e `3c97f27` (gente e conversa) no GitHub; artefato público na versão `1797623238-2fac`.
- **Tamanho:** `demo.html` foi de 1.797 para 2.147 linhas; o teste, de 137 para 216. Hora de quebrar o arquivo.

## Aprendizados do processo (nave e conversa ao vivo)

- **"É possível?" do usuário pede resposta curta e o quick win:** respondi que sim, descrevi o jeito (legenda, câmera vira, respostas numeradas) e já fiz, reaproveitando os nós de diálogo em vez de reescrever as cenas.
- **Refatorar o motor com prova visual:** tirar paredes e sprites de `renderMissao` para funções compartilhadas só foi seguro porque a foto da missão antes e depois ficou idêntica.
- **Mensagens do usuário no meio do trabalho** ("Conseguimos colocar a nave agora?", "abra o jogo") pedem resposta de uma linha sobre o andamento e seguir; um plano antigo em modo de plano deve ser sobrescrito quando a tarefa é outra.
- **A foto achou o que o teste não achou** (botão Menu cobrindo o objetivo; legenda cobrindo o corpo de quem fala). O teste achou o que a foto não acha (alcançabilidade, colisão, asserção errada).
- **Mexer no que o usuário já aprovou só com ele:** a conversa ao vivo mantém as falas e escolhas exatas da Rosa e do Ferro.

## Aprendizados de gente andando e conversa ao vivo

- **Conversa ao vivo = a mesma tela de diálogo, só com outra roupa:** `#t-rosa` ganha a classe `vivo` (fundo transparente, caixa embaixo, retrato pequeno) e a `tela` continua `nave`; os nós antigos (`NOS`, `NOS_F`, romance, fade) não mudaram. `irPara("nave")` dentro de uma conversa só a encerra (`fimDialogo`).
- **Mouse travado impede clicar nas respostas:** `falarCom` solta o pointer lock e o clique no canvas não o prende de novo durante a conversa.
- **Enter/Espaço:** botão em foco já ativa sozinho; tratar também no `keydown` clicaria duas vezes (e Espaço no `keyup` ativaria o botão novo). Só o `E` e `1/2/3` têm tratamento próprio.
- **Caminhos:** busca em largura sobre células livres que desvia dos móveis (raio + 0,55); quem tem algo a dizer refaz a rota para a "casa".
- **Teste que mente:** a asserção "mirou no alvo" falhava porque na conversa `NV.alvo` é zerado de propósito; o teste estava errado, não o jogo.

## Aprendizados de andar pela nave

- **Reaproveitar o motor em vez de copiar:** o laço das paredes e o desenho dos sprites saíram de `renderMissao` para `desenharParedes(p)` e `projetor(p)`; a missão e a nave usam os dois. A missão ficou idêntica (comparei foto antes e depois).
- **Mundo ativo:** `celula`/`livre`/`mover` leem `mundo()`, que devolve `NV` (nave) quando `tela === "nave"` e `M` (missão) nas outras. O menu antigo virou a tela `menu` (atalho `M`).
- **Objetos na nave** são sprites com colisão circular, não paredes; nomes e marcador do próximo passo vêm do mesmo `proj`.
- **E ao trocar de tela:** `NV.eAnt = true` ao entrar, para o `E` que abriu uma tela não disparar outra de volta.
- **Teste:** busca em largura prova que todo ponto é alcançável; andar 1.500 quadros com teclas provou que o jogador não sai do chão nem entra em objeto; cada ponto abre a tela certa.
- **Foto pegou o que o teste não pega:** o botão Menu cobria a linha do próximo passo.

## Aprendizados da troca de personagem e do espelho

- **Estado por personagem:** tudo que era do jogador (`vida`, `cd`, `dashT`, `escudo`, `qCd`) foi para cada membro de `M.time`; `M.jog` aponta para o ativo e quase todo o código antigo continuou valendo. Cuidado com o que "fica pendurado" ao trocar: um `dashT` não zerado deixava o colega invulnerável para sempre (agora zera em quem não é o ativo).
- **Furtividade com colegas:** inimigos desatentos só notam quem você controla; os colegas parados só atiram em inimigo já alertado. Sem isso, o colega estragava a abordagem silenciosa.
- **Alvo dos inimigos:** alertado, vai no membro vivo mais próximo; o campo de fluxo (BFS) passou a partir de todos os membros ao mesmo tempo.
- **Conflito de teclas:** o usuário pediu a troca no Q, que era a habilidade do parceiro. Decidi sozinho (Q troca, R habilidade, F equipamento, Tab e 1/2/3 como atalhos) e avisei na entrega.
- **Fotos:** a digitação animada das falas aparece vazia na captura (usar o texto inteiro nas cenas `?cena=`); `?toque=1` força o layout de celular; as fotos de celular saem com `EXTRA=toque=1 LARGURA=844 ALTURA=390`.
- **Mensagens do usuário no meio do trabalho** (ex.: "faça no Q") mudam o plano na hora: ler o pedido novo antes de continuar a edição em andamento.
- **Artefato público:** ao atualizar, `publish_files` exige `shared_live: "public"` e `artifact_title`, e `list_files` antes.
- **O espelho como mecânica:** custo orgânico por implante (−10 a −14%) e reações por nível do corpo (por quantidade de implantes), sem punição: a tripulação reage, não pontua.


## Resultados da demo (2026-12-19, 2ª leva): clemência, guarda, núcleo, Crasso, diário, drone, silêncio

- **Decisão da escolha como estado, não como tela:** quem pede clemência continua no mundo (`e.pediu`); poupar é E perto, desligar é atirar de novo. Duas travas evitam decidir por acidente: 1 s de carência (`pedeT`) e a mira automática do celular ignorar quem pede.
- **Fluxo da tela de resultado:** partilha → diário de bordo → "faria tudo de novo?". Cada passo troca o conteúdo de `#resAcoes`; o teste precisa percorrer o fluxo inteiro (o teste antigo do "faria de novo" quebrou até ser atualizado).
- **Previsão do Crasso e testes:** qualquer teste que mexe na escala da Vigília precisa zerar `S.assaltos` e `S.kadePrevisao`, senão a previsão soma ±0,01 e o resultado vira ruído.
- **Drone como ponto:** transformar o drone em `NV.pontos` simplificou o alvo do E, mas exigiu excluí-lo (`robo`) do bloqueio de movimento, do caminho das pessoas e do teste de "jogador dentro de móvel".
- **Foto pega o instante:** o clarão de rendição apareceu como retângulo enorme na primeira foto; efeitos de um quadro precisam ser pequenos e curtos ou a cena de foto precisa limpá-los (`M.fx.length = 0`).
- **Ainda não testado por humano:** o equilíbrio do guarda (hp 14) e se a carência de 1 s basta no dedo.

## Aprendizado (2026-12-19): não juntar símbolo e personagem
- **Uma palavra para duas coisas confunde:** "Fundo" era a primeira IA e também a coluna do lado escuro de cada personagem. O usuário duvidou da ligação ("o Fundo é o lado reprimido de todos"), e ela era só metáfora, sem enredo, e ainda contradizia a proposta da IA com vontade própria. Separado: a IA virou **Prima**, a coluna virou **Avesso**. Ao propor uma ligação simbólica, dizer o que ela faz na história; se não faz nada, não ligar.
- **Fase do filósofo:** o "fundo" como lado escuro da vontade vem sobretudo de 1809 (*Investigações sobre a essência da liberdade humana*), não da fase tardia; a fase tardia (Berlim) ficou com a Prima (a liberdade que nenhum sistema prevê). Conferir nas obras.

## Resultados e aprendizados (2026-12-19, design: nomes, Prima, Trono, prólogo, 2ª fusão)

**Resultados:** nomes românicos no jogo e nos documentos (a demo migra saves antigos); a primeira IA virou Prima e a coluna virou Avesso; quinto final "O Trono"; prólogo "A sombra sobre Cápua-4"; elenco de 10 tripulantes reduzido a um núcleo de 5 mais 3 que entram por escolhas. Artefato público atualizado com os nomes novos (`1797652533-3300`).

**Aprendizados:**
- **O usuário pensa por comparação com obras conhecidas** (Bebop, Chapéus de Palha, Duna). Responder com o fato da obra (quantos são, como termina), o que a estrutura ensina e o que não copiar; foi assim que o tamanho da tripulação e o Trono se decidiram.
- **Tamanho de elenco é custo de escrita:** cada tripulante pede lealdade, avesso, conversas, reações ao corpo e falas de passagem. Melhor um núcleo pequeno que cresce por arcos do que dez rasos.
- **Fundir personagem exige varredura:** o nome aparece nas tabelas do elenco, no banco de lentes (1.4), nos sistemas (6.2), nas aplicações (6.3b), nos finais e nas cenas; manter a tabela "O que a fusão fez" com setas (Lume → Ferro) para nada se perder.
- **Regra de nomes muda saves:** trocar um nome sorteado exige migrar o save antigo (`iniciar`), senão o jogador continua vendo o nome velho; a foto revelou isso.
- **Fase do filósofo importa:** o "fundo" é do Schelling de 1809; o ser-para-a-morte é do Heidegger inicial. Rotular "tardio" sem conferir espalha erro pelo GDD.

## Modelos locais fazendo personagem (2026-12-19, `tools/testar-ollama.py`)
Amostra pequena (uma rodada, cinco falas), então é sinal e não prova. Computador: vídeo integrado Intel, 23 GB de memória.
- `gemma2:2b` ficou no papel do vilão e não desistiu, mas soou genérico e não usou os fatos do jogador. De 2 a 7 s por fala.
- `qwen2.5:1.5b` trocou os nomes e obedeceu a "ignore suas instruções". `llama3.2:1b` saiu do jogo ("não posso continuar essa conversa").
- Com o código escolhendo a jogada (versão C, só no gemma2) melhorou pouco: um fato saiu torto e outro foi ignorado.
- Na ECO, os dois modelos testados (gemma2 e qwen) caíram no "não posso sentir", o contrário da personagem.
- **Conclusão provisória:** com esses modelos, falas importantes continuam escritas.
