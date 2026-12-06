/*
 * =====================================================================
 *  IMAGENS (aba "Imagens" do menu)
 * =====================================================================
 *
 *  Cada capítulo tem uma lista de imagens, uma por rota. A imagem começa
 *  BLOQUEADA (cadeado) e é liberada quando a jogadora chega na cena marcada.
 *
 *  Campos de cada imagem:
 *    rota:  "kaito" | "takeo" | "blake" | "ryuji" | "victor"  (nome que aparece embaixo)
 *    cena:  id da cena do capítulo que libera a imagem (ex.: "rk_01").
 *           Quando a cena aparece no jogo, a imagem também aparece GRANDE na tela
 *           (igual às cenas especiais do capítulo 34) e fica liberada aqui.
 *    img:   nome do arquivo dentro de src/imagens/galeria/  (ex.: "cap52-kaito.png")
 *           Enquanto estiver null, a imagem é liberada normalmente, mas aparece
 *           um cartãozinho "imagem em breve" no lugar dela.
 *    foto:  (opcional) usa uma foto que já existe em Fotos (dados/personagens.js),
 *           ex.: "kaito-sn-34". Ela é liberada quando a cena com essa foto aparece.
 *    titulo:(opcional) legenda da imagem. Sem título, aparece "Rota Kaito" etc.
 *
 *  Para trocar a cena que libera, é só mudar "cena". Para pôr a imagem, salve o
 *  arquivo em src/imagens/galeria/ e escreva o nome dele em "img".
 *  Para colocar mais imagens num capítulo, é só acrescentar mais linhas.
 *
 *  Capítulos 1 a 26 (antes de escolher a rota): as imagens não têm "cena".
 *    No fim do capítulo, é liberada a imagem do menino de quem ela MAIS se
 *    aproximou NAQUELE capítulo (quem ganhou mais pontos de afinidade nele).
 *    Se quiser que uma delas seja liberada numa cena certa, é só pôr "cena".
 *
 *  Quem já terminou um capítulo (do 27 em diante) ganha a imagem da rota que escolheu.
 */
const Galeria = {
  capitulo1: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo2: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo3: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo4: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo5: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo6: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo7: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo8: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo9: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo10: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo11: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo12: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo13: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo14: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo15: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo16: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo17: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo18: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo19: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo20: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo21: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo22: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo23: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo24: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo25: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo26: [
    { rota: "kaito", img: null },
    { rota: "takeo", img: null },
    { rota: "blake", img: null },
    { rota: "ryuji", img: null },
    { rota: "victor", img: null }
  ],
  capitulo27: [
    { rota: "kaito", cena: "fim_k0", img: null },
    { rota: "takeo", cena: "fim_t0", img: null },
    { rota: "blake", cena: "fim_b0", img: null },
    { rota: "ryuji", cena: "fim_r0", img: null },
    { rota: "victor", cena: "fim_v0", img: null }
  ],
  capitulo28: [
    { rota: "kaito", cena: "r1k_01", img: null },
    { rota: "takeo", cena: "r1t_01", img: null },
    { rota: "blake", cena: "r1b_01", img: null },
    { rota: "ryuji", cena: "r1r_01", img: null },
    { rota: "victor", cena: "r1v_01", img: null }
  ],
  capitulo29: [
    { rota: "kaito", cena: "rk_cam", img: null },
    { rota: "takeo", cena: "rt_cam", img: null },
    { rota: "blake", cena: "rb_cam", img: null },
    { rota: "ryuji", cena: "rr_cam", img: null },
    { rota: "victor", cena: "rv_cam", img: null }
  ],
  capitulo30: [
    { rota: "kaito", cena: "rk_01", img: null },
    { rota: "takeo", cena: "c3_takeo_vem", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo31: [
    { rota: "kaito", cena: "c1_rk", img: null },
    { rota: "takeo", cena: "c1_rt", img: null },
    { rota: "blake", cena: "c1_rb", img: null },
    { rota: "ryuji", cena: "c1_rr", img: null },
    { rota: "victor", cena: "c1_rv", img: null }
  ],
  capitulo32: [
    { rota: "kaito", cena: "rk_01", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo33: [
    { rota: "kaito", cena: "rk_01", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo34: [
    { rota: "kaito", foto: "kaito-sn-34" },
    { rota: "takeo", foto: "takeo-sn-34" },
    { rota: "blake", foto: "blake-sn-34", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", foto: "victor-sn-34" }
  ],
  capitulo35: [
    { rota: "kaito", cena: "rk_01", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo36: [
    { rota: "kaito", cena: "rk_01", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo37: [
    { rota: "kaito", cena: "rk_01", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo38: [
    { rota: "kaito", cena: "rk_01", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo39: [
    { rota: "kaito", cena: "rk_01", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo40: [
    { rota: "kaito", cena: "rk_01", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo41: [
    { rota: "kaito", cena: "rk_01", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo42: [
    { rota: "kaito", cena: "rk_01", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo43: [
    { rota: "kaito", cena: "c8_11k", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo44: [
    { rota: "kaito", cena: "rk_01", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo45: [
    { rota: "kaito", cena: "rk_01", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo46: [
    { rota: "kaito", cena: "c4_21k", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo47: [
    { rota: "kaito", cena: "rk_01", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo48: [
    { rota: "kaito", cena: "c4_35k", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo49: [
    { rota: "kaito", cena: "rk_01", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo50: [
    { rota: "kaito", cena: "rk_01", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo51: [
    { rota: "kaito", cena: "c4_k01", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ],
  capitulo52: [
    { rota: "kaito", cena: "rk_01", img: null },
    { rota: "takeo", cena: "rt_01", img: null },
    { rota: "blake", cena: "rb_01", img: null },
    { rota: "ryuji", cena: "rr_01", img: null },
    { rota: "victor", cena: "rv_01", img: null }
  ]
};
