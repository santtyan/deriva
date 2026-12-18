# Próximos passos

Atualizado em 2026-12-18. Método: **quick win a quick win**, passos pequenos e jogáveis. Cada item abaixo deve caber em uma sessão curta.

## Pedidos do usuário (2026-12-18), em ordem de quick wins

Referências escolhidas (só mecânica e tema, nunca nomes ou arte): **Detroit: Become Human (principal)**, GTA V, Dark Souls, Duna, Cyberpunk 2077. Chrono Trigger: só referência, nada por enquanto.

1. [x] **Humanoides viram androides + primeira discussão.** Feito: Sentinela, Ferro e nêmesis são androides; drones seguem robôs. Fala da ECO e cena "Ferro quer conversar" (guarda `S.postura`).
1d. [x] **Andar pela nave** (2026-12-18, pedido do usuário): a Vagalume é um mapa em primeira pessoa com 6 salas (cabine, comando, ponte, oficina, hangar, núcleo da ECO). `E` perto de algo abre o que já existia (espelho → aparência, mesa → plano, quadro → hierarquia, bancada, Rosa, Ferro; a ECO fala). Marcador amarelo e linha no topo mostram o próximo passo; `M` ou o botão ≡ abre o menu antigo. **Falta teste humano** (escala, ritmo de andar, celular de verdade).
1e. [x] **Gente andando e conversa ao vivo** (2026-12-18, pedido do usuário: "como Cyberpunk, The Witcher e Skyrim, sem caixa de diálogo"): a Rosa e o Ferro andam entre as salas por rotas (busca em largura) e um drone de manutenção patrulha o corredor; quem tem algo a dizer (Rosa à noite, Ferro depois do assalto) volta para a "casa" e espera. Ao passar perto, comentam uma frase (rádio, sem caixa). `E` numa pessoa abre a **conversa ao vivo**: ela para e se vira para você, a câmera vira para ela, a fala vira legenda embaixo com o retrato da emoção e as respostas são `1/2/3`; o resto da nave continua andando. Reaproveita os nós de diálogo antigos (romance e fade inclusos). **Falta:** mais tripulantes andando (hoje só Rosa e Ferro + drone), conversa andando junto, falas de passagem que respondam ao que aconteceu, teste humano.
1b. [x] **Androides com cara e tamanho de gente + interface clara** (2026-12-18, depois do primeiro teste do usuário): sprites 16×40 iguais a humanos, faíscas só quando atingidos; jogo ocupa a janela; nave com botão de próximo passo; quadro de assalto em 3 linhas; marcador de objetivo no mundo; HUD limpo; dicas na hora certa. **Falta teste humano** (sensação de controle, celular de verdade).
1c. [x] **O espelho, 1º quick win: implantes com custo orgânico** (GDD seção 1.1). Bancada com % orgânico; ECO, Ferro e Rosa reagem. Próximos do espelho: hackear androide que pede para parar (escolha moral), Rosa e romance reagindo ao nível, árvore de habilidades com custo orgânico, Diretor como ponto extremo, final que depende de onde o jogador parou. Precisa de teste humano: o texto está bom? o custo faz diferença na hora de comprar?
2. [x] **Equipe dividida e troca de personagem (estilo GTA V).** Feito: **Q** (ou Tab, 1/2/3) troca; **R** é a habilidade; **F** o equipamento. Kai, Rosa e Ferro jogáveis em pontos diferentes; quem fica parado segura a posição e atira. Falta: ECO jogável (câmeras), reviver colega caído, Kai sem habilidade própria (dar uma?), teste humano do equilíbrio entre os três.
3. [ ] **Estamina, aparar e golpe pelas costas (estilo Dark Souls).**
4. [ ] **Hackear androides:** desligar, virar aliado por 10 s ou sobrecarga; carga limitada; efeito no nêmesis; ECO aprova e Ferro desaprova.
5. [ ] **Pontos seguros (checkpoint):** terminais, injeções de cura, inimigos comuns renascem.
6. [ ] **Luta de chefão épica:** arena, porta que se fecha, nêmesis em 3 fases, barra grande.
7. [ ] **Escudo pessoal (Duna):** guardas humanos com escudo que para tiros rápidos; golpe de perto passa.
8. [ ] **Mapa de escolhas** no fim da missão e **escolhas com tempo** nos diálogos.
9. [ ] **Negociação com chance na tela** e **androides que despertam** (desertam e voltam como aliados ou informantes).
10. [ ] **Missão de lealdade da Rosa:** quitar o contrato de servidão da irmã (hoje só é citado).
11. [ ] **Outros tripulantes com diálogo** (ECO, Tomás, Ferro), com confiança e missão de lealdade; **missão final com perdas**.
12. [ ] **Árvore de habilidades** no lugar dos 4 implantes (Cyberpunk 2077).
13. [ ] **Cidade ou ruas** para andar entre missões (Cyberpunk 2077).
14. [ ] **Caçadas de recompensa e trabalhos curtos** entre os assaltos (Cowboy Bebop).
15. [ ] **Som e trilha sonora:** tiros, hack, alarme; jazz e blues com sintetizadores lentos.

## Esquecemos de algo? Revisão 2: depois da nave andável e da conversa ao vivo (2026-12-18)

**Ordem sugerida agora** (um quick win por vez; vale no lugar da ordem da revisão 1 abaixo, de onde vêm os itens 6 a 9):
1. **Playtest humano de tudo** (PC e celular). Perguntas específicas: a nave tem a escala certa? A velocidade de andar está boa? A legenda da conversa cobre demais quem fala? A frase de passagem aparece demais ou de menos?
2. **Esc e pausa**, na missão e na conversa. Hoje não dá para sair de uma conversa no meio (só "Encerrar" depois da última fala), clicar não completa a fala que está sendo digitada e a missão segue rodando com o mouse solto.
3. **Partir para o assalto andando:** ponto "Escotilha da doca" na nave (a mesa só planeja), e Rosa e Ferro começam a missão de onde estavam na nave.
4. **Quebrar `demo.html`** (2.147 linhas) antes de crescer mais: arquivos `src/*.js` com `<script>` comum (funciona em `file://`) e o artefato publicado com vários arquivos (`publish_files` aceita). Fazer num passo só, com a foto antes e depois.
5. **Mais gente na nave** (decisão do usuário: inventar tripulantes novos? o GDD prevê outros), conversa andando junto (estilo Witcher), falas de passagem que reagem ao que aconteceu (resultado do assalto, romance, nêmesis).
6. **A nave viva:** luzes mudam à noite (`S.noite` não aparece no mundo), piso e teto com textura, portas visíveis, sons e música.
7. Kai sem habilidade própria; reviver colega caído; pausa na missão (item 2).
8. Estamina, aparar e golpe pelas costas, depois pontos seguros e o chefão épico.
9. Espelho: hackear androide que pede para parar, ou a Rosa reagir aos implantes no romance.

**Buracos que achei olhando a nave e a conversa:**
- Conversa ao vivo: a caixa com 3 respostas cobre o corpo de quem fala; você fica parado (não anda junto); só 1, 2, 3 (sem 4ª opção); sem voz nem som de digitação.
- Só a Rosa, o Ferro e o drone andam. A ECO só fala por rádio (não é personagem com respostas). Os personagens não colidem entre si nem com o drone.
- A nave tem 7 pontos e salas vazias; rótulos pixelados ao longe; sem textura de piso e teto.
- O menu antigo (`M`) ficou como muleta: decidir se sai de vez quando a nave estiver completa.
- **Sem teste de navegador de verdade:** foto é estática e a simulação usa DOM falso. Pointer lock, foco de botão, clique nas respostas e toque real só o humano confirma. (Baixar um driver de navegador para automatizar vai contra a regra de não executar código baixado.)
- O artefato público está na versão `1797623238-2fac` (commit `3c97f27`); qualquer mudança nova o deixa velho.
- Rosa e Ferro estão em lugares que a missão ignora; o assalto sempre começa com Kai no noroeste.

## Esquecemos de algo? Revisão 1: depois do espelho (2026-12-18)

**Ordem sugerida para a próxima sessão** (um quick win por vez):
1. **Playtest humano da versão atual** (PC e celular). Nada abaixo vale mais do que isso: o equilíbrio entre Kai, Rosa e Ferro, a legibilidade dos androides e o texto do espelho só se confirmam jogando.
2. **Pausa** (Esc, perda de foco, botão) e **sair da missão**: hoje a missão continua rodando se o mouse é solto.
3. **Kai sem habilidade própria**: dar uma (ideia: marcar alvo, ou ordem de cobertura que dobra a cadência dos colegas por 4 s).
4. **Reviver colega caído** (ficar perto por 3 s) e falas dos colegas quando caem.
5. **Estamina, aparar e golpe pelas costas** (item 3 abaixo), depois pontos seguros e o chefão épico.
6. **Espelho, próximo quick win:** hackear androide que pede para parar (escolha moral) ou a Rosa reagir ao nível de implantes no romance.

**Buracos que achei olhando o jogo:**
- `S.postura` (a resposta ao Ferro sobre androides) é guardada mas só muda uma fala do Ferro. Falta usá-la na ECO, na Rosa e nos finais.
- O Ferro e a ECO não têm confiança nem missão de lealdade; só a Rosa tem.
- Os colegas não comentam o que acontece no assalto além de poucas falas de rádio.
- Sem som nenhum; sem pausa; sem "novo jogo/apagar progresso"; sem ajuste de sensibilidade do mouse.
- O equilíbrio dos três personagens (vida, cadência, dano) foi escolhido no olho; só a simulação sem navegador rodou.
- ~~A nave é um menu, não um lugar para andar.~~ Resolvido em 2026-12-18: dá para **andar pela nave** (item 1d). Falta: cenas animadas da tripulação (Rosa e Ferro parados no lugar), sons e mais detalhes nas salas.
- O artefato do claude.ai (público) precisa ser **atualizado a cada versão**; ele não acompanha o repositório sozinho.
- Sem licença no repositório; GitHub Pages não ativado (ver "Distribuição").
- `demo.html` passou de 1.800 linhas: separar por sistema (missão, telas, diálogos, dados) ou migrar para engine antes de crescer mais.
- O README não era atualizado desde a primeira demo (corrigido hoje).

**Pedidos do usuário ainda abertos** (lista numerada acima, itens 3 a 15). Em resumo: estamina e aparar, hack, pontos seguros, chefão épico, escudo pessoal (Duna), mapa de escolhas e escolhas com tempo, negociação e androides que despertam, lealdade da Rosa, outros tripulantes, missão final, árvore de habilidades, cidade/ruas, caçadas e trabalhos curtos, som e trilha. **Chrono Trigger:** só referência; **Skyrim:** em aberto.

## Esquecido ou pendente (achados na revisão)

- [ ] **Playtest humano.** A demo só foi verificada por simulação sem navegador (`node --check` e `tools/testar-demo.js`). Ninguém jogou a demo inteira: dificuldade, visual e legibilidade estão sem validação.
- [ ] **Testar no celular de verdade** (botões, mira assistida, layout deitado, tela cheia).
- [ ] **Pausa.** `Esc` solta o mouse, mas a missão continua rodando. Pausar ao perder o foco ou o bloqueio do mouse, e ter botão de pausa e de sair da missão.
- [ ] **Compartilhar a demo:** ativar o GitHub Pages (repositório já é público) para ter um link de jogo. O artefato do claude.ai estava privado, só do dono.
- [ ] **Licença.** Sem `LICENSE`, o código público não pode ser reutilizado por ninguém. Escolher uma (MIT ou outra).
- [ ] **Novo jogo / apagar progresso** (hoje só limpando os dados do navegador).
- [ ] **Sensibilidade do mouse e remapeamento de teclas.**
- [ ] **Som e música:** ver item 15 de "Pedidos do usuário".
- [ ] **Organizar o repositório:** mover os experimentos (`index.html`, `fps.html`, `terceira.html`, `romance.html`) para `experimentos/`; `romance.html` já está dentro da demo.
- [ ] **Quebrar `demo.html`** (1.500+ linhas) em arquivos por sistema, ou migrar para engine.
- [ ] **GDD desatualizado:** ver seção 12 do `GDD.md` para o que a demo já implementa de forma diferente.

## Conteúdo

- Segundo assalto, com outro mapa e alvo; abordagem de disfarce e de diálogo.
- Hierarquia completa da Halvard (1 diretor, 3 capitães, 6 tenentes), com disputas de posto.
- Romance com outros tripulantes (a tripulação com diálogo e a missão final estão em "Pedidos do usuário").
- A manhã seguinte da Rosa deve depender do que foi escolhido na noite.
- **Cyberpunk 2077 escolhido:** árvore de habilidades e cidade ou ruas (itens 12 e 13). **Skyrim:** ainda em aberto (habilidades que sobem com o uso?).

## Tecnologia

- Avaliar o **Godot 4** (plano de quick wins: sala com controle em primeira pessoa → Sentinela com escudo → assalto → nave e nêmesis).
- Salvamento fora do navegador (hoje só `localStorage`).
- Acessibilidade: legendas, contraste, opção de reduzir tremor de tela.

## Distribuição

- itch.io ou página própria. Cada plataforma tem suas regras para conteúdo adulto; as lojas de celular proíbem o explícito.
- Decidir cedo se o celular é versão principal ou extra.
