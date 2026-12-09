/*
 * =====================================================================
 *  CAPÍTULO 57 — O convite
 *  Quarta-feira, o dia seguinte ao Capítulo 56.
 * =====================================================================
 *
 *  ROTAS: usa a flag do Cap. 27 (Rota_Kaito · Rota_Takeo · Rota_Blake · Rota_Ryuji · Rota_Victor).
 *
 *  NARRAÇÃO: primeira pessoa, na voz da SN, no presente. Curta. O peso está no diálogo.
 *
 *  CONTEXTO (Cap. 56)
 *    • O Ren voltou pra escola. O Takeo deu bom dia. (Devolve_bom_dia / Ren_fala_primeiro: hoje o Ren fala primeiro.)
 *    • Carro preto na saída e de madrugada embaixo do poste, até as duas e dez. A SN tremendo na janela.
 *    • Na loja: a Serena encostou o ombro no Kaito e ele demorou pra tirar. Ele riu do gato. E disse sim pra QUINTA.
 *      Da SN, a Serena arrancou um nome: "o Ren".
 *    • O Kaito: "Sexta eu te pego às seis e cinquenta. Com bolinho."
 *
 *  ACONTECIMENTO PRINCIPAL
 *    • O Kaito liga cedo do mercado (entregas do tio, que torceu o pulso). A SN pode dizer que está PUTA com ele.
 *      Eles são próximos: ele escuta, admite o que fez, não some.
 *    • O MEDO DA SN: não é do pai do Ren. É dela mesma. Ela é forte demais. Ontem, na janela, ela queria descer.
 *    • O Ren dá bom dia primeiro pro Takeo.
 *    • Mio e Hana o dia inteiro: antes da aula, educação física (vôlei, a SN segura a força), arquibancada.
 *    • A SERENA AMEAÇA COM A FOTO: ela juntou costela + gripe + o garoto de capuz. Se a SN atrapalhar a quinta,
 *      a escola descobre quem era o encapuzado (e que o Kaito mentiu, e onde o Ren dormiu).
 *    • Envelope na porta do 407: "Domingo. Oito horas. Jantar. Traga a sua amiga."
 *
 *  REGRAS
 *    • A Serena manipula, nunca explica o plano. Ela não é ridicularizada.
 *    • A SN não quebra nada. Ela quase. O medo é esse.
 *    • A mãe da SN fora de cena. O Ren fala pouco e não manda mensagem. Sem narrar roupa. Sem flashback. Sem xadrez.
 *
 *  PERSONAGENS
 *    Ren, Kaito, Mio, Hana, Akane, Takeo, Ryuji, Blake, Victor, Serena, Professor de educação física.
 *    Sem sprite / rótulo: Professor de educação física. Akane com uniforme ("akane:escolar").
 *    No telefone, o Kaito aparece sem sprite (só o nome).
 *
 *  CENÁRIOS
 *    sala-sn · frente-casa-sn · sala-de-aula · patio (quadra) · patio-fundos · corredor · saida-colegio · rua · sala-sn-noite · cozinha-sn-noite · quarto-sn-noite
 *
 */
Roteiro.registrar("capitulo57", {
  inicio: "c1_01",
  cenas: {

    /* =================== CENA 1 — QUARTA, 6H =================== */
    c1_01: { roupa: null, tipo: "narracao", cenario: "sala-sn", transicao: "tempo", legenda: "Quarta, 6h10 — Cena 1", sprite: null, texto: "Eu acordo no sofá. Tem um cobertor em cima de mim. O Ren está na cozinha, de costas, mexendo o café.", proxima: "c1_02" },
    c1_02: { quem: "eu", texto: "Você dormiu?", proxima: "c1_03" },
    c1_03: { quem: "ren", sprite: "ren", texto: "Na cadeira. Um pouco.", proxima: "c1_04" },
    c1_04: { quem: "eu", texto: "E o cobertor?", proxima: "c1_05" },
    c1_05: { quem: "ren", sprite: "ren", texto: "Você dormiu sentada às três. Ia acordar torta.", proxima: "c1_06" },
    c1_06: { tipo: "narracao", texto: "Ele olha pela janela. Pro poste. Vazio.", proxima: "c1_07" },
    c1_07: { quem: "ren", sprite: "ren", texto: "Não voltou.", proxima: "c1_08" },
    c1_08: { quem: "eu", texto: "Ainda.", proxima: "c1_09" },
    c1_09: { tipo: "narracao", texto: "O meu celular toca. Ligação. Não mensagem. O Kaito nunca liga às seis da manhã.", proxima: "c1_10" },
    c1_10: { quem: "kaito", sprite: null, texto: "(barulho de caminhão ao fundo) Acordou?", proxima: "c1_11" },
    c1_11: { quem: "eu", texto: "Acordei. Que barulho é esse?", proxima: "c1_12" },
    c1_12: { quem: "kaito", sprite: null, texto: "Mercado. O tio torceu o pulso ontem segurando a panela grande. Hoje e amanhã eu faço a entrega cedo. Por isso eu falei sexta.", proxima: "c1_13" },
    c1_13: { quem: "kaito", sprite: null, texto: "Eu não queria que você esperasse lá embaixo e eu não aparecesse.", proxima: "c1_14" },
    c1_14: { tipo: "narracao", sprite: null, texto: "Do outro lado, alguém grita “repolho!”. Ele não responde ao grito. Fica esperando eu falar.", proxima: "c1_esc1" },

    // ▶ ESCOLHA 1 — O Kaito no telefone
    c1_esc1: { escolhas: [
      { texto: "A. “Eu tô puta com você, Kaito.”", proxima: "c1_1a1", pontos: { kaito: 2 }, flags: ["Puta_Kaito"] },
      { texto: "B. “Tá. Sexta. Cuida do tio.”", proxima: "c1_1b1", pontos: { kaito: 1 }, flags: ["Ta_sexta"] },
      { texto: "C. “Você ligou só pra avisar isso?”", proxima: "c1_1c1", pontos: { kaito: 2 }, flags: ["Ligou_so_isso"] }
    ]},
    c1_1a1: { quem: "kaito", sprite: null, texto: "...Eu sei.", proxima: "c1_1a2" },
    c1_1a2: { quem: "eu", texto: "Sabe o quê?", proxima: "c1_1a3" },
    c1_1a3: { quem: "kaito", sprite: null, texto: "O ombro. Eu demorei pra tirar. A risada. E a quinta. Eu falei sim na sua frente sem olhar pra você.", proxima: "c1_1a4" },
    c1_1a4: { quem: "eu", texto: "Você riu de um gato que você desenhou pra ela. Na minha frente. Eu nem sabia que você desenhava.", proxima: "c1_1a5" },
    c1_1a5: { quem: "kaito", sprite: null, texto: "Eu não desenho. Eu desenhei um gato. Uma vez. No nono ano.", proxima: "c1_1a6" },
    c1_1a6: { quem: "eu", texto: "Kaito.", proxima: "c1_1a7" },
    c1_1a7: { quem: "kaito", sprite: null, texto: "...Tá. A risada foi de verdade. Eu não vou mentir pra você. Mas foi do gato. Não foi dela.", proxima: "c1_1aesc" },
    c1_1aesc: { escolhas: [
      { texto: "A. “Continuo puta.”", proxima: "c1_1a8", pontos: { kaito: 2 }, flags: ["Continua_puta"] },
      { texto: "B. “Desenha um gato pra mim. Aí a gente fica quite.”", proxima: "c1_1a9", pontos: { kaito: 3 }, flags: ["Gato_pra_mim"] },
      { texto: "C. “Ela sabe exatamente o que lembrar. E você deixa.”", proxima: "c1_1a10", pontos: { kaito: 2 }, flags: ["Voce_deixa"] }
    ]},
    c1_1a8: { quem: "kaito", sprite: null, texto: "Tá. Pode ficar. Eu ligo amanhã de novo. E depois. Até passar.", proxima: "c1_1a11" },
    c1_1a9: { tipo: "narracao", texto: "Silêncio. Depois um som de papel. Ele está procurando caneta no meio do mercado.", proxima: "c1_1a9b" },
    c1_1a9b: { quem: "kaito", sprite: null, texto: "Vai ser feio. Vai ter bigode torto. E vai segurar um hashi.", proxima: "c1_1a9c" },
    c1_1a9c: { quem: "eu", texto: "Eu quero um gato meu. Não o dela.", proxima: "c1_1a9d" },
    c1_1a9d: { quem: "kaito", sprite: null, texto: "...Então vai segurar um capacete vermelho.", proxima: "c1_1a11" },
    c1_1a10: { quem: "kaito", sprite: null, texto: "Eu deixava. Por um ano. Eu estou desacostumando. É devagar. Você me fala quando eu deixar. Que nem agora.", proxima: "c1_1a11" },
    c1_1a11: { quem: "kaito", sprite: null, texto: "Saio do mercado às dez. Chego no intervalo. Se você ainda estiver puta, eu fico do lado mesmo assim.", proxima: "c1_20" },
    c1_1b1: { quem: "kaito", sprite: null, texto: "Cuido. ...Você está estranha.", proxima: "c1_1b2" },
    c1_1b2: { quem: "eu", texto: "Eu dormi três horas.", proxima: "c1_1b3" },
    c1_1b3: { quem: "kaito", sprite: null, texto: "Não é sono. Mas tá. Eu chego no intervalo. Aí você me fala o que é.", proxima: "c1_20" },
    c1_1c1: { quem: "kaito", sprite: null, texto: "Não. Liguei pra ouvir se você estava bem. Avisar era desculpa.", proxima: "c1_1c2" },
    c1_1c2: { quem: "eu", texto: "Desde quando você precisa de desculpa?", proxima: "c1_1c3" },
    c1_1c3: { quem: "kaito", sprite: null, texto: "Desde ontem. Eu vi a sua cara na loja. Chego no intervalo.", proxima: "c1_20" },
    c1_20: { tipo: "narracao", sprite: null, texto: "Eu desligo. O Ren está me olhando da cozinha, com a xícara na mão.", proxima: "c1_21" },
    c1_21: { quem: "ren", sprite: "ren", texto: "Ele não vem.", proxima: "c1_22" },
    c1_22: { quem: "eu", texto: "Entrega do tio.", proxima: "c1_23" },
    c1_23: { quem: "ren", sprite: "ren", texto: "Então a gente vai a pé. Junto até a esquina.", proxima: "c1_24" },
    c1_24: { quem: "eu", texto: "Você que manda agora?", proxima: "c1_25" },
    c1_25: { quem: "ren", sprite: "ren", texto: "Eu que conheço o carro.", proxima: "c2_01" },

    /* =================== CENA 2 — A CAMINHO =================== */
    c2_01: { tipo: "narracao", cenario: "frente-casa-sn", transicao: "tempo", legenda: "6h55 — Cena 2", sprite: null, texto: "Na calçada, ele para antes de descer o degrau. Olha pra esquerda. Pra direita. Pro poste.", proxima: "c2_02" },
    c2_02: { quem: "eu", texto: "Você sempre faz isso?", proxima: "c2_03" },
    c2_03: { quem: "ren", sprite: "ren", texto: "Desde os oito anos.", proxima: "c2_04" },
    c2_04: { tipo: "narracao", texto: "Na segunda quadra, ele fala sem olhar pra mim.", proxima: "c2_05" },
    c2_05: { quem: "ren", sprite: "ren", texto: "Ontem você estava tremendo.", proxima: "c2_06" },
    c2_06: { quem: "eu", texto: "Era frio.", proxima: "c2_07" },
    c2_07: { quem: "ren", sprite: "ren", texto: "Não estava frio. Você estava com medo dele.", proxima: "c2_08" },
    c2_08: { tipo: "pensamento", texto: "Não. Não era dele.", proxima: "c2_esc2" },

    // ▶ ESCOLHA 2 — O medo
    c2_esc2: { escolhas: [
      { texto: "A. Contar a verdade. “Não era medo dele. Era de mim.”", proxima: "c2_2a1", pontos: {}, flags: ["Medo_de_mim"] },
      { texto: "B. “Deixa, Ren.”", proxima: "c2_2b1", pontos: {}, flags: ["Deixa_Ren_57"] },
      { texto: "C. “E você? Estava com medo de quê?”", proxima: "c2_2c1", pontos: {}, flags: ["Medo_Ren_57"] }
    ]},
    c2_2a1: { quem: "eu", texto: "Não era medo dele. Era de mim.", proxima: "c2_2a2" },
    c2_2a2: { quem: "ren", sprite: "ren", texto: "...De você?", proxima: "c2_2a3" },
    c2_2a3: { quem: "eu", texto: "Eu estava na janela olhando aquele carro. E eu queria descer. Eu queria abrir a porta daquele carro. E eu não sei se eu ia conseguir parar depois de abrir.", proxima: "c2_2a4" },
    c2_2a4: { tipo: "narracao", texto: "Ele para de andar. Olha pra minha mão. Eu também olho. Ela está fechada. Eu abro.", proxima: "c2_2a5" },
    c2_2a5: { quem: "eu", texto: "Eu tremia porque eu estava segurando. Só isso.", proxima: "c2_2a6" },
    c2_2a6: { quem: "ren", sprite: "ren", texto: "...Então segura. Ele quer isso. Ele adora gente que perde a cabeça na porta dele. Depois ele chama a polícia, educado, e fica com a razão.", proxima: "c2_10" },
    c2_2b1: { quem: "ren", sprite: "ren", texto: "Tá.", proxima: "c2_2b2" },
    c2_2b2: { tipo: "pensamento", texto: "Eu não conto. Mas a minha mão está fechada desde que eu desci o degrau. Eu só percebo agora. Abro. Fecha de novo sozinha.", proxima: "c2_10" },
    c2_2c1: { quem: "ren", sprite: "ren", texto: "De você abrir a porta.", proxima: "c2_2c2" },
    c2_2c2: { quem: "eu", texto: "...Por quê?", proxima: "c2_2c3" },
    c2_2c3: { quem: "ren", sprite: "ren", texto: "A escola inteira viu um palco tremer no show de talentos. Eu vi de perto. Eu sei o que você faz quando perde a paciência. Ele não sabe. Eu fiquei com medo de ele descobrir. E de você deixar.", proxima: "c2_10" },
    c2_10: { tipo: "narracao", texto: "Na esquina da escola, ele para.", proxima: "c2_11" },
    c2_11: { quem: "ren", sprite: "ren", texto: "Vai na frente.", proxima: "c2_12" },
    c2_12: { quem: "eu", texto: "Hoje você fala primeiro?", proxima: "c2_13" },
    c2_13: { quem: "ren", sprite: "ren", texto: "...Vai na frente.", proxima: "c3_01" },

    /* =================== CENA 3 — A SALA =================== */
    c3_01: { tipo: "narracao", cenario: "sala-de-aula", transicao: "tempo", legenda: "7h20 — Cena 3", sprite: "hana", texto: "A sala meio vazia. A Hana já está na carteira, com o caderno aberto e duas canetas em fila. Quando me vê, ela fecha o caderno.", proxima: "c3_02" },
    c3_02: { quem: "hana", sprite: "hana", texto: "Você não dormiu.", proxima: "c3_03" },
    c3_03: { quem: "eu", texto: "Bom dia pra você também, Hana.", proxima: "c3_04" },
    c3_04: { quem: "hana", sprite: "hana", texto: "Bom dia. Você não dormiu. Você está com a cara da semana de prova do ano passado, quando a Mio fez a gente estudar até as quatro.", proxima: "c3_05" },
    c3_05: { quem: "eu", texto: "Foi uma noite comprida.", proxima: "c3_06" },
    c3_06: { quem: "hana", sprite: "hana", texto: "Eu não vou perguntar. Eu prometi pra mim mesma que não ia perguntar. Mas se você precisar de alguém pra dormir aí, eu durmo. Eu levo meu travesseiro. Eu não ronco.", proxima: "c3_esc3" },

    // ▶ ESCOLHA 3 — A Hana
    c3_esc3: { escolhas: [
      { texto: "A. “Obrigada, Hana. Ainda não. Mas guarda essa oferta.”", proxima: "c3_3a1", pontos: {}, flags: ["Guarda_oferta_Hana"] },
      { texto: "B. “Você não ronca? A Mio diz que você fala dormindo.”", proxima: "c3_3b1", pontos: {}, flags: ["Hana_fala_dormindo"] },
      { texto: "C. “Hana. Você já teve medo de você mesma?”", proxima: "c3_3c1", pontos: {}, flags: ["Medo_mesma_Hana"] }
    ]},
    c3_3a1: { quem: "hana", sprite: "hana", texto: "Guardada. Ela não vence. Igual cupom de pizza que a Mio esquece na carteira.", proxima: "c3_10" },
    c3_3b1: { quem: "hana", sprite: "hana", texto: "Eu falo o nome de capitais. Isso não é falar dormindo. Isso é revisar.", proxima: "c3_10" },
    c3_3c1: { tipo: "narracao", texto: "Ela não responde rápido. A Hana nunca responde rápido coisa séria.", proxima: "c3_3c2" },
    c3_3c2: { quem: "hana", sprite: "hana", texto: "Já. No sexto ano, uma menina leu meu diário em voz alta na sala. Eu fiquei com tanta raiva que eu rasguei o caderno dela inteiro. Folha por folha. Eu nunca tinha rasgado nada.", proxima: "c3_3c3" },
    c3_3c3: { quem: "hana", sprite: "hana", texto: "No outro dia eu fiquei com medo de mim. Não da raiva. De não ter parado.", proxima: "c3_3c4" },
    c3_3c4: { quem: "eu", texto: "E agora?", proxima: "c3_3c5" },
    c3_3c5: { quem: "hana", sprite: "hana", texto: "Agora eu faço lista. Quando eu fico com raiva, eu faço lista. É chato. Funciona.", proxima: "c3_10" },
    c3_10: { tipo: "narracao", sprite: "mio", texto: "A porta abre. A Mio entra correndo, com o pão na boca e a mochila aberta.", proxima: "c3_11" },
    c3_11: { quem: "mio", sprite: "mio", texto: "Cheguei. Ninguém fala nada. Eu cheguei antes do sinal. Isso é histórico. Alguém filma.", proxima: "c3_12" },
    c3_12: { quem: "hana", sprite: "hana", texto: "O sinal tocou faz dois minutos, Mio.", proxima: "c3_13" },
    c3_13: { quem: "mio", sprite: "mio", texto: "O sinal está adiantado. Eu vou fazer abaixo-assinado.", proxima: "c3_cam" },
    c3_cam: { caminhos: [
      { flag: "Ren_fala_primeiro", proxima: "c3_14t" }
    ], proxima: "c3_14" },
    c3_14t: { tipo: "pensamento", texto: "O Takeo chegou cedo. Bem cedo. Ele disse que ia, pra ninguém ter tempo de desistir.", proxima: "c3_14" },
    c3_14: { tipo: "narracao", sprite: null, texto: "Cinco minutos depois, o Ren entra. Passa do lado da carteira do Takeo. E abre a boca antes de chegar.", proxima: "c3_15" },
    c3_15: { quem: "ren", sprite: "ren", texto: "Bom dia.", proxima: "c3_16" },
    c3_16: { tipo: "narracao", sprite: "takeo", texto: "Baixo. Rápido. Quase tropeçando. O Takeo levanta a cabeça.", proxima: "c3_17" },
    c3_17: { quem: "takeo", sprite: "takeo", texto: "Bom dia, Ren.", proxima: "c3_18" },
    c3_18: { tipo: "narracao", sprite: "mio", texto: "Com o nome. O Ren senta e fica olhando o tampo da carteira. A Mio deixa o pão cair.", proxima: "c3_19" },
    c3_19: { quem: "mio", sprite: "mio", texto: "(sussurrando, me cutucando) Ele falou primeiro. O REN falou primeiro. SN. Ontem foi o Takeo. Hoje foi o Ren. Amanhã o quê? O Ryuji dá um abraço nele? O mundo vai acabar e eu nem fiz franja.", proxima: "c3_20" },
    c3_20: { quem: "hana", sprite: "hana", texto: "Mio. Pega o pão.", proxima: "c3_21" },
    c3_21: { quem: "mio", sprite: "mio", texto: "Eu pego o pão quando alguém me explicar o que está acontecendo nessa sala. SN. Você sabe. Você tem a cara de quem sabe.", proxima: "c3_esc4" },

    // ▶ ESCOLHA 4 — A Mio
    c3_esc4: { escolhas: [
      { texto: "A. “Eu sei um pouco. Depois. Prometo.”", proxima: "c3_4a1", pontos: {}, flags: ["Depois_Mio_57"] },
      { texto: "B. “As pessoas mudam, Mio. Às vezes de um dia pro outro.”", proxima: "c3_4b1", pontos: {}, flags: ["Pessoas_mudam"] },
      { texto: "C. “Pega o pão, Mio.”", proxima: "c3_4c1", pontos: {}, flags: ["Pega_pao"] }
    ]},
    c3_4a1: { quem: "mio", sprite: "mio", texto: "Depois. Todo mundo fala depois. O depois de vocês é um lugar onde ninguém nunca chegou. Tá. Mas eu vou cobrar com juros.", proxima: "c3_30" },
    c3_4b1: { quem: "mio", sprite: "mio", texto: "De um dia pro outro? Eu demorei três anos pra gostar de berinjela. E ainda não gosto. Isso não é mudar, é milagre.", proxima: "c3_30" },
    c3_4c1: { quem: "mio", sprite: "mio", texto: "...Duas pessoas me mandaram pegar o pão em um minuto. Eu sou uma vítima. Eu pego o pão.", proxima: "c3_30" },

    /* =================== CENA 3B — A MENSAGEM =================== */
    c3_30: { tipo: "narracao", sprite: null, transicao: "tempo", legenda: "Segunda aula", texto: "Na segunda aula, o meu celular vibra embaixo da carteira. Um número que eu nunca salvei. Eu sei de quem é antes de abrir.", proxima: "c3_31" },
    c3_31: { quem: "mensagem", rotulo: "Mensagem — Serena", texto: "oi SN 🤍 fiquei pensando naquela foto da esquina. sabe o garoto de capuz? ele segurava a costela de um jeito engraçado.", proxima: "c3_32" },
    c3_32: { quem: "mensagem", rotulo: "Mensagem — Serena", texto: "igualzinho o seu colega que voltou ontem. da gripe. 🤍 que coincidência, né?", proxima: "c3_33" },
    c3_33: { quem: "mensagem", rotulo: "Mensagem — Serena", texto: "amanhã eu e o kai vamos ficar a tarde toda na biblioteca. seria chato eu ficar sem nada pra fazer e começar a contar coincidências pros outros. a escola adora uma coincidência.", proxima: "c3_34" },
    c3_34: { tipo: "pensamento", texto: "Ela ligou as coisas. A costela. A gripe. A foto. Ela não precisa provar nada. A escola não pede prova. Só pede uma história.", proxima: "c3_35" },
    c3_35: { tipo: "pensamento", texto: "E a história é: o garoto da foto era o Ren. O Kaito mentiu pra escola inteira pra esconder o Ren. E o Ren dormiu na minha casa. A gangue inteira do Kaito vai saber que eu escondi o Ren. E a escola inteira vai saber que o Takeo deu bom dia pra quem quebrou ele.", proxima: "c3_36" },
    c3_36: { tipo: "narracao", texto: "Eu estou segurando o celular com tanta força que a capa estala. Eu solto. Devagar. Um dedo de cada vez. A Hana, do meu lado, para de escrever.", proxima: "c3_esc5" },

    // ▶ ESCOLHA 5 — A mensagem da Serena
    c3_esc5: { escolhas: [
      { texto: "A. Tirar print e mandar pro Kaito.", proxima: "c3_5a1", pontos: { kaito: 2 }, flags: ["Mostrou_DM"] },
      { texto: "B. Responder: “Ele está ótimo. Bom trabalho amanhã.”", proxima: "c3_5b1", pontos: {}, flags: ["Respondeu_Serena_57"] },
      { texto: "C. Virar o celular pra Hana, embaixo da carteira.", proxima: "c3_5c1", pontos: {}, flags: ["Mostrou_Hana"] },
      { texto: "D. Não responder. Deixar no visto.", proxima: "c3_5d1", pontos: {}, flags: ["Visto_Serena"] }
    ]},
    c3_5a1: { tipo: "narracao", texto: "Eu tiro o print. Mando. Ele está no meio de repolho e caixote. Dois minutos.", proxima: "c3_5a2" },
    c3_5a2: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Vi. Não responde ela. Chego no intervalo.", proxima: "c4_01" },
    c3_5b1: { tipo: "narracao", texto: "Eu mando. Ela visualiza na hora. Os três pontinhos aparecem. Somem. Aparecem.", proxima: "c3_5b2" },
    c3_5b2: { quem: "mensagem", rotulo: "Mensagem — Serena", texto: "obrigada 🤍 você é sempre tão educada.", proxima: "c3_5b3" },
    c3_5b3: { tipo: "pensamento", texto: "Educada. É a palavra que ela usa quando quer dizer que eu perdi.", proxima: "c4_01" },
    c3_5c1: { tipo: "narracao", sprite: "hana", texto: "Eu viro o celular. A Hana lê. Duas vezes. Ela não pergunta quem é o colega. Ela olha pro fundo da sala por meio segundo e volta.", proxima: "c3_5c2" },
    c3_5c2: { quem: "hana", sprite: "hana", texto: "(escrevendo no canto do meu caderno) “não responde. não apaga. tira print. ameaça por escrito é prova.”", proxima: "c3_5c3" },
    c3_5c3: { quem: "hana", sprite: "hana", texto: "(escrevendo embaixo) “e respira. sua mão tá branca.”", proxima: "c3_5c4" },
    c3_5c4: { tipo: "pensamento", texto: "Ela não perguntou nada. Ela nunca pergunta. Ela só arruma.", proxima: "c4_01" },
    c3_5d1: { tipo: "narracao", texto: "Eu viro o celular pra baixo. Ele vibra mais uma vez.", proxima: "c3_5d2" },
    c3_5d2: { quem: "mensagem", rotulo: "Mensagem — Serena", texto: "tudo bem, não precisa responder. eu entendo. 🤍", proxima: "c4_01" },

    /* =================== CENA 4 — EDUCAÇÃO FÍSICA =================== */
    c4_01: { tipo: "narracao", cenario: "patio", transicao: "tempo", legenda: "Terceira aula — Educação física — Cena 4", sprite: null, texto: "Quadra. Vôlei. Meninas de um lado, meninos do outro, rede no meio. O professor apita sem parar e ninguém sabe por quê.", proxima: "c4_02" },
    c4_02: { quem: "mio", sprite: "mio", texto: "Time eu, SN e Hana. Ninguém mais entra. A Akane pode entrar se não tocar na bola.", proxima: "c4_03" },
    c4_03: { quem: "akane", sprite: "akane:escolar", texto: "Eu nem queria tocar na bola. Eu vim pela sombra.", proxima: "c4_04" },
    c4_04: { tipo: "narracao", texto: "Do outro lado da rede, a Reina e mais três. Na arquibancada, o Ren, dispensado por atestado, sentado sozinho na ponta. O Takeo jogando no time dos meninos, na quadra do lado.", proxima: "c4_05" },
    c4_05: { tipo: "narracao", texto: "A bola vem alta. A Hana levanta. Perfeito. A bola sobe na minha frente, no ponto exato. Eu pulo.", proxima: "c4_06" },
    c4_06: { tipo: "pensamento", texto: "A mensagem. A costela. Coincidência. O carro embaixo do poste. A minha mão fecha no ar.", proxima: "c4_07" },
    c4_07: { tipo: "pensamento", texto: "Se eu bater com tudo, a bola não volta. A bola atravessa. Atravessa a Reina. Atravessa a parede.", proxima: "c4_08" },
    c4_08: { tipo: "narracao", efeito: "tremor", texto: "Eu abro a mão no último segundo. Toco na bola com a ponta dos dedos. Ela passa por cima da rede devagar, molinha, e cai no chão do outro lado. Ninguém pega. Ponto.", proxima: "c4_09" },
    c4_09: { quem: "mio", sprite: "mio", texto: "PONTO! ...Mas você bateu fraquinho. Por que você bateu fraquinho? Você nunca bate fraquinho. Você bate como se a bola tivesse xingado a sua mãe.", proxima: "c4_10" },
    c4_10: { tipo: "narracao", texto: "Eu desço. A minha mão está formigando. Eu escondo ela atrás das costas.", proxima: "c4_esc6" },

    // ▶ ESCOLHA 6 — Na quadra
    c4_esc6: { escolhas: [
      { texto: "A. “Eu tô cansada, Mio.”", proxima: "c4_6a1", pontos: {}, flags: ["Cansada_volei"] },
      { texto: "B. “Foi estratégia. Bola de lado é mais difícil de pegar.”", proxima: "c4_6b1", pontos: {}, flags: ["Estrategia_volei"] },
      { texto: "C. Pedir pra sair. Sentar na arquibancada.", proxima: "c4_6c1", pontos: {}, flags: ["Arquibancada_57"] }
    ]},
    c4_6a1: { quem: "mio", sprite: "mio", texto: "Cansada. Tá. Eu também estou cansada. Cansada de ninguém me contar nada. Hana, você também está cansada?", proxima: "c4_6a2" },
    c4_6a2: { quem: "hana", sprite: "hana", texto: "Eu estou ótima. Saca, Mio.", proxima: "c4_20" },
    c4_6b1: { quem: "mio", sprite: "mio", texto: "Estratégia. Você. Que no último jogo derrubou a rede inteira.", proxima: "c4_6b2" },
    c4_6b2: { quem: "eu", texto: "Por isso. Agora eu sou estratégica.", proxima: "c4_6b3" },
    c4_6b3: { quem: "mio", sprite: "mio", texto: "Eu não acredito em nada que você fala desde segunda. Mas é ponto. Ponto eu aceito.", proxima: "c4_20" },
    c4_6c1: { tipo: "narracao", texto: "Eu levanto a mão. O professor apita sem olhar. Eu subo a arquibancada. Sento duas fileiras abaixo do Ren. Não do lado. Perto.", proxima: "c4_6c2" },
    c4_6c2: { quem: "ren", sprite: "ren", texto: "(sem olhar pra mim) Você segurou.", proxima: "c4_6c3" },
    c4_6c3: { quem: "eu", texto: "Você viu?", proxima: "c4_6c4" },
    c4_6c4: { quem: "ren", sprite: "ren", texto: "Eu vi a sua mão abrir. Ninguém mais viu. ...Foi bom.", proxima: "c4_20" },
    c4_20: { tipo: "narracao", sprite: null, transicao: "tempo", legenda: "Fim da aula", texto: "No fim da aula, a gente senta na arquibancada, as três, enquanto os meninos terminam o jogo deles. A Mio com a garrafa de água na testa. A Hana amarrando o tênis duas vezes.", proxima: "c4_21" },
    c4_21: { quem: "mio", sprite: "mio", texto: "Tá. Agora sério. Amanhã é quinta. A Serena vai passar a tarde inteira na biblioteca com o Kaito. Eu tenho um plano.", proxima: "c4_22" },
    c4_22: { quem: "hana", sprite: "hana", texto: "Não.", proxima: "c4_23" },
    c4_23: { quem: "mio", sprite: "mio", texto: "Você nem ouviu o plano!", proxima: "c4_24" },
    c4_24: { quem: "hana", sprite: "hana", texto: "Seu plano envolve você se esconder atrás da estante de geografia com um livro de cabeça pra baixo.", proxima: "c4_25" },
    c4_25: { quem: "mio", sprite: "mio", texto: "...Não de cabeça pra baixo. Eu ia ler de verdade. Um pouco.", proxima: "c4_26" },
    c4_26: { quem: "mio", sprite: "mio", texto: "SN. Fala você. Você não está com raiva? Ela grudou nele na loja ontem, a escola inteira sabe. A prima da Akane contou. O ombro. O gato. Tudo.", proxima: "c4_esc7" },

    // ▶ ESCOLHA 7 — Com as meninas
    c4_esc7: { escolhas: [
      { texto: "A. “Eu tô com raiva. Dele também. Não só dela.”", proxima: "c4_7a1", pontos: {}, flags: ["Raiva_meninas"] },
      { texto: "B. “Ninguém vai pra biblioteca amanhã. Nenhuma de nós. Promete.”", proxima: "c4_7b1", pontos: {}, flags: ["Ninguem_biblioteca"] },
      { texto: "C. “Mio, eu não posso aparecer lá. Não é por orgulho.”", proxima: "c4_7c1", pontos: {}, flags: ["Nao_posso_aparecer"] }
    ]},
    c4_7a1: { quem: "mio", sprite: "mio", texto: "DELE? Finalmente. Eu achei que você ia defender ele até o fim do mundo.", proxima: "c4_7a2" },
    c4_7a2: { quem: "eu", texto: "Ele demorou pra tirar o braço. Ele riu. Ele disse sim pra quinta sem olhar pra mim.", proxima: "c4_7a3" },
    c4_7a3: { quem: "hana", sprite: "hana", texto: "E você falou isso pra ele?", proxima: "c4_7a4" },
    c4_7a4: { caminhos: [
      { flag: "Puta_Kaito", proxima: "c4_7a5s" }
    ], proxima: "c4_7a5n" },
    c4_7a5s: { quem: "eu", texto: "Falei. Hoje de manhã. Ele disse que sabia. Que ia ligar todo dia até passar.", proxima: "c4_7a6s" },
    c4_7a6s: { quem: "mio", sprite: "mio", texto: "...Tá. Isso foi bom. Eu odeio quando ele faz coisa boa. Eu ia xingar ele o recreio inteiro.", proxima: "c4_30" },
    c4_7a5n: { quem: "eu", texto: "Não.", proxima: "c4_7a6n" },
    c4_7a6n: { quem: "hana", sprite: "hana", texto: "Fala. Ele não adivinha. Nenhum deles adivinha. Eles precisam de legenda.", proxima: "c4_30" },
    c4_7b1: { quem: "mio", sprite: "mio", texto: "Nenhuma? Nem eu disfarçada?", proxima: "c4_7b2" },
    c4_7b2: { quem: "eu", texto: "Principalmente você disfarçada.", proxima: "c4_7b3" },
    c4_7b3: { quem: "mio", sprite: "mio", texto: "...Prometo. Com dor no coração. Eu tinha comprado óculos escuros.", proxima: "c4_30" },
    c4_7c1: { quem: "hana", sprite: "hana", texto: "Por causa da mensagem.", proxima: "c4_7c2" },
    c4_7c2: { quem: "mio", sprite: "mio", texto: "Que mensagem? Que mensagem? Tem mensagem? Ninguém me mostrou mensagem!", proxima: "c4_7c3" },
    c4_7c3: { quem: "hana", sprite: "hana", texto: "Mio. Se a SN diz que não pode, ela não pode. A gente não vai. E a gente senta do lado dela no intervalo amanhã. A tarde toda, se precisar.", proxima: "c4_7c4" },
    c4_7c4: { quem: "mio", sprite: "mio", texto: "...Tá. Mas no intervalo eu escolho o lugar. E vai ser longe da biblioteca. E perto da cantina.", proxima: "c4_30" },
    c4_30: { tipo: "narracao", sprite: null, texto: "O sinal toca. Na quadra do lado, o Takeo faz um ponto e não comemora. Olha pra arquibancada. Pro Ren. Depois pra mim. E volta pro jogo.", proxima: "c5_01" },

    /* =================== CENA 5 — O INTERVALO =================== */
    c5_01: { tipo: "narracao", cenario: "patio-fundos", transicao: "tempo", legenda: "Intervalo — Cena 5", sprite: null, texto: "O Ren no mesmo canto do muro. Hoje ele trouxe a bolacha sozinho. O Ryuji na quadra, de saco de papel na mão. O Blake na árvore torta. O Takeo no estacionamento. O Victor no banco do castigo, pelo terceiro dia seguido. E, no portão dos fundos, uma moto preta chegando.", proxima: "c5_esc8" },

    // ▶ ESCOLHA 8 — O intervalo (livre)
    c5_esc8: { sugerir: true, escolhas: [
      { texto: "Ryuji — o saco de papel tem cheiro de coxinha.", proxima: "c5_r01", personagem: "ryuji", pontos: { ryuji: 2 }, flags: ["Intervalo_Ryuji_57"] },
      { texto: "Takeo — ele está sozinho no estacionamento, olhando a moto.", proxima: "c5_t01", personagem: "takeo", pontos: { takeo: 2 }, flags: ["Intervalo_Takeo_57"] },
      { texto: "Blake — ele está olhando pra janela do bloco B.", proxima: "c5_b01", personagem: "blake", pontos: { blake: 2 }, flags: ["Intervalo_Blake_57"] },
      { texto: "Victor — terceiro dia no banco do castigo.", proxima: "c5_v01", personagem: "victor", pontos: { victor: 2 }, flags: ["Intervalo_Victor_57"] },
      { texto: "Kaito — a moto preta no portão dos fundos.", proxima: "c5_k01", personagem: "kaito", pontos: { kaito: 2 }, flags: ["Intervalo_Kaito_57"] }
    ]},

    // ---------- Intervalo: Ryuji ----------
    c5_r01: { tipo: "narracao", sprite: "ryuji", texto: "O Ryuji está sentado na mureta da quadra. Do lado bem oposto ao do Ren. Quando eu chego, ele estende o saco sem olhar.", proxima: "c5_r02" },
    c5_r02: { quem: "ryuji", sprite: "ryuji", texto: "Coxinha. Frango. Não é pra você. Sobrou.", proxima: "c5_r03" },
    c5_r03: { quem: "eu", texto: "Sobrou às nove e meia da manhã?", proxima: "c5_r04" },
    c5_r04: { quem: "ryuji", sprite: "ryuji", texto: "Sobrou. Come e não discute.", proxima: "c5_r05" },
    c5_r05: { tipo: "narracao", texto: "Eu sento. Eu como. Ele chuta uma pedrinha.", proxima: "c5_r06" },
    c5_r06: { quem: "ryuji", sprite: "ryuji", texto: "O Takeo me mandou mensagem às sete e vinte. “ele falou primeiro.” Com ponto final. Só isso.", proxima: "c5_r07" },
    c5_r07: { quem: "eu", texto: "E você?", proxima: "c5_r08" },
    c5_r08: { quem: "ryuji", sprite: "ryuji", texto: "Eu li umas trinta vezes. No banheiro. Na fila da cantina. No meio da aula de física. O professor me perguntou a fórmula e eu respondi “ele falou primeiro”.", proxima: "c5_r09" },
    c5_r09: { quem: "ryuji", sprite: "ryuji", texto: "...Você está com a mão fechada desde que sentou.", proxima: "c5_resc" },
    c5_resc: { escolhas: [
      { texto: "A. “Ryuji. Você já quis bater em alguém e ficou com medo de não conseguir parar?”", proxima: "c5_ra1", pontos: { ryuji: 3 }, flags: ["Medo_parar_Ryuji"] },
      { texto: "B. “Obrigada pela coxinha que sobrou.”", proxima: "c5_rb1", pontos: { ryuji: 2 }, flags: ["Coxinha_sobrou"] },
      { texto: "C. “Você está menos bravo.”", proxima: "c5_rc1", pontos: { ryuji: 2 }, flags: ["Menos_bravo_57"] }
    ]},
    c5_ra1: { tipo: "narracao", texto: "Ele para de chutar a pedrinha. Olha pro curativo no nó dos dedos.", proxima: "c5_ra2" },
    c5_ra2: { quem: "ryuji", sprite: "ryuji", texto: "Todo dia. Desde os doze. Por isso eu bato em porta. Porta não sangra.", proxima: "c5_ra3" },
    c5_ra3: { quem: "ryuji", sprite: "ryuji", texto: "Quando der vontade, procura uma porta. Ou me chama. Eu te empresto a do box do banheiro do bloco C. Já está amassada mesmo.", proxima: "c5_r20" },
    c5_rb1: { quem: "ryuji", sprite: "ryuji", texto: "De nada. Amanhã vai sobrar de novo. Coxinha é um bicho que sobra muito.", proxima: "c5_r20" },
    c5_rc1: { quem: "ryuji", sprite: "ryuji", texto: "Com você. Com ele, não. Não mistura.", proxima: "c5_r20" },
    c5_r20: { tipo: "narracao", texto: "O sinal toca. Ele amassa o saco e joga no lixo do outro lado da quadra. Acerta. Olha pra mim pra ver se eu vi. Eu vi.", proxima: "c6_01" },

    // ---------- Intervalo: Takeo ----------
    c5_t01: { tipo: "narracao", sprite: "takeo", texto: "O Takeo está sentado na moto azul parada, com o onigiri na mão, sem comer.", proxima: "c5_t02" },
    c5_t02: { quem: "eu", texto: "Ele falou primeiro.", proxima: "c5_t03" },
    c5_t03: { quem: "takeo", sprite: "takeo", texto: "A voz dele tremeu. Você ouviu?", proxima: "c5_t04" },
    c5_t04: { quem: "eu", texto: "Ouvi. E você falou o nome dele.", proxima: "c5_t05" },
    c5_t05: { quem: "takeo", sprite: "takeo", texto: "Saiu. Eu não pensei. Ele ficou com uma cara... como se ninguém nunca tivesse falado o nome dele sem ser pra brigar.", proxima: "c5_t06" },
    c5_t06: { quem: "takeo", sprite: "takeo", texto: "Eu achei que ia sentir alguma coisa grande. Mas foi só estranho. Como quando a dor do braço some e você fica esperando ela voltar.", proxima: "c5_tesc" },
    c5_tesc: { escolhas: [
      { texto: "A. “E se ela não voltar?”", proxima: "c5_ta1", pontos: { takeo: 3 }, flags: ["Dor_nao_volta"] },
      { texto: "B. “Takeo. No vôlei, eu quase bati com tudo. Eu fiquei com medo.”", proxima: "c5_tb1", pontos: { takeo: 3 }, flags: ["Contou_volei_Takeo"] },
      { texto: "C. “Come o onigiri. Você está segurando faz dez minutos.”", proxima: "c5_tc1", pontos: { takeo: 2 }, flags: ["Come_onigiri"] }
    ]},
    c5_ta1: { quem: "takeo", sprite: "takeo", texto: "Aí eu vou ter que aprender a não esperar. Isso eu ainda não sei.", proxima: "c5_t20" },
    c5_tb1: { quem: "takeo", sprite: "takeo", texto: "Eu vi. Da outra quadra. Você abriu a mão no ar.", proxima: "c5_tb2" },
    c5_tb2: { quem: "eu", texto: "Eu tenho medo de um dia não abrir.", proxima: "c5_tb3" },
    c5_tb3: { quem: "takeo", sprite: "takeo", texto: "Você abriu hoje. Abriu no galpão. Abriu em todas as vezes que eu vi. Eu não tenho medo de você, SN. Eu só tenho medo de alguém fazer você achar que precisa fechar.", proxima: "c5_t20" },
    c5_tc1: { tipo: "narracao", texto: "Ele olha pra mão. Ri. Morde.", proxima: "c5_tc2" },
    c5_tc2: { quem: "takeo", sprite: "takeo", texto: "Ameixa. Quer metade? Ninguém quer nunca.", proxima: "c5_t20" },
    c5_t20: { quem: "takeo", sprite: "takeo", texto: "Aquele carro de ontem. Na saída. Se precisar de moto, a minha é devagar. Mas liga.", proxima: "c6_01" },

    // ---------- Intervalo: Blake ----------
    c5_b01: { tipo: "narracao", sprite: "blake", texto: "O Blake está encostado na árvore torta, olhando pra cima. Pra janela do segundo andar do bloco B.", proxima: "c5_b02" },
    c5_b02: { quem: "blake", sprite: "blake", texto: "Ela está na janela desde que tocou o sinal. Olhando o canto do sol.", proxima: "c5_b03" },
    c5_b03: { tipo: "narracao", texto: "Lá em cima, na janela, a Serena. Com o celular na mão. Olhando o Ren comer bolacha.", proxima: "c5_b04" },
    c5_b04: { quem: "eu", texto: "Ela juntou tudo, Blake. A costela, a gripe, a foto. Ela me mandou mensagem. Se eu atrapalhar amanhã, ela conta.", proxima: "c5_b05" },
    c5_b05: { tipo: "narracao", texto: "Ele não muda a cara. Mas o braço cruzado aperta.", proxima: "c5_b06" },
    c5_b06: { quem: "blake", sprite: "blake", texto: "Ela não tem prova. Ela tem uma suspeita e uma plateia. É o suficiente pra escola. Não é suficiente pra ela gastar à toa. Ela vai guardar enquanto servir.", proxima: "c5_besc" },
    c5_besc: { escolhas: [
      { texto: "A. “E quando parar de servir?”", proxima: "c5_ba1", pontos: { blake: 3 }, flags: ["Parar_servir"] },
      { texto: "B. “Eu quero subir naquela janela, Blake. Eu tenho medo do que eu faria.”", proxima: "c5_bb1", pontos: { blake: 3 }, flags: ["Janela_Blake"] },
      { texto: "C. “Seus irmãos ficam olhando pela janela assim?”", proxima: "c5_bc1", pontos: { blake: 2 }, flags: ["Gemeos_janela"] }
    ]},
    c5_ba1: { quem: "blake", sprite: "blake", texto: "Aí ela gasta. Por isso a gente tem que tirar o valor antes. Se todo mundo que importa já souber, a história dela vale menos.", proxima: "c5_ba2" },
    c5_ba2: { quem: "eu", texto: "Todo mundo que importa já sabe. Vocês.", proxima: "c5_ba3" },
    c5_ba3: { quem: "blake", sprite: "blake", texto: "Não. Falta o Takeo saber que ela sabe. Ele merece saber antes da escola. Conta pra ele.", proxima: "c5_b20" },
    c5_bb1: { quem: "blake", sprite: "blake", texto: "Eu sei. Você está segurando o tronco da árvore desde que chegou.", proxima: "c5_bb2" },
    c5_bb2: { tipo: "narracao", texto: "Eu olho. A minha mão está no tronco. A casca embaixo dela está afundando. Eu tiro.", proxima: "c5_bb3" },
    c5_bb3: { quem: "blake", sprite: "blake", texto: "No dojô a gente aprende uma coisa antes de aprender a bater. Respirar com a mão aberta. Quatro segundos dentro, quatro fora. Faz comigo.", proxima: "c5_bb4" },
    c5_bb4: { tipo: "narracao", texto: "Eu faço. Ele faz junto, sem olhar pra mim, olhando pra janela. Na terceira vez, a minha mão para de formigar.", proxima: "c5_b20" },
    c5_bc1: { quem: "blake", sprite: "blake", texto: "Os gêmeos? Eles ficam na janela esperando eu chegar. Isso é diferente. Isso é bom. A gente reconhece a diferença pela cara.", proxima: "c5_b20" },
    c5_b20: { tipo: "narracao", texto: "Lá em cima, a Serena abaixa o celular. Olha pra gente. Sorri. E sai da janela.", proxima: "c6_01" },

    // ---------- Intervalo: Victor ----------
    c5_v01: { tipo: "narracao", cenario: "corredor", sprite: null, texto: "O banco do castigo. O Victor de braço cruzado, sem a pose de rede de praia.", proxima: "c5_v02" },
    c5_v02: { quem: "eu", texto: "Terceiro dia.", proxima: "c5_v03" },
    c5_v03: { quem: "victor", sprite: "victor", texto: "A representante contou pra Serena que eu sei do pote. A Serena contou pra coordenadora que eu ando perseguindo a representante. Agora eu tenho banco até sexta.", proxima: "c5_v04" },
    c5_v04: { quem: "eu", texto: "Ela fez isso?", proxima: "c5_v05" },
    c5_v05: { quem: "victor", sprite: "victor", texto: "Ela não fez nada. Ela só contou. É assim que ela faz. ...E hoje ela está com cara de quem achou uma peça a mais no motor.", proxima: "c5_v06" },
    c5_v06: { quem: "eu", texto: "Ela juntou a foto com o Ren.", proxima: "c5_v07" },
    c5_v07: { quem: "victor", sprite: "victor", texto: "...Oxi. Rápido. Eu demorei dois dias. Ela demorou um intervalo.", proxima: "c5_vesc" },
    c5_vesc: { escolhas: [
      { texto: "A. “Desculpa pelo banco, Victor.”", proxima: "c5_va1", pontos: { victor: 2 }, flags: ["Desculpa_banco"] },
      { texto: "B. “O que você faria no meu lugar?”", proxima: "c5_vb1", pontos: { victor: 3 }, flags: ["Seu_lugar_Victor"] },
      { texto: "C. “Para de se meter. Ela vai te ferrar de verdade.”", proxima: "c5_vc1", pontos: { victor: 2 }, flags: ["Para_Victor"] }
    ]},
    c5_va1: { quem: "victor", sprite: "victor", texto: "O banco é meu. Eu tenho até almofada imaginária aqui. Você que não devia ficar me visitando. Vai pegar mal pra você.", proxima: "c5_v20" },
    c5_vb1: { quem: "victor", sprite: "victor", texto: "No seu lugar? Eu não ia fazer nada amanhã. Ia deixar ela ganhar a quinta. Quinta é pouco. Ela acha que é muito. Deixa ela achar.", proxima: "c5_vb2" },
    c5_vb2: { quem: "victor", sprite: "victor", texto: "Quem ganha pouco e acha que ganhou muito relaxa. E quem relaxa erra.", proxima: "c5_v20" },
    c5_vc1: { quem: "victor", sprite: "victor", texto: "Ela já está me ferrando. Eu só escolho o motivo.", proxima: "c5_v20" },
    c5_v20: { quem: "victor", sprite: "victor", texto: "Vai. A coordenadora acha que a gente está tramando. E a gente está.", proxima: "c6_01" },

    // ---------- Intervalo: Kaito ----------
    c5_k01: { tipo: "narracao", sprite: "kaito", texto: "Ele estaciona do lado do muro dos fundos. Tira o capacete. Tem cheiro de repolho e de rua. Ele me vê vindo e não fala nada até eu chegar perto.", proxima: "c5_k02" },
    c5_k02: { caminhos: [
      { flag: "Puta_Kaito", proxima: "c5_k03p" },
      { flag: "Mostrou_DM", proxima: "c5_k03d" }
    ], proxima: "c5_k03n" },
    c5_k03p: { quem: "kaito", sprite: "kaito", texto: "Ainda está puta?", proxima: "c5_k04p" },
    c5_k04p: { quem: "eu", texto: "Estou.", proxima: "c5_k05p" },
    c5_k05p: { quem: "kaito", sprite: "kaito", texto: "Tá. Eu fico do lado mesmo assim. Eu falei.", proxima: "c5_k06p" },
    c5_k06p: { tipo: "narracao", texto: "Ele encosta no muro. Do meu lado. Perto. O ombro dele encosta no meu. E fica. E ele olha pra frente como se não tivesse percebido. Ele percebeu.", proxima: "c5_k10" },
    c5_k03d: { quem: "kaito", sprite: "kaito", texto: "Ela mandou aquilo na segunda aula.", proxima: "c5_k04d" },
    c5_k04d: { quem: "eu", texto: "Ontem ela riu com você do gato. Hoje manda isso pra mim. São a mesma coisa, Kaito.", proxima: "c5_k05d" },
    c5_k05d: { quem: "kaito", sprite: "kaito", texto: "Eu sei. Eu demorei um ano pra aprender isso. Você aprendeu em dois dias.", proxima: "c5_k10" },
    c5_k03n: { quem: "kaito", sprite: "kaito", texto: "Você está com cara de quem quer quebrar alguma coisa.", proxima: "c5_k04n" },
    c5_k04n: { quem: "eu", texto: "Eu estou com cara de quem quer NÃO quebrar alguma coisa. É diferente.", proxima: "c5_k05n" },
    c5_k05n: { quem: "kaito", sprite: "kaito", texto: "...É. É diferente. Senta.", proxima: "c5_k10" },
    c5_k10: { quem: "kaito", sprite: "kaito", texto: "O tio mandou isso.", proxima: "c5_k11" },
    c5_k11: { tipo: "narracao", texto: "Ele tira do bolso da jaqueta um papel dobrado. É um guardanapo da loja. Dentro, um desenho a caneta. Um gato. Bigode torto. Segurando um capacete vermelho maior do que ele.", proxima: "c5_k12" },
    c5_k12: { quem: "kaito", sprite: "kaito", texto: "O tio não mandou. Eu fiz no caminhão. Ficou horrível.", proxima: "c5_kesc" },
    c5_kesc: { escolhas: [
      { texto: "A. “Ficou horrível. Eu vou guardar pra sempre.”", proxima: "c5_ka1", pontos: { kaito: 3 }, flags: ["Gato_guardado"] },
      { texto: "B. “Isso não apaga ontem.”", proxima: "c5_kb1", pontos: { kaito: 2 }, flags: ["Nao_apaga_ontem"] },
      { texto: "C. “Ela juntou a foto com o Ren, Kaito. Se eu aparecer amanhã, ela conta.”", proxima: "c5_kc1", pontos: { kaito: 2 }, flags: ["Contou_ameaca_Kaito"] }
    ]},
    c5_ka1: { quem: "kaito", sprite: "kaito", texto: "...Pra sempre é muito tempo pra um guardanapo.", proxima: "c5_ka2" },
    c5_ka2: { quem: "eu", texto: "Eu plastifico.", proxima: "c5_k20" },
    c5_kb1: { quem: "kaito", sprite: "kaito", texto: "Não apaga. Não era pra apagar. Era pra você ter um gato também.", proxima: "c5_k20" },
    c5_kc1: { tipo: "narracao", texto: "A cara dele fecha. Do jeito que fechava no começo do ano, antes de eu conhecer ele.", proxima: "c5_kc2" },
    c5_kc2: { quem: "kaito", sprite: "kaito", texto: "Então eu resolvo na saída. Sem briga. Uma frase.", proxima: "c5_kc3" },
    c5_kc3: { quem: "eu", texto: "Kaito—", proxima: "c5_kc4" },
    c5_kc4: { quem: "kaito", sprite: "kaito", texto: "Confia. Uma frase.", proxima: "c5_kc5" },
    c5_kc5: { tipo: "pensamento", texto: "Ele vai na saída. Ele vai falar com ela.", proxima: "c5_k20" },
    c5_k20: { quem: "kaito", sprite: "kaito", texto: "Tenho que voltar pro mercado. ...Amanhã às seis e quinze eu estou na loja. Depois da biblioteca. Se quiser lámen, é às seis e quinze. No canto.", proxima: "c6_01" },

    /* =================== CENA 6 — A SAÍDA =================== */
    c6_01: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", legenda: "Saída — Cena 6", sprite: null, texto: "Na saída, a primeira coisa que eu faço é olhar a rua. Nenhum carro preto. Só a van da escolinha e um vendedor de picolé.", proxima: "c6_02" },
    c6_02: { tipo: "narracao", texto: "O Ren sai antes de todo mundo. Olha pra esquerda, pra direita. Vai.", proxima: "c6_cam" },
    c6_cam: { caminhos: [
      { flag: "Mostrou_DM", proxima: "c6_k01" },
      { flag: "Contou_ameaca_Kaito", proxima: "c6_k01" }
    ], proxima: "c6_n01" },

    // ---------- Saída: o Kaito e a Serena ----------
    c6_k01: { tipo: "narracao", sprite: "kaito", texto: "No portão do bloco B, o Kaito. Encostado na moto. Eu fico perto da cantina. Longe. Mas olho.", proxima: "c6_k02" },
    c6_k02: { tipo: "narracao", texto: "A Serena sai com duas amigas. Quando vê ele, as amigas vão embora sozinhas. Ela vai até a moto, sorrindo.", proxima: "c6_k03" },
    c6_k03: { quem: "serena", sprite: "serena", texto: "Kai. Veio me buscar? Que saudade disso.", proxima: "c6_k04" },
    c6_k04: { quem: "kaito", sprite: "kaito", texto: "Apaga.", proxima: "c6_k05" },
    c6_k05: { quem: "serena", sprite: "serena", texto: "Apaga o quê?", proxima: "c6_k06" },
    c6_k06: { quem: "kaito", sprite: "kaito", texto: "A mensagem. A da foto. E a ideia.", proxima: "c6_k07" },
    c6_k07: { quem: "serena", sprite: "serena", texto: "Eu falei de uma coincidência. Agora não pode?", proxima: "c6_k08" },
    c6_k08: { quem: "kaito", sprite: "kaito", texto: "Amanhã eu vou. Pelo trabalho. Se essa coincidência sair da sua boca pra qualquer pessoa, eu não vou mais. Nem amanhã, nem nos outros dias. Você entrega sozinha. E eu conto pra sala por que.", proxima: "c6_k09" },
    c6_k09: { tipo: "narracao", texto: "As pessoas passando no portão diminuem o passo. Ninguém para. Todo mundo escuta.", proxima: "c6_k10" },
    c6_k10: { quem: "serena", sprite: "serena", texto: "Você está defendendo ele também, Kai? Depois de tudo?", proxima: "c6_k11" },
    c6_k11: { quem: "kaito", sprite: "kaito", texto: "Estou defendendo ela.", proxima: "c6_k12" },
    c6_k12: { tipo: "narracao", sprite: "serena", texto: "Por um segundo, o sorriso dela não está lá. Depois volta. Mais fino.", proxima: "c6_k13" },
    c6_k13: { quem: "serena", sprite: "serena", texto: "...Quinta, então. Quatro horas. Não atrasa. Você sempre atrasava.", proxima: "c6_k14" },
    c6_k14: { tipo: "narracao", sprite: null, texto: "Ela vai. Na esquina, pega o celular. Eu não sei pra quem ela escreve.", proxima: "c6_k15" },
    c6_k15: { quem: "mensagem", rotulo: "Mensagem — Kaito (dois minutos depois)", texto: "Ela apagou. Isso não quer dizer que esqueceu. Mas agora ela sabe quanto custa.", proxima: "c6_20" },

    // ---------- Saída: sem o Kaito ----------
    c6_n01: { tipo: "narracao", sprite: "serena", texto: "No portão, a Serena passa do meu lado. Não para. Fala baixo, sorrindo pra frente, sem virar a cabeça.", proxima: "c6_n02" },
    c6_n02: { quem: "serena", sprite: "serena", texto: "Quinta, SN. 🤍", proxima: "c6_n03" },
    c6_n03: { tipo: "narracao", sprite: null, texto: "Ela falou o emoji. Em voz alta. Só ela consegue fazer isso parecer normal.", proxima: "c6_n04" },
    c6_n04: { tipo: "pensamento", texto: "Amanhã é dela. Eu não vou aparecer na biblioteca. Não por ela. Pelo Ren. Pelo Takeo.", proxima: "c6_20" },

    c6_20: { tipo: "narracao", texto: "Eu olho em volta. Cada um indo pra um lado. E eu decido com quem eu volto.", proxima: "c6_esc9" },

    // ▶ ESCOLHA 9 — A volta (livre)
    c6_esc9: { sugerir: true, escolhas: [
      { texto: "Mio e Hana — elas estão me esperando no portão.", proxima: "c6_m01", pontos: {}, flags: ["Volta_meninas_57"] },
      { texto: "Takeo — a moto azul. Devagar.", proxima: "c6_t01", personagem: "takeo", pontos: { takeo: 2 }, flags: ["Volta_Takeo_57"] },
      { texto: "Ryuji — a Relâmpago, de viseira levantada.", proxima: "c6_r01", personagem: "ryuji", pontos: { ryuji: 2 }, flags: ["Volta_Ryuji_57"] },
      { texto: "Blake — ele vai a pé pro mesmo lado.", proxima: "c6_b01", personagem: "blake", pontos: { blake: 2 }, flags: ["Volta_Blake_57"] }
    ]},
    c6_m01: { tipo: "narracao", cenario: "rua", sprite: "mio", texto: "A gente vai a pé, as três, no meio da calçada, ocupando tudo. A Mio no meio, de braço dado com as duas.", proxima: "c6_m02" },
    c6_m02: { quem: "mio", sprite: "mio", texto: "Regra nova. Toda quinta, até o trabalho acabar, a gente faz alguma coisa às quatro. Qualquer coisa. Sorvete. Karaokê. Ver a Hana fazer lista.", proxima: "c6_m03" },
    c6_m03: { quem: "hana", sprite: "hana", texto: "Eu não faço lista pros outros verem.", proxima: "c6_m04" },
    c6_m04: { quem: "mio", sprite: "mio", texto: "Você fez uma lista de lugares pra comer na semana passada e colou na minha geladeira.", proxima: "c6_m05" },
    c6_m05: { quem: "hana", sprite: "hana", texto: "Aquilo era emergência alimentar.", proxima: "c6_m06" },
    c6_m06: { quem: "mio", sprite: "mio", texto: "SN. Amanhã às quatro. Karaokê. Você canta Evidências. Sem live dessa vez, eu juro pela minha franja que eu não tenho.", proxima: "c6_mesc" },
    c6_mesc: { escolhas: [
      { texto: "A. “Karaokê. Fechado. Sem celular na mão da Mio.”", proxima: "c6_ma1", pontos: {}, flags: ["Karaoke_quinta"] },
      { texto: "B. “Obrigada. De verdade. Vocês duas.”", proxima: "c6_mb1", pontos: {}, flags: ["Obrigada_meninas_57"] },
      { texto: "C. “Mio, você não vai cantar Infiel de novo.”", proxima: "c6_mc1", pontos: {}, flags: ["Infiel_de_novo"] }
    ]},
    c6_ma1: { quem: "mio", sprite: "mio", texto: "Sem celular. A Hana segura. A Hana é cofre.", proxima: "c6_m10" },
    c6_mb1: { tipo: "narracao", texto: "A Mio para no meio da calçada. A Hana para também. As duas me abraçam ao mesmo tempo, torto, com mochila no meio. Um senhor passando desvia pela rua.", proxima: "c6_mb2" },
    c6_mb2: { quem: "mio", sprite: "mio", texto: "Não chora. Se você chorar eu choro, e se eu choro a Hana faz uma lista dos motivos.", proxima: "c6_m10" },
    c6_mc1: { quem: "mio", sprite: "mio", texto: "Eu vou cantar Infiel até o dia que eu morrer. Está no meu testamento.", proxima: "c6_m10" },
    c6_m10: { tipo: "narracao", sprite: null, texto: "Na esquina do meu prédio, elas me soltam. A Hana fica olhando a rua mais um segundo do que precisava. Pro poste. Depois vai.", proxima: "c7_01" },
    c6_t01: { tipo: "narracao", cenario: "frente-casa-sn", sprite: "takeo", texto: "O Takeo me estende o capacete azul. A moto anda devagar. Para em todo sinal amarelo. Na frente do meu prédio, ele não desliga.", proxima: "c6_t02" },
    c6_t02: { quem: "takeo", sprite: "takeo", texto: "Eu reparei uma coisa hoje. Na janela do bloco B. A Serena olhando o Ren.", proxima: "c6_tcam" },
    c6_tcam: { caminhos: [
      { flag: "Parar_servir", proxima: "c6_t03b" }
    ], proxima: "c6_t03" },
    c6_t03b: { quem: "eu", texto: "Ela sabe, Takeo. Ela juntou a foto com ele. O Blake disse que você merecia saber antes da escola.", proxima: "c6_t04" },
    c6_t03: { quem: "eu", texto: "Ela juntou a foto com ele, Takeo. Eu queria que você soubesse por mim. Antes.", proxima: "c6_t04" },
    c6_t04: { tipo: "narracao", texto: "Ele fica quieto. O motor rodando. As mãos dele no guidão.", proxima: "c6_t05" },
    c6_t05: { quem: "takeo", sprite: "takeo", texto: "Se ela contar, a escola vai falar do meu braço de novo.", proxima: "c6_t06" },
    c6_t06: { quem: "eu", texto: "Vai.", proxima: "c6_t07" },
    c6_t07: { quem: "takeo", sprite: "takeo", texto: "...Tá. Da primeira vez eu tive vergonha. Dessa vez eu dei bom dia pra ele na frente da sala inteira. Eu não tenho mais vergonha disso. Deixa falarem.", proxima: "c6_t08" },
    c6_t08: { quem: "takeo", sprite: "takeo", texto: "Obrigado por contar antes. Era o combinado.", proxima: "c7_01" },
    c6_r01: { tipo: "narracao", cenario: "rua", sprite: "ryuji", texto: "O Ryuji está na Relâmpago, viseira levantada. Me joga o capacete reserva sem falar nada.", proxima: "c6_r02" },
    c6_r02: { quem: "ryuji", sprite: "ryuji", texto: "Eu ainda tô bravo. Sobe.", proxima: "c6_r03" },
    c6_r03: { tipo: "narracao", texto: "Ele anda no limite de velocidade. Num sinal vermelho, ele fala sem virar.", proxima: "c6_r04" },
    c6_r04: { quem: "ryuji", sprite: "ryuji", texto: "A Serena passou do meu lado na cantina hoje. Falou: “o seu amigo Takeo é tão bonzinho, né? dá bom dia pra qualquer um.” E sorriu.", proxima: "c6_r05" },
    c6_r05: { quem: "eu", texto: "E você?", proxima: "c6_r06" },
    c6_r06: { quem: "ryuji", sprite: "ryuji", texto: "Eu não falei nada. Eu fui até o banheiro do bloco C e olhei pra porta do box. Não bati. Só olhei. Por cinco minutos. Fiquei orgulhoso de mim.", proxima: "c6_resc" },
    c6_resc: { escolhas: [
      { texto: "A. “Eu também estou orgulhosa de você.”", proxima: "c6_ra1", pontos: { ryuji: 3 }, flags: ["Orgulhosa_Ryuji"] },
      { texto: "B. “Ela está mexendo com todo mundo, Ryuji. Ela sabe da foto.”", proxima: "c6_rb1", pontos: { ryuji: 2 }, flags: ["Contou_foto_Ryuji"] }
    ]},
    c6_ra1: { quem: "ryuji", sprite: "ryuji", texto: "Não fala isso. Eu vou acelerar de vergonha e a gente vai morrer.", proxima: "c7_01" },
    c6_rb1: { tipo: "narracao", texto: "O sinal abre. Ele não sai. O carro de trás buzina. Ele não sai.", proxima: "c6_rb2" },
    c6_rb2: { quem: "ryuji", sprite: "ryuji", texto: "...Ela sabe que era ele. E vai usar contra você. E contra o Takeo.", proxima: "c6_rb3" },
    c6_rb3: { quem: "ryuji", sprite: "ryuji", texto: "Eu ainda tô bravo com você. Mas com ela eu tô bravo de outro jeito. Esse jeito eu não gosto.", proxima: "c7_01" },
    c6_b01: { tipo: "narracao", cenario: "rua", sprite: "blake", texto: "O Blake anda do meu lado sem falar por três quarteirões. No quarto, ele fala.", proxima: "c6_b02" },
    c6_b02: { quem: "blake", sprite: "blake", texto: "Você respirou quatro e quatro hoje?", proxima: "c6_b03" },
    c6_b03: { quem: "eu", texto: "Umas vinte vezes.", proxima: "c6_b04" },
    c6_b04: { quem: "blake", sprite: "blake", texto: "Bom. Vinte é número de quem está segurando muito. Mas está segurando.", proxima: "c6_b05" },
    c6_b05: { quem: "blake", sprite: "blake", texto: "Os gêmeos têm aula de natação sábado. Às dez. Ninguém liga pra quem fica na arquibancada da piscina. Se você quiser um lugar onde ninguém pergunta nada, é lá.", proxima: "c6_besc" },
    c6_besc: { escolhas: [
      { texto: "A. “Sábado às dez. Eu vou.”", proxima: "c6_ba1", pontos: { blake: 3 }, flags: ["Natacao_sabado"] },
      { texto: "B. “Você está me convidando pra ver seus irmãos nadarem?”", proxima: "c6_bb1", pontos: { blake: 2 }, flags: ["Convite_natacao"] }
    ]},
    c6_ba1: { quem: "blake", sprite: "blake", texto: "Leva casaco. A arquibancada é fria. E eles vão gritar seu nome. Eu já avisei que você vai.", proxima: "c7_01" },
    c6_bb1: { quem: "blake", sprite: "blake", texto: "Estou te convidando pra sentar num lugar barulhento onde ninguém espera nada de você. Os gêmeos são o barulho.", proxima: "c7_01" },

    /* =================== CENA 7 — O ENVELOPE =================== */
    c7_01: { roupa: "fora", tipo: "narracao", cenario: "sala-sn", transicao: "tempo", legenda: "407, 14h — Cena 7", sprite: null, texto: "No quarto andar, a porta do 407 está fechada. Tudo normal. Até eu olhar pro chão.", proxima: "c7_02" },
    c7_02: { tipo: "narracao", efeito: "eco", texto: "Embaixo da porta, um envelope. Branco. Grosso. Papel caro. Escrito à mão, com letra bonita: “Ren”.", proxima: "c7_03" },
    c7_03: { tipo: "pensamento", texto: "Não tem selo. Alguém subiu quatro andares e deixou aqui. Na minha porta. Enquanto eu estava jogando vôlei.", proxima: "c7_04" },
    c7_04: { tipo: "narracao", texto: "Eu abro a porta. O Ren está no sofá, a mochila de pé do lado dele. Ele vê o envelope na minha mão e fica branco.", proxima: "c7_05" },
    c7_05: { quem: "ren", sprite: "ren", texto: "Não abre.", proxima: "c7_06" },
    c7_06: { quem: "eu", texto: "Tem o seu nome.", proxima: "c7_07" },
    c7_07: { quem: "ren", sprite: "ren", texto: "Eu sei de quem é a letra.", proxima: "c7_08" },
    c7_08: { tipo: "narracao", texto: "Ele estende a mão. Eu dou. Ele abre devagar. Dentro, uma chave. E um cartão pequeno. Ele lê. Fica olhando muito tempo. Depois vira o cartão pra mim.", proxima: "c7_09" },
    c7_09: { quem: "mensagem", rotulo: "Cartão", texto: "Domingo. Oito horas. Jantar em casa. Traga a sua amiga. Ela parece ser uma moça educada.", proxima: "c7_10" },
    c7_10: { quem: "ren", sprite: "ren", texto: "Ele nunca convidou ninguém pra jantar. Nunca. Nem quem trabalha pra ele.", proxima: "c7_11" },
    c7_11: { quem: "eu", texto: "Ele sabe quem eu sou.", proxima: "c7_12" },
    c7_12: { quem: "ren", sprite: "ren", texto: "Ele sabe onde você mora. Quem você é, ele ainda vai querer descobrir. Por isso o jantar.", proxima: "c7_13" },
    c7_13: { tipo: "narracao", efeito: "tremor", texto: "Alguém subiu a minha escada. Parou na minha porta. Abaixou. Empurrou um papel por baixo. Na minha casa. Onde a minha mãe dorme.", proxima: "c7_14" },
    c7_14: { tipo: "pensamento", texto: "Eu podia descobrir onde fica a casa dele. Não deve ser difícil. Eu podia ir lá agora. Eu podia arrancar o portão. Eu podia arrancar a porta. Eu podia sentar naquela mesa antes de domingo e—", proxima: "c7_15" },
    c7_15: { tipo: "narracao", texto: "A minha mão está na maçaneta da porta. Eu nem lembro de ter levantado. O metal está quente embaixo dos meus dedos. Mais um pouco e ela entorta.", proxima: "c7_16" },
    c7_16: { quem: "ren", sprite: "ren", texto: "SN.", proxima: "c7_17" },
    c7_17: { tipo: "narracao", texto: "Ele não levanta. Não encosta em mim. Só fala o meu nome. Baixo. Do sofá.", proxima: "c7_18" },
    c7_18: { quem: "ren", sprite: "ren", texto: "É isso que ele quer. Que você vá. Ele escreveu “educada” de propósito. Ele quer ver se é.", proxima: "c7_esc10" },

    // ▶ ESCOLHA 10 — A maçaneta
    c7_esc10: { escolhas: [
      { texto: "A. Soltar a maçaneta. Contar até quatro. Respirar.", proxima: "c7_10a1", pontos: {}, flags: ["Soltou_macaneta"] },
      { texto: "B. “Eu tenho medo de mim, Ren. Não dele.”", proxima: "c7_10b1", pontos: {}, flags: ["Medo_mim_Ren"] },
      { texto: "C. “Se ele subir essa escada de novo, eu não vou ser educada.”", proxima: "c7_10c1", pontos: {}, flags: ["Nao_educada"] }
    ]},
    c7_10a1: { tipo: "narracao", texto: "Eu solto. Um dedo de cada vez. Quatro segundos dentro. Quatro fora. A maçaneta continua reta. Eu olho pra ela como se fosse uma coisa que eu salvei.", proxima: "c7_20" },
    c7_10b1: { quem: "ren", sprite: "ren", texto: "Eu sei. Eu vi no vôlei. Eu vi agora.", proxima: "c7_10b2" },
    c7_10b2: { quem: "ren", sprite: "ren", texto: "Eu tenho medo dele há dezesseis anos. Você tem medo de você há quanto tempo?", proxima: "c7_10b3" },
    c7_10b3: { quem: "eu", texto: "...Há muito tempo.", proxima: "c7_10b4" },
    c7_10b4: { quem: "ren", sprite: "ren", texto: "Então a gente é dois medrosos numa sala. Senta. Medroso sentado é menos perigoso.", proxima: "c7_20" },
    c7_10c1: { quem: "ren", sprite: "ren", texto: "Ele não sobe. Ele manda subir. Você ia ser mal-educada com um homem que nem sabe meu nome do meio.", proxima: "c7_10c2" },
    c7_10c2: { quem: "ren", sprite: "ren", texto: "E aí ele ia ter o que queria. Um motivo.", proxima: "c7_20" },
    c7_20: { tipo: "narracao", texto: "Eu sento no chão, encostada no sofá. A chave e o cartão em cima da mesinha. Nenhum de nós dois encosta neles.", proxima: "c7_esc11" },

    // ▶ ESCOLHA 11 — O convite
    c7_esc11: { escolhas: [
      { texto: "A. “Você não vai.”", proxima: "c7_11a1", pontos: {}, flags: ["Nao_vai_jantar"] },
      { texto: "B. “Se você for, eu vou junto. Ele chamou.”", proxima: "c7_11b1", pontos: {}, flags: ["Vou_junto_jantar"] },
      { texto: "C. “A gente precisa contar pros meninos.”", proxima: "c7_11c1", pontos: {}, flags: ["Contar_meninos_jantar"] }
    ]},
    c7_11a1: { quem: "ren", sprite: "ren", texto: "Se eu não for, ele vem. E aí não é jantar.", proxima: "c7_11a2" },
    c7_11a2: { quem: "ren", sprite: "ren", texto: "Ele escolheu domingo de propósito. Pra eu passar quatro dias pensando.", proxima: "c7_30" },
    c7_11b1: { quem: "ren", sprite: "ren", texto: "Não. Você não sabe o que é aquela mesa. Ninguém levanta antes dele. Ninguém fala antes dele. E você não ia conseguir ficar quieta. Eu vi a maçaneta.", proxima: "c7_11b2" },
    c7_11b2: { tipo: "narracao", texto: "É a frase mais longa que ele já falou pra mim. Ele percebe. Fecha a boca.", proxima: "c7_30" },
    c7_11c1: { quem: "ren", sprite: "ren", texto: "Ainda não. Se eles souberem, o Ryuji vai querer resolver na porta dele. E o meu pai adora quando alguém vai resolver na porta dele.", proxima: "c7_30" },
    c7_30: { quem: "ren", sprite: "ren", texto: "Não conta pra ninguém. Até sexta. Me dá até sexta.", proxima: "c7_31" },
    c7_31: { quem: "eu", texto: "Por que sexta?", proxima: "c7_32" },
    c7_32: { quem: "ren", sprite: "ren", texto: "Porque até sexta eu vou saber se eu vou. E aí você conta pra quem quiser.", proxima: "r_cam" },

    /* =================== ROTA — QUARTA À NOITE =================== */
    r_cam: { caminhos: [
      { flag: "Rota_Kaito", proxima: "rk_01" },
      { flag: "Rota_Takeo", proxima: "rt_01" },
      { flag: "Rota_Blake", proxima: "rb_01" },
      { flag: "Rota_Ryuji", proxima: "rr_01" },
      { flag: "Rota_Victor", proxima: "rv_01" }
    ], proxima: "rk_01" },

    // ---------- Rota Kaito ----------
    rk_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quarta, 22h", sprite: null, texto: "Dez da noite. O Kaito liga. De novo.", proxima: "rk_cam" },
    rk_cam: { caminhos: [ { flag: "Puta_Kaito", proxima: "rk_02" } ], proxima: "rk_02n" },
    rk_02n: { quem: "kaito", sprite: null, texto: "Como foi o dia? De verdade. Não o resumo.", proxima: "rk_esc" },
    rk_02: { quem: "kaito", sprite: null, texto: "Ainda está puta?", proxima: "rk_esc" },
    rk_esc: { escolhas: [
      { texto: "A. “Eu tô puta com você. Mas um pouco menos que de manhã.”", proxima: "rk_a1", pontos: { kaito: 3 }, flags: ["Menos_puta"] },
      { texto: "B. “Atende amanhã quando eu ligar. Mesmo na biblioteca.”", proxima: "rk_b1", pontos: { kaito: 2 }, flags: ["Atende_amanha"] },
      { texto: "C. Quase contar do envelope. Não contar. “Boa noite, poste.”", proxima: "rk_c1", pontos: { kaito: 2 }, flags: ["Quase_contou_Kaito"] }
    ]},
    rk_a1: { quem: "kaito", sprite: null, texto: "Um pouco menos já dá pra dormir. Amanhã eu ligo de novo. Às seis.", proxima: "r_fim" },
    rk_b1: { quem: "kaito", sprite: null, texto: "Eu atendo. Na biblioteca, no mercado, no meio do Meiji. Eu atendo.", proxima: "r_fim" },
    rk_c1: { quem: "kaito", sprite: null, texto: "Boa noite, Evidências. ...Você demorou pra responder. Tá tudo bem aí? Tá. Não precisa falar. Eu ouvi o “boa noite”. Era um “boa noite” estranho.", proxima: "rk_c2" },
    rk_c2: { tipo: "pensamento", texto: "Até sexta. Eu prometi até sexta.", proxima: "r_fim" },

    // ---------- Rota Takeo ----------
    rt_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quarta, 22h", sprite: null, texto: "Dez da noite. O Takeo.", proxima: "rt_02" },
    rt_02: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Amanhã eu vou dar bom dia primeiro. Pra ver se ele responde com o meu nome. É um teste. Não conta pra ele.", proxima: "rt_esc" },
    rt_esc: { escolhas: [
      { texto: "A. “Vocês dois estão competindo de bom dia?”", proxima: "rt_a1", pontos: { takeo: 3 }, flags: ["Competicao_bom_dia"] },
      { texto: "B. “Não conto. Prometo.”", proxima: "rt_b1", pontos: { takeo: 2 }, flags: ["Nao_conto_Takeo"] },
      { texto: "C. “Hoje você disse que não tem medo de mim. Você falou sério?”", proxima: "rt_c1", pontos: { takeo: 4 }, flags: ["Serio_Takeo"] }
    ]},
    rt_a1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Não é competição. ...Tá, é um pouco. Eu estou ganhando. Eu acho.", proxima: "r_fim" },
    rt_b1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Obrigado. Boa noite. Tranca a porta. Não sei por que eu falei isso. Tranca.", proxima: "r_fim" },
    rt_c1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Sério. Gente com medo de você não ia ver você abrir a mão. Eu vejo toda vez.", proxima: "r_fim" },

    // ---------- Rota Blake ----------
    rb_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quarta, 22h", sprite: null, texto: "Dez da noite. O Blake.", proxima: "rb_02" },
    rb_02: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Passei na frente do seu prédio voltando do dojô. Tinha um carro preto parado duas ruas antes. Não estava no poste. Estava mais longe. Como se tivesse aprendido.", proxima: "rb_esc" },
    rb_esc: { escolhas: [
      { texto: "A. “Obrigada por avisar.”", proxima: "rb_a1", pontos: { blake: 2 }, flags: ["Avisou_carro_Blake"] },
      { texto: "B. “Você passou aqui de propósito?”", proxima: "rb_b1", pontos: { blake: 3 }, flags: ["Proposito_Blake"] },
      { texto: "C. “Blake. Se eu precisar de ajuda até sexta, você vem sem perguntar?”", proxima: "rb_c1", pontos: { blake: 3 }, flags: ["Sem_perguntar_Blake"] }
    ]},
    rb_a1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Quatro e quatro antes de dormir. E tranca a porta.", proxima: "r_fim" },
    rb_b1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "O dojô é do outro lado da cidade. Eu sou péssimo com caminho. Eu me perdi.", proxima: "r_fim" },
    rb_c1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Venho. Sem perguntar. Mas eu vou perguntar depois. Muito.", proxima: "r_fim" },

    // ---------- Rota Ryuji ----------
    rr_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quarta, 23h30", sprite: null, texto: "Onze e meia. O Ryuji.", proxima: "rr_02" },
    rr_02: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "respondi o takeo. escrevi “ok.” com ponto também. ele mandou um joinha. a gente é muito bom em conversar.", proxima: "rr_esc" },
    rr_esc: { escolhas: [
      { texto: "A. “Vocês são ótimos. Os melhores.”", proxima: "rr_a1", pontos: { ryuji: 2 }, flags: ["Otimos_conversar"] },
      { texto: "B. “Hoje eu quase quebrei uma maçaneta. Pensei em você e na porta do box.”", proxima: "rr_b1", pontos: { ryuji: 4 }, flags: ["Macaneta_Ryuji"] },
      { texto: "C. “Amanhã sobra coxinha?”", proxima: "rr_c1", pontos: { ryuji: 3 }, flags: ["Sobra_coxinha"] }
    ]},
    rr_a1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "não ironiza. eu tô evoluindo. ontem eu não respondia.", proxima: "r_fim" },
    rr_b1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "quase. quase é bom. quase é a palavra mais difícil do mundo. ...quem fez você quase quebrar uma maçaneta? não responde. amanhã você me fala. 20% bravo. caiu muito hoje.", proxima: "r_fim" },
    rr_c1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "sobra. sempre sobra. é um mistério da padaria.", proxima: "r_fim" },

    // ---------- Rota Victor ----------
    rv_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quarta, 22h", sprite: null, texto: "Dez da noite. O Victor.", proxima: "rv_02" },
    rv_02: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Um carro preto parou na frente da oficina às sete. O cara de terno perguntou se eu conhecia uma menina do quarto andar da rua da padaria. Eu falei que conheço todo mundo e não conheço ninguém. Ele riu. Foi embora.", proxima: "rv_esc" },
    rv_esc: { escolhas: [
      { texto: "A. “Victor. Ele foi até você?”", proxima: "rv_a1", pontos: { victor: 2 }, flags: ["Foi_ate_Victor"] },
      { texto: "B. “Obrigada por não conhecer ninguém.”", proxima: "rv_b1", pontos: { victor: 3 }, flags: ["Nao_conhece_ninguem"] },
      { texto: "C. “Você está bem?”", proxima: "rv_c1", pontos: { victor: 3 }, flags: ["Bem_Victor_57"] }
    ]},
    rv_a1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Foi. Ele está perguntando por aí. Educado. Gente educada demais me dá arrepio. Tranca a porta.", proxima: "r_fim" },
    rv_b1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "É o que eu faço melhor. Não conhecer ninguém na hora certa.", proxima: "r_fim" },
    rv_c1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Estou. Minha mãe perguntou quem era. Eu falei que era cliente. Ela falou que cliente não ri daquele jeito. Ela tem razão.", proxima: "r_fim" },

    /* =================== FIM =================== */
    r_fim: { tipo: "narracao", cenario: "sala-sn-noite", transicao: "tempo", legenda: "Quinta, 0h30", sprite: null, texto: "Meia-noite e meia. Eu passo pela sala. O Ren está deitado no sofá, de olho aberto. Olhando a mesinha.", proxima: "f_02" },
    f_02: { quem: "ren", sprite: "ren", texto: "Ela parece ser uma moça educada.", proxima: "f_03" },
    f_03: { quem: "eu", texto: "Para de ler esse cartão.", proxima: "f_04" },
    f_04: { quem: "ren", sprite: "ren", texto: "Eu não estou lendo. Eu decorei.", proxima: "f_05" },
    f_05: { tipo: "narracao", cenario: "cozinha-sn-noite", texto: "Eu pego o cartão e a chave. Coloco os dois na gaveta da cozinha, embaixo do pano de prato. Fecho devagar. A gaveta continua inteira.", proxima: "f_06" },
    f_06: { quem: "eu", texto: "Pronto. Até sexta, ninguém olha.", proxima: "f_07" },
    f_07: { tipo: "narracao", cenario: "quarto-sn-noite", texto: "Eu volto pro quarto. Olho pra minha mão no escuro. Ela ficou aberta o dia inteiro. Quase.", proxima: "f_08" },
    f_08: { tipo: "pensamento", texto: "Amanhã é quinta. A quinta da Serena. Karaokê às quatro, talvez. Lámen às seis e quinze, talvez. E um homem educado esperando domingo.", proxima: "ep_fim" },

    // Fim do Capítulo 57
    ep_fim: { fim: "capitulo57" }
  }
});

/*
 * GANCHOS PARA O CAPÍTULO 58 (anotações do roteiro)
 *  • KAITO: entregas cedo do tio (pulso torcido) quarta e quinta. Ligou às seis. (Puta_Kaito: ele admitiu o ombro, a risada
 *    e a quinta, "eu ligo todo dia até passar" — Continua_puta / Gato_pra_mim / Voce_deixa · Ta_sexta · Ligou_so_isso)
 *    No intervalo (se escolhido): o gato no guardanapo segurando um capacete vermelho. Amanhã: lámen às 6h15, no canto.
 *  • O MEDO DA SN É DELA MESMA: a janela ("eu queria descer"), o vôlei (abriu a mão no ar, bola molinha), o tronco da árvore
 *    (Blake: respirar quatro e quatro), a maçaneta do 407 quase entortando. Nada quebrou. Quase.
 *    (Medo_de_mim / Deixa_Ren_57 / Medo_Ren_57 · Soltou_macaneta / Medo_mim_Ren / Nao_educada)
 *  • O REN DEU BOM DIA PRIMEIRO. O Takeo: "Bom dia, Ren." Com o nome.
 *  • MIO E HANA: a Hana ofereceu dormir lá (Guarda_oferta_Hana) / contou do pai e da lista (Medo_mesma_Hana). A Mio quer
 *    vigiar a biblioteca disfarçada (Ninguem_biblioteca). Regra nova da Mio: toda quinta às quatro, alguma coisa
 *    (Karaoke_quinta). Se Mostrou_Hana: a Hana leu a ameaça e escreveu "ameaça por escrito é prova".
 *  • A SERENA AMEAÇOU COM A FOTO: "o garoto de capuz segurava a costela igualzinho o seu colega... a escola adora uma
 *    coincidência." Se a SN atrapalhar a quinta, a escola descobre: o Ren era o encapuzado, o Kaito mentiu, o Ren dormiu
 *    na casa dela, e o Takeo deu bom dia pra quem quebrou ele. (Mostrou_DM / Respondeu_Serena_57 / Mostrou_Hana / Visto_Serena)
 *    Se Mostrou_DM ou Contou_ameaca_Kaito: o Kaito no portão do bloco B: "Apaga." / "Estou defendendo ela." Ela apagou.
 *    A Serena também cutucou o Ryuji na cantina ("o Takeo dá bom dia pra qualquer um") e o Victor está no banco até sexta.
 *    O Takeo sabe que ela sabe (Volta_Takeo_57): "Deixa falarem."
 *  • O ENVELOPE: chave da casa + cartão "Domingo. Oito horas. Jantar em casa. Traga a sua amiga. Ela parece ser uma moça
 *    educada." (Nao_vai_jantar / Vou_junto_jantar / Contar_meninos_jantar) "Não conta pra ninguém. Até sexta."
 *  • Blake convidou pra natação dos gêmeos, sábado às dez (Natacao_sabado). O carro preto duas ruas antes (rota Blake).
 *    O homem de terno perguntou ao Victor por "uma menina do quarto andar" (rota Victor).
 *  • → NO 58: quinta. A biblioteca da Serena (4h–6h). O karaokê das meninas às quatro. O lámen às seis e quinze.
 *    O Ren decidindo até sexta.
 *
 * ESCOLHAS DO CAPÍTULO
 *  1 O Kaito no telefone (+ interna) · 2 O medo · 3 A Hana · 4 A Mio · 5 A mensagem da Serena · 6 Na quadra
 *  7 Com as meninas · 8 Intervalo (livre, escolha interna) · 9 A volta (livre) · 10 A maçaneta · 11 O convite · Rota
 *
 * FLAGS NOVAS
 *  Puta_Kaito · Continua_puta · Gato_pra_mim · Voce_deixa · Ta_sexta · Ligou_so_isso
 *  Medo_de_mim · Deixa_Ren_57 · Medo_Ren_57 · Guarda_oferta_Hana · Hana_fala_dormindo · Medo_mesma_Hana
 *  Depois_Mio_57 · Pessoas_mudam · Pega_pao · Mostrou_DM · Respondeu_Serena_57 · Mostrou_Hana · Visto_Serena
 *  Cansada_volei · Estrategia_volei · Arquibancada_57 · Raiva_meninas · Ninguem_biblioteca · Nao_posso_aparecer
 *  Intervalo_Ryuji_57 · Intervalo_Takeo_57 · Intervalo_Blake_57 · Intervalo_Victor_57 · Intervalo_Kaito_57
 *  Medo_parar_Ryuji · Coxinha_sobrou · Menos_bravo_57 · Dor_nao_volta · Contou_volei_Takeo · Come_onigiri
 *  Parar_servir · Janela_Blake · Gemeos_janela · Desculpa_banco · Seu_lugar_Victor · Para_Victor
 *  Gato_guardado · Nao_apaga_ontem · Contou_ameaca_Kaito
 *  Volta_meninas_57 · Volta_Takeo_57 · Volta_Ryuji_57 · Volta_Blake_57 · Karaoke_quinta · Obrigada_meninas_57 · Infiel_de_novo
 *  Orgulhosa_Ryuji · Contou_foto_Ryuji · Natacao_sabado · Convite_natacao
 *  Soltou_macaneta · Medo_mim_Ren · Nao_educada · Nao_vai_jantar · Vou_junto_jantar · Contar_meninos_jantar
 *  Menos_puta · Atende_amanha · Quase_contou_Kaito · Competicao_bom_dia · Nao_conto_Takeo · Serio_Takeo
 *  Avisou_carro_Blake · Proposito_Blake · Sem_perguntar_Blake · Otimos_conversar · Macaneta_Ryuji · Sobra_coxinha
 *  Foi_ate_Victor · Nao_conhece_ninguem · Bem_Victor_57
 */