# Deriva

RPG de ação espacial em primeira pessoa, com visual retrô de pixels. Você comanda uma nave endividada, planeja assaltos contra uma corporação, enfrenta vilões-nêmesis que lembram de você e cria laços com a tripulação. Só humanos, androides, robôs e IAs. O dilema central é o **espelho**: androides se perguntam se têm consciência enquanto humanos viram máquina com implantes.

> Projeto em desenvolvimento, feito em passos pequenos e jogáveis ("quick win a quick win").

## Jogar a demo

Abra [`demo.html`](demo.html) no navegador. É um arquivo só (HTML + JavaScript puro), sem instalação nem servidor.

A demo cobre o fluxo completo: **criação de personagem → nave que você percorre a pé (`E` usa o que está na frente, `M` abre o menu) → quadro de assalto → missão em primeira pessoa (com troca entre Caio, Rosa e Ferro) → nêmesis → implantes (cada um custa "orgânico") → conversas com a Rosa e o Ferro**.

| | PC | Celular (deitado) |
|---|---|---|
| Andar | `W A S D` | joystick virtual (polegar esquerdo) |
| Olhar | mouse | arrastar no lado direito |
| Atirar | clique | botão ● (com mira assistida) |
| Esquivar | `Espaço` | botão ⤴ |
| Hackear | segurar `E` | botão E |
| Trocar de personagem | `Q` (ou `Tab`, `1` `2` `3`) | botão ⇄ |
| Habilidade / equipamento | `R` / `F` | botões R / F |

O progresso fica salvo no `localStorage` do navegador.

## Arquivos

| Arquivo | O que é |
|---|---|
| [`demo.html`](demo.html) | **Demo principal** (primeira pessoa, raycasting em JS puro) |
| [`GDD.md`](GDD.md) | Documento de design: mundo, tripulação, assaltos, nêmesis, roteiro |
| [`fps.html`](fps.html) | Experimento: combate contra a Sentinela em primeira pessoa |
| [`index.html`](index.html) | Experimento: o mesmo combate em 2D visto de cima, com criação de personagem |
| [`terceira.html`](terceira.html) | Experimento: terceira pessoa em 3D ([Three.js](https://threejs.org/), cópia local em `lib/`) |
| [`romance.html`](romance.html) | Protótipo da cena de romance (já integrada à demo) |
| [`tools/testar-demo.js`](tools/testar-demo.js) | Teste automático sem navegador |
| [`tools/fotos.sh`](tools/fotos.sh) | Capturas de tela das cenas com o Firefox sem janela |
| [`PROXIMOS_PASSOS.md`](PROXIMOS_PASSOS.md) · [`APRENDIZADOS.md`](APRENDIZADOS.md) | O que falta e o que já aprendemos |
| [`CLAUDE.md`](CLAUDE.md) · [`.claude/skills/`](.claude/skills/deriva-dev/SKILL.md) | Guia e fluxo de trabalho para o Claude Code |

A perspectiva escolhida foi a primeira pessoa; os outros experimentos ficam como referência.

## Tecnologia

HTML, Canvas e JavaScript puro. O experimento `terceira.html` usa Three.js r149 (licença MIT), incluído em `lib/three.min.js`.

## Próximos passos

Ver [`PROXIMOS_PASSOS.md`](PROXIMOS_PASSOS.md) e o roteiro em [`GDD.md`](GDD.md). Resultados e lições em [`APRENDIZADOS.md`](APRENDIZADOS.md). Está em avaliação levar o projeto para uma engine (Godot 4).

## Testar sem navegador

```bash
node tools/testar-demo.js demo.html          # PC
TOQUE=1 node tools/testar-demo.js demo.html  # modo celular
```

Simula todas as telas e dezenas de missões com um DOM falso e aponta erros de execução. Não substitui jogar.

## Fotos das telas

```bash
tools/fotos.sh <pasta de saída> <sufixo> [cenas...]            # PC
EXTRA=toque=1 LARGURA=844 ALTURA=390 tools/fotos.sh <pasta> toque missao   # celular
```

Abre `demo.html?cena=…` (`criacao`, `nave`, `naveGente`, `naveConversa`, `naveConversaFerro`, `naveComando`, `naveOficina`, `naveHangar`, `naveMenu`, `plano`, `intro`, `missao`, `missaoTime`, `missaoCostas`, `missaoNemesis`, `bancada`, `naveEspelho`, `ferroEspelho`, `resultado`, `resultadoFalha`, `ferroVida`, `rosaAindaNao`, `ranking`, `bancadaDesligada`, `planoKade`, `missaoPede`, `resultadoRenuncia`, `resultadoPoupou`, `diario`, `naveDrone`) no Firefox sem janela e salva PNGs. As cenas de foto não mexem no seu progresso.

## Notas

Mundo, personagens e arte originais, desenhados em código. Outras obras servem apenas de inspiração de mecânicas e atmosfera.
