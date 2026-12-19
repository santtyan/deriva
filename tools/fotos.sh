#!/usr/bin/env bash
# Tira fotos das cenas da demo com o Firefox sem janela. Uso: tools/fotos.sh <pasta de saída> [sufixo] [cenas...]
# Layout de celular: EXTRA=toque=1 LARGURA=844 ALTURA=390 tools/fotos.sh … missao
# Tamanho da janela: LARGURA=900 ALTURA=520 tools/fotos.sh …   Exemplo: tools/fotos.sh /tmp/claude-1000/s/664437729299/scratchpad antes
# O Firefox instalado por snap só enxerga a pasta pessoal: perfil e capturas passam por ~/snap/firefox/common e depois são copiados.
set -u
aqui="$(cd "$(dirname "$0")/.." && pwd)"
saida="${1:?pasta de saída}"; sufixo="${2:-}"; shift $(( $# > 2 ? 2 : $# ))
cenas=("$@"); [ ${#cenas[@]} -eq 0 ] && cenas=(criacao nave naveGente naveConversa naveConversaFerro naveComando naveOficina naveHangar naveMenu plano intro missao missaoTime missaoCostas missaoNemesis bancada naveEspelho ferroEspelho resultado resultadoFalha ferroVida rosaAindaNao ranking bancadaDesligada planoKade missaoPede resultadoRenuncia resultadoPoupou diario naveDrone)
trabalho="$HOME/snap/firefox/common/deriva-fotos"
mkdir -p "$trabalho/perfil" "$saida"
for cena in "${cenas[@]}"; do
  rm -f "$trabalho/$cena.png"
  timeout 90 firefox --headless --no-remote --profile "$trabalho/perfil" --window-size=${LARGURA:-1280},${ALTURA:-800} \
    --screenshot "$trabalho/$cena.png" "file://$aqui/demo.html?cena=$cena${EXTRA:+&$EXTRA}" >/dev/null 2>&1
  if [ -s "$trabalho/$cena.png" ]; then cp "$trabalho/$cena.png" "$saida/${cena}${sufixo:+-$sufixo}.png"; echo "ok $cena"; else echo "FALHOU $cena"; fi
done
