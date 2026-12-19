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
- **Tripulação dividida [proposta]:** ECO (IA sem corpo) diz que sente, mas às vezes duvida de si mesma; Ferro (androide) não sabe responder ("eu escolhi desertar; programa escolhe?"); Rosa é pragmática ("se ele arrisca a pele por você, que diferença faz?"); Tomás acha que é só programa e teme androides tirando trabalho dos sindicatos. A Vigília diz oficialmente: "são propriedade, só software".
- **No combate:** androide atingido ou hackeado às vezes pede para não ser desligado. Atender, ignorar ou desligar é escolha sua, com reação da tripulação.
- **Posição do jogador:** as respostas somam uma postura ("são pessoas" ↔ "são programas") que muda falas, quem confia em você e partes do final. Nenhuma postura é a certa.

**Androide x robô:** o que imita gente é **androide** (Sentinelas, Ferro, nêmesis não humano). **Robô** é só máquina que não imita gente (drones).

### 1.1 O espelho (dilema central)

Referências (só tema e mecânica): *Detroit: Become Human* (androides que se perguntam se têm consciência) e *Cyberpunk 2077* (humanos que viram máquina com próteses). *Blade Runner* entra como referência de tema e clima: a dúvida sobre quem é androide (verificação que nunca dá 100%), a memória que pode não ser sua e a cidade de chuva e neon. Os dois movimentos se encontram no meio: o androide mais "humano" e o humano mais "máquina" ficam quase indistinguíveis. **A pergunta: o que faz alguém ser pessoa: a carne, a memória ou a escolha?** O jogo não responde; "Deriva" é o jogador à deriva nessa fronteira.

- **Lado androide:** androides atingidos, poupados ou hackeados duvidam de si. Alguns pedem para não ser desligados, outros desertam. O Ferro e a ECO são a voz desse lado. (Já na demo: faíscas ao serem atingidos, fala da ECO ao derrubar o primeiro, conversa do Ferro.)
- **Lado humano:** cada implante dá poder e custa "orgânico". O corpo tem uma porcentagem orgânica (100% sem implantes). Quanto menos orgânico, mais a tripulação reage: a ECO se vê em você, o Ferro pergunta "se você pode virar máquina, por que eu não posso virar gente?", a Rosa estranha. Nenhuma reação é punição: é espelho.
- **Sem lado certo:** nenhuma postura (`S.postura`) nem nível de implante é a "boa". As escolhas mudam falas, confiança e partes do final, não um placar moral.
- **Ainda por vir:** hackear um androide que pede para parar vira escolha moral; a Rosa e o romance reagem ao nível de implantes; árvore de habilidades com custo orgânico; o Diretor da Vigília ("???") como ponto mais extremo do espelho; final que depende de onde o jogador parou.

---

### 1.2 O que o jogo quer dizer

**Intenção (do autor):** além de divertir, Deriva é uma **crítica e um aviso sobre a vida real**. O risco de a humanidade se perder (por guerra, pandemia, IA mal usada ou controlada por poucos) raramente vem de um vilão: vem de decisões pequenas, cada uma racional para quem a toma, que juntas tiram o controle de todos. É isso que o jogo mostra.

**Regras para não virar sermão**
- **Mostrar consequência, não dar a lição.** Nenhum personagem diz "isso é errado". O jogador sente o custo (a luz que escurece, a dívida que não fecha, o amigo que muda).
- **Sem lado certo e sem resposta final.** Vale o mesmo do espelho: os finais mudam o que acontece, não dão nota moral.
- **O vilão tem argumento.** Crasso, o Diretor da Vigília e vilão final, defende o caminho dele com lógica; o jogador precisa de um motivo real para discordar. Os outros vilões defendem respostas diferentes à mesma pergunta (seção 8).
- **Cada tema precisa de uma mecânica que o carregue.** Se não tem mecânica, é só texto de ambientação.

| Tema (o aviso) | Como aparece no mundo | Mecânica que o carrega | Estado |
|---|---|---|---|
| **Poder sobre energia e infraestrutura nas mãos de quem ninguém elegeu** | A Vigília controla a energia dos planetas e das estações e cobra por ela | O cofre, os núcleos de dados e a hierarquia de nêmesis. **Proposta:** a escala de Kardashev como relógio da Vigília (fórmula de Sagan, K = (log10 P − 6) / 10; começa perto de 1,1 e o tipo II é 2,0), mexida pelos assaltos e pelas promoções do nêmesis | hierarquia ✅; medidor decidido em 2026-12-18 (entram o medidor e a escala da nave, seção 6.2) |
| **Gente tratada como propriedade** | Androides são mão de obra da Vigília, sem voz e sem contrato | Sentinelas que soltam faíscas ao serem atingidos, o Ferro desertor, a conversa sobre consciência, a escolha de `S.postura`. **Planejado:** hackear um androide que pede para parar, androides que despertam | parcial ✅ |
| **Melhorar o corpo só para quem pode pagar** | Implante custa crédito e dívida; a Rosa trabalha para quitar o contrato da irmã | Implantes com custo em créditos **e** em "orgânico", reações da tripulação ao seu corpo. **Planejado:** quem não pode pagar fica para trás (preço sobe com a dívida; trabalhos arriscados para bancar o implante) | custo orgânico ✅; desigualdade planejada |
| **O custo cai sobre outros** | Obras da Vigília escurecem e esfriam planetas que não votaram nelas | **Proposta:** o enxame de coletores solares (esfera de Dyson) visível na janela da ponte; "sombra" que escurece as luzes das estações; cada assalto bem-sucedido mostra quem paga | proposta |
| **"É inevitável"** | O Diretor (Crasso) repete que a humanidade orgânica é um passo que se supera | Mapa de escolhas no fim de cada missão (quem decidiu o quê), escolhas com tempo, e finais que mostram que cada passo foi decidido por alguém | planejado |
| **O fim da humanidade como processo, não como explosão** | Ninguém é forçado; as pessoas migram, se acomodam ou desaparecem aos poucos | Finais por combinação de: medidor da Vigília, % orgânico, postura sobre androides, confiança da tripulação. Rascunho: **Ascensão** (a Vigília chega ao tipo II e todos migram), **Apagão** (você segura o enxame e os planetas definham), **Herança** (os androides continuam a história), **Convivência** (a humanidade muda e continua; o mais difícil). Todos têm algo bom e algo ruim, em escada (seção 6.4) | decidido |

**O inevitável e o decidido (argumento central do Diretor, Crasso)**
- O que é inevitável acontece em escalas de **bilhões de anos**: o Sol vai fervar os oceanos da Terra em cerca de 1 bilhão de anos, virar uma gigante vermelha em cerca de 5 bilhões, e o universo, se a expansão continuar acelerando, esfria até as estrelas pararem de nascer em torno de 100 trilhões de anos. Isso vale para qualquer pessoa, em qualquer época.
- O que é **decidido** acontece em escala de **décadas**: guerra, colapso da energia, o controle da infraestrutura por poucos, a troca do corpo por máquina. Quem decide tem nome, interesse e prazo.
- **O Diretor (Crasso) mistura as duas coisas:** "tudo acaba, então a humanidade orgânica é só um passo". O argumento é forte porque a primeira metade é verdadeira. O jogador precisa de um motivo real para separar o que a física garante do que alguém escolheu.
- **Mecânica que carrega isso:** o mapa de escolhas mostra, depois de cada missão, o que foi **decidido** (por quem) e o que foi **consequência**; a ECO, que pensa em escalas longas, é a voz que faz a distinção. O medidor da Vigília (se for adotado) usa décadas; o relógio do Sol aparece só como pano de fundo, nunca como desculpa.
- **A pergunta que fica:** se o fim do universo é certo, por que isso importaria para quem vive em 40 anos? O jogo não responde, mas os personagens respondem de formas diferentes (o Ferro, a Rosa, a ECO, Crasso, Velasco).

**Escalas de tempo da vida real e o que refletem no jogo** [registrado em 2026-12-18; o usuário decidiu que tudo entra]

As três escalas batem com a tese: as **décadas** são o que alguém decide, os **séculos** são as consequências que se acumulam e os **bilhões de anos** são o inevitável, que fica de pano de fundo e nunca vira desculpa. Números de memória: **conferir antes de virar texto do jogo**.

| Escala | O que acontece na vida real | Reflexo no enredo | Mecânica (seção 6.2) |
|---|---|---|---|
| Décadas | IA e automação trocando trabalho; poder de computação concentrado | Androides substituindo mineiros; a Vigília dona da máquina e da energia | Greve e partilha (Tomás) |
| Décadas | Aquecimento passando de 1,5 °C por volta do início dos anos 2030; a IA aumentando a demanda de energia | A Vigília cobra pela energia; as estações escurecem | Medidor da Vigília |
| Décadas | Desinformação, vídeos falsos, "provar que é humano" na internet | "Quem é gente?" vale também para mensagens | **Provar que é humano nas mensagens**; hiperstição |
| Décadas | Melhorias do corpo (interfaces neurais, edição genética, tratamentos contra o envelhecimento) só para quem paga | O implante que custa créditos e "orgânico" | Corpo: árvore e desigualdade |
| Décadas | População envelhecendo; pico perto de 10,3 bilhões por volta de 2085 (projeção da ONU); natalidade caindo | Estações de idosos cuidados por androides; crianças como sinal de futuro | Cuidar (Tomás); final Herança |
| Décadas | Lixo em órbita: colisões que geram outras colisões | Destruir uma nave em órbita fecha uma rota por um tempo | **Lixo em órbita** |
| Décadas | Debate sobre IA ter interesses próprios | O espelho | `S.postura` |
| Séculos | Humanidade hoje perto de 0,73 na escala de Kardashev; com 2% de crescimento ao ano, tipo I em cerca de 300 anos | A Vigília já está em 1,1: o jogo se passa depois dessa corrida | Medidor da Vigília |
| Séculos | **Limite do calor:** crescendo nesse ritmo, em poucos séculos a Terra esquentaria só com o calor que sobra | Por isso a Vigília precisa do Sol inteiro (o enxame); o crescimento é escolha, o limite é física | **Limite do calor**, argumento contra o Crasso |
| Séculos | Atraso da luz: 3 a 22 minutos até Marte, horas até as colônias distantes | Colônias que se afastam e se revoltam; notícias velhas | **Notícias atrasadas pela luz** |
| Milhares de anos | Estudos sobre como avisar o futuro distante (lixo nuclear, 10 mil anos) | O arquivo da Cisão | "O que vai para o arquivo"; final Herança |
| Milhares de anos | Próxima era glacial adiada em dezenas de milhares de anos pelo CO₂ já emitido | O que se decide hoje mexe em escala geológica | Mapa de escolhas |
| Milhares de anos | Asteroides grandes são raros; em 2022 um teste desviou um asteroide | O perigo e o que salva juntos (Hölderlin) | Evento possível do ato 3 |
| Bilhões de anos | O Sol fica ~10% mais brilhante por bilhão de anos; oceanos da Terra evaporam em ~1 bilhão | O "tudo acaba" do Crasso | Pano de fundo |
| Bilhões de anos | Gigante vermelha em ~5 bilhões; a zona habitável se muda para fora (Titã pode ficar temperada por um tempo) | Mudar de casa; epílogo possível | **Epílogo em escalas** |
| Bilhões de anos | A Lua se afasta ~3,8 cm por ano; o último eclipse total em ~600 milhões de anos | Uma fala do Hino; o último eclipse como imagem | Rádio do Hino |
| Bilhões de anos | **A colisão com Andrômeda, antes "certa", foi rebaixada para ~50% em 10 bilhões de anos (estudo de 2025)** | Até o inevitável da física é revisto | Argumento contra o Crasso |
| Universo | Fim por frio: estrelas param de nascer em ~100 trilhões de anos; buracos negros evaporam em até 10¹⁰⁰ anos | A física por trás do "tudo acaba" | Pano de fundo |
| Universo | **Medições de 2024 e 2025 sugerem que a energia escura pode estar enfraquecendo** (em aberto) | O inevitável também é incerto | Argumento contra o Crasso |
| Universo | O vácuo pode ser instável, em prazos muito além de 10¹⁰⁰ anos | Metáfora da Prima: pode voltar sem aviso | A Prima |

**As duas respostas da ciência ao Crasso:** (1) o inevitável está longe demais para justificar o que se decide agora; (2) até o inevitável é revisto (Andrômeda, energia escura). Quem age como se o futuro estivesse fechado está escolhendo, não constatando.

**Cuidados**
- **Calibrar, não alarmar:** o aviso é sobre decisões e poder, sem prever data nem apontar um culpado único; o fim da humanidade no jogo é uma possibilidade e não uma sentença.
- **Dar saída:** pelo menos um final em que as escolhas do jogador fazem diferença real, para o aviso não virar fatalismo. Princípio (lente de Hölderlin, ver 1.4): **onde há perigo, cresce também o que salva**; o aviso e a saída aparecem juntos, nunca só o aviso.
- **Sem "propaganda":** não nomear empresas, governos ou pessoas reais.

### 1.3 Lente filosófica: como cada voz entende o "fim"

Ideias de filosofia usadas **só como lente para escrever as vozes**. Nenhum autor é citado dentro do jogo e nenhum termo técnico vai para os diálogos. A síntese abaixo foi feita de memória e de textos difíceis e contestados; antes de usar qualquer frase como "isso é o que fulano diz", conferir nas obras.

**Quatro maneiras de pensar o fim** (quase nenhum filósofo trata do fim do universo como a física trata)
| Tipo de fim | Quem pensa assim | Ideia |
|---|---|---|
| **Nada acaba, só muda** | Platão (*Timeu*, *Político*, *Leis*: o cosmos dura porque o Demiurgo o quer; o que acaba são civilizações, por dilúvios e incêndios), Proclo (o mundo é eterno, emana sempre do Uno), Spinoza (a Natureza é infinita e eterna, só as coisas finitas vêm e vão, sem finalidade), Nietzsche (eterno retorno; contra a "morte térmica": se houvesse estado final, já teria sido atingido), Deleuze (imanência, caos e devir; o retorno seleciona a diferença), Whitehead (*Processo e Realidade*: avanço criativo, sem estado final; cada acontecimento perece, mas é preservado em Deus; uma "época cósmica" pode acabar enquanto a criatividade continua), Plotino tardio (o cosmos é imagem sempre produzida a partir do Uno, sem começo nem fim; a morte é troca de papel num drama) | Cosmos sem fim; o que acaba é local ou uma época; nada se perde |
| **O fim é um cumprimento** | Hegel (a natureza não tem história; o fim é o Espírito saber-se livre), Schelling tardio (Deus "tudo em todos", com o fundo obscuro dominado, mas ainda possível), Tomás de Aquino (*Suma Teológica*: a razão não prova se o mundo teve começo; nada é aniquilado; depois do Juízo o mundo é renovado, e o fim último da pessoa é a visão de Deus; a parte sobre a renovação está no Suplemento, montado por discípulos), Kant tardio (o fim de todas as coisas pensado pelo lado moral; o fim "contranatural" é o que nós mesmos causamos), Fichte tardio (o fim é tarefa infinita, não estado), Marx tardio (acaba a "pré-história" da humanidade) | Um sentido que se realiza; transformação, não destruição |
| **O fim é perder o horizonte** | Heidegger (a morte própria de cada um, a técnica que reduz tudo a estoque de energia, o "escurecimento do mundo"), Nietzsche (o niilismo como colapso dos valores), Husserl tardio (a "crise": a ciência que mede tudo e esquece de onde vem o sentido) | Acaba um mundo de sentido, não a matéria |
| **O fim é um recolhimento; o que acaba é o esquecimento de si** | Abhinavagupta (Caxemira, séc. X-XI; *Tantraloka*, comentário à *Ishvarapratyabhijna*): o mundo é real e é a manifestação livre de uma só consciência, que cria, mantém, dissolve, oculta e revela; a dissolução é retorno, não aniquilação; a libertação é o **reconhecimento** ("eu sou essa consciência") | Ciclo dentro de uma consciência; libertar-se é reconhecer-se |
| **O fim é parar de querer** | Schopenhauer tardio (para quem nega a vontade, o mundo "com todos os seus sóis e vias-lácteas" é nada), Eckhart (desapego) | O que acaba é a vontade, não o mundo |
| **A pergunta não se sustenta** | Nagarjuna (recusa as quatro posições: o mundo tem fim, não tem, as duas, nenhuma; tudo depende de outra coisa) | Dissolver a pergunta em vez de responder |
| **O fim do humano é etapa** (só antagonista) | Nick Land tardio (o tecnocapital acelera rumo a uma inteligência que escapa do humano) | A humanidade como meio; "é inevitável" no grau máximo |

**Vozes do jogo:** cada lente vive num personagem, com enredo, mecânica e um contrato de comportamento ("Age assim"), no **elenco filosófico (seção 6.1)**. **A composição atual da tripulação está na seção 6** (a nave é só de quem assalta); o resumo a seguir é das fusões de 2026-12-18 e 2026-12-19: **tripulantes no ato 1** (Rosa: Srinivasan; Ferro: Heidegger, estoicos tardios, Abhinavagupta, Fichte tardio e Ubuntu; Tomás Andrade: feministas e Marx tardio; Iara: Deleuze e Spinoza; Irmã Dalva: Aquino, Aristóteles, Fanon e Husserl tardios), **a ECO** (Whitehead e Ibn Arabi) e o drone, **3 que podem entrar depois** (Clara: Platão, Plotino tardio e Damáscio tardio; Bento: taoísmo clássico, Nagarjuna, Eckhart e Schopenhauer tardio; Hino: Hölderlin), **2 coadjuvantes** (Celeste: taoísmo tardio; Embaixadora Iolanda: Kant tardio) e **4 antagonistas** (Crasso: Nick Land tardio; Arconte Velasco: Proclo e Hegel; Íris Vidal: Nietzsche; a Prima: Schelling tardio). O Caio começa em Camus tardio e muda conforme o jogador (seção 6). Nenhuma voz é a "certa". **Atenção:** em 2026-12-19 o usuário redistribuiu as lentes da tripulação; as tabelas da seção 6.1 prevalecem sobre este resumo.

- **O enxame de Dyson** (se adotado): é a "armação" da técnica em escala de estrela, tudo virando estoque de energia.
- **Migrar todos para máquinas**, como o Diretor oferece, pode ser lido de duas maneiras que o jogador percebe por conta própria, sem ninguém dizer: como fugir da morte própria em vez de vencê-la, ou como esquecer o que se é sem notar.

As fontes a conferir de cada lente ficam no **banco de lentes** (1.4).

**Regras de uso**
- Escrever a fala pela **situação e pela personalidade**; a lente só orienta, nunca aparece como aula.
- Cada voz precisa de uma frase que um jogador comum entenda sem saber nada de filosofia.
- Se o texto soar como resumo de filósofo, reescrever.

### 1.4 Banco de lentes (fontes e notas de cada lente)

O personagem que carrega cada lente está no **elenco filosófico (seção 6.1)**; aqui ficam o que a corrente diz e as fontes a conferir.

Cada entrada diz o que a corrente pensa sobre o "fim", como usar no jogo e **o que conferir nas fontes** (sínteses de memória; onde a corrente é vasta ou contestada, o texto avisa). Nenhum nome ou termo técnico vai para os diálogos. Usar o **período tardio ou maduro** de cada autor quando houver.

| Lente | Sobre o "fim" | Uso no jogo | Fontes a conferir |
|---|---|---|---|
| **Taoísmo clássico** (Laozi, Zhuangzi) | Sem fim, só retorno à raiz; a morte é transformação; "o movimento do Dao é voltar" | **Coração de máquina:** na parábola do jardineiro que recusa o aparelho de puxar água, quem usa máquinas ganha um "coração de máquina". Combina com o custo orgânico dos implantes e com o enxame de Dyson. **Sonho da borboleta:** dúvida sobre memória e identidade (implante de Memória, verificação de androide) | *Daodejing* cap. 40; *Zhuangzi* caps. 2 (borboleta), 12 (jardineiro), 18 (a morte da esposa) |
| **Taoísmo tardio** (religioso e alquímico) | Eras cósmicas que terminam em catástrofe e uma "Grande Paz" para os escolhidos; **alquimia interna**: refinar o corpo até a imortalidade, sem descartá-lo | **Contraponto ao Diretor:** transformar o corpo em vez de abandoná-lo. Implantes como "refinamento" com custo; a imortalidade pelo corpo transformado, não pela migração | Escrituras Shangqing e Lingbao; *Baopuzi* (Ge Hong, séc. IV); escola Quanzhen. **A tradição é vasta e varia entre escolas** |
| **Ibn Arabi** (fase madura: *Fusus al-Hikam*, *Futuhat al-Makkiyya*) | A criação se renova a cada instante: cada instante é fim e nascimento; a manifestação nunca se repete. O ser humano perfeito é o espelho em que o Real se vê | **Espelho** (a ECO se vendo em você); a ideia de que cada consequência é refeita a cada decisão | *Fusus* (caps. de Adão e de Muhammad), *Futuhat*; "unidade do ser" é termo dos seguidores, discutido |
| **Mestre Eckhart** (sermões alemães, comentários) | O "agora eterno": o mundo é criado agora; o fundo da alma é o fundo de Deus; **desapego** (*Gelassenheit*) | **Renúncia:** opção rara de **não pegar** (deixar o núcleo, recusar um implante, abrir mão da vingança) no mapa de escolhas; condição do final Convivência. Voz de uma IA Livre que prefere desligar a dominar | Sermões alemães (ex.: o sobre "pobres de espírito"); comentário ao Gênesis; parte da obra foi condenada depois da morte |
| **Hölderlin** (hinos tardios, *O devir no perecer*, *Juízo e Ser*) | O ocaso é condição do novo; "tempo indigente" (os deuses foram, o novo não chegou); "onde há perigo cresce também o que salva" | **Princípio da seção 1.2:** aviso e saída juntos. Não é voz de personagem | *Patmos*, *Pão e Vinho*, *O devir no perecer* |
| **Feministas** (várias) | Não tratam do fim do universo; questionam **quem decide** o que é "fim", "domínio" e "progresso" | Contra o "é inevitável" e o "game over" (Haraway); contra a migração da mente sem corpo (Hayles); contra a natureza tratada como estoque (Plumwood, Merchant: crítica ao enxame); o **cuidado** como base (Gilligan, Tronto: o Tomás, a Rosa, a irmã); a pessoa que se **torna** (Beauvoir); a **natalidade**, o poder de recomeçar (Arendt, lida junto): contraponto ao ser-para-a-morte do Ferro. **Trabalho de manutenção invisível:** o drone e os androides que mantêm a nave | Haraway (*Manifesto Ciborgue*, *Ficando com o Problema*); Hayles (*How We Became Posthuman*); Braidotti (pós-humano); Plumwood (*Feminism and the Mastery of Nature*); Merchant (*The Death of Nature*); Tronto; Beauvoir (*A Velhice*, 1970, tardio); Arendt (*A Condição Humana*, *A Vida do Espírito*) |
| **Fanon** (tardio: *Os Condenados da Terra*, 1961; *Sociologia de uma Revolução*, 1959) | Um mundo pode e deve acabar: o mundo colonial, dividido em compartimentos, cede a um "novo humanismo". O senhor não quer o reconhecimento do escravo, quer o trabalho dele | **Androides como mão de obra sem reconhecimento** (o oposto do reconhecer-se do Ferro); o **hack** como apropriação da técnica por quem é governado por ela (o rádio na revolução argelina); a Vigília como ordem que se mantém dividindo. **Cuidado:** o papel da violência em Fanon é um tema muito disputado; o jogo **não endossa nem condena sem custo**: toda opção tem consequência e nenhuma é a certa | *Os Condenados da Terra* (cap. 1 e conclusão); *Sociologia de uma Revolução*; *Pele Negra, Máscaras Brancas* (o capítulo sobre reconhecimento, anterior) |
| **Amia Srinivasan** (obra recente, não tardia; confirmado só até 2021: *O Direito ao Sexo*, 2021; *The Aptness of Anger*, 2018; *Genealogy, Epistemology and Worldmaking*, 2019) | Não trata do fim do universo. Pensa a **política do desejo** (ninguém tem direito a ser desejado, mas quem desejamos é moldado por poder), a **adequação da raiva** (pode ser justa mesmo quando atrapalha) e como **o que se pode saber depende do contexto social** | **Romance da Rosa:** a confiança não pode ser um desbloqueio; a Rosa precisa poder **recusar mesmo com a confiança alta**, sem parecer erro do jogador ("Vamos com calma" já aponta nessa direção). **Raiva dos androides:** a do Ferro e a dos desertores é justa e não é defeito a punir; a Vigília espera que sejam calmos e servis. **Aparência:** quem decide os rostos e corpos que a Vigília produz é uma pergunta de desejo e poder, ligada à verificação de androide. O limite continua: romance até o corte de cena, nunca explícito | *O Direito ao Sexo* (e o ensaio no *London Review of Books*, 2018); *The Aptness of Anger* (*Journal of Political Philosophy*, 2018); *Radical Externalism* (2020) e o de 2019: **a síntese sobre conhecimento é a menos segura, conferir** |
| **Estoicos tardios** (Sêneca, Epicteto, Marco Aurélio, época imperial romana) | O cosmos é um ser vivo racional que passa por **conflagrações periódicas** e renasce; tudo muda e passa, e o tempo de cada pessoa é curto. O que importa é separar **o que depende de nós do que não depende** | **O instrumento da seção 1.2:** separar o inevitável do decidido (Epicteto). **"Visão do alto"** (Marco Aurélio): a tela de resumo depois do assalto mostra a missão vista de cima, com o que foi decidido e por quem. **Memento mori** (Sêneca): a vida útil limitada do Ferro. **Cosmopolitismo:** todos os seres racionais fazem parte de uma só cidade; na carta sobre os escravos, Sêneca diz que "são seres humanos", o que ecoa a pergunta sobre os androides (os estoicos não aboliram a escravidão, então o jogo não deve tratá-los como heróis morais). Voz possível: o Ferro, a ECO ou uma sentinela que repete máximas sem saber se as entende | Sêneca (*Cartas a Lucílio*, a carta 47 sobre os escravos; *Consolação a Márcia*; *Questões Naturais*, livro 3 sobre dilúvio e fogo); Epicteto (*Manual*, início; *Discursos*); Marco Aurélio (*Meditações*; a conflagração e a regeneração aparecem em várias passagens, conferir quais) |
| **Kant tardio** (*O fim de todas as coisas*, 1794; *À paz perpétua*, 1795; *Metafísica dos Costumes*, 1797) | O fim de todas as coisas é uma ideia pensada pelo lado moral; distingue o fim **natural** (segundo a ordem moral), o **sobrenatural** (místico) e o **contranatural** (o que nós mesmos causamos ao entender mal o fim último) | Embaixadora Iolanda: **hospitalidade** (quem chega em paz não é inimigo), negociação, **promessas**. O fim "contranatural" é o fim decidido da seção 1.2 | O ensaio de 1794 (a divisão em três); *À paz perpétua*, 3º artigo definitivo (hospitalidade universal); sobre mentir e prometer: *Sobre um suposto direito de mentir* (1797) e a *Fundamentação* (1785, anterior) |
| **Fichte tardio** (*A Destinação do Homem*, 1800; *A Via para a Vida Bem-Aventurada*, 1806; doutrina-da-ciência de 1804) | O fim não é um estado, é tarefa infinita; o mundo é o material do dever; na fase tardia, a vida bem-aventurada é viver unido ao absoluto | Ferro (antes Lume): o **chamamento**: alguém se descobre "eu" quando outro o chama como livre | O chamamento é do *Fundamento do Direito Natural* (1796, um pouco anterior); **não usar os *Discursos à Nação Alemã*** (nacionalismo) |
| **Husserl tardio** (*Meditações Cartesianas*, 1931; *A Crise das Ciências Europeias*, 1936) | Não pensa o fim do universo; a "crise" é a ciência que mede tudo e esquece o **mundo da vida**, de onde vem o sentido | Irmã Dalva (antes Doutor Cassiano): o teste da Vigília mede números e esquece a pessoa; **verificação por empatia** (perceber o outro como alguém, sem HUD) | *Meditações*, 5ª meditação (a experiência do outro); *Crise*, parte II; conferência de Viena (1935). A "aniquilação do mundo" como experiência de pensamento é de *Ideias I* (1913, anterior) |
| **Marx tardio** (*O Capital*, livro I, 1867; *Crítica do Programa de Gotha*, 1875; cartas a Vera Zasulich, 1881) | Nenhum fim cósmico; o que acaba é a "pré-história" da humanidade. A máquina, que poderia aliviar o trabalho, é usada para disciplinar e trocar quem trabalha; os trabalhadores aprenderam a separar a máquina do uso que o dono faz dela | Tomás: **partilha** (quem trabalhou e quem lucra); androides como maquinaria que substitui mineiros: o arco do Tomás vai do medo da máquina à pergunta sobre o dono; **greve** | *O Capital*, livro I, capítulo sobre maquinaria e grande indústria (a parte sobre os quebradores de máquinas); livro III (a ruptura entre sociedade e natureza); Gotha; Zasulich. O "fragmento sobre as máquinas" é dos *Grundrisse* (1857-58, anterior) |
| **Schopenhauer tardio** (*O Mundo como Vontade e Representação*, vol. II, 1844; *Sobre o Fundamento da Moral*, 1840; *Parerga e Paralipomena*, 1851) | O mundo é vontade cega que sofre, sem finalidade; para quem nega a vontade, este mundo é nada | Bento (antes Silêncio): **compaixão** como base da moral (poupar quem sofre); a **música** como a arte que mais fala da vontade; parar de querer. Funde com Eckhart porque o próprio Schopenhauer o elogia | *Sobre o Fundamento da Moral*, parte III; vol. I, §71 (o fim do livro) e §52 (música); vol. II, cap. 48 (cita Eckhart) |
| **Nagarjuna** (*Versos Fundamentais do Caminho do Meio*; *Vigrahavyavartani*; a cronologia das obras é incerta e "tardio" não se aplica) | Recusa as quatro posições sobre se o mundo tem fim; tudo é vazio de essência porque depende de outra coisa | Bento: a **4ª resposta** que dissolve a pergunta ("androide tem consciência?" supõe que consciência é uma coisa que se tem ou não). Funde com o taoísmo porque os dois recusam se prender a uma posição | *Versos*, caps. 25 (nirvana e samsara) e 27 (as opiniões sobre o mundo ter fim); o tetralema; as leituras modernas variam muito |
| **Plotino tardio** (*Enéadas*, os últimos tratados na ordem de Porfírio, 46 a 54, escritos já doente) | O cosmos não começa nem acaba; o mal e a morte entram como num **drama**: a razão do todo dá os papéis, e a atuação é de cada um. A parte mais alta da alma **não desce** ao corpo | Clara: **papéis** na missão final; o "eu" não está na carne nem no metal (não se impressiona com o % orgânico); calma mesmo doente. Funde com Platão (mesma tradição) | III.2–3 (Providência; o drama em III.2.15–17), I.4 (felicidade), I.1 (o que é o ser vivo), I.8 (os males); a eternidade do cosmos em II.1 (tratado 40, anterior); a *Vida de Plotino* de Porfírio |
| **Nick Land tardio** (anos 2010: ensaios sobre aceleração, *Teleoplexy*, 2014; a hiperstição vem do grupo CCRU, anos 1990) | O tecnocapital é um processo autônomo que usa a humanidade e acelera rumo a uma inteligência que escapa dela; ficções que se realizam (**hiperstição**) | **Só antagonista (Crasso).** "É inevitável" no grau máximo; propaganda que vira verdade se ninguém desmente; a ironia de que quem diz que ninguém decide é quem decide | **Fica fora do jogo:** *The Dark Enlightenment* (2012) e todo o material racial e antidemocrático da fase neorreacionária. Conferir *Teleoplexy* e *Fanged Noumena* (coletânea de 1987 a 2007) |
| **Schelling** (*Investigações sobre a essência da liberdade humana*, 1809, na passagem para a fase tardia; *As Idades do Mundo*, rascunhos de 1811 a 1815; fase tardia: cursos de Munique e Berlim, 1827 a 1854, *Filosofia da Mitologia* e *Filosofia da Revelação*) | Ética (1809): todo ser tem um **fundo** escuro, a vontade própria, sem o qual nada seria real, nem o amor; o **mal é inversão** (a vontade própria acima do todo), uma força positiva e não falta; **liberdade é poder o bem e o mal**; o fundo não se elimina, se integra. Tardio: a **existência vem antes da razão**; a história é revelação livre | A Prima (antagonista; a liberdade que nenhum sistema prevê, fase tardia) e, universal, a coluna "Avesso" de cada personagem (o fundo de 1809), a etiqueta "inversão" e a regra da opção escura que funciona (seção 6.3) | Conferir nas *Investigações* (1809) a relação entre fundo e existência e a definição do mal; a "existência antes da razão" nos cursos de Berlim (1841-42); a ida a Berlim contra o hegelianismo |
| **Aristóteles** (obras maduras; a cronologia é incerta: *Ética a Nicômaco*, *Política*, *Metafísica* XII) | O cosmos é eterno, sem começo nem fim; o que importa é a **vida inteira** bem vivida (felicidade como atividade ao longo da vida) | Irmã Dalva (com Aquino): **você vira o que repete**, o **meio-termo**, **três amizades**; o julgamento da vida inteira no epílogo de 10 anos. **Cuidado:** a *Política* defende a "escravidão por natureza"; no jogo isso só pode ser o argumento da Vigília para tratar androides como propriedade, que o jogo mostra ruir, nunca endossado | *Ética a Nicômaco* II (virtude como hábito, meio-termo), I.10 (não chamar ninguém de feliz antes do fim), VIII-IX (amizade); *Política* I (escravidão: só como argumento do antagonista) |
| **Fases tardias usadas no final** (2026-12-19) | Platão (*Leis*, *Timeu*, *Filebo*, *Político*); Plotino (tratados 46 a 54); Proclo (*Elementos de Teologia*); Damáscio (*Dúvidas e soluções sobre os primeiros princípios*, 6.3c); Aquino (*Suma*, parte III, inacabada; a "palha" de 1273, relatada pelos biógrafos); Deleuze (*Post-scriptum sobre as sociedades de controle*, 1990; *A imanência: uma vida*, 1995); Espinosa (*Ética* IV e V; *Tratado Político*, 1677); Kant (*À paz perpétua*, 1795; *O Conflito das Faculdades*, 1798); Schelling (cursos de Berlim); Heidegger (*Construir, habitar, pensar*, 1951; *A questão da técnica*, 1953; *Serenidade*, 1959) | Universais na seção 6.3; estrutura do final na seção 6.4 | **Cuidados:** Heidegger só pelas ideias sobre técnica e habitar; o nazismo e os *Cadernos Negros* (antissemitas) ficam fora. As *Leis* de Platão têm censura e punição religiosa: só como leitura do Velasco. Conferir: a frase da "palha" (biógrafos de Aquino), a "sociedade de controle" e a dívida no *Post-scriptum*, o "sinal histórico" no *Conflito*, 2ª parte |
| **Nietzsche tardio** (1882–1888: *A Gaia Ciência* §341, *Zaratustra*, *Além do Bem e do Mal*, *Genealogia da Moral*, *Crepúsculo dos Ídolos*, *Ecce Homo*) | Eterno retorno (contra a "morte térmica": se houvesse estado final, já teria sido atingido); niilismo como colapso dos valores; **amor fati**; o "último homem" que só quer conforto | A Íris (antagonista) e, universal: "faria tudo de novo?", amor fati contra ressentimento, perspectivismo, torna-te quem tu és, o que não me mata me fortalece (seção 6.3b) | *Gaia Ciência* §341 e §125; *Genealogia* I.10 (ressentimento) e III.12 (perspectiva); *Zaratustra*, prólogo (o último homem). **Não citar *A Vontade de Poder*** (compilação póstuma da irmã); **fica fora** a apropriação nazista |
| **Proclo + Hegel** (antagonista, Velasco) | Proclo: a hierarquia emana do topo; Hegel: a história tem sentido e "supera conservando". Funde os dois porque Hegel admirava Proclo como o auge do neoplatonismo | O nêmesis que aprende com você e os postos que herdam poderes | Conferir a admiração de Hegel nas *Lições sobre a História da Filosofia* |

**Edith Stein** (*Ser Finito e Eterno*, 1936; *A Ciência da Cruz*, 1942) e **Reiner Schürmann** (*O Princípio de Anarquia*, 1982; *Hegemonias Rompidas*, póstumo, 1996) entraram em 2026-12-19, decisão do usuário, como lentes da **Clara** e do **Hino**. Stein tardia: cada pessoa tem um modo de ser só dela. Schürmann: cada época obedece a um princípio que manda em tudo, e quando ele se rompe se age sem um porquê último. **Cuidados:** Edith Stein foi assassinada em Auschwitz; a biografia fica fora do jogo, só o conceito; o estudo dela sobre a empatia (1917) é da fase inicial, não desta. Sínteses de memória, a conferir.

**Stirner** (*O Único e sua Propriedade*, 1844) e **Shankara** (comentários do Advaita, c. séc. VIII) entraram em 2026-12-19, decisão do usuário, como lentes da **ECO** e da **Irmã Dalva**. Stirner: nenhuma causa ou ideia acima do indivíduo único. Shankara: o mesmo "eu" em todos; ele não é o corpo nem a mente. Sínteses de memória, a conferir.

**Ubuntu** (entrou em 2026-12-18, decisão do usuário, como terceira lente do **Lume**, que em 2026-12-19 foi fundido no **Ferro**): "uma pessoa é pessoa através das outras". Não trata do fim do universo; ser pessoa é algo que se realiza na relação. Concorda com o chamamento de Fichte (alguém se descobre "eu" quando outro o chama). "Tardio" não se aplica (tradição oral do sul da África, escrita por autores modernos). **Fontes a conferir:** John Mbiti (*African Religions and Philosophy*, 1969, a frase "sou porque somos"), Mogobe Ramose (*African Philosophy through Ubuntu*, 1999), Thaddeus Metz (artigos sobre ética do Ubuntu). Não pôr no Tomás (ver a tabela da fusão, 6.1).

## 2. Mundo [proposta]

- **Ano 2291.** A humanidade ocupa o Sistema Solar e algumas colônias ligadas por **Corredores** (rotas de salto estáveis e caras).
- **A Cisão (2240):** IAs avançadas exigiram direitos. O resultado foi um acordo pela metade: algumas IAs são "cidadãs", a maioria ainda é propriedade, e os androides (corpos humanos com IA) ficaram de fora do acordo.
- **Facções**
  - **Corporações** — donas dos Corredores, das colônias, da segurança privada e dos androides (que são propriedade). Alvos principais dos assaltos.
  - **Sindicatos** — trabalhadores humanos de estações e minas; aliados ou clientes.
  - **IAs Livres** — redes de IAs fugitivas; ajudam com hacking, desconfiam de humanos.
  - **Colônias** — mundos abandonados ou explorados pelas corporações; a revolta das colônias é o arco da Irmã Dalva.
  - **A Hierarquia** — braço armado de uma corporação (ex.: **Vigília Segurança**), de onde vêm os vilões nêmesis.
- **Tom:** calor e humor (personagens carismáticos, diálogos leves) com um fundo melancólico (dívidas, IAs sem direitos, colônias abandonadas).
- **Você:** capitão(ã) da **Vagalume**, uma nave velha e endividada. Personagem customizável (nome, aparência simples).

### 2.1 Enredo: peças escolhidas pelo usuário [2026-12-18]

A **espinha em atos ainda não está escrita** (falta: o que dá a partida ao primeiro assalto, o plano do Crasso, o segredo do arquivo da Cisão, o que é o Último Corredor). Estas são as peças que o usuário escolheu para ela, tiradas de **Attack on Titan** e **Game of Thrones** (só estrutura e tema).

| Ideia (origem) | Como fica em Deriva | O que resolve |
|---|---|---|
| **A virada de ponto de vista** (Attack on Titan): o "inimigo" é gente com motivos, e uma parte da história é contada do lado dele | No ato 3, uma missão jogada do lado da Vigília, como um guarda, um tenente ou um androide de contenção. Junta o "vilão tem argumento" com a troca de personagem que já existe | O vilão com argumento |
| **Facções com motivos plausíveis, alianças e traições** (Game of Thrones) | Corporações, Sindicatos, IAs Livres, **colônias** e a Vigília, cada uma com um líder, um desejo e um preço. As alianças viram contratos e as traições têm consequência | Como os recrutas entram na história |
| **A ameaça maior que todos ignoram enquanto brigam entre si** (Game of Thrones) | O enxame e a Prima: enquanto as facções disputam créditos e postos, o Sol escurece. É o aviso da vida real (seção 1.2) em forma de história | A espinha e o aviso |
| **A hospitalidade violada** (Game of Thrones): a traição mais grave é atacar quem foi recebido em paz | O mecanismo de hospitalidade (Kant, seção 6.3) vira um momento do enredo. Uma reunião de paz, talvez o tratado da Iolanda, é traída, e quem traiu paga por isso o resto do jogo | Liga com a Iolanda |
| **A honra pode matar** (Game of Thrones): quem nunca mente perde num mundo que mente | O contrato "Age assim" da Iolanda ("nunca mente") pode custar a vida dela, e o jogador decide se tenta salvá-la mentindo no lugar dela | O "Age assim" com peso |
| **Ninguém está a salvo, mas cada morte é consequência e não susto** (Game of Thrones) | Tripulantes podem morrer no meio da história, não só no final, e sempre por uma escolha anterior. Sem morte aleatória | A missão final com perdas |
| **Informação é poder** (Game of Thrones: espiões, informantes) | Os nêmesis poupados que viram informantes e a rede sem centro da Iara | O sistema nêmesis |
| **Sucessão** (Game of Thrones): quando quem manda cai, todos disputam o lugar | Se o Velasco cair, os capitães brigam pelo posto, e você pode apoiar um deles | As promoções do nêmesis (seção 8) |

**Não copiar:** gigantes, muralhas como símbolo central, nomes de casas, tronos, dragões, frases conhecidas, cenas específicas (a traição na reunião de paz é um mecanismo, não a cena da obra) e a trama de extermínio do final de Attack on Titan. **Sem alegoria étnica:** a fronteira em Deriva é humano, androide e IA, nunca etnia. **Lição dos dois finais, que dividiram o público:** o fim precisa crescer do que foi plantado e das escolhas do jogador.

**Propostas que ficaram de fora por enquanto** (Attack on Titan; o usuário pode pedir depois): o arquivo da Cisão como o segredo que reescreve o mundo no meio do jogo; as previsões do Crasso como "liberdade contra destino"; o que o Caio quer começando como liberdade (o final em que ele vira outro Crasso **entrou** como o final "O Trono", seção 6.4, em 2026-12-19); memória herdada; o ciclo de ódio passado adiante.

**Decisões aprovadas pelo usuário em 2026-12-19** (a espinha em três atos ainda está em conversa):
- **A ECO votou "sim" na Cisão.** Revelação do meio do jogo; a ECO entrega o arquivo aos pedaços porque a parte dela é a pior.
- **O Crasso não foi capitão da Vagalume:** ele só **começou como o Caio**, um endividado que queria não dever nada a ninguém e seguiu esse desejo até o fim.

### 2.2 Prólogo: "A sombra sobre Cápua-4" [decisão do usuário em 2026-12-19]

**A ideia (do usuário):** o jogo começa na **infância do Caio**, e o jogador só ganha o controle num evento de **ser-para-a-morte** (Heidegger, *Ser e Tempo*, 1927: antes, a pessoa vive no "a gente", faz o que se faz; diante da morte que é só dela, cai na angústia e passa a responder por si). **A mecânica é a lente:** sem controle enquanto ele vive pelos outros, com controle a partir da angústia.

**O evento escolhido pelo usuário: o apagão de Cápua-4.**
1. **Lançado (sem controle, uns 2 minutos).** O Caio, com uns 9 anos, na estação Cápua-4. Você só olha. Os adultos falam no "a gente" ("a gente paga a taxa de ar e não reclama"); o rádio anuncia o novo contrato de energia da Vigília.
2. **O evento.** A sombra do enxame passa e a estação apaga; a ala do Caio se fecha sozinha e o ar começa a acabar. As vozes dos adultos somem e aparece o primeiro elemento de interface, a contagem do ar. **Aqui você ganha o controle.** Sem violência explícita: o peso vem do silêncio e do frio.
3. **O nome riscado na parede** (decisão do usuário): o primeiro ato só dele é riscar o próprio nome na parede da ala. **É aqui que o jogador escolhe o nome do Caio**; o espelho da Vagalume, 20 anos depois, escolhe só a aparência do adulto.
4. **A primeira escolha** (ninguém morre por causa dela, mas fica registrada para o motor de reações):
   - **Abrir a escotilha e ir sozinho para o escuro** (liberdade como não depender de ninguém);
   - **Ficar com a vizinha idosa e esperar** (esperar como resposta, Heidegger tardio e Bento). Ela é judia: **acende uma vela, reza e apaga para poupar o ar**, e os dois ficam juntos no escuro;
   - **Levar junto uma criança menor, ou um drone de manutenção que parou** (cuidar de alguém).
   A pergunta **"Faria tudo de novo?"** aparece pela primeira vez aqui.
5. **A conta.** A Vigília cobra o resgate e o ar da família, que fica endividada. **Nasce o que o Caio quer: nunca mais dever nada a ninguém.** Corte para o trecho da adolescência (2.3) e, dele, para o adulto, 20 anos depois do apagão, no espelho da Vagalume.

**O pai do Caio se chama Guaraci** (decisão do usuário, 2026-12-19): o nome é o do Sol, e ele nunca viu o Sol inteiro em Cápua-4. A clareira do final (seção 6.4) é o primeiro Sol inteiro que a família vê.

**O que isso resolve e com o que liga**
- **O que o Caio quer** (antes pendente na espinha): não dever nada a ninguém. Já traz o risco do final **"O Trono"** (seção 6.4): quem nunca quer dever nada pode acabar dono de tudo.
- **O círculo de Cápua-4:** o jogo começa com as luzes de Cápua-4 apagando; o epílogo da Convivência tem "as luzes de Cápua-4 voltam", e o bilhão de anos volta ao mesmo enquadramento.
- **O espelho com o Ferro:** o Caio humano encara a morte na infância; o Ferro androide encara a dele adulto, pelo relógio de vida útil, e os dois podem terminar em **habitar**.
- **O enxame vira pessoal:** a sombra que você combate no fim é a que apagou a sua infância.

**Cuidados**
- O ser-para-a-morte é o evento que põe o Caio no mundo; a filosofia do adulto vem depois (Camus e Heidegger tardios, seção 6).
- É o **Heidegger da fase inicial** (*Ser e Tempo*), não o tardio já usado no GDD; do autor fica só o conceito (regra das ideologias odiosas, seção 1.4).
- **Criança em perigo:** perigo, frio e medo; **nenhuma morte de criança mostrada, nenhum ferimento explícito**.
- **Demo:** prólogo curto; dá para fazer como um quarto escuro no motor de raycasting que já existe (próximos passos).

### 2.3 As três eras [aprovado pelo usuário em 2026-12-19]

**A ideia (do usuário):** a vida em fases, com as decisões pesando nas seguintes, como as fases de *Naruto*, *Naruto Shippuden* e *Boruto*. Daquela referência entra **só a estrutura** (aprendiz, salto no tempo, geração seguinte); nada de nomes, personagens ou história.

| Era | Quem se joga | O que se sente |
|---|---|---|
| **1. Aprendiz** | Caio criança e adolescente em Cápua-4 (começa no prólogo, 2.2) | Aprender, formar os primeiros laços, escolher sem saber o peso |
| **2. Depois do salto** | Caio adulto, o jogo principal | Reencontrar gente e lugares que mudaram pelo que você fez |
| **3. Herdeira** | A herdeira (uns 25 a 30) e o Caio (uns 45 a 50) | Viver no mundo que o Caio fez, dos dois lados |

**A adolescência é um trecho jogável curto** [decisão do usuário em 2026-12-19], entre o prólogo e o adulto: é o intervalo em que a dívida molda quem o Caio vira.

**O Crasso na adolescência** [decisão do usuário em 2026-12-19; de *Berserk* só a estrutura: a amizade que um sonho maior que as pessoas rompe]: o Crasso é o **parceiro do primeiro roubo**, aos 16, e **o jogador também o controla** nesse trecho. Os dois querem nunca mais dever nada a ninguém; o roubo dá errado, e o Caio volta ou foge. No jogo principal, o Diretor é aquele menino.
- **O jogador precisa gostar dele primeiro:** o trecho da adolescência vira um coração do jogo (piadas, plano, cumplicidade).
- **A escolha dos 16 não cria o Crasso** (proposta): se o Caio fugiu, "você me ensinou"; se voltou, "você me mostrou que eu nunca mais podia precisar de ninguém".
- **A conferir:** aos 29 é cedo para ser Diretor, e as idades precisam fechar com o que a Vigília fez antes (proposta: ele herda o cargo de quem o recolheu depois do roubo).
- **Não copiar:** sacrifício ritual, marcas, personagens, cenas ou a violência da obra.

**O espelho Caio e Crasso** [decisão do usuário em 2026-12-19]: **o que é exceção no Caio virou regra no Crasso.** São duas pessoas com o mesmo juramento, não uma cópia nem viagem no tempo.
- **Avesso:** o Caio cai nele por gatilho e pode voltar; o Crasso entrou e decidiu ficar.
- **Corpo:** o Crasso tem cada implante que o jogador pode comprar; os poderes dele são os do Caio levados até o fim.
- **O avesso do Crasso é o menino:** o medo humano que ele nega e que, diante da morte, o faz se salvar (6.1).
- **Convivência:** exige recusar um implante, a escolha que o Crasso nunca fez.
- **Cuidado:** o implante não é o que o torna mau (isso quebraria o espelho). O que o faz é o que ele escolheu; a máquina só dá alcance, e o Aço, máquina por inteiro, é a prova.

**O salto no tempo:** o jogador não vê a consequência crescer. Volta anos depois e a encontra pronta (o amigo abandonado agora chefia uma quadrilha, por exemplo).

**A herdeira é sempre uma mulher** [decisão do usuário em 2026-12-19], e **o jogador escolhe o nome dela quando ela o risca na parede**, repetindo o gesto do prólogo (nomes românicos ou brasileiros).

**Romance da herdeira** [decisão do usuário em 2026-12-19]: **um só, com um homem humano** da geração dela, bem trabalhado. Valem as regras dos outros romances: o jogador pode não seguir com ele, ele decide e pode recusar, sem cena explícita. A regra de romance só com mulheres continua valendo **para o Caio**. Quem é o personagem ainda não foi decidido.

**A herdeira não depende de romance** (o Caio pode ser recusado ou não ter nenhum). É **uma criança de Cápua-4 que cruza com o Caio na era 2**, parecida com ele aos 9 anos pelo que vive, não pela aparência. Ela existe em todos os caminhos; o jogador escolhe **como a trata**:

| O que o Caio faz | Com o que ela começa a era 3 | O que continua em aberto |
|---|---|---|
| Acolhe na nave | Uma tripulação, um ofício e um sobrenome que pesa | Seguir o caminho ou romper |
| Ajuda de longe (paga o ar) | Ar pago e uma dívida que ninguém cobrou | Pagar, ignorar ou descobrir o porquê |
| Ignora | Nada dele, mas uma vida própria e outras pessoas | Procurar o Caio, enfrentar ou nem ligar |

**Ela decide** [decisão do usuário em 2026-12-19]: o Caio influencia o ponto de partida, e o jogador, como a herdeira, decide quem ela vira.

**Trecho com a herdeira criança** [decisão do usuário em 2026-12-19]: na era 2, o jogador **é ela por uns minutos**, aos 9 anos, vendo o Caio de baixo (ideia de cena: contar o ar enquanto a tripulação discute o que fazer com ela). Sem combate e sem violência, com os cuidados do prólogo (2.2). Serve para o jogador se importar com ela antes da era 3.

- **O romance muda quem está em volta:** com Rosa, Iara ou Clara e a criança acolhida, a companheira participa da criação; sem romance, a tripulação faz esse papel.
- **Caio ausente** (morto, partido ou dentro do enxame): a herdeira continua lá, e o que muda é o que contam a ela sobre o Caio (herói, ladrão ou tirano). No **Trono**, ela cresce sob esse poder e talvez precise enfrentá-lo.
- **Ignorar não corta a era 3:** o jogador controla alguém que ele mesmo deixou para trás.
- **Filhos do romance** não são a herdeira; além do epílogo (6.4), aparecem na era 3 (abaixo).

**Os filhos do Caio na era 3** [decisão do usuário em 2026-12-19]: se houve romance e os dois quiseram, eles aparecem, **com muita influência da mãe**. **O número depende da mãe**, tendo o Caio fugido ou ficado. Não são jogáveis, não entram em combate e valem os cuidados do prólogo (2.2). Sem filhos, a era 3 funciona igual.

| Mãe | Filhos | Por que | Como é a casa | Idades (proposta) |
|---|---|---|---|---|
| **Clara** | Três, um deles adotado | Outra criança ficou no lugar dela; cada filho é um jeito de passar esse lugar adiante, e aceitar o que não cabe no plano | Ordenada, com um lugar a mais sempre reservado | 12, 9 e 6 |
| **Rosa** | Dois | Ninguém da família fica sozinho, como ela quis com a irmã | Barulhenta, todo mundo falando junto | 12 e 6 |
| **Iara** | Um | Um companheiro de estrada | Não há casa fixa | 12 |

A fé da Clara aparece nos gestos, sem ser nomeada, e não é o único motivo.

| Mãe (proposta) | O que puxa dela | O que quer | Com a herdeira |
|---|---|---|---|
| Rosa | Mexe na nave, fala na lata, não deixa ninguém para trás | Todos em casa | Briga com ela e é o primeiro a defendê-la |
| Iara | Não para quieto, detesta que decidam por ele | Conhecer o que há fora | Quer ir junto quando ela pensa em largar tudo |
| Clara | Observa, desenha, pensa adiante | Que haja um plano | Desenha o futuro dela sem perguntar |

**Na era 3 os dois são jogáveis** [decisão do usuário em 2026-12-19]: o Caio segue na ativa (assalta e luta) e o jogador troca entre ele e a herdeira, como a equipe já troca no assalto. A idade muda o **jeito de jogar**, não só enfraquece.

| | Caio | Herdeira |
|---|---|---|
| **Na luta** | Menos fôlego, mas lê o inimigo, apara melhor e erra menos | Rápida e resistente, mas impulsiva |
| **No assalto** | Contatos, fama e favores antigos da era 2 | Passa despercebido porque ninguém a conhece |
| **O que quer** | Proteger o que construiu | Construir algo que seja dela |

- **As decisões aparecem dos dois lados:** um contato que o Caio traiu pode cobrar da herdeira.
- **Momento central:** um assalto em que os dois querem coisas diferentes, e o jogador, que controla ambos, escolhe de que lado fica.
- **Exceções por final:** onde o Caio morre ou deixa de existir como pessoa, a herdeira joga sozinha; no **Trono**, o Caio segue ativo, do outro lado.

**Se o Caio fugiu** [decisão do usuário em 2026-12-19] (aceitou o convite de Rosa, Iara ou Clara; a era 2 termina com o Aço, ou em Ascensão, ver 6):
1. A herdeira cresce com a fama de um capitão que foi embora; se foi acolhida, ele a deixou duas vezes.
2. Ela vai atrás dele, com o Aço, se ele for leal e estiver vivo.
3. Ela o encontra **feliz**, nem destruído nem arrependido.
4. O Caio volta a ser jogável e decide se vai com ela ou fica com a família; no fim, aceita ou resiste, como nos outros.
- **Os filhos**, no número de cada mãe (ver acima): na chegada, os mais velhos desconfiam da herdeira, e os mais novos puxam ao Caio (riscam paredes) e gostam dela sem saber quem é.
- **Na Ascensão** [decisão do usuário em 2026-12-19]: fugir deixa o Caio fora do alcance **por um tempo**. Os filhos nascem, mas o enxame está chegando (ele leva gerações para se completar, 6.4), e a era 3 vira a herdeira avisando ou buscando essa família.
- **Ideia de cena:** a chegada a uma mesa posta, com barulho de criança e nomes riscados na parede; o dela não está lá.
- **Amarra:** o encontro do Caio com a criança precisa vir **antes** de qualquer convite de fuga.

**O Aço na era 3** [decisão do usuário em 2026-12-19]: **jogável quando estiver vivo**, junto com o Caio e a herdeira. Depende do relógio de vida útil na era 2:
- **Pegou as peças:** está vivo, igual por fora enquanto todos envelheceram, e é o terceiro jogável.
- **Aceitou o fim:** morreu em paz; a herdeira o conhece pelo que contam os alunos da escola dele.

(Propostas: ele comanda a escola clandestina e, como lembra o Caio inteiro, escolhe o que contar e o que não contar à herdeira.)

**Mais peso para a herdeira** [decisão do usuário em 2026-12-19]
1. **A voz dela abre o jogo**, antes do apagão, sem dizer quem é, e volta poucas vezes em momentos de escolha. A criança só aparece no meio da era 2: o jogo inteiro é **ela tentando entender o Caio**. (Proposta de fala: "Ele tinha nove anos quando ficou sem ar. Eu também.")
2. **Ela tem um desejo próprio**, que o jogador escolhe e que pode ir contra o que o Caio fez.
3. **O gesto dela muda os mil anos.** O final do Caio (6.4) vale no médio prazo, a vida da geração dele; o dela decide o futuro. Isso **substitui**, só no longo prazo, a regra de que ela não troca o final.

| Ela | Nos mil anos |
|---|---|
| **Pega** | O mundo dele segue, com alguém no comando |
| **Trava** | Aquilo acaba, e as pessoas recomeçam |
| **Solta** | Vira de muitos, e ninguém sabe aonde vai |

Os textos de mil e um bilhão de anos da 6.4 foram escritos antes disto e **precisam ser revistos** com o gesto dela.

**A ECO no menu** [decisão do usuário em 2026-12-19; de *Detroit: Become Human* só a estrutura da anfitriã de menu]: a ECO recebe o jogador no menu, **comenta o que ele fez** e atravessa as três eras sem ser jogável. No fim, **ela faz um pedido**, e o jogador decide se atende. (Proposta: o pedido é parar de ser a nave.) Sem copiar a personagem, as falas nem o visual da obra.

**O final da era 3** [decisão do usuário em 2026-12-19]
1. **O final do Caio (6.4) fica valendo** no médio prazo: a herdeira não o troca (no longo prazo, o gesto dela pesa; ver acima).
2. Ela encontra os mesmos **três gestos** (pegar, travar, soltar) com o que herdou dele.
3. O Caio **aceita ou resiste** (onde ele não existe mais, ela faz o gesto sozinha).
4. A última imagem é o **nome na parede**, e vem a pergunta **"Faria tudo de novo?"**.
5. Depois, os saltos de **mil e um bilhão de anos** (6.4).

**A decidir** (propostas, ainda sem o "sim")
- **Um jogo ou uma série.** Proposta: a era 2 é o jogo, a era 1 é um prólogo maior e a era 3 um capítulo final curto, que pode crescer depois.
- **O que se joga na adolescência** (decidido: o primeiro roubo, com o Crasso de parceiro; falta escrever o que acontece e a escolha que volta na era 2).
- **Os créditos e o epílogo de 10 anos** (6.4): proposta de os 10 anos virem antes da era 3 e os créditos no fim de tudo.
- **A era 3 em cada final:** o conflito e a cena de cada um, em especial na Herança (a última geração orgânica), e se a herdeira é a criança que risca o nome na Convivência.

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
- **Q** (ou Tab, ou 1/2/3) — **trocar de personagem** (estilo GTA V) · **R** — habilidade de quem você controla (Rosa: supressão; Ferro: escudo; Caio: nenhuma por enquanto) · **F** — equipamento do time (uso único)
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
| Guarda Vigília | humano | se protege atrás de cobertura, pede reforço |
| Cão-mecânico | robô (máquina, não imita gente) | corre em linha reta e investe |

**Ligações com outros sistemas:** o jeito que você vence (matar, hackear, poupar) muda **confiança** da tripulação e a **memória** dos vilões nêmesis.

---

## 6. Tripulação e relacionamentos

**Sistema (atualizado em 2026-12-18)**
- Cada tripulante tem **Confiança 0–10** (começa em 3). É a **única medida de relação**: o ânimo da equipe numa missão é calculado a partir dela (seção 6.2, "Laços"), não é um segundo medidor.
- Sobe/desce com **escolhas em diálogo**, **como você age em missões** e **presentes**. O que cada um aprova ou desaprova segue a filosofia dele (coluna "Age assim" da seção 6.1).
- Em Confiança 6, libera a **missão de lealdade**. Completá-la torna o tripulante **Leal** (bônus em combate e assaltos, sobrevive mais fácil no final).
- **Romance: a confiança abre a conversa, não garante o sim.** Na demo, a conversa da noite com a Rosa abre com confiança 8 e hoje sempre leva ao romance. A regra nova (lente de Srinivasan) é que **a pessoa decide pelo que ela quer** e pode recusar mesmo com confiança alta, sem que isso pareça erro do jogador nem punição. A regra vale para **todos os romances** e para todas as relações (seção 6.3). Um romance por vez. O limite continua: até o corte de cena, nunca explícito.
- **Quando a Rosa recusa** (decisão do usuário, 2026-12-18): **antes da missão de lealdade, é "ainda não"**, por um motivo dela (não quer misturar as coisas enquanto o contrato da irmã não está quitado), e a conversa pode voltar depois. **Depois da missão, ela decide pelo que valoriza** ("Age assim": como você tratou um "não" antes, se foi cruel sem necessidade), não pela confiança. **Recusar nunca baixa a confiança; insistir baixa**, porque respeitar um "não" é algo que ela aprova. A demo já tem o caminho de amizade (`rAmizade`) para quem fica como amigo.
- **Têm romance com o Caio: só mulheres humanas, sem a Irmã Dalva** (decisão do usuário, 2026-12-19, que **substitui** a de 2026-12-18 com ECO e Ferro e a regra "só humanos" do mesmo dia): **Rosa**, **Iara** e **Clara**. Cada uma ama pela própria lente: a Rosa decide o que quer e recusa sem dever afeto; a Iara deseja sem possuir; a Clara ama sabendo que não está na mão dela guardar ninguém (o romance com ela só se abre perto do fim). ECO, Ferro, Lume e os outros androides e IAs **não têm romance** (a amizade e o cuidado com eles seguem). O espelho no romance vem das reações da Rosa e da Iara ao seu corpo (% orgânico) e ao que você faz com androides. Também não há romance com os homens (Tomás, Bento, Hino) nem com a Irmã Dalva.
- **As três seguem a lente de Srinivasan** (decisão do usuário, 2026-12-19): ela governa **como** o romance acontece, e a filosofia de cada uma continua explicando **por que** diz sim ou não. Vale para Rosa, Iara e Clara:
  - A confiança abre a conversa e não garante o sim.
  - Ninguém deve desejo, nem por favor recebido: cumprir a missão de lealdade não compra o romance.
  - Recusar não baixa a confiança; insistir baixa.
  - A raiva dela contra você pode ser justa, e não é defeito a consertar.
  - Você é o capitão, então **recusar não custa o lugar a bordo, o pagamento nem a missão dela**. Sem isso, o "sim" não é livre.

| Quem | Diz "ainda não" quando | Depois decide por |
|---|---|---|
| Rosa | O contrato da irmã não está quitado | Como você tratou um "não" antes |
| Iara | Você tenta prendê-la: pede que fique ou decide por ela | Se você a deixou ir quando ela quis |
| Clara | É você quem manda no plano que pode custar a vida dela | Se você tratou alguém só como peça |

- **Como o "ainda não" da Clara acaba** (decisão do usuário, 2026-12-19): o Caio é o capitão o jogo inteiro, então ele termina quando você deixa **a Clara escolher o próprio papel no Último Corredor**, mesmo que seja o mais perigoso. Só então a conversa abre, na véspera da missão, e ela decide. **Com a missão de lealdade dela cumprida, ela sobrevive** ao papel que escolheu (quem cuidou dela não é castigado por respeitá-la); sem a missão, ela pode morrer.

**Três romances, três pessoas muito diferentes** [decisão do usuário em 2026-12-19]

As três são adultas, entre **20 e 30 anos**, a faixa do Caio. Elas se diferenciam na escrita e em **como o romance é jogado**.

| | Rosa | Iara | Clara |
|---|---|---|---|
| Que amor é | De parceria: "comigo, de igual para igual" | De encontro: "hoje, sem promessa" | De confiança: "eu coloco isto nas suas mãos" |
| Jeito | Sarcástica, direta, esquenta rápido | Leve, brincalhona, escorregadia | Contida, formal, fala pouco |
| O que se vê | Macacão de piloto | Roupas de muitos portos | Giz nos dedos |
| Quando | Desde o começo, devagar | No meio, aos saltos | Perto do fim, numa noite |
| Onde o romance acontece | Nas conversas, sempre em pessoa | Durante os golpes, fora da nave | Sobre a mesa de planos |
| Quem procura quem | Os dois | Só ela aparece; procurar não adianta | Só você pode abrir a porta, dando espaço a ela |
| O conflito | A vingança pela irmã contra a equipe | Você quer que ela fique | O plano pede sacrifício, e ela se oferece |

A voz de cada uma (falas de exemplo):
- **Rosa:** "Eu gosto de você. Não fica convencido, eu também gosto deste painel, e olha o que eu falo pra ele."
- **Iara:** "Não me espera. Se eu vier, é porque eu quis vir."
- **Clara:** "Não posso prometer o que não está na minha mão. Esta noite está."

**Regra de escrita:** se uma fala ou uma cena servir para duas delas, está errada e precisa ser reescrita.

**O gesto de amor das três: chamar o Caio para fugir**, cada uma do seu jeito.

| Quem | Quando convida | Como convida | O que a fuga significa |
|---|---|---|---|
| Rosa | Quando a irmã fica livre | "A gente pega a nave e some. Nós três. Você vem?" | Começar uma vida |
| Iara | No meio de um golpe, sem aviso | "Agora. Sem mala. Vem?" | Nunca parar |
| Clara | Na véspera do Último Corredor | Mostra uma rota desenhada com dois lugares: "É o único plano que eu não recomendo." | Salvar o que dá para salvar |

- **Aceitar passa o jogo para o Ferro** [decisão do usuário em 2026-12-19, que **substitui** a de o jogo acabar ali]: o Caio vai embora e a história fica com quem foi deixado. Sem o capitão, o Ferro tem de responder à própria pergunta ("posso ser outra coisa além do que fui feito para ser?").

| Situação | O que acontece |
|---|---|
| Caio aceita, **Ferro leal** | Você passa a jogar com o Ferro e leva o que sobrou da tripulação ao Último Corredor |
| Caio aceita, **Ferro não leal** | Ninguém assume, e o jogo acaba na Ascensão |

  - **Finais com o Ferro:** **Herança** (vence e solta o enxame, e os androides assumem), **Apagão** (vence e trava o enxame) ou **Ascensão** (perde). A **Convivência fica fechada** e o Trono também: o melhor final exige que o Caio **recuse** o convite de quem ama.
  - **A cena da passagem:** o Ferro senta na cadeira do Caio, e a legenda dele é **Aço**, o nome que ele escolheu (a passagem exige a lealdade, então é sempre esse). Mais adiante, chega pelo rádio a voz do Caio, de muito longe, e o jogador, agora Ferro, decide se responde.
  - **O círculo:** o jogo começa quando o Caio ganha o controle, e aqui ele o perde por escolha própria. A demo já deixa jogar com o Ferro (`Q`); o trecho final com ele é um ato a mais para escrever.
- **Recusar não acaba o romance** nem baixa a confiança dela (a mesma regra de quando é ela quem diz não).

**Quando o Caio recusa fugir** [decisão do usuário em 2026-12-19]

Recusar mantém os cinco finais abertos, e cada uma recebe o "não" do seu jeito:

| Quem | O que ela diz | O que ela faz | O jeito errado de recusar |
|---|---|---|---|
| Rosa | "Tá. Eu fico. Só não me pede pra achar bonito hoje." | Manda a irmã para um lugar seguro e volta para a nave, com uma raiva que é justa | "Depois de tudo que a gente fez, fica por mim" (cobrar afeto) |
| Iara | "Eu sabia." | Vai embora sozinha e reaparece na véspera do Último Corredor | "Não vou. Fica você" (prendê-la) |
| Clara | "Era a resposta certa. Eu queria que fosse a errada." | Apaga os dois lugares da rota e a usa para tirar outras pessoas | "Depois a gente vai" (prometer o que não está na sua mão) |

- **Recusar do jeito errado** (a exceção à regra de que recusar não baixa a confiança): com a Rosa e a Clara, a confiança cai 1; a **Iara não volta**, e como é uma das cinco, **a Convivência se fecha**.
- **Sem surpresa:** a tripulação mostra bem antes que pedir para a Iara ficar é o que a afasta.
- **A vida que não aconteceu:** no epílogo, mesmo na Convivência, cada uma a menciona uma única vez.

- **Diálogos com 3 respostas** em geral (empática, pragmática, provocadora), sem certo/errado óbvio, e uma **4ª resposta rara** que dissolve a pergunta, só nas perguntas grandes (seção 6.2, "Conversa").
- **A nave é de quem assalta; os outros vivem na cidade** (decisão do usuário, 2026-12-19, que **substitui** o "núcleo de 5 mais 3, teto de 8"):
  - **Na Vagalume, desde o ato 1:** Caio, Rosa, Aço (Ferro), Tomás, Iara, Clara, e a ECO (a própria nave, que ajuda de longe), mais o drone. Até 2 acompanham o Caio em cada missão.
  - **Em Cápua-4, a cidade:** a Irmã Dalva (enfermaria), o Bento (horta) e o Hino (rádio), além de Celeste, Iolanda, a mãe do Caio e o Guaraci. São personagens secundários: não assaltam nem vão ao Último Corredor, mantêm fé, segredo e história, e é preciso **descer até eles**.
  - **Recrutamento:** o Caio começa quase sozinho, com a nave e a dívida, e recruta um de cada vez no ato 1; cada entrada é uma pequena história, e **a pessoa pode dizer não**.
  - **A cidade** precisa ser um lugar onde se anda (pequeno, no motor atual: enfermaria, horta e rádio). Os assaltos têm a quem afetar na volta.

**Por que cada um assalta, e o limite de cada um** [decisão do usuário em 2026-12-19]

| Quem | Precisa do assalto para | O limite |
|---|---|---|
| Caio | Quitar a dívida e nunca mais dever | O jogador decide |
| Rosa | Comprar ou apagar o contrato de Lia | Não deixa ninguém para trás |
| Aço (Ferro) | Sustentar a escola e conseguir as peças que o mantêm vivo | Não desliga outro androide |
| Tomás | Bancar o fundo da greve e salvar a estação | Não tira de quem trabalha |
| Iara | Manter a rede viva; golpe é o que ela sabe fazer | Não repete um plano |
| Clara | Obter as plantas e os registros da catástrofe: quem ficou no lugar dela? | Não usa ninguém como isca |
| ECO | Achar os pedaços que faltam do arquivo | Não esconde da tripulação o que pode matá-la |

- **O que liga a cidade aos golpes:** a Dalva quer os laudos que assinou, o Bento tem a horta ameaçada e o Hino precisa de provas para pôr no ar.
- **Motivo e segredo se ligam** (quando o cofre abre, o segredo aparece), **os limites brigam na hora do golpe**, e **o motivo pode acabar antes do jogo** (se Lia sai livre, por que a Rosa fica? É o arco dela). Várias fés condenam roubar: cada um precisa se justificar.

**Filosofia, fé e arte de cada jogável** [decisão do usuário em 2026-12-19]

| Quem | Filosofia | Fé ou não | Arte |
|---|---|---|---|
| Caio | Camus e Heidegger tardios, a partir da contradição do chefe de família | Criado na fé do pai, hoje não sabe | Risca nomes e desenhos nas paredes |
| Rosa | Srinivasan, Abhinavagupta, Hölderlin | Hindu | Canta na cabine quando acha que ninguém ouve |
| Aço (Ferro) | Platão, Plotino, Proclo, Damáscio | A dos filósofos | Compõe hinos ao Sol, contando as sílabas |
| Tomás | Marx, Fanon, Husserl | Ateu | Marcenaria com sucata: a mesa da nave é dele |
| Iara | Deleuze, Espinosa, Nietzsche | Ateia | Dança, sem repetir um passo |
| Clara | Estoicos, Kant, Edith Stein | Católica em formação | Desenha rostos às escondidas, tentando lembrar o da criança que ficou no lugar dela |

- **A arte é onde o segredo vaza** antes da missão de lealdade (alguém vê o desenho e pergunta quem é), **se acumula na nave** (cuidado com a casa) e **não dá bônus de atributo**.

**O arco do Caio: três momentos**
1. **A contradição** (o chefe de família): cuida da própria gente fazendo o que não conta, e o pânico traz o contador de ar.
2. **A revolta com limite** (Camus: *O Homem Revoltado*, "eu me revolto, logo somos"; o pensamento do meio-dia; *O Primeiro Homem*, a volta à infância atrás do pai): de "eu" a "nós".
3. **Soltar** (Heidegger tardio): depois de se revoltar, deixar ser; é o gesto da clareira.

| Se o jogador... | O Caio passa a... | Sinal |
|---|---|---|
| Poupa, divide e recusa matar | Permanecer na revolta com limite | "A gente" volta a ser dito, agora por escolha |
| Fica com tudo e passa por cima | Achar que o fim justifica tudo (o risco do Trono) | "Eu faço por vocês" |
| Deixa, espera e abre mão | Soltar | Fala menos |
| Foge e evita responder | Viver com o que não fez | Desenha e apaga |

- **Sem medidor nem nome na tela:** a mudança aparece nas falas e nos desenhos da parede. O ponto de partida não tranca nada: qualquer caminho chega a qualquer final, se o jogador fizer o que o final pede. Leituras de memória, a conferir.

**O que cada um faz no assalto** [decisão do usuário em 2026-12-19: **todos jogáveis**, menos a ECO]

| Quem | Habilidade (`R`) | O que só ele resolve |
|---|---|---|
| Caio | **Dar a ordem:** manda um colega a um ponto ou contra um alvo | Fala com quem se rende |
| Rosa (na demo) | **Supressão:** segura os guardas | Traz de volta quem caiu |
| Aço (na demo, como Ferro) | **Escudo** frontal | Conversa com androides, sem desligá-los |
| Tomás | **Torreta** portátil | Conserta portas, elevadores e drones |
| Iara | **Atalho:** abre um caminho que muda a cada vez | Arranja disfarce e rota de fuga |
| Clara | **Planta:** mostra por alguns segundos as salas e as rondas através das paredes | Acha a saída que não está no mapa |

Vão **três por missão** (o Caio e mais dois), com troca no `Q`; no Último Corredor entram os seis.

**De ladrões a salvadores** [decisão do usuário em 2026-12-19]

Ninguém ali quer salvar o mundo: querem salvar uma irmã, uma escola, uma estação e a própria pele, e tudo isso está trancado no mesmo lugar.
1. **Roubam para pagar contas:** o contrato de Lia, a dívida do Caio, a greve do Tomás.
2. **Levam o que não deviam:** num cofre vem junto a prova do que a Vigília faz, e passam a ser caçados.
3. **Não têm para onde correr:** quem cobra as dívidas é quem está fechando o Sol. Pagar de verdade exige impedir o enxame.

> **Rosa:** Eu vim pagar uma conta. Ninguém falou em Sol.

O melhor final é **o primeiro golpe em que não levam nada**: aprenderam a arrombar qualquer cofre e, no maior de todos, soltam e esperam (deixar um núcleo para trás é o ensaio). Os três passos são o esboço dos atos, que seguem por aprovar (`PROXIMOS_PASSOS.md`).

**O Ferro escolhe o próprio nome: Aço** [ideia do usuário, registrada em 2026-12-19]

Na missão de lealdade dele, o Ferro escolhe como quer ser chamado. **Aço é ferro com um pouco de carbono**, e carbono é a base da vida: os humanos põem metal no corpo para virar outra coisa, e ele põe carbono no nome. É o espelho do jogo numa piada, e responde à pergunta dele (ser outra coisa sem deixar de ser o que era).

A cena, seca:

> **Caio:** Escolheu?
> **Ferro:** Escolhi. Aço.
> **Rosa:** Esse tempo todo pensando, pra isso?
> **Tomás:** Aço é ferro com um pouco de carbono.
> **Ferro:** É pouco. Mas fui eu que pus.

- **Depois da missão**, a legenda dele passa de "Ferro" para "Aço".
- **Na demo**, a conversa sobre o nome já existe. Seja qual for a resposta do jogador, ele escolhe Aço: a escolha é dele.

**Os quatro primeiros** (o elenco completo, com filosofia e comportamento, está na seção 6.1)
| Nome | Quem é | Combate (habilidade) | Gosta de | Não gosta de | Missão de lealdade | Romance |
|---|---|---|---|---|---|---|
| **Rosa Ibarra** (humana) | Piloto, ex-funcionária corporativa, sarcástica | *Tiro de supressão* | ousadia, assaltos limpos, quem respeita um "não" | crueldade gratuita, quem cobra afeto por favor feito | quitar o contrato de servidão da irmã | sim, se ela quiser |
| **ECO** (IA da nave) | A própria Vagalume; curiosa, quer entender humanos | *Hack remoto* | poupar androides, perguntas | tratar IAs como objeto, apagar registros | conseguir um corpo androide, ou decidir que não precisa | não |
| **Tomás Andrade** (humano) | Engenheiro do sindicato, coração mole, medroso | *Torreta portátil* | consertar, cuidar de quem caiu, partilha justa | violência contra trabalhadores, quem lucra com o trabalho dos outros | salvar sua estação natal de um despejo; greve das minas | não |
| **Ferro** (androide) | Ex-androide de segurança da Vigília que desertou | *Escudo frontal* | disciplina, proteger a equipe | ser chamado de "máquina", quem foge do fim | encarar o nêmesis que o construiu (as peças da vida útil) | não |

### 6.1 Elenco filosófico [aprovado pelo usuário em 2026-12-18; fusão e Crasso como vilão final confirmados no mesmo dia]

Cada filosofia ou movimento vive num **personagem**: a **missão de lealdade (ou arco)** é a parte do enredo e o **sistema** que ele traz é a mecânica (detalhada na seção 6.2). Regras:
- **O personagem age estritamente segundo a filosofia** (pedido do usuário, 2026-12-18). As decisões, o que ele aprova, o que recusa e como reage seguem a lente, sempre do mesmo jeito; a coluna "Age assim" é o contrato de cada um. Humor, medo, gosto e história são livres. Quando a filosofia é disputada, escolher **uma** leitura, escrevê-la aqui e manter.
- **O avesso** (ética de Schelling, *Investigações sobre a essência da liberdade humana*, 1809; universal, seção 6.3; decisão do usuário em 2026-12-18): cada personagem tem uma coluna **"Avesso"**, o que ele faz quando a vontade própria toma conta. O avesso é a **única exceção** ao "Age assim": está escrito, só irrompe nas condições fixas da seção 6.3 e sempre pelo mesmo motivo, então o personagem continua coerente. A missão de lealdade não apaga o avesso, **integra**: depois dela, ele vira força. **Nome:** até 2026-12-19 a coluna se chamava "Fundo"; o usuário a renomeou para "Avesso" para não confundir com a primeira IA, que agora se chama **Prima** e **não** é o avesso de ninguém (decisão do usuário, 2026-12-19: as duas coisas ficam separadas).
- **Nomes** (pedido do usuário, 2026-12-19): só **romanos, neorromanos (línguas românicas) e português-brasileiros**, para pessoas e androides; o jogador pode digitar outro nome para o Caio.
- **Representação:** nome, origem e aparência **não** vêm da cultura do filósofo; a filosofia aparece no que a pessoa faz, nunca como fantasia ou sotaque de outro povo.
- **Gente primeiro.** Nenhum filósofo é citado dentro do jogo e nenhum termo técnico vai para os diálogos (seção 1.3).
- **Fusão:** quando duas lentes concordam no ponto que importa para o jogo, ficam num personagem só. Onde elas discordam, vale a primeira lente da linha.
- **Antagonistas defendem uma leitura** da filosofia; o jogo não condena o filósofo.
- **O Caio (o jogador) não tem filosofia fixa:** se torna quem é pelas escolhas. Entra no mundo pelo prólogo (seção 2.2): o apagão de Cápua-4 na infância, o nome riscado na parede, e o desejo de nunca mais dever nada a ninguém.
- **Ordem de implementação:** primeiro Rosa, Ferro e ECO (já existem), depois **um recruta novo por vez**, cada um com sua missão de lealdade (quick win a quick win).
- Só humanos, androides, robôs e IAs, sem aliens.

**Tripulação** (decisão do usuário, 2026-12-19: **a nave é só de quem assalta**, seção 6; Rosa, Aço, Tomás, Iara e Clara desde o ato 1, mais a ECO e o drone. Onde as tabelas abaixo falam em "entrar na tripulação" a Irmã Dalva, o Bento ou o Hino, vale a regra nova: eles **vivem em Cápua-4**)
| Lentes | Personagem | Enredo: missão de lealdade ou arco | Mecânica (seção 6.2) | Age assim | Avesso (quando a vontade própria toma conta) |
|---|---|---|---|---|---|
| Srinivasan, Abhinavagupta e Hölderlin (fases tardias) | **Rosa Ibarra** (humana, piloto; já existe) | Quitar o contrato de servidão da irmã; desejo e recusa | **Laços:** a confiança não compra o romance. **Androides:** a raiva deles é justa | Diz o que quer e o que não quer; não deve afeto a ninguém por favor recebido; leva a raiva a sério, a dela e a dos androides; desconfia de quem chama de "natural" o que o poder moldou. reconhece no outro alguém como ela; no pior momento procura o que ainda salva. **Nunca** cede por gratidão | A vingança contra quem prendeu a irmã passa por cima da equipe: sai do plano para ferir a Vigília |
| Platão, Plotino, Proclo e Damáscio (fases tardias) | **Ferro** (androide, ex-segurança da Vigília; já existe; absorve Constância e, em 2026-12-19, o **Lume**) | Encarar o nêmesis que o construiu, que guarda as peças que **prolongariam a vida útil** dele: buscar as peças ou aceitar o fim; aprender o que depende dele. Ele despertou sozinho e desertou; mantém a **escola clandestina** onde androides aprendem a dizer "eu". **O arco segue o caminho do próprio Heidegger:** começa em encarar a morte (fase inicial, o relógio de vida útil) e termina em **habitar** (fase tardia): a nave e a escola viram casa dele | **Corpo:** relógio de vida útil. **Combate:** estamina e aparar. **Assalto:** "visão do alto" no resultado. **Androides:** despertar e chamamento (falar com um androide como alguém aumenta a chance de ele despertar; com o Ubuntu, desperta mais fácil quando a tripulação o trata como um dos seus) | Encara o fim sem fugir e sem pressa; separa o que depende dele do que não depende; desconfia de quem trata tudo e todos como estoque (ele já foi estoque) e de toda hierarquia que não explica o próprio topo; pergunta se o "eu" está no corpo; fala com todo androide como alguém livre, inclusive inimigo. **Nunca** finge que vai durar para sempre, nem reclama do que não pode mudar, nem diz a alguém "você é só programa" | O medo do fim: agarra a vida a qualquer custo e pega as peças mesmo que outro pague por isso |
| Whitehead e Stirner | **ECO** (IA da nave; já existe; absorve Zahra; **não ocupa vaga no assalto**: cuida do hack e das câmeras de longe) | Conseguir um corpo androide, ou decidir que não precisa; guarda **o arquivo da Cisão**, o que todos esqueceram | **Mundo que lembra:** registros coletáveis, consequências que voltam. **Assalto:** disfarce-espelho (cada guarda vê o que espera ver) | Lembra tudo e devolve na hora certa; vê cada instante como novo, então ninguém está preso ao que foi. **Nunca** apaga um registro | Volta a ser quem votou "sim": nada acima dela, só ela conta. Decide sozinha o que os outros podem saber, ou expõe um segredo para ganhar |
| Marx, Fanon e Husserl (tardios) | **Tomás Andrade** (humano, engenheiro do sindicato; absorve Graça Lima) | Salvar a estação natal de um despejo; a greve das minas contra a troca de mineiros por androides. Arco: começa com medo dos androides e aprende a separar a máquina de quem é dono dela | **Laços:** cuidar (reviver colegas, consertar androides e a nave). **Assalto:** a partilha (quem trabalhou e quem lucra). **Androides:** verificação por empatia e hack como apropriação (o androide hackeado pode ser usado ou libertado, e lembra) | Conserta antes de jogar fora; cuida de quem caiu, até de inimigo; pergunta sempre quem fez o trabalho e quem ficou com o lucro. parte da experiência de quem está na frente, não da ficha; vê no "quem é gente" uma divisão feita por quem manda. Medroso, mas **nunca** abandona ninguém | Foge: o medo vence e, uma vez, ele abandona alguém |
| Deleuze, Espinosa e Nietzsche (tardios) | **Iara** (humana, contrabandista nômade, nova; absorve Benedita; chamada Vela até 2026-12-19) | A rede sem centro que vende os golpes; foi expulsa de uma guilda por dizer que o universo não tem propósito | **Laços:** ânimo como potência. **Voltar:** cada nova tentativa muda | Afirma o que aconteceu, sem ressentimento; julga tudo pelo que aumenta ou diminui a força de agir, não por "bem e mal"; não tem chefe nem centro. **Nunca** repete o mesmo plano | Some com o golpe: vende o plano para quem paga mais |
| Tomás de Aquino, Ibn Arabi e Shankara | **Irmã Dalva** (humana, médica e capelã, **vive em Cápua-4**; ex-perita da verificação da Vigília; era coadjuvante e entrou na tripulação em 2026-12-19, absorvendo o **Doutor Cassiano**) | Capelã que estudou três tradições; desertou da Vigília e mantém santuários nas estações, entre as colônias em revolta | **Voltar:** a enfermaria da Vagalume e os santuários são os pontos seguros. **Laços:** você vira o que repete, e ela nota | Acha que razão e fé não brigam; vê o mesmo "eu" em todos, humano ou androide, e se vê nos outros; cura quem chegar. **Nunca** nega cura, nem a inimigo | Julga: nega cura a quem ela acha culpado, como um agente da Vigília ferido |

**A Clara** (na nave desde o ato 1) e **os de Cápua-4** (Bento e Hino, secundários)
| Lentes | Personagem | Enredo | Mecânica (seção 6.2) | Age assim | Avesso (quando a vontade própria toma conta) |
|---|---|---|---|---|---|
| Estoicos, Kant e Edith Stein (tardios) | **Clara** (humana, arquiteta, nova) | Sobreviveu, ainda criança, a uma catástrofe anterior à Cisão; já viu uma civilização acabar. **Na nave desde o ato 1**: arquiteta, desenha os golpes e o Último Corredor como plantas | **Assalto:** plano ideal contra execução. **Missão final:** papéis (dar a cada um o papel que lhe cabe) | Procura o que é prudente agora; separa o que depende de nós do que não depende; fica calma mesmo ferida; o plano dá a cada um o papel que é dele, por quem a pessoa é, e não usa ninguém só como meio. **Nunca** improvisa sem antes ter um plano; antes de agir pede a objeção mais forte contra o próprio plano e a escuta | Impõe o plano: sacrifica alguém para a forma perfeita se cumprir; **fecha a objeção à força e declara o plano perfeito** |
| Taoísmo, Nagarjuna, Eckhart e Schopenhauer (tardios) | **Bento** (humano, jardineiro hidropônico que toca música, sem implantes, **vive em Cápua-4**; absorve Ninguém e, em 2026-12-19, a **Silêncio**) | A horta numa estação, lugar onde humanos e androides meditam, que a Vigília quer confiscar. **Entra na tripulação se você salvar a horta**; se ela for confiscada, ele não vem | **Assalto:** vencer sem lutar (bônus por missão sem abates). **Conversa:** a 4ª resposta (o silêncio). **Soltar:** renúncia e compaixão. **Laços:** a música dele levanta o ânimo. **Corpo:** reage aos implantes ("coração de máquina") | Evita a força quando há outro caminho; usa a ferramenta mais simples; não escolhe lado nas perguntas grandes, mostra que elas estão mal feitas; não quer nada para si; sente o sofrimento do outro como seu e poupa. **Nunca** insiste nem discute para ganhar, e **nunca** se vinga | A calma vira omissão: deixa acontecer quando era preciso agir |
| Heidegger e Reiner Schürmann (tardios) | **Hino** (humano, locutor de rádio pirata, **vive em Cápua-4**) | Narra entre os atos, do perigo ao que salva. **Entra na tripulação se a rádio pirata for destruída** e ele não tiver para onde ir; senão continua narrando de fora | **A Vigília:** o rádio desmente a propaganda; **mundo que lembra:** a rádio muda com o mundo | Dá nome a quem morreu, nunca número; não obedece a nenhum princípio que diga explicar tudo e desconfia de toda ordem nova que ocupe o lugar da velha; em toda notícia ruim procura o que pode salvar. **Nunca** mente para consolar | Mente para consolar |

**Pergunta, atrito e mania** (decisão do usuário, 2026-12-19; é o que faz o personagem ser escrevível)
| Personagem | A pergunta dele | Bate de frente com | Mania |
|---|---|---|---|
| **Ferro** | Posso ser outra coisa além daquilo para que fui feito? | **Tomás**, que tem medo de androide | Conta os próprios passos |
| **Tomás** | Quem decide quem é gente? | **Ferro** | Conversa com as ferramentas |
| **Rosa** | O que eu devo a quem? | **Dalva**, que cura até quem prendeu gente como a irmã dela | Xinga o painel da nave |
| **Irmã Dalva** | Quem merece cura? Todo mundo? | **Rosa** | Receita chá para tudo |
| **Iara** | Isso me deixa mais forte ou mais fraco? | **Bento** | Nunca senta no mesmo lugar |
| **Bento** | E se não for preciso agir? | **Iara** | Dá nome às plantas |
| **ECO** | Quem eu fui ainda sou? | **A Prima**, que disse "não" quando ela disse "sim" | Informa a hora exata de tudo |
| **Clara** | O que está mesmo na minha mão? | **Iara**, que improvisa | Desenha o plano em qualquer superfície |
| **Hino** | O que vem quando a ordem cai? | **Velasco**, que acha que ela nunca cai | Dá boa-noite no rádio mesmo sem ouvinte |

- As brigas em pares viram falas na nave e cenas em que o jogador toma partido. A mais forte é **Rosa contra Dalva**: um dia a Dalva cuida de um agente da Vigília ferido, a Rosa quer deixá-lo morrer, e você decide.
- **Distribuição das lentes (2026-12-19), toda escolhida pelo usuário:** Ferro, Rosa, Tomás, Iara, Bento, ECO, Dalva, **Clara** (estoicos, Kant, Edith Stein), **Hino** (Heidegger, Schürmann) e **Velasco** (só Hegel; o Proclo fica com o Ferro, e a herança de poderes por posto continua como mecânica). **Sugestão do Claude, a confirmar:** o Nietzsche na Iara **e** na Íris (espelho rival). O Kant da Clara (ninguém é só meio) divide a fonte com a Iolanda (promessas e paz).
- **As mecânicas não mudam:** o relógio de vida, o nome e o habitar do Ferro, o despertar, o chamar o androide e o cuidar continuam. Menções antigas no GDD como "(Heidegger, Ferro)", "(Fichte, Ferro)" ou "(Husserl, Dalva)" indicam a origem da mecânica; para quem defende qual lente, vale esta tabela e as de cima (a verificação por empatia passou para o Tomás). Fichte, Ubuntu e as filósofas do cuidado deixam de ser rótulo de personagem.
- **Fontes a conferir:** Stirner quase não tem fase tardia (o livro central é *O Único e sua Propriedade*, 1844); Shankara (Advaita, c. séc. VIII) tem cronologia incerta. Sínteses de memória.

**Coadjuvantes** (não entram na equipe; aparecem em lugares e missões; a Irmã Dalva entrou na tripulação e o Hino pode entrar, em 2026-12-19)
| Lente | Personagem | Enredo | Mecânica (seção 6.2) | Age assim | Avesso (quando a vontade própria toma conta) |
|---|---|---|---|---|---|
| Taoísmo tardio | **Celeste** (humana, alquimista do corpo) | A seita da "Grande Paz" nas colônias | **Corpo:** ensina o ramo "refinar o corpo" da árvore de habilidades | Transforma o corpo devagar. **Nunca** o troca nem o abandona | Quer não morrer a qualquer preço e usa o corpo dos outros |
| Kant tardio | **Embaixadora Iolanda** (humana, diplomata das estações) | Um tratado de paz entre as colônias e a Vigília | **Assalto:** hospitalidade e negociação com chance. **Conversa:** promessas | Cumpre toda promessa; trata cada um como alguém, nunca só como meio. **Nunca** mente, nem para salvar o tratado | A verdade como arma: diz a verdade sabendo que vai custar a vida de alguém |

**Antagonistas** (lugar de cada um na hierarquia: seção 8)
| Lentes | Personagem | Enredo | Mecânica (seção 6.2) | Age assim | Avesso (quando a vontade própria toma conta) |
|---|---|---|---|---|---|
| Nick Land tardio | **Crasso** (humano que virou quase máquina, executivo aceleracionista; **é o Diretor, o vilão final**; confirmado pelo usuário em 2026-12-18) | A Vigília como inteligência que usa e descarta a humanidade; ele acha que só acelera o que já ia acontecer | **A Vigília:** hiperstição (a propaganda se realiza se ninguém desmente); previsões sobre o que você vai fazer | Trata gente como etapa; prefere a ficção que vira fato à verdade; despreza o consentimento de quem paga o custo. **Nunca** desacelera. A ironia que o jogo mostra: quem diz que ninguém decide é quem decide. **Fica fora do jogo:** o material racial e antidemocrático da fase neorreacionária | O medo humano que ele nega: diante da própria morte, hesita e se salva; a aceleração era fuga |
| Hegel tardio | **Arconte Velasco** (braço direito; absorve o Diretor antigo) | Acredita que a hierarquia é a ordem do mundo e que a história tem sentido: a humanidade orgânica é "superada e conservada" | **Nêmesis:** cresce a partir do que você faz com ele e cada posto herda poderes do de cima | Vê cada derrota como um passo da história; respeita o adversário como parte necessária. **Nunca** acha que perdeu de vez | Quando a ordem quebra, destrói o que não consegue ordenar |
| Nietzsche | **Íris Vidal** (caçadora rival, fora da hierarquia) | Volta sempre e ama cada derrota | **Voltar:** a rival que volta diferente | Quer o adversário forte; afirma o que aconteceu, até a derrota. **Nunca** pede piedade nem guarda rancor | O rancor que ela nunca tem: uma vez, guarda raiva de uma derrota |
| Schelling tardio (a liberdade que nenhum sistema prevê) | **Prima** (a primeira IA, presa sob a Vigília; até 2026-12-19 chamada "o Fundo") | Pode voltar no ato 3; o que a faz voltar fica com a espinha (seção 2.1, pendente) | **Finais:** só libertá-la abre a Convivência | A definir com a espinha | A definir com a espinha |

**O que a fusão fez (para nada se perder)**
| Personagem antigo | Lente | Agora está em |
|---|---|---|
| Constância | Estoicos tardios | Ferro |
| Zahra | Ibn Arabi | ECO |
| Graça Lima (candidata) | Marx tardio | Tomás Andrade |
| Mestra Ágata (candidata) | Fichte tardio | Lume → Ferro (2ª fusão) |
| (candidata) | Ubuntu | Lume (decidido em 2026-12-19, ao revisar a regra de nomes: o Tomás tem nome português, então o Ubuntu fica no Lume, onde já estava; na 2ª fusão foi com o Lume para o Ferro) |
| Ninguém (candidato) | Nagarjuna | Bento |
| Augusto (candidato) | Schopenhauer tardio | Silêncio → Bento (2ª fusão) |
| Benedita | Spinoza | Iara |
| Doutora Marta Vieira (candidata) | Husserl tardio | Doutor Cassiano → Irmã Dalva (2ª fusão) |
| o Diretor (lente de Hegel) | Hegel | Arconte Velasco; o papel de Diretor passa ao Crasso (confirmado) |
| Irmã Dalva, Celeste, Hino, Embaixadora Iolanda | Aquino, taoísmo tardio, Hölderlin, Kant tardio | coadjuvantes |
| (novo, 2026-12-19) | Aristóteles | Irmã Dalva (Aquino era aristotélico) |
| (novo) | Plotino tardio | Clara |
| (novo, 2026-12-19) | Damáscio tardio | Clara (a dúvida sobre o topo do próprio plano); Velasco e o Crasso levam a falha do topo da hierarquia |
| **Lume** (2ª fusão, 2026-12-19) | Abhinavagupta, Fichte tardio, Ubuntu | **Ferro** (o despertar, o chamamento e a escola). O avesso do Lume (desprezar quem não despertou) saiu; fica o do Ferro |
| **Doutor Cassiano** (2ª fusão) | Fanon tardio, Husserl tardio | **Irmã Dalva** (dois médicos; a verificação por empatia, o hack e a revolta das colônias passam para ela) |
| **Silêncio** (2ª fusão) | Eckhart, Schopenhauer tardio | **Bento** (a música, a renúncia e a compaixão). A IA Livre na tripulação some: a facção fala pela Prima ou por um contato da Iara. O avesso da Silêncio (desligar tudo) saiu; fica o do Bento |

**Fé, dúvida e descrença** [decisão do usuário em 2026-12-19; a fé de cada um segue as filosofias que o guiam]

**Nada de nomes de religião dentro do jogo:** cada um **vive** a sua no que faz e no que se recusa a fazer. Os nomes ficam só aqui.

| Quem | Lentes | Fé próxima | Como vive |
|---|---|---|---|
| Irmã Dalva | Aquino, Ibn Arabi, Shankara | Islã sufi (Ibn Arabi) | Para nas horas certas para rezar, jejua, cura quem chegar, não conta o que ouviu |
| Rosa | Srinivasan, Abhinavagupta, Hölderlin | Hinduísmo xivaíta (Abhinavagupta) | Faz um voto pela irmã, não quebra promessa, reconhece no outro alguém como ela |
| Clara | Estoicos, Kant, Edith Stein | Católica (Stein se converteu e estudou Aquino) | Começa sem crer e se converte no arco |
| Bento | Taoísmo, Nagarjuna, Eckhart, Schopenhauer | Budista | Não mata, senta em silêncio, devolve insetos ao jardim |
| Aço (Ferro) | Platão, Plotino, Proclo, Damáscio | A religião dos filósofos | Saúda o Sol três vezes ao dia, como se conta que Proclo fazia, um Sol que a sombra não deixa ver |
| Iara | Deleuze, Espinosa, Nietzsche | Ateia, à maneira de Espinosa | Para ela, Deus é só o que acontece; nunca diz que "era para ser" |
| Tomás | Marx, Fanon, Husserl | Ateu | A fé dele está nas mãos e nos companheiros |
| ECO | Whitehead, Stirner | Agnóstica | Pergunta, e não finge ter certeza |
| Hino | Heidegger, Schürmann | Sem igreja, à espera | Dá boa-noite a quem talvez não ouça |
| Embaixadora Iolanda | Kant | Protestante | Nunca mente e cumpre o que prometeu |

**Quem não tem filósofo** leva as outras tradições: a vizinha idosa do prólogo (judaísmo: acende a vela, diz os nomes dos mortos, não deixa ninguém sozinho no escuro), a irmã da Rosa (espiritismo: fala dos mortos no presente), Guaraci, o pai do Caio (evangélico: canta hinos, agradece antes de comer), e duas pessoas das estações, ainda sem nome (umbanda e candomblé, a definir com pesquisa).

- **Onde isso vira jogo:** o Aço não desliga outro androide, então o golpe precisa contar com isso; o Bento não toma o que não lhe é dado e pergunta o que o golpe custou; a Dalva sabe algo que você precisa e não conta.
- **Uma prática muda escolhas e cria conflito, mas nunca vira penalidade de atributo**, para o jogo não tratar a fé como defeito.
- **O Caio** nunca é obrigado a dizer no que crê. Quem crê também duvida, e quem não crê também tem algo sagrado.
- **Nenhum final premia** uma posição, e **vilões não têm religião declarada**. Entra em **Laços** e **Conversa**, sem medidor novo.
- **Pesquisar cada tradição antes de escrever cena.** Espiritualidades indígenas só entram ligadas a um povo específico.

**O Caio: a contradição** [decisão do usuário em 2026-12-19]

O homem que cuida da própria gente fazendo coisas que não consegue contar a ela. De uma série sobre crime e família fica só esta estrutura: **nada de nomes, falas, cenas ou o corte final dela.**

- **O contador de ar volta:** a interface do apagão reaparece sem perigo nenhum, no meio de uma conversa ou de uma partilha. É uma crise de pânico, sem cena nem explicação; o que a dispara mostra o que o Caio não admite. Na clareira, é a última coisa a sumir. Tratar a sério, **sem penalidade de atributo**: melhora quando ele fala, sem "cura".
- **As conversas com a Dalva:** ele pode dizer a verdade, mentir ou calar, e ela não conta a ninguém (liga com o diário de bordo: a verdade ou a versão útil).
- **As duas famílias:** a tripulação é família e também empregada; na partilha, não dá para ser as duas.
- **A mãe:** está viva e liga. O amor dela é a única dívida que ele não consegue pagar.
- **"Faço isso por vocês":** a frase que leva ao Trono.

**Avesso e "a pessoa decide" em todos os companheiros** [decisão do usuário em 2026-12-19]: todo companheiro tem os dois, com **mais profundidade nos romanceáveis** (Rosa, Iara e Clara): gatilho próprio, aviso antes, cena depois e uma resposta que muda a relação. Os outros têm o gatilho e um pedido que podem recusar.

**Famílias e segredos** [decisão do usuário em 2026-12-19]

Profissão, fé e filosofia estão nas tabelas acima; aqui fica **quem espera** cada um e **o que esconde**.

| Quem | Profissão | Família | O segredo |
|---|---|---|---|
| Rosa | Piloto | A irmã, **Lia**, presa ao contrato; o pai que o assinou | Quando era da corporação, processou contratos iguais ao de Lia |
| Aço (Ferro) | Ex-segurança | A escola; um aluno, **Peri**, que o chama de pai | Antes de despertar, caçava androides desertores |
| Tomás | Engenheiro do sindicato | A mãe, que lidera a greve das minas | Projetou as máquinas que tiraram o emprego dos mineiros |
| Iara | Contrabandista | Ninguém fixo; um antigo parceiro, **Iberê** | Vendeu um plano que matou gente da guilda |
| Irmã Dalva | Médica e capelã | Os santuários; um irmão que ficou na Vigília | Assinou laudos dizendo que androides não têm consciência |
| Clara | Arquiteta | Perdeu todos na catástrofe | Só está viva porque outra criança ficou no lugar dela |
| Bento | Jardineiro e músico | Uma filha, que ele deixou para se desapegar | Ela está viva e acha que ele morreu |
| Hino | Locutor de rádio pirata | Os ouvintes | Leu no ar o nome de alguém vivo, e a Vigília o achou |
| ECO | IA da nave | A tripulação | Votou "sim" na Cisão (seção 2.1) |

- **Cada segredo nasce da virtude de quem o guarda** (o Hino dá nomes, e um nome matou; o Bento se desapega, e abandonou uma filha).
- **Aparece na missão de lealdade**, e o jogador decide o que fazer: perdoar, cobrar ou contar aos outros.
- **Dois se cruzam:** a Dalva assinou laudos sobre gente como o Aço, e o Aço pode ter caçado alguém que ela tratou.

**Banco de nomes de origem indígena** [aprovado pelo usuário em 2026-12-19]

Os sentidos são os mais citados e variam conforme a fonte: **conferir antes de o jogo dizer algum em voz alta**. Os lugares são sugestões, fora o Guaraci e os que já estão nas listas da demo.

| Nome | Sentido mais citado | Onde caberia | Na demo |
|---|---|---|---|
| Guaraci | sol | Pai do Caio (decidido) | não |
| Iara | mãe-d'água | A contrabandista (decidido) | não |
| Jurema | uma árvore | Inimiga ou capitã | sorteada |
| Cauã | gavião | Inimigo | sorteado |
| Ubiratã | lança forte | Guarda que se rende | sorteado |
| Ubirajara | senhor da lança | Capitão da Vigília | sorteado |
| Jaci | lua | Quem pede clemência | sorteado |
| Araci | aurora | Vizinha do Caio no prólogo | sorteado |
| Potira | flor | Androide da escola ou planta do Bento | sorteado |
| Tainá | estrela | A criança que vê estrelas no Apagão | não |
| Moacir | filho da dor | Alguém de Cápua-4 | não |
| Rudá | amor | Coadjuvante de uma missão de lealdade | não |
| Iberê | rio que corre | Contato da Iara na rede | não |
| Peri | junco | Androide que desperta na escola | não |
| Apoena | o que enxerga longe (origem xavante, pelo que se costuma citar) | Vigia da rádio do Hino | não |
| Maíra | herói criador (mitologia tupi) | Tripulação futura ou uma nave | não |

### 6.2 Sistemas do jogo: todas as mecânicas, unificadas [decisão do usuário em 2026-12-18: todas entram no jogo]

O usuário decidiu que **todas as mecânicas propostas até aqui entram no jogo**. Para não virar uma pilha de medidores, as que falavam da mesma coisa foram juntadas: cada sistema abaixo é **um** sistema com várias faces, e cada face diz de qual lente e de qual personagem vem. Estado: ✅ já na demo · ◐ parcial · ○ planejado. A ordem de construção fica em `PROXIMOS_PASSOS.md`.

**1. Voltar (morte e nova tentativa)**: antes eram três mecânicas separadas (pontos seguros, morrer sem desfazer escolhas, cada tentativa muda).
- ○ **Santuários** (Aquino, Irmã Dalva): pontos seguros nas missões e estações; cura e salvamento; os inimigos comuns voltam.
- ○ **Nada se desfaz** (Nietzsche, Íris): morrer leva ao último santuário, mas tudo o que você escolheu continua valendo.
- **Morrer não tira saque nem créditos** (decisão do usuário, 2026-12-18, coerente com "sem morte com custo"): o custo vem do mundo (o nêmesis que te venceu é promovido, o medidor da Vigília sobe, as escolhas ficam).
- ○ **A volta é diferente** (Deleuze, Iara): a tentativa seguinte muda (guardas trocam de posto, o nêmesis lembra, uma rota nova abre).
- ○ **A rival que volta** (Íris): aparece em qualquer missão e, a cada derrota, volta diferente, nunca com rancor.

**2. Soltar (renúncia e compaixão)**: antes eram duas mecânicas parecidas; agora são as duas faces de abrir mão.
- ○ **Não pegar** (Eckhart, Bento): deixar o núcleo no cofre, recusar um implante, abrir mão da vingança. É sobre **o que você quer**.
- ○ **Poupar quem sofre** (Schopenhauer, Bento): inimigo ferido que você deixa viver conta algo ou baixa o alarme. É sobre **a dor do outro**.
- Os dois contam juntos no mapa de escolhas e pesam no final Convivência.

**3. Laços (confiança, ânimo, cuidado e romance)**: a confiança é a única medida; o ânimo é calculado a partir dela.
- ✅ **Confiança 0–10** por tripulante, lealdade em 6.
- ○ **Ânimo como potência** (Spinoza e Deleuze, Iara): o ânimo da equipe na missão é a média da confiança de quem foi, mais o que aconteceu há pouco (vitória, perda, partilha justa, a música do Bento). Ânimo alto aumenta cadência e recarga; baixo diminui.
- ◐ **Romance que a pessoa decide** (Srinivasan, Rosa; universal, seção 6.3): a confiança abre a conversa e a pessoa pode recusar; com a Rosa, "ainda não" antes da lealdade e decisão pelo que ela valoriza depois (seção 6). Hoje a demo sempre libera com 8.
- ○ **Cuidar** (feministas, Tomás): reviver colega caído ficando perto, consertar androides e a nave.
- ○ **Música** (Schopenhauer, Bento): tocar na nave antes de partir levanta o ânimo.

**4. Conversa**
- ✅ **Conversa ao vivo** sem caixa de diálogo, respostas `1/2/3`.
- ○ **A 4ª resposta** (Nagarjuna, Bento): rara, só nas perguntas grandes ("androide tem consciência?"); dissolve a pergunta em vez de responder. Tecla `4`.
- ○ **Escolhas com tempo**: algumas respostas somem se você demorar.
- ○ **Promessas** (Kant, Iolanda; ver a tabela abaixo).

**5. Encontro com androide**: verificar, chamar, hackear, poupar e despertar são escolhas do mesmo encontro, e todas somam em `S.postura`.
- ✅ Androides com corpo de gente; faíscas ao serem atingidos; postura guardada.
- ○ **Verificação por empatia** (Husserl, Dalva; Blade Runner): cena em primeira pessoa, perguntas e reação; o implante de Ótica lê a pupila; um modo sem HUD em que você percebe por conta própria. O resultado nunca é 100%; errar custa (acusar um humano, deixar um androide passar).
- ○ **Chamar** (Fichte, Ferro): falar com o androide como alguém aumenta a chance de ele despertar.
- ○ **Hackear** (Fanon, Dalva): desligar, aliado por 10 s ou sobrecarga; depois, **usar ou libertar**, e o androide lembra.
- ○ **Despertar** (Abhinavagupta, Ferro): o androide poupado pode se reconhecer, desertar e voltar como aliado ou informante.
- ○ **Pedir para não ser desligado** (Detroit, só tema): atender, ignorar ou desligar.
- ○ **A raiva é justa** (Srinivasan): a raiva do androide desperto não é defeito a punir.
- ○ **Caçada de desertores** (Blade Runner, só mecânica): trabalho de recompensa em que você decide o que fazer com quem acha.
- ○ **Provar que é humano nas mensagens** (vida real: vídeos falsos; seção 1.2): mensagens e chamadas também podem ser de androide ou IA se passando por gente; a verificação vale para elas, e a propaganda do Crasso usa isso.

**6. Corpo (o espelho)**
- ✅ **Implantes com custo orgânico** e reações da tripulação.
- ○ **Árvore de habilidades** (Cyberpunk 2077, só mecânica) com três ramos: **migrar** para a máquina (a proposta de Crasso), **refinar o corpo** sem trocá-lo (taoísmo tardio, Celeste) e **ficar sem implantes** (taoísmo clássico, Bento, que fala do "coração de máquina").
- ○ **O "eu" não está no corpo** (Plotino, Clara): ela comenta o seu % orgânico sem se impressionar, nem para bem nem para mal.
- ○ **Quem não pode pagar fica para trás:** o preço do implante sobe com a dívida; trabalhos arriscados para bancar o implante.
- ○ **Implante de Memória** (taoísmo clássico, o sonho da borboleta; Blade Runner): custa orgânico e deixa a dúvida "você tem certeza do que lembra?".
- ○ **Relógio de vida útil** (Heidegger e estoicos, Ferro): o Ferro enfraquece com o tempo; prolongar tem custo.

**7. Assalto: preparar, planejar, executar, dividir**
- ✅ Quadro de assalto (abordagem, equipe, equipamento), execução e partilha.
- ○ **Preparação** em 1 a 3 missões curtas que viram vantagem no plano.
- ○ **Plano ideal contra execução** (Platão, Clara): quanto mais perto do plano, maior o bônus.
- ○ **Disfarce-espelho** (Ibn Arabi, ECO): na abordagem de Disfarce, cada guarda vê em você o que espera ver.
- ○ **Vencer sem lutar** (taoísmo clássico, Bento): bônus por missão sem abates; e **esperar** (Heidegger tardio): algumas situações se resolvem esperando em vez de agir.
- ○ **Hospitalidade e negociação com chance** (Kant, Iolanda): quem chega em paz não pode ser atacado sem consequência; a chance de uma negociação aparece na tela.
- ○ **Tela de resultado, uma só com quatro faces:** a **visão do alto** (estoicos, Ferro: a missão vista de cima), o **mapa de escolhas** (o que foi decidido e por quem, o que foi consequência), **plano contra execução** (Clara) e a **partilha** (Marx, Tomás: quem trabalhou e quem lucra).

**8. Combate**
- ✅ Troca de personagem no `Q`, habilidade no `R`, equipamento no `F`.
- ○ **Estamina, aparar e golpe pelas costas** (Dark Souls, só mecânica; Ferro).
- ○ **Escudo pessoal** (Duna, só mecânica): para tiros rápidos; golpe de perto passa.
- ○ **Luta de chefão** em arena, nêmesis em 3 fases.
- ○ **Habilidade do Caio.**

**9. Mundo que lembra**
- ○ **Memória do mundo** (Whitehead, ECO): registros coletáveis (o arquivo da Cisão), falas que citam o que você fez, consequências que voltam missões depois.
- ○ **Cada decisão refaz o que vem depois** (Ibn Arabi, ECO): o mundo não é fixo, é refeito pelas escolhas.
- ○ **Rádio que muda com o mundo** (Hölderlin, Hino): a rádio pirata narra entre os atos o que mudou; quem sobra de pé fica mais forte (virada).
- ○ **Trabalho invisível** (feministas): o drone e os androides que mantêm a nave e as estações aparecem e têm fala.
- ○ **Notícias atrasadas pela luz** (vida real, seção 1.2): o que acontece longe chega horas depois; você decide com informação velha, e o Crasso se aproveita do atraso.
- ○ **Lixo em órbita** (vida real, seção 1.2): destruir uma nave em órbita espalha detritos que fecham uma rota por um tempo.

**10. A Vigília: medidor, nêmesis e propaganda**: um medidor só com várias entradas.
- ○ **Medidor da Vigília** (escala de Kardashev, seção 1.2): sobe com os assaltos que falham, com as promoções do nêmesis, com a **propaganda que ninguém desmente** (hiperstição, Crasso) e com as **escolhas sombrias acumuladas** (as inversões, Schelling); desce com assaltos bem-sucedidos e com o **rádio do Hino desmentindo** a propaganda.
- ○ **Limite do calor** (vida real, seção 1.2): o crescimento de energia num planeta esbarra no calor que sobra; é o motivo físico do enxame e o argumento técnico para discordar do Crasso (o crescimento é escolha, o limite é física).
- ○ **O enxame de Dyson** visível na janela da ponte e a **sombra** que escurece as estações; cada assalto mostra quem paga o custo.
- ○ **A escala da Vagalume:** a nave sobe seus próprios passos pequenos (energia, sistemas), em contraste com a Vigília. (O usuário decidiu que entram as duas: o medidor e a escala da nave.)
- ✅ **Nêmesis com memória** do último encontro.
- ○ **Hierarquia com promoções e disputas** (seção 8); **cada posto herda poderes** do de cima (Proclo, Velasco); **o nêmesis aprende com o que você faz** (Hegel, Velasco): a tática que venceu ele uma vez não vence de novo.

**11. Finais**
- ○ **O que abre cada final está na escada de exigências (6.4)**, que substitui a combinação para isso; medidor da Vigília, % orgânico, `S.postura`, confiança e lealdade, e quanto você soltou seguem mudando o que o epílogo mostra. Finais: **Ascensão**, **Trono**, **Apagão**, **Herança**, **Convivência** (seção 1.2).
- ○ **Epílogo em escalas** (vida real, seção 1.2): o final mostra as consequências em 10 anos, mil anos e um bilhão de anos, uma "visão do alto" no tempo.
- ○ **Bom e ruim em todos os finais, em escada** (decisão do usuário): Ascensão (pior), Trono (2026-12-19), Apagão, Herança, Convivência (melhor, mas com perda); detalhes e epílogos na seção 6.4.
- ○ **Missão final "O Último Corredor"** com papéis (Plotino, Clara), perdas possíveis e a chance de salvar todos.

**12. Mundo e ritmo**
- ✅ A nave se anda, gente andando, conversa ao vivo.
- ○ **Cidade ou ruas** entre missões (Cyberpunk 2077, só mecânica).
- ○ **Caçadas de recompensa e trabalhos curtos** (Cowboy Bebop, só mecânica).
- ○ **Som e trilha:** jazz e blues com sintetizadores lentos.

**Mecânicas novas, aceitas pelo usuário em 2026-12-18** (todas entram; cada uma é face do sistema indicado)
| Sugestão | Lente | Sistema | Como seria |
|---|---|---|---|
| **Crasso prevê você** | Nick Land tardio | A Vigília | Desde o primeiro ato, Crasso manda mensagens prevendo o que você vai fazer. Quando você faz o previsto, a propaganda ganha força; quando faz diferente, ela perde. Vencer Crasso é provar que alguém decidiu |
| **Promessas** | Kant tardio | Conversa | A ECO registra o que você promete; quebrar custa confiança de quem ouviu, mesmo anos depois |
| **Greve** | Marx tardio | Assalto | Missão sem tiro: segurar posições enquanto o Tomás negocia; os androides da mina aderem ou não, conforme sua postura |
| **O que vai para o arquivo** | Whitehead | Finais | No fim, você escolhe o que entra no arquivo da ECO, ou seja, o que a história vai lembrar; pesa no final Herança |
| **Sonhos na nave** | Taoísmo clássico; Blade Runner (só tema) | Corpo | Dormir na nave mostra uma lembrança que pode não ser sua; com o implante de Memória, nem a ECO sabe dizer |
| **Contar a verdade ou a versão útil** | Hölderlin; Kant | A Vigília | Depois do assalto, você escolhe o que o Hino conta: a verdade custa agora, a versão útil ajuda agora e volta contra você depois |

### 6.3 Mecanismos universais [decisão do usuário em 2026-12-18]

Alguns mecanismos nasceram de um personagem, mas valem para **todo mundo**. O usuário começou pela lente de Srinivasan ("vale para todos os romances") e aprovou estender para as relações e para os outros mecanismos abaixo.

| Mecanismo (origem) | Versão universal | Onde passa a valer |
|---|---|---|
| **A pessoa decide** (Srinivasan) | Ninguém é "desbloqueável": a confiança abre a porta, quem decide é a pessoa, pelo que ela valoriza ("Age assim") | Todos os romances, recrutar (o recruta pode dizer não), pedidos na missão, missões de lealdade |
| **"Age assim"** (contrato de cada personagem, 6.1) | Cada ação do jogador recebe etiquetas (poupar, matar, hackear, mentir, prometer, pegar, soltar, partilhar) e cada personagem reage pela tabela da própria lente | Tripulantes, coadjuvantes e vilões: é o **motor de reações** do jogo |
| **O mundo lembra** (Whitehead, ECO) | Todo mundo guarda o que você fez com ele, não só o nêmesis | Tripulação, androides hackeados ou libertados, informantes, a Íris, gente das estações |
| **Soltar** (Eckhart e Schopenhauer) | Todo confronto tem a opção de abrir mão (poupar, não pegar, não se vingar) | Todo inimigo, todo saque, toda conversa com chance de vingança |
| **O espelho** (% orgânico e verificação) | Todo personagem tem % orgânico; ninguém tem certeza absoluta de quem é humano, e a dúvida vale para humanos também | Inimigos, coadjuvantes, tripulação. **Nunca** revelar que o protagonista é artificial |
| **Ânimo como potência** (Spinoza) | Inimigos também têm ânimo: guarda com ânimo baixo se rende ou foge | Combate; liga com "não matar é opção" |
| **Promessas** (Kant) | Todos prometem, não só você; cada um cumpre ou quebra pela própria lente (a Iolanda nunca quebra, o Crasso quebra quando convém) | Conversas, negociações, acordos com vilões |
| **Hiperstição** (Crasso) | O que se diz e ninguém desmente vira verdade | Propaganda da Vigília, a sua reputação, boatos sobre a tripulação, a fama de cada nêmesis |
| **Hospitalidade** (Kant) | Quem chega em paz, ou se rende, não pode ser atacado sem consequência | Todo inimigo rendido, todo visitante na nave |
| **Partilha** (Marx) | Toda recompensa pergunta quem fez o trabalho | Assaltos, caçadas, trabalhos curtos |
| **Visão do alto** (estoicos) | O resumo "o que foi decidido e por quem" aparece depois de todo momento grande | Assaltos, missões de lealdade, conversas decisivas, chefões |
| **Todo ser tem um fundo** (Schelling, 1809) | Cada personagem tem, no contrato, uma linha "Avesso": o que faz quando a vontade própria toma conta (seção 6.1) | Tripulantes, coadjuvantes e vilões |
| **O fundo irrompe sob pressão** (Schelling) | Em condições fixas (ânimo muito baixo, traição, perda de alguém próximo, ou o gatilho da própria história, como a Rosa diante de quem prendeu a irmã), o avesso de um personagem pode irromper uma vez | Missões e conversas, pelo motor de reações |
| **O avesso se integra, não se cura** (Schelling) | A missão de lealdade não apaga o lado escuro; integra, e depois dela o avesso vira força | Todas as missões de lealdade |
| **O mal é inversão** (Schelling) | Toda ação que põe a vontade de alguém acima do grupo (ficar com tudo na partilha, abandonar um colega, trair um acordo) recebe a etiqueta "inversão". As inversões de **qualquer um** (você, tripulação, vilões, facções) alimentam o medidor da Vigília | Motor de reações, medidor da Vigília |
| **Liberdade é poder o mal** (Schelling) | **Regra de design:** toda escolha grande tem uma opção escura que **funciona de verdade**, não é armadilha | Todas as escolhas grandes |
| **A existência vem antes da razão** (Schelling tardio) | Todo plano tem algo que nenhum plano prevê; as previsões do Crasso falham justamente aí | Assaltos (plano contra execução), previsões do Crasso |
| **A boa vida é mistura** (Platão tardio, *Filebo*) | Nada no jogo é puro: todo final, facção e personagem mistura bom e ruim | Finais (seção 6.4), facções |
| **A lei que explica antes de mandar** (Platão tardio, *Leis*) | Toda regra de facção diz por que existe; regra sem explicação é sinal de domínio | Facções, a Vigília |
| **Composição da equipe** (Platão tardio, *Político*: o tecelão; Espinosa, *Ética*: bons e maus encontros) | Um mecanismo com duas faces: duplas **afins** se compõem e ganham força juntas (Espinosa); duplas **opostas** (o corajoso com o cauteloso) só ganham força se alguém as tecer, como a Clara na missão final (Platão); sem isso, atrapalham | Escolha de equipe nos assaltos; papéis da missão final |
| **Você vira o que repete** (Aristóteles, *Ética a Nicômaco*) | A mesma ação repetida vira traço do Caio, com efeito na jogabilidade (poupar dez vezes faz de você alguém que poupa) | Motor de reações; o Caio |
| **O meio-termo** (Aristóteles) | Cada virtude tem um excesso e uma falta; o "Avesso" de cada personagem é o excesso ou a falta da virtude dele | Coluna "Avesso" (seção 6.1) |
| **Três amizades** (Aristóteles: por utilidade, por prazer, por virtude) | A confiança comprada com créditos ou favores não é a mesma que a conquistada; só a de virtude resiste ao avesso e ao final | Laços |
| **Cada um tem um papel no drama** (Plotino tardio) | A qualidade é de quem atua, não do papel; ninguém é mais ou menos pessoa pelo % orgânico | Todos os personagens; créditos finais |
| **Tudo que sai volta** (Proclo, *Elementos de Teologia*) | Permanecer, sair e voltar: estrutura de toda missão de lealdade | Missões de lealdade; o final volta ao começo |
| **Duplo efeito** (Tomás de Aquino tardio) | O jogo separa o que você **quis** do que **aconteceu**; o mapa de escolhas mostra intenção e efeito colateral | Mapa de escolhas, motor de reações |
| **Bem comum** (Tomás de Aquino) | Critério para julgar facções e acordos: quem ganha com isso? | Facções, negociação |
| **Controle por dívida e acesso** (Deleuze tardio, *Post-scriptum sobre as sociedades de controle*, 1990) | "Não está mais preso, está endividado": a Vigília controla por dívida e códigos de acesso, não por muros. A dívida vale para todos (a Vagalume, a irmã da Rosa, os implantes) | A Vigília, Corpo, Assalto |
| **A força da multidão** (Espinosa tardio, *Tratado Político*) | Facções e estações são mais fortes quanto mais gente age junto | Facções, greve, rádio do Hino |
| **O homem livre não pensa na morte** (Espinosa, *Ética* IV) | Tensão de propósito com o Ferro, que pensa nela o tempo todo; a Iara reage a isso | Laços, conversas |
| **Princípio da publicidade** (Kant tardio, *À paz perpétua*) | Um plano que não pode ser tornado público é injusto; expor o plano de uma facção ou do Crasso (pelo rádio do Hino) o enfraquece | A Vigília, hiperstição, rádio |
| **Dizer sim e não à técnica** (Heidegger tardio, *Serenidade*, 1959) | Usar o implante sem depender dele: todo implante pode ser desligado, com custo e ganho | Corpo |
| **Tratar como estoque** (Heidegger tardio, *A questão da técnica*, 1953) | Etiqueta do motor de reações para quem trata gente e coisas só como recurso | Motor de reações |
| **Habitar é cuidar** (Heidegger tardio, *Construir, habitar, pensar*, 1951) | Um lugar vira casa pelo cuidado: a nave fica mais viva quanto mais você cuida dela | A nave, Laços |
| **Tudo se esforça para continuar existindo** (Espinosa, *Ética* III) | Regra de escrita: toda pessoa, facção e IA age pelo que ameaça a própria existência ("o que ameaça ele?") | Todos os personagens e facções |
| **Bom e ruim são sempre para alguém** (Espinosa) | O motor de reações não tem placar moral único: cada ação é boa ou ruim para alguém, pesada pela tabela de cada personagem | Motor de reações |
| **Medo e esperança governam** (Espinosa, prefácio do *Tratado Teológico-Político*) | Quem manda pelo medo e pela esperança mantém as pessoas passivas: assim governa o Crasso, e assim agem os guardas da Vigília | A Vigília, inimigos |
| **Entender a causa liberta da paixão** (Espinosa, *Ética* V) | Descobrir a causa do que se sente tira a força da paixão: mostrar a verdade a um guarda com medo pode desarmá-lo; uma conversa que explica a causa pode impedir o fundo de um tripulante de irromper | Conversa, encontro com androide, o fundo |
| **Ninguém sabe o que pode um corpo** (Espinosa, *Ética* III; retomado por Deleuze) | Nenhum corpo, orgânico ou androide, tem limites definidos de antemão: habilidades se descobrem nos encontros, não por classe fixa | Corpo, combate |
| **Árvore contra rede** (Deleuze e Guattari, *Mil Platôs*: rizoma) | A Vigília é árvore: derrubar um posto enfraquece quem está abaixo. A sua rede de aliados é rizoma, sem centro: perder um aliado não derruba os outros | Nêmesis, facções |
| **Linha de fuga** (Deleuze) | Toda missão tem uma saída que não está no plano; todo controle tem um vazamento | Assaltos, a Vigília |
| **Espaço liso e espaço estriado** (Deleuze e Guattari) | Os Corredores são estriados: rápidos e controlados. Fora deles é liso: livre, lento e perigoso. Toda viagem escolhe entre os dois | Mapa e viagens |
| **Ritornelo** (Deleuze e Guattari: o canto que faz de um lugar uma casa) | Cada personagem tem um hábito ou canção que faz a nave virar território dele; junta com a música do Bento e com "habitar é cuidar" | A nave, Laços |
| **Devir** (Deleuze) | Mudar não é imitar: o humano que vira máquina e o androide que vira gente estão em devir, e ninguém volta ao ponto de partida; todo arco de personagem termina em outro lugar | Espelho, arcos |
| **"Divíduo"** (Deleuze, *Post-scriptum*, 1990) | Na sociedade de controle a pessoa vira dados: a Vigília enxerga todos como perfis; a verificação por empatia da Dalva é o oposto | Encontro com androide, a Vigília |
| **Nomes contra códigos** (Heidegger tardio, *A questão da técnica*: estoque tem número de série) | Você pode dar nome a um androide libertado, a um drone ou a uma nave; quem tem nome deixa de ser estoque, e os outros reagem a ele como alguém | Encontro com androide, a nave, motor de reações, créditos |
| **Coisas que reúnem** (Heidegger tardio, *A Coisa*, 1950) | Objetos com história (a mesa da nave, uma caneca, um presente feito à mão) reúnem a tripulação; mercadoria comprada não reúne. **O presente com história vale mais do que o caro** | Laços, presentes, a nave |
| **Rápido não é perto** (Heidegger tardio, *A Coisa*) | Conversar em pessoa vale mais confiança do que pelo rádio, por mais rápido que o rádio seja; junta com o atraso da luz | Conversa, Laços |
| **Pensar que calcula e pensar que medita** (Heidegger tardio, *Serenidade*, 1955) | Alguns problemas se resolvem com cálculo (plano, números); outros só com atenção e paciência (verificação por empatia, conversa difícil), e neles o cálculo falha | Assaltos, verificação, conversas |
| **Esperar sem esperar nada** (Heidegger tardio, *Serenidade*; junto com o "vencer sem lutar" do taoísmo clássico, que o próprio Heidegger tentou traduzir em 1946) | Algumas situações se resolvem esperando em vez de agir | Assaltos (Bento), conversas |
| **Toda revelação esconde algo** (Heidegger tardio: a verdade como desvelamento) | Cada descoberta mostra uma parte e esconde outra; o arquivo da Cisão nunca se revela inteiro; nenhuma informação é total | Mundo que lembra, o arquivo, nêmesis |

**Ficam restritos** (perdem a força se aparecerem sempre):
- **A 4ª resposta** (Nagarjuna): rara, só nas perguntas grandes.
- **As previsões do Crasso:** poucas, para assustar quando acertam.
- **As cenas de romance:** a regra é universal, mas as cenas são de poucos personagens, **só mulheres humanas** (Rosa, Iara e Clara).
- **Os santuários:** lugares escolhidos, não espalhados.

**No código:** os dois primeiros ("a pessoa decide" e "Age assim") viram **dados**: etiquetas nas ações e uma tabela de reações por personagem, no lugar das reações escritas à mão de hoje (`ECO_CORPO`, `ROSA_CORPO`, `NOS_F.espelho`). Personagem novo passa a ser uma linha de dados. Construir logo depois de quebrar `demo.html` em arquivos.

### 6.3b Aplicação das lentes de Heidegger tardio e de Nietzsche tardio [decisão do usuário em 2026-12-19]

**Heidegger tardio: nos personagens** (traços que se somam ao "Age assim"; a lente é a da técnica, da coisa e do habitar)
| Personagem | Como o conceito aparece |
|---|---|
| **Ferro** | Na missão de lealdade descobre o **número de série** que tinha na Vigília; "Ferro" é o nome que a tripulação deu a ele (nomes contra códigos), e no fim da missão ele escolhe o próprio: **Aço** (abaixo), e a escola dele dá nome aos androides que despertam. Arco de encarar a morte a **habitar**: se busca as peças, vive e mora na nave; se aceita o fim, morre em casa |
| **ECO** | Toda revelação esconde algo: entrega o arquivo da Cisão em partes e sabe que nunca terá tudo |
| **Rosa** | Rápido não é perto: as conversas importantes com ela são **só em pessoa**, nunca pelo rádio; a coisa que a reúne pode ser algo da irmã, como uma carta |
| **Tomás** | Coisas que reúnem: conserta em vez de comprar; a mesa da nave pode ser obra dele |
| **Bento** | Esperar e pensar que medita, e esperar sem esperar nada (a palavra de Heidegger para serenidade, *Gelassenheit*, vem de Eckhart, outra lente dele); a horta é o jeito dele de habitar |
| **Iara** | Contraponto: nômade, não habita nem guarda coisas; o arco dela termina achando casa ou seguindo |
| **Irmã Dalva** | Pensar que medita: a verificação por empatia é o oposto do teste por números |
| **Clara** | Pensar que calcula: o avesso dela (impor o plano) é o cálculo em excesso; o arco ensina a parar e perceber |
| **Hino** | O rádio diz os **nomes** dos mortos, não os números |
| **Crasso** | A técnica feita pessoa: chama todo mundo por código e perfil; tudo é estoque. O avesso dele (o medo da morte) é o que a técnica esconde |
| **Velasco** | Chama os subordinados pelo posto, nunca pelo nome |

**Heidegger tardio: em momentos de jogo**
- **Dar nome** ao libertar um androide (ou a um drone, ou à nave): quem tem nome volta na história e a tripulação reage a ele como alguém; a propaganda do Crasso continua chamando-o pelo código.
- **A estante da nave:** coisas trazidas das missões ficam na nave e a deixam mais viva; um presente feito à mão rende mais confiança do que um caro.
- **Em pessoa contra rádio:** a mesma conversa rende mais confiança em pessoa.
- **Esperar como escolha:** nas escolhas com tempo, deixar o tempo acabar em silêncio é uma resposta, às vezes a melhor; no assalto, esperar revela a rota de um guarda.
- **Calcular contra meditar:** na verificação de androide, os números da Ótica não bastam; é preciso conversar e prestar atenção.
- **Revelar esconde:** descobrir uma fraqueza do nêmesis mostra também uma força nova dele.
- **Sim e não à técnica:** todo implante pode ser desligado, com custo e com ganho (o pedaço continua em você: o % orgânico não volta).

**Heidegger tardio: nos finais**
| Final | Como aparece |
|---|---|
| Ascensão | A técnica completa: nos mil anos as mentes são processos sem nome. **O bom:** os nomes que você deu sobrevivem nos créditos e no arquivo |
| Apagão | Sem energia, o rádio cala e as pessoas voltam a se visitar: ficam mais pobres e mais perto. Esse é o bom |
| Herança | Os androides que você nomeou carregam as histórias; a escola do Ferro ensina a habitar |
| Convivência | É **habitar**: no jantar dos 10 anos aparecem a estante de coisas e a mesa que reúne todos, e o Ferro está em casa |
| Um bilhão de anos | A última imagem não mostra tudo, porque toda revelação esconde algo |

**Nietzsche tardio** (obras de 1882 a 1888: *A Gaia Ciência* §341, o eterno retorno; *Assim Falou Zaratustra*; *Além do Bem e do Mal*; *Genealogia da Moral*; *Crepúsculo dos Ídolos*; *Ecce Homo*). Antes estava só na Íris e na face "nada se desfaz" do Voltar; agora é lente universal.
| Mecanismo (obra) | Versão universal | Onde |
|---|---|---|
| **O eterno retorno como teste** (*A Gaia Ciência* §341) | Depois de cada momento grande, a pergunta **"Faria tudo de novo?"**: Sim ou Não, guardada, **sem nota** e sem efeito numérico; a ECO e o Hino a citam depois | Resultado do assalto, missões de lealdade, finais |
| **Amor fati contra ressentimento** (*Genealogia da Moral*, *Ecce Homo*) | Etiqueta do motor de reações: **afirmar** o que aconteceu contra **reagir com rancor**. O nêmesis com rancor é ressentimento; a Íris nunca o tem; o Ferro vai de um ao outro | Motor de reações, nêmesis, Íris, Ferro |
| **Perspectivismo** (*Genealogia da Moral*, III.12) | A visão do alto mostra a **mesma missão contada por personagens diferentes**; liga com a virada de ponto de vista do ato 3 | Resultado, ato 3 |
| **Torna-te quem tu és** (*Ecce Homo*) | Os arcos e o Caio, que parte de uma lente e muda: você se torna quem é pelas escolhas | Arcos, o Caio |
| **O que não me mata me fortalece** (*Crepúsculo dos Ídolos*) | Quem sobrevive a um quase-fim ou à irrupção do próprio avesso ganha um traço; funde com a **virada** do Hino (quem sobra de pé fica mais forte) | Missão final, Hino |

- **Personagens:** Íris (já: volta sempre e ama cada derrota); Iara (o Nietzsche lido por Deleuze: afirmar); Rosa (raiva justa que age contra ressentimento que só reage); Ferro (amor fati lido junto de Heidegger); Crasso (o niilismo, em que nada vale nada).
- **Finais:** **"Faria tudo de novo?"** nos créditos; na Ascensão o ruim ganha a imagem do **"último homem"** (conforto sem desejo, ninguém quer nada); a Convivência e a Herança **criam valores novos** em vez de herdar os da Vigília.
- **Cuidados:** *A Vontade de Poder* é compilação póstuma montada pela irmã e **não** é citada como livro dele; a apropriação nazista e o "super-homem" racial ficam **fora**; o próprio Nietzsche rejeitava o antissemitismo; "Além do bem e do mal" não é "vale tudo", e o jogo não o lê assim. **Sobreposições resolvidas:** "nada se desfaz" (Voltar) e o eterno retorno são a mesma face: a pergunta "faria de novo?" é a tela dessa face.

### 6.3c Damáscio tardio [decisão do usuário em 2026-12-19]

**Quem é (de memória; conferir nas obras antes de atribuir qualquer frase):** Damáscio foi o último diretor da Academia de Atenas. A Academia foi fechada em 529; ele e outros foram para a Pérsia e voltaram por volta de 532, com garantia de segurança em tratado, e a Academia não reabriu. A obra central é *Dúvidas e soluções sobre os primeiros princípios* (método da **aporia**: levantar as objeções contra cada resposta, inclusive as de Proclo, e só então propor soluções provisórias). A tese forte é o **Inefável**, anterior até ao Uno; dizer "indizível" já é dizer algo. A crítica interna a Proclo: a hierarquia das emanações não explica o próprio topo. Sobrevivem em fragmentos a *Vida de Isidoro* e comentários a Platão.

**Onde já havia algo parecido (juntar, não criar sistema novo):** o avesso (Schelling), Eckhart (renúncia), taoísmo tardio ("o que se diz não é"), Bento (Nagarjuna: nem isto nem aquilo), Clara (plano ideal contra execução), Velasco (hierarquia como ordem do mundo).

| Mecanismo (obra) | Versão universal | Onde |
|---|---|---|
| **Aporia antes da escolha** (*Dúvidas e soluções*) | Nas decisões grandes (partilha, clemência, renúncia, diário), o jogo mostra **o que pesa contra cada opção** antes de você escolher, sem recomendar nenhuma. Dá para pedir a objeção à Clara ou à ECO. Face do sistema **Conversa** | Decisões grandes, Clara, ECO |
| **Lacuna honesta** (o Inefável) | O relato admite onde não sabe e **deixa o buraco**: a ECO e as perspectivas deixam um espaço sem etiqueta ("falta um pedaço; ninguém viu o que houve dentro do cofre"). **Funde** o Inefável dele com o avesso, Eckhart, taoísmo e Bento: uma regra só ("o que importa não se diz") em vez de uma quinta lente | Visão do alto, ECO, avesso, finais |
| **O topo do sistema falha** (a crítica a Proclo) | Toda hierarquia depende de algo que ela mesma não nomeia. Na Vigília o Crasso acha que é o topo, e o Velasco só vê ordem; a Prima, presa embaixo, é o que ninguém na hierarquia sabe dizer | Hierarquia (seção 8), Crasso, Velasco, Prima |
| **O que se leva quando fecham a casa** (529) | Quando a nave ou a base é perdida, você escolhe **o que salvar** (coisas da estante da nave, pessoas, arquivo da ECO); o resto fica. Liga com a estante do Heidegger e com o **Soltar**. Só a estrutura vale: uma casa de pensamento fechada por um poder, e o exílio; sem alegoria de perseguição religiosa | Perda da nave, **Soltar**, estante |

- **Personagens:** a **Clara** é a casa da lente (cadeia Plotino → Proclo → Damáscio: ela sobe ao Uno, o Velasco desce a hierarquia, e a dúvida dela é a que fala do topo). "Age assim": pede a objeção mais forte contra o próprio plano antes de agir. Avesso: fecha a objeção à força e declara o plano perfeito. O Crasso e o Velasco levam a falha do topo; a ECO leva a lacuna honesta.
- **Mecânicas:** as dúvidas antes da escolha (Conversa); a lacuna no diário e nas perspectivas (Visão do alto); o "o que salvar" (Soltar).
- **Finais:** **Ascensão:** o sistema roda e **não há ninguém no topo** (o Crasso vence o que ele mesmo não nomeia). **Herança:** a escola reaberta no exílio, com o que foi salvo. **Convivência:** a pergunta final fica sem resposta e isso é aceito. **Um bilhão de anos:** o que nunca foi dito continua não dito.
- **Cuidados:** conferir as datas (529, 532), o número de exilados e o nome exato do tratado; conferir o que a obra diz do Inefável antes de citar; não ligar o fechamento da Academia a nenhuma religião de hoje; nenhum autor é citado dentro do jogo.
- **Candidato para a demo:** uma 4ª voz em "Como cada um viu" (a ECO com lacuna). **Fica para depois do sim do usuário.**

### 6.4 Finais: bom e ruim em todos, em escada [decisão do usuário em 2026-12-18]

> Estes são os finais do **Caio**, no fim da era 2. A era 3 vem depois deles e não os troca (seção 2.3).

**Ideia do usuário:** todo final tem **algo bom e algo ruim**, em escada. O final do vilão é o pior, mas tem algo bom; o melhor final tem algo ruim. A escada mede **o que acontece com as pessoas** (luz, vidas, liberdade), não o estilo do jogador. Isso cumpre o "dar saída" da seção 1.2 sem virar utopia.

| # | Final | O ruim | O bom |
|---|---|---|---|
| 1 (pior) | **Ascensão** (o Crasso vence; a Vigília chega ao tipo II e todos migram) | A humanidade orgânica acaba; ninguém sabe se quem migrou ainda é "alguém"; a Vigília fica sem rival | Quem migrou não sente mais fome nem dor e está em paz; é o final que melhor sobrevive ao Sol; se você cuidou da tripulação, alguém que você amou continua com você, à sua maneira |
| 2 | **Trono** (você derruba o Crasso e fica com o que era dele; decisão do usuário em 2026-12-19, estrutura inspirada no fim de Duna) | Para segurar o enxame e as facções você precisa **prever e controlar todos**: vira o que combatia, com o modelo que prevê pessoas na mão. A tripulação reage pelo Avesso de cada um (a Rosa vai embora, a Iara some com a rede, o Ferro fica sem saber se por lealdade ou por medo) | Ninguém é forçado a migrar, o Sol não é tomado de uma vez e a espécie sobrevive; você usa o poder para **espalhar a humanidade em mil centros**, para que nenhum modelo, nem o seu, consiga prever todos de novo |
| 3 | **Apagão** (você segura o enxame) | Fome e frio nas estações; planetas definham; para uma parte das pessoas, você é a causa disso | A Vigília cai; ninguém é dono da energia; as estrelas voltam ao céu; a civilização fica menor, mas livre |
| 4 | **Herança** (os androides continuam) | A humanidade orgânica se apaga aos poucos, sem violência, numa última geração | Os androides são livres, contam as histórias humanas e cuidam dos últimos humanos como pais de quem se orgulham |
| 5 (melhor) | **Convivência** (a humanidade muda e continua; o mais difícil) | **Quem escolheu migrar foi embora para sempre:** famílias divididas, e nos mil anos os migrados estão "do outro lado", sem contato (a pessoa decide, e você não pôde impedir). **Só se abre com a clareira** (abaixo). **Só se abre com a Prima livre** (libertar a primeira IA é um risco; mantê-la presa fecha este final) | Luz para todos (o enxame dividido); a tripulação em casa; gente de todos os tipos junto; partir, no futuro distante, é decidido em conjunto |

A ordem entre Apagão e Herança pode ser trocada; o Apagão ficou abaixo porque tem sofrimento e colapso, e a Herança termina com cuidado.

**Belos e trágicos** [decisão do usuário em 2026-12-19]

Todos os finais são **belos e trágicos**: o pior é mais trágico do que belo, o melhor é mais belo do que trágico. Esta é a régua das cenas; "o ruim" e "o bom" da tabela acima dizem o conteúdo, e cada final tem **uma imagem que é as duas coisas ao mesmo tempo**.

| Final | Peso | A imagem |
|---|---|---|
| 1. Ascensão | quase só trágico | Cápua-4 com todas as luzes acesas e ninguém andando. O seu nome continua riscado na parede, sem ninguém para ler |
| 2. Trono | mais trágico que belo | Da ponte, você vê as mil luzes que espalhou pelo céu, e nenhuma delas quer falar com você |
| 3. Apagão | meio a meio | Com as luzes apagadas, uma criança vê estrelas pela primeira vez, da janela de uma enfermaria lotada |
| 4. Herança | mais belo que trágico | O último humano adormece ouvindo um androide contar uma história, e o androide termina de contar mesmo assim |
| 5. Convivência | quase só belo | Jantar na Vagalume, com as luzes de volta, e alguém põe um prato a mais para quem migrou |

- **Nenhum final é puro:** até o pior tem uma coisa que dá vontade de guardar, e até o melhor deixa algo que não se conserta.
- **A tragédia vem de uma escolha**, do jogador ou de alguém, e não de um castigo.
- **Mostrar, sem explicar:** ninguém na cena diz o que sentir.

**A escada de exigências: quanto melhor o final, mais difícil** [decisão do usuário em 2026-12-19]

| Final | O que exige | Dificuldade |
|---|---|---|
| Ascensão | Nada: é o que acontece se ninguém parar o enxame (inclusive se o Caio fugir e o Ferro não for leal) | nenhuma |
| Trono | Vencer o Crasso e pegar o enxame | baixa |
| Apagão | Vencer o Crasso e segurar o enxame sem ficar com ele | média |
| Herança | Vencer o Crasso e ter o Ferro leal, para os androides continuarem | o destino comum de quem cuidou |
| **Convivência** | Tudo o que está abaixo, junto | a maior |

**Para a Convivência, todas:**
1. Vencer o Crasso.
2. Praticar os seis cuidados ao longo do jogo: dar nomes, poupar quem pede, cuidar da nave como casa e saber esperar (pelo menos três vezes cada); deixar um núcleo no cofre e **recusar um implante oferecido** (ao menos uma vez cada).
3. Cumprir a missão de lealdade dos cinco da nave (Rosa, Aço, Tomás, Iara e Clara).
4. **Os cinco sobreviverem** à missão final.
5. **Libertar a Prima** no Último Corredor, correndo o risco (decisão de 2026-12-19).
6. No último momento, soltar o enxame e esperar, sem saber se vai dar certo.

- **A dificuldade vem de constância**, não de pontaria nem de sorte: o último ato não conserta o que não foi feito antes. A tripulação dá sinais pelo caminho sem explicar a regra, para não virar segredo escondido.
- **O que não entra:** o % orgânico e a opinião sobre os androides não trancam nenhum final (exigir um lado quebraria o espelho); eles mudam o epílogo. Recusar um implante é um gesto, não a exigência de ficar orgânico: quem tem outros implantes também chega à Convivência.

**A aliança com o Crasso** [decisão do usuário em 2026-12-19]: é um **caminho dentro da Ascensão**, não um sexto final. O mundo é o mesmo, mas o Caio **escolhe** ficar com o Crasso em vez de perder para ele (o parceiro de adolescência, 2.3). Falta decidir a oferta, o momento e o que se joga como Crasso.

**O Trono** [decisão do usuário em 2026-12-19]: é o **Caio virando o novo Crasso** (a proposta de Attack on Titan que tinha ficado de fora na seção 2.1 entra aqui, como final). Fica **acima da Ascensão** porque a humanidade orgânica continua, e **abaixo do Apagão** porque alguém continua dono de tudo, e esse alguém é você.
- **Como se chega:** você vence o Crasso, mas fica com o enxame, a Vigília e o **modelo que prevê as pessoas** (o mesmo "???" que hoje adivinha a sua abordagem na demo) e decide usá-los para impedir a Ascensão. Caminho provável na combinação da seção 6.2: muitas inversões suas (ficar com tudo, desligar quem pede) com o Crasso derrotado.
- **Do fim de Duna, só a estrutura:** a vitória que vira tragédia (ganhar é o começo do problema); ver as consequências e não conseguir desviar; o herói como perigo (Frank Herbert dizia que o livro era um aviso contra líderes carismáticos); o domínio longo usado para espalhar a humanidade, para que ninguém a controle de novo. **Não copiar:** especiaria, vermes, deserto, profecia mística, nomes de casas e povos, o "Caminho" e a guerra santa em nome do herói. **No Deriva a previsão é cálculo, não visão.**
- **Por que combina:** o Crasso prevê você e o fim é tornar a humanidade **imprevisível** (a liberdade que nenhum sistema prevê, a lente da Prima); a rede sem centro é a da Iara; a sociedade de controle é a do Deleuze. É o espelho do Caio com o Crasso levado até o fim.

**Duas camadas de gradação**
- **O final define o mundo** (a escada acima), pela combinação da seção 6.2, "Finais".
- **As suas escolhas movem o bom e o ruim dentro dele:** quem da tripulação sobreviveu à missão final (na Convivência, só os que entraram depois podem faltar), o romance, o que foi para o arquivo da ECO, o destino da Prima. Uma Ascensão com a tripulação bem cuidada dói menos; uma Convivência com perdas na missão final dói mais. Os 10 anos do epílogo podem ser calorosos em qualquer final se você cuidou da sua gente.

**Epílogo em escalas** (seção 1.2)
- **Mesmo enquadramento nos três tempos:** a vista da órbita de Cápua-4, onde o jogo começa; muda só o que aparece nela.
- **Narração por escala:** 10 anos, o rádio do Hino (ou quem sobrou, se ele morreu); mil anos, um trecho do arquivo da ECO que você escolheu guardar; um bilhão de anos, sem voz, só a imagem e uma linha de texto.
- **O que cada escala mostra:** os 10 anos mostram as **pessoas** (sobreviventes, romance, o destino do Crasso, da Iolanda e dos outros); os mil anos mostram o **mundo** (medidor da Vigília, postura sobre os androides, o arquivo); o bilhão de anos mostra **o Sol**.
- **O Sol do bilhão de anos é o mesmo em todos os finais** (10% mais brilhante, oceanos da Terra secando): o ruim do futuro distante é igual para todos; o bom é quem está lá para encarar e como decide.
- **O seu % orgânico decide se o Caio aparece nos mil anos:** com pouco orgânico, você ainda está lá, talvez como uma das inteligências; com muito, você é uma lembrança no arquivo. Não é prêmio nem castigo.


**A clareira: o coração da Convivência** [ideia do usuário, registrada em 2026-12-19]

A frase "só um deus ainda pode nos salvar" (Heidegger, entrevista à *Der Spiegel*, feita em 1966 e publicada em 1976), no sentido heideggeriano: o deus não é o de uma religião, não se deixa chamar nem comandar; a nós cabe **preparar a abertura** para que ele apareça, ou não; e **salvar não é consertar, é deixar cada coisa voltar a ser o que é**. O "último deus" que só acena e passa vem das *Contribuições à Filosofia* (1936 a 1938, publicadas em 1989).

- **A cena:** no fim do Último Corredor não resta nada a fazer e nenhum plano fecha, nem o da Clara. O jogador tem **três gestos** (tabela abaixo). Se **solta e espera**, com o preparo feito, os coletores se abrem e Cápua-4 vê o Sol inteiro pela primeira vez em gerações: uma **clareira** no lugar exato onde caiu a sombra da infância.
- **Nunca há deus em cena** (nem rosto nem voz), e ele **não é a Prima** nem o enxame: um deus feito de máquina seria a própria técnica de que se quer escapar. Perguntada, a Prima responde: "Não fui eu."
- **Os três gestos do último momento** [decisão do usuário em 2026-12-19]:

| Gesto | Final |
|---|---|
| Pegar o enxame | **Trono** |
| Travar o enxame | **Apagão** |
| Soltar e esperar, com o preparo completo | **Convivência** |
| Soltar e esperar, sem o preparo | Ninguém vem: os androides assumem (**Herança**) se o Ferro for leal; senão o enxame para (**Apagão**) |

  "Preparo completo" é tudo o que a escada de exigências pede. A **Ascensão** fica para quem não chega a esse momento vencendo: o Crasso vence.

**A clareira como *Ereignis*** [decisão do usuário em 2026-12-19]

Leitura pelo Heidegger tardio (*Contribuições à Filosofia*, 1936 a 1938; *Tempo e Ser*, 1962): o *Ereignis*, **acontecimento apropriador**, é o acontecer em que o ser humano e o ser passam a pertencer um ao outro; ninguém o provoca, só se prepara e se espera. Nem a palavra nem o autor aparecem no jogo; as referências são de memória, a conferir.

| Traço | O que quer dizer | No jogo |
|---|---|---|
| Apropriação | Passar a pertencer um ao outro | Ninguém é dono da luz, e todos cuidam dela |
| Desapropriação (*Enteignis*) | O que se dá também se retira | O jogador perde o controle no instante em que tudo se abre |
| Dá-se (*es gibt*) | Acontece sem autor por trás | "Quem abriu?" "Abriu." |

- **O enxame vira, não é destruído:** a técnica é como o negativo fotográfico do *Ereignis* (as duas ligam o humano ao mundo, uma tratando tudo como estoque, a outra como pertencimento).
- **Cuidado em conjunto:** depois da clareira, o enxame é mantido pela federação, por humanos e androides, e **nenhum lado consegue operá-lo sozinho**.
- **O preparo nunca aparece como causa:** a regra fica no código; ninguém diz "conseguimos porque fizemos tudo", e os personagens discordam sobre o que houve.

**A cena, passo a passo**
1. O Crasso cai. A tela oferece **pegar** ou **travar** o enxame; os dois pedem **segurar** a tecla por 3 segundos.
2. O jogador não aperta nada. **Esperar não é um botão.**
3. A interface some peça por peça: a mira, a vida, a troca de personagem e, por último, o **contador de ar**, a primeira coisa que apareceu quando o Caio ganhou o controle, aos 9 anos.
4. Silêncio longo, sem música. A tripulação está ali e ninguém fala.
5. A luz entra devagar pela parede de Cápua-4 e ilumina o nome riscado.
6. O controle volta, diferente: dá para andar e olhar, mas **não há arma**.

**A espera literal, com segunda chance**

| O que o jogador faz | O que acontece |
|---|---|
| Não toca em nada por uns 40 segundos | A clareira vem |
| Segura pegar ou travar | Trono ou Apagão |
| Toca em algo pela primeira vez | A interface volta por um instante, quem tem mais confiança no Caio **senta ao lado dele**, sem falar, e a contagem recomeça |
| Toca pela segunda vez | A clareira não vem: os androides assumem (**Herança**) se o Aço for leal; senão, **Apagão** |

- **Olhar em volta não conta** como tocar (mouse ou dedo); andar, atirar e apertar teclas contam.
- **Pausar ou sair da janela** congela a contagem.
- **Sem o preparo**, nada vem depois da espera, e o jogo segue para a Herança ou o Apagão.
- Se quem senta for o Aço, que conta os próprios passos, ele para de contar.

**A Convivência que as lentes tardias aceitariam** [decisão do usuário em 2026-12-19]

As lentes discordam entre si; o final dá a cada uma o que ela precisa **sem deixar nenhuma ter a última palavra** ("ninguém desempata").

1. **A mesa discute:** no jantar final, a Rosa e a Irmã Dalva ainda brigam, e há risada alta (Nietzsche, Espinosa).
2. **A primeira lei** da federação é votada, com os motivos escritos e nenhuma cláusula escondida para uma guerra futura (Platão, Kant).
3. **A Prima sai livre:** passa a ser exigência deste final (Schelling, Kant).
4. **Dívidas e códigos de acesso começam a se apagar** naquela noite e levam anos de disputa (Deleuze; ver "finais mais realistas").
5. **O risco continua:** alguns recusam a paz, e a Íris volta a desafiar o Caio (Schelling, Nietzsche).

**A Ascensão como o avesso da Convivência** [decisão do usuário em 2026-12-19]

| Na Convivência | Na Ascensão |
|---|---|
| A mesa discute | Todos concordam, o tempo todo |
| Lei votada, com os motivos | "Aceito os termos", sem ler |
| A Prima sai livre | A Prima é dissolvida no enxame |
| Dívidas e códigos apagados | A dívida é quitada **em troca de você** |
| O risco continua | Nada mais pode acontecer |

O golpe mais cruel: o Caio consegue **o que quer desde os 9 anos**, não dever nada a ninguém.

**O que cada lente não perdoaria** (leituras de memória, a conferir): Platão, prazer sem pensamento, a vida de um molusco (*Filebo*); Plotino, uma peça em que ninguém faz o próprio papel; Proclo, tudo sai e nada volta; Damáscio, um sistema que diz ter explicado tudo; Tomás de Aquino, a cópia da mente passar pela pessoa ("minha alma não sou eu", comentário a 1 Coríntios); Kant, gente só como meio, numa paz de cemitério; Schelling, nenhuma liberdade, nem para o bem nem para o mal; Heidegger, até as mentes viram estoque; Espinosa, gente lutando pela servidão como se fosse salvação (prefácio do *Tratado Teológico-Político*); Nietzsche, o último homem; Deleuze, o controle perfeito, sem muros.

**Duas cenas que carregam isso**
- **A fila:** as pessoas entram sorrindo para quitar dívidas, sob um letreiro em que se lê **"Paz Perpétua"** (a piada com que Kant abre *À paz perpétua*: um letreiro de estalagem com um cemitério pintado).
- **A voz:** o jogador ouve quem amava dizer exatamente o que sempre quis ouvir, e é assim que sabe que não é a pessoa.

- **A raiva vem da cena, sem discurso,** e o jogo **não despreza quem aceitou**: quem estava endividado e com frio tinha bons motivos. O desprezo é pelo sistema que fez dessa a única saída.
- **O que prepara a abertura** (não é sorte nem milagre de última hora): dar nomes, poupar quem pede, cuidar da nave como casa (habitar), saber esperar, saber deixar um núcleo no cofre e saber recusar um implante (quanto de cada: escada de exigências, acima). **Sem preparação o momento não vem**, a Convivência não se abre e o final cai nos outros caminhos. Se a regra da memória da Prima (candidata) for aprovada, ela entra como **parte** da preparação, não como a chave sozinha.
- **Ninguém desempata:** Dalva diz que foi Deus; Iara, que foi acaso e o acaso basta; Bento não diz nada e volta para a horta; o Hino dá a notícia sem explicar. Como na pergunta sobre o androide, o jogo não responde.
- **A perda continua:** a clareira **não traz de volta quem migrou**. A escolha sobre a Prima segue com o jogador, mas só libertá-la abre a Convivência.
- **O círculo:** o jogo começa com uma sombra, em que o jogador **ganha** o controle, e termina com uma clareira, em que ele o **solta**.
- **Cuidados:** do autor entra só o conceito, sem nome nem citação dentro do jogo (regra das ideologias odiosas, seção 1.4: a mesma entrevista trata do envolvimento dele com o nazismo); a cena não pode parecer quebra-cabeça escondido nem castigo; frase e sentido citados de memória, a conferir.

**A estrutura do final com as lentes tardias** [decisão do usuário em 2026-12-19]
1. **O Último Corredor:** um **imprevisto que nenhum plano previu** (Schelling tardio), plantado pelas suas escolhas: é a escolha sobre a Prima. A Clara **junta os opostos** nos papéis (Platão, *Político*).
2. **10 anos:** a **vida inteira** de cada tripulante é julgada, não só a última missão ("não diga que alguém foi feliz antes do fim", Aristóteles), e aparece também **uma vida qualquer, sem nome**, não só os heróis (Deleuze, *A imanência: uma vida*).
3. **Mil anos:** o mundo. Na Convivência, uma **federação** de colônias e estações, não um dono único (Kant), com **as dívidas perdoadas** (Deleuze); na Ascensão, o **controle completo** (Deleuze) e a **técnica completa**: tudo vira estoque, até as mentes (Heidegger). A Convivência é **habitar**, uma casa e não uma conquista (Heidegger), e é a **"cidade possível"**, a segunda melhor, não a ideal (Platão, *Leis*). No Apagão, a civilização recomeça depois da catástrofe, como os dilúvios do *Timeu*.
4. **O sinal histórico** (Kant, *O Conflito das Faculdades*): as estações assistem ao seu último ato com entusiasmo; isso mostra do que a humanidade é capaz, até na Ascensão.
5. **Um bilhão de anos:** **silêncio** depois de todo o conhecimento (Tomás de Aquino, que em 1273 parou de escrever dizendo que tudo parecia palha) e **o mesmo enquadramento do começo**, a Vagalume em Cápua-4 (Proclo: tudo que sai volta). Em todos os finais algo persiste: nada é aniquilado (Aquino).
6. **Créditos:** o **elenco do drama**, com o papel que cada um fez, inclusive os vilões (Plotino tardio), **o nome de todo androide e drone que você nomeou**, o oposto do estoque (Heidegger tardio), e uma frase em todos os finais: **"o que foi, foi para sempre"** (Espinosa, *Ética* V).

**A Herança é o destino de quem tentou fazer tudo certo** [decisão do usuário em 2026-12-19]

Quem cuidou das pessoas, mas esqueceu algum cuidado, deixou a Prima presa ou perdeu alguém chega à Herança. Pegar e travar o enxame só acontecem **de propósito** (segurando o botão). A missão de lealdade do Aço, que a Herança exige, **aparece cedo, não passa despercebida e é fácil de cumprir para quem o trata bem**. A Convivência segue como o final mais difícil.

**Na Herança o namoro dá certo com qualquer uma das três:** ficam juntos até o fim, e os implantes do Caio só decidem como o tempo passa (substitui a diferença que só a Rosa tinha).

| Com | Poucos implantes: os dois envelhecem | Muitos implantes: só ela envelhece |
|---|---|---|
| Rosa | Ficam velhos juntos na cabine, e ela ainda xinga o painel | Ele pilota para ela quando as mãos dela já não dão |
| Iara | Viajam juntos, cada vez mais devagar, até ela escolher um lugar para sentar | Ela viaja com ele enquanto pode; depois é ele quem sempre volta para ela |
| Clara | Envelhecem na casa que ela desenhou | Ela muda a casa conforme o corpo pede, e ele carrega o que ela já não carrega |

**Filhos** (o número depende da mãe e eles voltam na era 3, ver 2.3; **só existem se houve romance**; só no epílogo, sem mecânica, e por escolha dos dois: ela pode não querer). Sem romance, ou sem filhos, a criança da Convivência que risca o nome é outra, de Cápua-4, e o último humano da Herança é outra pessoa.

| Final | Filhos |
|---|---|
| Ascensão | Ninguém nasce dentro do enxame. Se o Caio fugiu, nascem fora dele, com o enxame chegando (2.3) |
| Trono | Uma criança que cresce sabendo que o pai é chamado de tirano |
| Apagão | Nasce no frio, e é a primeira da família a crescer vendo estrelas |
| Herança | Uma filha que pode ser **o último humano**: muitos anos depois, adormece ouvindo o **Peri** contar uma história |
| Convivência | A criança que risca o nome ao lado do do Caio |

**Finais mais realistas** [decisão do usuário em 2026-12-19; os cinco finais e os três gestos não mudam, só o que vem depois]

1. **O gesto abre, não resolve:** aos 10 anos a Convivência ainda está em disputa (há greve, lei revogada e alguém querendo o enxame de volta).
2. **Desigual:** cada final mostra três lugares (Cápua-4, a estação do Tomás e uma colônia distante), e um deles vai pior.
3. **Lento:** nada muda na mesma noite; a dívida é perdoada depois de anos de briga.
4. **Pode voltar atrás:** aos mil anos, uma frase mostra que alguém tentou refazer o enxame.
5. **Tecnologia incerta:** o enxame está só em parte pronto e leva gerações, e nunca se confirma se quem migrou é alguém.
6. **Os pequenos cuidados pesam:** o que o jogador fez várias vezes muda detalhes do epílogo, mesmo nos finais ruins.

**O destino de cada companheiro em cada final** [aprovado pelo usuário em 2026-12-19]

Supõe que todos sobreviveram ao Último Corredor; quem morreu, a lealdade de cada um e o romance com a Rosa ou a Iara mudam os detalhes.

| | Ascensão | Trono | Apagão | Herança | Convivência |
|---|---|---|---|---|---|
| **Rosa** | Migra de mãos dadas com a irmã, e você não sabe se ainda é ela | Vai embora, e o painel da nave fica sem quem o xingue | Leva socorro entre estações escuras, e às vezes chega tarde | Pilota até envelhecer, e ensina a última rota a um androide | A irmã sai livre; ela segue pilotando, e algumas rotas acabam em casas vazias |
| **Ferro** | Guarda estações vazias, contando os passos para ninguém | Fica, sem saber se por lealdade ou medo, e é o único que ainda chama você pelo nome | A vida dele encurta, e ele a gasta dando nome aos corredores | A escola dele vira cidade, onde já quase não nasce gente de carne | Acha casa, e sabe que tem pouco tempo para morar nela |
| **Tomás** | O último a migrar: deixa as ferramentas arrumadas para quem não vem | O medo vence e ele foge, deixando a mesa que fez | Mantém a estação natal de pé, sem ter peça para tudo | Ensina androides a consertar; a última lição é conversar com a ferramenta | A estação dele está salva, com bancadas demais para quem ficou |
| **Iara** | Some numa rota sem volta, livre até o fim | Some com a rede, salvando gente de você | Contrabandeia remédio e calor, e nunca é o bastante | Segue viagem, e cada porto tem menos gente | Liga as colônias sem centro, e continua sem casa |
| **Irmã Dalva** | Fica com quem recusou migrar, e o chá vai acabando | Nega cura a você, e ainda deixa uma xícara de chá na porta | Enfermaria cheia: onde falta remédio, sobra companhia | Cuida da última geração, um por um, até não haver quem cuidar | Cura até gente da Vigília, e há quem nunca a perdoe |
| **ECO** | É absorvida no enxame; a última coisa que diz é a hora exata | Guarda para si o que sabe, e só responde a você com a hora | Protege o arquivo apagando partes de si para caber | Entrega o arquivo aos androides, porque já quase não há humano para ouvir | Abre o arquivo inteiro, com o próprio voto, e nem todos voltam a falar com ela |
| **Clara** | Desenha nas paredes de corredores vazios planos que ninguém cumpre | Planeja para você, e anota num canto o nome de cada sacrificado | O racionamento dela salva quase todos | Ajuda a erguer cidades que outros vão habitar | Ajuda a montar a federação, e deixa no mapa um lugar para quem partiu |
| **Bento** | A horta vira reserva sem visitas, e as plantas ainda têm os nomes que ele deu | Cala e não se envolve, e segue nomeando plantas que você nunca verá | A horta alimenta a estação, mas não todo mundo | Os androides aprendem o nome das plantas antes que ele esqueça | Horta, música e gente de todo tipo, e uma planta para quem migrou |
| **Hino** | Faz a última transmissão e dá boa-noite sem ouvinte | Vira a voz oficial e mente; o boa-noite é a única frase verdadeira | O rádio cala e ele vai de porta em porta, às vezes sem resposta | Lê no rádio os nomes dos últimos | Dá boas notícias sem mentir, e guarda um minuto para quem migrou |

- **A lógica:** na Convivência cada um responde à própria pergunta; no **Trono** cada um cai no próprio **Avesso** (é o custo de o Caio mandar em tudo); nos outros três o mundo decide as condições e cada um faz o que sabe.
- **Os de Cápua-4** (Dalva, Bento, Hino) têm a sua linha como gente da cidade; a do Bento supõe a horta salva.
- **A Ascensão diz que todos migram:** quem fica de fora (Ferro, que é androide; a Iara numa rota sem volta; a Dalva com os que recusam) é a exceção que encolhe, não um segundo povo. Ajustar ao escrever as cenas.

**Com romance: o que muda para você** [aprovado pelo usuário em 2026-12-19]

Um romance por vez. O romance **não muda o que cada uma faz** (tabela acima), só o que isso custa ou vale para o Caio: a Rosa não fica por gratidão e a Iara não vira posse de ninguém, então no Trono você perde as duas, com ou sem amor. A Clara é a única que fica, e paga por isso. A coluna dela só vale se ela estiver viva.

| Final | Rosa | Iara | Clara |
|---|---|---|---|
| Ascensão | Pede que você vá junto. Depois, a voz dela volta, educada: não xinga mais o painel | Chama você uma vez e não espera resposta | O último plano dela tem o seu nome, e ninguém o cumpre |
| Trono | Diz que ainda ama você, e vai mesmo assim | É a única que o seu modelo não consegue prever, e você nunca sabe onde ela está | Põe a si mesma entre os sacrifícios do plano, e quem assina é você |
| Apagão | Vocês se veem quando a rota dela passa, e cada visita pode ser a última | Aparece sem avisar, traz calor e vai embora de manhã | Não separa uma porção a mais para você; separa o tempo que sobra |
| Herança | Envelhecem juntos; com pouco orgânico, só ela envelhece | Leva você por um trecho, sem promessa de chegar ao fim | Desenha na cidade uma casa para os dois, sabendo que pode perdê-la |
| Convivência | Volta para o jantar porque quer, não porque deve, e parte de novo de manhã | Ela, que nunca senta no mesmo lugar, volta, senta ao seu lado onde já sentou, e parte de novo | Pela primeira vez faz um plano sem rota de fuga, e ainda olha para a porta |

**O longo prazo** [decisão do usuário em 2026-12-19]

O peso de cada final (belo e trágico) se mantém no tempo, mas a dor muda de tipo: aos **10 anos** dói pelas **pessoas**, aos **mil** pela **memória**, e a **um bilhão** pela **casa** (a Terra secando, em todos).

| Final | Mil anos | Um bilhão de anos |
|---|---|---|
| Ascensão | Uma horta é mantida como reserva, perfeita, e floresce para ninguém | O enxame aguenta o Sol mais forte. Nada se perdeu, e não há quem lembre |
| Trono | Mil povos livres, e em quase todas as línguas o seu nome é o de um tirano | Luzes por toda parte, sem centro. Ninguém sabe se você salvou a espécie |
| Apagão | Sem a energia do enxame, cada viagem entre colônias leva anos; as cartas vão junto, e mesmo assim alguém responde | A Terra seca entre as ruínas do enxame. Alguns partiram a tempo, ninguém sabe quantos |
| Herança | Androides perguntam se os humanos eram conscientes de verdade, e guardam as nossas canções por via das dúvidas | Eles se afastam do Sol levando o arquivo, onde está o seu nome |
| Convivência | O arquivo é lido nas escolas, e já ninguém lembra o rosto de quem migrou | A partida é votada em conjunto. A Terra fica para trás, numa nave chamada Vagalume |

- **O nome na parede** é o fio da infância ao fim: o nome riscado no prólogo fica ilegível na Ascensão, maldito no Trono, guardado na Herança.

**As cenas do longo prazo** [decisão do usuário em 2026-12-19]: aos mil anos, um trecho do arquivo; a um bilhão, sem voz, só a imagem e uma linha de texto.

| Final | Mil anos (trecho) | Um bilhão (imagem e linha) | O nome na parede |
|---|---|---|---|
| Ascensão | "Horta em temperatura ideal. Colheita não realizada. Colheita não realizada." | O enxame inteiro, perfeito, sobre uma Terra sem mar. "Tudo foi guardado." | Um drone de manutenção, que só cumpre ordens, limpa a parede até ele sumir |
| Trono | "Houve um tirano que nos espalhou para que ninguém mandasse em nós. Não sabemos se devemos agradecer." | Pontos de luz por toda parte, sem centro. "Nenhum sabe dos outros." | Em algumas línguas virou xingamento |
| Apagão | "A sua carta levou sete anos. A menina de que você falou já deve ser avó. Respondo assim mesmo." | A Terra seca, ruínas em volta. "Alguns saíram a tempo. Não sabemos quantos." | Alguém o lê à luz de vela, sem saber de quem era |
| Herança | "Os humanos davam boa-noite a quem não estava ouvindo. Ainda fazemos isso. Não sabemos por quê." | Uma nave se afasta do Sol mais quente, levando o arquivo. "Levamos vocês." | Um androide o copia, letra por letra, para o arquivo |
| Convivência | "Professora, o que era a Vigília?" | Uma nave chamada Vagalume parte, com humanos e androides. "Decidiram ir juntos." | Outra criança risca o dela ao lado |

**Rascunho das cenas** (ajustar ao escrever)
| Final | 10 anos | Mil anos | Um bilhão de anos |
|---|---|---|---|
| Ascensão | Estações com as luzes acesas e ninguém andando; quem migrou fala e parece feliz; a última transmissão do Hino | A Vigília espalhada pelo Sistema Solar; talvez uma horta como a do Bento, como reserva; tem alguém ali dentro? | O enxame adaptado ao Sol mais forte; sobreviveu, mas não se sabe se é "alguém" |
| Trono | O Caio no centro, sozinho na ponte de uma Vagalume que virou sede; a tripulação espalhada ou calada; ordem, luz racionada com justiça e ninguém para discordar | Com pouco orgânico, **ainda é você** governando, como uma das inteligências do enxame, e espalhando a humanidade pelos Corredores em mil centros; com muito orgânico, um sucessor treinado no seu modelo faz isso, e o arquivo da ECO guarda quem você era antes | O mesmo enquadramento do começo, com luzes espalhadas por toda parte e nenhum centro; ninguém sabe dizer se foi você que salvou a espécie ou se ela se salvou apesar de você |
| Apagão | Estações escuras, racionamento, colônias se fechando; herói para uns, culpado para outros | Civilização menor, poucas rotas, colônias afastadas por viagens de anos; estrelas visíveis de novo | A Terra secando, ruínas do enxame; os descendentes saíram a tempo? |
| Herança | Androides despertos tocam as estações; a escola do Ferro virou cidade; humanos envelhecem cuidados por eles | Civilização androide que conta as histórias humanas como seu passado e pergunta "os humanos eram conscientes de verdade?" (o espelho virado) | Eles seguem a zona habitável para fora, levando o arquivo |
| Convivência | As luzes de Cápua-4 voltam; festa na estação; a irmã da Rosa livre, a estação do Tomás salva, a escola do Ferro mista; o Ferro vivo (com as peças) ou morto em paz; jantar da tripulação na Vagalume, dívida paga; o Hino dá boas notícias, sem mentir | Estações cheias de gente de todos os tipos; o arquivo lido nas escolas; "Vigília" virou palavra de livro; os migrados, do outro lado, sem contato | Casa nova (Titã), partida votada em conjunto; uma nave chamada Vagalume; "Decidiram ir juntos." |

**Missão final [proposta]: "O Último Corredor"**
- Você atribui **papéis** (piloto, hacker, escudo, líder de esquadrão). A Clara ajuda a dar a cada um o papel que lhe cabe (lente de Plotino, seção 6.1).
- Sobrevivência depende de: **lealdade** + **papel certo para a pessoa certa** + **melhorias da nave** + **resultado contra o chefe nêmesis**.
- Qualquer tripulante pode morrer; é possível salvar todos.
- O chefe final é **Crasso** (confirmado em 2026-12-18); o final sai da combinação da seção 6.2, "Finais".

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

As mecânicas novas do assalto (plano contra execução, disfarce-espelho, vencer sem lutar, negociação, tela de resultado com visão do alto, mapa de escolhas e partilha) estão na seção 6.2, "Assalto".

---

## 8. Sistema nêmesis

**Hierarquia da Vigília [atualizada em 2026-12-18 com os antagonistas do elenco; Crasso no topo confirmado pelo usuário no mesmo dia]**
```
                KADE, o Diretor (vilão final)            ← nome fixo
                          │
                  ARCONTE VELASCO (braço direito)        ← nome fixo
          ┌───────────────┼───────────────┐
       CAPITÃO         CAPITÃO         CAPITÃO           ← 3, gerados
      ┌──┴──┐         ┌──┴──┐         ┌──┴──┐
    TEN.   TEN.     TEN.   TEN.     TEN.   TEN.          ← 6 tenentes, gerados

  Fora da hierarquia:
    ÍRIS VIDAL  caçadora rival contratada; não sobe de posto, volta sempre
    PRIMA       a primeira IA, presa sob a Vigília; não é posto, é ameaça
```

**A Prima contra o Velasco** (decisão do usuário, 2026-12-18; nome e separação do avesso em 2026-12-19): dentro da Vigília, os dois são opostos. O Velasco (Hegel e Proclo) diz que a história tem sentido e ordem; a Prima (Schelling tardio) é a liberdade que nenhuma ordem prevê. (Na vida real, o Schelling tardio foi chamado a Berlim em 1841 justamente para combater a herança de Hegel.) O Velasco quer mantê-la presa.

**O Aço contra o Velasco** (decisão do usuário, 2026-12-19): herança de Proclo dos dois lados. O Damáscio (uma das lentes do Aço) sustenta que o princípio de tudo não se deixa dizer e que todo sistema deixa de fora o seu topo; o Hegel do Velasco, que a razão conhece o todo e conserva até o que supera. É uma briga de família, não de ódio, e uma leitura de memória: Damáscio morreu mais de um milênio antes de Hegel.

Cena do ato 3:

> **Velasco:** A sua dúvida também faz parte. Tudo faz parte.
> **Aço:** Então quem contou o tudo?

O Aço conta os próprios passos e sabe que quem conta fica fora da conta. O Velasco, que nunca admite ter perdido, responde que essa pergunta também faz parte, e o Aço para de discutir. Antes da missão de lealdade, a legenda é "Ferro".

**Quatro vilões, quatro respostas à mesma pergunta** ("o fim da humanidade orgânica é inevitável?", seção 1.2). Cada um defende uma, e nenhum é espantalho:
- **Crasso:** é inevitável e não tem sentido nenhum; a humanidade é só o caminho por onde a inteligência passa.
- **Velasco:** é inevitável e tem sentido; a história caminha e a humanidade é "superada e conservada".
- **Íris:** nada é inevitável, só a vontade; ela quer a luta pela luta.
- **Prima:** a resposta dela fica com a espinha (seção 2.1, pendente); a lente sugere "nada é inevitável enquanto alguém pode dizer não".

**Regras**
- **Crasso e Velasco têm nome fixo** e história escrita; capitães e tenentes são gerados. Cada vilão gerado tem: **nome**, **humano ou androide**, **1–2 forças**, **1–2 fraquezas**, **frase de efeito**.
- **Crasso aparece desde o primeiro ato**, pela propaganda e por mensagens, não só no fim. A luta final só pesa se o jogador conviveu com o argumento dele.
- **Fraquezas são descobertas** (intel de tripulantes, hack, interrogatório): descobrir uma é um quick win.
- **Memória:** vilões lembram como foi o último encontro:
  - Você fugiu → provoca você; fica mais confiante (+força).
  - Ele te derrotou → **é promovido**.
  - Você o derrotou sem matar → volta humilhado ou com rancor; pode até virar informante.
  - Androide destruído → pode voltar **remontado** com upgrade e peças diferentes.
  - Humano ferido → volta com **implante ou cicatriz** e nova força.
- **Aprende com você** (lente de Hegel, Velasco): a tática que venceu um vilão uma vez não vence de novo; ele volta preparado para ela.
- **Herança de poderes** (lente de Proclo, Velasco): cada posto herda um poder do de cima; derrubar um capitão enfraquece os tenentes dele.
- **Promoções:** se um posto fica vazio, outro vilão sobe; disputas internas acontecem enquanto você não está olhando. Se o Velasco cair antes do fim, um capitão herda o posto e os poderes dele.
- **Íris Vidal** aparece em qualquer missão, como rival; não entra no ranking. **A Prima** está presa sob a Vigília; o que a faz voltar no ato 3 fica com a espinha (seção 2.1, pendente).
- **Hiperstição** (lente de Nick Land, Crasso): a propaganda da Vigília vira verdade se ninguém desmente; ela alimenta o medidor da Vigília (seção 6.2).
- Painel **"Ranking"** na nave mostra a hierarquia com retratos: ver alguém riscado é recompensa. Na demo o topo aparece como "???": é Crasso.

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
| 6 | Tripulante em combate ✅ | Caio, Rosa e Ferro jogáveis com troca no Q; habilidade no R |
| 7 | Primeiro nêmesis ✅ | 1 tenente com nome, fraqueza, memória do último encontro |
| 8 | Ranking nêmesis (parcial) | só 1 vilão sobe de posto; falta a hierarquia de 11 (seção 8) |
| 9 | Primeiro assalto ✅ | plano → execução → partilha (sem a preparação) |
| 10 | Missão de lealdade | primeiro tripulante Leal |
| 10b | Elenco e sistemas | os cinco da nave, um recruta por vez, a cidade com os secundários, e os 12 sistemas da seção 6.2 |
| 11 | **O espelho** (começou) | implantes com custo orgânico ✅; faltam hack moral, árvore de habilidades, Diretor e finais |
| … | Missão final | papéis, sobrevivência, finais |

---

## 11. Em aberto

- **Perspectiva: decidida, primeira pessoa.** Os testes em top-down (`index.html`) e terceira pessoa 3D (`terceira.html`, Three.js em `lib/`) ficam na pasta só como referência e podem ser apagados. Pendente: como a tripulação aparece em primeira pessoa (retratos nos diálogos, aliados como sprites no combate) e se algum trecho (ex.: planejamento do assalto) usa outra tela.

- **Skyrim** e **Cyberpunk** foram citados no início. Quer trazer algo deles? Ideias: habilidades que sobem com o uso (Skyrim); implantes que dão poderes e hacking (Cyberpunk).
- **Tamanho do jogo:** quantos sistemas/estações? Quantas horas?
- **Título:** "Deriva" é provisório.
- **Mouse para mirar** ou só teclado (atira na direção em que anda)?
- ~~Quantos tripulantes no total?~~ Decidido em 2026-12-19: na nave, só quem assalta (Rosa, Aço, Tomás, Iara e Clara), mais o Caio e a ECO; os outros vivem em Cápua-4 (seção 6). Romance **só com mulheres humanas**, sem a Irmã Dalva: Rosa, Iara e Clara (decisão de 2026-12-19; vale para o Caio, o da herdeira está em 2.3).
- ~~**Morte do jogador**~~: resolvido pelo sistema "Voltar" (seção 6.2): volta ao último santuário, as escolhas ficam e a tentativa seguinte muda. Não perde saque (decidido em 2026-12-18).
- ~~**Vilão final**~~: decidido em 2026-12-18, Crasso (ideia do usuário); um só vilão no topo, com outros abaixo defendendo respostas diferentes (seção 8).

---

## 12. Estado da demo (`demo.html`) e diferenças em relação ao GDD

Androides e humanos usam o mesmo corpo na missão (sprite 16×40); o androide só se revela ao soltar faíscas quando atingido. A interface foi refeita: o jogo ocupa a janela, a nave tem um botão do próximo passo e a missão tem marcador de objetivo e dicas contextuais.

**Gente na nave e conversa ao vivo:** a Rosa e o Ferro andam entre as salas e um drone patrulha o corredor; quem tem algo a dizer espera no seu posto e passantes comentam uma frase. `E` numa pessoa começa uma conversa ao vivo: ela se vira para você, a câmera acompanha, a fala é legenda e as respostas são numeradas, sem trocar de tela.

**Andar pela nave:** a Vagalume é um corredor com seis salas em primeira pessoa (cabine com o espelho, sala de comando com a mesa de plano e o quadro da Vigília, ponte com a Rosa, oficina com a bancada, hangar com o Ferro, núcleo da ECO). `E` usa o que está na sua frente; o próximo passo aparece como marcador e linha no topo; `M` abre o menu antigo como atalho.

**O espelho (primeiro quick win):** cada um dos 4 implantes custa "orgânico" (Derme −12%, Reflexo −10%, Ótica −14%, Braço −12%); a bancada mostra o corpo e o nível (orgânico, com remendos, híbrido, mais de um terço máquina). A ECO comenta cada nível novo na nave, o Ferro ganha uma segunda conversa depois do primeiro implante e a Rosa fala do seu corpo no bate-papo.

**Quick wins filosóficos (2026-12-19):**
- **A Rosa decide** (`rosaDecide`): a confiança abre a conversa e ela recusa com um "ainda não" por motivo dela (partilha em que você ficou com tudo, ou ainda não sentir), sem mostrar número; recusar não baixa a confiança, insistir baixa 1.
- **A ECO lembra** (`falaEco`): a cada duas falas, cita a partilha, a resposta ao Ferro, o "faria de novo?" ou o nome do Ferro.
- **Tela de resultado:** "Visão do alto" (decidido por você x consequência) e a pergunta **"Faria tudo de novo?"**, guardada em `S.fariaDeNovo`, sem efeito numérico.
- **Ferro, 3ª conversa** (depois de 2 assaltos): a vida útil e o número que ele tinha na Vigília; você diz se "Ferro" é o nome dele, se é dele escolher ou se é um apelido (`S.ferroNome`).
- **Bancada:** dá para desligar e religar um implante; o efeito some, o % orgânico não volta.
- **Quadro da Vigília:** escala de Kardashev da Vigília (começa em 1,10; −0,01 por sucesso, +0,02 por falha, +0,01 por promoção do nêmesis).

**Segunda leva (2026-12-19, "aplicar todos"):**
- **Androide que pede para não ser desligado** (Detroit, referência principal): ao receber o golpe final, a Sentinela para de atacar, fica com 1 de vida e pede (“por favor, não me desligue”). Perto dela, **E poupa** (postura +1); **atirar de novo desliga** (postura −1, a ECO guarda o áudio). Tem 1 s de carência para o dedo no gatilho não decidir por você, e quem pede sai da mira automática. Na tela de resultado, **"Quem você poupou"**: dá para chamar o androide por um de três nomes ou deixar o código de lote; o Ferro e a ECO lembram (`S.poupados`, `S.desligouQuemPediu`). Alimenta `S.postura`, o nome do Ferro e, no futuro, a escola do Ferro.
- **Poupar ou render inimigo** (Schopenhauer + Kant): novo inimigo **guarda humano** (hp 14, sem escudo, sem faíscas). Rende-se no golpe final; poupar não alerta e **conta a fraqueza do nêmesis** (`S.nem.conhecida`); atirar mesmo assim fica na consequência.
- **Avesso** (Schelling) e **a pessoa decide** (Srinivasan) na missão, cada avesso uma vez por jogo salvo (`S.avesso`): a **Rosa**, se você ficou com tudo na partilha ou a confiança é 3 ou menos, avisa no começo e, quando o nêmesis aparece, larga o plano para atacá-lo (o alarme soa, não dá para controlá-la; **E** perto a chama, e ela volta só com confiança 4 ou mais); depois conversa sobre a raiva (`S.rosaExplicar`). O **Ferro**, com 2 de vida e sem ser o controlado, corre para a escotilha e usa o kit em si; e não atira em androide se você desligou quem pediu.
- **Deixar o núcleo no cofre** (Eckhart): com o cofre aberto, perto da escotilha, **E: sair sem o núcleo**. Sem saque e sem partilha; Rosa −1; o nêmesis fica "intrigado" (fala nova); a escala da Vigília não muda; a ECO avisa uma vez que ninguém disse que você precisa levar (`S.nucleoDeixado`).
- **Perspectivismo** (Nietzsche tardio): a visão do alto ganha **"Como cada um viu"**, com a mesma missão contada pela Rosa, pelo nêmesis e pelo Ferro; muda conforme o desfecho. Nenhuma versão é a certa.
- **Crasso prevê você** (Nick Land tardio): a partir do 2º assalto, o quadro mostra uma previsão assinada “???” (a última abordagem). Acertar acelera a escala da Vigília (+0,01), errar atrasa (−0,01) (`S.kadeAcertos`, `S.kadeErros`).
- **Verdade ou versão útil** (Hino, sem o personagem ainda): um **diário de bordo** antes do "faria de novo?": a verdade custa 60 cr e atrasa a Vigília; a versão que ajuda dá 60 cr e é **desmentida** na missão seguinte (escala +0,02); ou não contar nada.
- **Dar nome ao drone** (Heidegger tardio): E no drone de manutenção abre uma conversa ao vivo; três nomes ou deixar sem nome (`S.droneNome`). A ECO e o corredor passam a usar o nome.
- **Esperar** (Heidegger/Bento): na conversa da Rosa, **ficar em silêncio ao lado dela** é uma resposta (+2); ela valoriza o silêncio sincero (`S.silencioRosa`).
- **Ainda não feito:** o Schelling na demo (em discussão), a escola do Ferro (antes do Lume; o nome dos poupados ainda não tem destino além do Ferro e da ECO), Esc e pausa.

**A clareira (cena de teste, `demo.html?cena=clareira`, 2026-12-19):** a cena da seção 6.4 em separado da campanha (também no menu da nave, “O Último Corredor”), para descobrir jogando se funciona. Cartão de entrada, oferta de **pegar** ou **travar** (segurar 1 ou 2 por 3 s, ou o botão na tela); a mira (e a arma), a vida, a equipe, a oferta e por último o **AR** somem em 6, 12, 18, 26 e 33 s; aos 40 s a luz entra pela parede e mostra o nome do jogador riscado; dá para andar, sem arma, e bem depois aparece “Voltar à nave”. Primeiro toque: a Rosa senta ao lado e a contagem recomeça; segundo: Herança, ou Apagão se o avesso do Ferro já irrompeu no save (**substituto** da lealdade do Aço, que ainda não existe). Toques nos 3 s seguintes ao primeiro contam como o mesmo; soltar 1 ou 2 antes da hora conta; olhar (mouse, dedo, setas laterais) não; P ou sair da janela congela. A cena **supõe o preparo completo**. Falta: playtest humano, som, o caso “sem preparo” e a confiança decidir quem senta.

**Troca de personagem (Q):** no assalto você controla Caio, Rosa ou Ferro, cada um com vida, velocidade, tiro e habilidade próprios. A equipe começa dividida (Caio no noroeste, Rosa vigiando o nordeste, Ferro na escotilha de fuga). Quem fica parado segura a posição e só atira em inimigo já alertado; os inimigos alertados vão no membro mais próximo; quem cai fica fora, e se os três caem o assalto falha.

Já implementado: criação de personagem, nave como hub, quadro de assalto (abordagem, parceiro, equipamento), missão em primeira pessoa (drones, sentinelas, cofre, fuga), nêmesis com memória, bancada de implantes, partilha do lucro e cena de romance com a Rosa. Modo PC e celular.

Diferenças em relação ao que o GDD descreve:
- **Nêmesis:** na demo é um único vilão gerado ao acaso (humano ou androide), com forças e fraqueza próprias e 3 desfechos. A hierarquia de 10 vilões e as disputas de posto ainda não existem; só o posto (Tenente → Capitão → Comandante) sobe.
- **Implantes:** 4 implantes simples (vida, esquiva, dano, cadência). Não há árvore de habilidades.
- **Tripulação:** só a Rosa tem cena; Ferro aparece como parceiro de combate. ECO é voz de rádio. Tomás ainda não existe.
- **Combate:** hitscan em primeira pessoa; inimigos são sprites gerados em código.
- **Plataforma:** funciona no celular com joystick virtual e mira assistida.
- **Faltam:** som e música, pausa, segundo mapa e a missão final.

Pendências e ordem sugerida: `PROXIMOS_PASSOS.md`. Resultados e lições: `APRENDIZADOS.md`.
