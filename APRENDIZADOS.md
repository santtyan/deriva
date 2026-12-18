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

- **Feito e verificado por simulação + fotos:** androides com proporção de gente; interface refeita (nave, quadro de assalto, HUD, marcador de objetivo, dicas); **troca de personagem no Q** com Kai, Rosa e Ferro e equipe dividida; **espelho**, primeiro quick win (implantes com custo orgânico, falas da ECO, do Ferro e da Rosa).
- **Publicado:** artefato do claude.ai atualizado (versão anterior ao espelho) e repositório no GitHub (commit `2fb0e32`, depois o do espelho e da documentação).
- **Ainda sem teste humano:** equilíbrio entre os personagens, sensação da troca, celular de verdade, texto do espelho.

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

