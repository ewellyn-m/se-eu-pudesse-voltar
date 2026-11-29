/*
 * =====================================================================
 *  CAPÍTULO 43 — Feira de talentos
 *  Quinta-feira, logo depois do Capítulo 42. (Reescrito.)
 * =====================================================================
 *
 *  ROTAS: usa a flag do Cap. 27 (Rota_Kaito · Rota_Takeo · Rota_Blake · Rota_Ryuji · Rota_Victor).
 *    Cenas com todos os meninos. Bloco de rota à noite.
 *
 *  O QUE ACONTECE
 *    • Feira de talentos à tarde, na quadra. A MIO inscreveu, sem avisar, ela, a HANA e a SN na apresentação de dança:
 *      "Bad Girl Good Girl" (miss A). Ensaio desesperado no vestiário. As três cantam e dançam ao vivo.
 *      ELAS GANHAM. E ganham admiradores secretos (bilhetes no armário, seguidores novos).
 *    • A SERENA (a ex) inscreveu "Serena & Kaito — Stay With Me" (OST de Goblin) sem perguntar pra ele.
 *      No intervalo, a SN puxa o Kaito pra trás da árvore, na frente da Serena: "Vira homem, Kaito." ... "Então decide."
 *      Ele sobe mesmo assim. Não canta. Fica do lado dela. Ela encosta a cabeça no ombro dele. Ele tira.
 *    • Enquanto a SN dança, o Ren não olha pro palco inteiro. Olha só pra ela.
 *    • Saída: a SN explode, quase chorando, mas sem chorar: "Prefere ela ou eu? Quero uma resposta séria. Ela não pode
 *      chorar, mas e eu?" — "Por que me beijou se ainda gosta de outra?" (rota Kaito). O Kaito responde sério.
 *    • Sem queda de braço. Sem planilha. O Kaito não é bunda mole. A SN não é boba.
 *    • Nenhuma letra de música reproduzida.
 *
 *  REGRAS
 *    • Sala da SN: Takeo, Mio, Hana, Reina, Ren, Akane. Kaito, Blake, Ryuji, Victor e Serena são de outras salas.
 *    • Sem xadrez no Ren. O Ren não manda mensagem. Sem narrar roupa. Sem flashback.
 *
 *  PERSONAGENS
 *    Mio, Hana, Reina, Akane, Kaito, Takeo, Victor, Blake, Ryuji, Ren, Serena.
 *    Sem sprite / rótulo: Victor, Ren, Akane, Inspetor geral, Amiga da Serena, Menino do segundo ano.
 *
 *  CENÁRIOS
 *    apartamento · saida-colegio · sala-de-aula · corredor · patio-fundos (quadra / palco) · vestiario · quarto-sn
 *
 *  Crie a entrada "capitulo43" em dados/capitulos.js.
 */
Roteiro.registrar("capitulo43", {
  inicio: "c1_01",
  cenas: {

    /* =================== CENA 1 — A LISTA =================== */
    c1_01: { roupa: "escolar", tipo: "narracao", cenario: "frente-casa-sn", transicao: "tempo", legenda: "Quinta, 6h55 — Cena 1", sprite: "kaito", texto: "Quinta-feira. Ela desce às seis e cinquenta e cinco. Ele já está lá, encostado na moto, com o capacete vermelho no braço, olhando o celular com cara de tédio.", proxima: "c1_02" },
    c1_02: { quem: "kaito", texto: "Bom dia.", proxima: "c1_03" },
    c1_03: { quem: "kaito", texto: "Tem feira hoje. Na quadra. À tarde.", proxima: "c1_04" },
    c1_04: { quem: "eu", texto: "Que feira?", proxima: "c1_05" },
    c1_05: { quem: "kaito", texto: "De talentos. Está no mural faz três semanas.", proxima: "c1_06" },
    c1_06: { tipo: "narracao", texto: "Ele estende o capacete. Ela pega. Ele fecha a fivela, dois dedos, rápido. Dois tapinhas no topo.", proxima: "c1_07" },
    c1_07: { quem: "kaito", texto: "Eu não vou fazer nada. Eu vou assistir.", proxima: "c1_08" },
    c1_08: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", sprite: null, texto: "Na frente da escola, o mural do lado da cantina está coberto de papel colorido. “FEIRA DE TALENTOS — HOJE, 14H, QUADRA.” E, embaixo, a lista de inscritos. Tem um grupo de gente na frente. Quando ela chega, o grupo abre. Alguém aponta para ela e ri.", proxima: "c1_09" },
    c1_09: { tipo: "narracao", texto: "Ela lê. Número sete.", proxima: "c1_10" },
    c1_10: { quem: "mensagem", rotulo: "Lista de inscritos — nº 7", texto: "DANÇA — “Bad Girl Good Girl” (miss A). Mio, Hana e SN (sala A).", proxima: "c1_11" },
    c1_11: { tipo: "pensamento", texto: "Não.", proxima: "c1_12" },
    c1_12: { tipo: "pensamento", texto: "Eu tenho vinte e oito anos por dentro. Eu não vou dançar K-pop num palco de madeira, na frente da escola inteira, numa quinta-feira à tarde. Eu não vou.", proxima: "c1_13" },
    c1_13: { tipo: "narracao", texto: "Ela continua lendo a lista para ver se tem um jeito de arrancar o próprio nome com a unha. E para no número doze.", proxima: "c1_14" },
    c1_14: { quem: "mensagem", rotulo: "Lista de inscritos — nº 12", texto: "MÚSICA — “Stay With Me” (OST de Goblin). Serena (sala C) & Kaito (bloco C).", proxima: "c1_15" },
    c1_15: { tipo: "narracao", sprite: "kaito", texto: "Do lado dela, o Kaito lê também. A cara dele não muda. Só o maxilar. Ele fica olhando para o número doze tanto tempo que as pessoas em volta param de cochichar.", proxima: "c1_16" },
    c1_16: { quem: "kaito", texto: "Eu não me inscrevi nisso.", proxima: "c1_17" },
    c1_17: { quem: "eu", texto: "Eu sei quem inscreveu.", proxima: "c1_18" },
    c1_18: { tipo: "narracao", texto: "Ele sabe também. “Stay With Me.” Ela não sabe por que essa música. Mas vê, na cara dele, que ele sabe. Que essa música quer dizer alguma coisa. Uma coisa de antes.", proxima: "c1_19" },
    c1_19: { tipo: "pensamento", texto: "Era a música deles. Tem que ser. Ninguém escolhe uma música assim por acaso.", proxima: "c2_01" },

    /* =================== CENA 2 — A MIO =================== */
    c2_01: { tipo: "narracao", cenario: "sala-de-aula", transicao: "tempo", legenda: "Primeira aula — Cena 2", sprite: "mio", texto: "Na sala, a Mio está sentada na carteira com as duas mãos juntas na frente da boca, com a cara de quem já sabe que vai apanhar e decidiu apanhar com dignidade.", proxima: "c2_02" },
    c2_02: { quem: "eu", texto: "Mio.", proxima: "c2_03" },
    c2_03: { quem: "mio", texto: "Antes de você me matar. Eu inscrevi faz duas semanas. Antes de tudo. Antes do capacete, da chuva, da Serena voltando. Era pra ser divertido. Eu esqueci de contar. Depois ficou tarde demais pra contar.", proxima: "c2_04" },
    c2_04: { quem: "mio", texto: "E agora a gente vai dançar Bad Girl Good Girl na frente da escola inteira. Às duas da tarde. E a gente vai arrasar. Porque eu decidi.", proxima: "c2_05" },
    c2_05: { tipo: "narracao", sprite: "hana", texto: "A Hana, do lado, está pálida. Ela não fala nada. Ela só olha para a SN com uma cara de quem foi sequestrada e já aceitou o cativeiro.", proxima: "c2_06" },
    c2_06: { quem: "hana", texto: "Ela me inscreveu também. Eu não danço. Eu nunca dancei na frente de ninguém.", proxima: "c2_07" },
    c2_07: { quem: "mio", sprite: "mio", texto: "A gente canta! As três! Ao vivo, a música inteira, dançando. Você canta muito, eu canto muito, e a SN canta escondido no banheiro, eu já ouvi. Eu já falei com o Takeo. Ele vai baixar a voz da música na hora do refrão e subir os microfones.", proxima: "c2_08" },
    c2_08: { tipo: "narracao", sprite: "hana", texto: "A Hana fica mais pálida ainda. Mas ela não diz não. A Mio começa a cantarolar o refrão, baixinho, batendo o ritmo na carteira. A Hana entra junto, sem querer, afinada. E a SN, sem perceber, entra também. As três, juntas, quase sussurrando. A carteira da frente vira para trás para ouvir.", proxima: "c2_09" },
    c2_09: { tipo: "pensamento", texto: "Eu passei a outra vida inteira estudando. Eu nunca cantei com ninguém. E a minha voz sai. Sai bonita. E as três juntas soam como quem abre uma janela.", proxima: "c2_esc1" },

    // ▶ ESCOLHA 1 — A inscrição
    c2_esc1: { escolhas: [
      { texto: "A. “Tá. Mas se eu cair do palco, eu levo você junto, Mio.”", proxima: "c2_1a_1", pontos: {}, flags: ["Levo_Mio_junto"] },
      { texto: "B. “Eu danço. E canto. Pela Hana. Pra ela não cantar sozinha.”", proxima: "c2_1b_1", pontos: {}, flags: ["Pela_Hana"] },
      { texto: "C. “Eu danço. Mas a gente vai ganhar. Senão não vale.”", proxima: "c2_1c_1", pontos: {}, flags: ["Vai_ganhar"] }
    ]},
    c2_1a_1: { quem: "eu", texto: "Tá. Mas se eu cair do palco, eu levo você junto, Mio.", proxima: "c2_1a_2" },
    c2_1a_2: { quem: "mio", texto: "Combinado. A gente cai junto. Com estilo.", proxima: "c2_10" },
    c2_1b_1: { quem: "eu", texto: "Eu danço. E canto. Pela Hana. Pra ela não cantar sozinha.", proxima: "c2_1b_2" },
    c2_1b_2: { tipo: "narracao", texto: "A Hana olha para ela. Os olhos dela ficam molhados um segundo. Ela faz que sim, uma vez, e aperta a mão da SN por baixo da carteira.", proxima: "c2_10" },
    c2_1c_1: { quem: "eu", texto: "Eu danço. Mas a gente vai ganhar. Senão não vale.", proxima: "c2_1c_2" },
    c2_1c_2: { quem: "mio", texto: "ESSA É A MINHA AMIGA.", proxima: "c2_10" },

    // (todas as opções continuam aqui)
    c2_10: { tipo: "narracao", sprite: "takeo:escolar", texto: "Atrás dela, o Takeo, com o braço de frango em cima da carteira, levanta a mão como quem pede a palavra.", proxima: "c2_11" },
    c2_11: { quem: "takeo", sprite: "takeo:escolar", texto: "Eu cuido do som. A Reina me colocou. Eu treinei ontem com a música de vocês. A Mio me mandou. Eu sei a hora exata do refrão. Eu decorei a dança também, sem querer. A minha avó viu. Ela gostou.", proxima: "c2_12" },
    c2_12: { tipo: "narracao", sprite: "ren", texto: "Perto da porta, o Ren está lendo. Ele não levanta os olhos. Mas, quando a SN entrou no refrão, a página do livro dele parou de virar.", proxima: "c3_01" },

    /* =================== CENA 3 — O INTERVALO (a árvore) =================== */
    c3_01: { tipo: "narracao", cenario: "patio-fundos", transicao: "tempo", legenda: "Intervalo — Cena 3", sprite: "serena", texto: "No intervalo, a Serena está na grade da quadra, com as amigas em volta, falando alto. Um fone de ouvido passa de mão em mão. A música da inscrição dela. Do lado, o Kaito, encostado na grade, de mãos no bolso, calado.", proxima: "c3_02" },
    c3_02: { quem: "desconhecido", rotulo: "Amiga da Serena", texto: "Ai, que lindo. Era a música de vocês, né? No nono ano? Ele vai cantar?", proxima: "c3_03" },
    c3_03: { quem: "serena", texto: "Ele vai. Ele é tímido, mas ele sempre faz o que eu peço. Né, Kaito? Você não vai me deixar sozinha no palco. Na frente de todo mundo. Chorando.", proxima: "c3_04" },
    c3_04: { tipo: "narracao", texto: "Ela fala baixinho, com os olhos já brilhando. As amigas fazem “aaawn”. O Kaito fica parado. A boca dele abre e fecha. Ele não diz não. Ele não diz sim. Ele fica.", proxima: "c3_05" },
    c3_05: { tipo: "pensamento", texto: "Ele não sabe dizer não quando ela chora. Ele mesmo me falou. E ela sabe exatamente onde apertar.", proxima: "c3_06" },
    c3_06: { tipo: "pensamento", texto: "Faltam dois minutos pro sinal. Eu não vou ficar no muro assistindo.", proxima: "c3_07" },
    c3_07: { tipo: "narracao", sprite: null, texto: "Ela atravessa o pátio. Passa pelo meio das amigas da Serena sem pedir licença. E para na frente dele.", proxima: "c3_08" },
    c3_08: { quem: "eu", texto: "Kaito. Vem cá. Um minuto.", proxima: "c3_09" },
    c3_09: { quem: "serena", sprite: "serena", texto: "Ai, SN... a gente está conversando sobre a música. Pode ser depois?", proxima: "c3_10" },
    c3_10: { tipo: "narracao", sprite: null, texto: "Ela nem responde. Ela segura o pulso dele, com cuidado, para não quebrar nada, e puxa ele para trás da árvore torta, fora da vista da grade. A Serena fica parada, olhando, sem piscar.", proxima: "c3_11" },
    c3_11: { quem: "eu", texto: "Vira homem, Kaito.", proxima: "c3_12" },
    c3_12: { tipo: "narracao", sprite: "kaito", texto: "Ele pisca. Ninguém fala assim com ele. Nem o Blake.", proxima: "c3_13" },
    c3_13: { quem: "eu", texto: "Se você subir nesse palco, é porque você não tem capacidade de tomar as próprias decisões. Esse seu lado eu não conhecia.", proxima: "c3_14" },
    c3_14: { tipo: "narracao", texto: "Ela abaixa a voz. Chega mais perto. Para ninguém mais ouvir.", proxima: "c3_15" },
    c3_15: { quem: "eu", texto: "Se subir, sobe porque você quer. E não porque tem uma garotinha mandando no líder de uma gangue.", proxima: "c3_16" },
    c3_16: { tipo: "narracao", texto: "Ele fica sem nada para dizer. Como se tivesse levado um tapa. O maxilar fecha.", proxima: "c3_17" },
    c3_17: { quem: "kaito", texto: "...Eu sei decidir.", proxima: "c3_18" },
    c3_18: { quem: "eu", texto: "Então decide.", proxima: "c3_19" },
    c3_19: { tipo: "narracao", sprite: null, texto: "Ela vira as costas e volta para o muro, sem olhar para trás. O sinal toca no meio do caminho. Ela não para.", proxima: "c3_20" },
    c3_20: { tipo: "narracao", sprite: "blake", texto: "No muro, o Blake está em pé, com a lancheira fechada na mão. Ele viu tudo. Ele não fala nada. Só faz que sim para ela, uma vez, sério. Como quem aprova.", proxima: "c3_21" },
    c3_21: { tipo: "narracao", sprite: "ryuji", texto: "O Ryuji, do lado dele, está com a boca aberta e a coxinha parada no meio do caminho.", proxima: "c3_22" },
    c3_22: { quem: "ryuji", texto: "...“Garotinha mandando no líder de uma gangue.” Eu vou tatuar isso.", proxima: "c4_01" },

    /* =================== CENA 4 — O ENSAIO =================== */
    c4_01: { tipo: "narracao", cenario: "vestiario", transicao: "tempo", legenda: "Aula vaga — Cena 4", sprite: "mio", texto: "Aula vaga antes da feira. O vestiário feminino vira sala de ensaio. A Mio colou o celular no espelho com fita crepe, com o vídeo da coreografia rodando em câmera lenta.", proxima: "c4_02" },
    c4_02: { quem: "mio", texto: "Ok. A gente tem quarenta minutos. A música tem três. A parte difícil é o meio. A parte do quadril. A gente não precisa fazer igual. A gente precisa fazer com cara de quem sabe.", proxima: "c4_03" },
    c4_03: { tipo: "narracao", texto: "Elas ensaiam. A Mio sabe metade. A SN aprende rápido demais, do jeito que o corpo dela aprende tudo, com uma precisão que assusta. A Hana erra o passo, ri de nervoso, erra de novo, e no quinto ensaio, sem perceber, acerta tudo. As três cantam a música inteira enquanto dançam, sem perder o fôlego, e as vozes enchem o vestiário inteiro.", proxima: "c4_04" },
    c4_04: { tipo: "narracao", texto: "No fim, elas param, ofegantes, e ficam ouvindo o eco. A Hana percebe que cantou alto. Fica vermelha. Fica quieta.", proxima: "c4_05" },
    c4_05: { quem: "mio", texto: "NÃO PARA. Hana. Se você parar no palco eu desmaio. Eu caio no meio da coreografia e não levanto.", proxima: "c4_06" },
    c4_06: { quem: "hana", sprite: "hana", texto: "...Eu não paro. Se vocês não pararem.", proxima: "c4_07" },
    c4_07: { tipo: "narracao", sprite: null, texto: "Na última passada, no passo do giro, a SN pisa um pouco forte demais. O chão de cerâmica do vestiário estala embaixo do tênis dela. Uma rachadura fina, do tamanho de uma mão. A Mio olha para o chão. Olha para ela.", proxima: "c4_08" },
    c4_08: { quem: "mio", texto: "...Você vai fazer isso no palco?", proxima: "c4_09" },
    c4_09: { quem: "eu", texto: "O palco é de madeira. Madeira aguenta mais.", proxima: "c4_10" },
    c4_10: { quem: "mio", texto: "Eu não perguntei se aguenta. Eu perguntei se você vai fazer isso. Porque se for, eu quero que você faça no final. Pra ficar épico.", proxima: "c5_01" },

    /* =================== CENA 5 — A FEIRA =================== */
    c5_01: { tipo: "narracao", cenario: "patio-fundos", transicao: "tempo", legenda: "Quinta, 14h — Cena 5", sprite: null, texto: "Duas horas. A quadra lotada. Cadeiras de plástico na frente, a escola inteira em pé atrás, a arquibancada cheia. Um palco de madeira com cortina de TNT vermelho e um varal de lâmpadas que pisca sozinho. Num canto, atrás de uma mesa de som cheia de botões, o Takeo, de fone gigante, com cara de quem está pilotando um avião.", proxima: "c5_02" },
    c5_02: { tipo: "narracao", texto: "A Reina apresenta, com microfone de verdade e a voz de quem nasceu para isso. Número um: um menino que faz beatbox. Número dois: uma menina que equilibra três colheres no nariz e é ovacionada como heroína. Número três: o Ryuji, o “Grande Ryujini”, tenta fazer o Blake desaparecer dentro de uma caixa de geladeira. O Blake não cabe. Ele sai da caixa e pergunta, sério, “eu desapareci?”, e a quadra vem abaixo.", proxima: "c5_03" },
    c5_03: { tipo: "narracao", texto: "Número quatro: o Victor imita o inspetor, a professora de português e o Caramelo. Quando acaba, procura ela na coxia e faz, só para ela, a cara do Caramelo tentando entender a placa. Número cinco, seis. Ela não vê. Ela está atrás da cortina, com a Mio segurando uma mão e a Hana segurando a outra.", proxima: "c5_04" },
    c5_04: { sprite: "reina", quem: "reina", texto: "Número sete! Da minha sala! Elas não sabiam que iam se apresentar até hoje de manhã! Mio, Hana e SN! Bad Girl Good Girl!", proxima: "c5_05" },
    c5_05: { sprite: null, tipo: "narracao", texto: "A quadra grita. A Mio aperta a mão dela tão forte que dói. A Hana respira fundo três vezes. As três entram.", proxima: "c5_06" },
    c5_06: { tipo: "narracao", texto: "O Takeo aperta o botão. A batida começa, seca, marcada. E alguma coisa muda no corpo dela, igual muda quando ela loga num jogo. Os ombros abaixam. O queixo sobe. Ela para de ter vergonha.", proxima: "c5_07" },
    c5_07: { tipo: "narracao", texto: "Elas dançam. A Mio, do lado esquerdo, com uma confiança absurda, errando dois passos e sorrindo como se fosse de propósito. A SN no meio, cada movimento no lugar exato, rápido, limpo, forte. A quadra começa a gritar no primeiro giro dela.", proxima: "c5_08" },
    c5_08: { tipo: "narracao", sprite: null, texto: "E elas cantam. As três, do primeiro verso até o último, sem parar de dançar. Ao vivo. Por cima da batida. No refrão, o Takeo baixa a música e sobe os três microfones.", proxima: "c5_09" },
    c5_09: { tipo: "narracao", texto: "E a quadra inteira para. A voz da Hana é limpa, forte, maior que ela. A da Mio é alta, brilhante, sem medo nenhum. A da SN é firme e bonita, de um jeito que ninguém esperava, nem ela. As três cantam bem pra caramba. Gente que estava conversando para de conversar. O inspetor, no canto, de braços cruzados, descruza os braços. As três cantam a música inteira, dançando, sem errar uma nota, e se olham no final com cara de quem não acredita que fez.", proxima: "c5_10" },
    c5_10: { tipo: "narracao", sprite: null, texto: "No final, o passo mais difícil: as três param juntas, de costas, e viram ao mesmo tempo. Ela vira. E pisa. Um pouco mais forte. Só um pouco. E o palco de madeira inteiro treme, um tremor seco, que faz o varal de lâmpadas balançar e piscar tudo ao mesmo tempo, como se fosse efeito especial.", proxima: "c5_11" },
    c5_11: { tipo: "narracao", efeito: "tremor", texto: "A quadra explode.", proxima: "c5_12" },
    c5_12: { quem: "mio", sprite: "mio", texto: "...Foi no final. Igual eu pedi. Eu te amo.", proxima: "c5_13" },
    c5_13: { tipo: "narracao", sprite: null, texto: "Na plateia, ela vê tudo de uma vez. O Ryuji em pé em cima da cadeira, gritando. O Victor batendo palma com o pirulito na boca. O Blake em pé, quieto, aplaudindo devagar, olhando só para a Mio. O Takeo, na mesa de som, apertando o botão da música de novo sem querer, de tanta empolgação.", proxima: "c5_14" },
    c5_14: { sprite: "ren", tipo: "narracao", texto: "E, na última fila da arquibancada, o Ren. Em pé. Com o livro fechado debaixo do braço. Todo mundo olhando para o palco inteiro. O Ren não. O Ren está olhando só para ela. Desde o começo. Ela tem certeza que desde o começo.", proxima: "c5_15" },
    c5_15: { tipo: "narracao", sprite: "kaito", texto: "E, na lateral do palco, encostado na parede, o Kaito. Ele está aplaudindo. Ele está olhando para ela do jeito que olhou no forno. E, do lado dele, a Serena, já pronta para o número doze, olhando para o Kaito olhando para ela.", proxima: "c6_01" },

    /* =================== CENA 6 — STAY WITH ME =================== */
    c6_01: { tipo: "narracao", sprite: null, transicao: "tempo", legenda: "Número doze — Cena 6", texto: "Os números oito, nove, dez e onze passam como borrão. Ela está na coxia, ainda ofegante, com a Mio e a Hana abraçadas nela. E aí a Reina pega o microfone de novo.", proxima: "c6_02" },
    c6_02: { sprite: "reina", quem: "reina", texto: "...Número doze. Serena e Kaito.", proxima: "c6_03" },
    c6_03: { tipo: "narracao", sprite: "serena", texto: "A Serena sobe no palco sozinha. Microfone na mão. Laço novo no cabelo. Para no meio. Vira para a lateral. Estende a mão.", proxima: "c6_04" },
    c6_04: { quem: "serena", texto: "Kaito? Vem? Eu não consigo sozinha...", proxima: "c6_05" },
    c6_05: { tipo: "narracao", sprite: null, texto: "A quadra vira para a lateral. Alguém começa a gritar o nome dele. Depois mais gente. “KAI-TO. KAI-TO.”", proxima: "c6_06" },
    c6_06: { tipo: "pensamento", texto: "“Então decide.” Eu falei. Na frente dela. Agora ele vai decidir na frente da escola inteira.", proxima: "c6_07" },
    c6_07: { tipo: "narracao", sprite: "kaito", texto: "O Kaito desencosta da parede. A quadra grita. Ele sobe os três degraus do palco. Para do lado da Serena. Não pega o microfone. Não pega a mão dela.", proxima: "c6_08" },
    c6_08: { tipo: "pensamento", texto: "Ele subiu.", proxima: "c6_09" },
    c6_09: { tipo: "narracao", sprite: "serena", texto: "O Takeo demora para apertar o botão. A Reina cutuca o braço bom dele. Ele aperta, com a cara de quem está fazendo uma coisa errada. Os primeiros acordes de “Stay With Me” enchem a quadra, lentos, tristes, e a quadra inteira faz “aaaah”, porque todo mundo conhece.", proxima: "c6_10" },
    c6_10: { tipo: "narracao", texto: "A Serena canta. A voz dela é bonita, ensaiada, doce. Ela canta virada para ele, com a mão estendida na direção dele em todas as partes mais tristes. Ela canta como quem pede de volta uma coisa que deixou cair.", proxima: "c6_11" },
    c6_11: { tipo: "narracao", sprite: "kaito", texto: "O Kaito não canta. Ele fica em pé do lado dela, parado, com as mãos no bolso, olhando para a plateia. Na parte em que ela estica o microfone para ele, ele balança a cabeça. Uma vez. A quadra ri, achando fofo. “Ele é tímido!” A Serena ri também, e canta sozinha, olhando para ele.", proxima: "c6_12" },
    c6_12: { tipo: "narracao", texto: "Ele está olhando para a coxia. Para ela. E ela não desvia. Ela fica olhando de volta, de braços cruzados, até a música acabar. Para ele saber que ela viu ele subir.", proxima: "c6_13" },
    c6_13: { tipo: "narracao", sprite: "serena", texto: "A música acaba. A Serena faz uma reverência. E, na hora de levantar, encosta a cabeça no ombro dele. Na frente da escola inteira. Um segundo. Dois. A quadra grita “CASAL!”. Os flashes piscam.", proxima: "c6_14" },
    c6_14: { tipo: "narracao", sprite: "kaito", texto: "Ele tira ela do ombro. Segura pelos dois braços e coloca em pé, longe dele, como quem endireita uma placa. E desce do palco sozinho, pela lateral oposta à coxia. Sem olhar para ninguém.", proxima: "c6_15" },
    c6_15: { tipo: "narracao", sprite: null, texto: "A Serena fica no palco, sorrindo, acenando. Como se tivesse sido o plano. Talvez tenha sido.", proxima: "c6_16" },
    c6_16: { tipo: "narracao", texto: "Na coxia, a Mio segura o braço dela. A Hana segura o outro. Nenhuma das duas fala nada. Elas sentem o braço dela duro como pedra.", proxima: "c6_17" },
    c6_17: { sprite: "reina", quem: "reina", texto: "E o vencedor da Feira de Talentos, pela votação dos professores e da plateia... é o número sete! Mio, Hana e SN!", proxima: "c6_18" },
    c6_18: { sprite: null, tipo: "narracao", texto: "A quadra levanta. A Mio grita e pula nela. A Hana chora, de verdade, sem esconder, e ri chorando. As três sobem no palco de novo para pegar um troféu de plástico dourado que alguém comprou na papelaria. A SN segura o troféu. Sorri para a plateia. Por dentro, ela está olhando para a lateral do palco, vazia.", proxima: "c6_19" },
    c6_19: { tipo: "pensamento", texto: "A gente ganhou. A gente cantou na frente da escola inteira. Eu devia estar feliz. Eu estou feliz. E eu estou com vontade de quebrar esse troféu no meio.", proxima: "c7_01" },

    /* =================== CENA 7 — ADMIRADORES =================== */
    c7_01: { tipo: "narracao", cenario: "corredor", transicao: "tempo", legenda: "Depois da feira — Cena 7", sprite: "mio", texto: "No corredor, uma hora depois, a Mio abre o armário e um bilhete cai no chão. Papel dobrado em quatro, sem nome. Ela lê. Fica vermelha até o cabelo.", proxima: "c7_02" },
    c7_02: { quem: "mio", texto: "“Você errou dois passos e foi a coisa mais linda da feira.” SEM NOME. Quem escreve sem nome? Quem? Hana. Hana, quem é?", proxima: "c7_03" },
    c7_03: { tipo: "narracao", sprite: "hana", texto: "A Hana abre o armário dela. Três bilhetes. Ela olha para os três na mão, sem acreditar. Um deles tem só uma frase: “Canta de novo, por favor.” Ela aperta esse contra o peito e não deixa ninguém ler o resto.", proxima: "c7_04" },
    c7_04: { tipo: "narracao", sprite: null, texto: "O celular das três vibra sem parar. Seguidores novos. Mensagens de gente que nunca falou com elas. Um menino do segundo ano manda para a SN: “você dança muito, sério”. Ela não responde. A Mio responde por ela, do celular dela, “obrigada!!!”, antes que ela possa impedir.", proxima: "c7_05" },
    c7_05: { tipo: "narracao", texto: "Ela abre o armário dela. Tem dois bilhetes. O primeiro, de caneta azul: “Você é a mulher mais linda que ja vi na vida!!!”. Sem nome. O segundo é diferente. Papel de caderno, dobrado em oito, quadradinho. Escrito a lápis, com uma letra pequena, apertada, que ela não reconhece.", proxima: "c7_06" },
    c7_06: { quem: "mensagem", rotulo: "Bilhete", texto: "Você não errou nenhum passo.", proxima: "c7_07" },
    c7_07: { tipo: "pensamento", texto: "Só isso. Nenhum passo. Quem estava contando os passos?", proxima: "c7_08" },
    c7_08: { tipo: "narracao", texto: "Ela guarda o bilhete no bolso. Não mostra para a Mio. Não sabe por quê.", proxima: "c8_01" },

    /* =================== CENA 8 — A SAÍDA =================== */
    c8_01: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", legenda: "Saída — Cena 8", sprite: "kaito", texto: "Na saída, a moto do outro lado da rua. O Kaito sentado nela, sozinho, sem capacete, olhando para o chão. A Serena não está em lugar nenhum.", proxima: "c8_02" },
    c8_02: { tipo: "narracao", texto: "Ele levanta os olhos quando ela sai. Não acena. Ela atravessa a rua. Com o troféu de plástico na mão. Para na frente dele.", proxima: "c8_03" },
    c8_03: { quem: "kaito", texto: "Vocês ganharam. Você dançou...", proxima: "c8_04" },
    c8_04: { quem: "eu", texto: "Você subiu.", proxima: "c8_05" },
    c8_05: { tipo: "narracao", texto: "Ele fecha a boca. Faz que sim.", proxima: "c8_06" },
    c8_06: { quem: "kaito", texto: "Eu subi. Ela ia ficar lá sozinha, na frente de todo mundo, chorando. Eu não consegui deixar.", proxima: "c8_07" },
    c8_07: { tipo: "narracao", texto: "E é essa frase que quebra. Ela sente subir. Não pelo braço. Pela garganta. Pelos olhos. Ela aperta o troféu de plástico e ele estala, uma rachadura na base. Ela não solta.", proxima: "c8_08" },
    c8_08: { quem: "eu", texto: "Ela não pode chorar. Mas e eu?", proxima: "c8_09" },
    c8_09: { tipo: "narracao", texto: "A voz dela sai mais alta do que ela quer. Duas meninas no ponto de ônibus viram. Ela não liga.", proxima: "c8_10" },
    c8_10: { quem: "eu", texto: "Você me deixa pra trás toda vez que ela aparece, Kaito. Toda vez. Na chuva, com o meu capacete. No hall, numa segunda-feira. Hoje, num palco, depois de eu te pedir na cara pra decidir.", proxima: "c8_11" },
    c8_11: { caminhos: [
      { flag: "Rota_Kaito", proxima: "c8_11k" }
    ], proxima: "c8_11d" },
    c8_11k: { quem: "eu", texto: "Por que você me beijou se ainda gosta de outra? É a primeira vez que eu me jogo assim na vida. A primeira. Você acha que eu sou idiota?", proxima: "c8_12" },
    c8_11d: { quem: "eu", texto: "A boca dele encostou na minha no hall. Você lembra? Você me busca todo dia. Você pergunta “posso?”. É a primeira vez que eu me jogo assim na vida. A primeira. Você acha que eu sou idiota?", proxima: "c8_12" },
    c8_12: { tipo: "narracao", texto: "Os olhos dela ardem. Está tudo ali, na borda. Ela deixa cair. Ela chora na frente dele. Ela não chora para ele ficar, chora de frustação.", proxima: "c8_13" },
    c8_13: { quem: "eu", texto: "O que eu sou pra você? O que aquilo significou? Prefere ela ou eu? Eu quero uma resposta séria, Kaito. Agora. Não “eu não sei”. Não “agora não”. Séria.", proxima: "c8_14" },
    c8_14: { tipo: "narracao", texto: "Ele levanta da moto. Fica de pé na frente dela. E, pela primeira vez no dia, não olha para o chão. Olha para ela. Muito tempo. O maxilar fecha e abre. A rua inteira some.", proxima: "c8_15" },
    c8_15: { quem: "kaito", texto: "Você.", proxima: "c8_16" },
    c8_16: { tipo: "narracao", texto: "Uma palavra. Ela não respira.", proxima: "c8_17" },
    c8_17: { quem: "kaito", texto: "Eu não prefiro ela. Eu prefiro você. Eu não te beijei por engano. Eu não te busco às sete por engano. Você não é idiota. O idiota sou eu.", proxima: "c8_18" },
    c8_18: { quem: "kaito", texto: "Ela foi a primeira coisa que eu tive. Um ano e meio. Quando ela foi embora, eu fiquei um ano juntando os pedaços. E agora ela chora, e o meu corpo vai antes de eu pensar. Eu odeio isso. Eu subi naquele palco e fiquei olhando pra você o tempo inteiro e odiando estar ali.", proxima: "c8_19" },
    c8_19: { quem: "kaito", texto: "Isso é sério. É a resposta mais séria que eu tenho. Você. Mas enquanto eu não conseguir dizer não pra ela, na cara dela, eu não mereço você. Eu sei disso.", proxima: "c8_esc8" },

    // ▶ ESCOLHA 2 — A resposta
    c8_esc8: { escolhas: [
      { texto: "A. “Então aprende a dizer não. Rápido. Porque eu não vou ficar esperando.”", proxima: "c8_8a_1", pontos: { kaito: 3 }, flags: ["Aprende_dizer_nao"] },
      { texto: "B. “Palavra eu já tive. Eu quero ver.” E ir embora a pé.", proxima: "c8_8b_1", pontos: { kaito: 2 }, flags: ["Quero_ver"] },
      { texto: "C. Empurrar o troféu rachado no peito dele. “Segura. É a única coisa que eu ganhei hoje que não me deixou pra trás.”", proxima: "c8_8c_1", pontos: { kaito: 3 }, flags: ["Trofeu_peito"] }
    ]},
    c8_8a_1: { quem: "eu", texto: "Então aprende a dizer não. Rápido. Porque eu não vou ficar esperando.", proxima: "c8_8a_2" },
    c8_8a_2: { quem: "kaito", texto: "Eu sei.", proxima: "c8_8a_3" },
    c8_8a_3: { tipo: "narracao", texto: "Ele não pede desculpa. Ele não pede para ela ficar. Ele só fica parado na calçada, olhando ela atravessar de volta. Ela vai a pé. Sem olhar para trás. Com as lágrimas escorrendo pelo rosto.", proxima: "r_cam" },
    c8_8b_1: { quem: "eu", texto: "Palavra eu já tive. “Eu escolho”, “eu vou”, “eu sei decidir”. Eu quero ver.", proxima: "c8_8b_2" },
    c8_8b_2: { tipo: "narracao", texto: "Ela vira e vai embora a pé. Ele não chama. Ele não segue. Ela ouve a moto ficar parada atrás dela até ela virar a esquina.", proxima: "r_cam" },
    c8_8c_1: { tipo: "narracao", texto: "Ela empurra o troféu de plástico rachado contra o peito dele. Ele segura, por reflexo.", proxima: "c8_8c_2" },
    c8_8c_2: { quem: "eu", texto: "Segura. É a única coisa que eu ganhei hoje que não me deixou pra trás.", proxima: "c8_8c_3" },
    c8_8c_3: { tipo: "narracao", texto: "Ela vai embora a pé. Ele fica na calçada, segurando um troféu de plástico dourado rachado na base, como quem segura uma coisa que não sabe se tem direito de segurar.", proxima: "r_cam" },

    /* =================== ROTA — QUINTA À NOITE =================== */
    r_cam: { caminhos: [
      { flag: "Rota_Kaito", proxima: "rk_01" },
      { flag: "Rota_Takeo", proxima: "rt_01" },
      { flag: "Rota_Blake", proxima: "rb_01" },
      { flag: "Rota_Ryuji", proxima: "rr_01" },
      { flag: "Rota_Victor", proxima: "rv_01" }
    ], proxima: "rk_01" },

    // ---------- Rota Kaito ----------
    rk_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quinta, 22h", sprite: null, texto: "Dez da noite. Ela está deitada no escuro, de olho seco, olhando o teto. O celular vibra.", proxima: "rk_02" },
    rk_02: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Você.", proxima: "rk_03" },
    rk_03: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Eu escrevi de novo pra você ter por escrito. Me perdoa por ter te feito chorar.. Não é para responder", proxima: "rk_esc" },
    rk_esc: { escolhas: [
      { texto: "A. Não responder. Mas não apagar.", proxima: "rk_a1", pontos: { kaito: 2 }, flags: ["Nao_apagou"] },
      { texto: "B. “Por escrito não vale. Vale o que você faz.”", proxima: "rk_b1", pontos: { kaito: 3 }, flags: ["Vale_o_que_faz"] },
      { texto: "C. “Eu dancei olhando pra você também. Você viu?”", proxima: "rk_c1", pontos: { kaito: 3 }, flags: ["Dancei_olhando"] }
    ]},
    rk_a1: { tipo: "narracao", texto: "Ela não responde. Mas não apaga. Ela fica olhando a palavra até a tela apagar sozinha. Depois acende de novo, só para ver se ainda está lá.", proxima: "r_fim" },
    rk_b1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Por escrito não vale. Vale o que você faz.", proxima: "rk_b2" },
    rk_b2: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Eu sei. Você vai ver.", proxima: "r_fim" },
    rk_c1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Eu dancei olhando pra você também. Você viu?", proxima: "rk_c2" },
    rk_c2: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Vi. Foi a única coisa que eu vi o dia inteiro.", proxima: "r_fim" },

    // ---------- Rota Takeo ----------
    rt_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quinta, 20h", sprite: null, texto: "Às oito, o Takeo liga.", proxima: "rt_02" },
    rt_02: { quem: "takeo", sprite: null, texto: "Eu demorei pra apertar o botão da música dele. A Reina me cutucou. Eu não queria. Eu fiquei olhando pra você na coxia e não queria.", proxima: "rt_03" },
    rt_03: { quem: "takeo", sprite: null, texto: "E a sua dança. Eu apertei o botão do refrão no segundo exato. Foi o melhor trabalho da minha vida.", proxima: "rt_esc" },
    rt_esc: { escolhas: [
      { texto: "A. “Foi perfeito, Takeo. A gente só conseguiu cantar porque você baixou a música na hora certa.”", proxima: "rt_a1", pontos: { takeo: 3 }, flags: ["Hora_certa_Takeo"] },
      { texto: "B. “Eu vi você demorando no botão dele. Obrigada.”", proxima: "rt_b1", pontos: { takeo: 4 }, flags: ["Demorou_botao"] },
      { texto: "C. “Você decorou a dança mesmo?”", proxima: "rt_c1", pontos: { takeo: 3 }, flags: ["Decorou_danca"] }
    ]},
    rt_a1: { quem: "eu", texto: "Foi perfeito, Takeo. A gente só conseguiu cantar porque você baixou a música na hora certa.", proxima: "rt_a2" },
    rt_a2: { quem: "takeo", sprite: null, texto: "Eu vou contar pra minha avó que eu ajudei a ganhar. Ela vai fazer bolo. Vai afundar. Vai dar sorte.", proxima: "r_fim" },
    rt_b1: { quem: "eu", texto: "Eu vi você demorando no botão dele. Obrigada.", proxima: "rt_b2" },
    rt_b2: { quem: "takeo", sprite: null, texto: "Eu não vou pedir desculpa por ter demorado. Dessa vez não.", proxima: "r_fim" },
    rt_c1: { quem: "eu", texto: "Você decorou a dança mesmo?", proxima: "rt_c2" },
    rt_c2: { quem: "takeo", sprite: null, texto: "...Com um braço só. A minha avó filmou. Eu vou morrer antes de você ver esse vídeo.", proxima: "r_fim" },

    // ---------- Rota Blake ----------
    rb_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quinta, 21h", sprite: null, texto: "Às nove, uma mensagem do Blake.", proxima: "rb_02" },
    rb_02: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "“Vira homem.” Atrás da árvore. Eu vi. Ninguém nunca falou assim com ele. Nem eu.", proxima: "rb_03" },
    rb_03: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Ele subiu mesmo assim. Eu fiquei com raiva dele. E a dança de vocês foi a melhor coisa da feira.", proxima: "rb_esc" },
    rb_esc: { escolhas: [
      { texto: "A. “E você aplaudiu olhando pra Mio, Blake.”", proxima: "rb_a1", pontos: { blake: 2 }, flags: ["Aplaudiu_Mio"] },
      { texto: "B. “Obrigada por ficar com raiva por mim.”", proxima: "rb_b1", pontos: { blake: 3 }, flags: ["Raiva_por_mim"] },
      { texto: "C. “Fala pra ele, Blake. O que você pensou.”", proxima: "rb_c1", pontos: { blake: 3 }, flags: ["Fala_pra_ele_46"] }
    ]},
    rb_a1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "E você aplaudiu olhando pra Mio, Blake.", proxima: "rb_a2" },
    rb_a2: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Ela errou dois passos. Foi o melhor erro da feira. Boa noite.", proxima: "r_fim" },
    rb_b1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Obrigada por ficar com raiva por mim.", proxima: "rb_b2" },
    rb_b2: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Eu fico. Quando precisar.", proxima: "r_fim" },
    rb_c1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Fala pra ele, Blake. O que você pensou.", proxima: "rb_c2" },
    rb_c2: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Eu já falei. No vestiário. Ele bateu no armário. Eu deixei.", proxima: "r_fim" },

    // ---------- Rota Ryuji ----------
    rr_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quinta, 20h30", sprite: null, texto: "Às oito e meia, o Ryuji manda um áudio. Gritando.", proxima: "rr_02" },
    rr_02: { quem: "ryuji", sprite: null, texto: "A DANÇA! O GIRO! O PALCO TREMEU! As lâmpadas! Todo mundo achou que era efeito! Eu sei que não era! Eu não vou contar! Mas eu gritei tanto que eu estou sem voz! Escuta! Eu estou sem voz!", proxima: "rr_esc" },
    rr_esc: { escolhas: [
      { texto: "A. “Você está com voz, Ryuji. Muita.”", proxima: "rr_a1", pontos: { ryuji: 3 }, flags: ["Com_voz"] },
      { texto: "B. “Você ficou em pé na cadeira. Eu vi.”", proxima: "rr_b1", pontos: { ryuji: 3 }, flags: ["Em_pe_cadeira"] },
      { texto: "C. “Obrigada, Ryuji. Eu precisava do grito hoje.”", proxima: "rr_c1", pontos: { ryuji: 4 }, flags: ["Precisava_grito"] }
    ]},
    rr_a1: { quem: "eu", texto: "Você está com voz, Ryuji. Muita.", proxima: "rr_a2" },
    rr_a2: { quem: "ryuji", sprite: null, texto: "Essa é a voz reserva! A principal ficou na quadra!", proxima: "r_fim" },
    rr_b1: { quem: "eu", texto: "Você ficou em pé na cadeira. Eu vi.", proxima: "rr_b2" },
    rr_b2: { quem: "ryuji", sprite: null, texto: "O inspetor me tirou. Eu subi de novo. Ele desistiu. Foi uma vitória dupla.", proxima: "r_fim" },
    rr_c1: { quem: "eu", texto: "Obrigada, Ryuji. Eu precisava do grito hoje.", proxima: "rr_c2" },
    rr_c2: { quem: "ryuji", sprite: null, texto: "...Eu vi a sua cara na saída. Da janela da quadra. Eu grito quantas vezes precisar.", proxima: "r_fim" },

    // ---------- Rota Victor ----------
    rv_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quinta, 21h", sprite: null, texto: "Às nove, o Victor manda uma mensagem. Uma só.", proxima: "rv_02" },
    rv_02: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Eu não vou imitar ninguém hoje. Eu só vou dizer que você no meio do palco foi a coisa mais bonita que essa escola já viu. E que eu vi você na saída. E que ele é burro.", proxima: "rv_esc" },
    rv_esc: { escolhas: [
      { texto: "A. “Ele é. Obrigada, Victor.”", proxima: "rv_a1", pontos: { victor: 3 }, flags: ["Ele_e_burro"] },
      { texto: "B. “O bilhete de caneta rosa foi seu?”", proxima: "rv_b1", pontos: { victor: 3 }, flags: ["Bilhete_rosa"] },
      { texto: "C. “Faz a cara do Caramelo pra mim amanhã. Eu vou precisar.”", proxima: "rv_c1", pontos: { victor: 4 }, flags: ["Cara_Caramelo"] }
    ]},
    rv_a1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Ele é. Obrigada, Victor.", proxima: "rv_a2" },
    rv_a2: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "De nada. Eu vou guardar o resto do que eu ia falar pra um dia melhor.", proxima: "r_fim" },
    rv_b1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "O bilhete de caneta rosa foi seu?", proxima: "rv_b2" },
    rv_b2: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Eu não uso caneta rosa. Eu tenho dignidade. ...O meu foi de caneta azul. Ainda está no meu bolso. Eu não tive coragem.", proxima: "r_fim" },
    rv_c1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Faz a cara do Caramelo pra mim amanhã. Eu vou precisar.", proxima: "rv_c2" },
    rv_c2: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Amanhã, no portão. Sete e vinte. Com latido.", proxima: "r_fim" },

    /* =================== FIM =================== */
    r_fim: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quinta, 23h30", sprite: null, texto: "Quase meia-noite. Ela está deitada no escuro. Os olhos ardem, mas estão secos. Ela segurou. O dia inteiro, ela segurou.", proxima: "f_02" },
    f_02: { tipo: "pensamento", texto: "A gente ganhou. A gente cantou, as três. A Mio errou dois passos e ganhou um bilhete. Eu dancei no meio do palco e fiz as lâmpadas piscarem.", proxima: "f_03" },
    f_03: { tipo: "pensamento", texto: "E ele subiu. Depois de eu falar “então decide”. Ele subiu com ela e cantou nada e ficou olhando pra mim. E na calçada ele falou “você”.", proxima: "f_04" },
    f_04: { tipo: "pensamento", texto: "“Você.” Uma palavra. A palavra certa. Mas eu já ouvi palavra certa dele. E aí veio a chuva. O hall vazio. O palco.", proxima: "f_05" },
    f_05: { tipo: "pensamento", texto: "Amanhã eu não vou chorar. Amanhã eu não vou pedir resposta. Amanhã eu vou cobrar.", proxima: "f_06" },
    f_06: { tipo: "narracao", texto: "Ela vira de lado. Tira do bolso da calça, no escuro, o bilhete dobrado em oito. A letra pequena, apertada, a lápis. “Você não errou nenhum passo.” Ela não sabe de quem é. Ela guarda debaixo do travesseiro mesmo assim.", proxima: "ep_fim" },

    // Fim do Capítulo 43 (crie a entrada "capitulo43" em dados/capitulos.js).
    ep_fim: { fim: "capitulo43" }
  }
});

/*
 * GANCHOS PARA O CAPÍTULO 44 (anotações do roteiro)
 *  • FEIRA DE TALENTOS: a MIO inscreveu (duas semanas antes, esqueceu de contar) ela, a HANA e a SN: dança "Bad Girl Good
 *    Girl" (miss A). Ensaio no vestiário (a SN rachou a cerâmica no giro). AS TRÊS CANTARAM E DANÇARAM AO VIVO, o refrão por cima da música
 *    (o Takeo baixou o som na hora certa) e a quadra parou. No passo final, a SN pisou e o palco tremeu, as lâmpadas
 *    piscaram ("efeito especial"). ELAS GANHARAM (troféu de plástico dourado). Apresentadora: Reina. Som: Takeo.
 *    ADMIRADORES SECRETOS: Mio ("Você errou dois passos e foi a coisa mais linda da feira"), Hana (três bilhetes, um
 *    "Canta de novo, por favor"), SN ("A do meio. Me ensina o giro?" de caneta rosa + "Você não errou nenhum passo.", a lápis,
 *    letra pequena e apertada — sem nome; ela guardou debaixo do travesseiro). Rota Victor: o dele (caneta azul) ficou no bolso.
 *    O Ren olhou só pra SN, desde o começo (na sala, parou a página quando ELA cantou). O Blake aplaudiu olhando pra Mio.
 *  • A SERENA (a ex) inscreveu "Serena & Kaito — Stay With Me" (OST de Goblin; "era a música de vocês, no nono ano?").
 *    Intervalo, atrás da árvore: "Vira homem, Kaito." / "Se você subir nesse palco, é porque você não tem capacidade de tomar
 *    as próprias decisões." / "...não porque tem uma garotinha mandando no líder de uma gangue." / "...Eu sei decidir." /
 *    "Então decide." O KAITO SUBIU. Não cantou. Olhou pra coxia. Cabeça da Serena no ombro → ele tirou e desceu pelo outro lado.
 *  • SAÍDA: "Você subiu." / "Ela ia ficar lá sozinha, chorando." / "ELA NÃO PODE CHORAR. MAS E EU?" / "Você me deixa pra trás
 *    toda vez que ela aparece." / (rota Kaito) "Por que você me beijou se ainda gosta de outra? É a primeira vez que eu me jogo
 *    assim na vida. Você acha que eu sou idiota? O que eu sou pra você? O que aquilo significou? Prefere ela ou eu?
 *    Quero uma resposta séria." — ELA NÃO CHOROU.
 *    O KAITO, SÉRIO: "Você." / "Eu não prefiro ela. Eu prefiro você. Eu não te beijei por engano. O idiota sou eu." / "Ela foi
 *    a primeira coisa que eu tive... ela chora e o meu corpo vai antes de eu pensar. Eu odeio isso." / "Enquanto eu não
 *    conseguir dizer não pra ela, na cara dela, eu não mereço você."
 *    A SN: "Aprende a dizer não. Rápido." / "Palavra eu já tive. Eu quero ver." / o troféu rachado no peito dele.
 *    → No 47 ela não chora: ela cobra ("Só fala comigo quando você se decidir").
 *
 * ESCOLHAS DO CAPÍTULO
 *  1 A inscrição · 2 A resposta (saída) · Rota (1 por rota)
 *
 * FLAGS NOVAS
 *  Levo_Mio_junto · Pela_Hana · Vai_ganhar · Aprende_dizer_nao · Quero_ver · Trofeu_peito
 *  Nao_apagou · Vale_o_que_faz · Dancei_olhando · Hora_certa_Takeo · Demorou_botao · Decorou_danca
 *  Aplaudiu_Mio · Raiva_por_mim · Fala_pra_ele_46 · Com_voz · Em_pe_cadeira · Precisava_grito
 *  Ele_e_burro · Bilhete_rosa · Cara_Caramelo
 */