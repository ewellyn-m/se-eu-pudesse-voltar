/*
 * imagens.html — "Minhas imagens": por capítulo, uma foto por rota.
 * As fotos começam bloqueadas e são liberadas no jogo (ver dados/galeria.js).
 */
document.addEventListener("DOMContentLoaded", () => {
  const lista = $("[data-lista-imagens]");
  const modal = $("[data-modal-imagem]");
  const NOMES = { kaito: "Kaito", takeo: "Takeo", blake: "Blake", ryuji: "Ryuji", victor: "Victor" };
  const ROTAS_DESDE = 27;   // capítulo em que a rota é escolhida

  // Quem já terminou um capítulo com rota ganha a imagem da rota escolhida
  const flags = Estado.acumulado().flags || [];
  const rotaEscolhida = (flags.find(f => /^Rota_/.test(f)) || "").replace("Rota_", "").toLowerCase();

  const idDa = (capitulo, img) => img.id || `${capitulo}:${img.rota}`;
  // arquivo: foto que já existe em Fotos, o "img" escrito em galeria.js ou, sem ele, episodioN-NomeRota.png
  const arquivo = (capitulo, img) => img.foto && typeof Fotos !== "undefined" && Fotos[img.foto] ? Fotos[img.foto].img
    : img.foto ? null
    : caminho("src/imagens/galeria/" + (img.img || `episodio${capitulo.replace("capitulo", "")}-${NOMES[img.rota] || img.rota}Rota.png`));
  const legenda = img => img.titulo || (NOMES[img.rota] ? `Rota ${NOMES[img.rota]}` : "");

  let total = 0, liberadas = 0;

  Capitulos.forEach((cap, i) => {
    const imagens = Galeria[cap.id];
    if (!imagens?.length) return;

    const concluido = Estado.concluido(cap.id);
    if (concluido && cap.numero >= ROTAS_DESDE && rotaEscolhida) {
      imagens.filter(img => img.rota === rotaEscolhida).forEach(img => Estado.liberarImagem(idDa(cap.id, img)));
    }

    const anterior = Capitulos[i - 1];
    const podeJogar = !anterior || Estado.concluido(anterior.id);
    const abertas = imagens.filter(img => Estado.imagemLiberada(idDa(cap.id, img))).length;
    total += imagens.length;
    liberadas += abertas;

    const secao = document.createElement("section");
    secao.className = "capitulo-imagens";
    secao.innerHTML = `
      <header class="capitulo-imagens-topo">
        <h2 class="fita">Capítulo ${cap.numero} · ${escapar(cap.titulo)}</h2>
        <span class="contador ${abertas === imagens.length ? "completo" : ""}">${abertas} / ${imagens.length}</span>
      </header>
      <ul class="fotos"></ul>
      ${podeJogar ? `<button type="button" class="botao botao-primario">${concluido ? "Jogar novamente" : "Jogar"}</button>` : ""}`;

    const ul = $(".fotos", secao);
    imagens.forEach((img, n) => {
      const aberta = Estado.imagemLiberada(idDa(cap.id, img));
      const src = aberta ? arquivo(cap.id, img) : null;
      const li = document.createElement("li");
      li.className = `foto-card ${aberta ? "liberada" : "bloqueada"}`;
      li.style.setProperty("--giro", `${[-3, 2, -1.5, 3, -2.5][n % 5]}deg`);
      li.innerHTML = aberta
        ? (src
          ? `<button type="button" class="foto-moldura" aria-label="Ver ${escapar(legenda(img))}"><img src="${src}" alt="${escapar(legenda(img))}" loading="lazy"></button>`
          : `<div class="foto-moldura sem-imagem"><span>imagem<br>em breve</span></div>`)
        : `<div class="foto-moldura" aria-label="Imagem bloqueada"><span class="cadeado" aria-hidden="true"></span></div>`;
      li.insertAdjacentHTML("beforeend", `<span class="foto-nome">${aberta ? escapar(legenda(img)) : "???"}</span>`);
      if (aberta && src) {
        // se o arquivo ainda não existe na pasta, mostra "imagem em breve"
        $("img", li).onerror = () => {
          $(".foto-moldura", li).outerHTML = `<div class="foto-moldura sem-imagem"><span>imagem<br>em breve</span></div>`;
        };
        $("button", li).onclick = () => {
          $("[data-imagem-grande]", modal).src = src;
          $("[data-imagem-legenda]", modal).textContent = `Capítulo ${cap.numero} · ${legenda(img)}`;
          modal.showModal();
        };
      }
      ul.appendChild(li);
    });

    const jogar = $(".botao", secao);
    if (jogar) {
      jogar.onclick = async () => {
        if (Estado.temJogo() && !(await confirmar("Começar este capítulo? A partida em andamento será substituída."))) return;
        irPara(cap.pagina);
      };
    }
    lista.appendChild(secao);
  });

  $("[data-resumo]").textContent = total
    ? `Você liberou ${liberadas} de ${total} imagens. Cada rota libera uma imagem diferente em cada capítulo.`
    : "Ainda não há imagens.";
});
