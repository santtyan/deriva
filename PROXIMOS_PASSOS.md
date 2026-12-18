# Próximos passos

Atualizado em 2026-12-18. Método: **quick win a quick win**, passos pequenos e jogáveis. Cada item abaixo deve caber em uma sessão curta.

## Esquecido ou pendente (achados na revisão)

- [ ] **Playtest humano.** A demo só foi verificada por simulação sem navegador (`node --check` e `tools/testar-demo.js`). Ninguém jogou a demo inteira: dificuldade, visual e legibilidade estão sem validação.
- [ ] **Testar no celular de verdade** (botões, mira assistida, layout deitado, tela cheia).
- [ ] **Pausa.** `Esc` solta o mouse, mas a missão continua rodando. Pausar ao perder o foco ou o bloqueio do mouse, e ter botão de pausa e de sair da missão.
- [ ] **Compartilhar a demo:** ativar o GitHub Pages (repositório já é público) para ter um link de jogo. O artefato do claude.ai estava privado, só do dono.
- [ ] **Licença.** Sem `LICENSE`, o código público não pode ser reutilizado por ninguém. Escolher uma (MIT ou outra).
- [ ] **Novo jogo / apagar progresso** (hoje só limpando os dados do navegador).
- [ ] **Sensibilidade do mouse e remapeamento de teclas.**
- [ ] **Som e música.** Não há nenhum: tiros, hack, alarme, trilha de jazz e sintetizadores lentos (clima Bebop e Duna).
- [ ] **Organizar o repositório:** mover os experimentos (`index.html`, `fps.html`, `terceira.html`, `romance.html`) para `experimentos/`; `romance.html` já está dentro da demo.
- [ ] **Quebrar `demo.html`** (1.500+ linhas) em arquivos por sistema, ou migrar para engine.
- [ ] **GDD desatualizado:** ver seção 12 do `GDD.md` para o que a demo já implementa de forma diferente.

## Conteúdo

- Segundo assalto, com outro mapa e alvo; abordagem de disfarce e de diálogo.
- Hierarquia completa da Halvard (1 diretor, 3 capitães, 6 tenentes), com disputas de posto.
- Tripulação: ECO, Tomás e Ferro com diálogos, confiança e missão de lealdade; romance com outros tripulantes; missão final com perdas.
- A manhã seguinte da Rosa deve depender do que foi escolhido na noite.
- Decidir quais elementos de Skyrim e Cyberpunk entram (habilidades que sobem com o uso, hacking, implantes mais profundos).

## Tecnologia

- Avaliar o **Godot 4** (plano de quick wins: sala com controle em primeira pessoa → Sentinela com escudo → assalto → nave e nêmesis).
- Salvamento fora do navegador (hoje só `localStorage`).
- Acessibilidade: legendas, contraste, opção de reduzir tremor de tela.

## Distribuição

- itch.io ou página própria. Cada plataforma tem suas regras para conteúdo adulto; as lojas de celular proíbem o explícito.
- Decidir cedo se o celular é versão principal ou extra.
