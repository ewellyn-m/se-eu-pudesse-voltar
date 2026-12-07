/*
 * Som do jogo: música de fundo + som ambiente.
 *
 * Música: src/musicas/trilha.mp3 toca em todas as páginas. Nos cenários da loja de lámen,
 * troca para trilhaLamen.mp3. A posição de cada música é guardada ao sair da página e
 * retomada na próxima, para não recomeçar do zero a cada clique.
 *
 * Ambiente: só dentro dos capítulos. Cada cenário pode ter um som de fundo (escola, rua,
 * casa, loja de lámen). Para mudar qual cenário usa qual som, mexa nas listas abaixo.
 *
 * Volumes: config.volume (música) e config.volumeAmbiente. Volume 0 = desligado.
 */
const Musica = (() => {
  const PASTA = "src/musicas/";
  const TRILHA_PADRAO = "trilha";
  const CHAVE_POSICAO = "seeupudessevoltar.musica.posicoes";

  /* ---------- qual som em qual cenário ---------- */
  const AMBIENTES = {
    AmbienteMurmurioAbafadoEscola: [
      "sala-de-aula", "corredor", "patio", "banheiro", "vestiario", "clube-leitura", "laboratorio",
      "terraco", "patio-fundos", "sala-castigo", "saida-colegio", "fundos-ginasio", "escadaria-escola", "armario"
    ],
    AmbienteRua: [
      "rua", "rua-noite", "beco", "beco-noite", "beco-mercado", "rua-padaria", "rua-padaria-noite",
      "frente-karaoke", "frente-lamen", "frente-lamen-noite", "fundos-lamen", "praca-estacao",
      "estacao-dia", "estacao-por-do-sol", "parquinho", "parquinho-noite", "parquinho-tarde",
      "ponte", "beira-rio", "beira-rio-noite", "mioruachuva", "frente-casa-sn", "frente-casa-sn-noite",
      "frente-casa-sn-tarde", "frente-casa-sn-chuva", "frente-casa-reina", "casa-takeo",
      "frente-shopping", "doca-mercado", "bicicletario", "frente-fliperama", "frente-casa-reina-noite",
      "casa-takeo-noite", "patio-apreendidos", "estacionamento-topo"
    ],
    AmbienteCasa: [
      "sala-de-estar", "cozinha", "quarto", "apartamento", "sala-sn", "sala-sn-noite", "sala-sn-chuva",
      "sala-sn-escuro", "cozinha-sn-chuva", "quarto-sn-noite", "casa-reina", "cozinha-reina",
      "quarto-reina", "casa-takeo-sala", "casa-blake", "casa-blake-noite", "quarto-sn", "cozinha-sn-noite",
      "cozinha-blake", "quarto-hana", "quarto-mio", "quarto-mio-noite"
    ],
    AmbienteRestauranteLamen: ["loja-lamen", "loja-lamen-noite"],
    "Lan House (loop)": ["lan-house"],
    "Fliperama Abandonado (loop)": ["fliperama-midorata"],
    "Festa Adolescente (loop)": ["festa-reina", "jardim-reina", "piscina-reina"]
  };
  const TRILHAS = {
    trilhaLamen: ["loja-lamen", "loja-lamen-noite"]
  };

  const procurar = (tabela, cenario) =>
    Object.keys(tabela).find(nome => tabela[nome].includes(cenario)) || null;

  /* ---------- posições guardadas entre páginas ---------- */
  let posicoes = {};
  try { posicoes = JSON.parse(sessionStorage.getItem(CHAVE_POSICAO)) || {}; } catch { /* ignora */ }

  /* ---------- os dois tocadores ---------- */
  const musica = new Audio();
  musica.loop = true;
  const ambiente = new Audio();
  ambiente.loop = true;
  let trilhaAtual = null;
  let ambienteAtual = null;

  const ouvintes = new Set();
  const avisar = () => ouvintes.forEach(fn => fn(!musica.paused));
  musica.addEventListener("play", avisar);
  musica.addEventListener("pause", avisar);

  addEventListener("pagehide", () => {
    if (trilhaAtual) posicoes[trilhaAtual] = musica.currentTime;
    try { sessionStorage.setItem(CHAVE_POSICAO, JSON.stringify(posicoes)); } catch { /* ignora */ }
  });

  const ligado = () => Estado.config.musica !== false;

  let esperandoClique = false;
  function tocar(audio, volume) {
    if (!ligado() || volume <= 0) { audio.pause(); return; }
    audio.volume = volume;
    if (!audio.paused || !audio.src) return;
    audio.play().catch(() => {
      // o navegador bloqueou o som até o jogador interagir: tenta de novo no primeiro clique/tecla
      if (esperandoClique) return;
      esperandoClique = true;
      const tentar = () => {
        esperandoClique = false;
        removeEventListener("pointerdown", tentar);
        removeEventListener("keydown", tentar);
        iniciar();
      };
      addEventListener("pointerdown", tentar);
      addEventListener("keydown", tentar);
    });
  }

  function trocarTrilha(nome) {
    if (nome === trilhaAtual) return;
    if (trilhaAtual) posicoes[trilhaAtual] = musica.currentTime;
    trilhaAtual = nome;
    musica.src = caminho(PASTA + encodeURIComponent(nome) + ".mp3");
    const pos = Number(posicoes[nome]);
    if (pos) musica.addEventListener("loadedmetadata", () => { musica.currentTime = pos; }, { once: true });
    tocar(musica, Estado.config.volume);
  }

  function trocarAmbiente(nome) {
    if (nome === ambienteAtual) return;
    ambienteAtual = nome;
    if (!nome) { ambiente.pause(); ambiente.removeAttribute("src"); return; }
    ambiente.src = caminho(PASTA + encodeURIComponent(nome) + ".mp3");
    tocar(ambiente, Estado.config.volumeAmbiente);
  }

  function iniciar() {
    if (!trilhaAtual) trocarTrilha(TRILHA_PADRAO);
    tocar(musica, Estado.config.volume);
    if (ambienteAtual) tocar(ambiente, Estado.config.volumeAmbiente);
  }

  /* Chamado pelo motor quando o cenário muda */
  function cenario(nome) {
    trocarTrilha(procurar(TRILHAS, nome) || TRILHA_PADRAO);
    trocarAmbiente(procurar(AMBIENTES, nome));
  }

  /* Botão "Música" do capítulo: liga/desliga todo o som */
  function alternar() {
    Estado.config.musica = !ligado();
    Estado.salvarConfig();
    if (ligado()) iniciar(); else { musica.pause(); ambiente.pause(); }
    avisar();
  }

  // mexer numa barra de volume religa o som, se ele estava desligado pelo botão
  function religar(valor) {
    if (valor > 0 && !ligado()) { Estado.config.musica = true; avisar(); }
  }

  function definirVolume(valor) {
    religar(valor);
    Estado.config.volume = valor;
    Estado.salvarConfig();
    tocar(musica, valor);
    if (ambienteAtual) tocar(ambiente, Estado.config.volumeAmbiente);
  }

  function definirVolumeAmbiente(valor) {
    religar(valor);
    Estado.config.volumeAmbiente = valor;
    Estado.salvarConfig();
    if (ambienteAtual) tocar(ambiente, valor);
    tocar(musica, Estado.config.volume);
  }

  /* ---------- painel de som (engrenagem) ---------- */
  const ICONE_ENGRENAGEM = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6a.5.5 0 0 0 .1-.6l-2-3.5a.5.5 0 0 0-.6-.2l-2.5 1a7.3 7.3 0 0 0-1.7-1l-.4-2.6a.5.5 0 0 0-.5-.5h-4a.5.5 0 0 0-.5.4l-.4 2.7c-.6.3-1.2.6-1.7 1l-2.5-1a.5.5 0 0 0-.6.2l-2 3.5a.5.5 0 0 0 .1.6L4.6 11a7.5 7.5 0 0 0 0 2l-2.1 1.6a.5.5 0 0 0-.1.6l2 3.5c.1.2.4.3.6.2l2.5-1c.5.4 1.1.7 1.7 1l.4 2.6c0 .3.3.5.5.5h4c.3 0 .5-.2.5-.4l.4-2.7c.6-.3 1.2-.6 1.7-1l2.5 1c.2.1.5 0 .6-.2l2-3.5a.5.5 0 0 0-.1-.6L19.4 13zM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/></svg>`;

  const ESTILO_PAINEL = `
    .som-engrenagem { position: fixed; bottom: 1.2rem; left: 1.2rem; z-index: 60; width: 46px; height: 46px;
      display: grid; place-items: center; border: none; border-radius: 12px; cursor: pointer;
      background: var(--papel, #fff); color: var(--destaque, #d6606c);
      box-shadow: 0 4px 14px rgba(60, 30, 40, .18); transition: transform .2s; }
    .som-engrenagem:hover { transform: rotate(30deg); }
    .som-engrenagem svg { width: 26px; height: 26px; }
    .som-painel { position: fixed; z-index: 61; width: 210px; padding: 1rem 1.1rem 1.1rem;
      border-radius: 14px; background: var(--papel, #fff); color: var(--tinta, #3a2e35);
      font-family: var(--fonte, sans-serif); box-shadow: 0 10px 30px rgba(60, 30, 40, .22); }
    .som-painel[hidden] { display: none; }
    .som-linha { display: block; margin-bottom: .9rem; }
    .som-linha:last-of-type { margin-bottom: .6rem; }
    .som-titulo { display: flex; align-items: center; gap: .45rem; font-weight: 800; font-size: 1rem; margin-bottom: .35rem; }
    .som-titulo b { font-size: 1.15rem; }
    .som-musica .som-titulo { color: #7a6f75; }
    .som-ambiente .som-titulo { color: #d6406c; }
    .som-linha input[type=range] { width: 100%; height: 8px; border-radius: 99px; appearance: none; -webkit-appearance: none;
      background: linear-gradient(to right, var(--cor) var(--cheio), #e4dde0 var(--cheio)); cursor: pointer; }
    .som-musica { --cor: #9a9196; }
    .som-ambiente { --cor: #e8507c; }
    .som-linha input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 22px; border-radius: 5px;
      background: #fff; border: 1px solid #cfc6ca; box-shadow: 0 1px 4px rgba(0,0,0,.25); }
    .som-linha input[type=range]::-moz-range-thumb { width: 16px; height: 22px; border-radius: 5px;
      background: #fff; border: 1px solid #cfc6ca; box-shadow: 0 1px 4px rgba(0,0,0,.25); }
    .som-mudo { width: 100%; padding: .45rem; border: none; border-radius: 99px; cursor: pointer; font-weight: 800;
      font-size: .8rem; letter-spacing: .05em; text-transform: uppercase; background: #ece6e8; color: #6a5d63; }
    .som-mudo[aria-pressed="true"] { background: var(--destaque, #d6606c); color: #fff; }`;

  let painel = null;
  function montarPainel() {
    if (painel) return painel;
    const estilo = document.createElement("style");
    estilo.textContent = ESTILO_PAINEL;
    document.head.append(estilo);
    painel = document.createElement("div");
    painel.className = "som-painel";
    painel.hidden = true;
    painel.setAttribute("role", "dialog");
    painel.setAttribute("aria-label", "Som");
    painel.innerHTML = `
      <label class="som-linha som-musica"><span class="som-titulo"><b>♫</b> Músicas</span>
        <input type="range" min="0" max="1" step="0.05" data-som="volume"></label>
      <label class="som-linha som-ambiente"><span class="som-titulo"><b>♪</b> Ambientes</span>
        <input type="range" min="0" max="1" step="0.05" data-som="volumeAmbiente"></label>
      <button type="button" class="som-mudo" data-som-mudo></button>`;
    document.body.append(painel);
    painel.addEventListener("pointerdown", e => e.stopPropagation());
    painel.addEventListener("click", e => e.stopPropagation());
    painel.querySelectorAll("[data-som]").forEach(input => {
      input.oninput = () => {
        const v = Number(input.value);
        if (input.dataset.som === "volume") definirVolume(v); else definirVolumeAmbiente(v);
        pintar();
      };
    });
    painel.querySelector("[data-som-mudo]").onclick = () => { alternar(); pintar(); };
    document.addEventListener("pointerdown", e => {
      if (!painel.hidden && !painel.contains(e.target) && !e.target.closest("[data-abre-som]")) fecharPainel();
    });
    addEventListener("keydown", e => { if (e.key === "Escape" && !painel.hidden) { e.stopPropagation(); fecharPainel(); } }, true);
    return painel;
  }

  function pintar() {
    if (!painel) return;
    painel.querySelectorAll("[data-som]").forEach(input => {
      input.value = Estado.config[input.dataset.som];
      input.style.setProperty("--cheio", `${input.value * 100}%`);
    });
    const mudo = painel.querySelector("[data-som-mudo]");
    mudo.setAttribute("aria-pressed", String(!ligado()));
    mudo.textContent = ligado() ? "Silenciar tudo" : "Som desligado — ligar";
  }

  /* Abre o painel ao lado do botão que foi clicado */
  function abrirPainel(botao) {
    montarPainel();
    if (!painel.hidden) { fecharPainel(); return; }
    pintar();
    painel.hidden = false;
    const r = botao.getBoundingClientRect();
    const largura = painel.offsetWidth;
    const altura = painel.offsetHeight;
    let esquerda = r.right + 10, topo = r.bottom - altura;            // ao lado do botão
    if (esquerda + largura > innerWidth - 8) {                        // sem espaço do lado: embaixo
      esquerda = Math.max(8, r.right - largura);
      topo = r.bottom + 8;
    }
    topo = Math.min(Math.max(8, topo), innerHeight - altura - 8);
    painel.style.left = `${esquerda}px`;
    painel.style.top = `${topo}px`;
  }

  function fecharPainel() { if (painel) painel.hidden = true; }

  function colocarEngrenagem() {
    // no capítulo o botão "Som" do HUD abre o painel; nas outras páginas aparece a engrenagem
    if (document.querySelector('[data-acao="musica"]')) return;
    montarPainel();
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "som-engrenagem";
    botao.title = "Som";
    botao.setAttribute("aria-label", "Som");
    botao.dataset.abreSom = "";
    botao.innerHTML = ICONE_ENGRENAGEM;
    botao.onclick = e => { e.stopPropagation(); abrirPainel(botao); };
    document.body.append(botao);
  }

  // começa sozinha em toda página
  document.addEventListener("DOMContentLoaded", () => { iniciar(); colocarEngrenagem(); });

  return {
    iniciar, alternar, cenario, definirVolume, definirVolumeAmbiente, abrirPainel, fecharPainel,
    tocando: () => !musica.paused, aoMudar: fn => ouvintes.add(fn)
  };
})();
