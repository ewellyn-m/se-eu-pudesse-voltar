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
 *    • Escola (sexta): o Kaito, o Victor e os outros. O Victor quer transformar o "POSTE" em camiseta; a mãe dele quer
 *      que a SN cante no aniversário da oficina. O Kaito pouco fala, mas fala o que precisa.
 *    • Noite: ela leva o Ren na LAN HOUSE. Ele nunca foi em uma, não por falta de dinheiro, mas porque nunca teve chance.
 *      Arena dos Reinos. Os três moleques (Pipoca, Dentinho, Juninho). O VICTOR aparece na lan. Quase descobre. O "primo".
 *
 *  REGRAS
 *    • Sem xadrez no Ren. O Ren não manda mensagem. Fala pouco. Sem narrar roupa. Sem flashback.
 *    • Os meninos (Blake, Ryuji, Victor, Takeo) NÃO sabem do Ren.
 *    • Kaito: poucas palavras, cara de tédio, meio sorriso. Hana normal.
 *
 *  PERSONAGENS
 *    Ren, Mãe, Kaito, Victor, Takeo, Blake, Ryuji, Mio, Hana, Reina, Dono da lan house, Pipoca, Dentinho, Juninho.
 *
 *  CENÁRIOS
 *    cozinha · frente-casa-sn · sala-de-aula · patio-fundos · corredor · sala-sn-noite · lan-house · rua-noite · quarto-sn-noite
 *
 */
Roteiro.registrar("capitulo52", {
  inicio: "c1_01",
  cenas: {

    /* =================== CENA 1 — CAFÉ DA MANHÃ =================== */
    c1_01: { roupa: "fora", tipo: "narracao", cenario: "cozinha", transicao: "tempo", legenda: "Sexta, 6h10 — Cena 1", sprite: null, texto: "Ela acorda com um barulho que não é da casa dela. Uma frigideira. Óleo estalando. Uma faca batendo na tábua, devagar, com pausas no meio.", proxima: "c1_02" },
    c1_02: { tipo: "pensamento", texto: "A minha mãe está no plantão. Eu estou aqui. Então quem está cozinhando?", proxima: "c1_03" },
    c1_03: { sprite: "ren", tipo: "narracao", texto: "Na cozinha, o Ren. De pé na frente do fogão, com a mão esquerda segurando a costela e a direita virando um ovo na frigideira. A mesa já está posta. Duas xícaras. Pão na chapa, dourado, cortado em triângulo. Uma tigela de mamão cortado em cubo, sem semente nenhuma. O café passado no coador de pano da mãe.", proxima: "c1_04" },
    c1_04: { tipo: "narracao", texto: "Ele vê ela na porta. Não para de mexer o ovo.", proxima: "c1_05" },
    c1_05: { quem: "ren", texto: "Senta.", proxima: "c1_06" },
    c1_06: { quem: "eu", texto: "Ren. A sua costela está quebrada. Você está segurando a costela com uma mão e fazendo ovo com a outra.", proxima: "c1_07" },
    c1_07: { quem: "ren", texto: "O ovo não precisa de duas mãos.", proxima: "c1_08" },
    c1_08: { quem: "eu", texto: "Senta você. Eu termino.", proxima: "c1_09" },
    c1_09: { tipo: "narracao", texto: "Ele olha para ela. Depois para a frigideira. Depois para ela de novo, com o olho bom meio fechado.", proxima: "c1_10" },
    c1_10: { quem: "ren", texto: "Eu comi a lasanha.", proxima: "c1_11" },
    c1_11: { tipo: "narracao", texto: "Só isso. Não explica. Não precisa. Ela fecha a boca e senta.", proxima: "c1_12" },
    c1_12: { tipo: "narracao", texto: "Ele coloca o ovo no prato dela. Mexido, macio, com sal na medida e um pouco de cebolinha que ela nem sabia que tinha na geladeira. Senta na frente dela devagar, com uma careta, e empurra a xícara de café na direção dela com um dedo.", proxima: "c1_13" },
    c1_13: { tipo: "narracao", texto: "Ela prova. Para. Prova de novo.", proxima: "c1_14" },
    c1_14: { quem: "eu", texto: "...Isso está bom de verdade.", proxima: "c1_15" },
    c1_15: { quem: "ren", texto: "É ovo.", proxima: "c1_16" },
    c1_16: { quem: "eu", texto: "Eu já queimei ovo. Mais de uma vez. Eu queimei ovo cozido. Na água.", proxima: "c1_17" },
    c1_17: { tipo: "narracao", texto: "Ele para com a xícara no meio do caminho. Olha para ela, sério, como quem tenta entender uma questão de física impossível.", proxima: "c1_18" },
    c1_18: { quem: "ren", texto: "...Como?", proxima: "c1_19" },
    c1_19: { quem: "eu", texto: "Eu esqueci. A água acabou. O ovo ficou. Explodiu. Tem uma marca no teto até hoje. Ali. Em cima da geladeira.", proxima: "c1_20" },
    c1_20: { tipo: "narracao", texto: "Ele olha para o teto. A marca está lá, amarelada, redonda. Ele fica olhando muito tempo. E aí ri. Pelo nariz, com a mão na costela, dizendo “ai” no meio da risada.", proxima: "c1_esc1" },

    // ▶ ESCOLHA 1 — O café
    c1_esc1: { escolhas: [
      { texto: "A. “Onde você aprendeu a cozinhar assim?”", proxima: "c1_1a_1", pontos: {}, flags: ["Onde_aprendeu"] },
      { texto: "B. “Amanhã quem faz sou eu. Você vai comer igual comeu a lasanha.”", proxima: "c1_1b_1", pontos: {}, flags: ["Amanha_faco_eu"] },
      { texto: "C. “Obrigada, Ren. De verdade.”", proxima: "c1_1c_1", pontos: {}, flags: ["Obrigada_cafe"] }
    ]},
    c1_1a_1: { quem: "eu", texto: "Onde você aprendeu a cozinhar assim?", proxima: "c1_1a_2" },
    c1_1a_2: { quem: "ren", texto: "Sozinho. Na minha casa tem cozinheira. Ela vai embora às seis. Depois das seis, ou eu aprendia, ou não comia.", proxima: "c1_1a_3" },
    c1_1a_3: { tipo: "narracao", texto: "Ele fala como quem fala a previsão do tempo. Ela não comenta. Só come o resto do ovo inteiro, até o último pedaço, e ele percebe.", proxima: "c1_21" },
    c1_1b_1: { quem: "eu", texto: "Amanhã quem faz sou eu. Você vai comer igual comeu a lasanha.", proxima: "c1_1b_2" },
    c1_1b_2: { quem: "ren", texto: "Eu como. Mas eu vou ficar do lado do fogão. Com um extintor.", proxima: "c1_21" },
    c1_1c_1: { quem: "eu", texto: "Obrigada, Ren. De verdade.", proxima: "c1_1c_2" },
    c1_1c_2: { tipo: "narracao", texto: "Ele não responde. Ele empurra a tigela de mamão para o lado dela. Quando ela termina, ele empurra o pão. É o jeito dele de dizer “de nada”.", proxima: "c1_21" },

    // (todas as opções continuam aqui)
    c1_21: { tipo: "narracao", transicao: "tempo", legenda: "6h40", texto: "A porta abre. A mãe, de volta do plantão, com olheira até o queixo, a bolsa escorregando do ombro. Ela para na porta da cozinha. Olha para a mesa posta. Para o pão em triângulo. Para o mamão sem semente. Para o Ren, de pé, segurando a costela.", proxima: "c1_22" },
    c1_22: { sprite: "mae", quem: "mae", texto: "Quem fez isso?", proxima: "c1_23" },
    c1_23: { sprite: "ren", tipo: "narracao", texto: "Ela aponta para o Ren. O Ren abaixa a cabeça como quem vai levar bronca.", proxima: "c1_24" },
    c1_24: { sprite: "mae", quem: "mae", texto: "Com a costela desse jeito. De pé. No fogão. ...Senta. Agora. E me serve um pouco desse café, que eu não vou recusar café passado por alguém que não seja eu há dezessete anos.", proxima: "c1_25" },
    c1_25: { tipo: "narracao", texto: "O Ren senta. A mãe senta. Ele serve o café dela devagar, com a mão boa, sem derramar uma gota. A mãe prova. Fecha os olhos.", proxima: "c1_26" },
    c1_26: { quem: "mae", texto: "...Filha. Aprende com ele.", proxima: "c1_27" },
    c1_27: { quem: "eu", texto: "Mãe!", proxima: "c1_28" },
    c1_28: { quem: "mae", texto: "Hoje à noite eu tenho plantão de novo. Cobrindo uma colega. Saio às seis, volto amanhã às oito. Ren, remédio às duas e às dez. Gelo na costela. E você não chega perto do fogão, ouviu? Hoje é a vez dela.", proxima: "c1_29" },
    c1_29: { sprite: "ren", quem: "ren", texto: "...Sim, senhora.", proxima: "c1_30" },
    c1_30: { tipo: "narracao", texto: "Ele fala “sim, senhora” olhando para a xícara. E olha para ela por cima da xícara, uma vez, com a cara de quem acabou de ouvir uma sentença de morte. Ela chuta o pé dele por baixo da mesa. De leve. Ele não reclama.", proxima: "c2_01" },

    /* =================== CENA 2 — A MOTO =================== */
    c2_01: { roupa: "escolar", tipo: "narracao", cenario: "frente-casa-sn", transicao: "tempo", legenda: "6h50 — Cena 2", sprite: "kaito", texto: "Na frente do prédio, o Kaito. Encostado na moto, braço cruzado, cara de tédio. Quando ela sai, ele joga o capacete vermelho por baixo. Ela pega no ar.", proxima: "c2_02" },
    c2_02: { quem: "kaito", texto: "Bom dia.", proxima: "c2_03" },
    c2_03: { caminhos: [
      { flag: "Contou_Kaito_Ren", proxima: "c2_03k" },
      { flag: "Contou_depois", proxima: "c2_03k" },
      { flag: "Conta_amanha", proxima: "c2_03k" }
    ], proxima: "c2_03n" },
    c2_03k: { quem: "kaito", texto: "Ele comeu?", proxima: "c2_04k" },
    c2_04k: { quem: "eu", texto: "Ele fez café da manhã pra mim. E pra minha mãe. Com uma mão só.", proxima: "c2_05k" },
    c2_05k: { tipo: "narracao", texto: "O Kaito para com a mão na fivela do capacete dela. Olha para a janela do quarto andar. De volta para ela.", proxima: "c2_06k" },
    c2_06k: { quem: "kaito", texto: "...Ele cozinha.", proxima: "c2_07k" },
    c2_07k: { quem: "eu", texto: "Melhor que eu.", proxima: "c2_08k" },
    c2_08k: { quem: "kaito", texto: "Todo mundo cozinha melhor que você.", proxima: "c2_09" },
    c2_03n: { quem: "eu", texto: "Bom dia. Você tomou café?", proxima: "c2_04n" },
    c2_04n: { quem: "kaito", texto: "O tio fez lámen. Às seis. Lámen às seis da manhã.", proxima: "c2_05n" },
    c2_05n: { quem: "eu", texto: "E você comeu.", proxima: "c2_06n" },
    c2_06n: { quem: "kaito", texto: "Duas tigelas.", proxima: "c2_09" },
    c2_09: { tipo: "narracao", texto: "Ele fecha a fivela com dois dedos. Clique. Dois tapinhas no topo. Ele vira para a moto. Para. Vira de novo, cheira o ar perto do cabelo dela, franze a testa.", proxima: "c2_10" },
    c2_10: { quem: "kaito", texto: "Você está com cheiro de cebolinha.", proxima: "c2_11" },
    c2_11: { quem: "eu", texto: "Sobe, Kaito.", proxima: "c2_12" },
    c2_12: { tipo: "narracao", texto: "Ele dá o meio sorriso de canto. E sobe.", proxima: "c3_01" },

    /* =================== CENA 3 — A ESCOLA =================== */
    c3_01: { tipo: "narracao", cenario: "sala-de-aula", transicao: "tempo", legenda: "Sexta, primeira aula — Cena 3", sprite: "mio", texto: "Na sala, a Mio está em cima da carteira, de pé, segurando uma camiseta branca aberta como bandeira. No meio, pintado com tinta de tecido, um capacete vermelho torto. Embaixo, em letra de forma: POSTE.", proxima: "c3_02" },
    c3_02: { quem: "mio", texto: "O Victor fez. Ele fez dez. Ele está vendendo no intervalo. Cinco reais. O dinheiro vai pra ração do Caramelo. Eu comprei duas. Uma é pra usar. A outra é pra emoldurar.", proxima: "c3_03" },
    c3_03: { quem: "eu", texto: "Mio. Desce da carteira.", proxima: "c3_04" },
    c3_04: { quem: "mio", texto: "Eu desço quando o Kaito comprar uma.", proxima: "c3_05" },
    c3_05: { tipo: "narracao", sprite: "hana", texto: "A Hana, do lado, está com um papel dobrado na mão. Ela não fala nada. Ela só coloca o papel em cima da carteira da SN. É um panfleto do coral da escola. Ensaios às sextas, depois da aula. Embaixo, escrito à mão com caneta azul: “Eu vou. Hoje. Você vai comigo até a porta?”", proxima: "c3_06" },
    c3_06: { quem: "eu", texto: "Hana. Você vai no coral?", proxima: "c3_07" },
    c3_07: { quem: "hana", texto: "Eu vou até a porta. Se eu entrar, eu entro. Se eu não entrar, a gente come pastel.", proxima: "c3_08" },
    c3_08: { quem: "eu", texto: "Eu vou até a porta. E eu empurro, se precisar.", proxima: "c3_09" },
    c3_09: { tipo: "narracao", sprite: "takeo:escolar", texto: "Atrás dela, o Takeo. Ele olha para a carteira vazia perto da porta. Depois para ela. Não pergunta nada. Ele só coloca em cima da mesa dela um pacotinho de bala de gengibre.", proxima: "c3_10" },
    c3_10: { quem: "takeo", texto: "A minha avó mandou. Ela falou que é pra “quem está cuidando de alguém”. Eu não sei o que ela quis dizer. Ela nunca explica. Ela só sabe.", proxima: "c3_11" },
    c3_11: { tipo: "narracao", sprite: null, texto: "A carteira do Ren continua vazia. Para a escola, ele está gripado. Para ela, ele está no sofá, segurando a costela, contando as horas até o remédio das duas.", proxima: "c4_01" },

    /* =================== CENA 4 — O INTERVALO =================== */
    c4_01: { tipo: "narracao", cenario: "patio-fundos", transicao: "tempo", legenda: "Intervalo — Cena 4", sprite: null, texto: "No intervalo, o banco da árvore torta, com o encosto novo. E, na frente dele, uma mesa de plástico improvisada, com uma pilha de camisetas brancas dobradas e uma placa de papelão escrita à mão: “POSTE — EDIÇÃO LIMITADA — R$ 5 — TODO LUCRO VAI PRO CARAMELO”.", proxima: "c4_02" },
    c4_02: { sprite: "victor", tipo: "narracao", texto: "Atrás da mesa, de pirulito de morango na boca, o Victor. Com uma das camisetas vestida por cima do uniforme. E uma fila de seis pessoas.", proxima: "c4_03" },
    c4_03: { quem: "victor", texto: "SN! A estrela! A inspiração! A artista original! Você ganha uma de graça. Direito autoral. É a lei.", proxima: "c4_04" },
    c4_04: { quem: "eu", texto: "Victor. Você está vendendo a pior noite da minha vida em camiseta.", proxima: "c4_05" },
    c4_05: { quem: "victor", texto: "A melhor noite da cidade. Trezentas mil pessoas não erram. E o Caramelo precisa de ração. Você quer que o Caramelo passe fome? Olha pra ele.", proxima: "c4_06" },
    c4_06: { tipo: "narracao", texto: "Ele faz a cara do Caramelo com fome. A língua de fora, a cabeça de lado, os olhos enormes. A fila inteira ri. Ela ri também, contra a vontade.", proxima: "c4_07" },
    c4_07: { quem: "victor", texto: "E tem mais. A minha mãe pediu pra eu te perguntar uma coisa. Sábado que vem a oficina faz um ano. Ela vai fazer churrasco na rua. Ela quer que você cante. “Evidências.” Ela falou que se você não cantar, ela canta. E ela canta muito mal. Pensa nos vizinhos.", proxima: "c4_esc2" },

    // ▶ ESCOLHA 2 — O convite
    c4_esc2: { escolhas: [
      { texto: "A. “Eu canto. Sóbria. Uma música. E a sua mãe faz o coro.”", proxima: "c4_2a_1", pontos: { victor: 3 }, flags: ["Canta_oficina"] },
      { texto: "B. “Eu canto se você vender uma camiseta pro Kaito.”", proxima: "c4_2b_1", pontos: { victor: 2 }, flags: ["Camiseta_Kaito"] },
      { texto: "C. “Eu vou. Mas eu levo a Hana. Ela canta melhor.”", proxima: "c4_2c_1", pontos: { victor: 2 }, flags: ["Leva_Hana_oficina"] }
    ]},
    c4_2a_1: { quem: "eu", texto: "Eu canto. Sóbria. Uma música. E a sua mãe faz o coro.", proxima: "c4_2a_2" },
    c4_2a_2: { quem: "victor", texto: "Fechado. Eu vou avisar ela. Ela vai chorar. Ela chora com tudo agora. Desde a placa, ela é outra mulher.", proxima: "c4_08" },
    c4_2b_1: { quem: "eu", texto: "Eu canto se você vender uma camiseta pro Kaito.", proxima: "c4_2b_2" },
    c4_2b_2: { quem: "victor", texto: "Desafio aceito. É impossível. Eu amo o impossível.", proxima: "c4_08" },
    c4_2c_1: { quem: "eu", texto: "Eu vou. Mas eu levo a Hana. Ela canta melhor.", proxima: "c4_2c_2" },
    c4_2c_2: { quem: "victor", texto: "A Hana E você? Num churrasco na minha rua? A minha mãe vai vender ingresso. Eu vou deixar.", proxima: "c4_08" },

    // (todas as opções continuam aqui)
    c4_08: { tipo: "narracao", sprite: "kaito", texto: "O Kaito chega pela escada, com a marmita do tio na mão. Para na frente da mesa. Olha para a pilha de camisetas. Para a placa. Para o Victor de camiseta. Para a fila.", proxima: "c4_09" },
    c4_09: { quem: "kaito", texto: "Victor.", proxima: "c4_10" },
    c4_10: { quem: "victor", texto: "Kaito. Cliente especial. Para você, preço de família: cinco reais. Igual pra todo mundo, mas com carinho.", proxima: "c4_11" },
    c4_11: { tipo: "narracao", texto: "O Kaito olha para a camiseta. Para a SN. Para a camiseta de novo. E tira do bolso uma nota de dez. Coloca na mesa.", proxima: "c4_12" },
    c4_12: { quem: "kaito", texto: "Duas. Uma pro tio.", proxima: "c4_13" },
    c4_13: { tipo: "narracao", texto: "A fila inteira grita. O Victor fica parado, com a boca aberta e o pirulito caindo. A Mio, que tinha acabado de chegar, coloca a mão no peito e senta no chão.", proxima: "c4_14" },
    c4_14: { quem: "victor", texto: "...Ele comprou. O poste comprou o poste. Eu vou emoldurar essa nota.", proxima: "c4_15" },
    c4_15: { quem: "kaito", texto: "O tio vai usar na loja. Ele acha engraçado.", proxima: "c4_16" },
    c4_16: { tipo: "narracao", sprite: "ryuji", texto: "O Ryuji aparece correndo, com a capa de pato amarrada no pescoço como capa de super-herói, e o Blake atrás, com a lancheira azul.", proxima: "c4_17" },
    c4_17: { quem: "ryuji", texto: "EU QUERO UMA. Tamanho G. Não, GG. Não, G. Eu tô crescendo. GG.", proxima: "c4_18" },
    c4_18: { quem: "blake", sprite: "blake", texto: "Você não está crescendo. Você comeu seis coxinhas.", proxima: "c4_19" },
    c4_19: { quem: "ryuji", sprite: "ryuji", texto: "Eu estou crescendo pros lados. Também conta.", proxima: "c4_20" },
    c4_20: { tipo: "narracao", sprite: "kaito", texto: "O Kaito senta no banco, do lado dela, abre a marmita. Ela fica olhando para o perfil dele. Ele percebe. Não vira.", proxima: "c4_21" },
    c4_21: { quem: "eu", texto: "Hoje à noite eu vou na lan.", proxima: "c4_22" },
    c4_22: { caminhos: [
      { flag: "Contou_Kaito_Ren", proxima: "c4_22k" },
      { flag: "Contou_depois", proxima: "c4_22k" },
      { flag: "Conta_amanha", proxima: "c4_22k" }
    ], proxima: "c4_22n" },
    c4_22k: { tipo: "narracao", texto: "Ela fala baixo. Ele entende na hora. Olha para ela de lado.", proxima: "c4_23k" },
    c4_23k: { quem: "kaito", texto: "Com ele?", proxima: "c4_24k" },
    c4_24k: { quem: "eu", texto: "Ele nunca foi em uma. Nunca. Em nenhuma.", proxima: "c4_25k" },
    c4_25k: { tipo: "narracao", texto: "O Kaito mastiga devagar. Fica um tempo olhando para a marmita. Depois fala, sem olhar para ela.", proxima: "c4_26k" },
    c4_26k: { quem: "kaito", texto: "Máquina sete. É a única com o mouse bom. A dois tem o espaço travado. E a quatro dá choque.", proxima: "c4_27k" },
    c4_27k: { quem: "eu", texto: "...Você está me ajudando a levar o Ren na lan.", proxima: "c4_28k" },
    c4_28k: { quem: "kaito", texto: "Estou te ajudando a não levar choque.", proxima: "c4_29" },
    c4_22n: { quem: "kaito", texto: "Não quebra mouse.", proxima: "c4_23n" },
    c4_23n: { quem: "eu", texto: "Eu não quebro mouse quando estou feliz.", proxima: "c4_24n" },
    c4_24n: { quem: "kaito", texto: "Então fica feliz.", proxima: "c4_29" },
    c4_29: { tipo: "narracao", sprite: null, texto: "O sinal toca. O Kaito fecha a marmita, levanta, pega as duas camisetas da mesa do Victor e coloca uma no ombro, por cima da jaqueta. Sobe a escada assim. A escola inteira vê. Ninguém tem coragem de comentar.", proxima: "c5_01" },

    /* =================== CENA 5 — A PORTA DO CORAL =================== */
    c5_01: { tipo: "narracao", cenario: "corredor", transicao: "tempo", legenda: "Depois da aula — Cena 5", sprite: "hana", texto: "Depois da aula, a porta da sala de música. Do outro lado, vozes afinando, um piano velho. A Hana para na frente da porta. Não abre. A mão dela fica parada na maçaneta.", proxima: "c5_02" },
    c5_02: { quem: "hana", texto: "Se eu entrar e ninguém gostar?", proxima: "c5_03" },
    c5_03: { quem: "eu", texto: "Trezentas mil pessoas gostaram. A senhora da janela gostou. A professora pediu. A Akane bloqueou a tela do celular de raiva. Isso é o maior elogio que existe.", proxima: "c5_04" },
    c5_04: { tipo: "narracao", texto: "A Hana ri. Baixinho. Respira fundo. Abre a porta. E entra sem olhar para trás.", proxima: "c5_05" },
    c5_05: { tipo: "narracao", texto: "Ela fica do lado de fora, encostada na parede, ouvindo. Cinco minutos depois, o piano para. Alguém pede silêncio. E aí uma voz sozinha começa a cantar. Limpa. Forte. Ela não precisa ver para saber de quem é.", proxima: "c5_06" },
    c5_06: { tipo: "pensamento", texto: "Ela entrou. Ela entrou sozinha.", proxima: "c6_01" },

    /* =================== CENA 6 — A LAN HOUSE =================== */
    c6_01: { roupa: "fora", tipo: "narracao", cenario: "sala-sn-noite", transicao: "tempo", legenda: "407, 19h30 — Cena 6", sprite: "ren", texto: "Às sete e meia, a mãe já saiu para o plantão. O Ren está no sofá, de gelo na costela, olhando o teto. Ela para na frente dele, com a mochila no ombro.", proxima: "c6_02" },
    c6_02: { quem: "eu", texto: "Levanta. A gente vai sair.", proxima: "c6_03" },
    c6_03: { quem: "ren", texto: "A sua mãe falou pra eu ficar.", proxima: "c6_04" },
    c6_04: { quem: "eu", texto: "A minha mãe falou pra você não chegar perto do fogão. Do fogão a gente vai longe. Você falou ontem, na lasanha, que nunca entrou numa lan house.", proxima: "c6_05" },
    c6_05: { tipo: "narracao", texto: "Ele não responde. Ele lembra. Ela vê que ele lembra.", proxima: "c6_06" },
    c6_06: { quem: "eu", texto: "Por quê? Você tem computador em casa. Você tem tudo em casa.", proxima: "c6_07" },
    c6_07: { quem: "ren", texto: "Eu tenho tudo em casa. Eu não tinha onde ir. Lugar que não serve pra nada, eu nunca tive permissão. Nem tempo. Ninguém nunca me chamou.", proxima: "c6_08" },
    c6_08: { quem: "eu", texto: "Então eu estou chamando. Coloca o capuz. Ninguém vai te reconhecer de olho roxo e capuz.", proxima: "c6_09" },
    c6_09: { sprite: null, roupa: "fora", tipo: "narracao", cenario: "lan-house", transicao: "tempo", legenda: "Lan house, 20h", texto: "A lan house do bairro, numa sexta à noite, é outro mundo. Fila de moleque na porta. Barulho de tecla, grito, alguém comemorando. Cheiro de salgadinho e ventilador quente. O Ren para na porta, de capuz, com a mão na costela, olhando tudo como quem entra num templo.", proxima: "c6_10" },
    c6_10: { sprite: "dono_lan", quem: "dono_lan", texto: "A menina do torneio! E trouxe... quem é esse?", proxima: "c6_11" },
    c6_11: { quem: "eu", texto: "Meu primo. Ele está gripado. Não chega perto. Máquina sete e oito.", proxima: "c6_12" },
    c6_12: { quem: "dono_lan", texto: "Primo. Tá. Com olho roxo de gripe. Eu não quero saber. Sete e oito. Primeira hora é por minha conta, pelos moleques que você treinou.", proxima: "c6_13" },
    c6_13: { sprite: null, tipo: "narracao", texto: "E aí, de uma máquina do fundo, três cabeças aparecem ao mesmo tempo. O Pipoca, o Dentinho e o Juninho. Os três piores jogadores do bairro, que ela treinou no sábado.", proxima: "c6_14" },
    c6_14: { sprite: "pipoca", quem: "pipoca", texto: "PROFESSORA! A gente ganhou mais duas! Sozinhos! Sem você! Uma foi sorte! A outra foi talento!", proxima: "c6_15" },
    c6_15: { sprite: "dentinho", quem: "dentinho", texto: "Quem é esse? Por que ele tá de capuz dentro da lan? Ele é ladrão? Ele é famoso?", proxima: "c6_16" },
    c6_16: { sprite: "ren", quem: "eu", texto: "Ele é meu primo. Ele nunca jogou. Hoje é a primeira vez dele.", proxima: "c6_17" },
    c6_17: { tipo: "narracao", texto: "Os três param. Olham para o Ren como quem olha um bicho raro. Um ser humano que nunca jogou.", proxima: "c6_18" },
    c6_18: { sprite: "juninho", quem: "juninho", texto: "...Nunca? NUNCA? Nem no celular? Gente, ele é tipo um homem das cavernas. Alguém ensina ele. Professora, ensina ele.", proxima: "c6_19" },
    c6_19: { sprite: "ren", tipo: "narracao", texto: "O Ren senta na máquina sete, devagar, por causa da costela. Coloca o fone. Olha para o teclado como quem olha uma prova de física. Ela senta na oito, do lado.", proxima: "c6_20" },
    c6_20: { quem: "eu", texto: "WASD anda. O mouse mira. Clique esquerdo ataca. Q, W, E, R são as habilidades. Não aperta tudo ao mesmo tempo.", proxima: "c6_21" },
    c6_21: { tipo: "narracao", texto: "Ele aperta tudo ao mesmo tempo.", proxima: "c6_22" },
    c6_22: { tipo: "narracao", texto: "O personagem dele, um cavaleiro de armadura pesada, sai correndo na direção errada, solta todas as habilidades numa parede e morre sozinho, sem nenhum inimigo por perto, em onze segundos. Os três moleques, atrás da cadeira dele, caem no chão de rir.", proxima: "c6_23" },
    c6_23: { sprite: "pipoca", quem: "pipoca", texto: "ELE MORREU PRA PAREDE. ELE PERDEU PRA UMA PAREDE.", proxima: "c6_24" },
    c6_24: { sprite: "ren", tipo: "narracao", texto: "O Ren olha para a tela. Para o cavaleiro morto. Para ela. A cara dele não muda nada. Mas ele estala os dedos da mão boa. Devagar.", proxima: "c6_25" },
    c6_25: { quem: "ren", texto: "De novo.", proxima: "c6_26" },
    c6_26: { tipo: "narracao", transicao: "tempo", legenda: "21h", texto: "Uma hora depois, o Ren já não aperta tudo ao mesmo tempo. Ele joga do jeito que faz tudo: calado, sério, sem desperdiçar movimento. Ele erra e não reclama. Ele aprende em silêncio. Na décima partida, ele ganha um duelo. Sozinho. E não comemora. Ele só tira o fone de um lado e olha para ela.", proxima: "c6_27" },
    c6_27: { quem: "ren", texto: "Ganhei.", proxima: "c6_28" },
    c6_28: { quem: "eu", texto: "Ganhou.", proxima: "c6_29" },
    c6_29: { sprite: "juninho", tipo: "narracao", texto: "Os três moleques aplaudem atrás da cadeira. O Juninho bate nas costas dele, e o Ren faz uma careta tão grande que o Juninho pede desculpa três vezes. E aí ela vê. No reflexo da tela apagada, por um segundo, ele está sorrindo. Um sorriso inteiro. De quem tem dezesseis anos e ganhou um jogo numa sexta-feira à noite.", proxima: "c6_30" },
    c6_30: { sprite: "ren", tipo: "pensamento", texto: "Ele nunca teve isso. Uma sexta à noite que não serve pra nada. É a coisa mais importante que ele já ganhou.", proxima: "c7_01" },

    /* =================== CENA 7 — O PRIMO =================== */
    c7_01: { tipo: "narracao", transicao: "tempo", legenda: "21h40 — Cena 7", sprite: null, texto: "O sininho da porta. Ela olha por cima da tela. E o coração dela para.", proxima: "c7_02" },
    c7_02: { sprite: "victor", tipo: "narracao", texto: "O Victor. De camiseta POSTE, pirulito na boca, com uma sacola de ração do Caramelo na mão, falando alto com o dono no balcão.", proxima: "c7_03" },
    c7_03: { quem: "victor", texto: "Uma hora, por favor! Eu vendi dez camisetas, comprei a ração e sobrou dinheiro pra uma hora de jogo! Hoje é o melhor dia da minha vida! O Kaito comprou duas!", proxima: "c7_04" },
    c7_04: { tipo: "pensamento", texto: "O Victor. Se ele vir o Ren, ele conta pro Kaito. E pro Blake. E pro Ryuji. E pro Takeo. E aí todo mundo sabe. E aí acabou.", proxima: "c7_esc3" },

    // ▶ ESCOLHA 3 — O Victor na lan
    c7_esc3: { escolhas: [
      { texto: "A. Ir até o balcão antes que ele entre. Distrair o Victor com o assunto da oficina.", proxima: "c7_3a_1", pontos: { victor: 2 }, flags: ["Distraiu_Victor"] },
      { texto: "B. Puxar o capuz do Ren até o nariz. “Não fala nada. Você é meu primo. Você está gripado.”", proxima: "c7_3b_1", pontos: {}, flags: ["Primo_gripado"] },
      { texto: "C. Ficar onde está. Se o Victor vir, ele viu.", proxima: "c7_3c_1", pontos: {}, flags: ["Deixou_ver"] }
    ]},
    c7_3a_1: { tipo: "narracao", texto: "Ela levanta, atravessa a lan e chega no balcão antes que ele vire. Ele vê ela e abre os braços.", proxima: "c7_3a_2" },
    c7_3a_2: { sprite: "victor", quem: "victor", texto: "SN! O destino! Você está aqui! A gente joga em dupla!", proxima: "c7_3a_3" },
    c7_3a_3: { quem: "eu", texto: "Victor. A oficina. O churrasco. Que horas? Que música? A sua mãe vai fazer farofa?", proxima: "c7_3a_4" },
    c7_3a_4: { sprite: null, tipo: "narracao", texto: "Funciona. Ele fala da farofa por oito minutos inteiros, de costas para o fundo da lan. Do fundo, a máquina sete fica escura. O Ren desligou o monitor e abaixou a cabeça na mesa, de capuz, como quem dorme.", proxima: "c7_05" },
    c7_3b_1: { quem: "eu", texto: "Não fala nada. Você é meu primo. Você está gripado.", proxima: "c7_3b_2" },
    c7_3b_2: { sprite: "ren", tipo: "narracao", texto: "Ele puxa o capuz até o nariz. Tosse. Uma tosse falsa, ridícula, que dói na costela de verdade. O Victor passa pelo corredor das máquinas. Para atrás da cadeira dele.", proxima: "c7_3b_3" },
    c7_3b_3: { sprite: "victor", quem: "victor", texto: "SN! Quem é esse?", proxima: "c7_3b_4" },
    c7_3b_4: { quem: "eu", texto: "Meu primo. Ele está gripado. Muito. Muito gripado. Não chega perto.", proxima: "c7_3b_5" },
    c7_3b_5: { quem: "victor", texto: "Seu primo joga mal. Olha. Ele está andando pra parede.", proxima: "c7_3b_6" },
    c7_3b_6: { tipo: "narracao", texto: "O Ren, de capuz, sem falar nada, vira o personagem e desafia o Victor para um duelo pela tela. O Victor ri, senta na máquina nove e aceita. Quarenta segundos depois, o Victor está olhando para a tela escura de quem perdeu.", proxima: "c7_3b_7" },
    c7_3b_7: { quem: "victor", texto: "...Seu primo joga mal com gripe. Eu não quero ver ele saudável. Boa noite. Eu vou pra casa. A ração me espera.", proxima: "c7_05" },
    c7_3c_1: { sprite: "victor", tipo: "narracao", texto: "Ela fica parada. O Victor passa pelo corredor das máquinas, olhando para as telas. Para atrás da máquina sete. Olha para o capuz. Para o olho roxo aparecendo por baixo. Por um segundo, ela vê ele quase entender.", proxima: "c7_3c_2" },
    c7_3c_2: { tipo: "narracao", texto: "E aí o Pipoca pula na frente dele, segurando a sacola de ração.", proxima: "c7_3c_3" },
    c7_3c_3: { sprite: "pipoca", quem: "pipoca", texto: "MOÇO! ISSO É RAÇÃO DE QUÊ? VOCÊ TEM CACHORRO? QUAL O NOME? ELE MORDE?", proxima: "c7_3c_4" },
    c7_3c_4: { sprite: null, tipo: "narracao", texto: "O Victor esquece tudo. Senta no chão da lan com os três moleques e mostra quarenta e duas fotos do Caramelo. Quando ele levanta, a máquina sete está vazia.", proxima: "c7_05" },

    // (todas as opções continuam aqui)
    c7_05: { sprite: "ren", cenario: "rua-noite", tipo: "narracao", texto: "Do lado de fora, na calçada, ela solta o ar que estava segurando desde o sininho. O Ren está do lado dela, de capuz, segurando a costela, respirando devagar.", proxima: "c7_06" },
    c7_06: { quem: "ren", texto: "Ele vende camiseta com o Kaito de poste.", proxima: "c7_07" },
    c7_07: { quem: "eu", texto: "Ele vende.", proxima: "c7_08" },
    c7_08: { quem: "ren", texto: "E o Kaito comprou duas.", proxima: "c7_09" },
    c7_09: { quem: "eu", texto: "Uma pro tio.", proxima: "c7_10" },
    c7_10: { tipo: "narracao", texto: "Ele fica quieto um tempo. Depois balança a cabeça, devagar, como quem não entende o mundo em que vive.", proxima: "c7_11" },
    c7_11: { quem: "ren", texto: "Vocês são todos muito estranhos.", proxima: "c7_12" },
    c7_12: { quem: "eu", texto: "E você ganhou um duelo e sorriu pra tela.", proxima: "c7_13" },
    c7_13: { quem: "ren", texto: "Eu não sorri.", proxima: "c7_14" },
    c7_14: { quem: "eu", texto: "Eu vi no reflexo.", proxima: "c7_15" },
    c7_15: { tipo: "narracao", texto: "Ele não responde. Eles andam até o prédio devagar, no ritmo da costela dele. Na esquina da padaria, ele para. Olha para trás, para a luz da lan house acesa no fim da rua.", proxima: "c7_16" },
    c7_16: { quem: "ren", texto: "...A gente pode voltar? Outro dia?", proxima: "c7_17" },
    c7_17: { tipo: "pensamento", texto: "“A gente pode voltar.” O Ren, pedindo uma coisa. Sem condição. Sem troca. Só pedindo.", proxima: "c7_18" },
    c7_18: { quem: "eu", texto: "Quando a costela deixar. A máquina sete é sua.", proxima: "c7_19" },
    c7_19: { tipo: "narracao", texto: "Ele faz que sim. Uma vez. E o resto do caminho até a porta de trás do prédio, ele não segura a costela. Ela percebe. Ele esqueceu que doía.", proxima: "r_cam" },

    /* =================== ROTA — SEXTA À NOITE =================== */
    r_cam: { caminhos: [
      { flag: "Rota_Kaito", proxima: "rk_01" },
      { flag: "Rota_Takeo", proxima: "rt_01" },
      { flag: "Rota_Blake", proxima: "rb_01" },
      { flag: "Rota_Ryuji", proxima: "rr_01" },
      { flag: "Rota_Victor", proxima: "rv_01" }
    ], proxima: "rk_01" },

    // ---------- Rota Kaito ----------
    rk_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sexta, 23h", sprite: null, texto: "Às onze, uma foto. Do Kaito. A loja de lámen fechada, a luz da cozinha acesa. E o tio, de avental, de camiseta POSTE por cima, segurando uma concha, fazendo pose.", proxima: "rk_02" },
    rk_02: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Ele não tira. Nem pra dormir.", proxima: "rk_esc" },
    rk_esc: { escolhas: [
      { texto: "A. “O tio é o melhor modelo da coleção.”", proxima: "rk_a1", pontos: { kaito: 2 }, flags: ["Tio_modelo"] },
      { texto: "B. “E a sua? Você vai usar?”", proxima: "rk_b1", pontos: { kaito: 3 }, flags: ["Vai_usar"] },
      { texto: "C. “Máquina sete foi perfeita. Obrigada.”", proxima: "rk_c1", pontos: { kaito: 3 }, flags: ["Maquina_sete_obrigada"] }
    ]},
    rk_a1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Ele já pediu mais três. Pra vender na loja.", proxima: "r_fim" },
    rk_b1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Segunda. Por baixo da jaqueta. Ninguém vai ver.", proxima: "rk_b2" },
    rk_b2: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Todo mundo vai ver.", proxima: "r_fim" },
    rk_c1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "A quatro ainda dá choque?", proxima: "rk_c2" },
    rk_c2: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "O Juninho sentou nela. Dá.", proxima: "r_fim" },

    // ---------- Rota Takeo ----------
    rt_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sexta, 22h30", sprite: null, texto: "Às dez e meia, o Takeo.", proxima: "rt_02" },
    rt_02: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "A minha avó perguntou se a bala de gengibre funcionou. Eu falei que não sei. Ela falou que funcionou. Ela sabe as coisas antes de mim.", proxima: "rt_esc" },
    rt_esc: { escolhas: [
      { texto: "A. “Funcionou. Fala pra ela que funcionou.”", proxima: "rt_a1", pontos: { takeo: 3 }, flags: ["Gengibre_funcionou"] },
      { texto: "B. “Takeo, sua avó é bruxa?”", proxima: "rt_b1", pontos: { takeo: 3 }, flags: ["Avo_bruxa"] },
      { texto: "C. “Obrigada por não perguntar da carteira vazia.”", proxima: "rt_c1", pontos: { takeo: 3 }, flags: ["Nao_perguntou_Takeo"] }
    ]},
    rt_a1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Ela já sabia. Ela mandou mais. Segunda eu levo.", proxima: "r_fim" },
    rt_b1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu perguntei uma vez. Ela me deu um pedaço de bolo e não respondeu. Eu acho que é sim.", proxima: "r_fim" },
    rt_c1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu não pergunto. Quando você quiser contar, eu escuto. Eu sou bom em escutar. Eu sou péssimo em tudo o resto.", proxima: "r_fim" },

    // ---------- Rota Blake ----------
    rb_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sexta, 22h30", sprite: null, texto: "Às dez e meia, o Blake.", proxima: "rb_02" },
    rb_02: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "O Victor disse que viu você na lan com um primo gripado de olho roxo. Ele não desconfiou. Eu desconfiei.", proxima: "rb_esc" },
    rb_esc: { escolhas: [
      { texto: "A. “Confia em mim mais um pouco, Blake.”", proxima: "rb_a1", pontos: { blake: 3 }, flags: ["Confia_mais_Blake"] },
      { texto: "B. “Gripe dá olho roxo, sim. É uma gripe forte.”", proxima: "rb_b1", pontos: { blake: 2 }, flags: ["Gripe_forte"] },
      { texto: "C. “Não conta pro Kaito. Ainda não.”", proxima: "rb_c1", pontos: { blake: 3 }, flags: ["Nao_conta_Blake"] }
    ]},
    rb_a1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Mais um pouco. Depois eu pergunto direito.", proxima: "r_fim" },
    rb_b1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Vou fingir que acredito. Porque é você.", proxima: "r_fim" },
    rb_c1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Eu não conto. Mas se alguém estiver te colocando em perigo, eu conto pra todo mundo.", proxima: "r_fim" },

    // ---------- Rota Ryuji ----------
    rr_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sexta, 22h30", sprite: null, texto: "Às dez e meia, o Ryuji. Uma foto. Ele, de camiseta POSTE tamanho GG, que bate no joelho, de capa de pato por cima.", proxima: "rr_02" },
    rr_02: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "Ficou grande. Eu vou crescer até ela servir. Ou eu uso de vestido. Ainda não decidi.", proxima: "rr_esc" },
    rr_esc: { escolhas: [
      { texto: "A. “De vestido. Com a capa de pato.”", proxima: "rr_a1", pontos: { ryuji: 3 }, flags: ["Vestido_pato"] },
      { texto: "B. “Você parece um super-herói muito ruim.”", proxima: "rr_b1", pontos: { ryuji: 3 }, flags: ["Heroi_ruim"] },
      { texto: "C. “Obrigada por comprar, Ryuji. O Caramelo agradece.”", proxima: "rr_c1", pontos: { ryuji: 3 }, flags: ["Caramelo_agradece"] }
    ]},
    rr_a1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "DECIDIDO. Segunda eu vou assim. O inspetor vai ter um ataque.", proxima: "r_fim" },
    rr_b1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "Super-herói ruim ainda é super-herói. É o que importa.", proxima: "r_fim" },
    rr_c1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "Fala pro Caramelo que eu quero uma foto dele de camiseta também. Tamanho P. Ou PP. Ele é pequeno de coração.", proxima: "r_fim" },

    // ---------- Rota Victor ----------
    rv_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sexta, 22h30", sprite: null, texto: "Às dez e meia, o Victor.", proxima: "rv_02" },
    rv_02: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Relatório do dia: dez camisetas vendidas, um saco de ração comprado, uma derrota humilhante para o seu primo gripado. A minha mãe já está ensaiando “Evidências” na garagem. Os vizinhos já reclamaram.", proxima: "rv_esc" },
    rv_esc: { escolhas: [
      { texto: "A. “O meu primo mandou dizer que quer revanche.”", proxima: "rv_a1", pontos: { victor: 3 }, flags: ["Revanche_primo"] },
      { texto: "B. “Fala pra sua mãe que eu ensaio com ela.”", proxima: "rv_b1", pontos: { victor: 3 }, flags: ["Ensaio_mae_Victor"] },
      { texto: "C. “Você fez o dia de muita gente hoje, Victor.”", proxima: "rv_c1", pontos: { victor: 3 }, flags: ["Fez_o_dia"] }
    ]},
    rv_a1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Eu aceito. Quando ele sarar. Eu não bato em gripado. Eu tenho princípios. E medo.", proxima: "r_fim" },
    rv_b1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Ela vai desmaiar de felicidade. Eu vou gravar o desmaio. Vai ser o próximo viral.", proxima: "r_fim" },
    rv_c1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "O Kaito comprou duas camisetas. Eu não fiz o dia de ninguém. Ele fez o meu ano.", proxima: "r_fim" },

    /* =================== FIM =================== */
    r_fim: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Meia-noite", sprite: null, texto: "Meia-noite. Da sala, pela fresta da porta, ela ouve o Ren se mexendo no sofá. E depois um barulho que ela conhece. Clique, clique, clique. Ele está no celular dela, que ela deixou carregando na sala. No vídeo de tutorial do cavaleiro de armadura.", proxima: "f_02" },
    f_02: { tipo: "pensamento", texto: "Ele vai voltar na lan. Ele vai voltar e vai ganhar do Victor de novo. E dessa vez ele vai saber que sorriu.", proxima: "f_03" },
    f_03: { tipo: "pensamento", texto: "A Hana entrou no coral. O Kaito comprou duas camisetas. O Ren fez ovo e perdeu pra uma parede. Foi uma sexta boa. Faz tempo que eu não tinha uma sexta boa.", proxima: "ep_fim" },

    // Fim do Capítulo 52.
    ep_fim: { fim: "capitulo52" }
  }
});

/*
 * GANCHOS PARA O CAPÍTULO 53 (anotações do roteiro)
 *  • CAFÉ DA MANHÃ: o Ren fez ovo mexido com cebolinha, pão na chapa em triângulo, mamão sem semente, café no coador de pano.
 *    Com uma mão na costela. "Eu comi a lasanha." A marca do ovo explodido no teto. ("Na minha casa tem cozinheira. Ela vai
 *    embora às seis. Depois das seis, ou eu aprendia, ou não comia.") A mãe: "Filha. Aprende com ele."
 *  • A MÃE: plantão de novo na sexta (cobrindo uma colega). Volta sábado às 8h. "Hoje é a vez dela no fogão."
 *  • ESCOLA: a camiseta "POSTE" do Victor (R$ 5, lucro pra ração do Caramelo). O KAITO COMPROU DUAS ("Uma pro tio"); usou uma
 *    no ombro subindo a escada. O tio usa na loja. Ryuji: GG, capa de pato. A HANA ENTROU NO CORAL (sozinha).
 *    A mãe do Victor: aniversário de 1 ano da oficina no sábado que vem, churrasco na rua, quer a SN cantando "Evidências".
 *    Kaito (se sabe do Ren): "Máquina sete. A dois tem o espaço travado. A quatro dá choque."
 *  • LAN HOUSE: o Ren nunca tinha ido ("Lugar que não serve pra nada, eu nunca tive permissão. Nem tempo. Ninguém nunca me
 *    chamou."). "Meu primo, gripado." Pipoca, Dentinho e Juninho ("professora!"). Morreu pra parede em 11s. "De novo."
 *    Na décima, ganhou um duelo. Sorriu no reflexo da tela. O VICTOR APARECEU (camiseta POSTE, ração) — não descobriu
 *    (Distraiu_Victor / Primo_gripado: o Ren ganhou do Victor no duelo / Deixou_ver: o Pipoca salvou com a ração).
 *    "Vocês são todos muito estranhos." / "A gente pode voltar? Outro dia?" / "A máquina sete é sua."
 *  • Rota Blake: o Blake desconfia do "primo de olho roxo".
 *
 * ESCOLHAS DO CAPÍTULO
 *  1 O café · 2 O convite (oficina) · 3 O Victor na lan · Rota (1 por rota)
 *
 * FLAGS NOVAS
 *  Onde_aprendeu · Amanha_faco_eu · Obrigada_cafe · Canta_oficina · Camiseta_Kaito · Leva_Hana_oficina
 *  Distraiu_Victor · Primo_gripado · Deixou_ver · Tio_modelo · Vai_usar · Maquina_sete_obrigada
 *  Gengibre_funcionou · Avo_bruxa · Nao_perguntou_Takeo · Confia_mais_Blake · Gripe_forte · Nao_conta_Blake
 *  Vestido_pato · Heroi_ruim · Caramelo_agradece · Revanche_primo · Ensaio_mae_Victor · Fez_o_dia
 */