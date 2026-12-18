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
