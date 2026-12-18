# Próximos passos

Atualizado em 2026-12-18. Método: **quick win a quick win**, passos pequenos e jogáveis. Cada item abaixo deve caber em uma sessão curta.

## Pedidos do usuário (2026-12-18), em ordem de quick wins

Referências escolhidas (só mecânica e tema, nunca nomes ou arte): **Detroit: Become Human (principal)**, GTA V, Dark Souls, Duna, Cyberpunk 2077. Chrono Trigger: só referência, nada por enquanto.

1. [x] **Humanoides viram androides + primeira discussão.** Feito: Sentinela, Ferro e nêmesis são androides; drones seguem robôs. Fala da ECO e cena "Ferro quer conversar" (guarda `S.postura`).
1b. [x] **Androides com cara e tamanho de gente + interface clara** (2026-12-18, depois do primeiro teste do usuário): sprites 16×40 iguais a humanos, faíscas só quando atingidos; jogo ocupa a janela; nave com botão de próximo passo; quadro de assalto em 3 linhas; marcador de objetivo no mundo; HUD limpo; dicas na hora certa. **Falta teste humano** (sensação de controle, celular de verdade).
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
