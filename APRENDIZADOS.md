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
