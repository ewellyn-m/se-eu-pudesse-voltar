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

  // começa sozinha em toda página
  document.addEventListener("DOMContentLoaded", iniciar);

  return {
    iniciar, alternar, cenario, definirVolume, definirVolumeAmbiente,
    tocando: () => !musica.paused, aoMudar: fn => ouvintes.add(fn)
  };
})();
