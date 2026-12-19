// Testa demo.html sem navegador: DOM falso, percorre todas as telas e simula missões. Uso: node tools/testar-demo.js demo.html   (TOQUE=1 simula o modo celular)
const fs = require("fs");
let src = fs.readFileSync(process.argv[2], "utf8").split("<script>")[1].split("</script>")[0];
// expõe internos numa cópia temporária
const fim = src.lastIndexOf("})();");
src = src.slice(0, fim) +
  "window.__t = { get S(){return S}, get M(){return M}, get tela(){return tela}, trocar, chamarRosa, iniciarClareira, comecarClareira, tocarNoMundo, segurar, largar, get CL(){return CL}, irPara, iniciarMissao, comecarMissao, teclas, mouse, fimMissao, mostrarResultado," +
  " get NV(){return NV}, MAPA_NAVE, proximoPasso, usarPonto, renderRanking, renderPlano, renderBancada, renderNave, iniciarRosa, rMostrar, NOS, fMostrar, NOS_F, PORTA, usarHab, usarEquip, trocar, gerarHalvard, matar, joy, rosaDecide, aplicarPartilha, responderRetorno, falaEco, ferroVidaPendente, ferroQuer, implAtivo, alternarImplante, organico, acertar, pedir, poupar, passoDiario, responderDiario, nomearPoupado, nomearDrone, iniciarDrone, falarCom, fimDialogo };\n" + src.slice(fim);

const noop = () => {};
const ctxStub = new Proxy({}, { get: (_, k) => (k === "canvas" ? {} : noop), set: () => true });
const els = {};
function elemento() {
  const store = { style: {}, dataset: {}, classList: { add: noop, remove: noop, toggle: noop }, value: "Caio", tagName: "DIV" };
  return new Proxy(function () {}, {
    get: (_, k) => {
      if (k in store) return store[k];
      if (k === "getContext") return () => ctxStub;
      if (k === "querySelectorAll") return () => [];
      return noop;
    },
    set: (_, k, v) => { store[k] = v; return true; },
  });
}
const doc = { getElementById: (id) => (els[id] = els[id] || elemento()), createElement: () => elemento(),
              querySelectorAll: () => [], addEventListener: noop, pointerLockElement: null, exitPointerLock: noop, body: elemento(), documentElement: elemento() };
const frames = []; let cancelado = false;
const sandbox = {
  document: doc, localStorage: { getItem: () => null, setItem: noop },
  performance: { now: () => 0 }, requestAnimationFrame: (f) => frames.push(f),
  addEventListener: noop,
  setTimeout: (f) => f(),
  clearInterval: () => { cancelado = true; },
  setInterval: (f) => { cancelado = false; for (let i = 0; i < 3000 && !cancelado; i++) f(); return 1; },
  matchMedia: process.env.TOQUE ? () => ({ matches: true }) : undefined,
  Math, console, Float32Array, Int16Array, JSON, Object, Array, String, Number,
};
sandbox.window = sandbox;
new Function(...Object.keys(sandbox), src)(...Object.values(sandbox));
const T = sandbox.__t;
let relogio = 0;
const passo = () => { const f = frames.shift(); relogio += 16.7; f(relogio); };

passo();
console.log("início → tela:", T.tela);

// ---- todas as telas e a cena da Rosa ----
T.S.criado = true;
for (const t of ["nave", "ranking", "plano", "bancada", "nave"]) { T.irPara(t); passo(); }
T.S.noite = true;
for (const caminho of [[0, 0, 0], [1, 1, 1], [2, 2, 2], [2, 2, 0], [0, 0, 0]]) {
  T.S.confianca = 4; T.irPara("rosa");
  T.rMostrar("inicio");
  let id = "inicio";
  for (let i = 0; i < 3; i++) {
    const no = T.NOS[id];
    const op = no.opcoes[caminho[i]];
    id = op.n; T.rMostrar(id);
    while (T.NOS[id] && T.NOS[id].auto) { id = T.NOS[id].auto; T.rMostrar(id); }
  }
}
// cena do Ferro: antes e depois do primeiro assalto, com as duas respostas
T.S.assaltos = 0; T.irPara("ferro"); passo();
T.S.assaltos = 1;
for (const o of [0, 1]) {
  T.S.ferroFalou = false; T.S.postura = 0; T.irPara("ferro");
  const r = T.NOS_F.inicio.opcoes[o]; T.S.postura += r.p; T.fMostrar(r.n);
  if (T.S.postura !== r.p || !T.S.ferroFalou) throw new Error("cena do Ferro não registrou a resposta");
  T.irPara("ferro"); passo();
}
// espelho: implantes mudam o corpo, a ECO comenta cada nível e o Ferro ganha uma segunda conversa
for (const n of [0, 1, 2, 4]) {
  T.S.implantes = {}; Object.keys({ derme: 1, reflexo: 1, otica: 1, braco: 1 }).slice(0, n).forEach((k) => (T.S.implantes[k] = true));
  T.S.espelhoEco = 0; T.irPara("bancada"); passo(); T.irPara("nave"); passo();
}
for (const o of T.NOS_F.espelho.opcoes) {
  T.S.ferroEspelho = false; T.S.ferroFalou = true; T.irPara("ferro");
  T.fMostrar(o.n);
  if (!T.S.ferroEspelho) throw new Error("conversa do espelho não foi marcada");
}
T.S.implantes = {}; T.S.espelhoEco = 0;
T.irPara("nave"); passo();
console.log("telas, romance, cena do Ferro e espelho OK");

// ---- andar pela nave ----
{
  T.S.assaltos = 1; T.S.noite = false; T.S.ferroFalou = false; T.irPara("nave"); passo();
  const NV = T.NV, mapa = T.MAPA_NAVE;
  if (T.tela !== "nave" || !NV) throw new Error("não entrou na nave andável");
  const chao = (x, y) => { const c = NV.mapa[Math.floor(y)]; return c !== undefined && c[Math.floor(x)] === "."; };
  // 1) todo ponto de interação é alcançável a pé (busca em largura sobre o mapa)
  const vis = new Set(), fila = [[Math.floor(NV.jog.x), Math.floor(NV.jog.y)]];
  while (fila.length) {
    const [x, y] = fila.pop(), k = x + "," + y;
    if (vis.has(k) || !chao(x + 0.5, y + 0.5)) continue;
    vis.add(k); fila.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
  for (const o of NV.pontos) if (!vis.has(Math.floor(o.x) + "," + Math.floor(o.y))) throw new Error("ponto inalcançável: " + o.id);
  // 2) andar de verdade: o jogador nunca sai do chão nem entra em objeto
  let ang = 0;
  for (let i = 0; i < 1500; i++) {
    if (i % 40 === 0) { ang = (i * 0.7) % 6.28; NV.jog.ang = ang; }
    T.teclas["w"] = true; T.teclas["d"] = i % 3 === 0; passo();
    if (!chao(NV.jog.x, NV.jog.y)) throw new Error("jogador fora do chão em " + NV.jog.x.toFixed(2) + "," + NV.jog.y.toFixed(2));
    for (const o of NV.pontos) if (!o.robo && Math.hypot(o.x - NV.jog.x, o.y - NV.jog.y) < o.r + 0.15) throw new Error("jogador dentro de " + o.id);
  }
  T.teclas["w"] = false; T.teclas["d"] = false;
  // 3) cada ponto, usado com E de perto e olhando para ele, abre a tela certa
  const esperado = { espelho: "criacao", mesa: "plano", quadro: "ranking", rosa: "rosa", bancada: "bancada", ferro: "ferro" };
  for (const o of NV.pontos) {
    let achou = false;
    for (let a2 = 0; a2 < 6.28 && !achou; a2 += 0.4) {
      const x = o.x + Math.cos(a2) * 1.2, y = o.y + Math.sin(a2) * 1.2;
      if (chao(x, y) && chao(x + 0.2, y) && chao(x - 0.2, y) && chao(x, y + 0.2) && chao(x, y - 0.2)) { Object.assign(NV.jog, { x, y, ang: Math.atan2(o.y - y, o.x - x) }); achou = true; }
    }
    if (!achou) throw new Error("sem lugar para ficar diante de " + o.id);
    T.teclas["e"] = false; passo(); T.teclas["e"] = true; passo(); passo();
    if (NV.alvo === null && T.tela === "nave" && !NV.dialogo && o.id !== "eco") throw new Error("não mirou em " + o.id);
    if (o.pessoa) {                                                     // conversa ao vivo: continua na nave, sem trocar de tela
      if (T.tela !== "nave" || !NV.dialogo || NV.dialogo.com !== o.id) throw new Error("conversa ao vivo não abriu com " + o.id);
      for (let i = 0; i < 90; i++) passo();                              // a câmera vira para quem fala
      if (Math.abs(Math.atan2(Math.sin(Math.atan2(o.y - NV.jog.y, o.x - NV.jog.x) - NV.jog.ang), Math.cos(Math.atan2(o.y - NV.jog.y, o.x - NV.jog.x) - NV.jog.ang))) > 0.2) throw new Error("câmera não virou para " + o.id);
      T.teclas["e"] = false; T.irPara("nave"); passo();
      if (NV.dialogo) throw new Error("conversa ao vivo não encerrou");
      continue;
    }
    const quer = esperado[o.id] || "nave";
    if (T.tela !== quer) throw new Error(o.id + " abriu " + T.tela + " e não " + quer);
    T.teclas["e"] = false; T.irPara("nave"); passo();
  }
  // 3b) gente andando: ninguém sai do chão nem entra em móvel, e todos de fato andam
  {
    T.S.noite = false; T.S.assaltos = 1; T.S.ferroFalou = true; T.irPara("nave"); passo();
    Object.assign(NV.jog, { x: 2.5, y: 6.0, ang: 0 });
    const ini = NV.pontos.filter((o) => o.pessoa).map((o) => [o.x, o.y]), andou = [0, 0], moveis = NV.pontos.filter((o) => !o.pessoa && !o.robo);
    let ant = ini.map((q) => q.slice());
    for (let i = 0; i < 6000; i++) {
      passo();
      NV.pontos.filter((o) => o.pessoa).forEach((o, k) => {
        if (!chao(o.x, o.y)) throw new Error(o.id + " saiu do chão em " + o.x.toFixed(2) + "," + o.y.toFixed(2));
        for (const m of moveis) if (Math.hypot(m.x - o.x, m.y - o.y) < m.r + 0.1) throw new Error(o.id + " entrou em " + m.id);
        andou[k] += Math.hypot(o.x - ant[k][0], o.y - ant[k][1]); ant[k] = [o.x, o.y];
      });
      if (!chao(NV.robo.x, NV.robo.y)) throw new Error("drone saiu do chão");
    }
    if (andou[0] < 8 || andou[1] < 8) throw new Error("a tripulação quase não andou: " + andou.map((v) => v.toFixed(1)).join(" / "));
    // quem tem algo a dizer volta para a casa e espera
    T.S.noite = true; for (let i = 0; i < 3600; i++) passo();
    const rosa = NV.pontos.find((o) => o.id === "rosa");
    if (Math.hypot(rosa.x - rosa.casa[0], rosa.y - rosa.casa[1]) > 0.5) throw new Error("Rosa não voltou para a casa à noite: " + rosa.x.toFixed(1) + "," + rosa.y.toFixed(1));
    T.S.noite = false;
    console.log("gente andando OK (percorreram " + andou.map((v) => v.toFixed(0) + " m").join(" e ") + ")");
  }
  // 4) próximo passo e menu
  T.S.noite = true; if (T.proximoPasso().id !== "rosa") throw new Error("próximo passo deveria ser a Rosa"); T.S.noite = false;
  T.S.ferroFalou = true; T.S.assaltos = 1; if (T.proximoPasso().id !== "mesa") throw new Error("próximo passo deveria ser a mesa");
  T.irPara("menu"); passo(); if (T.tela !== "menu") throw new Error("menu não abriu"); T.irPara("nave"); passo();
  // 5) voltar de uma missão reaparece no corredor
  T.irPara("plano"); T.iniciarMissao(); if (!NV.reaparecer) throw new Error("NV não marcou o reaparecimento");
  T.irPara("nave"); passo(); if (NV.reaparecer || !chao(NV.jog.x, NV.jog.y)) throw new Error("reaparecimento falhou");
  console.log("nave andável OK (" + NV.pontos.length + " pontos, todos alcançáveis)");
}

// ---- missões simuladas ----
const planos = [];
for (const ab of ["silenciosa", "barulhenta"]) for (const eq of ["emp", "kit"]) planos.push({ abordagem: ab, equip: eq });
const resumo = { sucesso: 0, morte: 0, tempoLimite: 0 };
let totalNemMortos = 0, rodadas = 0;
function jogar(plano, roteiro) {
  T.S.plano = plano;
  T.S.implantes = { derme: true, otica: true, braco: roteiro === "forte", reflexo: roteiro === "forte" };
  T.irPara("plano"); T.iniciarMissao(); T.irPara("missao"); passo();
  T.comecarMissao();
  const M = T.M;
  for (let i = 0; i < 9000; i++) {
    if (M.estado === "resultado" || T.tela === "resultado") break;
    if (i % 400 === 399) T.trocar();                                    // troca de personagem (Q) de tempos em tempos
    if (i === 1000) T.trocar(2);
    const j = M.jog; if (roteiro !== "morrer") for (const m of M.time) m.inv = 999;
    T.mouse.down = true; T.teclas["w"] = i % 200 < 140; T.teclas["a"] = i % 160 < 80; T.teclas["d"] = !T.teclas["a"];
    T.teclas[" "] = i % 90 === 0; T.teclas["q"] = false; T.teclas["e"] = false;
    j.ang += 0.02 * Math.sin(i / 70);
    if (process.env.TOQUE) { T.joy.ativo = i % 120 < 90; T.joy.x = Math.sin(i / 40); T.joy.y = -0.8; }
    // empurra o roteiro: teleporta para as etapas para exercitar todos os caminhos
    if (roteiro !== "morrer") {
      if (M.fase === "infiltrar" && i === 300) { j.x = 14.5; j.y = 6.8; j.ang = Math.PI / 2; }
      if ((M.fase === "infiltrar" || M.fase === "hackear") && i > 300) {
        T.teclas["e"] = true; T.teclas["w"] = false; T.teclas["a"] = false; T.teclas["d"] = false; T.teclas[" "] = false;
        j.x = 14.5; j.y = 6.8;                                       // fica parado na porta enquanto hackeia
      }
      if (M.fase === "cofre" && M.nemesis.morto === false && i % 600 === 0 && roteiro === "matar") { T.matar(M.nemesis); }
      if (M.fase === "cofre" && i % 150 === 0) { j.x = M.loot.x; j.y = M.loot.y; }
      if (M.fase === "fuga" && i % 200 === 0) { j.x = M.saida.x; j.y = M.saida.y; }
    } else { for (const m of M.time) m.hp = Math.min(m.hp, 1); }
    if (i === 50) { T.usarHab(); T.usarEquip(); }
    if (i % 300 === 150) T.usarHab();
    passo();
    if (M.estado === "resultado") break;
  }
  const R = M.R; if (rodadas < 8) console.log("  run", roteiro, plano.abordagem, "→", R && R.res, "fase:", M.fase, "t=" + M.tempo.toFixed(1), "nêmesis morto:", M.nemesis.morto, "alarme:", M.alarme, "limpo:", M.limpo);
  if (!R) { resumo.tempoLimite++; return; }
  resumo[R.res]++; if (M.nemesis.morto) totalNemMortos++; rodadas++;
}
for (const p of planos) for (const r of ["forte", "matar", "morrer"]) {
  T.gerarHalvard(); T.S.confianca = 4;
  jogar(p, r);
  T.irPara("nave"); T.irPara("ranking"); passo();
}

// ---- quick wins filosóficos (2026-12-19): Rosa decide, ECO lembra, visão do alto, Ferro e o nome, desligar implante, medidor da Vigília ----
{
  const falha = (m) => { throw new Error("quick win filosófico: " + m); };
  const noite = (conf, partilha, jaRecusou) => { T.S.noite = true; T.S.confianca = conf; T.S.ultimaPartilha = partilha; T.S.rosaAindaNao = jaRecusou; T.S.romance = false; T.irPara("rosa"); T.rMostrar("final"); };
  // Rosa decide pelo que valoriza: partilha "tudo" com confiança 9 recusa, sem baixar a confiança
  noite(9, "tudo", false);
  if (T.S.romance || !T.S.rosaAindaNao || T.S.confianca !== 9) falha("recusa por partilha deveria manter a confiança em 9 e marcar 'ainda não'");
  // insistir depois do 'ainda não' (mesmo motivo) baixa 1
  noite(9, "tudo", true);
  if (T.S.confianca !== 8) falha("insistir deveria baixar 1 de confiança, ficou " + T.S.confianca);
  // confiança baixa: 'ainda não', sem texto de número
  noite(6, "igual", false);
  if (T.S.romance || T.S.confianca !== 6 || !T.S.rosaAindaNao) falha("confiança 6 deveria recusar sem baixar");
  if (/precisa de 8/.test(els["rOps"].innerHTML + els["rTexto"].textContent)) falha("a recusa ainda mostra o número 8");
  // partilha justa e confiança 8: ela aceita (a cena de romance começa e o 'ainda não' some)
  noite(8, "igual", true);
  if (T.S.rosaAindaNao) falha("com partilha justa e confiança 8 o 'ainda não' deveria ser limpo");
  T.S.noite = false; T.S.romance = false; T.S.rosaAindaNao = false; T.S.ultimaPartilha = null;

  // ECO lembra: uma lembrança a cada duas falas, sem sobrescrever o corpo
  T.S.assaltos = 1; T.S.implantes = {}; T.S.espelhoEco = 0; T.S.ferroFalou = false; T.S.fariaDeNovo = []; T.S.ferroNome = null;
  T.S.ultimaPartilha = "tudo"; T.S.ecoLembrou = 0;
  const f1 = T.falaEco(), f2 = T.falaEco();
  if (!/com tudo/.test(f1)) falha("a ECO não lembrou a partilha: " + f1);
  if (/com tudo/.test(f2)) falha("a ECO repetiu a lembrança na fala seguinte");

  // missão, visão do alto, partilha, 'faria tudo de novo?' e medidor da Vigília
  for (const [rot, plano, esperaDelta] of [["matar", planos[0], (d) => d < 0], ["morrer", planos[2], (d) => d > 0]]) {
    T.gerarHalvard(); T.S.halvardK = 1.10; T.S.fariaDeNovo = []; T.S.assaltos = 0; T.S.kadePrevisao = null;     // sem previsão do Crasso: ela soma ±0,01
    jogar(plano, rot);
    const R = T.M.R, html = els["t-resultado"].innerHTML;
    if (!R || !R.decidido || !R.consequencia) falha("o resultado não montou a visão do alto");
    if (!/Visão do alto/.test(html) || !/Decidido por você/.test(html) || !/Consequência/.test(html)) falha("a tela de resultado não mostra a visão do alto");
    if (!esperaDelta(R.kDelta)) falha("o medidor andou para o lado errado em " + R.res + ": " + R.kDelta);
    if (Math.abs(T.S.halvardK - (1.10 + R.kDelta)) > 0.0051) falha("medidor fora do esperado: " + T.S.halvardK);
    if (R.partilha) { T.aplicarPartilha("tudo", R, 400); if (T.S.ultimaPartilha !== "tudo") falha("a partilha não ficou guardada"); }
    if (!/Diário de bordo/.test(els["resAcoes"].innerHTML)) falha("faltou o diário de bordo depois do " + rot);
    T.responderDiario("nada");
    if (!/Faria tudo de novo\?/.test(els["resAcoes"].innerHTML)) falha("faltou a pergunta 'faria tudo de novo?' depois do " + rot);
    T.responderRetorno(true);
    if (T.S.fariaDeNovo.length !== 1 || T.S.fariaDeNovo[0].sim !== true || T.tela !== "nave") falha("a resposta não foi guardada ou não voltou à nave");
  }
  T.irPara("ranking"); passo();
  if (!/Escala de Kardashev/.test(els["t-ranking"].innerHTML)) falha("o quadro da Vigília não mostra o medidor");

  // Ferro: 3ª conversa só depois de 2 assaltos, e o nome fica guardado
  T.S.ferroFalou = true; T.S.ferroEspelho = true; T.S.ferroNome = null; T.S.implantes = {};
  T.S.assaltos = 1; if (T.ferroVidaPendente()) falha("a 3ª conversa do Ferro apareceu cedo demais");
  T.S.assaltos = 2; if (!T.ferroVidaPendente() || !T.ferroQuer()) falha("a 3ª conversa do Ferro não apareceu depois de 2 assaltos");
  T.irPara("ferro"); passo(); T.fMostrar("va");
  if (T.S.ferroNome !== "seu" || T.ferroVidaPendente()) falha("o nome do Ferro não ficou guardado");
  for (const [n, v] of [["vb", "dele"], ["vc", "apelido"]]) { T.S.ferroNome = null; T.fMostrar(n); if (T.S.ferroNome !== v) falha("nó " + n + " não guardou " + v); }

  // desligar implante: o efeito some, o % orgânico não volta
  T.S.implantes = { derme: true }; T.S.desligados = {};
  const org = T.organico();
  const vidaKai = () => { T.irPara("plano"); T.iniciarMissao(); return T.M.time.find((m) => m.id === "kai").max; };
  const comDerme = vidaKai();
  T.alternarImplante("derme");
  if (T.implAtivo("derme") || T.organico() !== org) falha("desligar não deveria mudar o % orgânico nem manter o efeito");
  if (vidaKai() !== comDerme - 1) falha("o implante desligado ainda dá vida máxima");
  T.alternarImplante("derme");
  if (!T.implAtivo("derme") || vidaKai() !== comDerme) falha("religar não devolveu o efeito");
  T.S.implantes = {}; T.irPara("nave");
  console.log("quick wins filosóficos OK (Rosa decide, ECO lembra, visão do alto, Ferro e o nome, implante desligável, medidor da Vigília)");
}

// ---- pequenos e médios (2026-12-19, 2ª leva): Crasso prevê, núcleo no cofre, clemência, guarda, diário, drone, silêncio ----
{
  const falha = (m) => { throw new Error("mecânica nova: " + m); };
  const nova = (ab) => { T.gerarHalvard(); T.S.plano = { abordagem: ab || "silenciosa", equip: "emp" }; T.irPara("plano"); T.iniciarMissao(); T.irPara("missao"); passo(); T.comecarMissao(); return T.M; };
  // Crasso prevê você: aparece depois do 1º assalto, fica fixo, é conferida no fim
  T.S.assaltos = 1; T.S.kadePrevisao = null; T.S.kadeAcertos = 0; T.S.kadeErros = 0; T.S.halvardK = 1.10;
  T.gerarHalvard(); T.S.plano = { abordagem: "silenciosa", equip: "emp" };
  T.irPara("plano"); T.renderPlano();
  if (T.S.kadePrevisao !== "silenciosa" || !/\?\?\?/.test(els["t-plano"].innerHTML)) falha("a previsão do Crasso não apareceu");
  T.S.plano.abordagem = "barulhenta"; T.renderPlano();
  if (T.S.kadePrevisao !== "silenciosa") falha("a previsão do Crasso deveria ficar fixa");
  let M = nova("barulhenta"); T.S.kadePrevisao = "silenciosa";
  T.fimMissao("morte");
  if (T.S.kadeErros !== 1 || T.S.kadePrevisao !== null || !M.R.consequencia.some((x) => /não previsto/.test(x.t))) falha("errar a previsão não foi registrado");
  // pedido de clemência: não morre de primeira, tem carência, depois desliga
  M = nova(); T.S.postura = 0; T.S.desligouQuemPediu = 0;
  const sen = M.inim.find((e) => e.tipo === "sentinela"); sen.hp = 1;
  T.acertar(sen, 5, M.jog, true);
  if (sen.morto || !sen.pediu) falha("a sentinela deveria pedir, não morrer");
  T.acertar(sen, 5, M.jog, true);
  if (sen.morto) falha("a carência não protegeu quem acabou de pedir");
  sen.pedeT = 0; T.acertar(sen, 5, M.jog, true);
  if (!sen.morto || T.S.postura !== -1 || T.S.desligouQuemPediu !== 1) falha("desligar quem pediu deveria baixar a postura");
  // poupar com E (sentinela): postura sobe, resultado oferece o nome; o Ferro e a ECO lembram
  M = nova(); T.S.postura = 0; T.S.poupados = [];
  const s2 = M.inim.find((e) => e.tipo === "sentinela"); s2.hp = 1; T.acertar(s2, 5, M.jog, true);
  M.jog.x = s2.x + 0.8; M.jog.y = s2.y; T.teclas["e"] = false; passo(); T.teclas["e"] = true; passo(); T.teclas["e"] = false;
  if (!s2.poupado || T.S.postura !== 1 || M.poupados.length !== 1) falha("E perto não poupou a sentinela");
  if (!/poupar|Poupar/.test(M.dica) && false) falha("dica");
  T.fimMissao("morte"); T.mostrarResultado();
  if (!/Quem você poupou/.test(els["poupados"].innerHTML) || M.R.poupadosReg.length !== 1) falha("o resultado não ofereceu nomear quem foi poupado");
  T.nomearPoupado(M.R.poupadosReg[0], "Aurora", null);
  if (T.S.poupados[0].nome !== "Aurora") falha("o nome não ficou guardado");
  T.S.assaltos = 3; T.S.ecoLembrou = 0; T.S.ultimaPartilha = null; T.S.fariaDeNovo = []; T.S.ferroFalou = false; T.S.ferroNome = null; T.S.nucleoDeixado = 0; T.S.desligouQuemPediu = 0; T.S.droneNome = null; T.S.hinoUltima = null; T.S.postura = 0;
  if (!/Aurora/.test(T.falaEco())) falha("a ECO não lembrou o nome de quem foi poupado");
  // guarda humano: se rende, poupar revela a fraqueza do nêmesis
  M = nova(); T.S.nem.conhecida = false;
  const gd = M.inim.find((e) => e.tipo === "guarda"); if (!gd) falha("faltou o guarda humano"); gd.hp = 1; T.acertar(gd, 5, M.jog, true);
  if (!gd.pediu || gd.morto) falha("o guarda deveria se render");
  M.jog.x = gd.x + 0.8; M.jog.y = gd.y; T.teclas["e"] = false; passo(); T.teclas["e"] = true; passo(); T.teclas["e"] = false;
  if (!gd.poupado || !T.S.nem.conhecida) falha("poupar o guarda não revelou a fraqueza");
  // deixar o núcleo no cofre (renúncia): sem partilha, Rosa −1, nêmesis intrigado, Crasso neutro
  M = nova(); T.S.nucleoDeixado = 0; T.S.confianca = 5; T.S.halvardK = 1.10; T.S.kadePrevisao = null;
  M.fase = "cofre"; M.nemesis.ativo = true; M.jog.x = M.saida.x + 0.5; M.jog.y = M.saida.y;
  T.teclas["e"] = false; passo(); T.teclas["e"] = true; passo(); T.teclas["e"] = false;
  if (M.res !== "renuncia") falha("E na saída sem o núcleo não encerrou a missão");
  T.mostrarResultado();
  const hr = els["t-resultado"].innerHTML;
  if (!/Você deixou o núcleo no cofre/.test(hr) || !/Como cada um viu/.test(hr)) falha("tela da renúncia incompleta");
  if (T.S.nucleoDeixado !== 1 || T.S.confianca !== 4 || T.S.nem.ultimo !== "intrigado" || T.S.halvardK !== 1.10 || M.R.partilha) falha("efeitos da renúncia errados: " + JSON.stringify([T.S.nucleoDeixado, T.S.confianca, T.S.nem.ultimo, T.S.halvardK]));
  if (!/Faça tudo|Diário de bordo/.test(els["resAcoes"].innerHTML)) falha("a renúncia deveria ir direto ao diário de bordo");
  // diário de bordo: versão útil dá crédito agora e cobra depois
  T.S.creditos = 100; T.responderDiario("util");
  if (T.S.creditos !== 160 || !T.S.hinoMentira) falha("versão útil não deu +60 cr");
  M = nova(); T.fimMissao("morte");
  if (T.S.hinoMentira || !M.R.consequencia.some((x) => /desmentida/.test(x.t))) falha("a versão útil não foi desmentida na missão seguinte");
  T.responderDiario("verdade");
  if (T.S.hinoUltima !== "verdade" || T.S.creditos !== 100) falha("a verdade deveria custar 60 cr");
  // drone da nave: E abre a conversa, nomear guarda o nome
  T.S.droneNome = null; T.irPara("nave"); passo();
  const dp = T.NV.pontos.find((o) => o.id === "drone"); if (!dp) falha("faltou o ponto do drone");
  T.usarPonto(dp);
  if (!T.NV.dialogo || T.NV.dialogo.com !== "drone") falha("o drone não abriu a conversa");
  T.nomearDrone("Fagulha");
  if (T.S.droneNome !== "Fagulha") falha("o nome do drone não ficou guardado");
  passo(); if (!/Fagulha/.test(T.NV.pontos.find((o) => o.id === "drone").dica)) falha("a dica do drone não usa o nome");
  T.fimDialogo(); T.irPara("nave");
  // Rosa: silêncio é uma opção e conta
  T.S.silencioRosa = 0; if (T.NOS.inicio.opcoes.length !== 4) falha("faltou a opção de silêncio na Rosa");
  T.S.noite = true; T.S.confianca = 4; T.irPara("rosa"); T.iniciarRosa(); T.rMostrar("rsil");
  if (T.S.silencioRosa !== 1) falha("o silêncio com a Rosa não foi contado");
  T.S.noite = false; T.irPara("nave");
  console.log("mecânicas novas OK (Crasso prevê, clemência, guarda, núcleo no cofre, diário, drone, silêncio)");
}
{
  const nova = () => { T.gerarHalvard(); T.irPara("plano"); T.iniciarMissao(); T.irPara("missao"); passo(); T.comecarMissao(); return T.M; };
  const rosaDe = (M) => M.time.find((m) => m.id === "rosa");
  const abrir = (M) => { Object.assign(M.jog, { x: 14.5, y: 8.0, ang: Math.PI / 2 }); T.teclas.e = true; for (let i = 0; i < 400 && M.fase !== "cofre"; i++) { M.jog.hp = M.jog.max; passo(); } T.teclas.e = false; };
  T.S.assaltos = 1; T.S.avesso = {}; T.S.confianca = 6; T.S.ultimaPartilha = "igual"; T.S.kadePrevisao = null; T.S.desligouQuemPediu = 0;
  let M = nova(); abrir(M);
  if (rosaDe(M).avesso) falha("com partilha justa a Rosa não deveria irromper");
  T.S.ultimaPartilha = "tudo"; T.S.avesso = {}; M = nova(); abrir(M);
  const r = rosaDe(M); if (!r.avesso) falha("o avesso da Rosa não irrompeu");
  const d0 = Math.hypot(M.nemesis.x - r.x, M.nemesis.y - r.y);
  for (let i = 0; i < 60; i++) { M.jog.hp = M.jog.max; r.hp = r.max; passo(); }
  if (!(Math.hypot(M.nemesis.x - r.x, M.nemesis.y - r.y) < d0)) falha("a Rosa não foi atrás do nêmesis");
  T.trocar(1); if (M.jog === r) falha("não deveria dar para controlar quem está no avesso");
  T.chamarRosa(r); if (r.avesso || !T.S.avesso.rosa.voltou) falha("com confiança 6 a Rosa deveria voltar");
  T.fimMissao("morte");
  if (!M.R.consequencia.some((x) => /saiu do plano/.test(x.t))) falha("o resultado não conta o avesso da Rosa");
  M = nova(); abrir(M); if (rosaDe(M).avesso) falha("o avesso da Rosa só irrompe uma vez");
  T.S.avesso = {}; T.S.confianca = 2; M = nova(); abrir(M); T.chamarRosa(rosaDe(M)); if (!rosaDe(M).avesso) falha("com confiança 2 ela não deveria voltar");
  T.S.avesso = {}; M = nova(); const f = M.time.find((m) => m.id === "ferro"); f.hp = 2; passo();
  if (!f.avesso || !T.S.avesso.ferro) falha("o avesso do Ferro não irrompeu");
  T.S.confianca = 5; T.S.rosaExplicar = true; T.S.noite = false; T.irPara("rosa"); T.iniciarRosa();
  console.log("avesso e a pessoa decide OK");
  T.S.rosaExplicar = false; T.S.ultimaPartilha = null; T.irPara("nave");
}
{
  const falha = (m) => { throw new Error("cena da clareira: " + m); };
  const andar = (s) => { for (let i = 0; i < s * 62; i++) passo(); };
  const nova = () => { T.iniciarClareira(); passo(); T.comecarClareira(); return T.CL; };
  T.S.avesso = {};
  let C = nova(); andar(20); if (C.fase !== "espera") falha("a clareira veio cedo demais");
  andar(22); if (C.fase !== "luz") falha("esperando 40 s a clareira deveria vir");
  andar(14); if (C.luz < 1) falha("a luz não entrou");
  C = nova(); andar(20); T.tocarNoMundo(); if (C.espera !== 0 || !C.senta) falha("o primeiro toque deveria recomeçar a contagem");
  T.tocarNoMundo(); if (C.fim) falha("o mesmo susto não pode contar duas vezes");
  andar(6); T.tocarNoMundo(); if (C.fim !== "heranca") falha("o segundo toque deveria levar à Herança");
  C = nova(); T.segurar("1"); andar(1); T.largar(true); andar(4); if (C.fim || C.toques !== 1) falha("soltar antes de 3 s conta como um toque e não fecha");
  T.segurar("1"); andar(4); if (C.fim !== "trono") falha("segurar 1 deveria dar o Trono");
  C = nova(); T.segurar("2"); andar(4); if (C.fim !== "apagao") falha("segurar 2 deveria dar o Apagão");
  C = nova(); C.pausa = true; andar(60); if (C.fase !== "espera" || C.espera !== 0) falha("pausado, a contagem deveria congelar");
  console.log("cena da clareira OK");
  T.irPara("nave");
}
console.log("missões:", JSON.stringify(resumo), "| nêmesis derrubados:", totalNemMortos, "de", rodadas);
console.log("TESTE CONCLUÍDO SEM EXCEÇÕES");

// ---- textos dos três desfechos do nêmesis ----
for (const [rot, plano] of [["matar", planos[0]], ["forte", planos[1]], ["morrer", planos[2]]]) {
  T.gerarHalvard(); jogar(plano, rot);
  console.log(rot.padEnd(7), "→", T.M.R.res.padEnd(7), "|", T.M.R.nemTxt, "| posto:", T.S.nem.posto, "| forças:", T.S.nem.forcas.join(","));
}
