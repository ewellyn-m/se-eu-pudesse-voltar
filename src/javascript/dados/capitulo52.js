/*
 * =====================================================================
 *  CAPÍTULO 52 — Máquina sete
 *  Sexta-feira, o dia seguinte ao Capítulo 51.
 * =====================================================================
 *
 *  ROTAS: usa a flag do Cap. 27 (Rota_Kaito · Rota_Takeo · Rota_Blake · Rota_Ryuji · Rota_Victor).
 *    Cenas com todos os meninos. Bloco de rota curto no fim.
 *
 *  NARRAÇÃO: primeira pessoa, na voz da SN, no presente.
 *
 *  CONTEXTO (Cap. 51)
 *    • O Ren continua no sofá do 407, com a costela machucada. Para a escola, ele está "gripado".
 *    • A mãe da SN está no plantão desde quinta à noite. Ela dobra na sexta (cobrindo uma colega) e só volta sábado às 8h.
 *      Ela NÃO aparece no capítulo: só manda uma mensagem de manhã.
 *    • O Kaito só sabe do Ren se Contou_Kaito_Ren / Contou_depois / Conta_amanha. Os outros meninos não sabem.
 *
 *  O QUE ACONTECE
 *    • Manhã: o Ren fez café da manhã pra ela, mesmo com a costela. Ovo, pão na chapa, café, fruta cortada. Ela briga pra ele
 *      sentar. Ele não senta: ela cozinhou ontem, ele cozinha hoje. O Ren não sabe receber sem devolver na hora.
 *      A mãe manda mensagem: vai dobrar o plantão e o Ren não pode chegar perto do fogão.
 *    • Escola (sexta): o Kaito, o Victor e os outros. O Victor chama a SN pro ferro-velho e pro pastel no sábado, fingindo casual.
 *      O Victor tem oficina de moto (a SN sabe). A moto que ele monta pra ele é do mesmo modelo da do pai, que vendeu a dele e foi embora.
 *      O Kaito leva ela na escola e de volta pra casa.
 *      O Kaito também está cansado e queimou a mão na loja do tio. Ela repara.
 *    • Noite: conversando no sofá, ela descobre que o Ren NUNCA FOI numa lan house (não por falta de dinheiro, por falta de
 *      chance). Às 22h, depois do remédio, ela arrasta ele até lá. O Kaito não sabe (fechando a loja com o tio). Ela só conta no dia seguinte.
 *      Arena dos Reinos. Conversa entre as partidas. O VICTOR aparece na lan. Quase descobre. O "primo".
 *
 *  REGRAS
 *    • Narração com respiro: diálogo continua forte, mas cada cena tem tempo, lugar e silêncio antes de seguir.
 *    • Sem xadrez no Ren. O Ren não manda mensagem. Fala pouco. Sem narrar roupa. Sem flashback.
 *    • Os meninos (Blake, Ryuji, Victor, Takeo) NÃO sabem do Ren.
 *    • Kaito: poucas palavras, cara de tédio, meio sorriso. O cuidado dele é de amigo: prático, sem clima. Hana normal.
 *    • Victor: reservado e observador. Fala pouco, repara em tudo. Humor seco, nada de escândalo.
 *
 *  PERSONAGENS
 *    Ren, Mãe (só mensagem), Kaito, Victor, Takeo, Blake, Ryuji, Mio, Hana, Dono da lan house.
 *    Com imagem: Ren e Victor (roupa de fora da escola em casa e na lan). Sem imagem / rótulo: Dono da lan house.
 *
 *  CENÁRIOS
 *    cozinha · frente-casa-sn · rua · saida-colegio · sala-de-aula · patio-fundos · sala-sn-noite · rua-noite · lan-house · beco-noite · quarto-sn-noite
 *
 *  Crie a entrada "capitulo52" em dados/capitulos.js.
 */
Roteiro.registrar("capitulo52", {
  inicio: "c1_01",
  cenas: {

    /* =================== CENA 1 — CAFÉ DA MANHÃ =================== */
    c1_01: { roupa: "fora", tipo: "narracao", cenario: "cozinha", transicao: "tempo", legenda: "Sexta, 6h10 — Cena 1", sprite: null, texto: "Eu acordo com um barulho que não é da minha casa. Óleo estalando. Uma faca batendo na tábua, devagar, com pausas no meio, como se quem estivesse cortando precisasse parar para respirar.", proxima: "c1_01b" },
    c1_01b: { tipo: "pensamento", texto: "A minha mãe está no plantão. Eu estou aqui. Então quem está cozinhando?", proxima: "c1_01c" },
    c1_01c: { tipo: "narracao", texto: "Eu levanto descalça. O chão está frio. A luz da cozinha está acesa, amarela, e o cheiro chega antes de mim: ovo, manteiga, pão tostando.", proxima: "c1_02" },
    c1_02: { sprite: "ren", tipo: "narracao", texto: "Na cozinha, o Ren. De pé na frente do fogão, uma mão segurando a costela, a outra virando um ovo na frigideira. A mesa já está posta. Duas xícaras. Pão na chapa cortado em triângulo. Mamão em cubos, sem nenhuma semente. Tudo alinhado, como se alguém tivesse medido com régua.", proxima: "c1_03" },
    c1_03: { quem: "eu", texto: "Ren. O que você está fazendo?", proxima: "c1_04" },
    c1_04: { quem: "ren", texto: "Ovo.", proxima: "c1_05" },
    c1_05: { quem: "eu", texto: "Com a costela quebrada.", proxima: "c1_06" },
    c1_06: { quem: "ren", texto: "O ovo não precisa de duas mãos.", proxima: "c1_07" },
    c1_07: { quem: "eu", texto: "Senta. Eu termino.", proxima: "c1_08" },
    c1_08: { quem: "ren", texto: "Senta você.", proxima: "c1_09" },
    c1_09: { quem: "eu", texto: "Ren.", proxima: "c1_10" },
    c1_10: { quem: "ren", texto: "Eu comi a lasanha.", proxima: "c1_11" },
    c1_11: { quem: "eu", texto: "...E daí?", proxima: "c1_12" },
    c1_12: { quem: "ren", texto: "Você cozinhou ontem. Hoje sou eu.", proxima: "c1_13" },
    c1_13: { quem: "eu", texto: "Isso não é conta, Ren.", proxima: "c1_14" },
    c1_14: { quem: "ren", texto: "É, sim. Senta.", proxima: "c1_15" },
    c1_15: { tipo: "narracao", texto: "Eu sento. Não porque ele mandou. Porque eu entendo que, se eu não sentar, ele vai continuar de pé com aquela costela até eu ceder. Ele põe o ovo no meu prato, com cebolinha que eu nem sabia que tinha na geladeira, e senta na minha frente devagar, com uma careta que ele não esconde. Eu provo.", proxima: "c1_16" },
    c1_16: { quem: "eu", texto: "...Isso está bom de verdade.", proxima: "c1_17" },
    c1_17: { quem: "ren", texto: "É ovo.", proxima: "c1_18" },
    c1_18: { quem: "eu", texto: "Eu já queimei ovo cozido. Na água.", proxima: "c1_19" },
    c1_19: { quem: "ren", texto: "...Como?", proxima: "c1_20" },
    c1_20: { quem: "eu", texto: "A água secou. O ovo estourou. Olha ali, em cima da geladeira.", proxima: "c1_21" },
    c1_21: { quem: "ren", texto: "...Aquela mancha é ovo?", proxima: "c1_22" },
    c1_22: { quem: "eu", texto: "Era.", proxima: "c1_23" },
    c1_23: { tipo: "narracao", texto: "Ele ri. Pelo nariz, baixo, curto, com a mão apertando a costela. Eu fico parada com o garfo no ar. Faz quase uma semana que ele está no meu sofá, e é a primeira vez que eu ouço o Ren rir.", proxima: "c1_24" },
    c1_24: { quem: "ren", texto: "Ai.", proxima: "c1_25" },
    c1_25: { quem: "eu", texto: "Bem feito.", proxima: "c1_26" },
    c1_26: { quem: "mensagem", rotulo: "Mensagem — Mãe", texto: "Vou dobrar, filha. Cobrindo a Célia. Volto amanhã às 8. Remédio do Ren às 2 e às 10. Gelo na costela. E ele NÃO chega perto do fogão.", proxima: "c1_27" },
    c1_27: { quem: "eu", texto: "A minha mãe falou que você não chega perto do fogão.", proxima: "c1_28" },
    c1_28: { tipo: "narracao", texto: "Ele estica o braço bom e desliga o fogo. Devagar.", proxima: "c1_29" },
    c1_29: { quem: "ren", texto: "Ela não precisa saber.", proxima: "c1_30" },
    c1_30: { quem: "eu", texto: "Ela sempre sabe.", proxima: "c1_esc1" },

    // ▶ ESCOLHA 1 — O café
    c1_esc1: { escolhas: [
      { texto: "A. “Onde você aprendeu a cozinhar assim?”", proxima: "c1_1a_1", pontos: {}, flags: ["Onde_aprendeu"] },
      { texto: "B. “Amanhã quem faz sou eu. Você vai comer igual comeu a lasanha.”", proxima: "c1_1b_1", pontos: {}, flags: ["Amanha_faco_eu"] },
      { texto: "C. “Obrigada, Ren. De verdade.”", proxima: "c1_1c_1", pontos: {}, flags: ["Obrigada_cafe"] }
    ]},
    c1_1a_1: { quem: "eu", texto: "Onde você aprendeu a cozinhar assim?", proxima: "c1_1a_2" },
    c1_1a_2: { quem: "ren", texto: "Sozinho. A cozinheira lá de casa vai embora às seis. Depois das seis, ou eu aprendia, ou não comia.", proxima: "c1_1a_3" },
    c1_1a_3: { quem: "eu", texto: "Quantos anos você tinha?", proxima: "c1_1a_4" },
    c1_1a_4: { quem: "ren", texto: "Come o ovo antes que esfrie.", proxima: "c1_40" },
    c1_1b_1: { quem: "eu", texto: "Amanhã quem faz sou eu. Você vai comer igual comeu a lasanha.", proxima: "c1_1b_2" },
    c1_1b_2: { quem: "ren", texto: "Eu como. Do lado do fogão. Com um extintor.", proxima: "c1_1b_3" },
    c1_1b_3: { quem: "eu", texto: "Você não vai falar “não precisa”?", proxima: "c1_1b_4" },
    c1_1b_4: { quem: "ren", texto: "...Não. Eu como.", proxima: "c1_40" },
    c1_1c_1: { quem: "eu", texto: "Obrigada, Ren. De verdade.", proxima: "c1_1c_2" },
    c1_1c_2: { quem: "ren", texto: "Come o mamão.", proxima: "c1_1c_3" },
    c1_1c_3: { quem: "eu", texto: "Isso é “de nada”?", proxima: "c1_1c_4" },
    c1_1c_4: { quem: "ren", texto: "É “come o mamão”.", proxima: "c1_40" },

    // (todas as opções continuam aqui)
    c1_40: { tipo: "narracao", texto: "A gente come em silêncio. Não é um silêncio ruim. É o tipo de silêncio de quem não precisa falar porque a comida já está falando. Depois eu lavo, ele seca com uma mão só, devagar, e coloca as xícaras no escorredor viradas para o mesmo lado. Quando eu pego a mochila, ele já voltou para o sofá, com o gelo na costela e os olhos no teto.", proxima: "c1_41" },
    c1_41: { quem: "ren", texto: "Remédio às duas. Eu sei.", proxima: "c1_42" },
    c1_42: { quem: "eu", texto: "E não levanta.", proxima: "c1_43" },
    c1_43: { quem: "ren", texto: "Não levanto.", proxima: "c1_44" },
    c1_44: { quem: "eu", texto: "Você levantou pra fazer ovo.", proxima: "c1_45" },
    c1_45: { quem: "ren", texto: "O ovo era exceção.", proxima: "c2_01" },

    /* =================== CENA 2 — A MOTO =================== */
    c2_01: { roupa: null, tipo: "narracao", cenario: "frente-casa-sn", transicao: "tempo", legenda: "6h50 — Cena 2", sprite: "kaito", texto: "Lá embaixo, a manhã ainda está azul. A rua molhada da garoa da madrugada, a padaria da esquina com a porta de ferro meio aberta. E, na frente do prédio, o Kaito, encostado na moto, de braços cruzados, com o capacete vermelho pendurado no guidão. Quando eu saio, ele estende um saquinho de papel da padaria antes do capacete.", proxima: "c2_02" },
    c2_02: { quem: "kaito", texto: "Bolinho de queijo. Saiu agora.", proxima: "c2_03" },
    c2_03: { quem: "eu", texto: "Você não esquece nenhum dia, né?", proxima: "c2_04" },
    c2_04: { quem: "kaito", texto: "É caminho.", proxima: "c2_05" },
    c2_05: { quem: "eu", texto: "Não é caminho, Kaito.", proxima: "c2_06" },
    c2_06: { quem: "kaito", texto: "...Come antes que esfrie. Bom dia.", proxima: "c2_07" },
    c2_07: { caminhos: [
      { flag: "Contou_Kaito_Ren", proxima: "c2_07k" },
      { flag: "Contou_depois", proxima: "c2_07k" },
      { flag: "Conta_amanha", proxima: "c2_07k" }
    ], proxima: "c2_07n" },
    c2_07k: { quem: "kaito", texto: "Ele comeu?", proxima: "c2_08k" },
    c2_08k: { quem: "eu", texto: "Ele fez café da manhã pra mim. Com uma mão só.", proxima: "c2_09k" },
    c2_09k: { quem: "kaito", texto: "...Ele cozinha.", proxima: "c2_10k" },
    c2_10k: { quem: "eu", texto: "Melhor que eu.", proxima: "c2_11k" },
    c2_11k: { quem: "kaito", texto: "Isso não é difícil.", proxima: "c2_12" },
    c2_07n: { quem: "eu", texto: "Bom dia. Você tomou café?", proxima: "c2_08n" },
    c2_08n: { quem: "kaito", texto: "O tio fez lámen. Às seis.", proxima: "c2_09n" },
    c2_09n: { quem: "eu", texto: "E você comeu.", proxima: "c2_10n" },
    c2_10n: { quem: "kaito", texto: "Duas tigelas.", proxima: "c2_12" },
    c2_12: { tipo: "narracao", texto: "Ele fecha a fivela do meu capacete e solta uma mecha de cabelo que ficou presa na alça. Dois tapinhas. Nas costas da mão dele, uma queimadura nova.", proxima: "c2_13" },
    c2_13: { quem: "eu", texto: "O que foi isso na sua mão?", proxima: "c2_14" },
    c2_14: { quem: "kaito", texto: "Panela.", proxima: "c2_15" },
    c2_15: { quem: "eu", texto: "Quando?", proxima: "c2_16" },
    c2_16: { quem: "kaito", texto: "Ontem.", proxima: "c2_17" },
    c2_17: { quem: "eu", texto: "Passou alguma coisa?", proxima: "c2_18" },
    c2_18: { quem: "kaito", texto: "Água fria.", proxima: "c2_19" },
    c2_19: { quem: "eu", texto: "Isso não é remédio.", proxima: "c2_20" },
    c2_20: { quem: "kaito", texto: "Você está com cheiro de cebolinha.", proxima: "c2_21" },
    c2_21: { quem: "eu", texto: "Não muda de assunto.", proxima: "c2_22" },
    c2_22: { quem: "kaito", texto: "Sobe.", proxima: "c2_23" },
    c2_23: { tipo: "narracao", cenario: "rua", transicao: "tempo", legenda: "7h10", texto: "A cidade passa do meu lado em pedaços. Um ônibus vazio. Um senhor varrendo a calçada. O cheiro de pão saindo de outra padaria. Na lombada da avenida, o Kaito vai tão devagar que o carro de trás buzina duas vezes. Eu estou comendo o último bolinho com uma mão e segurando na camisa dele com a outra.", proxima: "c2_24" },
    c2_24: { quem: "eu", texto: "O carro buzinou pra você.", proxima: "c2_25" },
    c2_25: { quem: "kaito", texto: "Eu ouvi.", proxima: "c2_26" },
    c2_26: { quem: "eu", texto: "Você podia ter passado.", proxima: "c2_27" },
    c2_27: { quem: "kaito", texto: "Você estava comendo.", proxima: "c2_27b" },
    c2_27b: { tipo: "narracao", texto: "Eu não respondo. Termino o bolinho. O vento bate frio no rosto e, pela primeira vez na semana, eu não estou pensando em nada. Só no caminho.", proxima: "c2_28" },
    c2_28: { quem: "kaito", texto: "Você dormiu? Tá com olheira.", proxima: "c2_29" },
    c2_29: { quem: "eu", texto: "Pouco. Tá tudo bem.", proxima: "c2_30" },
    c2_30: { quem: "kaito", texto: "Dorme no intervalo, então. Eu seguro a Mio longe.", proxima: "c2_31" },
    c2_31: { quem: "kaito", texto: "Saída. Aqui.", proxima: "c2_32" },
    c2_32: { quem: "eu", texto: "Eu sei onde é a saída, Kaito.", proxima: "c2_33" },
    c2_33: { quem: "kaito", texto: "Eu sei. Falei mesmo assim.", proxima: "c2_34" },
    c2_34: { cenario: "saida-colegio", tipo: "narracao", sprite: "mio", texto: "Na frente da escola, a calçada já está cheia. Ele para no meio-fio, do lado do portão, e eu desço. Metade das pessoas olha para a moto. A outra metade finge que não olha. No portão, encostada na grade, a Mio, de braços cruzados, com a cara de quem está esperando faz dez minutos e vai cobrar cada um deles.", proxima: "c2_35" },
    c2_35: { quem: "mio", texto: "Você está com cheiro de cebolinha.", proxima: "c2_36" },
    c2_36: { quem: "eu", texto: "Por que todo mundo sente cheiro de cebolinha?", proxima: "c2_37" },
    c2_37: { quem: "mio", texto: "Porque é cebolinha. Quem fez ovo pra você? A sua mãe não usa cebolinha. Eu conheço a sua mãe.", proxima: "c2_38" },
    c2_38: { quem: "eu", texto: "Eu fiz.", proxima: "c2_39" },
    c2_39: { quem: "mio", texto: "Você queima água.", proxima: "c2_40" },
    c2_40: { quem: "eu", texto: "Eu evoluí.", proxima: "c2_41" },
    c2_41: { quem: "mio", texto: "Em uma noite?", proxima: "c2_42" },
    c2_42: { quem: "eu", texto: "Foi uma noite intensa.", proxima: "c2_43" },
    c2_43: { quem: "mio", texto: "...Eu vou descobrir.", proxima: "c2_44" },
    c2_44: { tipo: "pensamento", texto: "Eu nunca escondi nada da Mio. Agora eu estou escondendo uma pessoa inteira.", proxima: "c3_01" },

    /* =================== CENA 3 — A ESCOLA =================== */
    c3_01: { tipo: "narracao", cenario: "sala-de-aula", transicao: "tempo", legenda: "Sexta, primeira aula — Cena 3", sprite: "hana", texto: "A sala ainda está meio vazia, com aquele barulho de cadeira arrastando e mochila caindo no chão. O sol entra torto pela janela e bate na carteira do Ren, perto da porta. Vazia. A Hana já está sentada. Quando eu chego, ela me mostra o celular escondido embaixo do estojo, sem falar nada. O perfil da Serena. Nenhuma postagem desde domingo.", proxima: "c3_02" },
    c3_02: { quem: "hana", texto: "Ela trocou de lugar na sala dela. Senta sozinha agora. No fundo.", proxima: "c3_03" },
    c3_03: { quem: "mio", sprite: "mio", texto: "Bem feito.", proxima: "c3_04" },
    c3_04: { quem: "hana", sprite: "hana", texto: "Sentar sozinha no fundo é ruim. Pra qualquer um.", proxima: "c3_05" },
    c3_05: { quem: "mio", sprite: "mio", texto: "Não é qualquer um, Hana. É a Serena. Ela fez de tudo com a SN. Fala pra ela.", proxima: "c3_06" },
    c3_06: { quem: "eu", texto: "...A Hana tem razão numa coisa. Eu também não consigo ficar feliz.", proxima: "c3_07" },
    c3_07: { quem: "hana", sprite: "hana", texto: "Eu não falei que é a mesma coisa.", proxima: "c3_08" },
    c3_08: { quem: "mio", sprite: "mio", texto: "Vocês duas são boas demais. Eu fico com o bem feito por nós três.", proxima: "c3_08b" },
    c3_08b: { tipo: "narracao", texto: "A professora entra. A conversa morre. Eu abro o caderno e fico olhando para a página em branco, pensando na Serena sozinha no fundo de uma sala que eu nem conheço. Eu não sinto pena. Mas também não consigo sentir mais nada.", proxima: "c4_01" },
    c4_01: { tipo: "narracao", cenario: "patio-fundos", transicao: "tempo", legenda: "Intervalo — Cena 4", sprite: null, texto: "O intervalo é barulhento do jeito de sempre: fila na cantina, gente gritando na quadra, alguém rindo alto perto do bebedouro. Eu sento no banco da árvore torta, encosto a cabeça no tronco e fecho os olhos. Cinco minutos. Só cinco.", proxima: "c4_02" },
    c4_02: { tipo: "narracao", sprite: "victor", texto: "O Victor senta do meu outro lado, de pirulito na boca. Ele passou a primeira aula no banco do castigo.", proxima: "c4_02b" },
    c4_02b: { quem: "eu", texto: "O que foi dessa vez?", proxima: "c4_02c" },
    c4_02c: { quem: "victor", texto: "Cheguei atrasado.", proxima: "c4_02d" },
    c4_02d: { quem: "eu", texto: "Por onde?", proxima: "c4_02e" },
    c4_02e: { quem: "victor", texto: "Pela janela. A porta estava longe.", proxima: "c4_04" },
    c4_04: { quem: "victor", texto: "Sábado eu vou no ferro-velho da avenida.", proxima: "c4_04b" },
    c4_04b: { quem: "eu", texto: "Peça pra oficina?", proxima: "c4_04c" },
    c4_04c: { quem: "victor", texto: "Pra mim. Uma moto minha. Do zero.", proxima: "c4_04d" },
    c4_04d: { quem: "eu", texto: "Você conserta moto dos outros o dia inteiro e ainda quer montar uma?", proxima: "c4_04e" },
    c4_04e: { quem: "victor", texto: "Essa é diferente.", proxima: "c4_04f" },
    c4_04f: { quem: "eu", texto: "Diferente como?", proxima: "c4_04g" },
    c4_04g: { quem: "victor", texto: "É o mesmo modelo da do meu pai. A que ele vendeu antes de ir embora.", proxima: "c4_04h" },
    c4_04h: { quem: "eu", texto: "...Victor.", proxima: "c4_05" },
    c4_05: { quem: "victor", texto: "Esquece. Do lado do ferro-velho tem uma barraca de pastel. É boa.", proxima: "c4_06" },
    c4_06: { quem: "victor", texto: "Se você não tiver nada pra fazer. Não precisa.", proxima: "c4_07" },
    c4_07: { tipo: "narracao", texto: "Ele fala tudo olhando para o pátio. O joelho, que balançava sem parar desde que ele sentou, para. O pirulito fica parado na boca. É o Victor fingindo que não está esperando uma resposta, e fazendo isso muito mal.", proxima: "c4_esc2" },

    // ▶ ESCOLHA 2 — O sábado
    c4_esc2: { escolhas: [
      { texto: "A. “Eu vou. Pelo pastel.”", proxima: "c4_2a_1", pontos: { victor: 3 }, flags: ["Vai_ferro_velho"] },
      { texto: "B. “Eu vou. Mas o Takeo vai junto. Ele quer aprender.”", proxima: "c4_2b_1", pontos: { victor: 2 }, flags: ["Ferro_velho_Takeo"] },
      { texto: "C. “Esse sábado não dá, Victor. Outro.”", proxima: "c4_2c_1", pontos: { victor: 1 }, flags: ["Outro_sabado"] }
    ]},
    c4_2a_1: { quem: "eu", texto: "Eu vou. Pelo pastel.", proxima: "c4_2a_2" },
    c4_2a_2: { quem: "victor", texto: "...Dez horas. No portão.", proxima: "c4_2a_3" },
    c4_2a_3: { quem: "eu", texto: "Você já tinha o horário pronto.", proxima: "c4_2a_4" },
    c4_2a_4: { quem: "victor", texto: "Eu tinha tudo pronto.", proxima: "c4_08" },
    c4_2b_1: { quem: "eu", texto: "Eu vou. Mas eu chamo o Takeo. Ele vai querer aprender.", proxima: "c4_2b_2" },
    c4_2b_2: { quem: "victor", texto: "...Tá. Ele carrega as peças.", proxima: "c4_08" },
    c4_2c_1: { quem: "eu", texto: "Esse sábado não dá, Victor. Outro.", proxima: "c4_2c_2" },
    c4_2c_2: { quem: "victor", texto: "Tá. O ferro-velho não sai do lugar.", proxima: "c4_2c_3" },
    c4_2c_3: { quem: "eu", texto: "Você tinha essa resposta pronta também?", proxima: "c4_2c_4" },
    c4_2c_4: { quem: "victor", texto: "Eu tenho resposta pronta pra tudo. Principalmente pra não.", proxima: "c4_08" },

    c4_08: { tipo: "narracao", sprite: null, texto: "O sinal da metade do intervalo toca. O Victor levanta, coloca as mãos no bolso e vai embora sem tchau, do jeito que ele sempre vai. Eu fico olhando ele atravessar o pátio. O joelho dele voltou a balançar enquanto anda.", proxima: "c4_16" },
    c4_16: { tipo: "narracao", sprite: "ryuji", texto: "O Ryuji desce a escada da diretoria com um papel dobrado no bolso. O Blake vem atrás, balançando a cabeça.", proxima: "c4_16b" },
    c4_16b: { quem: "eu", texto: "Terceira advertência do mês, Ryuji?", proxima: "c4_17" },
    c4_17: { quem: "blake", sprite: "blake", texto: "Um do primeiro ano chamou a Hana de “a menina do microfone desligado”. Na fila da cantina.", proxima: "c4_18" },
    c4_18: { quem: "ryuji", sprite: "ryuji", texto: "Ele não chama mais. Eu não encostei nele. Só segurei a bandeja dele até ele pedir desculpa pra ela.", proxima: "c4_18b" },
    c4_18b: { quem: "eu", texto: "Quanto tempo?", proxima: "c4_18c" },
    c4_18c: { quem: "ryuji", sprite: "ryuji", texto: "Vinte minutos. O inspetor achou que era ameaça.", proxima: "c4_19" },
    c4_19: { quem: "blake", sprite: "blake", texto: "Era ameaça.", proxima: "c4_19b" },
    c4_19b: { quem: "ryuji", sprite: "ryuji", texto: "Era educação. Com bandeja.", proxima: "c4_20" },
    c4_20: { tipo: "narracao", sprite: "kaito", texto: "O Ryuji e o Blake vão para a quadra. O pátio vai esvaziando. E aí o Kaito chega, com a marmita do tio, e senta do meu lado no banco sem falar nada. Termina a marmita em silêncio. Depois empurra a tampa para o meu lado. Tem um onigiri guardado ali.", proxima: "c4_20a" },
    c4_20a: { quem: "kaito", texto: "Era pra você dormir.", proxima: "c4_20a2" },
    c4_20a2: { quem: "eu", texto: "Eu tentei. O Victor sentou do lado.", proxima: "c4_20b" },
    c4_20b: { quem: "kaito", texto: "Come, então. Você comeu cedo.", proxima: "c4_20c" },
    c4_20c: { quem: "eu", texto: "Como você sabe que eu comi cedo?", proxima: "c4_20d" },
    c4_20d: { quem: "kaito", texto: "Cebolinha às sete da manhã.", proxima: "c4_20e" },
    c4_20e: { quem: "eu", texto: "...É de salmão. O tio faz de ameixa.", proxima: "c4_20f" },
    c4_20f: { quem: "kaito", texto: "Hoje fez de salmão.", proxima: "c4_20g" },
    c4_20g: { quem: "eu", texto: "Hoje.", proxima: "c4_20h" },
    c4_20h: { quem: "kaito", texto: "Come.", proxima: "c5_01" },
    c5_01: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", legenda: "Saída — Cena 5", sprite: "kaito", texto: "Na saída, o Kaito não joga o capacete. Espera eu chegar e me entrega na mão.", proxima: "c5_02" },
    c5_02: { quem: "kaito", texto: "Como foi o dia?", proxima: "c5_02c" },
    c5_02c: { quem: "eu", texto: "Foi bom. O Ryuji levou advertência de novo. A Serena sumiu das redes.", proxima: "c5_02d" },
    c5_02d: { quem: "eu", texto: "E a mão?", proxima: "c5_02e" },
    c5_02e: { quem: "kaito", texto: "Que mão?", proxima: "c5_02f" },
    c5_02f: { quem: "eu", texto: "Kaito. Passa pomada antes de fechar a loja hoje.", proxima: "c5_02g" },
    c5_02g: { quem: "kaito", texto: "...Tá.", proxima: "c5_02i" },
    c5_02i: { quem: "kaito", texto: "Pra casa?", proxima: "c5_03" },
    c5_03: { quem: "eu", texto: "Pra casa.", proxima: "c5_04" },
    c5_04: { tipo: "narracao", texto: "Ele não pega a avenida. Vira numa rua de trás que eu não conhecia, cheia de árvore, de casa baixa com portão colorido, de cachorro dormindo na calçada. As sombras das folhas passam por cima da gente uma atrás da outra. É mais comprido. Bem mais comprido. E ele vai devagar.", proxima: "c5_04b" },
    c5_04b: { quem: "eu", texto: "Esse não é o caminho.", proxima: "c5_04c" },
    c5_04c: { quem: "kaito", texto: "É outro caminho.", proxima: "c5_04d" },
    c5_04d: { quem: "eu", texto: "Você não quer ir pra loja ainda.", proxima: "c5_04e" },
    c5_04e: { quem: "kaito", texto: "...Sexta enche. O tio canta a noite inteira.", proxima: "c5_05" },
    c5_05: { tipo: "narracao", cenario: "frente-casa-sn", transicao: "tempo", legenda: "14h", texto: "Na frente do prédio, eu desço e devolvo o capacete. Ele não liga a moto.", proxima: "c5_06" },
    c5_06: { quem: "kaito", texto: "Hoje eu fecho a loja com o tio. Até tarde.", proxima: "c5_09" },
    c5_09: { caminhos: [
      { flag: "Contou_Kaito_Ren", proxima: "c5_09k" },
      { flag: "Contou_depois", proxima: "c5_09k" },
      { flag: "Conta_amanha", proxima: "c5_09k" }
    ], proxima: "c5_10" },
    c5_09k: { tipo: "narracao", texto: "Ele olha para a janela do quarto andar. Rápido.", proxima: "c5_09k2" },
    c5_09k2: { quem: "kaito", texto: "Qualquer coisa, liga.", proxima: "c5_09k3" },
    c5_09k3: { quem: "eu", texto: "Não vai acontecer nada.", proxima: "c5_09k4" },
    c5_09k4: { quem: "kaito", texto: "Liga mesmo assim.", proxima: "c5_10" },
    c5_10: { tipo: "narracao", texto: "Ele só liga a moto quando a porta do prédio fecha atrás de mim. Eu fico um segundo parada no hall, ouvindo o motor sumir na esquina. Ele sempre espera a porta fechar. Eu nunca perguntei por quê.", proxima: "c6_01" },

    /* =================== CENA 6 — A LAN HOUSE =================== */
    c6_01: { roupa: "fora", tipo: "narracao", cenario: "sala-sn-noite", transicao: "tempo", legenda: "407, 21h30 — Cena 6", sprite: "ren", texto: "A tarde passa devagar. Eu durmo duas horas sem querer, em cima da cama. Quando acordo, já está escuro. Na sala, o Ren no sofá, com o gelo na costela, a TV ligada sem som. A minha mãe não vem hoje. O jantar é miojo, porque eu não arrisco o fogão de novo. Eu como sentada no chão, encostada no sofá, e a gente conversa sobre nada. Sobre a TV sem som. Sobre o vizinho que tosse.", proxima: "c6_02" },
    c6_02: { quem: "eu", texto: "Quando eu fico com raiva, eu vou na lan do bairro. Jogo até passar. Uma vez eu fiquei das quatro às sete da manhã. Quebrei um mouse.", proxima: "c6_03" },
    c6_03: { quem: "ren", texto: "Eu nunca entrei numa.", proxima: "c6_05" },
    c6_05: { quem: "eu", texto: "Nunca? Nem uma vez?", proxima: "c6_06" },
    c6_06: { quem: "ren", texto: "Eu tenho tudo em casa. Lugar que não serve pra nada, eu nunca tive permissão. Nem tempo. Ninguém nunca me chamou.", proxima: "c6_06b" },
    c6_06b: { quem: "eu", texto: "Que horas são?", proxima: "c6_06c" },
    c6_06c: { quem: "ren", texto: "Dez pras dez. Por quê?", proxima: "c6_07b" },
    c6_07b: { quem: "eu", texto: "Levanta.", proxima: "c6_07c" },
    c6_07c: { quem: "ren", texto: "São dez da noite. Tem o remédio.", proxima: "c6_07d" },
    c6_07d: { quem: "eu", texto: "Toma. Água. Pronto. A lan fecha à meia-noite. Dá tempo.", proxima: "c6_07e" },
    c6_07e: { quem: "ren", texto: "Você está falando sério.", proxima: "c6_08" },
    c6_08: { quem: "eu", texto: "Eu estou te chamando. Coloca o capuz. Ninguém vai te reconhecer de olho roxo e capuz.", proxima: "c6_08b" },
    c6_08b: { tipo: "narracao", texto: "Ele fica me olhando por muito tempo. Depois, devagar, segurando a costela, ele levanta. Pega o casaco. Puxa o capuz. Na porta, ele para e olha para trás, para a sala, como quem confere se não esqueceu nada. Ele não está acostumado a sair sem motivo.", proxima: "c6_08c" },
    c6_08c: { cenario: "rua-noite", tipo: "narracao", texto: "Lá fora, a rua está quase vazia. A gente anda devagar, no ritmo da costela dele, passando pela padaria fechada, pelo poste que pisca, pelo cachorro do mercadinho que levanta a cabeça e deita de novo. Ele não fala nada o caminho inteiro. Mas olha para tudo.", proxima: "c6_09" },
    c6_09: { tipo: "narracao", cenario: "lan-house", transicao: "tempo", legenda: "Lan house, 22h", texto: "A lan house às dez da noite é outro mundo. A luz azul das telas, o ventilador quente girando no teto, o barulho de tecla que nunca para. Gente mais velha, de fone, em silêncio, cada um no seu canto. O Ren para na porta, com a mão na costela, e fica olhando tudo como se precisasse de autorização para entrar.", proxima: "c6_10" },
    c6_10: { quem: "desconhecido", rotulo: "Dono da lan house", texto: "A menina do torneio! A essa hora? E trouxe... quem é esse?", proxima: "c6_11" },
    c6_11: { quem: "eu", texto: "Meu primo. Ele está gripado. Não chega perto. Máquina sete e oito.", proxima: "c6_12" },
    c6_12: { quem: "desconhecido", rotulo: "Dono da lan house", texto: "Primo. Com olho roxo de gripe. Eu não quero saber. Fecho à meia-noite.", proxima: "c6_12b" },
    c6_12b: { sprite: "ren", tipo: "narracao", texto: "A máquina sete fica no canto, do lado da janela. Ele senta devagar, com uma careta, e fica olhando para o teclado do mesmo jeito que olha para uma questão de física difícil. Eu sento na oito, do lado dele, e coloco o fone num ouvido só.", proxima: "c6_20" },
    c6_20: { quem: "eu", texto: "WASD anda. O mouse mira. Clique esquerdo ataca. Q, W, E, R são as habilidades. Não aperta tudo ao mesmo tempo.", proxima: "c6_21" },
    c6_21: { tipo: "narracao", texto: "Ele aperta tudo ao mesmo tempo. O cavaleiro dele morre sozinho, numa parede, em onze segundos.", proxima: "c6_23" },
    c6_23: { quem: "eu", texto: "Você morreu pra uma parede.", proxima: "c6_23b" },
    c6_23b: { quem: "ren", texto: "Eu vi.", proxima: "c6_23c" },
    c6_23c: { quem: "eu", texto: "Pra uma parede, Ren.", proxima: "c6_23d" },
    c6_23d: { quem: "ren", texto: "A parede estava no caminho.", proxima: "c6_23e" },
    c6_23e: { quem: "eu", texto: "A parede não se mexe!", proxima: "c6_25" },
    c6_25: { quem: "ren", texto: "De novo.", proxima: "c6_25c" },
    c6_25c: { quem: "ren", texto: "Por que você joga isso?", proxima: "c6_25d" },
    c6_25d: { quem: "eu", texto: "Porque aqui eu sei exatamente quanta força eu tenho. Eu aperto um botão, sai um golpe do tamanho que eu quero. Lá fora, eu seguro um portão e ele entorta.", proxima: "c6_25d2" },
    c6_25d2: { tipo: "pensamento", texto: "A força existe pra proteger, nunca pra ferir. A minha mãe me fez repetir isso a infância inteira. Ninguém me ensinou o que fazer com ela quando eu estou com raiva.", proxima: "c6_25e" },
    c6_25e: { quem: "ren", texto: "E o mouse?", proxima: "c6_25f" },
    c6_25f: { quem: "eu", texto: "O mouse foi exceção.", proxima: "c6_25g" },
    c6_25g: { quem: "ren", texto: "...Eu vou tomar cuidado com o meu.", proxima: "c6_esc_l" },

    // ▶ ESCOLHA — Entre as partidas
    c6_esc_l: { escolhas: [
      { texto: "A. “Se você pudesse ir em qualquer lugar, um lugar que não serve pra nada, onde você ia?”", proxima: "c6_la_1", pontos: {}, flags: ["Lugar_inutil"] },
      { texto: "B. “O que você fazia sexta à noite? Antes?”", proxima: "c6_lb_1", pontos: {}, flags: ["Sexta_antes"] },
      { texto: "C. “Me ensina alguma coisa que você sabe. Em troca do jogo.”", proxima: "c6_lc_1", pontos: {}, flags: ["Troca_Ren"] }
    ]},
    c6_la_1: { quem: "eu", texto: "Se você pudesse ir em qualquer lugar, um lugar que não serve pra nada, onde você ia?", proxima: "c6_la_3" },
    c6_la_3: { quem: "ren", texto: "Praia. Fora de temporada. Com chuva. Sem ninguém. Só pra ver o mar fazendo barulho sem precisar de mim pra nada.", proxima: "c6_la_4" },
    c6_la_4: { quem: "eu", texto: "Isso é muito específico.", proxima: "c6_la_5" },
    c6_la_5: { quem: "ren", texto: "Eu tive muito tempo pra pensar.", proxima: "c6_26" },
    c6_lb_1: { quem: "eu", texto: "O que você fazia sexta à noite? Antes?", proxima: "c6_lb_2" },
    c6_lb_2: { quem: "ren", texto: "Jantar às oito. Mesa comprida. Ninguém fala. Depois, quarto. Lição. Luz apagada às onze. Toda sexta igual a quinta.", proxima: "c6_lb_3" },
    c6_lb_3: { quem: "eu", texto: "E hoje?", proxima: "c6_lb_4" },
    c6_lb_4: { quem: "ren", texto: "Hoje eu comi miojo no chão e morri pra uma parede.", proxima: "c6_lb_4b" },
    c6_lb_4b: { quem: "eu", texto: "Isso é bom ou ruim?", proxima: "c6_lb_4c" },
    c6_lb_4c: { quem: "ren", texto: "...Clica em jogar.", proxima: "c6_26" },
    c6_lc_1: { quem: "eu", texto: "Me ensina alguma coisa que você sabe. Em troca do jogo.", proxima: "c6_lc_2" },
    c6_lc_2: { quem: "ren", texto: "Ovo.", proxima: "c6_lc_3" },
    c6_lc_3: { quem: "eu", texto: "Ovo é impossível pra mim. Você viu o teto.", proxima: "c6_lc_4" },
    c6_lc_4: { quem: "ren", texto: "Eu vi o teto. Por isso é uma troca justa.", proxima: "c6_26" },

    // (todas as opções continuam aqui)
    c6_26: { tipo: "narracao", transicao: "tempo", legenda: "23h", texto: "O tempo passa sem a gente perceber. Lá fora, a rua vai ficando cada vez mais quieta. Aqui dentro, o Ren já não aperta tudo ao mesmo tempo. Ele joga do jeito que faz tudo: calado, sério, sem desperdiçar movimento. Erra e não reclama. Aprende em silêncio. Lá pela décima partida, ele ganha um duelo.", proxima: "c6_27" },
    c6_27: { quem: "ren", texto: "Ganhei.", proxima: "c6_28" },
    c6_28: { quem: "eu", texto: "Ganhou. E você está sorrindo.", proxima: "c6_28b" },
    c6_28b: { quem: "ren", texto: "Não estou.", proxima: "c6_28c" },
    c6_28c: { quem: "eu", texto: "Está. Eu vi no reflexo da tela.", proxima: "c6_28d" },
    c6_28d: { quem: "ren", texto: "...A tela está suja.", proxima: "c6_31" },
    c6_31: { quem: "ren", texto: "Por que você me trouxe aqui? De verdade.", proxima: "c6_32" },
    c6_32: { quem: "eu", texto: "Porque ninguém nunca te chamou. Você mesmo falou. Agora alguém chamou. Não precisa ter outro motivo.", proxima: "c6_33" },
    c6_33: { quem: "ren", texto: "...De novo.", proxima: "c7_01" },

    c7_01: { tipo: "narracao", transicao: "tempo", legenda: "23h20 — Cena 7", sprite: null, texto: "Faltando pouco para a meia-noite, o sininho da porta toca. Eu olho por cima da tela e o meu coração para. O Victor. No balcão, com o fone no pescoço.", proxima: "c7_02" },
    c7_02: { quem: "desconhecido", rotulo: "Dono da lan house", texto: "Que cara é essa, Victor?", proxima: "c7_03" },
    c7_03: { quem: "victor", texto: "Nada. Uma hora. Qualquer máquina.", proxima: "c7_04" },
    c7_04: { tipo: "pensamento", texto: "O Victor não conta nada pra ninguém. Mas se ele vir o Ren, ele vai saber. E vai ficar olhando até entender o resto.", proxima: "c7_esc3" },

    // ▶ ESCOLHA 3 — O Victor na lan
    c7_esc3: { escolhas: [
      { texto: "A. Ir até o balcão antes que ele entre. Distrair o Victor com o assunto da moto.", proxima: "c7_3a_1", pontos: { victor: 2 }, flags: ["Distraiu_Victor"] },
      { texto: "B. Puxar o capuz do Ren até o nariz. “Não fala nada. Você é meu primo. Você está gripado.”", proxima: "c7_3b_1", pontos: {}, flags: ["Primo_gripado"] },
      { texto: "C. Ficar onde está. Se o Victor vir, ele viu.", proxima: "c7_3c_1", pontos: {}, flags: ["Deixou_ver"] }
    ]},
    c7_3a_1: { tipo: "narracao", texto: "Eu levanto antes que ele vire para o fundo da lan. Chego no balcão quando ele está pegando o troco.", proxima: "c7_3a_2" },
    c7_3a_2: { quem: "eu", texto: "Victor.", proxima: "c7_3a_3" },
    c7_3a_3: { quem: "victor", texto: "...Ué. O que você está fazendo aqui a essa hora?", proxima: "c7_3a_4" },
    c7_3a_4: { quem: "eu", texto: "Jogando. E a moto? Você achou o tanque já?", proxima: "c7_3a_5" },
    c7_3a_5: { quem: "victor", texto: "Amanhã. Sozinha? Sexta, meia-noite, sozinha na lan?", proxima: "c7_3a_6" },
    c7_3a_6: { quem: "eu", texto: "O tanque tem que ser o original, né? Senão não é a mesma moto.", proxima: "c7_3a_7" },
    c7_3a_7: { tipo: "narracao", texto: "Ele estreita os olhos. Olha por cima do meu ombro, para o fundo da lan.", proxima: "c7_3a_8" },
    c7_3a_8: { quem: "victor", texto: "Quem é aquele do lado da sua máquina? De capuz?", proxima: "c7_3a_9" },
    c7_3a_9: { quem: "eu", texto: "Ninguém. E a cor? Você falou que era verde. Verde escuro ou verde claro?", proxima: "c7_3a_10" },
    c7_3a_10: { quem: "victor", texto: "Escuro. ...Ninguém de capuz às onze da noite, do seu lado, na máquina sete.", proxima: "c7_3a_11" },
    c7_3a_11: { quem: "eu", texto: "E se o tanque do ferro-velho estiver amassado? Dá pra desamassar ou tem que trocar?", proxima: "c7_3a_12" },
    c7_3a_12: { quem: "victor", texto: "Dá pra desamassar. Demora. ...Você está mudando de assunto.", proxima: "c7_3a_13" },
    c7_3a_13: { quem: "eu", texto: "Eu estou perguntando da moto do seu pai. Você quer falar dela ou não quer?", proxima: "c7_3a_14" },
    c7_3a_14: { tipo: "narracao", texto: "Ele fica quieto. Eu acertei onde não devia. Ele olha para o fundo da lan mais uma vez. Depois para mim.", proxima: "c7_3a_15" },
    c7_3a_15: { quem: "victor", texto: "...Quero.", proxima: "c7_3a_16" },
    c7_3a_16: { tipo: "narracao", texto: "E ele fala. Do carburador, do banco que ele vai refazer, do barulho que o motor fazia quando o pai chegava em casa. Oito minutos, de costas para o fundo da lan. Eu escuto de verdade. Lá atrás, a máquina sete apaga, e o Ren abaixa a cabeça na mesa, fingindo dormir.", proxima: "c7_3a_17" },
    c7_3a_17: { quem: "victor", texto: "Amanhã, dez horas. ...E fala pro seu “ninguém” que ele segura a costela quando levanta.", proxima: "c7_05" },
    c7_3b_1: { quem: "eu", texto: "Não fala nada. Você é meu primo. Você está gripado.", proxima: "c7_3b_2" },
    c7_3b_2: { tipo: "narracao", texto: "Ele puxa o capuz e tosse. Uma tosse falsa que dói na costela de verdade. O Victor para atrás da cadeira dele.", proxima: "c7_3b_3" },
    c7_3b_3: { quem: "victor", texto: "Quem é?", proxima: "c7_3b_4" },
    c7_3b_4: { quem: "eu", texto: "Meu primo. Ele está gripado. Não chega perto.", proxima: "c7_3b_5" },
    c7_3b_5: { quem: "victor", texto: "Seu primo está andando pra parede.", proxima: "c7_3b_6" },
    c7_3b_6: { tipo: "narracao", texto: "O Ren, sem falar nada, desafia o Victor para um duelo. Quarenta segundos depois, o Victor perde.", proxima: "c7_3b_7" },
    c7_3b_7: { quem: "victor", texto: "...Gripado assim. Imagina saudável.", proxima: "c7_3b_8" },
    c7_3b_8: { tipo: "narracao", texto: "Ele olha um segundo a mais para o capuz. Depois vai para outra máquina, sem perguntar nada.", proxima: "c7_05" },
    c7_3c_1: { tipo: "narracao", texto: "Eu fico parada. O Victor para atrás da máquina sete. Olha o capuz. O olho roxo aparecendo por baixo. Ele quase entende.", proxima: "c7_3c_2" },
    c7_3c_2: { tipo: "narracao", texto: "O celular dele toca.", proxima: "c7_3c_3" },
    c7_3c_3: { quem: "victor", texto: "...Oi, mãe. Não. Tô indo. Tô na esquina. Tá. Tchau.", proxima: "c7_3c_4" },
    c7_3c_4: { quem: "desconhecido", rotulo: "Dono da lan house", texto: "Ei! E a sua hora?", proxima: "c7_3c_5" },
    c7_3c_5: { quem: "victor", texto: "Fica pra você.", proxima: "c7_05" },

    // (todas as opções continuam aqui)
    c7_05: { sprite: "ren", tipo: "narracao", cenario: "beco-noite", texto: "Lá fora, a noite está fria e quieta. Eu solto o ar que estava segurando desde o sininho. O Ren está do meu lado, de capuz, com a mão na costela, respirando devagar.", proxima: "c7_06" },
    c7_06: { quem: "ren", texto: "Ele quase me viu.", proxima: "c7_07" },
    c7_07: { quem: "eu", texto: "Quase.", proxima: "c7_08" },
    c7_08: { quem: "ren", texto: "Ele é seu amigo.", proxima: "c7_09" },
    c7_09: { quem: "eu", texto: "É.", proxima: "c7_10" },
    c7_10: { quem: "ren", texto: "E mesmo assim você mentiu pra ele. Por mim.", proxima: "c7_10b" },
    c7_10b: { quem: "eu", texto: "Eu não menti. Eu só não falei.", proxima: "c7_11" },
    c7_11: { quem: "ren", texto: "Vocês são todos muito estranhos.", proxima: "c7_12" },
    c7_12: { quem: "eu", texto: "Você morreu pra uma parede hoje.", proxima: "c7_13" },
    c7_13: { quem: "ren", texto: "Uma vez.", proxima: "c7_14" },
    c7_14: { quem: "eu", texto: "Três.", proxima: "c7_14b" },
    c7_14b: { quem: "ren", texto: "...Três.", proxima: "c7_15" },
    c7_15: { tipo: "narracao", texto: "A gente volta devagar. A rua está vazia, só o barulho dos nossos passos e um rádio ligado em alguma janela. Na esquina da padaria, ele para. Olha para trás, para a luz da lan acesa no fim da rua, pequena, azul.", proxima: "c7_16" },
    c7_16: { quem: "ren", texto: "...A gente pode voltar? Outro dia?", proxima: "c7_17" },
    c7_17: { tipo: "pensamento", texto: "O Ren, pedindo uma coisa. Sem oferecer nada em troca.", proxima: "c7_18" },
    c7_18: { quem: "eu", texto: "Quando a costela deixar. A máquina sete é sua.", proxima: "c7_18b" },
    c7_18b: { quem: "ren", texto: "A sete.", proxima: "c7_18c" },
    c7_18c: { quem: "eu", texto: "A sete.", proxima: "c7_19" },
    c7_19: { tipo: "narracao", texto: "O resto do caminho, ele não segura a costela. Eu reparo na metade da subida da escada. Ele esqueceu que doía.", proxima: "r_cam" },

    /* =================== ROTA — SEXTA À NOITE =================== */
    r_cam: { caminhos: [
      { flag: "Rota_Kaito", proxima: "rk_01" },
      { flag: "Rota_Takeo", proxima: "rt_01" },
      { flag: "Rota_Blake", proxima: "rb_01" },
      { flag: "Rota_Ryuji", proxima: "rr_01" },
      { flag: "Rota_Victor", proxima: "rv_01" }
    ], proxima: "rk_01" },

    // ---------- Rota Kaito ----------
    rk_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 0h40", sprite: null, texto: "Meia-noite e quarenta. O Kaito.", proxima: "rk_02" },
    rk_02: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Fechei a loja agora. O tio mandou guardar um pote de lámen pra você. Amanhã eu levo. Ainda quente, se der.", proxima: "rk_03" },
    rk_03: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Passei a pomada.", proxima: "rk_esc" },
    rk_esc: { escolhas: [
      { texto: "A. “Fala pro tio que ele tem fã.”", proxima: "rk_a1", pontos: { kaito: 2 }, flags: ["Tio_tem_fa"] },
      { texto: "B. “Você ainda está acordado?”", proxima: "rk_b1", pontos: { kaito: 2 }, flags: ["Ainda_acordado"] },
      { texto: "C. “Amanhã eu te conto uma coisa. Pessoalmente.”", proxima: "rk_c1", pontos: { kaito: 3 }, flags: ["Conto_amanha_lan"] }
    ]},
    rk_a1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Vou falar. Ele vai ficar insuportável. Mas eu falo.", proxima: "r_fim" },
    rk_b1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Lavando panela. Você comeu alguma coisa de noite?", proxima: "rk_b2" },
    rk_b2: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Miojo. Amanhã eu te explico o resto.", proxima: "r_fim" },
    rk_c1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Que coisa?", proxima: "rk_c2" },
    rk_c2: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Pessoalmente.", proxima: "rk_c3" },
    rk_c3: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Tá. Dorme.", proxima: "r_fim" },

    // ---------- Rota Takeo ----------
    rt_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 0h40", sprite: null, texto: "Meia-noite e quarenta. O Takeo me manda uma foto: a moto dele, na garagem, coberta com uma capa. Do lado, a chave, em cima de um pano dobrado.", proxima: "rt_02" },
    rt_02: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "O médico liberou o braço. Segunda eu volto de moto. Eu passei a tarde limpando ela. Se quiser carona algum dia, a garupa está vazia.", proxima: "rt_esc" },
    rt_esc: { escolhas: [
      { texto: "A. “Eu quero ver você subindo nela de novo.”", proxima: "rt_a1", pontos: { takeo: 3 }, flags: ["Ver_Takeo_moto"] },
      { texto: "B. “Vai devagar no começo, Takeo.”", proxima: "rt_b1", pontos: { takeo: 3 }, flags: ["Devagar_Takeo"] },
      { texto: "C. “Obrigada por não perguntar da carteira vazia.”", proxima: "rt_c1", pontos: { takeo: 3 }, flags: ["Nao_perguntou_Takeo"] }
    ]},
    rt_a1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Segunda, na frente da escola. Eu vou fingir que é normal. Não vai ser.", proxima: "r_fim" },
    rt_b1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Devagar. Eu prometo. O braço ainda lembra do chão.", proxima: "r_fim" },
    rt_c1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu não pergunto. Quando você quiser contar, eu escuto. Eu sou bom em escutar.", proxima: "r_fim" },

    rb_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 0h40", sprite: null, texto: "Meia-noite e quarenta. O Blake.", proxima: "rb_02" },
    rb_02: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Eu passei de moto na frente da lan às onze. Vi você pela vitrine, com alguém de capuz na máquina do lado. A carteira do Ren está vazia desde quinta. Eu não sou o Victor. Eu pergunto.", proxima: "rb_esc" },
    rb_esc: { escolhas: [
      { texto: "A. “Confia em mim mais um pouco, Blake.”", proxima: "rb_a1", pontos: { blake: 3 }, flags: ["Confia_mais_Blake"] },
      { texto: "B. “Era meu primo. Ele está gripado.”", proxima: "rb_b1", pontos: { blake: 2 }, flags: ["Gripe_forte"] },
      { texto: "C. “Não conta pro Kaito. Ainda não.”", proxima: "rb_c1", pontos: { blake: 3 }, flags: ["Nao_conta_Blake"] }
    ]},
    rb_a1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Mais um pouco. Depois eu pergunto direito.", proxima: "r_fim" },
    rb_b1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Vou fingir que acredito. Porque é você.", proxima: "r_fim" },
    rb_c1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Eu não conto. Mas se alguém estiver te colocando em perigo, eu conto pra todo mundo.", proxima: "r_fim" },

    // ---------- Rota Ryuji ----------
    rr_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 0h40", sprite: null, texto: "Meia-noite e quarenta, uma mensagem do Ryuji.", proxima: "rr_02" },
    rr_02: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "O do primeiro ano pediu desculpa pra Hana de novo. Por escrito. Sozinho. Eu nem pedi. A diretoria quer chamar a minha mãe na segunda. Valeu a pena.", proxima: "rr_esc" },
    rr_esc: { escolhas: [
      { texto: "A. “A Hana sabe?”", proxima: "rr_a1", pontos: { ryuji: 3 }, flags: ["Hana_sabe_Ryuji"] },
      { texto: "B. “Da próxima vez, me chama antes da bandeja.”", proxima: "rr_b1", pontos: { ryuji: 3 }, flags: ["Chama_antes"] },
      { texto: "C. “Ryuji, sua mãe vai te matar.”", proxima: "rr_c1", pontos: { ryuji: 3 }, flags: ["Mae_Ryuji_mata"] }
    ]},
    rr_a1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "Não. E não conta. Ela ia ficar com vergonha. Eu fico com a advertência.", proxima: "r_fim" },
    rr_b1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "Você ia fazer pior. Eu vi o portão.", proxima: "r_fim" },
    rr_c1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "Ela desistiu de brigar comigo no oitavo ano. Agora ela só suspira. É pior.", proxima: "r_fim" },

    // ---------- Rota Victor ----------
    rv_01: { caminhos: [
      { flag: "Primo_gripado", proxima: "rv_02p" }
    ], proxima: "rv_02" },
    rv_02p: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 0h40", sprite: null, texto: "Meia-noite e quarenta. O Victor, que quase nunca manda mensagem.", proxima: "rv_03p" },
    rv_03p: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Eu perdi pro seu primo em quarenta segundos. Amanhã eu vou no ferro-velho de qualquer jeito.", proxima: "rv_esc_p" },
    rv_esc_p: { escolhas: [
      { texto: "A. “O meu primo mandou dizer que quer revanche.”", proxima: "rv_a1", pontos: { victor: 3 }, flags: ["Revanche_primo"] },
      { texto: "B. “Eu vou no ferro-velho. Me espera no portão.”", proxima: "rv_b1", pontos: { victor: 3 }, flags: ["Espera_portao"] },
      { texto: "C. “Você fez o dia de muita gente hoje, Victor.”", proxima: "rv_c1", pontos: { victor: 3 }, flags: ["Fez_o_dia"] }
    ]},
    rv_02: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 0h40", sprite: null, texto: "Meia-noite e quarenta. O Victor, que quase nunca manda mensagem.", proxima: "rv_03" },
    rv_03: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Amanhã eu vou no ferro-velho de qualquer jeito. Só falando.", proxima: "rv_esc" },
    rv_esc: { escolhas: [
      { texto: "A. “Me mostra a moto quando ela ligar.”", proxima: "rv_a2", pontos: { victor: 3 }, flags: ["Mostra_moto"] },
      { texto: "B. “Eu vou no ferro-velho. Me espera no portão.”", proxima: "rv_b1", pontos: { victor: 3 }, flags: ["Espera_portao"] },
      { texto: "C. “Você fez o dia de muita gente hoje, Victor.”", proxima: "rv_c1", pontos: { victor: 3 }, flags: ["Fez_o_dia"] }
    ]},
    rv_a1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Quando ele sarar. Eu não jogo contra gripado.", proxima: "r_fim" },
    rv_a2: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Se ela ligar. Ninguém nunca pediu pra ver.", proxima: "r_fim" },
    rv_b1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Dez horas. Eu chego antes. Eu sempre chego antes.", proxima: "r_fim" },
    rv_c1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Eu não fiz o dia de ninguém. Mas valeu.", proxima: "r_fim" },

    /* =================== FIM =================== */
    r_fim: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 1h", sprite: null, texto: "Uma da manhã. Eu não consigo dormir. Da sala, pela fresta da porta, eu ouço um barulho baixinho. Clique, clique, clique. O Ren está no meu celular velho, com o volume no mínimo, assistindo tutorial do cavaleiro de armadura.", proxima: "f_02" },
    f_02: { tipo: "pensamento", texto: "Ele vai voltar na lan. E da próxima vez ele vai admitir que sorriu.", proxima: "f_03" },
    f_03: { tipo: "pensamento", texto: "Amanhã eu conto pro Kaito. Ele vai ficar bravo por eu não ter avisado. E vai ter razão. Mas foi uma sexta boa. Faz tempo que eu não tinha uma sexta boa.", proxima: "ep_fim" },

    // Fim do Capítulo 52 (crie a entrada "capitulo52" em dados/capitulos.js).
    ep_fim: { fim: "capitulo52" }
  }
});

/*
 * GANCHOS PARA O CAPÍTULO 53 (anotações do roteiro)
 *  • CAFÉ DA MANHÃ: o Ren fez ovo mexido com cebolinha, pão na chapa em triângulo, mamão sem semente, café no coador de pano.
 *    Com uma mão na costela. "Eu comi a lasanha." (ele não sabe receber sem devolver). A marca do ovo explodido no teto.
 *    Primeira vez que ela ouve ele rir. ("Na minha casa a cozinheira vai embora às seis. Depois das seis, ou eu aprendia, ou não comia.")
 *  • A MÃE: não aparece. Mandou mensagem às 6h: dobrou o plantão (cobrindo a Célia), volta sábado às 8h.
 *    "Remédio do Ren às 2 e às 10. Ele NÃO chega perto do fogão." O Ren: "Ela não precisa saber." / SN: "Ela sempre sabe."
 *  • KAITO: bolinho de queijo da padaria, como todo dia ("É caminho." Não é.). Queimadura de panela nas costas da mão.
 *    Na saída ela manda ele passar pomada; na Rota Kaito ele avisa: "Passei a pomada." Onigiri de salmão (o tio faz de ameixa).
 *    Caminho mais comprido na volta (ele não quer chegar na loja ainda). "Qualquer coisa, liga." / "Liga mesmo assim."
 *  • ESCOLA: a Hana não comemora a Serena sentando sozinha ("é ruim pra qualquer um"); a Mio fica com o "bem feito" pelas três.
 *    (Cortados: o Takeo e o balanceamento; o Victor imitando o Kaito.)
 *    O VICTOR chamou a SN pro sábado: ferro-velho da avenida + barraca de pastel. Não é peça pra oficina: é uma moto pra ele, do mesmo modelo da do pai, que vendeu a dele antes de ir embora. Falta o tanque original.
 *    (Vai_ferro_velho: 10h no portão / Ferro_velho_Takeo: o Takeo vai pra aprender e carregar peça / Outro_sabado).
 *    O RYUJI: 3ª advertência do mês (segurou a bandeja de um do 1º ano até ele pedir desculpa pra Hana). O VICTOR: banco do
 *    castigo de novo (entrou pela janela). O TAKEO: volta de moto na segunda ("a garupa está vazia"). O Kaito fechou a loja com o tio até tarde.
 *  • LAN HOUSE (22h, depois do remédio das dez): o Ren nunca tinha ido ("Lugar que não serve pra nada, eu nunca tive permissão.
 *    Nem tempo. Ninguém nunca me chamou."). "Meu primo, gripado." Morreu pra parede em 11s.
 *    Entre as partidas: "Aqui eu sei exatamente quanta força eu tenho." + a regra da família ("a força existe pra proteger").
 *    (Lugar_inutil: praia fora de temporada, com chuva / Sexta_antes: "mesa comprida, ninguém fala" / Troca_Ren: ele ensina ovo).
 *    "Por que você me trouxe aqui?" / "Porque ninguém nunca te chamou." Na décima, ganhou um duelo. Sorriu no reflexo da tela.
 *    O VICTOR APARECEU e não descobriu (Distraiu_Victor: ele faz pergunta atrás de pergunta, ela responde com a moto do pai;
 *    no fim ele fala, mas avisa: "fala pro seu ninguém que ele segura a costela quando levanta" / Primo_gripado: o Ren ganhou do Victor no duelo,
 *    e o Victor ficou olhando o capuz um segundo a mais / Deixou_ver: a mãe do Victor ligou e ele saiu).
 *    "A gente pode voltar? Outro dia?" — o Ren pedindo sem oferecer nada em troca. "A máquina sete é sua."
 *  • Rota Blake: o Blake passou de moto na frente da lan, viu a SN pela vitrine com alguém de capuz e ligou isso à carteira vazia do Ren.
 *  • → NO 53: ela conta pro KAITO que levou o Ren na lan às 22h, sozinha, sem avisar. Ele não gosta nem um pouco. Ela sabe que ele tem razão.
 *
 * ESCOLHAS DO CAPÍTULO
 *  1 O café · 2 O sábado (Victor) · 3 Entre as partidas · 4 O Victor na lan · Rota (1 por rota)
 *
 * FLAGS NOVAS
 *  Onde_aprendeu · Amanha_faco_eu · Obrigada_cafe · Lugar_inutil · Sexta_antes · Troca_Ren
 *  · Vai_ferro_velho · Ferro_velho_Takeo · Outro_sabado
 *  Distraiu_Victor · Primo_gripado · Deixou_ver · Tio_tem_fa · Ainda_acordado · Conto_amanha_lan
 *  Ver_Takeo_moto · Devagar_Takeo · Nao_perguntou_Takeo · Confia_mais_Blake · Gripe_forte · Nao_conta_Blake
 *  Hana_sabe_Ryuji · Chama_antes · Mae_Ryuji_mata · Revanche_primo · Mostra_moto · Espera_portao · Fez_o_dia
 */