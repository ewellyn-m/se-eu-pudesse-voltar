/*
 * =====================================================================
 *  CAPÍTULO 56 — Bom dia
 *  Terça-feira, o dia seguinte ao Capítulo 55.
 * =====================================================================
 *
 *  ROTAS: usa a flag do Cap. 27 (Rota_Kaito · Rota_Takeo · Rota_Blake · Rota_Ryuji · Rota_Victor).
 *
 *  NARRAÇÃO: primeira pessoa, na voz da SN, no presente. Com respiro.
 *
 *  CONTEXTO (Cap. 55)
 *    • Kaito e Serena: dupla de história por quinze dias (bloco B). O pote foi montado pela representante, amiga da Serena.
 *    • Boato: "a SN estava com outro e o Kaito mentiu pra não passar vergonha." Ninguém da escola sabe que era o Ren.
 *    • A Serena marcou a reunião de hoje NA LOJA DO TIO, ligando direto pra ele. Story: "amanhã, no lugar de sempre."
 *    • O Ryuji levou advertência. Ainda bravo.
 *
 *  ACONTECIMENTO PRINCIPAL
 *    • O REN VOLTA PRA ESCOLA. A "gripe" acaba. Ele é da sala da SN, junto com o Takeo.
 *    • O Takeo e o Ren na mesma sala depois do domingo: "Bom dia." / "...Bom dia."
 *    • O Ren cumpre a promessa: não chega perto dos meninos. Come sozinho. As meninas ainda reparam nele (o bonitão
 *      do sorriso de propaganda), mas ele não sorri mais. O Ryuji fica irritado de ver; a SN conversa e ele se acalma.
 *    • Quatro da tarde, a loja do tio: a Serena na mesa com o Kaito e os cadernos. A SN no balcão, como cliente.
 *      O tio no meio, sem saber de nada. (É a reunião do trabalho de história: a entrevista com o tio.) Quando namoravam, Kaito e Serena vinham toda quinta. Com a SN ali,
 *      a Serena fica irritada e passa a falar mais com o Kaito, alto ("Kai", lembranças, foto antiga), pra provocar.
 *    • Gancho: gente do pai do Ren no portão da escola.
 *
 *  REGRAS
 *    • A Serena manipula, nunca explica o plano. Tem 17 anos: chata e ridícula, mas madura (cronograma, entrevista,
 *      foto pra parede), nada infantil. Sem cena de flerte. Drama por plateia, espaço e memória.
 *    • Ryuji: irritado, emburrado, bufa. Não é agressivo.
 *    • A mãe da SN fora de cena. O Ren fala pouco. Sem narrar roupa. Sem flashback. Sem xadrez.
 *    • A escola não descobre que o encapuzado era o Ren.
 *
 *  PERSONAGENS
 *    Ren, Kaito, Mio, Hana, Akane, Takeo, Ryuji, Blake, Victor, Serena, Tio do Kaito, Professora.
 *    Ren, Victor e Tio do Kaito aparecem com imagem (quem: "ren" / "victor" / "tio_kaito"). Sem imagem: Professora, Homem do carro.
 *
 *  CENÁRIOS
 *    sala-sn · frente-casa-sn · rua · sala-de-aula · patio · corredor · saida-colegio · loja-lamen · sala-sn-noite ·
 *    quarto-sn-noite · cozinha-sn-noite. Escola: uniforme; em casa à noite: roupa "fora".
 *
 */
Roteiro.registrar("capitulo56", {
  inicio: "c1_01",
  cenas: {

    /* =================== CENA 1 — A PORTA =================== */
    c1_01: { roupa: null, tipo: "narracao", cenario: "sala-sn", transicao: "tempo", legenda: "Terça, 6h20 — Cena 1", sprite: null, texto: "Eu saio do quarto e paro no corredor. O sofá está arrumado. O cobertor dobrado em quatro, o travesseiro em cima, quadrado. Como se ninguém tivesse dormido ali.", proxima: "c1_02" },
    c1_02: { sprite: "ren", tipo: "narracao", texto: "O Ren está na porta da cozinha, de mochila no ombro. A minha mochila velha, a de zíper quebrado que eu emprestei. Ele segura a alça com uma mão e a costela com a outra.", proxima: "c1_03" },
    c1_03: { quem: "eu", texto: "Você vai pra escola?", proxima: "c1_04" },
    c1_04: { quem: "ren", texto: "Gripe não dura uma semana. Se eu faltar mais, a escola liga pra casa. E em casa não tem ninguém que vá atender bem.", proxima: "c1_05" },
    c1_05: { tipo: "pensamento", texto: "Em casa. A casa do pai. Ele não fala o nome. Nunca fala.", proxima: "c1_06" },
    c1_06: { quem: "ren", texto: "E eu prometi pros seus amigos que não chegava perto. Eu não prometi que sumia. Tem diferença.", proxima: "c1_esc1" },

    // ▶ ESCOLHA 1 — O Ren voltando
    c1_esc1: { escolhas: [
      { texto: "A. “E a costela? Você aguenta seis aulas sentado?”", proxima: "c1_1a1", pontos: {}, flags: ["Costela_escola"] },
      { texto: "B. “Tá. Mas no intervalo, se ficar ruim, você me procura.”", proxima: "c1_1b1", pontos: {}, flags: ["Me_procura"] },
      { texto: "C. “Você está com medo.” Não é pergunta.", proxima: "c1_1c1", pontos: {}, flags: ["Medo_Ren"] }
    ]},
    c1_1a1: { quem: "ren", texto: "Aguento. Eu sento torto. Ninguém repara em quem senta torto no fundo da sala.", proxima: "c1_10" },
    c1_1b1: { quem: "ren", texto: "Eu não vou te procurar na frente de todo mundo. ...Mas se ficar ruim, eu levanto a mão e vou pra enfermaria. Prometo isso.", proxima: "c1_10" },
    c1_1c1: { tipo: "narracao", texto: "Ele não nega. Ele olha para a porta da sala, a de saída. Fica olhando um tempo.", proxima: "c1_1c2" },
    c1_1c2: { quem: "ren", texto: "Eu sempre entrei naquela sala sorrindo. O sorriso que todo mundo gosta. Hoje eu não tenho sorriso pra usar. Não sei o que eles vão ver.", proxima: "c1_10" },
    c1_10: { tipo: "narracao", texto: "Lá embaixo, a moto. Seis e cinquenta. Nós dois olhamos para a janela ao mesmo tempo.", proxima: "c1_11" },
    c1_11: { cenario: "frente-casa-sn", tipo: "narracao", sprite: "kaito", texto: "Na frente do prédio, o Kaito já está com o capacete vermelho na mão. Quando vê o Ren sair atrás de mim, ele não fala nada. Mas o capacete fica parado no ar, no meio do caminho.", proxima: "c1_12" },
    c1_12: { quem: "ren", texto: "Eu vou a pé. Chego dez minutos depois de vocês. Ninguém vê a gente chegando junto.", proxima: "c1_13" },
    c1_13: { quem: "kaito", texto: "São vinte minutos a pé. Com essa costela, quarenta.", proxima: "c1_14" },
    c1_14: { quem: "ren", texto: "Então eu chego atrasado. Ninguém vai notar.", proxima: "c1_esc2" },

    // ▶ ESCOLHA 2 — Como chegar
    c1_esc2: { escolhas: [
      { texto: "A. Ir de moto com o Kaito, como sempre. O Ren vai no tempo dele.", proxima: "c1_2a1", pontos: { kaito: 2 }, flags: ["Moto_sempre_56"] },
      { texto: "B. Devolver o capacete. “Hoje eu vou a pé com ele. Até a esquina da escola.”", proxima: "c1_2b1", pontos: {}, flags: ["A_pe_Ren_56"] },
      { texto: "C. Olhar pro Kaito. “Leva ele. Eu vou de ônibus.”", proxima: "c1_2c1", pontos: { kaito: 1 }, flags: ["Kaito_leva_Ren"] }
    ]},
    c1_2a1: { tipo: "narracao", texto: "Eu pego o capacete. O Ren já está andando, devagar, pela calçada. O Kaito espera ele dobrar a esquina antes de ligar a moto.", proxima: "c1_2a2" },
    c1_2a2: { quem: "kaito", texto: "Ele vai chegar. Eu passo por ele no caminho. Devagar. Só pra ver.", proxima: "c1_2a3" },
    c1_2a3: { cenario: "rua", tipo: "narracao", texto: "E passa. Na avenida, a moto reduz do lado de um menino andando torto com uma mochila de zíper quebrado. O Kaito não buzina, não para. Só anda do lado dele meio quarteirão. Depois acelera.", proxima: "c2_01" },
    c1_2b1: { tipo: "narracao", texto: "O Kaito olha para mim. Para o Ren. Pendura o capacete de volta no guidão sem discutir.", proxima: "c1_2b2" },
    c1_2b2: { quem: "kaito", texto: "Até a esquina. Depois cada um entra sozinho. Eu fico no portão.", proxima: "c1_2b3" },
    c1_2b3: { sprite: "ren", cenario: "rua", tipo: "narracao", texto: "A gente anda. O Ren não fala. Eu também não. No sinal da avenida, ele para para respirar e finge que está esperando o verde. Eu finjo que acredito. Na esquina da escola, ele me deixa ir na frente.", proxima: "c2_01" },
    c1_2c1: { tipo: "narracao", texto: "Silêncio. O Kaito olha para o Ren. O Ren olha para o Kaito. Os dois com a mesma cara de quem preferia levar um soco.", proxima: "c1_2c2" },
    c1_2c2: { quem: "ren", texto: "Não.", proxima: "c1_2c3" },
    c1_2c3: { quem: "kaito", texto: "Não.", proxima: "c1_2c4" },
    c1_2c4: { tipo: "narracao", texto: "Os dois ao mesmo tempo. Depois se olham, irritados por terem concordado. O Ren sai andando. Eu subo na moto. Pelo menos agora eu sei que eles concordam em alguma coisa.", proxima: "c2_01" },

    /* =================== CENA 2 — A SALA =================== */
    c2_01: { tipo: "narracao", cenario: "sala-de-aula", transicao: "tempo", legenda: "Primeira aula — Cena 2", sprite: null, texto: "Primeira aula. A professora de japonês escrevendo no quadro. A carteira do Ren, três lugares atrás de mim, vazia. Eu olho para o relógio da parede a cada dois minutos.", proxima: "c2_02" },
    c2_02: { tipo: "narracao", texto: "Às sete e trinta e oito, a porta abre.", proxima: "c2_03" },
    c2_03: { tipo: "narracao", efeito: "eco", texto: "A sala inteira para. A porta abriu no meio da aula. E quando todo mundo vê quem é, um murmúrio passa pelas carteiras das meninas, uma por uma. O Ren voltou. O Ren bonito, educado, do sorriso de propaganda, que sumiu uma semana. Duas meninas da frente arrumam o cabelo ao mesmo tempo, mesmo com o olho dele ainda meio roxo.", proxima: "c2_04" },
    c2_04: { tipo: "narracao", texto: "Quase todo mundo. A Mio arregala o olho. A Hana segura o braço dela. E o Takeo, na carteira de trás do Ren, levanta a cabeça do caderno e fica parado.", proxima: "c2_05" },
    c2_05: { quem: "desconhecido", rotulo: "Professora", texto: "Ren. Melhorou da gripe?", proxima: "c2_06" },
    c2_06: { quem: "ren", texto: "Melhorei.", proxima: "c2_07" },
    c2_07: { quem: "desconhecido", rotulo: "Professora", texto: "Pega a matéria com alguém depois. Senta.", proxima: "c2_08" },
    c2_08: { tipo: "narracao", texto: "Para chegar na carteira dele, o Ren tem que passar do lado da do Takeo. É um corredor de carteiras. Não tem outro caminho.", proxima: "c2_09" },
    c2_09: { tipo: "narracao", texto: "Ele anda devagar. Eu não sei se é a costela ou se é outra coisa. Quando ele chega do lado da carteira do Takeo, ele quase para. Quase. A mão dele aperta a alça da mochila.", proxima: "c2_10" },
    c2_10: { tipo: "pensamento", texto: "Eu não respiro. Eu tenho a impressão de que a sala inteira não respira. Mas é só eu. A sala inteira está copiando o quadro.", proxima: "c2_11" },
    c2_11: { quem: "takeo", sprite: "takeo", texto: "Bom dia.", proxima: "c2_12" },
    c2_12: { tipo: "narracao", texto: "Baixo. Só para ele. Sem sorriso. Sem raiva. Do jeito que o Takeo fala bom dia para a tia da cantina.", proxima: "c2_13" },
    c2_13: { tipo: "narracao", sprite: null, texto: "O Ren para de vez. Fica olhando para o Takeo um segundo inteiro. Todo mundo nessa sala dá bom dia pro Ren do sorriso. Ninguém nunca deu bom dia pro Ren sem sorriso. Eu sei disso. Ele sabe disso. O Takeo sabe disso.", proxima: "c2_14" },
    c2_14: { quem: "ren", texto: "...Bom dia.", proxima: "c2_15" },
    c2_15: { tipo: "narracao", texto: "E senta. Torto. No fundo. A sala continua copiando o quadro. Ninguém viu nada. Só eu. E a Mio, que agora está com a boca aberta virada para mim.", proxima: "c2_16" },
    c2_16: { quem: "mio", sprite: "mio", texto: "(sussurrando) O Takeo deu bom dia pro Ren. O TAKEO. Pro REN. O mundo vai acabar. Eu preciso escrever um testamento.", proxima: "c2_esc3" },

    // ▶ ESCOLHA 3 — Depois do bom dia
    c2_esc3: { escolhas: [
      { texto: "A. Virar pra trás e olhar pro Takeo. Só olhar.", proxima: "c2_3a1", pontos: { takeo: 3 }, flags: ["Olhou_Takeo_56"] },
      { texto: "B. Mandar mensagem pro Takeo embaixo da carteira: “obrigada.”", proxima: "c2_3b1", pontos: { takeo: 2 }, flags: ["Obrigada_Takeo_56"] },
      { texto: "C. “Mio. Ele estava gripado. Gente educada dá bom dia pra gente gripada.”", proxima: "c2_3c1", pontos: {}, flags: ["Gripado_educado"] }
    ]},
    c2_3a1: { tipo: "narracao", sprite: "takeo", texto: "Eu viro. O Takeo já está olhando para mim. Ele levanta os ombros, bem pouco. Como quem diz: eu não sei por que eu fiz isso. E volta para o caderno.", proxima: "c2_20" },
    c2_3b1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "não agradece. eu só dei bom dia. foi difícil. mas foi só bom dia.", proxima: "c2_20" },
    c2_3c1: { quem: "mio", sprite: "mio", texto: "Gente educada... SN, você está escondendo alguma coisa e eu vou descobrir. Não hoje. Hoje eu estou em choque.", proxima: "c2_20" },
    c2_20: { tipo: "narracao", sprite: null, transicao: "tempo", legenda: "Terceira aula", texto: "Na terceira aula, a Akane passa um bilhete. É da prima dela, do bloco B. Ela tirou foto do quadro da sala do Kaito.", proxima: "c2_21" },
    c2_21: { quem: "mensagem", rotulo: "Mensagem — prima da Akane", texto: "a serena chegou com um cronograma impresso pro trabalho. colorido. plastificado. leu em voz alta pra sala: “terça, 16h, entrevista na loja do tio do kaito. o tio já confirmou.” a sala fez uuuh. o kaito nem levantou a cabeça.", proxima: "c2_22" },
    c2_22: { tipo: "pensamento", texto: "Um cronograma plastificado. Ela não precisou falar de mim. Só precisou que a sala inteira soubesse onde ela vai estar às quatro. E com quem.", proxima: "c3_01" },

    /* =================== CENA 3 — O INTERVALO =================== */
    c3_01: { tipo: "narracao", cenario: "patio", transicao: "tempo", legenda: "Intervalo — Cena 3", sprite: "ren", texto: "No intervalo, o Ren não sai da sala. Depois sai. Depois vai até o canto mais longe do pátio, perto do muro dos fundos, onde ninguém senta porque bate sol demais. Ele senta ali. Sozinho. Com o pacote de bolacha que eu coloquei na mochila sem ele ver. Duas meninas do segundo ano passam perto, devagar. Uma fala oi. Ele responde com a cabeça, sem o sorriso de antes. Elas vão embora cochichando, decepcionadas.", proxima: "c3_02" },
    c3_02: { tipo: "narracao", texto: "Do outro lado do pátio, perto da cantina, o Ryuji para no meio de uma frase. Ele viu. Viu o Ren. Viu as meninas. O sorriso some. Ele bufa, cruza os braços e fala alguma coisa para o Blake que eu não ouço, mas consigo imaginar.", proxima: "c3_03" },
    c3_03: { tipo: "narracao", texto: "O Ren não olha para ele. Ele olha para a bolacha. Ele está cumprindo a promessa. Não chega perto. Mas também não some.", proxima: "c3_04" },
    c3_04: { tipo: "pensamento", texto: "O Ryuji não vai fazer nada. Ele prometeu pro Takeo. Mas a cara dele está ficando vermelha de um jeito que eu conheço. E ninguém aguenta o Ryuji emburrado por muito tempo. Nem ele mesmo.", proxima: "c3_esc4" },

    // ▶ ESCOLHA 4 — O intervalo (livre)
    c3_esc4: { sugerir: true, escolhas: [
      { texto: "Ryuji — ele está bufando do outro lado do pátio.", proxima: "c3_r01", personagem: "ryuji", pontos: { ryuji: 2 }, flags: ["Intervalo_Ryuji_56"] },
      { texto: "Ren — sozinho no sol, do lado do muro.", proxima: "c3_n01", pontos: {}, flags: ["Intervalo_Ren_56"] },
      { texto: "Kaito — ele veio até o bloco A. Com cara de quem fugiu do bloco B.", proxima: "c3_k01", personagem: "kaito", pontos: { kaito: 2 }, flags: ["Intervalo_Kaito_56"] },
      { texto: "Blake — ele está olhando o Ryuji também.", proxima: "c3_b01", personagem: "blake", pontos: { blake: 2 }, flags: ["Intervalo_Blake_56"] },
      { texto: "Victor — no banco do castigo. De novo.", proxima: "c3_v01", personagem: "victor", pontos: { victor: 2 }, flags: ["Intervalo_Victor_56"] }
    ]},

    // ---------- Intervalo: Ryuji ----------
    c3_r01: { tipo: "narracao", sprite: "ryuji", texto: "Eu vou até ele. Ele está encostado na parede da cantina, de braço cruzado, olhando para o canto do sol como quem olha para uma conta que não fecha.", proxima: "c3_r02" },
    c3_r02: { quem: "ryuji", texto: "Olha isso. Ele voltou. E as meninas do segundo ano já estão em volta, igual antes. De olho roxo e tudo. Inacreditável.", proxima: "c3_r03" },
    c3_r03: { quem: "eu", texto: "Ele não chegou perto de ninguém, Ryuji. Elas que chegaram perto dele.", proxima: "c3_r04" },
    c3_r04: { quem: "ryuji", texto: "Pior ainda! Ele fez o que fez com o Takeo e continua sendo o bonitão da escola. Isso me irrita. Não é justo.", proxima: "c3_r05" },
    c3_r05: { quem: "eu", texto: "O Takeo deu bom dia pra ele hoje.", proxima: "c3_r06" },
    c3_r06: { tipo: "narracao", texto: "O Ryuji para. A cara dele faz uma coisa estranha. Como se alguém tivesse tirado o chão de baixo dele.", proxima: "c3_r07" },
    c3_r07: { quem: "ryuji", texto: "...Ele o quê?", proxima: "c3_resc" },
    c3_resc: { escolhas: [
      { texto: "A. “Se o Takeo consegue dar bom dia, você consegue não ficar bravo.”", proxima: "c3_ra1", pontos: { ryuji: 2 }, flags: ["Consegue_nao_bater"] },
      { texto: "B. “Fica bravo comigo, se quiser. Eu aguento. Mas deixa ele quieto.”", proxima: "c3_rb1", pontos: { ryuji: 3 }, flags: ["Patio_sem_Ryuji"] },
      { texto: "C. “Pergunta pro Takeo. Não pra mim.”", proxima: "c3_rc1", pontos: { ryuji: 2 }, flags: ["Pergunta_Takeo"] }
    ]},
    c3_ra1: { quem: "ryuji", texto: "Não é a mesma coisa. ...É quase a mesma coisa. Eu odeio quando você fala coisa certa.", proxima: "c3_r20" },
    c3_rb1: { tipo: "narracao", texto: "Ele olha para mim. Os braços descruzam devagar.", proxima: "c3_rb2" },
    c3_rb2: { quem: "ryuji", texto: "Eu não ia fazer nada. Eu só ia ficar bravo de longe. ...Tá. Eu fico bravo de mais longe ainda. Lá da quadra.", proxima: "c3_r20" },
    c3_rc1: { quem: "ryuji", texto: "Vou perguntar. E se ele falar que foi obrigado, eu fico bravo o dobro.", proxima: "c3_r20" },
    c3_r20: { tipo: "narracao", texto: "Ele bufa uma última vez. Depois descruza os braços, compra dois pastéis na cantina e me dá um sem perguntar. De vez em quando ele ainda olha para o canto do sol. Mas agora é só olhar.", proxima: "c4_01" },

    // ---------- Intervalo: Ren ----------
    c3_n01: { tipo: "narracao", texto: "Eu atravesso o pátio inteiro. Sinto os olhos nas costas. A menina de franja do segundo ano cutuca a amiga. Eu sento no sol, do lado do Ren, na mureta. Não muito perto. Uma mochila de distância.", proxima: "c3_n02" },
    c3_n02: { quem: "ren", texto: "Você não devia estar aqui. Estão olhando.", proxima: "c3_n03" },
    c3_n03: { quem: "eu", texto: "Estão olhando desde sábado. Pelo menos agora eu escolhi onde sentar.", proxima: "c3_n04" },
    c3_n04: { tipo: "narracao", texto: "Ele me estende o pacote de bolacha. Eu pego uma. Ele pega outra. A gente come no sol, sem falar.", proxima: "c3_n05" },
    c3_n05: { quem: "ren", texto: "O Takeo me deu bom dia.", proxima: "c3_n06" },
    c3_n06: { quem: "eu", texto: "Eu vi.", proxima: "c3_n07" },
    c3_n07: { quem: "ren", texto: "Eu passei a aula inteira tentando descobrir o que ele queria em troca. Não tem nada. Ele não quer nada. Eu não sei o que fazer com uma coisa que não quer nada.", proxima: "c3_nesc" },
    c3_nesc: { escolhas: [
      { texto: "A. “Não precisa fazer nada. Só aceita.”", proxima: "c3_na1", pontos: {}, flags: ["So_aceita"] },
      { texto: "B. “Um dia você devolve. Um bom dia de cada vez.”", proxima: "c3_nb1", pontos: {}, flags: ["Devolve_bom_dia"] },
      { texto: "C. “Bem-vindo de volta, Ren.”", proxima: "c3_nc1", pontos: {}, flags: ["Bem_vindo_Ren"] }
    ]},
    c3_na1: { quem: "ren", texto: "Aceitar é a parte difícil. Brigar eu sei.", proxima: "c3_n20" },
    c3_nb1: { quem: "ren", texto: "...Amanhã eu falo primeiro. Se ele não mudar de carteira.", proxima: "c3_n20" },
    c3_nc1: { tipo: "narracao", texto: "Ele vira o rosto para o muro. Mas eu vejo, de lado, o canto da boca dele. Não é um sorriso. É o lugar onde um sorriso ficaria, se ele soubesse fazer.", proxima: "c3_n20" },
    c3_n20: { tipo: "narracao", texto: "Do outro lado do pátio, perto da escada do bloco B, alguém está olhando para a gente. Cabelo arrumado, sorriso pronto. A Serena. Ela não está com o celular na mão. Ela só olha. E isso é pior.", proxima: "c4_01" },

    // ---------- Intervalo: Kaito ----------
    c3_k01: { tipo: "narracao", sprite: "kaito", texto: "O Kaito está encostado na grade do bloco A, que não é o bloco dele. Quando me vê, desencosta.", proxima: "c3_k02" },
    c3_k02: { quem: "kaito", texto: "Eu precisava de cinco minutos sem ninguém falando de nono ano.", proxima: "c3_k03" },
    c3_k03: { quem: "eu", texto: "O cronograma?", proxima: "c3_k04" },
    c3_k04: { quem: "kaito", texto: "Plastificado. Com cor. Ela leu pra sala inteira. Ela nem precisou olhar pra mim. Sabia que ia chegar em você.", proxima: "c3_k05" },
    c3_k05: { tipo: "narracao", texto: "Ele olha para o canto do sol. Vê o Ren. Fica olhando um tempo.", proxima: "c3_k06" },
    c3_k06: { quem: "kaito", texto: "Ele veio a pé. Chegou. Tá sentado. ...É mais do que eu achei que ele ia conseguir.", proxima: "c3_kesc" },
    c3_kesc: { escolhas: [
      { texto: "A. “E você? Vai conseguir quatro da tarde?”", proxima: "c3_ka1", pontos: { kaito: 3 }, flags: ["Quatro_da_tarde"] },
      { texto: "B. “Fica aqui os cinco minutos. Eu não falo de nono ano.”", proxima: "c3_kb1", pontos: { kaito: 3 }, flags: ["Cinco_minutos"] },
      { texto: "C. “Você não reagiu. Isso foi bom.”", proxima: "c3_kc1", pontos: { kaito: 2 }, flags: ["Tirou_pote"] }
    ]},
    c3_ka1: { quem: "kaito", texto: "Se você estiver no balcão, consigo.", proxima: "c3_k20" },
    c3_kb1: { tipo: "narracao", texto: "Ele fica. A gente encosta na grade, um do lado do outro, olhando o pátio. Eu falo do dever de matemática. Ele não responde nada. Mas, no terceiro minuto, os ombros dele descem dois centímetros.", proxima: "c3_k20" },
    c3_kc1: { quem: "kaito", texto: "Reagir é o que ela quer. Eu aprendi isso no nono ano. Demorei, mas aprendi.", proxima: "c3_k20" },
    c3_k20: { quem: "kaito", texto: "O sinal vai tocar. ...Quatro horas. Senta no banco do canto. O tio sempre esquece de cobrar quem senta no canto.", proxima: "c4_01" },

    // ---------- Intervalo: Blake ----------
    c3_b01: { tipo: "narracao", sprite: "blake", texto: "O Blake já está andando na direção do Ryuji quando eu chego do lado dele. Ele não para. Só fala, sem virar a cabeça.", proxima: "c3_b02" },
    c3_b02: { quem: "blake", texto: "Eu fico com o Ryuji. Você fica longe do Ren. Se você for até o Ren agora, a escola inteira vai ligar o Ren à foto em dez minutos.", proxima: "c3_b03" },
    c3_b03: { quem: "eu", texto: "Por quê?", proxima: "c3_b04" },
    c3_b04: { quem: "blake", texto: "Porque ele voltou no dia seguinte do boato. E está segurando a costela do mesmo jeito que o garoto da foto segurava. O Victor percebeu. Outros podem perceber.", proxima: "c3_besc" },
    c3_besc: { escolhas: [
      { texto: "A. “Tá. Eu fico longe. Hoje.”", proxima: "c3_ba1", pontos: { blake: 3 }, flags: ["Longe_hoje"] },
      { texto: "B. “Você está protegendo ele, Blake?”", proxima: "c3_bb1", pontos: { blake: 2 }, flags: ["Protegendo_Ren"] },
      { texto: "C. “Me deixa ir com você até o Ryuji.”", proxima: "c3_bc1", pontos: { blake: 2 }, flags: ["Junto_Ryuji"] }
    ]},
    c3_ba1: { quem: "blake", texto: "Hoje é suficiente. Amanhã a gente vê amanhã.", proxima: "c3_b20" },
    c3_bb1: { quem: "blake", texto: "Não. Estou protegendo o Takeo. Se descobrirem o Ren, descobrem o resto. E o resto é do Takeo.", proxima: "c3_b20" },
    c3_bc1: { quem: "blake", texto: "Não. Se você for, ele vai ficar emburrado com você. Comigo ele fica emburrado comigo. Eu aguento.", proxima: "c3_b20" },
    c3_b20: { tipo: "narracao", texto: "Ele chega no Ryuji. Fala uma coisa só, baixo. O Ryuji olha para ele, olha para o canto do sol, bufa e vai jogar bola. O Blake fica do lado da quadra o resto do intervalo, de braço cruzado, como um juiz que ninguém pediu.", proxima: "c4_01" },

    // ---------- Intervalo: Victor ----------
    c3_v01: { tipo: "narracao", cenario: "corredor", sprite: "victor", texto: "O banco do castigo. O Victor. De pernas esticadas, braço no encosto. Ele me vê chegando e bate no banco, do lado dele.", proxima: "c3_v02" },
    c3_v02: { quem: "victor", texto: "Dois dias seguidos. Você está viciada no banco do castigo. Eu sabia que isso ia acontecer. É o meu charme.", proxima: "c3_v03" },
    c3_v03: { quem: "eu", texto: "O que foi hoje?", proxima: "c3_v04" },
    c3_v04: { quem: "victor", texto: "Eu fiz uma pergunta inocente pra representante de sala do bloco B. Perguntei se ela era boa em montar pote. Ela chorou. A coordenadora achou que eu ofendi. Eu só perguntei.", proxima: "c3_v05" },
    c3_v05: { quem: "eu", texto: "Victor.", proxima: "c3_v06" },
    c3_v06: { quem: "victor", texto: "Ela não chorou porque eu ofendi. Ela chorou porque eu sabia. Tem diferença. E agora ela sabe que alguém sabe. E a Serena vai saber que alguém sabe até o fim da aula.", proxima: "c3_vesc" },
    c3_vesc: { escolhas: [
      { texto: "A. “Você mexeu num vespeiro.”", proxima: "c3_va1", pontos: { victor: 2 }, flags: ["Vespeiro"] },
      { texto: "B. “Obrigada. Mas da próxima vez me fala antes.”", proxima: "c3_vb1", pontos: { victor: 3 }, flags: ["Fala_antes_Victor"] },
      { texto: "C. “Por que você está se metendo nisso?”", proxima: "c3_vc1", pontos: { victor: 2 }, flags: ["Se_metendo"] }
    ]},
    c3_va1: { quem: "victor", texto: "Vespeiro é melhor mexido. Parado, ele só cresce.", proxima: "c3_v20" },
    c3_vb1: { quem: "victor", texto: "Antes? Oxi. Se eu falasse antes, você ia me mandar não fazer. E aí eu ia fazer do mesmo jeito. Eu poupei uma etapa.", proxima: "c3_v20" },
    c3_vc1: { quem: "victor", texto: "Porque ela colocou a foto de uma pessoa machucada na internet pra ganhar uma briga. Eu não gosto de quem usa gente machucada. Ponto.", proxima: "c3_v20" },
    c3_v20: { quem: "victor", texto: "Quatro horas, na loja do tio. Eu vou estar na oficina. Mesma rua. Se ouvir grito, eu apareço com uma chave inglesa e uma cara inocente.", proxima: "c4_01" },

    /* =================== CENA 4 — A SAÍDA =================== */
    c4_01: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", legenda: "Saída — Cena 4", sprite: null, texto: "Na saída, o Ren sai antes de todo mundo. Ele sempre sai antes. Eu vejo pela janela do corredor: ele atravessa o portão devagar, com a mão na costela.", proxima: "c4_02" },
    c4_02: { tipo: "narracao", texto: "E para. No meio da calçada. Do outro lado da rua, tem um carro preto parado com o motor ligado. Não é o carro da foto. É maior. Mais limpo. O vidro de trás desce até a metade.", proxima: "c4_03" },
    c4_03: { tipo: "narracao", texto: "Eu não consigo ver quem está dentro. Só vejo o Ren. Ele não se mexe. Os ombros dele sobem. A mão da costela desce, devagar, até ficar parada do lado do corpo. Como se ele não quisesse que vissem que dói.", proxima: "c4_04" },
    c4_04: { tipo: "narracao", texto: "Um homem sai do banco do passageiro. Terno escuro. Fala alguma coisa com ele, perto, curto. Eu não ouço. O Ren faz que sim. Uma vez. O homem volta para o carro. O carro vai embora, sem pressa.", proxima: "c4_05" },
    c4_05: { tipo: "pensamento", texto: "Gente que trabalha pro pai dele. Eu nunca vi. Mas eu sei. Do jeito que eu sei quando um soco vem antes do braço mexer.", proxima: "c4_esc5" },

    // ▶ ESCOLHA 5 — O carro preto
    c4_esc5: { escolhas: [
      { texto: "A. Correr até o portão. Agora.", proxima: "c4_5a1", pontos: {}, flags: ["Correu_portao"] },
      { texto: "B. Mandar mensagem no celular velho dele: “o que ele falou?”", proxima: "c4_5b1", pontos: {}, flags: ["Mensagem_carro"] },
      { texto: "C. Ficar onde está. Ele não ia querer plateia.", proxima: "c4_5c1", pontos: {}, flags: ["Sem_plateia_Ren"] }
    ]},
    c4_5a1: { tipo: "narracao", texto: "Eu desço a escada de dois em dois. Quando chego no portão, ele já está andando. Eu alcanço ele na esquina.", proxima: "c4_5a2" },
    c4_5a2: { quem: "eu", texto: "Ren. O que ele falou?", proxima: "c4_5a3" },
    c4_5a3: { quem: "ren", texto: "“Seu pai ficou feliz de saber que você melhorou.” Só isso.", proxima: "c4_5a4" },
    c4_5a4: { quem: "ren", texto: "Ele sabe que eu voltei pra escola. Ele sabe que eu estou bem o bastante pra andar. Agora ele vai querer saber onde eu durmo. Vai pra loja. Às quatro. Eu vou pra casa. Pela porta de trás.", proxima: "c5_01" },
    c4_5b1: { tipo: "narracao", texto: "Eu mando. Lá embaixo, eu vejo ele tirar o celular do bolso. Ler. Olhar para cima. Para a janela do corredor. Para mim. Ele não responde. O Ren não responde mensagem. Ele aponta para a rua da loja. Depois para si mesmo, e para o lado do meu prédio.", proxima: "c4_5b2" },
    c4_5b2: { tipo: "pensamento", texto: "Vai pra loja. Eu vou pra sua casa. É isso que ele está dizendo. O que o homem falou, ele guarda pra de noite. Ou pra nunca.", proxima: "c5_01" },
    c4_5c1: { tipo: "narracao", texto: "Eu fico na janela. Ele não olha para cima. Ele anda até a esquina, para, encosta no poste um segundo. Respira. Depois continua. Na direção do meu prédio. Não da casa dele.", proxima: "c4_5c2" },
    c4_5c2: { tipo: "pensamento", texto: "Ele não foi pra casa dele. Isso tem que significar alguma coisa. Eu só não sei se é bom.", proxima: "c5_01" },

    /* =================== CENA 5 — A LOJA DO TIO =================== */
    c5_01: { tipo: "narracao", cenario: "loja-lamen", transicao: "tempo", legenda: "16h — Cena 5", sprite: "tio_kaito", texto: "Quatro da tarde. A cortininha de pano da loja balançando. O sino. O cheiro de caldo que eu já conheço mais do que o cheiro da minha própria casa.", proxima: "c5_02" },
    c5_02: { tipo: "narracao", texto: "Na mesa do meio, a que tem tomada, a Serena. Cadernos abertos. Canetas coloridas em fila. O celular dela em pé, gravando, pronto pra entrevista com o tio. Na frente dela, o Kaito, com o caderno fechado e as mãos em cima do caderno.", proxima: "c5_03" },
    c5_03: { quem: "tio_kaito", texto: "A CLIENTE PEQUENININHA! A DAS EVIDÊNCIAS! Senta, senta! No canto, no seu lugar! Hoje tem ovo a mais!", proxima: "c5_04" },
    c5_04: { tipo: "narracao", texto: "A loja inteira, que são quatro pessoas, olha para mim. A Serena levanta os olhos do caderno. O sorriso dela não muda. Mas a caneta para no meio de uma letra.", proxima: "c5_05" },
    c5_05: { quem: "serena", sprite: "serena", texto: "SN. Oi. Você vem sempre aqui, né? O tio fala de você.", proxima: "c5_06" },
    c5_06: { quem: "tio_kaito", texto: "Se ela vem muito? Ela é a cliente favorita! Ela comeu três tigelas numa terça! Canta Evidências melhor que a rádio! Kaito, você viu a live? Eu vi a live. Eu vi umas oito vezes.", proxima: "c5_07" },
    c5_07: { tipo: "narracao", texto: "O tio não percebe nada. O tio está mexendo a panela, rindo sozinho. A Serena percebe. Eu vejo ela perceber. A caneta dela volta a andar, mais rápido, mais forte.", proxima: "c5_08" },
    c5_08: { quem: "serena", texto: "(alto o bastante para a loja inteira) Tio, primeira pergunta da entrevista: o senhor lembra dos clientes de quinta? Eu e o Kaito vínhamos toda quinta. Naquela mesa ali.", proxima: "c5_09" },
    c5_09: { quem: "tio_kaito", texto: "Lembro! A Serena! Toda quinta! Faz tempo, hein. Mais de um ano. ...Kaito, cuida do fogo.", proxima: "c5_10" },
    c5_10: { tipo: "pensamento", texto: "“Eu e o Kaito.” Ela não perguntou pro tio. Ela contou pra mim. Com o trabalho de escudo.", proxima: "c5_esc6" },

    // ▶ ESCOLHA 6 — No balcão
    c5_esc6: { escolhas: [
      { texto: "A. Sentar no canto. Pedir o lámen. Não olhar pra mesa do meio nenhuma vez.", proxima: "c5_6a1", pontos: { kaito: 2 }, flags: ["Nao_olhou_mesa"] },
      { texto: "B. “Tio, posso ajudar na cozinha depois? Lavar panela? Dizem que é o melhor lugar da loja.”", proxima: "c5_6b1", pontos: { kaito: 3 }, flags: ["Lavar_panela"] },
      { texto: "C. Sorrir pra Serena. “Venho. Às terças. Mas pode ficar com as quintas.”", proxima: "c5_6c1", pontos: { kaito: 1 }, flags: ["Fica_quintas"] }
    ]},
    c5_6a1: { tipo: "narracao", texto: "Eu sento no canto. O banco que o tio esquece de cobrar. O lámen chega com dois ovos e uma carinha de alga em cima. Eu como olhando o rádio na prateleira. Eu sinto a Serena olhando para minha nuca.", proxima: "c5_20" },
    c5_6b1: { quem: "tio_kaito", texto: "Lavar panela? Pode! Pode! Ninguém nunca quer lavar panela! Kaito, ela quer lavar panela! Eu vou contratar! O salário é lámen!", proxima: "c5_6b2" },
    c5_6b2: { tipo: "narracao", texto: "O Kaito tosse no meio do caderno. A Serena ri. Alto. Bonito. Um segundo atrasado.", proxima: "c5_20" },
    c5_6c1: { quem: "serena", texto: "(o sorriso fino) Generosa. Obrigada, SN. Eu sempre gostei das quintas.", proxima: "c5_6c2" },
    c5_6c2: { tipo: "pensamento", texto: "Ela agradece. Ela sempre agradece. É assim que ela devolve tudo.", proxima: "c5_20" },
    c5_20: { tipo: "narracao", texto: "E aí começa. A entrevista vira outra coisa. A Serena não grita, não exagera. Ela só fala um pouco mais alto do que precisa, sempre com o Kaito, sempre sobre antes. Para mim.", proxima: "c5_20a" },
    c5_20a: { quem: "serena", texto: "Kai, lembra do festival? A gente perdeu o último trem e voltou a pé. Você reclamou o caminho inteiro. ...Coloca isso na entrevista, tio. A loja fazia parte da vida de muita gente.", proxima: "c5_20b" },
    c5_20b: { tipo: "narracao", sprite: "kaito", texto: "O Kaito responde com uma palavra. Às vezes nenhuma. Ele escreve. Ela ri de tudo que ele não fala. Pega o celular e mostra uma foto antiga para o tio, por cima do balcão: os dois, mais novos, naquela mesma mesa.", proxima: "c5_20c" },
    c5_20c: { quem: "tio_kaito", texto: "Olha só! Que magrinho! ...Kaito, a panela.", proxima: "c5_20d" },
    c5_20d: { tipo: "pensamento", texto: "Cada lembrança é colocada na mesa com cuidado, como peça de exposição. Ela nem olha para mim. Não precisa. Ela sabe exatamente onde eu estou sentada.", proxima: "c5_esc6b" },
    c5_esc6b: { escolhas: [
      { texto: "A. Aumentar o volume do rádio na prateleira. Só um pouco.", proxima: "c5_6d1", pontos: { kaito: 2 }, flags: ["Radio_alto"] },
      { texto: "B. “Tio, me vê mais uma tigela. Com cebolinha dobrada.”", proxima: "c5_6e1", pontos: { kaito: 1 }, flags: ["Cebolinha_dobrada"] },
      { texto: "C. Não reagir. Terminar o lámen. Tirar o dever de matemática da mochila.", proxima: "c5_6f1", pontos: { kaito: 3 }, flags: ["Dever_balcao"] }
    ]},
    c5_6d1: { tipo: "narracao", texto: "O rádio está tocando uma música velha. O tio vê. Aumenta mais ainda e começa a cantar junto, alto, desafinado, batendo a concha na panela. A voz da Serena some embaixo da do tio. O Kaito abaixa a cabeça no caderno. Os ombros dele tremem. Ele está rindo.", proxima: "c5_21" },
    c5_6e1: { tipo: "narracao", texto: "A Serena para no meio de uma frase. Pela primeira vez, ela vira a cabeça para mim. O sorriso continua. Os olhos, não.", proxima: "c5_6e2" },
    c5_6e2: { quem: "tio_kaito", texto: "Cebolinha dobrada! Igual o Kaito! Ha! Vocês combinaram?", proxima: "c5_21" },
    c5_6f1: { tipo: "narracao", texto: "Eu abro o caderno no balcão. Equação de segundo grau. A Serena fala mais alto. Eu resolvo a primeira. Ela ri mais alto. Eu resolvo a segunda. Ela sem plateia é só uma menina falando sozinha numa loja de lámen. E ela começa a perceber.", proxima: "c5_6f2" },
    c5_6f2: { quem: "kaito", texto: "(sem levantar a cabeça) A terceira tá errada. O sinal.", proxima: "c5_6f3" },
    c5_6f3: { tipo: "narracao", texto: "Ele falou comigo. Da mesa dela. Com quatro palavras. Mais do que ele falou com ela a tarde inteira. A Serena fecha a boca.", proxima: "c5_21" },
    c5_21: { tipo: "narracao", texto: "Às cinco e meia, a Serena desliga a gravação. Tira da mochila uma foto impressa, num porta-retrato simples, e leva até o balcão. Até o tio. Até mim.", proxima: "c5_22" },
    c5_22: { quem: "serena", texto: "Tio, pro trabalho a gente precisa de uma foto antiga da loja. Eu tinha essa. Eu e o Kaito, naquela mesa. Pode ficar com o senhor. Pra parede.", proxima: "c5_23" },
    c5_23: { tipo: "narracao", texto: "Ela coloca o porta-retrato no balcão. Na minha frente. Do lado da minha tigela vazia. O tio pega, olha, sorri.", proxima: "c5_24" },
    c5_24: { quem: "tio_kaito", texto: "Que bonita! Obrigado, menina. Mas na parede só vai foto do bairro. Foto de cliente eu guardo aqui, ó. Junto com as contas de luz.", proxima: "c5_25" },
    c5_25: { tipo: "narracao", efeito: "eco", texto: "Ninguém fala. O rádio toca. O tio fecha a gaveta das contas de luz e volta para a panela cantando.", proxima: "c5_26" },
    c5_26: { quem: "serena", texto: "(depois de um segundo, ainda sorrindo) Kaito, você me acompanha até a estação? Eu queria repassar as perguntas da próxima entrevista no caminho.", proxima: "c5_27" },
    c5_27: { tipo: "narracao", sprite: "kaito", texto: "O Kaito levanta. Guarda o caderno. Olha para ela. Depois para mim, no canto. Depois para a porta.", proxima: "c5_cam" },
    c5_cam: { caminhos: [
      { flag: "Lamen_amanha", proxima: "c5_28l" }
    ], proxima: "c5_28" },
    c5_28l: { tipo: "pensamento", texto: "Ontem eu disse que vinha às quatro como cliente. Eu vim. Agora é a parte dele.", proxima: "c5_28" },
    c5_28: { quem: "kaito", texto: "Manda por mensagem. A estação é do lado. Três minutos, com luz a rua inteira.", proxima: "c5_29" },
    c5_29: { quem: "serena", sprite: "serena", texto: "Por mensagem fica registrado. Você sempre odiou registro.", proxima: "c5_30" },
    c5_30: { tipo: "narracao", sprite: null, texto: "O sino da porta toca. O Victor entra com graxa até o cotovelo e uma chave inglesa no bolso de trás, como se tivesse vindo comprar um refrigerante.", proxima: "c5_31" },
    c5_31: { quem: "victor", texto: "Oxi. Que reunião bonita. Serena, você vai pra estação? Eu vou pra lá. Por acaso. Eu te acompanho. Três minutos. Eu falo o caminho inteiro sobre junta de escapamento. Você vai adorar.", proxima: "c5_32" },
    c5_32: { tipo: "narracao", texto: "A Serena olha para o Victor. Para o Kaito. Para mim. O sorriso dela fica parado no rosto como uma foto. Ela pega a mochila.", proxima: "c5_33" },
    c5_33: { quem: "serena", sprite: "serena", texto: "Que gentil, Victor. Amanhã, Kaito. Lá em casa. Ou aqui. Eu adorei aqui. Tchau, tio! Tchau, SN. Bom lámen.", proxima: "c5_34" },
    c5_34: { tipo: "narracao", sprite: null, texto: "O sino. A cortininha. O Victor sai atrás dela, já falando de parafuso, e pisca para mim antes de fechar a porta.", proxima: "c5_esc7" },

    // ▶ ESCOLHA 7 — Depois que ela sai
    c5_esc7: { escolhas: [
      { texto: "A. “Você estava com cara de quem ia mergulhar na panela.”", proxima: "c5_7a1", pontos: { kaito: 2 }, flags: ["Mergulhar_panela"] },
      { texto: "B. Levantar, ir pra cozinha e pegar uma panela suja. “Tio. Vou lavar.”", proxima: "c5_7b1", pontos: { kaito: 3 }, flags: ["Lavou_panela_56"] },
      { texto: "C. “Você não levou ela. Obrigada.” E se arrepender de falar obrigada.", proxima: "c5_7c1", pontos: { kaito: 2 }, flags: ["Nao_levou_Serena"] }
    ]},
    c5_7a1: { quem: "kaito", sprite: "kaito", texto: "Eu ia. O caldo está quente. Ia ser rápido.", proxima: "c5_40" },
    c5_7b1: { tipo: "narracao", sprite: "kaito", texto: "Eu vou. O Kaito vem atrás. Na cozinha pequena, com vapor, eu lavo e ele seca. Ninguém fala. O tio aumenta o rádio. Lá pela terceira panela, o Kaito começa a cantarolar junto, baixinho, achando que eu não estou ouvindo.", proxima: "c5_40" },
    c5_7c1: { quem: "kaito", sprite: "kaito", texto: "Não agradece. Acabou faz mais de um ano. Quem ainda não acabou foi ela.", proxima: "c5_40" },
    c5_40: { quem: "tio_kaito", texto: "(da frente, sem olhar) A Serena falou alto hoje, hein. Quando vocês vinham, ela falava baixinho. Hoje ela falou pra loja inteira ouvir. Eu sou velho, não sou surdo. Kaito, leva a cliente pequenininha pra casa. Já escureceu. E ninguém lava panela de graça na minha loja. Leva um pote de viagem pra ela.", proxima: "c6_01" },

    /* =================== CENA 6 — O 407 =================== */
    c6_01: { roupa: "fora", tipo: "narracao", cenario: "sala-sn-noite", transicao: "tempo", legenda: "407, 19h30 — Cena 6", sprite: "ren", texto: "Eu chego com um pote de lámen de viagem nas mãos, quente. O Ren está no sofá, de mochila ainda nas costas, como se tivesse sentado ali há horas e esquecido de tirar.", proxima: "c6_02" },
    c6_02: { quem: "eu", texto: "Ren. A mochila.", proxima: "c6_03" },
    c6_03: { tipo: "narracao", texto: "Ele olha para a alça. Tira devagar. Coloca no chão do lado do sofá, de pé, fechada. Pronta.", proxima: "c6_04" },
    c6_04: { quem: "ren", texto: "Ele vai mandar alguém aqui. Não hoje. Mas vai. Ele não pergunta onde eu estou. Ele descobre.", proxima: "c6_05" },
    c6_05: { quem: "eu", texto: "E o que acontece quando ele descobrir?", proxima: "c6_06" },
    c6_06: { quem: "ren", texto: "Ele vem buscar. Educado. De terno. Ele nunca grita. Ele só leva. E quem estava junto aprende a não estar junto da próxima vez.", proxima: "c6_07" },
    c6_07: { tipo: "pensamento", texto: "A minha mão está fechada no pote de lámen. O plástico começa a amassar. Eu abro a mão devagar.", proxima: "c6_esc8" },

    // ▶ ESCOLHA 8 — O Ren e o pai
    c6_esc8: { escolhas: [
      { texto: "A. “Ninguém leva ninguém daqui sem a pessoa querer ir.”", proxima: "c6_8a1", pontos: {}, flags: ["Ninguem_leva"] },
      { texto: "B. “Senta. Come. A gente pensa amanhã. Hoje você voltou pra escola.”", proxima: "c6_8b1", pontos: {}, flags: ["Hoje_voltou"] },
      { texto: "C. “Você quer ir embora antes dele vir? Pra me proteger?”", proxima: "c6_8c1", pontos: {}, flags: ["Ir_proteger"] }
    ]},
    c6_8a1: { quem: "ren", texto: "Você não conhece ele.", proxima: "c6_8a2" },
    c6_8a2: { quem: "eu", texto: "Ele também não me conhece.", proxima: "c6_8a3" },
    c6_8a3: { tipo: "narracao", texto: "O Ren olha para a minha mão. Para o pote amassado com a forma dos meus dedos. Fica olhando um tempo.", proxima: "c6_8a4" },
    c6_8a4: { quem: "ren", texto: "...É. Não conhece.", proxima: "c6_20" },
    c6_8b1: { tipo: "narracao", texto: "Eu abro o pote. O vapor sobe. Ele olha para o lámen como quem olha para uma coisa que não sabe se tem permissão para pegar. Depois pega.", proxima: "c6_8b2" },
    c6_8b2: { quem: "ren", texto: "...Eu voltei. O Takeo deu bom dia. Ninguém me bateu. O Ryuji não me bateu. ...Foi um dia bom. O primeiro em muito tempo. E aí o carro.", proxima: "c6_20" },
    c6_8c1: { quem: "ren", texto: "Eu pensei nisso a tarde inteira. Do lado da mochila.", proxima: "c6_8c2" },
    c6_8c2: { quem: "eu", texto: "E?", proxima: "c6_8c3" },
    c6_8c3: { quem: "ren", texto: "E eu não fui. Pela primeira vez, eu não sei se ir embora é proteger alguém ou é só fugir. Eu fiquei sentado pra descobrir. Não descobri.", proxima: "c6_20" },
    c6_20: { tipo: "narracao", texto: "Ele come. Devagar. Do jeito de sempre. Mas a mochila continua de pé do lado do sofá, fechada. Eu não falo nada sobre ela. Ele também não.", proxima: "r_cam" },

    /* =================== ROTA — TERÇA À NOITE =================== */
    r_cam: { caminhos: [
      { flag: "Rota_Kaito", proxima: "rk_01" },
      { flag: "Rota_Takeo", proxima: "rt_01" },
      { flag: "Rota_Blake", proxima: "rb_01" },
      { flag: "Rota_Ryuji", proxima: "rr_01" },
      { flag: "Rota_Victor", proxima: "rv_01" }
    ], proxima: "rk_01" },

    // ---------- Rota Kaito ----------
    rk_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Terça, 22h30", sprite: null, texto: "Dez e meia. O Kaito.", proxima: "rk_02" },
    rk_02: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "O tio perguntou por que a Serena falou tão alto hoje. Eu contei por que acabou. Tudo. Do começo. Ele nunca tinha perguntado. Ele ficou quieto. O tio nunca fica quieto. Depois ele disse que a gaveta das contas de luz é o lugar certo pra aquela foto.", proxima: "rk_esc" },
    rk_esc: { escolhas: [
      { texto: "A. “Como você está depois de contar?”", proxima: "rk_a1", pontos: { kaito: 3 }, flags: ["Contou_tio_bem"] },
      { texto: "B. “Seu tio é o melhor ser humano do mundo.”", proxima: "rk_b1", pontos: { kaito: 2 }, flags: ["Tio_melhor"] },
      { texto: "C. “E o carro preto do Ren? Você viu?”", proxima: "rk_c1", pontos: { kaito: 2 }, flags: ["Carro_Kaito"] }
    ]},
    rk_a1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Leve. Igual quando você tira o capacete depois de duas horas de estrada.", proxima: "r_fim" },
    rk_b1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Não fala isso perto dele. Ele vai cantar.", proxima: "r_fim" },
    rk_c1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Vi. Na saída. Eu anotei a placa. Não sei pra quê ainda. Mas anotei.", proxima: "r_fim" },

    // ---------- Rota Takeo ----------
    rt_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Terça, 22h", sprite: null, texto: "Dez da noite. O Takeo.", proxima: "rt_02" },
    rt_02: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu fiquei a aula inteira pensando se eu tinha dado bom dia por mim ou por você. Acho que foi pelo menino da chuva. Esse eu não conheci. Mas eu fiquei com pena dele.", proxima: "rt_esc" },
    rt_esc: { escolhas: [
      { texto: "A. “Foi por você. Porque você é assim.”", proxima: "rt_a1", pontos: { takeo: 3 }, flags: ["Foi_por_voce_Takeo"] },
      { texto: "B. “Amanhã ele disse que fala primeiro.”", proxima: "rt_b1", pontos: { takeo: 2 }, flags: ["Ren_fala_primeiro"] },
      { texto: "C. “Você está bem? O braço?”", proxima: "rt_c1", pontos: { takeo: 3 }, flags: ["Braco_Takeo_56"] }
    ]},
    rt_a1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Então eu sou meio bobo. Tudo bem. Gente boba dorme melhor.", proxima: "r_fim" },
    rt_b1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "...Então eu vou chegar cedo. Pra ver se é verdade. E pra ele não ter tempo de desistir.", proxima: "r_fim" },
    rt_c1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "O braço está bem. Foi a primeira vez que ele passou do meu lado e o braço não doeu. Eu reparei. Não sei se é bom reparar nisso.", proxima: "r_fim" },

    // ---------- Rota Blake ----------
    rb_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Terça, 22h", sprite: null, texto: "Dez da noite. O Blake.", proxima: "rb_02" },
    rb_02: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "O Ryuji passou o intervalo bufando. Só isso. Eu acompanhei ele até a moto. Ele perguntou pro Takeo do bom dia. O Takeo disse que não foi obrigado. O Ryuji ficou quieto o caminho inteiro.", proxima: "rb_esc" },
    rb_esc: { escolhas: [
      { texto: "A. “Obrigada por segurar ele.”", proxima: "rb_a1", pontos: { blake: 2 }, flags: ["Segurou_Ryuji_56"] },
      { texto: "B. “E você, Blake? Quem segura você?”", proxima: "rb_b1", pontos: { blake: 4 }, flags: ["Quem_segura_Blake"] },
      { texto: "C. “O carro preto na saída. Você viu?”", proxima: "rb_c1", pontos: { blake: 2 }, flags: ["Carro_Blake"] }
    ]},
    rb_a1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Eu não segurei. Eu só fiquei do lado. Ele se segurou sozinho. Fala isso pra ele um dia.", proxima: "r_fim" },
    rb_b1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "...Ninguém. Eu não caio. ...Tá. Às vezes o banco da árvore torta. Ele é bom em não perguntar nada.", proxima: "r_fim" },
    rb_c1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Vi. Terno, carro limpo, ninguém buzinou. Gente que não precisa buzinar é a mais perigosa. Cuidado com o seu prédio.", proxima: "r_fim" },

    // ---------- Rota Ryuji ----------
    rr_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Terça, 23h40", sprite: null, texto: "Quase meia-noite. O Ryuji.", proxima: "rr_02" },
    rr_02: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "o takeo disse que deu bom dia porque quis. eu passei a tarde inteira tentando ficar bravo com isso e não consegui. aí eu fiquei bravo por não conseguir ficar bravo.", proxima: "rr_esc" },
    rr_esc: { escolhas: [
      { texto: "A. “Você aguentou o dia inteiro.”", proxima: "rr_a1", pontos: { ryuji: 3 }, flags: ["Nao_bateu_56"] },
      { texto: "B. “Você ainda tá bravo comigo?”", proxima: "rr_b1", pontos: { ryuji: 2 }, flags: ["Bravo_ainda_56"] },
      { texto: "C. “Amanhã senta do meu lado no intervalo.”", proxima: "rr_c1", pontos: { ryuji: 3 }, flags: ["Senta_lado_56"] }
    ]},
    rr_a1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "aguentei. bufei umas quarenta vezes. o blake contou. me dá um prêmio.", proxima: "r_fim" },
    rr_b1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "tô. 60%. ontem era 90. amanhã vai ser 40 se você trouxer coxinha. a lógica é essa.", proxima: "r_fim" },
    rr_c1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "não. ...talvez. se o ren estiver do outro lado do pátio. bem do outro lado.", proxima: "r_fim" },

    // ---------- Rota Victor ----------
    rv_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Terça, 22h", sprite: null, texto: "Dez da noite. O Victor.", proxima: "rv_02" },
    rv_02: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Relatório: três minutos até a estação. Falei de junta de escapamento o caminho todo. Ela não falou nada. Na catraca, ela perguntou se eu sabia quem era o garoto da foto. Eu disse que sim. Ela perguntou quem. Eu disse que era um cara que não merecia aparecer na internet.", proxima: "rv_esc" },
    rv_esc: { escolhas: [
      { texto: "A. “Você disse que sabe? Pra ela?”", proxima: "rv_a1", pontos: { victor: 2 }, flags: ["Disse_que_sabe"] },
      { texto: "B. “Obrigada pela chave inglesa.”", proxima: "rv_b1", pontos: { victor: 3 }, flags: ["Chave_inglesa"] },
      { texto: "C. “E o que ela respondeu?”", proxima: "rv_c1", pontos: { victor: 2 }, flags: ["Resposta_Serena_Victor"] }
    ]},
    rv_a1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Disse. Agora ela vai ficar de olho em mim em vez de você. Eu tenho costas largas. E pouca coisa a perder.", proxima: "r_fim" },
    rv_b1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Ela nem saiu do bolso. É o charme dela. Funciona só de aparecer.", proxima: "r_fim" },
    rv_c1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Nada. Ela passou a catraca. E do outro lado, sem virar, ela disse: “eu descubro sozinha”. Eu acreditei.", proxima: "r_fim" },

    /* =================== FIM =================== */
    r_fim: { tipo: "narracao", cenario: "cozinha-sn-noite", transicao: "tempo", legenda: "Quarta, 0h20", sprite: null, texto: "Meia-noite e vinte. Eu levanto pra beber água. Da janela da cozinha, a rua. A padaria fechada. O poste da esquina.", proxima: "f_02" },
    f_02: { tipo: "narracao", efeito: "eco", texto: "E, embaixo do poste, um carro preto. Grande. Limpo. Motor desligado. Ninguém sai. Ninguém entra. Só está lá.", proxima: "f_03" },
    f_03: { tipo: "pensamento", texto: "Ele não pergunta onde o Ren dorme. Ele descobre.", proxima: "f_04" },
    f_04: { tipo: "pensamento", texto: "Na sala, a mochila continua de pé do lado do sofá. Eu fico na janela até o carro ir embora. Ele vai às duas e dez. Sem pressa.", proxima: "ep_fim" },

    // Fim do Capítulo 56
    ep_fim: { fim: "capitulo56" }
  }
});

/*
 * GANCHOS PARA O CAPÍTULO 57 (anotações do roteiro)
 *  • O REN VOLTOU PRA ESCOLA ("gripe não dura uma semana"). Chegou separado (Moto_sempre_56: o Kaito andou meio quarteirão do
 *    lado dele / A_pe_Ren_56 / Kaito_leva_Ren: "Não." "Não."). Usa a mochila velha da SN.
 *  • NA SALA: o Takeo deu BOM DIA pro Ren. "...Bom dia." (Olhou_Takeo_56 / Obrigada_Takeo_56 / Gripado_educado)
 *    O Ren: "Eu não sei o que fazer com uma coisa que não quer nada." (Devolve_bom_dia: amanhã ele fala primeiro.)
 *  • INTERVALO: o Ren comeu sozinho no sol, cumprindo a promessa. O Ryuji viu e não bateu (advertência = mais uma e suspensão).
 *    Blake: se a SN for até o Ren, a escola liga o Ren à foto (mesmo jeito de segurar a costela). A Serena olhou de longe
 *    (Intervalo_Ren_56). O Victor perguntou pra representante se ela era boa em montar pote: ela chorou. A Serena vai saber.
 *  • O CRONOGRAMA: a Serena leu pra sala do Kaito, plastificado: "terça, 16h, entrevista na loja do tio do Kaito".
 *    Na loja, ela usou a entrevista de escudo ("Eu e o Kaito vínhamos toda quinta") e deu pro tio uma foto dos dois
 *    "pra parede". O tio guardou na gaveta das contas de luz. (Radio_alto / Cebolinha_dobrada / Dever_balcao: o Kaito corrigiu o sinal da SN.)
 *    O Kaito não levou ela até a estação. O Victor levou ("eu descubro sozinha", rota Victor).
 *    O Kaito contou tudo pro tio (rota Kaito). O Kaito anotou a placa do carro (Carro_Kaito).
 *  • O CARRO PRETO: na saída, um homem de terno: "Seu pai ficou feliz de saber que você melhorou." À noite, o mesmo carro
 *    embaixo do poste da esquina do prédio da SN, da meia-noite às duas e dez. A mochila do Ren está de pé, fechada, pronta.
 *    (Ninguem_leva: o pote amassado pelos dedos da SN / Hoje_voltou / Ir_proteger)
 *  • → NO 57: quarta. O Ren fala primeiro com o Takeo? O pai sabe onde ele dorme. A Serena "descobre sozinha".
 *
 * ESCOLHAS DO CAPÍTULO
 *  1 O Ren voltando · 2 Como chegar · 3 Depois do bom dia · 4 Intervalo (livre, escolha interna) · 5 O carro preto
 *  6 No balcão · 6b A provocação · 7 Depois que a Serena sai · 8 O Ren e o pai · Rota
 *
 * FLAGS NOVAS
 *  Costela_escola · Me_procura · Medo_Ren · Moto_sempre_56 · A_pe_Ren_56 · Kaito_leva_Ren
 *  Olhou_Takeo_56 · Obrigada_Takeo_56 · Gripado_educado
 *  Intervalo_Ryuji_56 · Intervalo_Ren_56 · Intervalo_Kaito_56 · Intervalo_Blake_56 · Intervalo_Victor_56
 *  Consegue_nao_bater · Patio_sem_Ryuji · Pergunta_Takeo · So_aceita · Devolve_bom_dia · Bem_vindo_Ren
 *  Quatro_da_tarde · Cinco_minutos · Tirou_pote · Longe_hoje · Protegendo_Ren · Junto_Ryuji
 *  Vespeiro · Fala_antes_Victor · Se_metendo · Correu_portao · Mensagem_carro · Sem_plateia_Ren
 *  Nao_olhou_mesa · Lavar_panela · Fica_quintas · Radio_alto · Cebolinha_dobrada · Dever_balcao · Mergulhar_panela · Lavou_panela_56 · Nao_levou_Serena
 *  Ninguem_leva · Hoje_voltou · Ir_proteger · Contou_tio_bem · Tio_melhor · Carro_Kaito
 *  Foi_por_voce_Takeo · Ren_fala_primeiro · Braco_Takeo_56 · Segurou_Ryuji_56 · Quem_segura_Blake · Carro_Blake
 *  Nao_bateu_56 · Bravo_ainda_56 · Senta_lado_56 · Disse_que_sabe · Chave_inglesa · Resposta_Serena_Victor
 */