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
 *    img:   (opcional) nome do arquivo dentro de src/imagens/galeria/.
 *           Sem "img", o nome é automático:  episodio + número + "-" + Nome + "Rota.png"
 *             ex.: episodio1-KaitoRota.png · episodio1-TakeoRota.png · episodio52-VictorRota.png
 *           Enquanto o arquivo não existir na pasta, a imagem é liberada normalmente,
 *           mas aparece um cartãozinho "imagem em breve" no lugar dela.
 *    foto:  (opcional) usa uma foto que já existe em Fotos (dados/personagens.js),
 *           ex.: "kaito-sn-34". Ela é liberada quando a cena com essa foto aparece.
 *    titulo:(opcional) legenda da imagem. Sem título, aparece "Rota Kaito" etc.
 *
 *  Para trocar a cena que libera, é só mudar "cena". Para pôr a imagem, é só salvar
 *  o arquivo em src/imagens/galeria/ com o nome automático (não precisa mexer aqui).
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
    { rota: "takeo", cena: "rA_18" },   // ele enfaixa a mão dela
    { rota: "kaito", cena: "rB_03" },   // a bola de tênis na arquibancada
    { rota: "blake", cena: "rC_25" },   // "Você fez certo em me chamar"
    { rota: "ryuji", cena: "rD_08" }    // ele pula a janela do castigo
  ],
  capitulo2: [
    { rota: "takeo", cena: "c7_8a_3" },  // no galpão, ela levanta ele do chão (só se escolher salvar o Takeo)
    { rota: "kaito", cena: "c3_31" },    // ele dá os sapatos dele pra ela
    { rota: "blake", cena: "c6_05" },    // o banco do vestiário
    { rota: "ryuji", cena: "c5_08" }     // a marmita de coelhinho
  ],
  capitulo3: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo4: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo5: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo6: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo7: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo8: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo9: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo10: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo11: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo12: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo13: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo14: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo15: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo16: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo17: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo18: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo19: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo20: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo21: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo22: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo23: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo24: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo25: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo26: [
    { rota: "kaito" },
    { rota: "takeo" },
    { rota: "blake" },
    { rota: "ryuji" },
    { rota: "victor" }
  ],
  capitulo27: [
    { rota: "kaito", cena: "fim_k0" },
    { rota: "takeo", cena: "fim_t0" },
    { rota: "blake", cena: "fim_b0" },
    { rota: "ryuji", cena: "fim_r0" },
    { rota: "victor", cena: "fim_v0" }
  ],
  capitulo28: [
    { rota: "kaito", cena: "r1k_01" },
    { rota: "takeo", cena: "r1t_01" },
    { rota: "blake", cena: "r1b_01" },
    { rota: "ryuji", cena: "r1r_01" },
    { rota: "victor", cena: "r1v_01" }
  ],
  capitulo29: [
    { rota: "kaito", cena: "rk_cam" },
    { rota: "takeo", cena: "rt_cam" },
    { rota: "blake", cena: "rb_cam" },
    { rota: "ryuji", cena: "rr_cam" },
    { rota: "victor", cena: "rv_cam" }
  ],
  capitulo30: [
    { rota: "kaito", cena: "rk_01" },
    { rota: "takeo", cena: "c3_takeo_vem" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo31: [
    { rota: "kaito", cena: "c1_rk" },
    { rota: "takeo", cena: "c1_rt" },
    { rota: "blake", cena: "c1_rb" },
    { rota: "ryuji", cena: "c1_rr" },
    { rota: "victor", cena: "c1_rv" }
  ],
  capitulo32: [
    { rota: "kaito", cena: "rk_01" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo33: [
    { rota: "kaito", cena: "rk_01" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo34: [
    { rota: "kaito", foto: "kaito-sn-34" },
    { rota: "takeo", foto: "takeo-sn-34" },
    { rota: "blake", foto: "blake-sn-34", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", foto: "victor-sn-34" }
  ],
  capitulo35: [
    { rota: "kaito", cena: "rk_01" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo36: [
    { rota: "kaito", cena: "rk_01" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo37: [
    { rota: "kaito", cena: "rk_01" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo38: [
    { rota: "kaito", cena: "rk_01" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo39: [
    { rota: "kaito", cena: "rk_01" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo40: [
    { rota: "kaito", cena: "rk_01" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo41: [
    { rota: "kaito", cena: "rk_01" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo42: [
    { rota: "kaito", cena: "rk_01" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo43: [
    { rota: "kaito", cena: "c8_11k" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo44: [
    { rota: "kaito", cena: "rk_01" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo45: [
    { rota: "kaito", cena: "rk_01" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo46: [
    { rota: "kaito", cena: "c4_21k" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo47: [
    { rota: "kaito", cena: "rk_01" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo48: [
    { rota: "kaito", cena: "c4_35k" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo49: [
    { rota: "kaito", cena: "rk_01" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo50: [
    { rota: "kaito", cena: "rk_01" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo51: [
    { rota: "kaito", cena: "c4_k01" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ],
  capitulo52: [
    { rota: "kaito", cena: "rk_01" },
    { rota: "takeo", cena: "rt_01" },
    { rota: "blake", cena: "rb_01" },
    { rota: "ryuji", cena: "rr_01" },
    { rota: "victor", cena: "rv_01" }
  ]
};
