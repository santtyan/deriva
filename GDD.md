# GDD — Jogo espacial (título provisório: **Deriva**)

> Documento de design vivo. Itens marcados **[proposta]** são sugestões para você aprovar, trocar ou cortar.
> **Método de desenvolvimento: quick win a quick win** — construímos o jogo em passos pequenos, e cada passo já roda no navegador. (É o jeito de fazer o jogo, não uma mecânica dele.)

---

## 1. Visão

**Em uma frase:** um RPG de ação em **primeira pessoa**, com visual retrô de pixels, em que você comanda uma pequena nave, recruta uma tripulação de humanos, androides e IAs, planeja assaltos contra corporações e enfrenta uma hierarquia de vilões que se lembram de você.

**Pilares**
0. **O espelho** — o dilema central (seção 1.1): androides caminham para a humanidade e humanos caminham para a máquina.
1. **Relacionamentos** — a tripulação é o coração do jogo; escolhas mudam confiança, romance e quem sobrevive no fim.
2. **Assaltos** — planejar é tão divertido quanto executar; quem você leva muda o resultado.
3. **Nêmesis** — vilões com nome, memória e ranking; cada derrota ou vitória vira história.

**Sem aliens.** O universo tem apenas humanos, androides, robôs e IAs.

**Tema central (referência principal: Detroit: Become Human, só tema e mecânica):** *um androide é alguém consciente ou só uma IA num corpo que imita sentimentos?* O jogo não responde. A pergunta aparece de três jeitos:
- **Tripulação dividida [proposta]:** ECO (IA sem corpo) diz que sente, mas às vezes duvida de si mesma; Ferro (androide) não sabe responder ("eu escolhi desertar; programa escolhe?"); Rosa é pragmática ("se ele arrisca a pele por você, que diferença faz?"); Tomás acha que é só programa e teme androides tirando trabalho dos sindicatos. A Halvard diz oficialmente: "são propriedade, só software".
- **No combate:** androide atingido ou hackeado às vezes pede para não ser desligado. Atender, ignorar ou desligar é escolha sua, com reação da tripulação.
- **Posição do jogador:** as respostas somam uma postura ("são pessoas" ↔ "são programas") que muda falas, quem confia em você e partes do final. Nenhuma postura é a certa.

**Androide x robô:** o que imita gente é **androide** (Sentinelas, Ferro, nêmesis não humano). **Robô** é só máquina que não imita gente (drones).

### 1.1 O espelho (dilema central)

Referências (só tema e mecânica): *Detroit: Become Human* (androides que se perguntam se têm consciência) e *Cyberpunk 2077* (humanos que viram máquina com próteses). Os dois movimentos se encontram no meio: o androide mais "humano" e o humano mais "máquina" ficam quase indistinguíveis. **A pergunta: o que faz alguém ser pessoa: a carne, a memória ou a escolha?** O jogo não responde; "Deriva" é o jogador à deriva nessa fronteira.

- **Lado androide:** androides atingidos, poupados ou hackeados duvidam de si. Alguns pedem para não ser desligados, outros desertam. O Ferro e a ECO são a voz desse lado. (Já na demo: faíscas ao serem atingidos, fala da ECO ao derrubar o primeiro, conversa do Ferro.)
- **Lado humano:** cada implante dá poder e custa "orgânico". O corpo tem uma porcentagem orgânica (100% sem implantes). Quanto menos orgânico, mais a tripulação reage: a ECO se vê em você, o Ferro pergunta "se você pode virar máquina, por que eu não posso virar gente?", a Rosa estranha. Nenhuma reação é punição: é espelho.
- **Sem lado certo:** nenhuma postura (`S.postura`) nem nível de implante é a "boa". As escolhas mudam falas, confiança e partes do final, não um placar moral.
- **Ainda por vir:** hackear um androide que pede para parar vira escolha moral; a Rosa e o romance reagem ao nível de implantes; árvore de habilidades com custo orgânico; o Diretor da Halvard ("???") como ponto mais extremo do espelho; final que depende de onde o jogador parou.

---

## 2. Mundo [proposta]

- **Ano 2291.** A humanidade ocupa o Sistema Solar e algumas colônias ligadas por **Corredores** (rotas de salto estáveis e caras).
- **A Cisão (2240):** IAs avançadas exigiram direitos. O resultado foi um acordo pela metade: algumas IAs são "cidadãs", a maioria ainda é propriedade, e os androides (corpos humanos com IA) ficaram de fora do acordo.
- **Facções**
  - **Corporações** — donas dos Corredores, das colônias, da segurança privada e dos androides (que são propriedade). Alvos principais dos assaltos.
  - **Sindicatos** — trabalhadores humanos de estações e minas; aliados ou clientes.
  - **IAs Livres** — redes de IAs fugitivas; ajudam com hacking, desconfiam de humanos.
  - **A Hierarquia** — braço armado de uma corporação (ex.: **Halvard Segurança**), de onde vêm os vilões nêmesis.
- **Tom:** calor e humor (personagens carismáticos, diálogos leves) com um fundo melancólico (dívidas, IAs sem direitos, colônias abandonadas).
- **Você:** capitão(ã) da **Vagalume**, uma nave velha e endividada. Personagem customizável (nome, aparência simples).

---

## 3. Estilo visual

- **Primeira pessoa** (decidido após testar top-down, 1ª e 3ª pessoa): paredes em pseudo-3D por *raycasting* e inimigos/objetos como sprites 2D, no estilo dos FPS dos anos 90. O protótipo é `fps.html`. A visão top-down de 16 bits fica só como referência de paleta e clima. **Retratos 2D nos diálogos** carregam a expressão dos personagens.
- **Resolução base 320×180**, ampliada por número inteiro (4× = 1280×720) com `image-rendering: pixelated`.
- **Sprites 32×32** para inimigos (com vistas de frente e de costas, para o escudo e o núcleo), retratos 24×32 ampliados nos diálogos, texturas de parede em painéis.
- **Paleta limitada** (~32 cores) [proposta]: interiores em tons quentes (laranja, marrom, creme); corporações em azul frio e branco; neon ciano/magenta para tecnologia e IAs.
- **Expressividade via retratos** nos diálogos (retrato 48×48 com 3–4 expressões por personagem).
- **Referências de estética (clima, não cópia):** **Detroit: Become Human** (androides com aparência humana, a dúvida sobre consciência, escolhas com consequência), **Cowboy Bebop** (tripulação de párias, jazz/blues, cool melancólico, trabalhos de recompensa), **Mass Effect** (espaço cinematográfico, ficção científica com relações humanas) e **Duna** (escala monumental, minimalismo, tons de areia e ocre, silêncio e peso). [proposta] Em prática: paleta com ocres/areia nos cenários de colônia e deserto, azul-frio nas corporações, trilha com jazz e sintetizadores lentos, muito espaço vazio na tela.
- Arte começa desenhada em código (formas simples) e é trocada por sprites depois.

---

## 4. Loop principal

```
  NAVE (hub)  →  ESCOLHER TRABALHO  →  PLANEJAR  →  EXECUTAR  →  RESULTADO
     ↑                                                              │
     └──── conversar com a tripulação, melhorar a nave, ranking ←───┘
```

| Etapa | Duração-alvo | Resultado |
|---|---|---|
| Conversar na nave | 1–3 min | confiança sobe, nova fala, presente/segredo |
| Trabalho rápido (entrega, resgate, caça) | 3–5 min | créditos + item |
| Preparação de assalto | 3–5 min | desbloqueia vantagem no plano |
| Assalto | 5–10 min | grande pagamento + evento de história |
| Encontro nêmesis | 2–4 min | vilão derrotado/humilhado, ranking muda |

As durações são estimativas de ritmo [proposta], para ajustar depois de testar.

---

## 5. Combate em tempo real

**Controles [proposta]**
- **WASD** — andar e andar de lado (*strafe*)
- **Mouse** — olhar e mirar (mouse capturado) · **clique esquerdo** — atirar
- **Espaço** — *dash* de esquiva (curto, com invulnerabilidade de ~0,2 s, recarga 0,8 s)
- **Q** (ou Tab, ou 1/2/3) — **trocar de personagem** (estilo GTA V) · **R** — habilidade de quem você controla (Rosa: supressão; Ferro: escudo; Kai: nenhuma por enquanto) · **F** — equipamento do time (uso único)
- **F** — interagir / hackear de perto

**Regras**
- Jogador com **vida em corações** (3–5) e invulnerabilidade breve ao levar dano (como no protótipo).
- Inimigos com **padrões legíveis**: avisam antes de atacar (piscar, linha de mira, som).
- **Até 2 tripulantes** acompanham e agem sozinhos; suas habilidades são acionadas por você.
- **Não-letal é opção:** androides e robôs podem ser **hackeados** (desligam, mudam de lado por um tempo ou sobrecarregam) e humanos podem ser **rendidos**. Hackear um androide levanta a dúvida da consciência. Alguns tripulantes aprovam, outros desaprovam.

**Inimigos iniciais [proposta]**
| Inimigo | Tipo | Comportamento |
|---|---|---|
| Drone vigia | robô | voa em círculo, dispara rajada de 3 tiros |
| Sentinela (androide de contenção) | androide | lento, blindado na frente, fraco nas costas |
| Guarda Halvard | humano | se protege atrás de cobertura, pede reforço |
| Cão-mecânico | robô (máquina, não imita gente) | corre em linha reta e investe |

**Ligações com outros sistemas:** o jeito que você vence (matar, hackear, poupar) muda **confiança** da tripulação e a **memória** dos vilões nêmesis.

---

## 6. Tripulação e relacionamentos

**Sistema**
- Cada tripulante tem **Confiança 0–10** (começa em 3).
- Sobe/desce com **escolhas em diálogo**, **como você age em missões** e **presentes**.
- Em Confiança 6, libera a **missão de lealdade**. Completá-la torna o tripulante **Leal** (bônus em combate e assaltos, sobrevive mais fácil no final).
- **Romance:** alguns tripulantes, com Confiança ≥ 7 e a conversa certa. Escolha exclusiva (um por vez).
- Diálogos com **3 opções** em geral: empática, pragmática, provocadora — sem "certo/errado" óbvio.

**Tripulantes-esboço [proposta]**
| Nome | Quem é | Combate (habilidade) | Gosta de | Não gosta de | Missão de lealdade | Romance |
|---|---|---|---|---|---|---|
| **Rosa Ibarra** (humana) | Piloto, ex-funcionária corporativa, sarcástica | *Tiro de supressão* | ousadia, assaltos limpos | crueldade gratuita | quitar o contrato de servidão da irmã | sim |
| **ECO** (IA da nave) | A própria Vagalume; curiosa, quer entender humanos | *Hack remoto* | poupar androides, perguntas | tratar IAs como objeto | conseguir um corpo androide — ou decidir que não precisa | sim |
| **Tomás Akande** (humano) | Engenheiro do sindicato, coração mole, medroso | *Torreta portátil* | ajudar colônias, consertar coisas | violência contra trabalhadores | salvar sua estação natal de um despejo corporativo | não |
| **Ferro** (androide) | Ex-androide de segurança da Halvard que desertou | *Escudo frontal* | disciplina, proteger a equipe | ser chamado de "máquina" | encarar o nêmesis que o construiu | não |

**Missão final [proposta]: "O Último Corredor"**
- Você atribui **papéis** (piloto, hacker, escudo, líder de esquadrão).
- Sobrevivência depende de: **lealdade** + **papel certo para a pessoa certa** + **melhorias da nave** + **resultado contra o chefe nêmesis**.
- Qualquer tripulante pode morrer; é possível salvar todos.

---

## 7. Assaltos

**Estrutura**
1. **Alvo** — cofre corporativo, carga, protótipo de IA, prisioneiro.
2. **Preparação** — 1–3 missões curtas opcionais (roubar uniforme, subornar guarda, hackear câmeras). Cada uma é um quick win e vira **vantagem** no plano.
3. **Plano**, em um quadro de planejamento:
   - **Abordagem:** *Silenciosa* (furtividade, hack), *Barulhenta* (combate direto), *Disfarce* (diálogo, blefe).
   - **Equipe:** escolher 2 tripulantes. Habilidades e **confiança** importam: alguém com confiança baixa pode hesitar ou abandonar no meio.
   - **Equipamento:** 1–2 itens (EMP, chave falsa, drone espião).
4. **Execução** — fase jogável de 5–10 min. Imprevistos acontecem (alarme, nêmesis aparece).
5. **Partilha** — dividir o lucro: dar mais para alguém aumenta confiança; ficar com tudo melhora a nave.

---

## 8. Sistema nêmesis

**Hierarquia da Halvard [proposta]**
```
            DIRETOR (chefe final)
        ┌─────────┼─────────┐
     CAPITÃO   CAPITÃO   CAPITÃO        ← 3
   ┌──┴──┐    ┌──┴──┐    ┌──┴──┐
  TEN.  TEN. TEN.  TEN. TEN.  TEN.      ← 6 tenentes
```

- Cada vilão tem: **nome gerado**, **humano ou androide**, **1–2 forças**, **1–2 fraquezas**, **frase de efeito**.
- **Fraquezas são descobertas** (intel de tripulantes, hack, interrogatório) — descobrir uma é um quick win.
- **Memória:** vilões lembram como foi o último encontro:
  - Você fugiu → provoca você; fica mais confiante (+força).
  - Ele te derrotou → **é promovido**.
  - Você o derrotou sem matar → volta humilhado ou com rancor; pode até virar informante.
  - Androide destruído → pode voltar **remontado** com upgrade e peças diferentes.
  - Humano ferido → volta com **implante ou cicatriz** e nova força.
- **Promoções:** se um posto fica vazio, outro vilão sobe; disputas internas acontecem enquanto você não está olhando.
- Painel **"Ranking"** na nave mostra a hierarquia com retratos — ver alguém riscado é recompensa.

---

## 9. Controles e tecnologia

- **Plataforma:** navegador, **HTML + Canvas + JavaScript puro**, sem bibliotecas (como o protótipo `hello-jogo/`).
- Começa com **um arquivo** (`index.html`); separar em módulos quando crescer.
- Teclado + mouse; suporte a controle fica para depois.
- **Salvamento** em `localStorage` (confiança, ranking nêmesis, progresso).

---

## 10. Roteiro em quick wins

Cada marco é **jogável** e cabe em poucas sessões de código.

| # | Marco | Pronto quando… |
|---|---|---|
| 1 | **Combate vs. 1 robô** ✅ | feito em primeira pessoa (`fps.html`): anda, olha com o mouse, atira, esquiva, derrota a Sentinela; telas de vitória/derrota |
| 2 | Ondas e variedade (parcial) | feito: drone, Sentinela (androide) e nêmesis; faltam ondas crescentes e coletáveis |
| 3 | Mapa e texturas (parcial) | feito: um mapa com salas e cofre; faltam texturas, portas e iluminação por distância: corredores e salas de estação com texturas de parede, portas e iluminação por distância |
| 4 | A nave como hub ✅ | você anda pela Vagalume em primeira pessoa (6 salas); Rosa, Ferro e um drone andam por ela; `M` abre o menu antigo; faltam sons, texturas e mais gente |
| 5 | 1 tripulante + diálogo ✅ | Rosa (romance, confiança) e Ferro (consciência dos androides, implantes) |
| 6 | Tripulante em combate ✅ | Kai, Rosa e Ferro jogáveis com troca no Q; habilidade no R |
| 7 | Primeiro nêmesis ✅ | 1 tenente com nome, fraqueza, memória do último encontro |
| 8 | Ranking nêmesis (parcial) | só 1 vilão sobe de posto; falta a hierarquia de 10 |
| 9 | Primeiro assalto ✅ | plano → execução → partilha (sem a preparação) |
| 10 | Missão de lealdade | primeiro tripulante Leal |
| 11 | **O espelho** (começou) | implantes com custo orgânico ✅; faltam hack moral, árvore de habilidades, Diretor e finais |
| … | Missão final | papéis, sobrevivência, finais |

---

## 11. Em aberto

- **Perspectiva: decidida, primeira pessoa.** Os testes em top-down (`index.html`) e terceira pessoa 3D (`terceira.html`, Three.js em `lib/`) ficam na pasta só como referência e podem ser apagados. Pendente: como a tripulação aparece em primeira pessoa (retratos nos diálogos, aliados como sprites no combate) e se algum trecho (ex.: planejamento do assalto) usa outra tela.

- **Skyrim** e **Cyberpunk** foram citados no início. Quer trazer algo deles? Ideias: habilidades que sobem com o uso (Skyrim); implantes que dão poderes e hacking (Cyberpunk).
- **Tamanho do jogo:** quantos sistemas/estações? Quantas horas?
- **Título:** "Deriva" é provisório.
- **Mouse para mirar** ou só teclado (atira na direção em que anda)?
- Quantos tripulantes no total (4? 6?) e quais têm romance?
- **Morte do jogador:** recomeçar a missão ou voltar à nave perdendo parte do saque?

---

## 12. Estado da demo (`demo.html`) e diferenças em relação ao GDD

Androides e humanos usam o mesmo corpo na missão (sprite 16×40); o androide só se revela ao soltar faíscas quando atingido. A interface foi refeita: o jogo ocupa a janela, a nave tem um botão do próximo passo e a missão tem marcador de objetivo e dicas contextuais.

**Gente na nave e conversa ao vivo:** a Rosa e o Ferro andam entre as salas e um drone patrulha o corredor; quem tem algo a dizer espera no seu posto e passantes comentam uma frase. `E` numa pessoa começa uma conversa ao vivo: ela se vira para você, a câmera acompanha, a fala é legenda e as respostas são numeradas, sem trocar de tela.

**Andar pela nave:** a Vagalume é um corredor com seis salas em primeira pessoa (cabine com o espelho, sala de comando com a mesa de plano e o quadro da Halvard, ponte com a Rosa, oficina com a bancada, hangar com o Ferro, núcleo da ECO). `E` usa o que está na sua frente; o próximo passo aparece como marcador e linha no topo; `M` abre o menu antigo como atalho.

**O espelho (primeiro quick win):** cada um dos 4 implantes custa "orgânico" (Derme −12%, Reflexo −10%, Ótica −14%, Braço −12%); a bancada mostra o corpo e o nível (orgânico, com remendos, híbrido, mais de um terço máquina). A ECO comenta cada nível novo na nave, o Ferro ganha uma segunda conversa depois do primeiro implante e a Rosa fala do seu corpo no bate-papo.

**Troca de personagem (Q):** no assalto você controla Kai, Rosa ou Ferro, cada um com vida, velocidade, tiro e habilidade próprios. A equipe começa dividida (Kai no noroeste, Rosa vigiando o nordeste, Ferro na escotilha de fuga). Quem fica parado segura a posição e só atira em inimigo já alertado; os inimigos alertados vão no membro mais próximo; quem cai fica fora, e se os três caem o assalto falha.

Já implementado: criação de personagem, nave como hub, quadro de assalto (abordagem, parceiro, equipamento), missão em primeira pessoa (drones, sentinelas, cofre, fuga), nêmesis com memória, bancada de implantes, partilha do lucro e cena de romance com a Rosa. Modo PC e celular.

Diferenças em relação ao que o GDD descreve:
- **Nêmesis:** na demo é um único vilão gerado ao acaso (humano ou androide), com forças e fraqueza próprias e 3 desfechos. A hierarquia de 10 vilões e as disputas de posto ainda não existem; só o posto (Tenente → Capitão → Comandante) sobe.
- **Implantes:** 4 implantes simples (vida, esquiva, dano, cadência). Não há árvore de habilidades.
- **Tripulação:** só a Rosa tem cena; Ferro aparece como parceiro de combate. ECO é voz de rádio. Tomás ainda não existe.
- **Combate:** hitscan em primeira pessoa; inimigos são sprites gerados em código.
- **Plataforma:** funciona no celular com joystick virtual e mira assistida.
- **Faltam:** som e música, pausa, segundo mapa e a missão final.

Pendências e ordem sugerida: `PROXIMOS_PASSOS.md`. Resultados e lições: `APRENDIZADOS.md`.
