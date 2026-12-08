/*
 * =====================================================================
 *  CAPÍTULO 53 — Fogo baixo
 *  Sábado, o dia seguinte ao Capítulo 52.
 * =====================================================================
 *
 *  ROTAS: usa a flag do Cap. 27 (Rota_Kaito · Rota_Takeo · Rota_Blake · Rota_Ryuji · Rota_Victor).
 *    Bloco de rota curto no fim.
 *
 *  NARRAÇÃO: primeira pessoa, na voz da SN, no presente.
 *
 *  CONTEXTO (Cap. 52)
 *    • A mãe da SN dobrou o plantão e volta sábado às 8h. Ela não sabe que o Ren cozinhou.
 *    • Sexta às 22h, a SN levou o Ren na lan house, sem avisar o Kaito. O Victor apareceu e quase descobriu.
 *    • O Kaito só sabe do Ren se Contou_Kaito_Ren / Contou_depois / Conta_amanha. Se não souber, a SN conta tudo hoje.
 *    • O tio do Kaito guardou um pote de lámen pra SN.
 *    • O Victor chamou a SN pro ferro-velho às 10h (Vai_ferro_velho / Ferro_velho_Takeo / Outro_sabado).
 *
 *  O QUE ACONTECE
 *    • Manhã: o ovo (Amanha_faco_eu: ela cozinha / Troca_Ren: ele ensina / nenhum: café simples).
 *      A mãe chega do plantão, confere o curativo do Ren, vê a cebolinha cortada na geladeira e não fala nada.
 *    • Frente do prédio: o Kaito traz o lámen. A SN conta da lan. O Kaito não fica bravo por ciúme: fica bravo porque
 *      quem machucou o Ren ainda está por aí, e ela saiu de noite com alguém que não conseguia correr. E porque ela não ligou.
 *    • O lámen: o Ren quer saber quanto deve. Não deve nada. Ele não sabe o que fazer com isso.
 *    • Ferro-velho: o Victor procura o tanque do mesmo modelo da moto do pai. Ele fala do que viu na lan sem perguntar nada.
 *    • Noite: o Ren diz que vai embora quando a costela deixar. Ele não quer ser o motivo de ninguém gritar.
 *
 *  REGRAS
 *    • Sem xadrez no Ren. O Ren não manda mensagem. Fala pouco. Sem narrar roupa. Sem flashback.
 *    • Os meninos (Blake, Ryuji, Victor, Takeo) NÃO sabem do Ren. O Victor desconfia e escolhe não perguntar.
 *    • Kaito: poucas palavras, cara de tédio, meio sorriso. O cuidado dele é de amigo: prático, sem clima.
 *    • Victor: reservado e observador. Humor seco.
 *    • A Mãe aparece só em narração (sem fala).
 *
 *  PERSONAGENS
 *    Ren, Mãe, Kaito, Victor, Takeo, Blake, Ryuji, Hana (só mensagem/citação).
 *    Kaito e Takeo com roupa de fora da escola ("kaito:fora", "takeo:fora").
 *
 *  CENÁRIOS
 *    cozinha · frente-casa-sn · sala-sn · galpao (ferro-velho, provisório) · rua (barraca de pastel) · cozinha-sn-noite · quarto-sn-noite
 *
 *  Crie a entrada "capitulo53" em dados/capitulos.js.
 */
Roteiro.registrar("capitulo53", {
  inicio: "c1_01",
  cenas: {

    /* =================== CENA 1 — O OVO =================== */
    c1_01: { tipo: "narracao", cenario: "cozinha", transicao: "tempo", legenda: "Sábado, 7h20 — Cena 1", sprite: null, texto: "Eu acordo antes do despertador. A casa está em silêncio. Da cozinha, só o barulho da geladeira. A minha mãe chega às oito.", proxima: "c1_02" },
    c1_02: { caminhos: [
      { flag: "Amanha_faco_eu", proxima: "c1_f01" },
      { flag: "Troca_Ren", proxima: "c1_t01" }
    ], proxima: "c1_n01" },

    // --- Amanha_faco_eu: ela cozinha ---
    c1_f01: { tipo: "pensamento", texto: "Eu prometi. Hoje quem faz sou eu.", proxima: "c1_f02" },
    c1_f02: { tipo: "narracao", texto: "Eu coloco a frigideira no fogo. Quando eu viro, o Ren está encostado no batente da porta da cozinha, com a mão na costela e o pano de prato dobrado no ombro. Não trouxe extintor. Mas parece que pensou nisso.", proxima: "c1_f03" },
    c1_f03: { quem: "ren", texto: "O fogo está alto.", proxima: "c1_f04" },
    c1_f04: { quem: "eu", texto: "Fogo alto é mais rápido.", proxima: "c1_f05" },
    c1_f05: { quem: "ren", texto: "Por isso o teto.", proxima: "c1_f06" },
    c1_f06: { tipo: "narracao", texto: "Eu não abaixo o fogo. O ovo gruda. A borda queima. Eu raspo do jeito que dá, coloco no prato dele e sento na frente, de braços cruzados, esperando.", proxima: "c1_f07" },
    c1_f07: { tipo: "narracao", texto: "Ele prova. Mastiga devagar. Muito devagar.", proxima: "c1_f08" },
    c1_f08: { quem: "ren", texto: "Está salgado.", proxima: "c1_f09" },
    c1_f09: { tipo: "narracao", texto: "E come o resto. Inteiro, até a parte queimada, sem beber água no meio. Igual comeu a lasanha. Quando termina, empurra o prato vazio na minha direção com um dedo.", proxima: "c1_m01" },

    // --- Troca_Ren: ele ensina ---
    c1_t01: { tipo: "narracao", texto: "Na cozinha, o Ren já está sentado à mesa, com dois ovos na frente dele, alinhados. Esperando.", proxima: "c1_t02" },
    c1_t02: { quem: "ren", texto: "Troca. Você ensinou o jogo.", proxima: "c1_t03" },
    c1_t03: { tipo: "narracao", texto: "Ele não levanta. Fica sentado, falando, e eu faço. Ele não toca em nada. Só fala.", proxima: "c1_t04" },
    c1_t04: { quem: "ren", texto: "Fogo baixo. Mais baixo. ...Agora espera.", proxima: "c1_t05" },
    c1_t05: { quem: "eu", texto: "Esperar o quê? Não está acontecendo nada.", proxima: "c1_t06" },
    c1_t06: { quem: "ren", texto: "É isso que tem que acontecer. Nada. Por um tempo.", proxima: "c1_t07" },
    c1_t07: { tipo: "narracao", texto: "Eu espero. É a coisa mais difícil que eu faço na semana. Quando ele fala “agora”, eu mexo, e o ovo fica amarelo, macio, sem nenhuma borda queimada. Eu fico olhando para a frigideira como se ela tivesse feito um truque.", proxima: "c1_t08" },
    c1_t08: { quem: "ren", texto: "Viu. Não precisa de força.", proxima: "c1_t09" },
    c1_t09: { tipo: "pensamento", texto: "Ele não sabe da minha força. Ele não tinha como saber. Mesmo assim, é a frase mais certa que alguém me disse esse mês.", proxima: "c1_m01" },

    // --- nenhum dos dois ---
    c1_n01: { tipo: "narracao", texto: "Eu passo o café no coador de pano, devagar, do jeito que a minha mãe faz. Na sala, o Ren está acordado, deitado, olhando para o teto da cozinha pela porta aberta. Para a marca do ovo.", proxima: "c1_n02" },
    c1_n02: { quem: "eu", texto: "Para de olhar pra marca.", proxima: "c1_n03" },
    c1_n03: { quem: "ren", texto: "Eu estou tentando entender a física.", proxima: "c1_n04" },
    c1_n04: { tipo: "narracao", texto: "Eu levo o café até ele. Ele senta com uma careta e segura a xícara com as duas mãos, mesmo doendo.", proxima: "c1_m01" },

    // (todas as opções continuam aqui)
    c1_m01: { tipo: "narracao", transicao: "tempo", legenda: "8h05", texto: "A porta abre. A minha mãe, de volta do plantão dobrado, com a bolsa escorregando do ombro e olheira até o queixo. Ela não fala oi. Larga a bolsa no chão e vai direto para o sofá.", proxima: "c1_m02" },
    c1_m02: { tipo: "narracao", texto: "Ela confere o curativo da costela do Ren com dois dedos, do jeito que confere paciente. Olha o olho roxo contra a luz da janela. O Ren fica parado, quieto, como quem está sendo examinado por alguém com mais autoridade que um médico.", proxima: "c1_m03" },
    c1_m03: { tipo: "narracao", texto: "Depois ela abre a geladeira para guardar a marmita do hospital. Vê o pote de cebolinha cortada. A cebolinha que eu nunca corto. Fecha a geladeira. Olha para o Ren. O Ren olha para o chão.", proxima: "c1_m04" },
    c1_m04: { tipo: "narracao", texto: "Ela não fala nada. Passa a mão no cabelo dele uma vez, rápido, do jeito que faz comigo quando eu estou doente. E vai para o quarto dormir.", proxima: "c1_m05" },
    c1_m05: { tipo: "pensamento", texto: "Ela sempre sabe. Ela só escolhe quando falar.", proxima: "c1_m06" },
    c1_m06: { tipo: "narracao", texto: "O Ren fica um tempo olhando para a porta do quarto dela. Depois para a mão dele mesmo, apoiada no joelho. Ele não fala nada. Mas não volta a deitar por um bom tempo.", proxima: "c2_01" },

    /* =================== CENA 2 — O LÁMEN =================== */
    c2_01: { tipo: "narracao", cenario: "frente-casa-sn", transicao: "tempo", legenda: "9h — Cena 2", sprite: "kaito:fora", texto: "O meu celular vibra. Uma palavra: “Embaixo.” Na frente do prédio, o Kaito, encostado na moto. No banco, um pote de lámen embrulhado num pano de prato listrado, amarrado em cima com um nó. Ainda sai um pouco de vapor pelo canto.", proxima: "c2_02" },
    c2_02: { quem: "kaito", texto: "O tio mandou. Ainda quente.", proxima: "c2_03" },
    c2_03: { quem: "eu", texto: "Você veio só pra isso?", proxima: "c2_04" },
    c2_04: { quem: "kaito", texto: "Ele falou que se esfriasse a culpa era minha.", proxima: "c2_05" },
    c2_05: { tipo: "narracao", texto: "Ele está com a mesma olheira de ontem. Talvez pior. Nas costas da mão, a queimadura está brilhando de pomada. Eu pego o pote. Está quente nas minhas mãos. E eu sei que não vou conseguir subir com ele sem falar.", proxima: "c2_06" },
    c2_06: { caminhos: [
      { flag: "Conto_amanha_lan", proxima: "c2_06c" }
    ], proxima: "c2_07" },
    c2_06c: { quem: "kaito", texto: "A coisa. Pessoalmente.", proxima: "c2_06c2" },
    c2_06c2: { tipo: "narracao", texto: "Ele lembrou. Claro que lembrou. Ele deve ter pensado nisso a noite inteira, lavando panela.", proxima: "c2_07" },
    c2_07: { caminhos: [
      { flag: "Contou_Kaito_Ren", proxima: "c2_k01" },
      { flag: "Contou_depois", proxima: "c2_k01" },
      { flag: "Conta_amanha", proxima: "c2_k01" }
    ], proxima: "c2_n01" },

    // --- o Kaito já sabe do Ren ---
    c2_k01: { quem: "eu", texto: "Ontem eu levei o Ren na lan.", proxima: "c2_k02" },
    c2_k02: { quem: "kaito", texto: "Que horas?", proxima: "c2_k03" },
    c2_k03: { quem: "eu", texto: "Dez.", proxima: "c2_k04" },
    c2_k04: { quem: "kaito", texto: "Da noite.", proxima: "c2_k05" },
    c2_k05: { quem: "eu", texto: "Da noite.", proxima: "c2_k06" },
    c2_k06: { tipo: "narracao", texto: "Ele não fala nada. Tira o capacete do guidão, coloca de volta. Tira de novo. É a primeira vez que eu vejo o Kaito sem saber o que fazer com as mãos.", proxima: "c2_k07" },
    c2_k07: { quem: "kaito", texto: "Eu falei pra ligar.", proxima: "c2_k08" },
    c2_k08: { quem: "eu", texto: "Não aconteceu nada.", proxima: "c2_k09" },
    c2_k09: { quem: "kaito", texto: "Eu falei pra ligar mesmo assim.", proxima: "c2_d01" },

    // --- o Kaito não sabe do Ren ---
    c2_n01: { quem: "eu", texto: "Kaito. Tem uma coisa que eu não te contei.", proxima: "c2_n02" },
    c2_n02: { tipo: "narracao", texto: "Ele espera. Eu olho para a janela do quarto andar. Ele olha junto.", proxima: "c2_n03" },
    c2_n03: { quem: "eu", texto: "O Ren não está gripado. Está no meu sofá. Machucado. Costela quebrada, olho roxo. Faz uns dias.", proxima: "c2_n04" },
    c2_n04: { tipo: "narracao", texto: "O Kaito não muda a cara. Mas para de piscar.", proxima: "c2_n05" },
    c2_n05: { quem: "kaito", texto: "Uns dias.", proxima: "c2_n06" },
    c2_n06: { quem: "eu", texto: "Ele pediu pra eu não contar. Pra ninguém.", proxima: "c2_n07" },
    c2_n07: { quem: "kaito", texto: "...Tá.", proxima: "c2_n08" },
    c2_n08: { quem: "eu", texto: "E ontem à noite eu levei ele na lan. Às dez.", proxima: "c2_n09" },
    c2_n09: { tipo: "narracao", texto: "Ele tira o capacete do guidão, coloca de volta. Tira de novo. É a primeira vez que eu vejo o Kaito sem saber o que fazer com as mãos.", proxima: "c2_n10" },
    c2_n10: { quem: "kaito", texto: "Ontem eu falei: qualquer coisa, liga.", proxima: "c2_d01" },

    // (os dois caminhos continuam aqui)
    c2_d01: { tipo: "narracao", texto: "Ele não grita. O Kaito nunca grita. Mas a voz dele sai mais dura do que eu já ouvi, e a senhora do segundo andar, que estava regando a planta da janela, para de regar.", proxima: "c2_d02" },
    c2_d02: { quem: "kaito", texto: "Alguém quebrou a costela dele. Essa pessoa ainda está por aí. E você saiu de noite com ele. Sozinha. Com ele sem conseguir nem correr.", proxima: "c2_d03" },
    c2_d03: { tipo: "pensamento", texto: "Eu pensei na costela. Eu pensei no capuz. Eu pensei no Victor. Eu não pensei em quem fez a costela.", proxima: "c2_esc1" },

    // ▶ ESCOLHA 1 — O Kaito
    c2_esc1: { escolhas: [
      { texto: "A. “Você tem razão. Eu devia ter ligado.”", proxima: "c2_1a_1", pontos: { kaito: 3 }, flags: ["Admitiu_Kaito"] },
      { texto: "B. “Ele nunca tinha ido numa lan. Ninguém nunca chamou ele.”", proxima: "c2_1b_1", pontos: { kaito: 1 }, flags: ["Defendeu_Ren"] },
      { texto: "C. “Eu sei me defender, Kaito.”", proxima: "c2_1c_1", pontos: { kaito: 2 }, flags: ["Sei_me_defender"] }
    ]},
    c2_1a_1: { quem: "eu", texto: "Você tem razão. Eu devia ter ligado.", proxima: "c2_1a_2" },
    c2_1a_2: { tipo: "narracao", texto: "Ele solta o ar pelo nariz. Os ombros descem um pouco.", proxima: "c2_1a_3" },
    c2_1a_3: { quem: "kaito", texto: "Eu não quero ter razão. Eu quero que você ligue.", proxima: "c2_e01" },
    c2_1b_1: { quem: "eu", texto: "Ele nunca tinha ido numa lan. Ninguém nunca chamou ele.", proxima: "c2_1b_2" },
    c2_1b_2: { tipo: "narracao", texto: "O Kaito olha para a janela do quarto andar de novo. Fica olhando um tempo. Quando volta, a voz está mais baixa.", proxima: "c2_1b_3" },
    c2_1b_3: { quem: "kaito", texto: "Então chama de dia. Ou me chama junto. Eu fico na porta.", proxima: "c2_e01" },
    c2_1c_1: { quem: "eu", texto: "Eu sei me defender, Kaito.", proxima: "c2_1c_2" },
    c2_1c_2: { quem: "kaito", texto: "Eu sei. Eu perdi pra você quando a gente era criança. Eu lembro.", proxima: "c2_1c_3" },
    c2_1c_3: { quem: "kaito", texto: "Ele não sabe. Não hoje. E se você tiver que defender os dois ao mesmo tempo?", proxima: "c2_1c_4" },
    c2_1c_4: { tipo: "narracao", texto: "Eu não tenho resposta. Ele percebe que eu não tenho. E não insiste.", proxima: "c2_e01" },

    // (todas as opções continuam aqui)
    c2_e01: { tipo: "narracao", texto: "Ficamos os dois parados na calçada. O vapor do lámen subindo entre a gente. A senhora do segundo andar volta a regar a planta, devagar, fingindo que não ouviu nada.", proxima: "c2_e02" },
    c2_e02: { quem: "kaito", texto: "Dá metade pra ele. O tio põe ovo a mais. Ajuda a sarar.", proxima: "c2_e03" },
    c2_e03: { quem: "eu", texto: "Você ainda está bravo.", proxima: "c2_e04" },
    c2_e04: { quem: "kaito", texto: "Estou.", proxima: "c2_e05" },
    c2_e05: { quem: "kaito", texto: "Segunda, seis e cinquenta. Aqui.", proxima: "c2_e06" },
    c2_e06: { tipo: "narracao", texto: "Ele coloca o capacete e sobe na moto. Não liga. Fica esperando. Eu entro no prédio, e só quando a porta fecha atrás de mim é que eu ouço o motor. Mesmo bravo, ele espera a porta fechar.", proxima: "c3_01" },

    /* =================== CENA 3 — QUANTO EU DEVO =================== */
    c3_01: { tipo: "narracao", cenario: "sala-sn", transicao: "tempo", legenda: "9h20 — Cena 3", sprite: null, texto: "Eu divido o lámen em duas tigelas. A dele com os dois ovos. Ele olha para a tigela antes de olhar para mim.", proxima: "c3_02" },
    c3_02: { quem: "ren", texto: "De quem?", proxima: "c3_03" },
    c3_03: { quem: "eu", texto: "Do tio do Kaito. Ele tem uma loja de lámen.", proxima: "c3_04" },
    c3_04: { quem: "ren", texto: "Quanto eu devo?", proxima: "c3_05" },
    c3_05: { quem: "eu", texto: "Nada.", proxima: "c3_06" },
    c3_06: { tipo: "narracao", texto: "Ele não pega os hashis. Fica olhando para a tigela como quem olha um contrato sem ler as letras pequenas.", proxima: "c3_07" },
    c3_07: { quem: "ren", texto: "Ninguém dá nada sem querer nada.", proxima: "c3_08" },
    c3_08: { quem: "eu", texto: "O tio do Kaito dá. Ele canta música velha a noite inteira e dá lámen pra quem está com fome. É só isso que ele quer. Que a pessoa coma.", proxima: "c3_09" },
    c3_09: { tipo: "narracao", texto: "Ele pega os hashis. Come devagar, por causa da costela. Na metade, para.", proxima: "c3_10" },
    c3_10: { quem: "ren", texto: "Ele ficou bravo. O Kaito.", proxima: "c3_11" },
    c3_11: { quem: "eu", texto: "Você ouviu?", proxima: "c3_12" },
    c3_12: { quem: "ren", texto: "A janela estava aberta.", proxima: "c3_13" },
    c3_13: { quem: "eu", texto: "Ficou.", proxima: "c3_14" },
    c3_14: { quem: "ren", texto: "Ele tem razão.", proxima: "c3_15" },
    c3_15: { tipo: "narracao", texto: "E volta a comer. Até o fim. Até o caldo. Ele empilha a tigela vazia em cima da minha, alinha os hashis do lado e não fala mais nada.", proxima: "c3_16" },
    c3_16: { caminhos: [
      { flag: "Vai_ferro_velho", proxima: "c4_01" },
      { flag: "Ferro_velho_Takeo", proxima: "c4_01" }
    ], proxima: "c4_o01" },

    /* =================== CENA 4 — O FERRO-VELHO =================== */
    c4_01: { tipo: "narracao", cenario: "galpao", transicao: "tempo", legenda: "10h — Cena 4", sprite: null, texto: "O ferro-velho da avenida é um galpão sem parede de um lado, cheio de pilha de lata, roda empilhada e cachorro dormindo no sol. O Victor já está no portão. Chegou antes. De pirulito na boca, as mãos no bolso.", proxima: "c4_02" },
    c4_02: { caminhos: [
      { flag: "Ferro_velho_Takeo", proxima: "c4_t01" }
    ], proxima: "c4_03" },
    c4_t01: { tipo: "narracao", sprite: "takeo:fora", texto: "Dois minutos depois, o Takeo, correndo, com uma caixa de ferramenta vermelha que é maior que o braço que acabou de sarar.", proxima: "c4_t02" },
    c4_t02: { quem: "takeo", texto: "Eu trouxe tudo. Chave, martelo de borracha, lixa. A minha avó perguntou se eu ia construir uma casa.", proxima: "c4_t03" },
    c4_t03: { tipo: "narracao", sprite: null, texto: "O Victor olha para a caixa. Para o Takeo. Tira o pirulito da boca.", proxima: "c4_t04" },
    c4_t04: { quem: "victor", texto: "...Você trouxe lixa.", proxima: "c4_t05" },
    c4_t05: { quem: "takeo", sprite: "takeo:fora", texto: "Sempre precisa de lixa.", proxima: "c4_03" },

    c4_03: { tipo: "narracao", sprite: null, texto: "O Victor anda pelo ferro-velho como quem conhece o lugar de cor. Passa reto pelos motores, pelos para-choques, pelas rodas. Ele procura uma coisa só.", proxima: "c4_04" },
    c4_04: { quem: "eu", texto: "O que falta?", proxima: "c4_05" },
    c4_05: { quem: "victor", texto: "O tanque. Tem que ser do mesmo modelo. Eles pararam de fabricar faz tempo.", proxima: "c4_06" },
    c4_06: { quem: "eu", texto: "Do mesmo modelo que o quê?", proxima: "c4_07" },
    c4_07: { tipo: "narracao", texto: "Ele não responde. Continua andando. Eu entendo sozinha. Do mesmo modelo que a moto do pai dele.", proxima: "c4_08" },
    c4_08: { tipo: "narracao", transicao: "tempo", legenda: "10h50", texto: "Quase uma hora depois, no fundo do galpão, embaixo de uma pilha de porta de geladeira, ele para. Abaixa. Puxa com as duas mãos. Um tanque amassado, com ferrugem na borda e a tinta quase toda descascada. Dá para ver que um dia foi verde-escuro.", proxima: "c4_09" },
    c4_09: { tipo: "narracao", texto: "O Victor fica agachado, com a mão em cima do tanque. Não fala nada. O pirulito parou na boca dele.", proxima: "c4_10" },
    c4_10: { quem: "victor", texto: "Era dessa cor.", proxima: "c4_11" },
    c4_11: { caminhos: [
      { flag: "Ferro_velho_Takeo", proxima: "c4_11t" }
    ], proxima: "c4_esc2" },
    c4_11t: { tipo: "narracao", sprite: "takeo:fora", texto: "O Takeo agacha do outro lado. Passa o dedo no amassado, com cuidado, do jeito que a gente encosta num bicho machucado.", proxima: "c4_11t2" },
    c4_11t2: { quem: "takeo", texto: "Desamassa. Demora, mas desamassa. Eu te ajudo.", proxima: "c4_11t3" },
    c4_11t3: { tipo: "narracao", sprite: null, texto: "O Victor olha para ele. Faz que sim com a cabeça, uma vez.", proxima: "c4_esc2" },

    // ▶ ESCOLHA 2 — O tanque
    c4_esc2: { escolhas: [
      { texto: "A. “Quando ela ligar, você vai mostrar pra ele?”", proxima: "c4_2a_1", pontos: { victor: 2 }, flags: ["Mostrar_pai"] },
      { texto: "B. “Ela não precisa ser pra ninguém. Pode ser só sua.”", proxima: "c4_2b_1", pontos: { victor: 3 }, flags: ["So_sua"] },
      { texto: "C. Não falar nada. Pegar o outro lado do tanque e ajudar a carregar.", proxima: "c4_2c_1", pontos: { victor: 3 }, flags: ["Carregou_tanque"] }
    ]},
    c4_2a_1: { quem: "eu", texto: "Quando ela ligar, você vai mostrar pra ele?", proxima: "c4_2a_2" },
    c4_2a_2: { tipo: "narracao", texto: "Ele demora tanto que eu acho que não vai responder.", proxima: "c4_2a_3" },
    c4_2a_3: { quem: "victor", texto: "Eu não sei onde ele mora. ...Mas eu sei qual é o barulho do motor. Se ele passar perto, ele vai saber.", proxima: "c4_15" },
    c4_2b_1: { quem: "eu", texto: "Ela não precisa ser pra ninguém. Pode ser só sua.", proxima: "c4_2b_2" },
    c4_2b_2: { tipo: "narracao", texto: "Ele olha para mim. É um olhar rápido, de quem foi pego de surpresa e não gosta muito.", proxima: "c4_2b_3" },
    c4_2b_3: { quem: "victor", texto: "...Ninguém nunca falou isso.", proxima: "c4_2b_4" },
    c4_2b_4: { tipo: "narracao", texto: "Ele volta a olhar para o tanque. Mas a mão dele, em cima da ferrugem, não está mais apertando.", proxima: "c4_15" },
    c4_2c_1: { tipo: "narracao", texto: "Eu não falo nada. Agacho do outro lado e seguro a borda do tanque. Ele olha para mim. Eu conto até três com a cabeça. A gente levanta junto.", proxima: "c4_2c_2" },
    c4_2c_2: { tipo: "narracao", texto: "Eu tomo cuidado para levantar só a minha metade. Nem um grama a mais. Ele não pode perceber.", proxima: "c4_2c_3" },
    c4_2c_3: { quem: "victor", texto: "...Obrigado.", proxima: "c4_15" },

    // (todas as opções continuam aqui)
    c4_15: { tipo: "narracao", cenario: "rua", transicao: "tempo", legenda: "11h30", texto: "A barraca de pastel fica do lado do portão do ferro-velho. Banco de plástico, toldo listrado, óleo chiando. O Victor pede sem perguntar o que eu quero. Pastel de carne com queijo. É o que eu ia pedir. Quando eu vou pegar o dinheiro, ele já pagou.", proxima: "c4_16" },
    c4_16: { quem: "eu", texto: "Como você sabia?", proxima: "c4_17" },
    c4_17: { quem: "victor", texto: "Na cantina você sempre pega o salgado de carne com queijo. Eu reparo.", proxima: "c4_18" },
    c4_18: { caminhos: [
      { flag: "Primo_gripado", proxima: "c4_v01" },
      { flag: "Deixou_ver", proxima: "c4_v01" },
      { flag: "Distraiu_Victor", proxima: "c4_d01" }
    ], proxima: "c4_30" },

    // --- o Victor viu o "primo" ---
    c4_v01: { tipo: "narracao", texto: "Ele come metade do pastel antes de falar de novo. Não olha para mim. Olha para o óleo da barraca.", proxima: "c4_v02" },
    c4_v02: { quem: "victor", texto: "O cara de capuz. Ontem.", proxima: "c4_v03" },
    c4_v03: { tipo: "narracao", texto: "Eu paro de mastigar.", proxima: "c4_v04" },
    c4_v04: { quem: "victor", texto: "Ele segurava a costela quando levantava. E o olho roxo não era de gripe.", proxima: "c4_v05" },
    c4_v05: { quem: "victor", texto: "Eu não vou perguntar quem é. Eu não gosto que me perguntem as coisas também.", proxima: "c4_v06" },
    c4_v06: { quem: "victor", texto: "Só que se ele precisar de um lugar onde ninguém pergunta nada... a garagem lá de casa tem um sofá velho. E ninguém aparece.", proxima: "c4_v07" },
    c4_v07: { tipo: "pensamento", texto: "O Victor não sabe que é o Ren. Mesmo assim, está oferecendo a casa dele para alguém que ele nem conhece. Porque viu alguém machucado se escondendo. Talvez porque ele sabe como é.", proxima: "c4_30" },

    // --- ela distraiu o Victor ---
    c4_d01: { tipo: "narracao", texto: "Ele come metade do pastel antes de falar de novo. Não olha para mim. Olha para o óleo da barraca.", proxima: "c4_d02" },
    c4_d02: { quem: "victor", texto: "Ontem, na lan. Você me perguntou da moto.", proxima: "c4_d03" },
    c4_d03: { quem: "eu", texto: "Perguntei.", proxima: "c4_d04" },
    c4_d04: { quem: "victor", texto: "Ninguém pergunta. ...Eu sei que você perguntou pra eu não olhar pro fundo da lan.", proxima: "c4_d05" },
    c4_d05: { tipo: "narracao", texto: "O meu estômago gela. Ele dá outra mordida no pastel, como se tivesse falado do tempo.", proxima: "c4_d06" },
    c4_d06: { quem: "victor", texto: "Mas você escutou de verdade. Oito minutos. Isso eu também sei.", proxima: "c4_30" },

    c4_30: { tipo: "narracao", texto: "A gente fica um tempo ali, no banco de plástico, sem falar. O cachorro do ferro-velho vem deitar no pé do Victor. Ele não afasta.", proxima: "c4_31" },
    c4_31: { quem: "victor", texto: "Foi um sábado normal. Do jeito que eu falei.", proxima: "c4_32" },
    c4_32: { tipo: "narracao", texto: "Ele quase sorri. Quase. No Victor, isso já é muita coisa.", proxima: "c5_01" },

    // --- Outro_sabado: ela não foi ---
    c4_o01: { tipo: "narracao", cenario: "sala-sn", transicao: "tempo", legenda: "11h — Cena 4", sprite: null, texto: "Eu não fui no ferro-velho. Fico em casa, no chão da sala, fazendo lição de química do lado do sofá, para o caso de o Ren precisar de alguma coisa. Ele não precisa. Mas fica acordado olhando eu errar a mesma equação três vezes.", proxima: "c4_o02" },
    c4_o02: { quem: "ren", texto: "O oxigênio. Do lado direito.", proxima: "c4_o03" },
    c4_o03: { quem: "eu", texto: "Eu sei.", proxima: "c4_o04" },
    c4_o04: { quem: "ren", texto: "Você escreveu três vezes do lado errado.", proxima: "c4_o05" },
    c4_o05: { tipo: "narracao", texto: "Ao meio-dia, o meu celular vibra. Uma foto do Victor: um tanque de moto amassado, verde-escuro, com ferrugem na borda, em cima de um banco de plástico. Embaixo, uma mensagem.", proxima: "c4_o06" },
    c4_o06: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Achei. Era dessa cor.", proxima: "c4_o07" },
    c4_o07: { tipo: "pensamento", texto: "Ele não precisava me mandar. Eu falei que não ia. Mas ele mandou mesmo assim.", proxima: "c5_01" },

    /* =================== CENA 5 — CONTA QUE NÃO FECHA =================== */
    c5_01: { tipo: "narracao", cenario: "cozinha-sn-noite", transicao: "tempo", legenda: "Sábado, 21h — Cena 5", sprite: null, texto: "A minha mãe acordou às quatro, comeu, conferiu o curativo do Ren de novo e voltou a dormir. Amanhã ela tem plantão. A casa está escura, menos a luz da cozinha. Eu e o Ren na mesa, com dois copos de leite morno, falando baixo.", proxima: "c5_02" },
    c5_02: { quem: "ren", texto: "Quando a costela deixar, eu vou embora.", proxima: "c5_03" },
    c5_03: { tipo: "narracao", texto: "Ele fala do mesmo jeito que falou “é ovo”. Como se fosse uma coisa pequena.", proxima: "c5_04" },
    c5_04: { quem: "eu", texto: "Por quê?", proxima: "c5_05" },
    c5_05: { quem: "ren", texto: "Hoje de manhã um cara ficou bravo com você na frente do prédio. Por minha causa. A sua mãe chegou de um plantão dobrado e a primeira coisa que fez foi conferir o meu curativo. Por minha causa.", proxima: "c5_06" },
    c5_06: { quem: "ren", texto: "Eu não consigo pagar nada disso. É uma conta que não fecha.", proxima: "c5_07" },
    c5_07: { tipo: "pensamento", texto: "Ele passou a semana inteira tentando fechar a conta. A lasanha com o ovo. O lámen com a tigela empilhada. Ele não sabe ficar em lugar nenhum sem estar pagando por ele.", proxima: "c5_esc3" },

    // ▶ ESCOLHA 3 — A conta
    c5_esc3: { escolhas: [
      { texto: "A. “Você não é conta, Ren. Você é visita.”", proxima: "c5_3a_1", pontos: {}, flags: ["Visita_Ren"] },
      { texto: "B. “Vai embora pra onde? Pra mesa comprida onde ninguém fala?”", proxima: "c5_3b_1", pontos: {}, flags: ["Mesa_comprida"] },
      { texto: "C. “Fica até a costela sarar. Depois a gente conversa.”", proxima: "c5_3c_1", pontos: {}, flags: ["Fica_ate_sarar"] }
    ]},
    c5_3a_1: { quem: "eu", texto: "Você não é conta, Ren. Você é visita. Visita não paga.", proxima: "c5_3a_2" },
    c5_3a_2: { quem: "ren", texto: "Eu nunca fui visita.", proxima: "c5_3a_3" },
    c5_3a_3: { quem: "eu", texto: "Agora é. Senta, come, dorme no sofá e reclama do meu ovo. É isso que visita faz.", proxima: "c5_3a_4" },
    c5_3a_4: { tipo: "narracao", texto: "Ele fica olhando para o copo de leite. Não concorda. Mas também não fala de novo em ir embora.", proxima: "c5_20" },
    c5_3b_1: { quem: "eu", texto: "Vai embora pra onde? Pra mesa comprida onde ninguém fala?", proxima: "c5_3b_2" },
    c5_3b_2: { tipo: "narracao", texto: "É a primeira vez que eu vejo a cara do Ren mudar de verdade. Não é raiva. É como se eu tivesse apertado justamente a costela.", proxima: "c5_3b_3" },
    c5_3b_3: { quem: "ren", texto: "...Não sei pra onde.", proxima: "c5_3b_4" },
    c5_3b_4: { quem: "eu", texto: "Então não vai. Não ainda.", proxima: "c5_20" },
    c5_3c_1: { quem: "eu", texto: "Fica até a costela sarar. Depois a gente conversa. Sem conta. Só conversa.", proxima: "c5_3c_2" },
    c5_3c_2: { quem: "ren", texto: "E se demorar?", proxima: "c5_3c_3" },
    c5_3c_3: { quem: "eu", texto: "Aí demora. Costela é assim. A minha mãe é enfermeira, pergunta pra ela.", proxima: "c5_3c_4" },
    c5_3c_4: { quem: "ren", texto: "...Ela me dá medo.", proxima: "c5_3c_5" },
    c5_3c_5: { quem: "eu", texto: "Ela dá medo em todo mundo. Isso quer dizer que ela gosta de você.", proxima: "c5_20" },

    // (todas as opções continuam aqui)
    c5_20: { tipo: "narracao", texto: "A gente fica quieto um tempo. O relógio da cozinha. A geladeira. Lá fora, longe, uma moto passando. Eu presto atenção no motor, sem querer, para ver se é a do Kaito. Não é.", proxima: "c5_21" },
    c5_21: { quem: "ren", texto: "Liga pra ele.", proxima: "c5_22" },
    c5_22: { quem: "eu", texto: "Quem?", proxima: "c5_23" },
    c5_23: { quem: "ren", texto: "O Kaito. Ele falou pra ligar. Você não ligou ontem. Liga hoje.", proxima: "c5_24" },
    c5_24: { tipo: "narracao", texto: "Ele levanta com cuidado, segurando a costela, e leva os dois copos até a pia. Lava. Coloca no escorredor, alinhados. E vai para o sofá sem falar mais nada, me deixando sozinha na cozinha com o celular na mão.", proxima: "r_cam" },

    /* =================== ROTA — SÁBADO À NOITE =================== */
    r_cam: { caminhos: [
      { flag: "Rota_Kaito", proxima: "rk_01" },
      { flag: "Rota_Takeo", proxima: "rt_01" },
      { flag: "Rota_Blake", proxima: "rb_01" },
      { flag: "Rota_Ryuji", proxima: "rr_01" },
      { flag: "Rota_Victor", proxima: "rv_01" }
    ], proxima: "rk_01" },

    // ---------- Rota Kaito ----------
    rk_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 23h", sprite: null, texto: "Eu ligo. Chama três vezes. Ele atende e não fala nada. Ao fundo, barulho de panela e o tio cantando uma música muito velha, muito alta.", proxima: "rk_02" },
    rk_02: { quem: "eu", texto: "Eu estou ligando.", proxima: "rk_03" },
    rk_03: { quem: "kaito", texto: "Estou vendo.", proxima: "rk_04" },
    rk_04: { quem: "kaito", texto: "...Desculpa ter falado daquele jeito. Na frente do prédio.", proxima: "rk_esc" },
    rk_esc: { escolhas: [
      { texto: "A. “Você falou do jeito certo.”", proxima: "rk_a1", pontos: { kaito: 3 }, flags: ["Jeito_certo"] },
      { texto: "B. “A senhora do segundo andar parou de regar a planta.”", proxima: "rk_b1", pontos: { kaito: 2 }, flags: ["Senhora_planta"] },
      { texto: "C. “Segunda, seis e cinquenta. Eu vou estar lá embaixo.”", proxima: "rk_c1", pontos: { kaito: 3 }, flags: ["Segunda_650"] }
    ]},
    rk_a1: { quem: "kaito", texto: "...Então liga sempre. Aí eu não preciso falar de jeito nenhum.", proxima: "r_fim" },
    rk_b1: { quem: "kaito", texto: "Eu vi. Eu vou pedir desculpa pra ela também.", proxima: "rk_b2" },
    rk_b2: { tipo: "narracao", texto: "Do outro lado da linha, eu ouço uma coisa que parece muito com o Kaito rindo pelo nariz.", proxima: "r_fim" },
    rk_c1: { quem: "kaito", texto: "Eu vou estar lá antes.", proxima: "r_fim" },

    // ---------- Rota Takeo ----------
    rt_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 23h", sprite: null, texto: "Onze da noite. O Takeo.", proxima: "rt_02" },
    rt_02: { caminhos: [
      { flag: "Ferro_velho_Takeo", proxima: "rt_02t" }
    ], proxima: "rt_02n" },
    rt_02t: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "O tanque do Victor está no meu quintal. Ele deixou eu desamassar. Ele nunca deixa ninguém mexer nas coisas dele. Acho que hoje eu virei amigo do Victor e ele ainda não sabe.", proxima: "rt_esc" },
    rt_02n: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Fiz as dez. Errei duas. Na segunda você me mostra onde? Com graveto.", proxima: "rt_esc" },
    rt_esc: { escolhas: [
      { texto: "A. “Ele sabe. Ele só não vai falar.”", proxima: "rt_a1", pontos: { takeo: 3 }, flags: ["Ele_sabe_Takeo"] },
      { texto: "B. “Você é bom em chegar perto de quem fica sozinho.”", proxima: "rt_b1", pontos: { takeo: 3 }, flags: ["Perto_sozinho"] },
      { texto: "C. “Takeo, você está bem? Eu fiquei a semana inteira sem perguntar.”", proxima: "rt_c1", pontos: { takeo: 3 }, flags: ["Perguntou_Takeo"] }
    ]},
    rt_a1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Então eu também não falo. A gente fica amigo em silêncio. Eu aguento.", proxima: "r_fim" },
    rt_b1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu não gosto de ver gente sozinha. Desde pequeno. Você sabe. Você estava lá.", proxima: "r_fim" },
    rt_c1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "...Ninguém pergunta isso pra mim. O braço dói quando chove. O resto está bem. Obrigado por perguntar.", proxima: "r_fim" },

    // ---------- Rota Blake ----------
    rb_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 23h", sprite: null, texto: "Onze da noite. O Blake.", proxima: "rb_02" },
    rb_02: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "O Kaito passou na livraria hoje à tarde. Ficou uma hora sentado no corredor de mangá sem ler nada. Eu não perguntei. Mas eu sei quando ele brigou com alguém. E ele não briga com ninguém.", proxima: "rb_esc" },
    rb_esc: { escolhas: [
      { texto: "A. “Foi comigo. A culpa foi minha.”", proxima: "rb_a1", pontos: { blake: 3 }, flags: ["Culpa_minha_Blake"] },
      { texto: "B. “Ele te contou alguma coisa?”", proxima: "rb_b1", pontos: { blake: 2 }, flags: ["Contou_Blake"] },
      { texto: "C. “Cuida dele segunda, Blake. Você é o único que ele escuta.”", proxima: "rb_c1", pontos: { blake: 3 }, flags: ["Cuida_Kaito"] }
    ]},
    rb_a1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Eu imaginei. Ele só fica daquele jeito por quem importa. Resolve com ele. Eu cuido do resto.", proxima: "r_fim" },
    rb_b1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Nada. Ele nunca conta. Ele só senta perto de mim até passar. Faz isso desde os doze.", proxima: "r_fim" },
    rb_c1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Eu cuido. Sempre cuidei. Mas ele escuta você também. Mais do que deixa parecer.", proxima: "r_fim" },

    // ---------- Rota Ryuji ----------
    rr_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 23h", sprite: null, texto: "Onze da noite, uma mensagem do Ryuji.", proxima: "rr_02" },
    rr_02: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "A Hana me mandou um bilhete por baixo da porta da sala hoje. No sábado. Ela foi na escola só pra isso. Escrito: “obrigada pela bandeja”. Alguém contou.", proxima: "rr_esc" },
    rr_esc: { escolhas: [
      { texto: "A. “Não fui eu.”", proxima: "rr_a1", pontos: { ryuji: 2 }, flags: ["Nao_fui_eu"] },
      { texto: "B. “Fui eu.”", proxima: "rr_b1", pontos: { ryuji: 3 }, flags: ["Fui_eu_Ryuji"] },
      { texto: "C. “Você vai responder?”", proxima: "rr_c1", pontos: { ryuji: 3 }, flags: ["Responder_Hana"] }
    ]},
    rr_a1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "Então foi o Blake. Ele vai ouvir. ...Depois. Agora eu vou ler o bilhete de novo.", proxima: "r_fim" },
    rr_b1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "Eu falei pra não contar. ...Eu vou fingir que estou bravo até segunda.", proxima: "r_fim" },
    rr_c1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "Eu não sei responder bilhete. Eu só sei levar advertência. ...Me ajuda segunda?", proxima: "r_fim" },

    // ---------- Rota Victor ----------
    rv_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 23h", sprite: null, texto: "Onze da noite. O Victor, de novo. Dois dias seguidos. Para o Victor, isso é um recorde.", proxima: "rv_02" },
    rv_02: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Lixei a borda do tanque. A ferrugem saiu. Embaixo da tinta velha tem um adesivo. Um dragão pequeno. Eu não sabia que tinha.", proxima: "rv_esc" },
    rv_esc: { escolhas: [
      { texto: "A. “Você vai deixar o adesivo?”", proxima: "rv_a1", pontos: { victor: 3 }, flags: ["Adesivo_dragao"] },
      { texto: "B. “Me manda uma foto.”", proxima: "rv_b1", pontos: { victor: 2 }, flags: ["Foto_tanque"] },
      { texto: "C. “Vai dormir, Victor. O tanque não foge.”", proxima: "rv_c1", pontos: { victor: 3 }, flags: ["Dorme_Victor"] }
    ]},
    rv_a1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Vou. Alguém colocou ali antes de mim. Vou deixar ele ficar.", proxima: "r_fim" },
    rv_b1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Amanhã. Com luz. Hoje está feio. Ele merece foto bonita.", proxima: "r_fim" },
    rv_c1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Ele é de ferro. Eu sei. É o nome. ...Boa noite.", proxima: "r_fim" },

    /* =================== FIM =================== */
    r_fim: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Domingo, 0h", sprite: null, texto: "Meia-noite. A casa inteira dormindo. Eu passo pela sala para pegar água. O Ren está dormindo no sofá, com o gelo derretido no chão do lado. Pela primeira vez desde que ele chegou, ele não está segurando a costela enquanto dorme.", proxima: "f_02" },
    f_02: { tipo: "pensamento", texto: "O Kaito ficou bravo. O Victor achou o tanque. O Ren quer ir embora porque acha que está devendo. Todo mundo carregando alguma coisa que ninguém pediu pra carregar.", proxima: "f_03" },
    f_03: { tipo: "pensamento", texto: "Segunda, seis e cinquenta. Eu vou descer antes.", proxima: "ep_fim" },

    // Fim do Capítulo 53 (crie a entrada "capitulo53" em dados/capitulos.js).
    ep_fim: { fim: "capitulo53" }
  }
});

/*
 * GANCHOS PARA O CAPÍTULO 54 (anotações do roteiro)
 *  • MANHÃ: (Amanha_faco_eu: ela queimou o ovo, ele comeu tudo — "Está salgado." / Troca_Ren: ele ensinou fogo baixo — "Não precisa de força.").
 *    A MÃE chegou, conferiu o curativo do Ren, viu a cebolinha cortada na geladeira, não falou nada, passou a mão no cabelo dele e foi dormir.
 *    Domingo ela tem plantão.
 *  • KAITO: trouxe o lámen do tio. Ficou bravo (não por ciúme): quem machucou o Ren ainda está por aí, e ela saiu de noite com ele sem avisar.
 *    "Eu não quero ter razão. Eu quero que você ligue." / "Dá metade pra ele. O tio põe ovo a mais." / "Segunda, seis e cinquenta."
 *    Se não sabia do Ren, AGORA SABE (ela contou tudo na frente do prédio).
 *    (Admitiu_Kaito / Defendeu_Ren: "chama de dia, ou me chama junto" / Sei_me_defender: "e se você tiver que defender os dois?").
 *  • REN: "Quanto eu devo?" / "Ninguém dá nada sem querer nada." Comeu o lámen inteiro. "Ele tem razão."
 *    À noite: "Quando a costela deixar, eu vou embora." — conta que não fecha. (Visita_Ren / Mesa_comprida / Fica_ate_sarar).
 *    Ele mandou ela ligar pro Kaito.
 *  • VICTOR (Vai_ferro_velho / Ferro_velho_Takeo): achou o tanque verde-escuro, mesmo modelo da moto do pai. Pagou o pastel (ele repara no que ela pede).
 *    (Mostrar_pai / So_sua / Carregou_tanque). Primo_gripado ou Deixou_ver: ele sabe que o "primo" estava machucado,
 *    não perguntou e ofereceu o sofá da garagem. Distraiu_Victor: ele sabe que ela distraiu ele de propósito.
 *    Outro_sabado: ele mandou a foto do tanque mesmo assim.
 *    Rota Victor: adesivo de dragão embaixo da tinta velha.
 *  • TAKEO (Ferro_velho_Takeo): o tanque está no quintal dele, desamassando.
 *  • BLAKE: o Kaito passou uma hora na livraria sem ler nada.
 *  • RYUJI: a Hana deixou um bilhete — "obrigada pela bandeja".
 *  • → NO 54: segunda-feira, 6h50. Ela desce antes do Kaito.
 *
 * ESCOLHAS DO CAPÍTULO
 *  1 O Kaito · 2 O tanque (só se foi ao ferro-velho) · 3 A conta · Rota (1 por rota)
 *
 * FLAGS NOVAS
 *  Admitiu_Kaito · Defendeu_Ren · Sei_me_defender
 *  Mostrar_pai · So_sua · Carregou_tanque
 *  Visita_Ren · Mesa_comprida · Fica_ate_sarar
 *  Jeito_certo · Senhora_planta · Segunda_650
 *  Ele_sabe_Takeo · Perto_sozinho · Perguntou_Takeo
 *  Culpa_minha_Blake · Contou_Blake · Cuida_Kaito
 *  Nao_fui_eu · Fui_eu_Ryuji · Responder_Hana
 *  Adesivo_dragao · Foto_tanque · Dorme_Victor
 */