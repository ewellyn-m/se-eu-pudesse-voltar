/*
 * =====================================================================
 *  CAPÍTULO 41 — Inocente
 *  Quinta-feira, depois do feriado (logo depois do Capítulo 40).
 *  (Reescrito com as alterações da autora + a Serena ex do Kaito + as escolhas de jogar sujo do Cap. 40.)
 * =====================================================================
 *
 *  ROTAS: usa a flag do Cap. 27 (Rota_Kaito · Rota_Takeo · Rota_Blake · Rota_Ryuji · Rota_Victor).
 *    Cenas com todos os meninos. Bloco de rota à noite.
 *
 *  O QUE ACONTECE
 *    • Quinta, depois do feriado. O Kaito busca a SN, como sempre. Os dois não estão namorando, mas tem alguma coisa.
 *    • Se a SN virou o ponche na Serena (Jogou_de_verdade): o vídeo está rodando a escola. O Kaito manda apagar.
 *    • A SERENA (a ex) NÃO DESISTE: pede desculpa em público, madura e doce, ou "perdoa" a SN em público, se teve vídeo.
 *      O Kaito não é bunda mole: corta a cena dela ("Já deu, Serena."). Mas não dá um basta de vez, e ela sabe disso.
 *      Ela comenta com o Kaito, como quem não quer nada, que viu o Ren na varanda. Ela nunca explica nada pra SN.
 *    • A SN não defende a Serena e tem opções de jogar sujo.
 *    • O Takeo vai fazer raio-x. Na garagem, só a SN e o Victor. "...Com o Takeo?" / "Só eu e o Victor."
 *    • A placa: o barbante, o Victor segurando ela por trás pra linha ficar reta, o risco de tinta azul, o polegar.
 *      "...Ficou um pouco azul. Aqui." O Caramelo late. Do outro lado da rua, perto da loja de chaveiros, alguém tira foto.
 *    • A esquina da padaria: o Kaito frio. Uma notificação: "Serena enviou uma foto — achei que você devia saber 🤍".
 *      Ele vira o celular. "Não é nada." / "Tô cansado." / "Amanhã. Sete horas."
 *    • Bloco de rota. Fim: a Serena posta a foto das caixas. "Ele fala da foto das caixas. Ele não fala da outra."
 *
 *  REGRAS
 *    • Sala da SN: Takeo, Mio, Hana, Reina, Ren, Akane. Kaito, Blake, Ryuji, Victor e Serena são de outras salas.
 *    • Sem xadrez no Ren. O Ren não manda mensagem. Sem narrar roupa. Sem flashback.
 *    • Hana normal (quieta, observadora). Sem planilha.
 *
 *  PERSONAGENS
 *    Mio, Hana, Reina, Kaito, Takeo, Victor, Blake, Ryuji, Ren, Serena, Mãe do Victor (citada), Caramelo.
 *    Sem sprite / rótulo: Victor, Menino do terceiro ano, Coordenadora, Amiga da Serena.
 *
 *  CENÁRIOS
 *    apartamento · saida-colegio · sala-de-aula · corredor · patio-fundos · beco-mercado (garagem do Victor / rua) · quarto-sn
 *
 *  FLAGS DE CAPÍTULOS ANTERIORES USADAS (com caminhos)
 *    Rota_*, Beijo_Kaito, Jogou_de_verdade, Escondeu_Ren_varanda, Contou_Ren_viu.
 *
 *  Crie a entrada "capitulo41" em dados/capitulos.js.
 */
Roteiro.registrar("capitulo41", {
  inicio: "c1_01",
  cenas: {

    /* =================== CENA 1 — QUINTA =================== */
    c1_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn", transicao: "tempo", legenda: "Quinta, 6h50 — Cena 1", sprite: null, texto: "O feriado passa num piscar. Quarta é pizza fria no café da manhã da casa da Reina, todo mundo de olho inchado, o Ryuji acordando na espreguiçadeira sem saber onde está, e depois um dia inteiro de sono em casa. E aí é quinta. Escola de novo.", proxima: "c1_02" },
    c1_02: { tipo: "narracao", texto: "Sete horas. O celular vibra. “Tô embaixo, desce.” As mesmas três palavras de sempre. Ela lê duas vezes, como se pudesse ter alguma coisa escondida no meio delas.", proxima: "c1_03" },
    c1_03: { roupa: "escolar", tipo: "narracao", cenario: "frente-casa-sn", transicao: "tempo", sprite: "kaito", texto: "Embaixo, ele está encostado na moto, braço cruzado, cara de tédio. Quando ela aparece, ele desencosta. Não sorri. Mas olha. Do jeito que ele olha quando decidiu olhar.", proxima: "c1_cam" },
    c1_cam: { caminhos: [
      { flag: "Beijo_Kaito", proxima: "c1_bk" }
    ], proxima: "c1_nb" },
    c1_bk: { quem: "kaito", texto: "Ainda posso?", proxima: "c1_bk2" },
    c1_bk2: { tipo: "narracao", texto: "Ela sabe do que ele está falando. Do jardim. Da madrugada. Do “amanhã eu ainda posso?”. Ela faz que sim. Ele não beija ela. Ele só fecha a fivela do capacete, devagar, e deixa o polegar um segundo no queixo dela. Isso é o “posso” dele.", proxima: "c1_jcam" },
    c1_nb: { tipo: "narracao", texto: "Ele estende o capacete. Ela pega. Ele fecha a fivela sem perguntar, dois dedos, rápido, e dá dois tapinhas no topo, como faz todo dia. Ninguém fala da festa. Os dois pensam na festa.", proxima: "c1_jcam" },
    c1_jcam: { caminhos: [
      { flag: "Jogou_de_verdade", proxima: "c1_j01" }
    ], proxima: "c1_05" },
    c1_j01: { quem: "kaito", texto: "O vídeo. Do ponche. Tem quatro mil visualizações.", proxima: "c1_j02" },
    c1_j02: { quem: "eu", texto: "Ótimo.", proxima: "c1_j03" },
    c1_j03: { tipo: "narracao", texto: "Ele olha para ela. Um segundo. E o canto da boca dele sobe, sem querer, contra a vontade dele.", proxima: "c1_j04" },
    c1_j04: { quem: "kaito", texto: "...Você é doida.", proxima: "c1_j05" },
    c1_j05: { quem: "kaito", texto: "Hoje vai ter gente falando. Fica do meu lado no portão.", proxima: "c1_05" },
    c1_05: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", sprite: null, texto: "Na garupa, os braços dela na cintura dele. No sinal, a mão dele em cima da dela, sem olhar para trás. Na frente da escola, ele para no meio-fio. E o portão está cheio de gente olhando para eles.", proxima: "c2_01" },

    /* =================== CENA 2 — O PORTÃO =================== */
    c2_01: { caminhos: [
      { flag: "Jogou_de_verdade", proxima: "c2_v01" }
    ], proxima: "c2_01d" },

    // ----- Se ela virou o ponche: o vídeo -----
    c2_v01: { tipo: "narracao", sprite: null, texto: "Na calçada, um menino do terceiro ano está com o celular virado para as amigas, rindo. Ela ouve o som do vídeo. O grito da Serena. O ponche pingando. E a voz dela mesma, clara: “Agora pelo menos é verdade.”", proxima: "c2_v02" },
    c2_v02: { quem: "desconhecido", rotulo: "Menino do terceiro ano", texto: "Olha ela aí! A do ponche! Faz de novo, baixinha!", proxima: "c2_v03" },
    c2_v03: { tipo: "narracao", sprite: "kaito", texto: "O Kaito desce da moto. Não corre. Anda até o menino, devagar, e para na frente dele. Não fala nada. Só estende a mão, aberta, na direção do celular.", proxima: "c2_v04" },
    c2_v04: { quem: "desconhecido", rotulo: "Menino do terceiro ano", texto: "...Que foi, Kaito? É só um vídeo.", proxima: "c2_v05" },
    c2_v05: { quem: "kaito", texto: "Apaga.", proxima: "c2_v06" },
    c2_v06: { tipo: "narracao", texto: "Uma palavra. O menino do terceiro ano é maior que ele. Mas o menino olha para a cara do Kaito, e apaga. Na frente de todo mundo. O Kaito espera ele mostrar a lixeira vazia. Depois volta para a moto, sem pressa.", proxima: "c2_v07" },
    c2_v07: { tipo: "pensamento", texto: "Ele não me perguntou se eu estava certa. Ele só não deixou ninguém rir de mim.", proxima: "c2_01d" },

    c2_01d: { tipo: "narracao", sprite: "serena", texto: "E aí, do muro, ela vem. A Serena. Com as duas amigas atrás, o cabelo liso brilhando, sem nenhum vestígio de ponche, e uma cara que não é de raiva nem de choro. É uma cara madura. Serena, triste e madura. Ela para na frente dos dois, na frente do portão inteiro.", proxima: "c2_02" },
    c2_02: { caminhos: [
      { flag: "Jogou_de_verdade", proxima: "c2_02j" }
    ], proxima: "c2_02d" },
    c2_02j: { quem: "serena", texto: "SN. Eu queria dizer, na frente de todo mundo, que eu te perdoo. Pelo ponche. Eu sei que você estava nervosa. Eu sei que não é fácil ver o Kaito com alguém do passado dele. Eu entendo. Eu não guardo rancor.", proxima: "c2_03" },
    c2_02d: { quem: "serena", texto: "SN. Kaito. Eu queria pedir desculpa. Na frente de todo mundo. Pela cena na festa. Eu estava nervosa, eu tinha voltado faz pouco tempo, eu exagerei. Foi um mal-entendido. Eu não quero briga com ninguém.", proxima: "c2_03" },
    c2_03: { tipo: "narracao", sprite: null, texto: "O portão inteiro faz “aaawn”. Uma menina do primeiro ano coloca a mão no peito. Ela fala tão doce, tão bem, que até a SN, por um segundo, quase acredita que ela está falando sério. Quase.", proxima: "c2_04" },
    c2_04: { tipo: "pensamento", texto: "Ela não está pedindo desculpa. Ela está mostrando pra escola inteira que é a madura. Que eu sou a que surta. Ela está pedindo desculpa pra me deixar sem saída.", proxima: "c2_esc2" },

    // ▶ ESCOLHA 1 — A desculpa da Serena
    c2_esc2: { escolhas: [
      { texto: "A. Jogar sujo. Sorrir. “Aceito. E da próxima vez que você se molhar sozinha, eu te empresto uma toalha.”", proxima: "c2_2a_1", pontos: { desvio: 1 }, flags: ["Toalha_Serena"] },
      { texto: "B. “Não aceito.” Alto. E entrar pelo portão.", proxima: "c2_2b_1", pontos: {}, flags: ["Nao_aceito"] },
      { texto: "C. Não responder ela. Olhar só pro Kaito. Ele que fale.", proxima: "c2_2c_1", pontos: { kaito: 2 }, flags: ["Kaito_fala"] }
    ]},
    c2_2a_1: { quem: "eu", texto: "Aceito. E da próxima vez que você se molhar sozinha, eu te empresto uma toalha.", proxima: "c2_2a_2" },
    c2_2a_2: { tipo: "narracao", texto: "O portão inteiro prende a respiração. Alguém solta um “uuuuh” no fundo. A cara madura da Serena trinca no canto da boca, um milímetro, e ela segura antes de quebrar.", proxima: "c2_2a_3" },
    c2_2a_3: { quem: "serena", sprite: "serena", texto: "...Tá vendo? Eu tento. Eu sempre tento.", proxima: "c2_05" },
    c2_2b_1: { quem: "eu", texto: "Não aceito.", proxima: "c2_2b_2" },
    c2_2b_2: { tipo: "narracao", texto: "Ela fala alto. Sem gritar. E entra pelo portão sem esperar a reação. Atrás dela, ela ouve a Serena suspirar, longo, triste, para a plateia ouvir.", proxima: "c2_05" },
    c2_2c_1: { tipo: "narracao", texto: "Ela não olha para a Serena. Ela olha só para o Kaito, do lado dela. Esperando. O portão inteiro olha para o Kaito também.", proxima: "c2_05" },

    // (todas as opções continuam aqui)
    c2_05: { tipo: "narracao", sprite: "kaito", texto: "O Kaito olha para a Serena. Não com raiva. Com aquela cara parada, cansada, de quem já viu esse filme.", proxima: "c2_06" },
    c2_06: { quem: "kaito", texto: "Já deu, Serena.", proxima: "c2_07" },
    c2_07: { tipo: "narracao", texto: "Três palavras. Na frente de todo mundo. O “aaawn” do portão para no meio.", proxima: "c2_08" },
    c2_08: { quem: "serena", sprite: "serena", texto: "Eu só estou tentando ser legal, Kaito.", proxima: "c2_09" },
    c2_09: { quem: "kaito", texto: "Eu sei o que você está tentando.", proxima: "c2_10" },
    c2_10: { tipo: "narracao", sprite: null, texto: "Ele pega a mochila da SN da garupa, coloca no ombro dela, e entra no portão do lado dela. Sem olhar para trás. A Serena fica parada no meio da calçada, com as amigas, e um portão inteiro que não sabe se tem pena dela ou não.", proxima: "c2_11" },
    c2_11: { tipo: "pensamento", texto: "“Já deu.” Mas não “acabou”. Não “me deixa em paz”. “Já deu.” Ela vai ouvir a diferença. Ela sempre ouve.", proxima: "c2_12" },
    c2_12: { tipo: "narracao", texto: "Na escada, antes de ir para a sala dele, ele para um degrau acima. Olha para ela. Baixo.", proxima: "c2_13" },
    c2_13: { quem: "kaito", texto: "Ela vai tentar de novo. Hoje. Eu conheço ela.", proxima: "c2_14" },
    c2_14: { quem: "eu", texto: "Eu também estou conhecendo.", proxima: "c3_01" },

    /* =================== CENA 3 — A SALA =================== */
    c3_01: { tipo: "narracao", cenario: "sala-de-aula", transicao: "tempo", legenda: "Primeira aula — Cena 3", sprite: "mio", texto: "Na sala, a Mio já está em pé esperando, com o celular na mão.", proxima: "c3_02" },
    c3_02: { quem: "mio", texto: "“Já deu, Serena.” A rede inteira está repetindo. Tem gente fazendo figurinha. Ele falou isso mesmo? O Kaito? Que fala três palavras por ano?", proxima: "c3_03" },
    c3_03: { quem: "eu", texto: "Ele falou.", proxima: "c3_04" },
    c3_04: { quem: "mio", texto: "Eu estou emocionada. Eu estou emocionada e com raiva dela ao mesmo tempo. Eu vou ter que sentar.", proxima: "c3_05" },
    c3_05: { tipo: "narracao", sprite: "hana", texto: "A Hana, do lado, não fala nada. Ela só olha para a SN um tempo, aquele olhar quieto que vê por baixo das coisas. Depois inclina a cabeça, de leve, e fala baixinho.", proxima: "c3_06" },
    c3_06: { quem: "hana", texto: "Ela ainda não terminou. Ela sorriu quando ele entrou. Não sorri quem perdeu.", proxima: "c3_07" },
    c3_07: { tipo: "narracao", sprite: "takeo:escolar", texto: "Atrás dela, o Takeo, com o gesso apoiado em cima da carteira, bate de leve no ombro dela.", proxima: "c3_08" },
    c3_08: { quem: "takeo", sprite: "takeo:escolar", texto: "Eu não vou poder ir na placa hoje à tarde. Na oficina do Victor. O médico marcou raio-x pra hoje às duas. A minha avó já ligou três vezes pra confirmar.", proxima: "c3_09" },
    c3_09: { quem: "takeo", sprite: "takeo:escolar", texto: "Desculpa. Eu ia segurar a escada. Com um braço. Eu ia ser muito útil.", proxima: "c3_esc3" },

    // ▶ ESCOLHA 2 — O raio-x
    c3_esc3: { escolhas: [
      { texto: "A. “Me manda o resultado assim que sair.”", proxima: "c3_3a_1", pontos: { takeo: 3 }, flags: ["Resultado_raiox"] },
      { texto: "B. “Vai ser útil de outro jeito. Torcendo pelo osso.”", proxima: "c3_3b_1", pontos: { takeo: 2 }, flags: ["Torcendo_osso"] },
      { texto: "C. Desenhar uma placa pequena no gesso dele. “Pronto. Você já ajudou.”", proxima: "c3_3c_1", pontos: { takeo: 3 }, flags: ["Placa_gesso"] }
    ]},
    c3_3a_1: { quem: "eu", texto: "Me manda o resultado assim que sair.", proxima: "c3_3a_2" },
    c3_3a_2: { quem: "takeo", sprite: "takeo:escolar", texto: "Você vai ser a primeira. Antes da minha avó. Não conta pra ela.", proxima: "c3_10" },
    c3_3b_1: { quem: "eu", texto: "Vai ser útil de outro jeito. Torcendo pelo osso.", proxima: "c3_3b_2" },
    c3_3b_2: { quem: "takeo", sprite: "takeo:escolar", texto: "Eu torço por ele todo dia. Ele é muito preguiçoso.", proxima: "c3_10" },
    c3_3c_1: { tipo: "narracao", texto: "Ela pega a caneta e desenha, no gesso dele, uma plaquinha retangular com um parafuso em cada canto. Ele fica olhando para o desenho como quem olha uma medalha.", proxima: "c3_3c_2" },
    c3_3c_2: { quem: "eu", texto: "Pronto. Você já ajudou.", proxima: "c3_10" },
    c3_10: { tipo: "narracao", sprite: "ren", texto: "Na carteira perto da porta, o Ren está lendo. Ele não olha para ela. Mas, quando a Mio fala “já deu, Serena” pela terceira vez, a página do livro dele para de virar.", proxima: "c4_01" },

    /* =================== CENA 4 — AS CAIXAS (Serena e Kaito) =================== */
    c4_01: { tipo: "narracao", cenario: "patio-fundos", transicao: "tempo", legenda: "Intervalo — Cena 4", sprite: null, texto: "No intervalo, a coordenadora aparece no pátio batendo palma, com uma lista na mão, procurando gente forte para carregar as caixas da comissão de formatura até o depósito. Doze caixas. Pesadas.", proxima: "c4_02" },
    c4_02: { quem: "desconhecido", rotulo: "Coordenadora", texto: "Kaito. Blake. Vocês dois. Agora. A comissão está esperando na secretaria.", proxima: "c4_03" },
    c4_03: { tipo: "narracao", sprite: "serena", texto: "Na porta da secretaria, esperando, com a lista da comissão na mão e sorriso no rosto, a Serena. Ela é da comissão de formatura. Claro que é.", proxima: "c4_04" },
    c4_04: { tipo: "pensamento", texto: "Ela se inscreveu na comissão. Na semana que voltou. Ela pensa em tudo.", proxima: "c4_05" },
    c4_05: { tipo: "narracao", sprite: "kaito", texto: "O Kaito olha para a Serena na porta. Olha para a coordenadora. Não tem como dizer não para a coordenadora. Ele levanta. Antes de ir, olha para a SN.", proxima: "c4_06" },
    c4_06: { quem: "kaito", texto: "Doze caixas. Volto já.", proxima: "c4_07" },
    c4_07: { tipo: "narracao", sprite: null, texto: "Do muro, ela vê. Os dois carregando caixa. A Serena andando do lado do Kaito, segurando a porta, falando. O Blake na frente, carregando duas de uma vez, sério. Na terceira viagem, a Serena para o Kaito no meio do corredor, com a mão no braço dele, e fala alguma coisa baixo. Perto. No ouvido.", proxima: "c4_08" },
    c4_08: { tipo: "narracao", texto: "Ela não ouve o que é. Mas vê a cara dele mudar. Vê ele virar a cabeça na direção do muro. Na direção dela.", proxima: "c4_09" },
    c4_09: { tipo: "narracao", sprite: "serena", texto: "E vê a Serena tirar uma foto. Os dois, ela e o Kaito, com uma caixa no colo dele, ela sorrindo, ele de lado, sem perceber. Uma selfie rápida. Pronto.", proxima: "c4_10" },
    c4_10: { tipo: "pensamento", texto: "Ela falou alguma coisa de mim no ouvido dele. E tirou uma foto. Em dez segundos. Ela é muito boa.", proxima: "c4_esc4" },

    // ▶ ESCOLHA 3 — Do muro
    c4_esc4: { escolhas: [
      { texto: "A. Jogar sujo. Descer do muro, ir até lá, e pegar a caixa da mão do Kaito. “Deixa que eu levo. Eu sou mais forte que você.” Na frente dela.", proxima: "c4_4a_1", pontos: { kaito: 2, desvio: 1 }, flags: ["Pegou_caixa"] },
      { texto: "B. Ficar no muro. Ele que resolva. Ela não vai correr atrás.", proxima: "c4_4b_1", pontos: { kaito: 1 }, flags: ["Ficou_muro"] },
      { texto: "C. Mandar mensagem pro Kaito: “O que ela falou no seu ouvido?”", proxima: "c4_4c_1", pontos: { kaito: 2 }, flags: ["Ouvido_Kaito"] }
    ]},
    c4_4a_1: { tipo: "narracao", texto: "Ela desce do muro. Atravessa o pátio. Para do lado do Kaito, no corredor, e pega a caixa do colo dele. Uma caixa de vinte quilos. Com uma mão.", proxima: "c4_4a_2" },
    c4_4a_2: { quem: "eu", texto: "Deixa que eu levo. Eu sou mais forte que você.", proxima: "c4_4a_3" },
    c4_4a_3: { tipo: "narracao", sprite: "serena", texto: "A Serena fica com a prancheta parada no ar. O Kaito olha para a caixa na mão dela. Para a cara dela. E ri. Pelo nariz, curto, de verdade, na frente da Serena. Ele não ri assim com a Serena desde o nono ano. A Serena sabe disso.", proxima: "c4_11" },
    c4_4b_1: { tipo: "narracao", texto: "Ela fica no muro. Come o sanduíche do Blake, que ele deixou com ela antes de ir. Não corre atrás. Se ele quiser voltar, ele sabe onde fica o muro.", proxima: "c4_11" },
    c4_4c_1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "O que ela falou no seu ouvido?", proxima: "c4_4c_2" },
    c4_4c_2: { tipo: "narracao", texto: "No corredor, ela vê ele pegar o celular, ler, olhar para o muro. A Serena do lado, olhando a tela por cima do ombro dele. Ele bloqueia o celular. Não responde. Ela fica olhando para o celular parado na mão dela.", proxima: "c4_11" },

    // (todas as opções continuam aqui)
    c4_11: { tipo: "narracao", sprite: "blake", texto: "Na última viagem, o Blake passa pelo muro com a última caixa. Para. Fala, sem olhar para ela, como quem comenta o tempo.", proxima: "c4_12" },
    c4_12: { caminhos: [
      { flag: "Escondeu_Ren_varanda", proxima: "c4_12r" }
    ], proxima: "c4_12d" },
    c4_12r: { quem: "blake", texto: "Ela falou do Ren. Que viu ele saindo da varanda de cima, na festa. Quando você estava lá. Eu ouvi.", proxima: "c4_13" },
    c4_12d: { quem: "blake", texto: "Ela falou do Ren. Que ele estava na varanda de cima, na festa. Como se fosse segredo. Eu ouvi. Ele já sabia.", proxima: "c4_13" },
    c4_13: { tipo: "narracao", sprite: null, texto: "E vai, com a caixa, sem esperar resposta. Do jeito Blake de avisar.", proxima: "c4_14" },
    c4_14: { tipo: "pensamento", texto: "Ela não me fala nada. Nunca. Ela fala tudo nele.", proxima: "c5_01" },

    /* =================== CENA 5 — O BANCO (Victor) =================== */
    c5_01: { tipo: "narracao", cenario: "patio-fundos", transicao: "tempo", legenda: "Cena 5", sprite: "victor", texto: "O Victor aparece no fim do intervalo, com o pirulito na boca, e senta no braço do banco do lado dela. E começa, sem aviso, a imitar a Serena.", proxima: "c5_02" },
    c5_02: { quem: "victor", texto: "“SN, eu queria dizer, na frente de todo mundo, que eu sou muito madura.” Mão no peito. Olho molhado. “Eu sou a pessoa mais madura do mundo. Eu sou tão madura que eu apodreci.”", proxima: "c5_03" },
    c5_03: { tipo: "narracao", texto: "A Mio, no muro, cai de rir. O Ryuji, no chão, se engasga com a coxinha. A SN ri sem conseguir segurar.", proxima: "c5_04" },
    c5_04: { quem: "victor", texto: "Ela me odeia desde o nono ano. Eu chamava ela de “a patroa” na frente do líder. Ela sempre foi assim. Sorri na frente, arma por trás. Eu conheço esse tipo. Eu tenho uma tia assim.", proxima: "c5_05" },
    c5_05: { tipo: "narracao", texto: "Ele tira o pirulito da boca. Fica sério de um jeito que ela não está acostumada.", proxima: "c5_06" },
    c5_06: { quem: "victor", texto: "Hoje à tarde. A placa da oficina. A minha mãe chega no sábado, eu quero que esteja pronta. O Takeo ia, mas tem raio-x. Você vem? Eu tenho tinta azul. E um barbante pra linha ficar reta. E o Caramelo, que não ajuda em nada.", proxima: "c5_esc5" },

    // ▶ ESCOLHA 4 — A placa
    c5_esc5: { escolhas: [
      { texto: "A. “Eu vou. Mas se ficar torta, a culpa é do barbante.”", proxima: "c5_5a_1", pontos: { victor: 3 }, flags: ["Culpa_barbante"] },
      { texto: "B. “Eu vou. Pela sua mãe.”", proxima: "c5_5b_1", pontos: { victor: 3 }, flags: ["Pela_mae_Victor"] },
      { texto: "C. “Eu vou. E você me conta da tia.”", proxima: "c5_5c_1", pontos: { victor: 2 }, flags: ["Tia_Victor"] }
    ]},
    c5_5a_1: { quem: "eu", texto: "Eu vou. Mas se ficar torta, a culpa é do barbante.", proxima: "c5_5a_2" },
    c5_5a_2: { quem: "victor", texto: "O barbante aceita a culpa. Ele é um barbante muito humilde.", proxima: "c6_01" },
    c5_5b_1: { quem: "eu", texto: "Eu vou. Pela sua mãe.", proxima: "c5_5b_2" },
    c5_5b_2: { tipo: "narracao", texto: "Ele fica parado. O pirulito no meio do caminho. Depois faz que sim, rápido, e olha para outro lado, como quem esconde a cara.", proxima: "c6_01" },
    c5_5c_1: { quem: "eu", texto: "Eu vou. E você me conta da tia.", proxima: "c5_5c_2" },
    c5_5c_2: { quem: "victor", texto: "A tia é uma história de três capítulos. Igual o sofá do Caramelo. Eu conto pintando.", proxima: "c6_01" },

    /* =================== CENA 6 — A SAÍDA =================== */
    c6_01: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", legenda: "Saída — Cena 6", sprite: "kaito", texto: "Na saída, o Kaito está na moto, com o capacete vermelho no braço, esperando. Ela atravessa a rua.", proxima: "c6_02" },
    c6_02: { quem: "eu", texto: "Hoje eu não vou. Vou ajudar o Victor a pintar a placa da oficina dele.", proxima: "c6_03" },
    c6_03: { quem: "kaito", texto: "...Com o Takeo?", proxima: "c6_04" },
    c6_04: { quem: "eu", texto: "O Takeo tem raio-x. Só eu e o Victor.", proxima: "c6_05" },
    c6_05: { tipo: "narracao", texto: "Ele não fala nada na hora. Olha para o capacete na mão dele. O maxilar mexe uma vez.", proxima: "c6_06" },
    c6_06: { quem: "kaito", texto: "Tá.", proxima: "c6_07" },
    c6_07: { caminhos: [
      { flag: "Contou_Ren_viu", proxima: "c6_07c" }
    ], proxima: "c6_07e" },
    c6_07c: { quem: "kaito", texto: "A Serena falou do Ren. Na varanda. Eu já sabia, porque você me contou. Eu falei pra ela que eu sabia. Ela ficou sem cara.", proxima: "c6_08" },
    c6_07e: { quem: "kaito", texto: "A Serena falou que viu o Ren saindo da varanda de cima. Na festa. Quando você estava lá.", proxima: "c6_07e2" },
    c6_07e2: { quem: "kaito", texto: "Eu perguntei quem estava lá. Você falou “ninguém”.", proxima: "c6_esc6" },

    // ▶ ESCOLHA 5 — O Ren na varanda (só se escondeu)
    c6_esc6: { escolhas: [
      { texto: "A. “Era o Ren. Ele viu a Serena virar o copo nela mesma. Eu não contei porque eu odeio ele e não queria precisar dele.”", proxima: "c6_6a_1", pontos: { kaito: 3 }, flags: ["Contou_Ren_41"] },
      { texto: "B. “E você acredita nela agora? Depois do ponche?”", proxima: "c6_6b_1", pontos: { kaito: 1 }, flags: ["Acredita_nela"] },
      { texto: "C. “Ela te conta o que quer, na hora que quer. Pensa nisso, Kaito.”", proxima: "c6_6c_1", pontos: { kaito: 2 }, flags: ["Pensa_nisso"] }
    ]},
    c6_6a_1: { quem: "eu", texto: "Era o Ren. Ele viu a Serena virar o copo nela mesma. Ele ofereceu contar. Eu não deixei. Eu odeio ele e eu não queria precisar dele pra você acreditar em mim.", proxima: "c6_6a_2" },
    c6_6a_2: { quem: "kaito", texto: "...Da próxima vez, me fala. Mesmo se for o Ren. Principalmente se for o Ren.", proxima: "c6_08" },
    c6_6b_1: { quem: "eu", texto: "E você acredita nela agora? Depois do ponche?", proxima: "c6_6b_2" },
    c6_6b_2: { quem: "kaito", texto: "Eu não acredito em ninguém hoje. Nem em mim.", proxima: "c6_08" },
    c6_6c_1: { quem: "eu", texto: "Ela te conta o que quer, na hora que quer. No ouvido. Com foto. Pensa nisso, Kaito.", proxima: "c6_6c_2" },
    c6_6c_2: { tipo: "narracao", texto: "Ele olha para ela. Ela vê ele pensar. Ele não responde. Mas também não defende a Serena.", proxima: "c6_08" },

    // (todas as opções continuam aqui)
    c6_08: { quem: "kaito", texto: "Me manda mensagem quando acabar. Eu passo na esquina da padaria. Te levo.", proxima: "c6_09" },
    c6_09: { quem: "eu", texto: "Não precisa.", proxima: "c6_10" },
    c6_10: { quem: "kaito", texto: "Eu sei que não precisa.", proxima: "c6_11" },
    c6_11: { tipo: "narracao", sprite: null, texto: "Ele coloca o capacete dele e vai embora. Do muro, a Serena olha a moto ir. Sozinha. Sem a SN na garupa. E sorri, pequeno, para o celular.", proxima: "c7_01" },

    /* =================== CENA 7 — A PLACA (Victor) =================== */
    c7_01: { roupa: "fora", foto: "caramelo", tipo: "narracao", cenario: "quintal-victor", transicao: "tempo", legenda: "Quinta, 15h — Cena 7", sprite: null, texto: "A garagem do Victor fica numa rua de oficinas e lojas pequenas, com o asfalto manchado de óleo. Do outro lado da rua, uma loja de chaveiros, com um cachorro de pelúcia pendurado na porta. A porta de enrolar da garagem está meio aberta. O rádio velho tocando baixinho.", proxima: "c7_02" },
    c7_02: { sprite: "victor", tipo: "narracao", texto: "Lá dentro, encostada na parede, a placa. Uma tábua grande, lixada, branca, esperando. E o Caramelo, deitado em cima de um jornal, abanando o rabo para ela como se ela fosse a pessoa mais importante do mundo.", proxima: "c7_03" },
    c7_03: { quem: "victor", texto: "O nome da minha mãe. Em azul. Reto. Ela sempre quis uma placa. A oficina é dela desde antes de eu nascer e nunca teve nome na porta.", proxima: "c7_04" },
    c7_04: { tipo: "narracao", texto: "Ele estica um barbante de um prego até o outro, na altura certa, para a linha das letras ficar reta. Ela pega o pincel. Molha na tinta azul. E começa. Primeira letra. Segunda. Na terceira, o pincel desvia.", proxima: "c7_05" },
    c7_05: { quem: "victor", texto: "Espera. Deixa eu...", proxima: "c7_06" },
    c7_06: { tipo: "narracao", texto: "Ele chega por trás dela. Coloca a mão em cima da mão dela, no pincel. O peito dele quase encostando nas costas dela. A outra mão segurando o barbante esticado, do lado do rosto dela.", proxima: "c7_07" },
    c7_07: { quem: "victor", texto: "Assim. Seguindo o barbante. Devagar. Não olha pro pincel. Olha pra linha.", proxima: "c7_08" },
    c7_08: { tipo: "narracao", texto: "Ela segue o barbante. A letra sai reta. A próxima também. Ele não solta a mão dela. Ela não pede para ele soltar. O rádio toca uma música velha que nenhum dos dois conhece. O Caramelo suspira em cima do jornal.", proxima: "c7_09" },
    c7_09: { tipo: "narracao", texto: "Quando o nome inteiro está pronto, ele solta. Ela vira, para olhar a placa de longe. E encontra o rosto dele perto. Muito perto. Um palmo.", proxima: "c7_10" },
    c7_10: { quem: "victor", texto: "...Ficou um pouco azul. Aqui.", proxima: "c7_11" },
    c7_11: { tipo: "narracao", texto: "Ele levanta a mão e passa o polegar na bochecha dela, devagar, tirando um risco de tinta azul que ela não sabia que estava lá. O polegar fica. Um segundo. Ele olha para a boca dela. Ela vê ele olhar.", proxima: "c7_12" },
    c7_12: { tipo: "narracao", texto: "Ninguém respira.", proxima: "c7_13" },
    c7_13: { tipo: "narracao", efeito: "tremor", texto: "O Caramelo late. Alto. Duas vezes. Pulando do jornal na direção da porta, para alguma coisa na rua.", proxima: "c7_14" },
    c7_14: { tipo: "narracao", texto: "Os dois se separam. O Victor tira a mão do rosto dela como quem encostou em fogo. Ela vira para a placa. Lá fora, do outro lado da rua, um barulho de chaveiros, rápido, se afastando. Ela não liga. Ela está ocupada demais com o próprio coração.", proxima: "c7_15" },
    c7_15: { quem: "victor", texto: "Caramelo! Para! É só a rua!", proxima: "c7_16" },
    c7_16: { tipo: "narracao", texto: "Ele segura o cachorro pela coleira. Não olha para ela. As orelhas dele estão vermelhas até a ponta.", proxima: "c7_esc7" },

    // ▶ ESCOLHA 6 — Depois do polegar
    c7_esc7: { escolhas: [
      { texto: "A. Fingir que nada aconteceu. “Ficou bonita. A placa.”", proxima: "c7_7a_1", pontos: { victor: 2 }, flags: ["Fingiu_placa"] },
      { texto: "B. “Victor. O que foi aquilo?”", proxima: "c7_7b_1", pontos: { victor: 3 }, flags: ["Que_foi_aquilo_41"] },
      { texto: "C. Passar o dedo na tinta azul e fazer um risco na bochecha dele. “Agora a gente está igual.”", proxima: "c7_7c_1", pontos: { victor: 4 }, flags: ["Risco_Victor"] }
    ]},
    c7_7a_1: { quem: "eu", texto: "Ficou bonita. A placa.", proxima: "c7_7a_2" },
    c7_7a_2: { quem: "victor", texto: "...Ficou. A placa. Ficou muito bonita. A placa.", proxima: "c7_17" },
    c7_7b_1: { quem: "eu", texto: "Victor. O que foi aquilo?", proxima: "c7_7b_2" },
    c7_7b_2: { quem: "victor", texto: "Tinta. Era tinta. Só tinta. O Caramelo concorda.", proxima: "c7_7b_3" },
    c7_7b_3: { tipo: "narracao", texto: "O Caramelo não concorda com nada. Ele está lambendo a pata. O Victor não olha para ela.", proxima: "c7_17" },
    c7_7c_1: { tipo: "narracao", texto: "Ela molha o dedo na lata de tinta azul e faz um risco na bochecha dele. Ele fica parado. Depois ri, alto, aliviado, como quem solta o ar depois de muito tempo embaixo da água.", proxima: "c7_7c_2" },
    c7_7c_2: { quem: "eu", texto: "Agora a gente está igual.", proxima: "c7_17" },

    // (todas as opções continuam aqui)
    c7_17: { tipo: "narracao", texto: "Às cinco, a placa está secando, encostada na parede, com o nome da mãe dele em azul, reto, perfeito. O Victor fica parado olhando para ela um tempo. Depois olha para a SN.", proxima: "c7_18" },
    c7_18: { quem: "victor", texto: "Obrigado. Por ter vindo. Sozinha.", proxima: "c7_19" },
    c7_19: { tipo: "narracao", texto: "“Sozinha.” Ele fala essa palavra um pouco mais baixo que as outras. Ela finge que não ouviu a diferença.", proxima: "c8_01" },

    /* =================== CENA 8 — A ESQUINA DA PADARIA =================== */
    c8_01: { tipo: "narracao", cenario: "rua-padaria", transicao: "tempo", legenda: "Quinta, 17h20 — Cena 8", sprite: "kaito", texto: "Na esquina da padaria, a moto. O Kaito sentado nela, sem capacete, esperando. Ela não mandou mensagem. Ele veio mesmo assim.", proxima: "c8_02" },
    c8_02: { tipo: "narracao", texto: "Quando ela chega perto, ele não sorri. Ele olha para ela. Para a mão dela, ainda com tinta azul na unha. Demora na mão.", proxima: "c8_03" },
    c8_03: { quem: "kaito", texto: "Acabou?", proxima: "c8_04" },
    c8_04: { quem: "eu", texto: "Acabou. Ficou bonita.", proxima: "c8_05" },
    c8_05: { tipo: "narracao", texto: "O celular dele vibra em cima do tanque da moto. A tela acende. E ela lê, antes que ele pegue, a notificação no meio da tela: “Serena enviou uma foto — achei que você devia saber 🤍”.", proxima: "c8_06" },
    c8_06: { tipo: "narracao", texto: "Ele pega o celular. Abre. Olha. Um segundo. Dois. A cara dele não muda. Nada. E isso é pior do que se mudasse. Ele vira o celular para baixo em cima do tanque.", proxima: "c8_07" },
    c8_07: { quem: "eu", texto: "O que foi?", proxima: "c8_08" },
    c8_08: { quem: "kaito", texto: "Não é nada.", proxima: "c8_09" },
    c8_09: { tipo: "narracao", texto: "Ele estende o capacete. Ela coloca. Ele não fecha a fivela. Ela fecha sozinha. Na garupa, ele fica calado o caminho inteiro. Não coloca a mão em cima da dela no sinal. Ela sente as costas dele duras como parede.", proxima: "c8_10" },
    c8_10: { tipo: "narracao", cenario: "frente-casa-sn", transicao: "tempo", texto: "Na frente do prédio, ela desce. Devolve o capacete. Fica parada.", proxima: "c8_esc8" },

    // ▶ ESCOLHA 7 — Na frente do prédio
    c8_esc8: { escolhas: [
      { texto: "A. “Kaito. O que ela mandou?”", proxima: "c8_8a_1", pontos: { kaito: 2 }, flags: ["O_que_mandou"] },
      { texto: "B. “Você está calado.”", proxima: "c8_8b_1", pontos: { kaito: 1 }, flags: ["Calado_Kaito"] },
      { texto: "C. Não falar nada. Se ele quer silêncio, ela também sabe ficar em silêncio.", proxima: "c8_8c_1", pontos: {}, flags: ["Silencio_41"] }
    ]},
    c8_8a_1: { quem: "eu", texto: "Kaito. O que ela mandou?", proxima: "c8_8a_2" },
    c8_8a_2: { quem: "kaito", texto: "Uma foto. Não é nada.", proxima: "c8_11" },
    c8_8b_1: { quem: "eu", texto: "Você está calado.", proxima: "c8_8b_2" },
    c8_8b_2: { quem: "kaito", texto: "Tô cansado. Caixa.", proxima: "c8_11" },
    c8_8c_1: { tipo: "narracao", texto: "Ela não fala nada. Ele também não. Os dois parados na calçada como dois estranhos esperando o mesmo ônibus.", proxima: "c8_11" },

    // (todas as opções continuam aqui)
    c8_11: { quem: "kaito", texto: "Amanhã. Sete horas.", proxima: "c8_12" },
    c8_12: { quem: "eu", texto: "Kaito. Não tem nada pra saber.", proxima: "c8_13" },
    c8_13: { tipo: "narracao", texto: "Ela fala sem saber direito por que fala. Ele já ligou a moto. Ele olha para ela, por cima do ombro, com o capacete na mão.", proxima: "c8_14" },
    c8_14: { quem: "kaito", texto: "...Não tem?", proxima: "c8_15" },
    c8_15: { tipo: "narracao", texto: "E vai. Ela fica parada na frente do prédio, com tinta azul na unha, olhando a moto virar a esquina.", proxima: "r_cam" },

    /* =================== ROTA — QUINTA À NOITE =================== */
    r_cam: { caminhos: [
      { flag: "Rota_Kaito", proxima: "rk_01" },
      { flag: "Rota_Takeo", proxima: "rt_01" },
      { flag: "Rota_Blake", proxima: "rb_01" },
      { flag: "Rota_Ryuji", proxima: "rr_01" },
      { flag: "Rota_Victor", proxima: "rv_01" }
    ], proxima: "rk_01" },

    // ---------- Rota Kaito ----------
    rk_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quinta, 22h", sprite: null, texto: "Dez da noite. Uma mensagem do Kaito. Ela abre rápido demais.", proxima: "rk_02" },
    rk_02: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "A foto das caixas. Foi ela que tirou. Eu só carreguei. Não tem nada ali.", proxima: "rk_03" },
    rk_03: { tipo: "pensamento", texto: "A foto das caixas. Ele está falando da foto das caixas. Não da que chegou na esquina da padaria.", proxima: "rk_esc" },
    rk_esc: { escolhas: [
      { texto: "A. “E a outra foto, Kaito? A da padaria?”", proxima: "rk_a1", pontos: { kaito: 2 }, flags: ["A_outra_foto"] },
      { texto: "B. “Eu sei que não tem nada nas caixas. Mas na padaria tinha alguma coisa. Eu vi a sua cara.”", proxima: "rk_b1", pontos: { kaito: 3 }, flags: ["Riu_na_frente"] },
      { texto: "C. “Boa noite, Kaito.”", proxima: "rk_c1", pontos: { kaito: 1 }, flags: ["Boa_noite_41"] }
    ]},
    rk_a1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "E a outra foto, Kaito? A da padaria?", proxima: "rk_a2" },
    rk_a2: { tipo: "narracao", texto: "Lido. Digitando. Para. Digitando. Para. Muito tempo. Nada.", proxima: "rk_a3" },
    rk_a3: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Boa noite.", proxima: "r_fim" },
    rk_b1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Eu sei que não tem nada nas caixas. Mas na padaria tinha alguma coisa. Eu vi a sua cara.", proxima: "rk_b2" },
    rk_b2: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Tinha. Eu não quero falar disso hoje. Boa noite.", proxima: "r_fim" },
    rk_c1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Boa noite, Kaito.", proxima: "rk_c2" },
    rk_c2: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Boa noite.", proxima: "r_fim" },

    // ---------- Rota Takeo ----------
    rt_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quinta, 20h", sprite: null, texto: "Às oito, o Takeo liga. A voz dele está diferente. Leve.", proxima: "rt_02" },
    rt_02: { quem: "takeo", sprite: null, texto: "O osso colou. O raio-x. O médico disse que colou perfeito. Quarta que vem eu tiro o gesso. Você é a primeira. A minha avó ainda não sabe. Ela está no banho.", proxima: "rt_03" },
    rt_03: { quem: "takeo", sprite: null, texto: "E eu passei na frente da oficina do Victor, na volta. Por acaso. Eu vi a placa. Ficou bonita. E eu vi você saindo. Com a manga um pouco azul.", proxima: "rt_esc" },
    rt_esc: { escolhas: [
      { texto: "A. “Colou! Takeo! Eu vou bater palma de pé quando você tirar.”", proxima: "rt_a1", pontos: { takeo: 3 }, flags: ["Colou_palma"] },
      { texto: "B. “Era tinta. Da placa.”", proxima: "rt_b1", pontos: { takeo: 2 }, flags: ["Era_tinta_Takeo"] },
      { texto: "C. “Você passou lá por acaso, Takeo?”", proxima: "rt_c1", pontos: { takeo: 3 }, flags: ["Por_acaso_Takeo"] }
    ]},
    rt_a1: { quem: "eu", texto: "Colou! Takeo! Eu vou bater palma de pé quando você tirar.", proxima: "rt_a2" },
    rt_a2: { quem: "takeo", sprite: null, texto: "Então eu vou tirar devagar. Pra palma durar mais.", proxima: "r_fim" },
    rt_b1: { quem: "eu", texto: "Era tinta. Da placa.", proxima: "rt_b2" },
    rt_b2: { quem: "takeo", sprite: null, texto: "Eu sei. Eu não perguntei. Ficou bonita a cor em você.", proxima: "r_fim" },
    rt_c1: { quem: "eu", texto: "Você passou lá por acaso, Takeo?", proxima: "rt_c2" },
    rt_c2: { quem: "takeo", sprite: null, texto: "...Não. Eu queria ver se você estava bem. Sozinha numa oficina. Eu sou péssimo de acaso.", proxima: "r_fim" },

    // ---------- Rota Blake ----------
    rb_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quinta, 21h", sprite: null, texto: "Às nove, uma mensagem do Blake.", proxima: "rb_02" },
    rb_02: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Hoje, quando você pegou a caixa da mão dele, ela ficou sem cara. Eu nunca vi a Serena sem cara.", proxima: "rb_03" },
    rb_03: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Toma cuidado com ela. Ela não perde. Ela espera.", proxima: "rb_esc" },
    rb_esc: { escolhas: [
      { texto: "A. “Eu também sei esperar, Blake.”", proxima: "rb_a1", pontos: { blake: 3 }, flags: ["Sei_esperar_Blake"] },
      { texto: "B. “Obrigada por me avisar do Ren hoje.”", proxima: "rb_b1", pontos: { blake: 3 }, flags: ["Avisou_Ren_Blake"] },
      { texto: "C. “E você, Blake? De que lado você está?”", proxima: "rb_c1", pontos: { blake: 3 }, flags: ["Lado_Blake"] }
    ]},
    rb_a1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Eu também sei esperar, Blake.", proxima: "rb_a2" },
    rb_a2: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Eu sei. Mas você espera de frente. Ela espera de costas.", proxima: "r_fim" },
    rb_b1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Obrigada por me avisar do Ren hoje.", proxima: "rb_b2" },
    rb_b2: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Eu não gosto do Ren. Mas eu gosto menos de gente que fala no ouvido.", proxima: "r_fim" },
    rb_c1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "E você, Blake? De que lado você está?", proxima: "rb_c2" },
    rb_c2: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Do muro. É onde você senta.", proxima: "r_fim" },

    // ---------- Rota Ryuji ----------
    rr_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quinta, 20h30", sprite: null, texto: "Às oito e meia, o Ryuji manda um áudio. Ela aperta o play.", proxima: "rr_02" },
    rr_02: { quem: "ryuji", sprite: null, texto: "Eu fiz figurinha do Kaito falando “já deu, Serena”! Tem quarenta pessoas usando! Eu sou um artista! Ele vai me matar quando descobrir! Valeu a pena!", proxima: "rr_esc" },
    rr_esc: { escolhas: [
      { texto: "A. “Me manda a figurinha.”", proxima: "rr_a1", pontos: { ryuji: 3 }, flags: ["Figurinha_Ryuji"] },
      { texto: "B. “Ryuji, ele vai te matar mesmo.”", proxima: "rr_b1", pontos: { ryuji: 2 }, flags: ["Vai_matar_Ryuji"] },
      { texto: "C. “Obrigada por me fazer rir hoje.”", proxima: "rr_c1", pontos: { ryuji: 3 }, flags: ["Rir_hoje_Ryuji"] }
    ]},
    rr_a1: { tipo: "narracao", texto: "Ela pede. Ele manda em dois segundos. A cara do Kaito, de lado, cortada torta, com a legenda “JÁ DEU, SERENA” em letra amarela. Ela usa no grupo das meninas na hora. A Mio responde com dezessete risadas.", proxima: "r_fim" },
    rr_b1: { quem: "eu", texto: "Ryuji, ele vai te matar mesmo.", proxima: "rr_b2" },
    rr_b2: { quem: "ryuji", sprite: null, texto: "Eu sei! Eu já escrevi o meu testamento! A Relâmpago fica pra você!", proxima: "r_fim" },
    rr_c1: { quem: "eu", texto: "Obrigada por me fazer rir hoje.", proxima: "rr_c2" },
    rr_c2: { quem: "ryuji", sprite: null, texto: "...De nada. Eu faço figurinha todo dia, se precisar.", proxima: "r_fim" },

    // ---------- Rota Victor ----------
    rv_01: { tipo: "narracao", cenario: "quintal-victor", transicao: "tempo", legenda: "Quinta, 19h30", sprite: "victor", texto: "Às sete e meia, ela não consegue ficar em casa. Pega o casaco e volta para a garagem do Victor. Fala para si mesma que é para ver se a placa secou.", proxima: "rv_02" },
    rv_02: { tipo: "narracao", texto: "A porta de enrolar está meio aberta. O Victor está sentado no chão na frente da placa, com o Caramelo no colo, olhando para o nome da mãe dele em azul. Ele levanta os olhos quando ela entra. Não fala nada. Ainda tem um pouco de tinta azul na bochecha dele.", proxima: "rv_esc" },
    rv_esc: { escolhas: [
      { texto: "A. Sentar do lado dele no chão. “Eu vim ver se secou.”", proxima: "rv_a1", pontos: { victor: 4 }, flags: ["Ver_se_secou"] },
      { texto: "B. “Você ainda está azul.”", proxima: "rv_b1", pontos: { victor: 3 }, flags: ["Ainda_azul"] },
      { texto: "C. “Victor. Hoje, antes do Caramelo latir.”", proxima: "rv_c1", pontos: { victor: 4 }, flags: ["Antes_Caramelo"] }
    ]},
    rv_a1: { quem: "eu", texto: "Eu vim ver se secou.", proxima: "rv_a2" },
    rv_a2: { quem: "victor", texto: "Secou às seis. Eu fiquei olhando mesmo assim. Senta.", proxima: "r_fim" },
    rv_b1: { quem: "eu", texto: "Você ainda está azul.", proxima: "rv_b2" },
    rv_b2: { quem: "victor", texto: "Eu não lavei. De propósito. Não pergunta.", proxima: "r_fim" },
    rv_c1: { quem: "eu", texto: "Victor. Hoje, antes do Caramelo latir.", proxima: "rv_c2" },
    rv_c2: { tipo: "narracao", texto: "Ele para de fazer carinho no cachorro. Olha para ela. Muito tempo. E não faz piada nenhuma.", proxima: "rv_c3" },
    rv_c3: { quem: "victor", texto: "...Eu sei. Eu também estava lá.", proxima: "r_fim" },

    /* =================== FIM =================== */
    // (todas as rotas continuam aqui)
    r_fim: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quinta, 23h", sprite: null, texto: "Onze da noite. A rede de fofoca acende o celular dela. A Mio mandou um print. Um post da Serena. A foto das caixas. Ela sorrindo, o Kaito de lado com uma caixa no colo. Legenda: “obrigada por sempre estar lá 🤍”.", proxima: "f_02" },
    f_02: { tipo: "pensamento", texto: "“Sempre.” Ela escolheu essa palavra. Pra quem viu ela voltar de outra cidade, “sempre” quer dizer um ano e meio. Quer dizer o nono ano. Quer dizer antes de mim.", proxima: "f_03" },
    f_03: { tipo: "pensamento", texto: "Hoje ele mandou apagar vídeo, falou “já deu” na frente do portão inteiro, riu quando eu peguei a caixa. Ele não é bobo. Ele sabe o que ela faz.", proxima: "f_04" },
    f_04: { tipo: "pensamento", texto: "Mas ele não disse “acabou”. E na esquina da padaria, alguma coisa chegou no celular dele, e ele virou pra baixo.", proxima: "f_05" },
    f_05: { tipo: "pensamento", texto: "Ele fala da foto das caixas. Ele não fala da outra.", proxima: "ep_fim" },

    // Fim do Capítulo 41 (crie a entrada "capitulo41" em dados/capitulos.js).
    ep_fim: { fim: "capitulo41" }
  }
});

/*
 * GANCHOS PARA O CAPÍTULO 42 (anotações do roteiro)
 *  • O KAITO NÃO É BUNDA MOLE: mandou o menino do terceiro ano apagar o vídeo do ponche (se Jogou_de_verdade): "Apaga."
 *    No portão, cortou a cena da Serena: "Já deu, Serena." / "Eu sei o que você está tentando." Virou figurinha (Ryuji).
 *    Riu quando a SN pegou a caixa de 20 kg da mão dele, na frente da Serena (se Pegou_caixa).
 *    MAS não disse "acabou". A Serena ouviu a diferença.
 *  • A SERENA: pediu desculpa em público ("mal-entendido") ou, se teve vídeo, "perdoou" a SN em público ("não é fácil ver
 *    o Kaito com alguém do passado dele"). Entrou na comissão de formatura. Caixas: falou do Ren no ouvido do Kaito,
 *    tirou selfie. Foi ela, na loja de chaveiros em frente à garagem, que tirou a FOTO do polegar do Victor.
 *    Mandou pro Kaito: "achei que você devia saber 🤍". Postou a das caixas: "obrigada por sempre estar lá 🤍".
 *  • A SN jogou sujo (opções): a toalha ("da próxima vez que você se molhar sozinha"); pegou a caixa ("eu sou mais forte
 *    que você"). Não aceitou desculpa / ou deixou o Kaito falar.
 *  • O REN NA VARANDA: se Escondeu_Ren_varanda, o Kaito perguntou: "Você falou 'ninguém'." (Contou_Ren_41 / Acredita_nela /
 *    Pensa_nisso). Se Contou_Ren_viu, o Kaito já sabia e deixou a Serena sem cara.
 *  • A PLACA (só a SN e o Victor; o Takeo foi fazer raio-x): barbante, ele por trás, a mão no pincel, "Ficou um pouco azul.
 *    Aqui.", o polegar, um palmo. O Caramelo latiu. Barulho de chaveiros na rua. "Obrigado. Por ter vindo. Sozinha."
 *  • A ESQUINA DA PADARIA: o Kaito frio. A notificação da Serena. "Não é nada." / "Tô cansado." / "Amanhã. Sete horas."
 *    "Não tem nada pra saber." / "...Não tem?" Ele não fechou a fivela; não pôs a mão no sinal.
 *  • TAKEO (rota): o osso colou, tira o gesso quarta; viu a manga azul. VICTOR (rota): ela voltou na garagem.
 *  • Hana normal: "Ela ainda não terminou. Ela sorriu quando ele entrou. Não sorri quem perdeu."
 *
 * ESCOLHAS DO CAPÍTULO
 *  1 A desculpa da Serena · 2 O raio-x · 3 Do muro (caixas) · 4 A placa · 5 O Ren na varanda (se escondeu)
 *  6 Depois do polegar · 7 Na frente do prédio · Rota (1 por rota)
 *
 * FLAGS NOVAS
 *  Toalha_Serena · Nao_aceito · Kaito_fala · Resultado_raiox · Torcendo_osso · Placa_gesso
 *  Pegou_caixa · Ficou_muro · Ouvido_Kaito · Culpa_barbante · Pela_mae_Victor · Tia_Victor
 *  Contou_Ren_41 · Acredita_nela · Pensa_nisso · Fingiu_placa · Que_foi_aquilo_41 · Risco_Victor
 *  O_que_mandou · Calado_Kaito · Silencio_41 · A_outra_foto · Riu_na_frente · Boa_noite_41
 *  Colou_palma · Era_tinta_Takeo · Por_acaso_Takeo · Sei_esperar_Blake · Avisou_Ren_Blake · Lado_Blake
 *  Figurinha_Ryuji · Vai_matar_Ryuji · Rir_hoje_Ryuji · Ver_se_secou · Ainda_azul · Antes_Caramelo
 */