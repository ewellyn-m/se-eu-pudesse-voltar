/*
 * =====================================================================
 *  CAPÍTULO 52 — Máquina sete
 *  Sexta-feira, o dia seguinte ao Capítulo 51.
 * =====================================================================
 *
 *  ROTAS: usa a flag do Cap. 27 (Rota_Kaito · Rota_Takeo · Rota_Blake · Rota_Ryuji · Rota_Victor).
 *    Cenas com todos os meninos. Bloco de rota curto no fim.
 *
 *  CONTEXTO (Cap. 51)
 *    • O Ren continua no sofá do 407, com a costela machucada. Para a escola, ele está "gripado".
 *    • A mãe da SN voltou do plantão às 8h. Hoje tem plantão de novo.
 *    • O Kaito só sabe do Ren se Contou_Kaito_Ren / Contou_depois / Conta_amanha. Os outros meninos não sabem.
 *
 *  O QUE ACONTECE
 *    • Manhã: o Ren fez café da manhã pra ela, mesmo com a costela. Ovo, pão na chapa, café, fruta cortada. Ela briga pra ele
 *      sentar. Ele não senta. A mãe chega do plantão, vê a mesa posta e avisa: plantão de novo à noite.
 *    • Escola (sexta): o Kaito, o Victor e os outros. O Victor chama a SN pro ferro-velho e pro pastel no sábado, fingindo casual.
 *      O Victor imita o Kaito ("Sobe.") e o Kaito devolve com a voz do Victor. O Kaito leva ela na escola e de volta pra casa.
 *    • Noite: conversando no sofá, ela descobre que o Ren NUNCA FOI numa lan house (não por falta de dinheiro, por falta de
 *      chance). Às 22h ela arrasta ele até lá. O Kaito não sabe (fechando a loja com o tio). Ela só conta no dia seguinte.
 *      Arena dos Reinos. Conversa entre as partidas. O VICTOR aparece na lan. Quase descobre. O "primo".
 *
 *  REGRAS
 *    • Sem xadrez no Ren. O Ren não manda mensagem. Fala pouco. Sem narrar roupa. Sem flashback.
 *    • Os meninos (Blake, Ryuji, Victor, Takeo) NÃO sabem do Ren.
 *    • Kaito: poucas palavras, cara de tédio, meio sorriso. Hana normal.
 *
 *  PERSONAGENS
 *    Ren, Mãe, Kaito, Victor, Takeo, Blake, Ryuji, Mio, Hana, Reina, Dono da lan house.
 *    Sem sprite / rótulo: Ren, Mãe, Victor, Dono da lan house.
 *
 *  CENÁRIOS
 *    apartamento (407 / frente do prédio) · sala-de-aula · patio-fundos · saida-colegio · beco-mercado (rua e lan house) · quarto-sn
 *
 *  Crie a entrada "capitulo52" em dados/capitulos.js.
 */
Roteiro.registrar("capitulo52", {
  inicio: "c1_01",
  cenas: {

    /* =================== CENA 1 — CAFÉ DA MANHÃ =================== */
    c1_01: { tipo: "narracao", cenario: "apartamento", transicao: "tempo", legenda: "Sexta, 6h10 — Cena 1", sprite: null, texto: "Acordo com um barulho que não é da minha casa. Uma frigideira. Óleo estalando. Uma faca batendo na tábua, devagar, com pausas no meio.", proxima: "c1_02" },
    c1_02: { tipo: "pensamento", texto: "A minha mãe está no plantão. Eu estou aqui. Então quem está cozinhando?", proxima: "c1_03" },
    c1_03: { tipo: "narracao", texto: "Na cozinha, o Ren. De pé na frente do fogão, com a mão esquerda segurando a costela e a direita virando um ovo na frigideira. A mesa já está posta. Duas xícaras. Pão na chapa, dourado, cortado em triângulo. Uma tigela de mamão cortado em cubo, sem semente nenhuma. O café passado no coador de pano da mãe.", proxima: "c1_04" },
    c1_04: { tipo: "narracao", texto: "Ele me vê na porta. Não para de mexer o ovo.", proxima: "c1_05" },
    c1_05: { quem: "desconhecido", rotulo: "Ren", texto: "Senta.", proxima: "c1_06" },
    c1_06: { quem: "eu", texto: "Ren. A sua costela está quebrada. Você está segurando a costela com uma mão e fazendo ovo com a outra.", proxima: "c1_07" },
    c1_07: { quem: "desconhecido", rotulo: "Ren", texto: "O ovo não precisa de duas mãos.", proxima: "c1_08" },
    c1_08: { quem: "eu", texto: "Senta você. Eu termino.", proxima: "c1_09" },
    c1_09: { tipo: "narracao", texto: "Ele olha para mim. Depois para a frigideira. Depois para mim de novo, com o olho bom meio fechado.", proxima: "c1_10" },
    c1_10: { quem: "desconhecido", rotulo: "Ren", texto: "Eu comi a lasanha.", proxima: "c1_11" },
    c1_11: { tipo: "narracao", texto: "Só isso. Não explica. Não precisa. Eu fecho a boca e sento.", proxima: "c1_12" },
    c1_12: { tipo: "narracao", texto: "Ele coloca o ovo no meu prato. Mexido, macio, com sal na medida e um pouco de cebolinha que eu nem sabia que tinha na geladeira. Senta na minha frente devagar, com uma careta, e empurra a xícara de café na minha direção com um dedo.", proxima: "c1_13" },
    c1_13: { tipo: "narracao", texto: "Eu provo. Paro. Provo de novo.", proxima: "c1_14" },
    c1_14: { quem: "eu", texto: "...Isso está bom de verdade.", proxima: "c1_15" },
    c1_15: { quem: "desconhecido", rotulo: "Ren", texto: "É ovo.", proxima: "c1_16" },
    c1_16: { quem: "eu", texto: "Eu já queimei ovo. Mais de uma vez. Eu queimei ovo cozido. Na água.", proxima: "c1_17" },
    c1_17: { tipo: "narracao", texto: "Ele para com a xícara no meio do caminho. Olha para mim, sério, como quem tenta entender uma questão de física impossível.", proxima: "c1_18" },
    c1_18: { quem: "desconhecido", rotulo: "Ren", texto: "...Como?", proxima: "c1_19" },
    c1_19: { quem: "eu", texto: "Eu esqueci. A água acabou. O ovo ficou. Explodiu. Tem uma marca no teto até hoje. Ali. Em cima da geladeira.", proxima: "c1_20" },
    c1_20: { tipo: "narracao", texto: "Ele olha para o teto. A marca está lá, amarelada, redonda. Ele fica olhando muito tempo. E aí ri. Pelo nariz, com a mão na costela, dizendo “ai” no meio da risada.", proxima: "c1_esc1" },

    // ▶ ESCOLHA 1 — O café
    c1_esc1: { escolhas: [
      { texto: "A. “Onde você aprendeu a cozinhar assim?”", proxima: "c1_1a_1", pontos: {}, flags: ["Onde_aprendeu"] },
      { texto: "B. “Amanhã quem faz sou eu. Você vai comer igual comeu a lasanha.”", proxima: "c1_1b_1", pontos: {}, flags: ["Amanha_faco_eu"] },
      { texto: "C. “Obrigada, Ren. De verdade.”", proxima: "c1_1c_1", pontos: {}, flags: ["Obrigada_cafe"] }
    ]},
    c1_1a_1: { quem: "eu", texto: "Onde você aprendeu a cozinhar assim?", proxima: "c1_1a_2" },
    c1_1a_2: { quem: "desconhecido", rotulo: "Ren", texto: "Sozinho. Na minha casa tem cozinheira. Ela vai embora às seis. Depois das seis, ou eu aprendia, ou não comia.", proxima: "c1_1a_3" },
    c1_1a_3: { tipo: "narracao", texto: "Ele fala como quem fala a previsão do tempo. Eu não comento. Só como o resto do ovo inteiro, até o último pedaço, e ele percebe.", proxima: "c1_21" },
    c1_1b_1: { quem: "eu", texto: "Amanhã quem faz sou eu. Você vai comer igual comeu a lasanha.", proxima: "c1_1b_2" },
    c1_1b_2: { quem: "desconhecido", rotulo: "Ren", texto: "Eu como. Mas eu vou ficar do lado do fogão. Com um extintor.", proxima: "c1_21" },
    c1_1c_1: { quem: "eu", texto: "Obrigada, Ren. De verdade.", proxima: "c1_1c_2" },
    c1_1c_2: { tipo: "narracao", texto: "Ele não responde. Ele empurra a tigela de mamão para o meu lado. Quando eu termino, ele empurra o pão. É o jeito dele de dizer “de nada”.", proxima: "c1_21" },

    // (todas as opções continuam aqui)
    c1_21: { tipo: "narracao", transicao: "tempo", legenda: "6h40", texto: "A porta abre. A minha mãe, de volta do plantão, com olheira até o queixo, a bolsa escorregando do ombro. Ela para na porta da cozinha. Olha para a mesa posta. Para o pão em triângulo. Para o mamão sem semente. Para o Ren, de pé, segurando a costela.", proxima: "c1_22" },
    c1_22: { quem: "desconhecido", rotulo: "Mãe", texto: "Quem fez isso?", proxima: "c1_23" },
    c1_23: { tipo: "narracao", texto: "Ela aponta para o Ren. O Ren abaixa a cabeça como quem vai levar bronca.", proxima: "c1_24" },
    c1_24: { quem: "desconhecido", rotulo: "Mãe", texto: "Com a costela desse jeito. De pé. No fogão. ...Senta. Agora. E me serve um pouco desse café, que eu não vou recusar café passado por alguém que não seja eu há dezessete anos.", proxima: "c1_25" },
    c1_25: { tipo: "narracao", texto: "O Ren senta. A minha mãe senta. Ele serve o café dela devagar, com a mão boa, sem derramar uma gota. A minha mãe prova. Fecha os olhos.", proxima: "c1_26" },
    c1_26: { quem: "desconhecido", rotulo: "Mãe", texto: "...Filha. Aprende com ele.", proxima: "c1_27" },
    c1_27: { quem: "eu", texto: "Mãe!", proxima: "c1_28" },
    c1_28: { quem: "desconhecido", rotulo: "Mãe", texto: "Hoje à noite eu tenho plantão de novo. Cobrindo uma colega. Saio às seis, volto amanhã às oito. Ren, remédio às duas e às dez. Gelo na costela. E você não chega perto do fogão, ouviu? Hoje é a vez dela.", proxima: "c1_29" },
    c1_29: { quem: "desconhecido", rotulo: "Ren", texto: "...Sim, senhora.", proxima: "c1_30" },
    c1_30: { tipo: "narracao", texto: "Ele fala “sim, senhora” olhando para a xícara. E olha para mim por cima da xícara, uma vez, com a cara de quem acabou de ouvir uma sentença de morte. Chuto o pé dele por baixo da mesa. De leve. Ele não reclama.", proxima: "c2_01" },

    /* =================== CENA 2 — A MOTO =================== */
    c2_01: { tipo: "narracao", cenario: "apartamento", transicao: "tempo", legenda: "6h50 — Cena 2", sprite: "kaito", texto: "Na frente do prédio, o Kaito. Encostado na moto, com o capacete vermelho no braço e um copo de café da padaria da esquina na outra mão. Quando eu saio, ele estende o café antes do capacete.", proxima: "c2_01b" },
    c2_01b: { quem: "kaito", texto: "Com leite. Pouco açúcar. Do jeito que você pede.", proxima: "c2_01c" },
    c2_01c: { quem: "eu", texto: "Você reparou como eu peço café?", proxima: "c2_01d" },
    c2_01d: { quem: "kaito", texto: "Você pede igual toda vez. Não é difícil reparar.", proxima: "c2_02" },
    c2_02: { quem: "kaito", texto: "Bom dia.", proxima: "c2_03" },
    c2_03: { caminhos: [
      { flag: "Contou_Kaito_Ren", proxima: "c2_03k" },
      { flag: "Contou_depois", proxima: "c2_03k" },
      { flag: "Conta_amanha", proxima: "c2_03k" }
    ], proxima: "c2_03n" },
    c2_03k: { quem: "kaito", texto: "Ele comeu?", proxima: "c2_04k" },
    c2_04k: { quem: "eu", texto: "Ele fez café da manhã pra mim. E pra minha mãe. Com uma mão só.", proxima: "c2_05k" },
    c2_05k: { tipo: "narracao", texto: "O Kaito para com a mão na fivela do meu capacete. Olha para a janela do quarto andar. De volta para mim.", proxima: "c2_06k" },
    c2_06k: { quem: "kaito", texto: "...Ele cozinha.", proxima: "c2_07k" },
    c2_07k: { quem: "eu", texto: "Melhor que eu.", proxima: "c2_08k" },
    c2_08k: { quem: "kaito", texto: "Todo mundo cozinha melhor que você.", proxima: "c2_09" },
    c2_03n: { quem: "eu", texto: "Bom dia. Você tomou café?", proxima: "c2_04n" },
    c2_04n: { quem: "kaito", texto: "O tio fez lámen. Às seis. Lámen às seis da manhã.", proxima: "c2_05n" },
    c2_05n: { quem: "eu", texto: "E você comeu.", proxima: "c2_06n" },
    c2_06n: { quem: "kaito", texto: "Duas tigelas.", proxima: "c2_09" },
    c2_09: { tipo: "narracao", texto: "Ele fecha a fivela com dois dedos. Clique. Antes dos dois tapinhas, ele ajeita uma mecha do meu cabelo que ficou presa na alça, devagar, para não puxar. Dois tapinhas no topo. Ele vira para a moto. Para. Vira de novo, cheira o ar perto do meu cabelo, franze a testa.", proxima: "c2_10" },
    c2_10: { quem: "kaito", texto: "Você está com cheiro de cebolinha.", proxima: "c2_11" },
    c2_11: { quem: "eu", texto: "Sobe, Kaito.", proxima: "c2_12" },
    c2_12: { tipo: "narracao", texto: "Ele dá o meio sorriso de canto. E sobe.", proxima: "c2_13" },
    c2_13: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", legenda: "7h10", texto: "O caminho inteiro sem falar nada. A cidade acordando dos dois lados, o vento frio de manhã cedo. Na lombada da avenida, ele diminui tanto que o carro de trás buzina. Ele não liga. Eu percebo que ele está indo devagar por causa do café na minha mão.", proxima: "c2_14" },
    c2_14: { tipo: "narracao", texto: "Na frente da escola, ele para no meio-fio, do lado do portão. A calçada está cheia. Metade das pessoas olha para a moto. A outra metade finge que não olha.", proxima: "c2_15" },
    c2_15: { tipo: "narracao", texto: "Eu desço. Tiro o capacete. Devolvo. Ele pendura no guidão sem tirar o dele.", proxima: "c2_16" },
    c2_16: { quem: "kaito", texto: "Você dormiu? Tá com olheira.", proxima: "c2_16b" },
    c2_16b: { quem: "eu", texto: "Dormi pouco. Tá tudo bem.", proxima: "c2_16c" },
    c2_16c: { quem: "kaito", texto: "Dorme no intervalo, então. Eu seguro a Mio longe.", proxima: "c2_16d" },
    c2_16d: { quem: "kaito", texto: "Saída. Aqui.", proxima: "c2_17" },
    c2_17: { quem: "eu", texto: "Eu sei onde é a saída, Kaito.", proxima: "c2_18" },
    c2_18: { quem: "kaito", texto: "Por isso eu falei onde.", proxima: "c2_19" },
    c2_19: { tipo: "narracao", texto: "Ele levanta o visor do capacete só o suficiente para eu ver o meio sorriso. Abaixa. E vai estacionar do outro lado da rua.", proxima: "c2_20" },
    c2_20: { tipo: "narracao", sprite: "mio", texto: "No portão, a Mio está esperando, encostada na grade, de braços cruzados e sobrancelha levantada, como uma mãe esperando o filho que chegou tarde.", proxima: "c2_21" },
    c2_21: { quem: "mio", texto: "Você está com cheiro de cebolinha.", proxima: "c2_22" },
    c2_22: { quem: "eu", texto: "Por que todo mundo sente cheiro de cebolinha?", proxima: "c2_23" },
    c2_23: { quem: "mio", texto: "Porque você está com cheiro de cebolinha. Quem fez ovo pra você? A sua mãe não usa cebolinha. Eu conheço a sua mãe.", proxima: "c2_24" },
    c2_24: { tipo: "narracao", texto: "Eu não respondo. Entro pelo portão rápido, e a Mio vem atrás, falando sem parar, fazendo hipótese, e nenhuma hipótese chega perto.", proxima: "c3_01" },

    /* =================== CENA 3 — A ESCOLA =================== */
    c3_01: { tipo: "narracao", cenario: "sala-de-aula", transicao: "tempo", legenda: "Sexta, primeira aula — Cena 3", sprite: "hana", texto: "Na sala, a Hana já está na carteira, com o celular escondido embaixo do estojo. Ela me mostra sem falar nada. O perfil da Serena. Nenhuma postagem desde domingo. Nenhum story. Nada.", proxima: "c3_02" },
    c3_02: { quem: "hana", texto: "Ela trocou de lugar na sala dela. A menina do terceiro ano me contou no ônibus. Ela senta sozinha agora. No fundo.", proxima: "c3_03" },
    c3_03: { quem: "mio", sprite: "mio", texto: "Bem feito.", proxima: "c3_04" },
    c3_04: { tipo: "narracao", sprite: null, texto: "A Hana não fala nada. Ela guarda o celular. Eu fico olhando para o estojo da Hana, pensando na Serena sentada sozinha no fundo de uma sala.", proxima: "c3_05" },
    c3_05: { tipo: "pensamento", texto: "Bem feito. É isso. Eu não vou sentir pena de quem me empurrou na lama. Mas eu também não vou sentir alegria. Eu só vou seguir.", proxima: "c3_09" },
    c3_09: { tipo: "narracao", sprite: "takeo", texto: "Atrás de mim, o Takeo. Ele olha para a carteira vazia perto da porta. Depois para mim. Não pergunta nada. Ele só empurra o caderno de química por cima do meu ombro, aberto numa página cheia de flecha e número riscado.", proxima: "c3_10" },
    c3_10: { quem: "takeo", texto: "Balanceamento. Eu não entendo balanceamento. Você me explica no intervalo? E segunda eu volto de moto. O médico liberou o braço. Se quiser carona algum dia, a garupa está vazia.", proxima: "c3_11" },
    c3_11: { tipo: "narracao", sprite: null, texto: "A carteira do Ren continua vazia. Para a escola, ele está gripado. Para mim, ele está no sofá, segurando a costela, contando as horas até o remédio das duas.", proxima: "c4_01" },

    /* =================== CENA 4 — O INTERVALO =================== */
    c4_01: { tipo: "narracao", cenario: "patio-fundos", transicao: "tempo", legenda: "Intervalo — Cena 4", sprite: null, texto: "No intervalo, o banco da árvore torta, com o encosto novo. Explico balanceamento pro Takeo com um graveto no chão de terra. Ele entende na terceira vez e grita “AH!”, e duas pombas voam.", proxima: "c4_02" },
    c4_02: { tipo: "narracao", texto: "Alguém senta do meu outro lado, de pirulito de morango na boca, com o joelho balançando. O Victor. Direto do banco do castigo do lado da diretoria, onde passou a primeira aula inteira. De novo. Pela terceira vez na semana.", proxima: "c4_02b" },
    c4_02b: { quem: "eu", texto: "O que você fez dessa vez?", proxima: "c4_02c" },
    c4_02c: { quem: "desconhecido", rotulo: "Victor", texto: "Nada. Eu entrei na sala certa. Na hora errada. Com o fone errado. Tocando a música errada. Alto. Detalhes.", proxima: "c4_03" },
    c4_03: { tipo: "narracao", texto: "Ele não fala nada por um tempo. Olha para o pátio. Para o pirulito. Para o pátio de novo. O joelho balança mais rápido.", proxima: "c4_04" },
    c4_04: { quem: "desconhecido", rotulo: "Victor", texto: "Então. Nada a ver. Sábado eu vou no ferro-velho da avenida. Procurar peça pra uma moto que eu estou montando. Do zero. Peça por peça.", proxima: "c4_05" },
    c4_05: { quem: "desconhecido", rotulo: "Victor", texto: "E do lado do ferro-velho tem uma barraca de pastel. O melhor da cidade. Sério. Eu não estou exagerando. Eu exagero muito, mas nisso não.", proxima: "c4_06" },
    c4_06: { quem: "desconhecido", rotulo: "Victor", texto: "Aí eu pensei. Sei lá. Se você não tiver nada pra fazer. Você podia ir. Não precisa. É só um ferro-velho. E um pastel. Normal. Coisa normal de sábado.", proxima: "c4_07" },
    c4_07: { tipo: "narracao", texto: "Ele fala tudo olhando para o pátio, como quem fala do tempo. Mas o pirulito está parado na boca dele, e o joelho parou de balançar, e ele não pisca.", proxima: "c4_esc2" },

    // ▶ ESCOLHA 2 — O sábado
    c4_esc2: { escolhas: [
      { texto: "A. “Eu vou. Pelo pastel.”", proxima: "c4_2a_1", pontos: { victor: 3 }, flags: ["Vai_ferro_velho"] },
      { texto: "B. “Eu vou. Mas o Takeo vai junto. Ele entende de peça.”", proxima: "c4_2b_1", pontos: { victor: 2 }, flags: ["Ferro_velho_Takeo"] },
      { texto: "C. “Esse sábado não dá, Victor. Outro.”", proxima: "c4_2c_1", pontos: { victor: 1 }, flags: ["Outro_sabado"] }
    ]},
    c4_2a_1: { quem: "eu", texto: "Eu vou. Pelo pastel.", proxima: "c4_2a_2" },
    c4_2a_2: { quem: "desconhecido", rotulo: "Victor", texto: "Pelo pastel. Claro. Óbvio. Eu também vou pelo pastel. A moto é desculpa. Quer dizer, a moto é real. O pastel também. Tudo é real. Dez horas. No portão do ferro-velho. Normal.", proxima: "c4_08" },
    c4_2b_1: { quem: "eu", texto: "Eu vou. Mas o Takeo vai junto. Ele entende de peça.", proxima: "c4_2b_2" },
    c4_2b_2: { tipo: "narracao", texto: "O Victor olha para o Takeo, do meu outro lado, ainda com o graveto na mão. O Takeo levanta o graveto, animado. O Victor solta o ar pelo nariz e sorri, meio de lado.", proxima: "c4_2b_3" },
    c4_2b_3: { quem: "desconhecido", rotulo: "Victor", texto: "...O Takeo vai. Claro. Quanto mais gente, mais pastel. Isso é matemática.", proxima: "c4_08" },
    c4_2c_1: { quem: "eu", texto: "Esse sábado não dá, Victor. Outro.", proxima: "c4_2c_2" },
    c4_2c_2: { quem: "desconhecido", rotulo: "Victor", texto: "Outro. Tá. Tranquilo. O ferro-velho não vai sair do lugar. Ele é de ferro. É o nome.", proxima: "c4_08" },

    c4_08: { tipo: "narracao", sprite: "kaito", texto: "O Kaito chega pela escada, com a marmita do tio na mão. Para na frente do banco. Olha para o Victor sentado no lugar dele.", proxima: "c4_09" },
    c4_09: { quem: "kaito", texto: "Victor.", proxima: "c4_10" },
    c4_10: { tipo: "narracao", texto: "O Victor olha para ele. Cruza os braços. Faz a cara de tédio do Kaito, igualzinha, com o meio sorriso de canto, e fala com a voz dele, baixa e seca.", proxima: "c4_11" },
    c4_11: { quem: "desconhecido", rotulo: "Victor", texto: "Sobe.", proxima: "c4_12" },
    c4_12: { tipo: "narracao", texto: "O Takeo cobre a boca. O Kaito fica olhando para o Victor. O Victor fica olhando para o Kaito, com a cara do Kaito. Três segundos.", proxima: "c4_13" },
    c4_13: { quem: "kaito", texto: "Sai.", proxima: "c4_14" },
    c4_14: { quem: "desconhecido", rotulo: "Victor", texto: "(com a voz dele) Sai.", proxima: "c4_15" },
    c4_15: { tipo: "narracao", texto: "O Kaito suspira. Não tira o Victor. Ele senta no chão, encostado no tronco da árvore, na frente dos dois, e abre a marmita ali mesmo. O Victor, sem graça por não ter apanhado, levanta e senta no chão do lado dele.", proxima: "c4_16" },
    c4_16: { tipo: "narracao", sprite: "ryuji", texto: "O Ryuji vem descendo a escada da diretoria, com as mãos no bolso e um papel dobrado aparecendo. A terceira advertência do mês. O Blake vem atrás, com a lancheira azul, balançando a cabeça.", proxima: "c4_17" },
    c4_17: { quem: "blake", sprite: "blake", texto: "Um do primeiro ano chamou a Hana de “a menina do microfone desligado”. Na fila da cantina.", proxima: "c4_18" },
    c4_18: { quem: "ryuji", sprite: "ryuji", texto: "Ele não chama mais. Eu não encostei nele. Eu só segurei a bandeja dele até ele pedir desculpa pra ela. Demorou. A bandeja era pesada. O inspetor achou que era ameaça.", proxima: "c4_19" },
    c4_19: { quem: "blake", sprite: "blake", texto: "Era ameaça.", proxima: "c4_19b" },
    c4_19b: { quem: "ryuji", sprite: "ryuji", texto: "Era educação. Com bandeja.", proxima: "c4_20" },
    c4_20: { tipo: "narracao", sprite: "kaito", texto: "No fim, só ficamos no banco eu e o Kaito, que voltou do chão. Ele termina a marmita. Depois, sem falar nada, empurra a tampa da marmita para o meu lado. Tem um onigiri inteiro guardado ali. O tio fez dois. Ele guardou um.", proxima: "c4_20b" },
    c4_20b: { quem: "kaito", texto: "Come. Você comeu cedo.", proxima: "c4_20c" },
    c4_20c: { quem: "eu", texto: "Como você sabe que eu comi cedo?", proxima: "c4_20d" },
    c4_20d: { quem: "kaito", texto: "Cebolinha às sete da manhã.", proxima: "c4_29" },
    c4_29: { tipo: "narracao", sprite: null, texto: "O sinal toca. O Kaito fecha a marmita, levanta e passa pelo Victor. Sem parar, sem olhar, fala com a voz do Victor, aguda e animada: “Bom dia, gente!” O Victor fica parado no meio do pátio, de boca aberta. O Ryuji, pela primeira vez no dia, ri.", proxima: "c5_01" },

    /* =================== CENA 5 — A PORTA DO CORAL =================== */
    c5_01: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", legenda: "Saída — Cena 5", sprite: "kaito", texto: "Na saída, do outro lado da rua, a moto. O Kaito encostado nela, com o capacete vermelho na mão. Quando eu atravesso, ele não joga o capacete. Ele espera eu chegar e entrega na mão.", proxima: "c5_02" },
    c5_02: { quem: "kaito", texto: "Como foi o dia?", proxima: "c5_02b" },
    c5_02b: { tipo: "narracao", texto: "Paro com o capacete na mão. O Kaito perguntando como foi o dia. Com quatro palavras. Do jeito dele.", proxima: "c5_02c" },
    c5_02c: { quem: "eu", texto: "Foi bom. O Takeo aprendeu balanceamento. O Ryuji levou advertência. O Victor perdeu pra você na imitação.", proxima: "c5_02d" },
    c5_02d: { quem: "kaito", texto: "Bom dia, então. Pra casa?", proxima: "c5_03" },
    c5_03: { quem: "eu", texto: "Pra casa.", proxima: "c5_04" },
    c5_04: { tipo: "narracao", texto: "Clique. Dois tapinhas. Eu subo. Na avenida, o trânsito de sexta à tarde. Ele corta por uma rua de trás que eu não conhecia, cheia de árvore e casa baixa, e eu entendo que ele está escolhendo o caminho mais comprido.", proxima: "c5_05" },
    c5_05: { tipo: "narracao", cenario: "apartamento", transicao: "tempo", legenda: "14h", texto: "Na frente do prédio, ele para. Eu desço. Tiro o capacete. Ele pega o capacete e não liga a moto.", proxima: "c5_06" },
    c5_06: { quem: "kaito", texto: "Hoje eu fecho a loja com o tio. Até tarde. Sexta enche.", proxima: "c5_07" },
    c5_07: { quem: "eu", texto: "Ele vai cantar?", proxima: "c5_08" },
    c5_08: { quem: "kaito", texto: "A noite inteira.", proxima: "c5_09" },
    c5_09: { caminhos: [
      { flag: "Contou_Kaito_Ren", proxima: "c5_09k" },
      { flag: "Contou_depois", proxima: "c5_09k" },
      { flag: "Conta_amanha", proxima: "c5_09k" }
    ], proxima: "c5_10" },
    c5_09k: { tipo: "narracao", texto: "Ele olha para cima, para a janela do quarto andar. Uma vez. Rápido.", proxima: "c5_09k2" },
    c5_09k2: { quem: "kaito", texto: "Qualquer coisa, liga.", proxima: "c5_09k3" },
    c5_09k3: { quem: "eu", texto: "Não vai acontecer nada.", proxima: "c5_09k4" },
    c5_09k4: { quem: "kaito", texto: "Liga mesmo assim.", proxima: "c5_10" },
    c5_10: { tipo: "narracao", texto: "Ele não vai embora na hora. Fica esperando, encostado na moto, até eu abrir a porta do prédio e entrar. Só quando a porta fecha atrás de mim é que eu ouço a moto ligar. Subo a escada pensando nisso. Ele sempre espera a porta fechar.", proxima: "c6_01" },

    /* =================== CENA 6 — A LAN HOUSE =================== */
    c6_01: { tipo: "narracao", cenario: "apartamento", transicao: "tempo", legenda: "407, 21h30 — Cena 6", sprite: null, texto: "A minha mãe saiu para o plantão às seis. O jantar foi miojo, porque eu não quis arriscar o fogão de novo. Às nove e meia, estou sentada no chão da sala, encostada no sofá, e o Ren está no sofá, de gelo na costela. A TV ligada sem som. Nós dois conversando sobre nada.", proxima: "c6_02" },
    c6_02: { quem: "eu", texto: "Quando eu fico com raiva, eu vou na lan do bairro. Jogo até passar. Uma vez eu fiquei das quatro às sete da manhã. Quebrei um mouse.", proxima: "c6_03" },
    c6_03: { quem: "desconhecido", rotulo: "Ren", texto: "Eu nunca entrei numa.", proxima: "c6_04" },
    c6_04: { tipo: "narracao", texto: "Viro a cabeça devagar para ele.", proxima: "c6_05" },
    c6_05: { quem: "eu", texto: "Nunca? Numa lan house? Nenhuma? Nem uma vez?", proxima: "c6_06" },
    c6_06: { quem: "desconhecido", rotulo: "Ren", texto: "Eu tenho computador em casa. Eu tenho tudo em casa. Eu não tinha onde ir. Lugar que não serve pra nada, eu nunca tive permissão. Nem tempo. Ninguém nunca me chamou.", proxima: "c6_07" },
    c6_07: { tipo: "narracao", texto: "Olho para ele. Para o relógio da cozinha: dez para as dez. Para a costela. Para o relógio de novo. E levanto do chão de uma vez.", proxima: "c6_07b" },
    c6_07b: { quem: "eu", texto: "Levanta.", proxima: "c6_07c" },
    c6_07c: { quem: "desconhecido", rotulo: "Ren", texto: "São dez da noite. A sua mãe falou pra eu ficar.", proxima: "c6_07d" },
    c6_07d: { quem: "eu", texto: "A minha mãe falou pra você não chegar perto do fogão. Da lan, ela não falou nada. A lan fecha à meia-noite. Dá tempo.", proxima: "c6_08" },
    c6_08: { quem: "eu", texto: "Eu estou te chamando. Coloca o capuz. Ninguém vai te reconhecer de olho roxo e capuz.", proxima: "c6_09" },
    c6_09: { tipo: "narracao", cenario: "beco-mercado", transicao: "tempo", legenda: "Lan house, 22h", texto: "A lan house do bairro, numa sexta às dez da noite, é outro mundo. Metade das máquinas ocupada por gente mais velha, de fone, em silêncio. Barulho de tecla, um grito de vez em quando, alguém comemorando baixo. Cheiro de café de máquina e ventilador quente. O Ren para na porta, de capuz, com a mão na costela, olhando tudo como quem entra num templo.", proxima: "c6_10" },
    c6_10: { quem: "desconhecido", rotulo: "Dono da lan house", texto: "A menina do torneio! Dez da noite. E trouxe... quem é esse?", proxima: "c6_11" },
    c6_11: { quem: "eu", texto: "Meu primo. Ele está gripado. Não chega perto. Máquina sete e oito.", proxima: "c6_12" },
    c6_12: { quem: "desconhecido", rotulo: "Dono da lan house", texto: "Primo. Tá. Com olho roxo de gripe. Eu não quero saber. Sete e oito. Fecho à meia-noite. Nem um minuto depois.", proxima: "c6_19" },
    c6_19: { tipo: "narracao", texto: "O Ren senta na máquina sete, devagar, por causa da costela. Coloca o fone. Olha para o teclado como quem olha uma prova de física. Eu sento na oito, do lado.", proxima: "c6_20" },
    c6_20: { quem: "eu", texto: "WASD anda. O mouse mira. Clique esquerdo ataca. Q, W, E, R são as habilidades. Não aperta tudo ao mesmo tempo.", proxima: "c6_21" },
    c6_21: { tipo: "narracao", texto: "Ele aperta tudo ao mesmo tempo.", proxima: "c6_22" },
    c6_22: { tipo: "narracao", texto: "O personagem dele, um cavaleiro de armadura pesada, sai correndo na direção errada, solta todas as habilidades numa parede e morre sozinho, sem nenhum inimigo por perto, em onze segundos. Cubro a boca com as duas mãos. Não adianta. O cara da máquina dez tira o fone para ver do que eu estou rindo.", proxima: "c6_23" },
    c6_23: { quem: "eu", texto: "Você morreu pra uma parede, Ren.", proxima: "c6_24" },
    c6_24: { tipo: "narracao", texto: "O Ren olha para a tela. Para o cavaleiro morto. Para mim. A cara dele não muda nada. Mas ele estala os dedos da mão boa. Devagar.", proxima: "c6_25" },
    c6_25: { quem: "desconhecido", rotulo: "Ren", texto: "De novo.", proxima: "c6_25b" },
    c6_25b: { tipo: "narracao", texto: "Entre uma partida e outra, enquanto a tela carrega, eles conversam. Baixo, cada um de fone num ouvido só.", proxima: "c6_25c" },
    c6_25c: { quem: "desconhecido", rotulo: "Ren", texto: "Por que você joga isso?", proxima: "c6_25d" },
    c6_25d: { quem: "eu", texto: "Porque aqui eu sei exatamente quanta força eu tenho. Eu aperto um botão, sai um golpe do tamanho que eu quero. Lá fora, eu seguro um portão e ele entorta.", proxima: "c6_25e" },
    c6_25e: { quem: "desconhecido", rotulo: "Ren", texto: "E o mouse?", proxima: "c6_25f" },
    c6_25f: { quem: "eu", texto: "O mouse foi exceção. Eu estava com muita raiva. Ele estava no lugar errado.", proxima: "c6_25g" },
    c6_25g: { tipo: "narracao", texto: "Ele olha para o mouse da máquina sete, na mão dele. Depois tira a mão de cima, devagar, como quem se afasta de um bicho que pode morder. Eu rio. Ele não ri. Mas o canto da boca, o lado que não está cortado, sobe.", proxima: "c6_esc_l" },

    // ▶ ESCOLHA — Entre as partidas
    c6_esc_l: { escolhas: [
      { texto: "A. “Se você pudesse ir em qualquer lugar, um lugar que não serve pra nada, onde você ia?”", proxima: "c6_la_1", pontos: {}, flags: ["Lugar_inutil"] },
      { texto: "B. “O que você fazia sexta à noite? Antes?”", proxima: "c6_lb_1", pontos: {}, flags: ["Sexta_antes"] },
      { texto: "C. “Me ensina alguma coisa que você sabe. Em troca do jogo.”", proxima: "c6_lc_1", pontos: {}, flags: ["Troca_Ren"] }
    ]},
    c6_la_1: { quem: "eu", texto: "Se você pudesse ir em qualquer lugar, um lugar que não serve pra nada, onde você ia?", proxima: "c6_la_2" },
    c6_la_2: { tipo: "narracao", texto: "Ele demora. A tela carrega. O cavaleiro aparece de novo, de pé, esperando.", proxima: "c6_la_3" },
    c6_la_3: { quem: "desconhecido", rotulo: "Ren", texto: "Praia. Fora de temporada. Com chuva. Sem ninguém. Só pra ver o mar fazendo barulho sem precisar de mim pra nada.", proxima: "c6_la_4" },
    c6_la_4: { quem: "eu", texto: "Isso é muito específico.", proxima: "c6_la_5" },
    c6_la_5: { quem: "desconhecido", rotulo: "Ren", texto: "Eu pensei muito tempo. Eu tinha muito tempo pra pensar.", proxima: "c6_26" },
    c6_lb_1: { quem: "eu", texto: "O que você fazia sexta à noite? Antes?", proxima: "c6_lb_2" },
    c6_lb_2: { quem: "desconhecido", rotulo: "Ren", texto: "Jantar. Às oito. Mesa comprida. Ninguém fala. Depois, quarto. Lição. Livro. Luz apagada às onze. Toda sexta igual a quinta.", proxima: "c6_lb_3" },
    c6_lb_3: { quem: "eu", texto: "E hoje?", proxima: "c6_lb_4" },
    c6_lb_4: { quem: "desconhecido", rotulo: "Ren", texto: "Hoje eu comi miojo no chão e morri pra uma parede. Foi a melhor sexta.", proxima: "c6_26" },
    c6_lc_1: { quem: "eu", texto: "Me ensina alguma coisa que você sabe. Em troca do jogo.", proxima: "c6_lc_2" },
    c6_lc_2: { quem: "desconhecido", rotulo: "Ren", texto: "Ovo.", proxima: "c6_lc_3" },
    c6_lc_3: { quem: "eu", texto: "Ovo é impossível pra mim. Você viu o teto.", proxima: "c6_lc_4" },
    c6_lc_4: { quem: "desconhecido", rotulo: "Ren", texto: "Eu vi o teto. Por isso é uma troca justa. Eu aprendo isso. Você aprende ovo. Os dois saem perdendo um pouco de dignidade.", proxima: "c6_26" },

    // (todas as opções continuam aqui)
    c6_26: { tipo: "narracao", transicao: "tempo", legenda: "23h", texto: "Uma hora depois, o Ren já não aperta tudo ao mesmo tempo. Ele joga do jeito que faz tudo: calado, sério, sem desperdiçar movimento. Ele erra e não reclama. Ele aprende em silêncio. Na décima partida, ele ganha um duelo. Sozinho. E não comemora. Ele só tira o fone de um lado e olha para mim.", proxima: "c6_27" },
    c6_27: { quem: "desconhecido", rotulo: "Ren", texto: "Ganhei.", proxima: "c6_28" },
    c6_28: { quem: "eu", texto: "Ganhou.", proxima: "c6_29" },
    c6_29: { tipo: "narracao", texto: "E aí eu vejo. No reflexo da tela apagada, por um segundo, ele está sorrindo. Um sorriso inteiro. De quem ganhou um jogo numa sexta-feira à noite e não precisa explicar pra ninguém por quê.", proxima: "c6_30" },
    c6_30: { tipo: "pensamento", texto: "Ele nunca teve isso. Uma sexta à noite que não serve pra nada. É a coisa mais importante que ele já ganhou.", proxima: "c6_31" },
    c6_31: { quem: "desconhecido", rotulo: "Ren", texto: "Por que você me trouxe aqui? De verdade.", proxima: "c6_32" },
    c6_32: { quem: "eu", texto: "Porque ninguém nunca te chamou. Você mesmo falou. Agora alguém chamou. Não precisa ter outro motivo.", proxima: "c6_33" },
    c6_33: { tipo: "narracao", texto: "Ele olha para mim um tempo. Depois coloca o fone de volta nos dois ouvidos e clica em jogar de novo. É a resposta dele. Eu entendo.", proxima: "c7_01" },

    c7_01: { tipo: "narracao", transicao: "tempo", legenda: "23h20 — Cena 7", sprite: null, texto: "O sininho da porta. Olho por cima da tela. E o meu coração para.", proxima: "c7_02" },
    c7_02: { tipo: "narracao", texto: "O Victor. De pirulito na boca e fone pendurado no pescoço, falando alto com o dono no balcão.", proxima: "c7_03" },
    c7_03: { quem: "desconhecido", rotulo: "Victor", texto: "Uma hora, por favor! O Kaito me imitou hoje! O Kaito! Com a minha voz! Hoje é o dia mais estranho da minha vida!", proxima: "c7_04" },
    c7_04: { tipo: "pensamento", texto: "O Victor. Se ele vir o Ren, ele conta pro Kaito. E pro Blake. E pro Ryuji. E pro Takeo. E aí todo mundo sabe. E aí acabou.", proxima: "c7_esc3" },

    // ▶ ESCOLHA 3 — O Victor na lan
    c7_esc3: { escolhas: [
      { texto: "A. Ir até o balcão antes que ele entre. Distrair o Victor com o assunto da moto.", proxima: "c7_3a_1", pontos: { victor: 2 }, flags: ["Distraiu_Victor"] },
      { texto: "B. Puxar o capuz do Ren até o nariz. “Não fala nada. Você é meu primo. Você está gripado.”", proxima: "c7_3b_1", pontos: {}, flags: ["Primo_gripado"] },
      { texto: "C. Ficar onde está. Se o Victor vir, ele viu.", proxima: "c7_3c_1", pontos: {}, flags: ["Deixou_ver"] }
    ]},
    c7_3a_1: { tipo: "narracao", texto: "Levanto, atravesso a lan e chego no balcão antes que ele vire. Ele me vê e abre os braços.", proxima: "c7_3a_2" },
    c7_3a_2: { quem: "desconhecido", rotulo: "Victor", texto: "SN! O destino! Você está aqui! A gente joga em dupla!", proxima: "c7_3a_3" },
    c7_3a_3: { quem: "eu", texto: "Victor. A moto. Do zero. Qual peça falta? Quanto tempo falta? Ela vai ter cor?", proxima: "c7_3a_4" },
    c7_3a_4: { tipo: "narracao", texto: "Funciona. Ele fala de carburador por oito minutos inteiros, de costas para o fundo da lan. Do fundo, a máquina sete fica escura. O Ren desligou o monitor e abaixou a cabeça na mesa, de capuz, como quem dorme.", proxima: "c7_05" },
    c7_3b_1: { quem: "eu", texto: "Não fala nada. Você é meu primo. Você está gripado.", proxima: "c7_3b_2" },
    c7_3b_2: { tipo: "narracao", texto: "Ele puxa o capuz até o nariz. Tosse. Uma tosse falsa, ridícula, que dói na costela de verdade. O Victor passa pelo corredor das máquinas. Para atrás da cadeira dele.", proxima: "c7_3b_3" },
    c7_3b_3: { quem: "desconhecido", rotulo: "Victor", texto: "SN! Quem é esse?", proxima: "c7_3b_4" },
    c7_3b_4: { quem: "eu", texto: "Meu primo. Ele está gripado. Muito. Muito gripado. Não chega perto.", proxima: "c7_3b_5" },
    c7_3b_5: { quem: "desconhecido", rotulo: "Victor", texto: "Seu primo joga mal. Olha. Ele está andando pra parede.", proxima: "c7_3b_6" },
    c7_3b_6: { tipo: "narracao", texto: "O Ren, de capuz, sem falar nada, vira o personagem e desafia o Victor para um duelo pela tela. O Victor ri, senta na máquina nove e aceita. Quarenta segundos depois, o Victor está olhando para a tela escura de quem perdeu.", proxima: "c7_3b_7" },
    c7_3b_7: { quem: "desconhecido", rotulo: "Victor", texto: "...Seu primo joga mal com gripe. Eu não quero ver ele saudável. Boa noite. Eu vou pra casa repensar a minha vida.", proxima: "c7_05" },
    c7_3c_1: { tipo: "narracao", texto: "Fico parada. O Victor passa pelo corredor das máquinas, olhando para as telas. Para atrás da máquina sete. Olha para o capuz. Para o olho roxo aparecendo por baixo. Por um segundo, eu vejo ele quase entender.", proxima: "c7_3c_2" },
    c7_3c_2: { tipo: "narracao", texto: "E aí o celular do Victor toca. Alto. Ele olha a tela e fica branco.", proxima: "c7_3c_3" },
    c7_3c_3: { quem: "desconhecido", rotulo: "Victor", texto: "...Mãe. Não, eu não estou na lan. Eu estou... chegando. Eu estou praticamente em casa. Eu estou na esquina. Que esquina? A de casa. Tchau. Te amo.", proxima: "c7_3c_4" },
    c7_3c_4: { tipo: "narracao", texto: "Ele sai correndo pela porta sem jogar um minuto da hora que pagou. O dono grita “sem reembolso!” para a rua vazia. Quando eu olho para o lado, a máquina sete está escura e o Ren está de cabeça baixa na mesa, de capuz, fingindo dormir.", proxima: "c7_05" },

    // (todas as opções continuam aqui)
    c7_05: { tipo: "narracao", texto: "Do lado de fora, na calçada, solto o ar que estava segurando desde o sininho. O Ren está do meu lado, de capuz, segurando a costela, respirando devagar.", proxima: "c7_06" },
    c7_06: { quem: "desconhecido", rotulo: "Ren", texto: "O Kaito imitou ele hoje.", proxima: "c7_07" },
    c7_07: { quem: "eu", texto: "Como você sabe?", proxima: "c7_08" },
    c7_08: { quem: "desconhecido", rotulo: "Ren", texto: "Ele gritou no balcão. A lan inteira sabe.", proxima: "c7_09" },
    c7_09: { quem: "eu", texto: "O Victor imitou o Kaito primeiro. O Kaito devolveu. Com a voz dele.", proxima: "c7_10" },
    c7_10: { tipo: "narracao", texto: "Ele fica quieto um tempo, tentando imaginar o Kaito falando com voz aguda. Depois balança a cabeça, devagar, como quem não entende o mundo em que vive.", proxima: "c7_11" },
    c7_11: { quem: "desconhecido", rotulo: "Ren", texto: "Vocês são todos muito estranhos.", proxima: "c7_12" },
    c7_12: { quem: "eu", texto: "E você ganhou um duelo e sorriu pra tela.", proxima: "c7_13" },
    c7_13: { quem: "desconhecido", rotulo: "Ren", texto: "Eu não sorri.", proxima: "c7_14" },
    c7_14: { quem: "eu", texto: "Eu vi no reflexo.", proxima: "c7_15" },
    c7_15: { tipo: "narracao", texto: "Ele não responde. Eles andam até o prédio devagar, no ritmo da costela dele. Na esquina da padaria, ele para. Olha para trás, para a luz da lan house acesa no fim da rua.", proxima: "c7_16" },
    c7_16: { quem: "desconhecido", rotulo: "Ren", texto: "...A gente pode voltar? Outro dia?", proxima: "c7_17" },
    c7_17: { tipo: "pensamento", texto: "“A gente pode voltar.” O Ren, pedindo uma coisa. Sem condição. Sem troca. Só pedindo.", proxima: "c7_18" },
    c7_18: { quem: "eu", texto: "Quando a costela deixar. A máquina sete é sua.", proxima: "c7_19" },
    c7_19: { tipo: "narracao", texto: "Ele faz que sim. Uma vez. E o resto do caminho até a porta de trás do prédio, ele não segura a costela. Eu percebo. Ele esqueceu que doía.", proxima: "r_cam" },

    /* =================== ROTA — SEXTA À NOITE =================== */
    r_cam: { caminhos: [
      { flag: "Rota_Kaito", proxima: "rk_01" },
      { flag: "Rota_Takeo", proxima: "rt_01" },
      { flag: "Rota_Blake", proxima: "rb_01" },
      { flag: "Rota_Ryuji", proxima: "rr_01" },
      { flag: "Rota_Victor", proxima: "rv_01" }
    ], proxima: "rk_01" },

    // ---------- Rota Kaito ----------
    rk_01: { tipo: "narracao", cenario: "quarto-sn", transicao: "tempo", legenda: "Sábado, 0h40", sprite: null, texto: "Meia-noite e quarenta. O Kaito.", proxima: "rk_02" },
    rk_02: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Fechei a loja agora. O tio mandou guardar um pote de lámen pra você. Amanhã eu levo. Ainda quente, se der.", proxima: "rk_esc" },
    rk_esc: { escolhas: [
      { texto: "A. “Fala pro tio que ele tem fã.”", proxima: "rk_a1", pontos: { kaito: 2 }, flags: ["Tio_tem_fa"] },
      { texto: "B. “Você ainda está acordado?”", proxima: "rk_b1", pontos: { kaito: 2 }, flags: ["Ainda_acordado"] },
      { texto: "C. “Amanhã eu te conto uma coisa. Pessoalmente.”", proxima: "rk_c1", pontos: { kaito: 3 }, flags: ["Conto_amanha_lan"] }
    ]},
    rk_a1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Vou falar. Ele vai ficar insuportável. Mas eu falo.", proxima: "r_fim" },
    rk_b1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Lavando panela. Você comeu alguma coisa de noite?", proxima: "rk_b2" },
    rk_b2: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Acabei de chegar em casa. Amanhã eu explico.", proxima: "r_fim" },
    rk_c1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Que coisa?", proxima: "rk_c2" },
    rk_c2: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Pessoalmente.", proxima: "r_fim" },

    rt_01: { tipo: "narracao", cenario: "quarto-sn", transicao: "tempo", legenda: "Sábado, 0h40", sprite: null, texto: "Às dez e meia, o Takeo. Uma foto. O caderno de química, com uma equação balanceada, certa, circulada três vezes.", proxima: "rt_02" },
    rt_02: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu fiz sozinho. Depois do graveto. Eu entendi. Eu vou fazer mais dez amanhã só porque eu consigo.", proxima: "rt_esc" },
    rt_esc: { escolhas: [
      { texto: "A. “Eu falei que você entendia.”", proxima: "rt_a1", pontos: { takeo: 3 }, flags: ["Falei_entendia"] },
      { texto: "B. “Faz cinco. Dez é exagero.”", proxima: "rt_b1", pontos: { takeo: 3 }, flags: ["Cinco_takeo"] },
      { texto: "C. “Obrigada por não perguntar da carteira vazia.”", proxima: "rt_c1", pontos: { takeo: 3 }, flags: ["Nao_perguntou_Takeo"] }
    ]},
    rt_a1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Você explica com graveto. O professor explica com fórmula. O graveto ganha.", proxima: "r_fim" },
    rt_b1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Tá. Cinco. Mas eu vou fazer as cinco com o braço de frango. Pra treinar os dois.", proxima: "r_fim" },
    rt_c1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu não pergunto. Quando você quiser contar, eu escuto. Eu sou bom em escutar. Eu sou péssimo em balanceamento. Era. Agora não sou.", proxima: "r_fim" },

    rb_01: { tipo: "narracao", cenario: "quarto-sn", transicao: "tempo", legenda: "Sábado, 0h40", sprite: null, texto: "Às dez e meia, o Blake.", proxima: "rb_02" },
    rb_02: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "O Victor acabou de mandar mensagem. Disse que viu você na lan agora há pouco com um primo gripado de olho roxo. Ele não desconfiou. Eu desconfiei.", proxima: "rb_esc" },
    rb_esc: { escolhas: [
      { texto: "A. “Confia em mim mais um pouco, Blake.”", proxima: "rb_a1", pontos: { blake: 3 }, flags: ["Confia_mais_Blake"] },
      { texto: "B. “Gripe dá olho roxo, sim. É uma gripe forte.”", proxima: "rb_b1", pontos: { blake: 2 }, flags: ["Gripe_forte"] },
      { texto: "C. “Não conta pro Kaito. Ainda não.”", proxima: "rb_c1", pontos: { blake: 3 }, flags: ["Nao_conta_Blake"] }
    ]},
    rb_a1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Mais um pouco. Depois eu pergunto direito.", proxima: "r_fim" },
    rb_b1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Vou fingir que acredito. Porque é você.", proxima: "r_fim" },
    rb_c1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Eu não conto. Mas se alguém estiver te colocando em perigo, eu conto pra todo mundo.", proxima: "r_fim" },

    // ---------- Rota Ryuji ----------
    rr_01: { tipo: "narracao", cenario: "quarto-sn", transicao: "tempo", legenda: "Sábado, 0h40", sprite: null, texto: "Meia-noite e quarenta, uma mensagem do Ryuji.", proxima: "rr_02" },
    rr_02: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "O do primeiro ano pediu desculpa pra Hana de novo. Por escrito. Sozinho. Eu nem pedi. A diretoria quer chamar a minha mãe na segunda. Valeu a pena.", proxima: "rr_esc" },
    rr_esc: { escolhas: [
      { texto: "A. “A Hana sabe?”", proxima: "rr_a1", pontos: { ryuji: 3 }, flags: ["Hana_sabe_Ryuji"] },
      { texto: "B. “Da próxima vez, me chama antes da bandeja.”", proxima: "rr_b1", pontos: { ryuji: 3 }, flags: ["Chama_antes"] },
      { texto: "C. “Ryuji, sua mãe vai te matar.”", proxima: "rr_c1", pontos: { ryuji: 3 }, flags: ["Mae_Ryuji_mata"] }
    ]},
    rr_a1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "Não. E não conta. Ela ia ficar com vergonha. Eu fico com a advertência. É meu trabalho.", proxima: "r_fim" },
    rr_b1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "Você ia fazer pior. Eu vi o portão.", proxima: "r_fim" },
    rr_c1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "Ela já desistiu de me matar no oitavo ano. Agora ela só suspira. É pior.", proxima: "r_fim" },

    rv_01: { tipo: "narracao", cenario: "quarto-sn", transicao: "tempo", legenda: "Sábado, 0h40", sprite: null, texto: "Às dez e meia, o Victor.", proxima: "rv_02" },
    rv_02: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Relatório do dia: o Kaito fez a minha voz, eu fiquei sem reação pela primeira vez na vida, e perdi pro seu primo gripado em quarenta segundos. E amanhã eu vou no ferro-velho. Só falando. Pra constar.", proxima: "rv_esc" },
    rv_esc: { escolhas: [
      { texto: "A. “O meu primo mandou dizer que quer revanche.”", proxima: "rv_a1", pontos: { victor: 3 }, flags: ["Revanche_primo"] },
      { texto: "B. “Fala pra sua mãe que eu ensaio com ela.”", proxima: "rv_b1", pontos: { victor: 3 }, flags: ["Ensaio_mae_Victor"] },
      { texto: "C. “Você fez o dia de muita gente hoje, Victor.”", proxima: "rv_c1", pontos: { victor: 3 }, flags: ["Fez_o_dia"] }
    ]},
    rv_a1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Eu aceito. Quando ele sarar. Eu não bato em gripado. Eu tenho princípios. E medo.", proxima: "r_fim" },
    rv_b1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Ela vai desmaiar de felicidade. Eu vou gravar o desmaio. Vai ser o próximo viral.", proxima: "r_fim" },
    rv_c1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "O Kaito fez a minha voz. Eu não fiz o dia de ninguém. Ele fez o meu ano.", proxima: "r_fim" },

    /* =================== FIM =================== */
    r_fim: { tipo: "narracao", cenario: "quarto-sn", transicao: "tempo", legenda: "Sábado, 1h", sprite: null, texto: "Uma da manhã. Da sala, pela fresta da porta, ouço o Ren se mexendo no sofá. E depois um barulho que eu conheço. Clique, clique, clique. Ele está no meu celular, que eu deixei carregando na sala. No vídeo de tutorial do cavaleiro de armadura.", proxima: "f_02" },
    f_02: { tipo: "pensamento", texto: "Ele vai voltar na lan. Ele vai voltar e vai ganhar do Victor de novo. E dessa vez ele vai saber que sorriu.", proxima: "f_03" },
    f_03: { tipo: "pensamento", texto: "O Kaito imitou o Victor. O Ren fez ovo e perdeu pra uma parede. Amanhã eu conto pro Kaito. Ele vai ficar uma fera por eu não ter avisado. Foi uma sexta boa. Faz tempo que eu não tinha uma sexta boa.", proxima: "ep_fim" },

    // Fim do Capítulo 52 (crie a entrada "capitulo52" em dados/capitulos.js).
    ep_fim: { fim: "capitulo52" }
  }
});

/*
 * GANCHOS PARA O CAPÍTULO 53 (anotações do roteiro)
 *  • CAFÉ DA MANHÃ: o Ren fez ovo mexido com cebolinha, pão na chapa em triângulo, mamão sem semente, café no coador de pano.
 *    Com uma mão na costela. "Eu comi a lasanha." A marca do ovo explodido no teto. ("Na minha casa tem cozinheira. Ela vai
 *    embora às seis. Depois das seis, ou eu aprendia, ou não comia.") A mãe: "Filha. Aprende com ele."
 *  • A MÃE: plantão de novo na sexta (cobrindo uma colega). Volta sábado às 8h. "Hoje é a vez dela no fogão."
 *  • ESCOLA: o Takeo e o balanceamento (graveto no chão). O VICTOR IMITOU O KAITO ("Sobe." / "Sai.") e o KAITO DEVOLVEU
 *    COM A VOZ DO VICTOR ("Bom dia, gente!"). A SERENA sumiu das redes e senta sozinha no fundo da sala dela. O Kaito levou a SN pra casa ("Pra casa?" / caminho mais comprido / "Qualquer coisa, liga.").
 *    O VICTOR chamou a SN pro sábado: ferro-velho da avenida (peça pra uma moto que ele monta do zero) + barraca de pastel.
 *    "Normal. Coisa normal de sábado." (Vai_ferro_velho: 10h no portão / Ferro_velho_Takeo / Outro_sabado).
 *    O RYUJI: 3ª advertência do mês (segurou a bandeja de um do 1º ano até ele pedir desculpa pra Hana). O VICTOR: banco do
 *    castigo de novo. O TAKEO: volta de moto na segunda ("a garupa está vazia"). O Kaito fechou a loja com o tio até tarde.
 *  • LAN HOUSE (22h, decidido na hora, no sofá): o Ren nunca tinha ido ("Lugar que não serve pra nada, eu nunca tive permissão. Nem tempo. Ninguém nunca me
 *    chamou."). "Meu primo, gripado." Morreu pra parede em 11s. Entre as partidas: "Aqui eu sei exatamente quanta força eu tenho." / (Lugar_inutil: praia fora de
 *    temporada, com chuva / Sexta_antes: "mesa comprida, ninguém fala... hoje foi a melhor sexta" / Troca_Ren: ele ensina ovo).
 *    "Por que você me trouxe aqui?" / "Porque ninguém nunca te chamou." "De novo."
 *    Na décima, ganhou um duelo. Sorriu no reflexo da tela. O VICTOR APARECEU — não descobriu
 *    (Distraiu_Victor / Primo_gripado: o Ren ganhou do Victor no duelo / Deixou_ver: a mãe do Victor ligou e ele saiu correndo).
 *    "Vocês são todos muito estranhos." / "A gente pode voltar? Outro dia?" / "A máquina sete é sua."
 *  • Rota Blake: o Blake desconfia do "primo de olho roxo".
 *  • → NO 53: ela conta pro KAITO que levou o Ren na lan às 22h, sozinha, sem avisar. Ele não gosta nem um pouco.
 *
 * ESCOLHAS DO CAPÍTULO
 *  1 O café · 2 O sábado (Victor) · 3 Entre as partidas · 4 O Victor na lan · Rota (1 por rota)
 *
 * FLAGS NOVAS
 *  Onde_aprendeu · Amanha_faco_eu · Obrigada_cafe · Lugar_inutil · Sexta_antes · Troca_Ren
 *  · Vai_ferro_velho · Ferro_velho_Takeo · Outro_sabado
 *  Distraiu_Victor · Primo_gripado · Deixou_ver · Tio_tem_fa · Ainda_acordado · Conto_amanha_lan
 *  Falei_entendia · Cinco_takeo · Nao_perguntou_Takeo · Confia_mais_Blake · Gripe_forte · Nao_conta_Blake
 *  Hana_sabe_Ryuji · Chama_antes · Mae_Ryuji_mata · Revanche_primo · Ensaio_mae_Victor · Fez_o_dia
 */