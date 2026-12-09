/*
 * =====================================================================
 *  CAPÍTULO 56 — Bom dia
 *  Terça-feira, o dia seguinte ao Capítulo 55.
 * =====================================================================
 *
 *  ROTAS: usa a flag do Cap. 27 (Rota_Kaito · Rota_Takeo · Rota_Blake · Rota_Ryuji · Rota_Victor).
 *
 *  NARRAÇÃO: primeira pessoa, na voz da SN, no presente. Curta. O peso está no diálogo.
 *
 *  CONTEXTO (Cap. 55)
 *    • Kaito e Serena: dupla de história por quinze dias (bloco B). O pote foi montado pela representante, amiga da Serena.
 *    • Boato: "a SN estava com outro e o Kaito mentiu pra não passar vergonha." Ninguém da escola sabe que era o Ren.
 *    • A Serena marcou a reunião de hoje NA LOJA DO TIO. Story: "amanhã, no lugar de sempre."
 *    • O Ryuji levou advertência. Ainda bravo.
 *
 *  ACONTECIMENTO PRINCIPAL
 *    • O REN VOLTA PRA ESCOLA. O Takeo dá bom dia pra ele.
 *    • Na saída, gente do pai do Ren no portão. O Ren fica com medo de verdade.
 *    • Quatro da tarde, a loja do tio: o tio atolado na cozinha, sobram só SN, Serena e Kaito na mesa.
 *      A Serena encosta no Kaito, lembra das coisas boas e GANHA DUAS COISAS PEQUENAS:
 *        – do Kaito: uma risada de verdade (o gato no caderno) e a quinta-feira de volta ("quinta, na biblioteca").
 *        – da SN: um nome. A SN fala "o Ren" sem a Serena ter falado nome nenhum.
 *    • À noite: o Ren com medo do pai. A SN também com medo, sem quebrar nada, e mesmo assim defende ele.
 *
 *  REGRAS
 *    • A Serena manipula, nunca explica o plano. Drama por proximidade, memória e plateia. Ela não é ridicularizada.
 *    • Ninguém salva a SN na loja. O tio está ocupado e não percebe nada.
 *    • A SN não quebra, não amassa, não deixa marca em nada. O medo dela aparece em outras coisas.
 *    • A mãe da SN fora de cena. O Ren fala pouco. Sem narrar roupa. Sem flashback. Sem xadrez.
 *    • A escola não descobre que o encapuzado era o Ren.
 *
 *  PERSONAGENS
 *    Ren, Kaito, Mio, Hana, Akane, Takeo, Ryuji, Blake, Victor, Serena, Tio do Kaito, Professora, Homem do carro.
 *    Sem sprite / rótulo: Akane, Tio do Kaito, Professora, Homem do carro.
 *
 *  CENÁRIOS
 *    sala-sn · frente-casa-sn · sala-de-aula · patio-fundos · corredor · saida-colegio · loja-lamen · frente-lamen-noite · sala-sn-noite · cozinha-sn-noite
 *
 *  Crie a entrada "capitulo56" em dados/capitulos.js.
 */
Roteiro.registrar("capitulo56", {
  inicio: "c1_01",
  cenas: {

    /* =================== CENA 1 — A PORTA =================== */
    c1_01: { tipo: "narracao", cenario: "sala-sn", transicao: "tempo", legenda: "Terça, 6h20 — Cena 1", sprite: null, texto: "O cobertor do sofá está dobrado em quatro. O Ren está na porta da cozinha com a minha mochila velha no ombro.", proxima: "c1_02" },
    c1_02: { quem: "eu", texto: "Você vai pra escola?", proxima: "c1_03" },
    c1_03: { quem: "ren", texto: "Uma semana de gripe já está demais. Se eu faltar mais, ligam lá pra casa.", proxima: "c1_04" },
    c1_04: { quem: "eu", texto: "E se ligarem?", proxima: "c1_05" },
    c1_05: { quem: "ren", texto: "Aí ele fica sabendo que eu não estou lá.", proxima: "c1_06" },
    c1_06: { quem: "eu", texto: "Ele já não sabe?", proxima: "c1_07" },
    c1_07: { quem: "ren", texto: "...Não sei.", proxima: "c1_08" },
    c1_08: { quem: "ren", texto: "E eu prometi pros seus amigos que não chegava perto. Não prometi que sumia.", proxima: "c1_esc1" },

    // ▶ ESCOLHA 1 — O Ren voltando
    c1_esc1: { escolhas: [
      { texto: "A. “E a costela? Seis aulas sentado?”", proxima: "c1_1a1", pontos: {}, flags: ["Costela_escola"] },
      { texto: "B. “Se ficar ruim no intervalo, você me procura.”", proxima: "c1_1b1", pontos: {}, flags: ["Me_procura"] },
      { texto: "C. “Você está com medo.”", proxima: "c1_1c1", pontos: {}, flags: ["Medo_Ren"] }
    ]},
    c1_1a1: { quem: "ren", texto: "Eu sento torto. No fundo ninguém olha.", proxima: "c1_1a2" },
    c1_1a2: { quem: "eu", texto: "Eu olho.", proxima: "c1_1a3" },
    c1_1a3: { quem: "ren", texto: "...Você não conta.", proxima: "c1_10" },
    c1_1b1: { quem: "ren", texto: "Na frente de todo mundo? Não.", proxima: "c1_1b2" },
    c1_1b2: { quem: "eu", texto: "Ren.", proxima: "c1_1b3" },
    c1_1b3: { quem: "ren", texto: "Tá. Se ficar ruim, eu vou pra enfermaria. Isso eu prometo.", proxima: "c1_10" },
    c1_1c1: { quem: "ren", texto: "Não estou.", proxima: "c1_1c2" },
    c1_1c2: { quem: "eu", texto: "Você está segurando a alça da mochila com a mão toda branca.", proxima: "c1_1c3" },
    c1_1c3: { tipo: "narracao", texto: "Ele olha para a própria mão. Solta a alça.", proxima: "c1_1c4" },
    c1_1c4: { quem: "ren", texto: "...Vamos. A moto chegou.", proxima: "c1_10" },

    c1_10: { tipo: "narracao", cenario: "frente-casa-sn", transicao: "tempo", legenda: "6h50", sprite: "kaito", texto: "Lá embaixo, o Kaito me estende o saquinho de bolinho de queijo. Quando vê o Ren sair atrás de mim, a mão dele para no meio do caminho.", proxima: "c1_11" },
    c1_11: { quem: "kaito", texto: "Ele vai?", proxima: "c1_12" },
    c1_12: { quem: "ren", texto: "Eu vou a pé. Chego depois. Ninguém vê a gente junto.", proxima: "c1_13" },
    c1_13: { quem: "kaito", texto: "São vinte minutos a pé. Com essa costela, quarenta.", proxima: "c1_14" },
    c1_14: { quem: "ren", texto: "Gripado chega atrasado. Ninguém estranha.", proxima: "c1_esc2" },

    // ▶ ESCOLHA 2 — Como chegar
    c1_esc2: { escolhas: [
      { texto: "A. Ir de moto com o Kaito, como sempre. O Ren vai no tempo dele.", proxima: "c1_2a1", pontos: { kaito: 2 }, flags: ["Moto_sempre_56"] },
      { texto: "B. Devolver o capacete. “Hoje eu vou a pé com ele. Até a esquina.”", proxima: "c1_2b1", pontos: {}, flags: ["A_pe_Ren_56"] },
      { texto: "C. “Kaito, leva ele. Eu vou de ônibus.”", proxima: "c1_2c1", pontos: { kaito: 1 }, flags: ["Kaito_leva_Ren"] }
    ]},
    c1_2a1: { quem: "kaito", texto: "Sobe. Eu passo por ele no caminho. Devagar.", proxima: "c1_2a2" },
    c1_2a2: { quem: "eu", texto: "Pra quê?", proxima: "c1_2a3" },
    c1_2a3: { quem: "kaito", texto: "Pra ver se ele chega.", proxima: "c1_2a4" },
    c1_2a4: { tipo: "narracao", texto: "Na avenida, a moto anda meio quarteirão do lado do Ren. O Kaito não buzina, não fala nada. Depois acelera.", proxima: "c2_01" },
    c1_2b1: { quem: "kaito", texto: "...Até a esquina. Eu fico no portão.", proxima: "c1_2b2" },
    c1_2b2: { tipo: "narracao", texto: "No sinal da avenida, o Ren para pra respirar e finge que está esperando o verde.", proxima: "c1_2b3" },
    c1_2b3: { quem: "eu", texto: "Tá verde faz tempo.", proxima: "c1_2b4" },
    c1_2b4: { quem: "ren", texto: "Eu sei.", proxima: "c2_01" },
    c1_2c1: { quem: "ren", texto: "Não.", proxima: "c1_2c2" },
    c1_2c2: { quem: "kaito", texto: "Não.", proxima: "c1_2c3" },
    c1_2c3: { quem: "eu", texto: "Pelo menos vocês concordam em alguma coisa.", proxima: "c1_2c4" },
    c1_2c4: { quem: "kaito", texto: "Sobe.", proxima: "c2_01" },

    /* =================== CENA 2 — A SALA =================== */
    c2_01: { tipo: "narracao", cenario: "sala-de-aula", transicao: "tempo", legenda: "Primeira aula — Cena 2", sprite: null, texto: "Sete e trinta e oito. A porta abre no meio da aula. É o Ren.", proxima: "c2_05" },
    c2_05: { quem: "desconhecido", rotulo: "Professora", texto: "Ren. Melhorou da gripe?", proxima: "c2_06" },
    c2_06: { quem: "ren", texto: "Melhorei.", proxima: "c2_07" },
    c2_07: { quem: "desconhecido", rotulo: "Professora", texto: "Pega a matéria com alguém depois. Senta.", proxima: "c2_08" },
    c2_08: { tipo: "narracao", texto: "Pra chegar na carteira dele, o Ren tem que passar do lado do Takeo. Ele anda devagar. Quando chega perto, quase para.", proxima: "c2_11" },
    c2_11: { quem: "takeo", sprite: "takeo", texto: "Bom dia.", proxima: "c2_12" },
    c2_12: { tipo: "narracao", sprite: null, texto: "Baixo. Só pra ele. O Ren fica parado um segundo inteiro.", proxima: "c2_14" },
    c2_14: { quem: "ren", texto: "...Bom dia.", proxima: "c2_16" },
    c2_16: { quem: "mio", sprite: "mio", texto: "(sussurrando) Você viu isso?", proxima: "c2_16b" },
    c2_16b: { quem: "eu", texto: "Vi.", proxima: "c2_16c" },
    c2_16c: { quem: "mio", sprite: "mio", texto: "O Takeo. Pro Ren. Depois de tudo.", proxima: "c2_esc3" },

    // ▶ ESCOLHA 3 — Depois do bom dia
    c2_esc3: { escolhas: [
      { texto: "A. Virar pra trás e olhar pro Takeo. Só olhar.", proxima: "c2_3a1", pontos: { takeo: 3 }, flags: ["Olhou_Takeo_56"] },
      { texto: "B. Mandar mensagem pro Takeo embaixo da carteira: “obrigada.”", proxima: "c2_3b1", pontos: { takeo: 2 }, flags: ["Obrigada_Takeo_56"] },
      { texto: "C. “Ele estava gripado, Mio. É educação.”", proxima: "c2_3c1", pontos: {}, flags: ["Gripado_educado"] }
    ]},
    c2_3a1: { tipo: "narracao", sprite: "takeo", texto: "O Takeo já está olhando pra mim. Ele levanta os ombros, bem pouco, e volta pro caderno.", proxima: "c2_20" },
    c2_3b1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "não agradece. foi só bom dia. foi difícil, mas foi só isso.", proxima: "c2_20" },
    c2_3c1: { quem: "mio", sprite: "mio", texto: "Educação. Tá. Você está escondendo alguma coisa, e eu vou descobrir. Hoje não. Hoje eu ainda estou processando.", proxima: "c2_20" },
    c2_20: { tipo: "narracao", sprite: null, transicao: "tempo", legenda: "Terceira aula", texto: "Na terceira aula, a Akane me passa o celular por baixo da carteira. É mensagem da prima dela, do bloco B.", proxima: "c2_21" },
    c2_21: { quem: "mensagem", rotulo: "Mensagem — prima da Akane", texto: "a serena chegou falando para sala inteira sobre ir para a loja do tio do Kaito hoje.", proxima: "c2_22" },
    c2_22: { quem: "desconhecido", rotulo: "Akane", texto: "(baixo) Ela não precisa falar nada. Só precisa que vejam ela com uma coisa que era dele.", proxima: "c3_01" },

    /* =================== CENA 3 — O INTERVALO =================== */
    c3_01: { tipo: "narracao", cenario: "patio-fundos", transicao: "tempo", legenda: "Intervalo — Cena 3", sprite: null, texto: "O Ren senta sozinho no canto do muro, onde bate sol demais e ninguém senta. Com o pacote de bolacha que eu coloquei na mochila sem ele ver.", proxima: "c3_02" },
    c3_02: { tipo: "narracao", texto: "Do outro lado do pátio, o Ryuji para no meio de uma frase. Ele viu. O punho com curativo fecha.", proxima: "c3_04" },
    c3_04: { tipo: "pensamento", texto: "Mais uma advertência e ele é suspenso.", proxima: "c3_esc4" },

    // ▶ ESCOLHA 4 — O intervalo (livre)
    c3_esc4: { sugerir: true, escolhas: [
      { texto: "Ryuji — antes que ele faça alguma coisa.", proxima: "c3_r01", personagem: "ryuji", pontos: { ryuji: 2 }, flags: ["Intervalo_Ryuji_56"] },
      { texto: "Ren — sozinho no sol, do lado do muro.", proxima: "c3_n01", pontos: {}, flags: ["Intervalo_Ren_56"] },
      { texto: "Kaito — ele veio até o bloco A. Com cara de quem fugiu do bloco B.", proxima: "c3_k01", personagem: "kaito", pontos: { kaito: 2 }, flags: ["Intervalo_Kaito_56"] },
      { texto: "Blake — ele está olhando o Ryuji também.", proxima: "c3_b01", personagem: "blake", pontos: { blake: 2 }, flags: ["Intervalo_Blake_56"] },
      { texto: "Victor — no banco do castigo. De novo.", proxima: "c3_v01", personagem: "victor", pontos: { victor: 2 }, flags: ["Intervalo_Victor_56"] }
    ]},

    // ---------- Intervalo: Ryuji ----------
    c3_r01: { tipo: "narracao", sprite: "ryuji", texto: "Eu paro na frente dele antes do segundo passo.", proxima: "c3_r02" },
    c3_r02: { quem: "ryuji", texto: "Sai da frente.", proxima: "c3_r03" },
    c3_r03: { quem: "eu", texto: "Ele não chegou perto de ninguém.", proxima: "c3_r04" },
    c3_r04: { quem: "ryuji", texto: "Ele está aqui. Comendo bolacha. Como se nada tivesse acontecido.", proxima: "c3_r05" },
    c3_r05: { quem: "eu", texto: "O Takeo deu bom dia pra ele hoje.", proxima: "c3_r06" },
    c3_r06: { quem: "ryuji", texto: "...Deu o quê?", proxima: "c3_r07" },
    c3_r07: { quem: "eu", texto: "Bom dia. Na sala. Ninguém mandou.", proxima: "c3_resc" },
    c3_resc: { escolhas: [
      { texto: "A. “Se o Takeo consegue dar bom dia, você consegue não bater.”", proxima: "c3_ra1", pontos: { ryuji: 2 }, flags: ["Consegue_nao_bater"] },
      { texto: "B. “Mais uma advertência e você é suspenso. Eu não quero o pátio sem você.”", proxima: "c3_rb1", pontos: { ryuji: 3 }, flags: ["Patio_sem_Ryuji"] },
      { texto: "C. “Pergunta pro Takeo. Não pra mim.”", proxima: "c3_rc1", pontos: { ryuji: 2 }, flags: ["Pergunta_Takeo"] }
    ]},
    c3_ra1: { quem: "ryuji", texto: "Não é a mesma coisa. ...Quase é. Que saco.", proxima: "c3_r20" },
    c3_rb1: { quem: "ryuji", texto: "...Isso foi golpe baixo.", proxima: "c3_rb2" },
    c3_rb2: { quem: "eu", texto: "Funcionou?", proxima: "c3_rb3" },
    c3_rb3: { quem: "ryuji", texto: "Hoje funcionou. Por causa do pátio. Não por causa dele.", proxima: "c3_r20" },
    c3_rc1: { quem: "ryuji", texto: "Vou perguntar. E se ele falar que foi obrigado, eu volto aqui.", proxima: "c3_r20" },
    c3_r20: { tipo: "narracao", texto: "Ele vira as costas pro muro e vai pra quadra. Chuta a bola de alguém pra fora da escola. Ninguém reclama.", proxima: "c4_01" },

    // ---------- Intervalo: Ren ----------
    c3_n01: { tipo: "narracao", texto: "Eu atravesso o pátio e sento na mureta, do lado do Ren. Uma mochila de distância.", proxima: "c3_n02" },
    c3_n02: { quem: "ren", texto: "Estão olhando.", proxima: "c3_n03" },
    c3_n03: { quem: "eu", texto: "Estão olhando desde sábado. Pelo menos hoje eu escolhi onde sentar.", proxima: "c3_n04" },
    c3_n04: { tipo: "narracao", texto: "Ele me estende o pacote de bolacha. Eu pego uma.", proxima: "c3_n05" },
    c3_n05: { quem: "ren", texto: "Ele me deu bom dia.", proxima: "c3_n06" },
    c3_n06: { quem: "eu", texto: "Eu vi.", proxima: "c3_n07" },
    c3_n07: { quem: "ren", texto: "Por quê?", proxima: "c3_n08" },
    c3_n08: { quem: "eu", texto: "Porque ele é o Takeo.", proxima: "c3_n09" },
    c3_n09: { quem: "ren", texto: "...Isso não é resposta.", proxima: "c3_nesc" },
    c3_nesc: { escolhas: [
      { texto: "A. “Não precisa entender. Só aceita.”", proxima: "c3_na1", pontos: {}, flags: ["So_aceita"] },
      { texto: "B. “Amanhã você fala primeiro.”", proxima: "c3_nb1", pontos: {}, flags: ["Devolve_bom_dia"] },
      { texto: "C. “Bem-vindo de volta, Ren.”", proxima: "c3_nc1", pontos: {}, flags: ["Bem_vindo_Ren"] }
    ]},
    c3_na1: { quem: "ren", texto: "Eu não sei fazer isso.", proxima: "c3_na2" },
    c3_na2: { quem: "eu", texto: "Come a bolacha. É um começo.", proxima: "c3_n20" },
    c3_nb1: { quem: "ren", texto: "...E se ele não responder?", proxima: "c3_nb2" },
    c3_nb2: { quem: "eu", texto: "Ele vai responder.", proxima: "c3_n20" },
    c3_nc1: { quem: "ren", texto: "...Come logo, o sinal vai tocar.", proxima: "c3_n20" },
    c3_n20: { tipo: "narracao", texto: "Perto da escada do bloco B, a Serena está olhando pra gente. Sem celular na mão. Só olhando.", proxima: "c4_01" },

    // ---------- Intervalo: Kaito ----------
    c3_k01: { tipo: "narracao", sprite: "kaito", texto: "O Kaito está encostado na grade do bloco A, que não é o bloco dele.", proxima: "c3_k02" },
    c3_k02: { quem: "eu", texto: "Fugiu?", proxima: "c3_k03" },
    c3_k03: { quem: "kaito", texto: "Cinco minutos. Lá todo mundo está olhando o pote.", proxima: "c3_k04" },
    c3_k04: { quem: "eu", texto: "Eu fiquei sabendo.", proxima: "c3_k05" },
    c3_k05: { quem: "kaito", texto: "A escola inteira ficou sabendo.", proxima: "c3_k06" },
    c3_k06: { quem: "kaito", texto: "...Ele veio. Tá sentado lá. Achei que ele não ia conseguir.", proxima: "c3_kesc" },
    c3_kesc: { escolhas: [
      { texto: "A. “E você? Vai aguentar a tarde na loja?”", proxima: "c3_ka1", pontos: { kaito: 3 }, flags: ["Quatro_da_tarde"] },
      { texto: "B. “Fica aqui os cinco minutos. Eu não falo do pote.”", proxima: "c3_kb1", pontos: { kaito: 3 }, flags: ["Cinco_minutos"] },
      { texto: "C. “Você tirou o pote da mesa. Isso foi bom.”", proxima: "c3_kc1", pontos: { kaito: 2 }, flags: ["Tirou_pote"] }
    ]},
    c3_ka1: { quem: "kaito", texto: "Se você estiver no balcão, aguento.", proxima: "c3_k20" },
    c3_kb1: { quem: "eu", texto: "Então. A prova de matemática.", proxima: "c3_kb2" },
    c3_kb2: { quem: "kaito", texto: "...Eu prefiro o pote.", proxima: "c3_kb3" },
    c3_kb3: { quem: "eu", texto: "Mentira.", proxima: "c3_kb4" },
    c3_kb4: { quem: "kaito", texto: "Mentira.", proxima: "c3_k20" },
    c3_kc1: { quem: "kaito", texto: "Ela pegou de volta. Guardou na mochila. Disse que ia devolver pro tio.", proxima: "c3_k20" },
    c3_k20: { quem: "kaito", texto: "Quatro horas. Senta no canto. O tio esquece de cobrar quem senta no canto.", proxima: "c4_01" },

    // ---------- Intervalo: Blake ----------
    c3_b01: { tipo: "narracao", sprite: "blake", texto: "O Blake já está indo na direção do Ryuji. Ele fala sem virar a cabeça.", proxima: "c3_b02" },
    c3_b02: { quem: "blake", texto: "Eu pego o Ryuji. Você fica longe do Ren hoje.", proxima: "c3_b03" },
    c3_b03: { quem: "eu", texto: "Por quê?", proxima: "c3_b04" },
    c3_b04: { quem: "blake", texto: "Ele voltou no dia seguinte do boato. E segura a costela igual o garoto da foto. Se você for até lá, alguém liga uma coisa na outra.", proxima: "c3_besc" },
    c3_besc: { escolhas: [
      { texto: "A. “Tá. Hoje eu fico longe.”", proxima: "c3_ba1", pontos: { blake: 3 }, flags: ["Longe_hoje"] },
      { texto: "B. “Você está protegendo ele, Blake?”", proxima: "c3_bb1", pontos: { blake: 2 }, flags: ["Protegendo_Ren"] },
      { texto: "C. “Me deixa ir com você até o Ryuji.”", proxima: "c3_bc1", pontos: { blake: 2 }, flags: ["Junto_Ryuji"] }
    ]},
    c3_ba1: { quem: "blake", texto: "Hoje já ajuda.", proxima: "c3_b20" },
    c3_bb1: { quem: "blake", texto: "Não. O Takeo. Se descobrirem o Ren, descobrem o resto. E o resto é dele.", proxima: "c3_b20" },
    c3_bc1: { quem: "blake", texto: "Não. Com você ele briga. Comigo ele só reclama.", proxima: "c3_b20" },
    c3_b20: { tipo: "narracao", texto: "O Blake fala uma coisa baixo no ouvido do Ryuji. O Ryuji vai jogar bola. O Blake fica na beira da quadra o resto do intervalo, de braço cruzado.", proxima: "c4_01" },

    // ---------- Intervalo: Victor ----------
    c3_v01: { tipo: "narracao", cenario: "corredor", sprite: null, texto: "O Victor no banco do castigo. Ele chega pro lado quando me vê.", proxima: "c3_v02" },
    c3_v02: { quem: "eu", texto: "O que foi hoje?", proxima: "c3_v03" },
    c3_v03: { quem: "victor", texto: "Perguntei pra representante do bloco B se ela era boa em montar pote.", proxima: "c3_v04" },
    c3_v04: { quem: "eu", texto: "Victor.", proxima: "c3_v05" },
    c3_v05: { quem: "victor", texto: "Ela chorou. A coordenadora achou que eu ofendi.", proxima: "c3_v06" },
    c3_v06: { quem: "eu", texto: "E não ofendeu?", proxima: "c3_v07" },
    c3_v07: { quem: "victor", texto: "Ela chorou porque eu sabia. Agora a Serena vai saber que alguém sabe.", proxima: "c3_vesc" },
    c3_vesc: { escolhas: [
      { texto: "A. “Você mexeu num vespeiro.”", proxima: "c3_va1", pontos: { victor: 2 }, flags: ["Vespeiro"] },
      { texto: "B. “Obrigada. Mas da próxima vez me fala antes.”", proxima: "c3_vb1", pontos: { victor: 3 }, flags: ["Fala_antes_Victor"] },
      { texto: "C. “Por que você está se metendo nisso?”", proxima: "c3_vc1", pontos: { victor: 2 }, flags: ["Se_metendo"] }
    ]},
    c3_va1: { quem: "victor", texto: "Já estava mexido. Eu só olhei.", proxima: "c3_v20" },
    c3_vb1: { quem: "victor", texto: "Se eu falasse antes, você ia pedir pra eu não fazer.", proxima: "c3_vb2" },
    c3_vb2: { quem: "eu", texto: "Ia.", proxima: "c3_vb3" },
    c3_vb3: { quem: "victor", texto: "Por isso.", proxima: "c3_v20" },
    c3_vc1: { quem: "victor", texto: "Ela botou a foto de um cara machucado na internet pra ganhar uma briga. Não gostei.", proxima: "c3_v20" },
    c3_v20: { quem: "victor", texto: "A oficina é na mesma rua da loja do tio. Eu estou lá até as sete. Só pra você saber.", proxima: "c4_01" },

    /* =================== CENA 4 — O CARRO =================== */
    c4_01: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", legenda: "Saída — Cena 4", sprite: null, texto: "Da janela do corredor, eu vejo o Ren atravessar o portão. E parar.", proxima: "c4_02" },
    c4_02: { tipo: "narracao", texto: "Do outro lado da rua, um carro preto, limpo, motor ligado. Um homem de terno sai, fala uma coisa curta perto dele e volta pro carro. O carro vai embora sem pressa.", proxima: "c4_03" },
    c4_03: { tipo: "narracao", texto: "O Ren não se mexe. A mão que segurava a costela desce devagar, como se ele não quisesse que vissem que dói.", proxima: "c4_esc5" },

    // ▶ ESCOLHA 5 — O carro preto
    c4_esc5: { escolhas: [
      { texto: "A. Correr até o portão. Agora.", proxima: "c4_5a1", pontos: {}, flags: ["Correu_portao"] },
      { texto: "B. Mandar mensagem no celular velho dele: “o que ele falou?”", proxima: "c4_5b1", pontos: {}, flags: ["Mensagem_carro"] },
      { texto: "C. Ficar onde está. Ele não ia querer plateia.", proxima: "c4_5c1", pontos: {}, flags: ["Sem_plateia_Ren"] }
    ]},
    c4_5a1: { tipo: "narracao", texto: "Eu desço a escada correndo. Alcanço ele na esquina.", proxima: "c4_5a2" },
    c4_5a2: { quem: "eu", texto: "Ren. O que ele falou?", proxima: "c4_5a3" },
    c4_5a3: { quem: "ren", texto: "“Seu pai ficou feliz de saber que você melhorou.”", proxima: "c4_5a4" },
    c4_5a4: { quem: "eu", texto: "Só isso?", proxima: "c4_5a5" },
    c4_5a5: { quem: "ren", texto: "Com ele, isso já é muito.", proxima: "c4_5a6" },
    c4_5a6: { quem: "eu", texto: "Ren, sua mão está tremendo.", proxima: "c4_5a7" },
    c4_5a7: { quem: "ren", texto: "...Vai pra loja. Eu vou pra sua casa. Pela porta de trás.", proxima: "c5_01" },
    c4_5b1: { tipo: "narracao", texto: "Lá embaixo, ele lê a mensagem. Olha pra janela. Pra mim. Não responde. Aponta pra rua da loja. Depois pra direção do meu prédio.", proxima: "c4_5b2" },
    c4_5b2: { tipo: "pensamento", texto: "Vai pra loja. Eu vou pra sua casa. O que o homem falou, ele vai guardar.", proxima: "c5_01" },
    c4_5c1: { tipo: "narracao", texto: "Ele anda até a esquina e encosta no poste. Respira. Depois continua. Na direção do meu prédio. Não da casa dele.", proxima: "c5_01" },

    /* =================== CENA 5 — A LOJA DO TIO =================== */
    c5_01: { tipo: "narracao", cenario: "loja-lamen", transicao: "tempo", legenda: "16h — Cena 5", sprite: null, texto: "Quatro da tarde. A loja cheia. O tio sozinho na cozinha com três panelas no fogo e o rádio alto.", proxima: "c5_02" },
    c5_02: { quem: "desconhecido", rotulo: "Tio do Kaito", texto: "(lá de trás) Pequenininha! Senta onde der! Hoje eu não tenho mão pra nada!", proxima: "c5_03" },
    c5_03: { tipo: "narracao", sprite: "serena", texto: "Na mesa do meio, a Serena e o Kaito, com os cadernos abertos. Ela me vê primeiro.", proxima: "c5_04" },
    c5_04: { quem: "serena", texto: "SN! Senta com a gente. O canto está cheio de vapor, você vai passar mal ali.", proxima: "c5_05" },
    c5_05: { quem: "eu", texto: "Eu não quero atrapalhar o trabalho.", proxima: "c5_06" },
    c5_06: { quem: "serena", texto: "Atrapalhar? O Kai não fala nada mesmo. Você vai ser a parte divertida.", proxima: "c5_esc6" },

    // ▶ ESCOLHA 6 — Onde sentar
    c5_esc6: { escolhas: [
      { texto: "A. Sentar na mesa deles. Do lado do Kaito.", proxima: "c5_6a1", pontos: { kaito: 2 }, flags: ["Sentou_mesa_56"] },
      { texto: "B. Sentar na mesa deles. De frente pros dois.", proxima: "c5_6b1", pontos: { kaito: 1 }, flags: ["Frente_mesa_56"] },
      { texto: "C. “Eu fico no canto. Eu gosto do vapor.”", proxima: "c5_6c1", pontos: { kaito: 2 }, flags: ["Canto_56"] }
    ]},
    c5_6a1: { tipo: "narracao", texto: "Eu sento do lado do Kaito. A Serena sorri e puxa a cadeira dela pro outro lado dele. Agora ele está no meio.", proxima: "c5_10" },
    c5_6b1: { tipo: "narracao", texto: "Eu sento de frente. A Serena puxa a cadeira um pouco mais pra perto dele. Agora eu vejo os dois ao mesmo tempo.", proxima: "c5_10" },
    c5_6c1: { quem: "serena", texto: "Tá bom. Mas a gente está aqui do lado. Se precisar de alguma coisa.", proxima: "c5_6c2" },
    c5_6c2: { tipo: "narracao", texto: "O canto fica a dois metros da mesa deles. Eu ouço tudo.", proxima: "c5_10" },

    c5_10: { quem: "serena", texto: "Kai, a pergunta três. Era Meiji ou Taishō?", proxima: "c5_11" },
    c5_11: { quem: "kaito", sprite: "kaito", texto: "Meiji.", proxima: "c5_12" },
    c5_12: { tipo: "narracao", texto: "Ela se inclina pra ver o caderno dele. O ombro dela encosta no braço dele. E fica.", proxima: "c5_13" },
    c5_13: { quem: "serena", texto: "Sua letra continua a mesma. Eu demorava meia hora pra copiar sua matéria.", proxima: "c5_14" },
    c5_14: { quem: "kaito", texto: "Ninguém mandou copiar.", proxima: "c5_15" },
    c5_15: { quem: "serena", texto: "Você mandava. Você falava: “copia, que eu não vou explicar de novo.”", proxima: "c5_16" },
    c5_16: { quem: "kaito", texto: "...Eu não falava assim.", proxima: "c5_17" },
    c5_17: { quem: "serena", texto: "Falava. SN, ele falava exatamente assim.", proxima: "c5_18" },
    c5_18: { tipo: "pensamento", texto: "Ele não tirou o braço.", proxima: "c5_esc6b" },

    // ▶ ESCOLHA 6b — O ombro
    c5_esc6b: { escolhas: [
      { texto: "A. “Kaito, me passa o shoyu?”", proxima: "c5_6d1", pontos: { kaito: 2 }, flags: ["Shoyu_56"] },
      { texto: "B. Não falar nada. Abrir o caderno de matemática.", proxima: "c5_6e1", pontos: { kaito: 2 }, flags: ["Dever_balcao"] },
      { texto: "C. “Vocês estudavam junto sempre?”", proxima: "c5_6f1", pontos: { kaito: 1 }, flags: ["Estudavam_junto"] }
    ]},
    c5_6d1: { tipo: "narracao", texto: "Ele estica o braço pra pegar o shoyu. O ombro da Serena fica no ar. Ela endireita as costas como se tivesse sido ideia dela.", proxima: "c5_6d2" },
    c5_6d2: { quem: "kaito", texto: "Toma.", proxima: "c5_6d3" },
    c5_6d3: { quem: "serena", texto: "Você nem pediu lámen, SN. Vai botar shoyu em quê?", proxima: "c5_6d4" },
    c5_6d4: { quem: "eu", texto: "...No que vier.", proxima: "c5_20" },
    c5_6e1: { tipo: "narracao", texto: "Equação de segundo grau. Eu resolvo a primeira. Ela ri de alguma coisa que ele não falou. Eu resolvo a segunda.", proxima: "c5_6e2" },
    c5_6e2: { quem: "kaito", texto: "(sem levantar a cabeça) A terceira. O sinal.", proxima: "c5_6e3" },
    c5_6e3: { quem: "serena", texto: "Ele ainda faz isso. Corrige a conta dos outros de cabeça pra baixo. Fazia comigo também.", proxima: "c5_20" },
    c5_6f1: { quem: "serena", texto: "Toda quinta. Aqui. Nessa mesa. O tio guardava ela pra gente.", proxima: "c5_6f2" },
    c5_6f2: { quem: "kaito", texto: "Ele guardava porque tinha tomada.", proxima: "c5_6f3" },
    c5_6f3: { quem: "serena", texto: "Você que fala isso. Ele me falou outra coisa.", proxima: "c5_20" },

    // (todas as opções continuam aqui)
    c5_20: { quem: "serena", texto: "Kai. Lembra do gato?", proxima: "c5_21" },
    c5_21: { quem: "kaito", texto: "Que gato?", proxima: "c5_22" },
    c5_22: { quem: "serena", texto: "O que você desenhou no meu caderno de história, na prova do nono ano. Pra eu não chorar. Com bigode torto e uma espada.", proxima: "c5_23" },
    c5_23: { quem: "kaito", texto: "...Não era espada. Era um hashi.", proxima: "c5_24" },
    c5_24: { tipo: "narracao", efeito: "eco", texto: "E ele ri. Pelo nariz, curto. Mas ri.", proxima: "c5_25" },
    c5_25: { quem: "serena", texto: "Eu guardei. O caderno. Ainda tenho.", proxima: "c5_26" },
    c5_26: { tipo: "pensamento", texto: "Eu não sabia que o Kaito desenhava. Ela sabe há dois anos.", proxima: "c5_27" },
    c5_27: { quem: "desconhecido", rotulo: "Tio do Kaito", texto: "(lá de trás) KAITO! A panela grande! Corre que vai entornar!", proxima: "c5_28" },
    c5_28: { tipo: "narracao", sprite: "serena", texto: "O Kaito levanta e vai pra cozinha. Ficamos só eu e a Serena na mesa.", proxima: "c5_29" },
    c5_29: { quem: "serena", texto: "Ele está bem. Mais quieto que antes. Mas bem.", proxima: "c5_30" },
    c5_30: { quem: "eu", texto: "Ele sempre foi quieto.", proxima: "c5_31" },
    c5_31: { quem: "serena", texto: "Com você, talvez.", proxima: "c5_32" },
    c5_32: { quem: "serena", texto: "Ah, voltou um menino na sua sala hoje, né? Ficou uma semana fora. Gripe.", proxima: "c5_33" },
    c5_33: { quem: "eu", texto: "Por quê?", proxima: "c5_34" },
    c5_34: { quem: "serena", texto: "Nada. Eu vi ele no pátio. Segurando a costela. Gripe estranha, que dá na costela.", proxima: "c5_35" },
    c5_35: { quem: "eu", texto: "O Ren não tem nada a ver com nada.", proxima: "c5_36" },
    c5_36: { tipo: "narracao", texto: "Ela inclina a cabeça. Devagar.", proxima: "c5_37" },
    c5_37: { quem: "serena", texto: "Eu não falei nome nenhum, SN.", proxima: "c5_38" },
    c5_38: { tipo: "pensamento", texto: "Não. Ela não falou.", proxima: "c5_esc6c" },

    // ▶ ESCOLHA 6c — O nome
    c5_esc6c: { escolhas: [
      { texto: "A. “Só tem um menino que faltou uma semana na minha sala. Não é difícil.”", proxima: "c5_6g1", pontos: {}, flags: ["Disfarcou_nome"] },
      { texto: "B. “Deixa ele em paz, Serena.”", proxima: "c5_6h1", pontos: {}, flags: ["Defendeu_Ren_Serena"] },
      { texto: "C. Não responder. Olhar pra cozinha.", proxima: "c5_6i1", pontos: {}, flags: ["Calou_nome"] }
    ]},
    c5_6g1: { quem: "serena", texto: "Verdade. Não é difícil.", proxima: "c5_6g2" },
    c5_6g2: { tipo: "pensamento", texto: "Ela concordou rápido demais.", proxima: "c5_40" },
    c5_6h1: { quem: "serena", texto: "Em paz de quê? Eu só perguntei da gripe.", proxima: "c5_6h2" },
    c5_6h2: { quem: "serena", texto: "Você defende rápido, né. Ele, o Kai... Você defende todo mundo rápido.", proxima: "c5_40" },
    c5_6i1: { tipo: "narracao", texto: "Eu olho pra porta da cozinha. Ela olha pra mim olhando. Depois escreve alguma coisa no canto do caderno e vira a página.", proxima: "c5_40" },

    c5_40: { tipo: "narracao", sprite: "kaito", transicao: "tempo", legenda: "17h40", texto: "O Kaito volta da cozinha cheirando a caldo. A Serena já está fechando os cadernos.", proxima: "c5_41" },
    c5_41: { quem: "serena", texto: "A gente não terminou. Quinta? Na biblioteca. É mais quieto.", proxima: "c5_42" },
    c5_42: { tipo: "narracao", texto: "Quinta. O dia deles.", proxima: "c5_43" },
    c5_43: { quem: "kaito", texto: "...Quinta. Na biblioteca. Pra terminar o trabalho.", proxima: "c5_44" },
    c5_44: { quem: "serena", texto: "Pra terminar o trabalho.", proxima: "c5_45" },
    c5_45: { quem: "serena", texto: "Tchau, tio! Tchau, SN. Melhoras pro seu colega.", proxima: "c5_46" },
    c5_46: { tipo: "narracao", sprite: null, texto: "O sino da porta. Ela vai embora sozinha, mexendo no celular, sorrindo pra tela.", proxima: "c5_47" },
    c5_47: { caminhos: [
      { flag: "Lamen_amanha", proxima: "c5_47l" }
    ], proxima: "c5_esc7" },
    c5_47l: { tipo: "pensamento", texto: "Ontem eu disse que vinha às quatro. Eu vim. Não sei se foi uma boa ideia.", proxima: "c5_esc7" },

    // ▶ ESCOLHA 7 — Eu e o Kaito
    c5_esc7: { escolhas: [
      { texto: "A. “Você riu. Do gato.”", proxima: "c5_7a1", pontos: { kaito: 2 }, flags: ["Riu_gato"] },
      { texto: "B. “Ela sabe do Ren. Eu falei o nome sem querer.”", proxima: "c5_7b1", pontos: { kaito: 3 }, flags: ["Contou_nome_Kaito"] },
      { texto: "C. “Tá tudo bem. Vamos?”", proxima: "c5_7c1", pontos: { kaito: 1 }, flags: ["Tudo_bem_56"] }
    ]},
    c5_7a1: { quem: "kaito", texto: "...Ri.", proxima: "c5_7a2" },
    c5_7a2: { quem: "eu", texto: "E não tirou o braço.", proxima: "c5_7a3" },
    c5_7a3: { quem: "kaito", texto: "Eu demorei. Eu sei. Eu vi você ver.", proxima: "c5_7a4" },
    c5_7a4: { quem: "eu", texto: "E?", proxima: "c5_7a5" },
    c5_7a5: { quem: "kaito", texto: "E ela sabe exatamente o que lembrar. Sempre soube. Não muda nada. Mas eu ri. Não vou mentir pra você.", proxima: "c5_50" },
    c5_7b1: { tipo: "narracao", texto: "O Kaito para de secar a mão no pano.", proxima: "c5_7b2" },
    c5_7b2: { quem: "kaito", texto: "Como?", proxima: "c5_7b3" },
    c5_7b3: { quem: "eu", texto: "Ela falou da costela. Eu falei “o Ren”. Ela não tinha falado nome nenhum.", proxima: "c5_7b4" },
    c5_7b4: { quem: "kaito", texto: "...Ela faz isso. Ela pergunta do lado da coisa e espera você completar.", proxima: "c5_7b5" },
    c5_7b5: { quem: "eu", texto: "Eu completei.", proxima: "c5_7b6" },
    c5_7b6: { quem: "kaito", texto: "Eu também completava. Por um ano inteiro.", proxima: "c5_50" },
    c5_7c1: { quem: "kaito", texto: "Não está.", proxima: "c5_7c2" },
    c5_7c2: { quem: "eu", texto: "Não está. Vamos mesmo assim.", proxima: "c5_50" },

    c5_50: { tipo: "narracao", cenario: "frente-lamen-noite", transicao: "tempo", texto: "Lá fora já escureceu. Ele me entrega o capacete e um pote de viagem, quente.", proxima: "c5_51" },
    c5_51: { quem: "kaito", texto: "O tio mandou. Ovo a mais. Pros dois.", proxima: "c5_52" },
    c5_52: { quem: "eu", texto: "Quinta, então.", proxima: "c5_53" },
    c5_53: { quem: "kaito", texto: "Quinta é trabalho de história.", proxima: "c5_54" },
    c5_54: { quem: "eu", texto: "Eu sei.", proxima: "c5_55" },
    c5_55: { quem: "kaito", texto: "...Sexta eu te pego às seis e cinquenta. Com bolinho.", proxima: "c6_01" },

    /* =================== CENA 6 — O 407 =================== */
    c6_01: { tipo: "narracao", cenario: "sala-sn-noite", transicao: "tempo", legenda: "407, 19h30 — Cena 6", sprite: null, texto: "A luz da sala está apagada. O Ren está sentado no sofá, de mochila nas costas, no escuro.", proxima: "c6_02" },
    c6_02: { quem: "eu", texto: "Ren?", proxima: "c6_03" },
    c6_03: { quem: "ren", texto: "Não acende.", proxima: "c6_04" },
    c6_04: { quem: "eu", texto: "Por quê?", proxima: "c6_05" },
    c6_05: { quem: "ren", texto: "Da rua dá pra ver quem está na sala quando a luz está acesa.", proxima: "c6_06" },
    c6_06: { tipo: "narracao", texto: "Eu não acendo. Sento no chão, do lado do sofá, com o pote quente no colo.", proxima: "c6_07" },
    c6_07: { quem: "eu", texto: "Você está assim desde que chegou?", proxima: "c6_08" },
    c6_08: { quem: "ren", texto: "Desde as duas.", proxima: "c6_09" },
    c6_09: { quem: "eu", texto: "Cinco horas de mochila nas costas.", proxima: "c6_10" },
    c6_10: { quem: "ren", texto: "Se ele mandar alguém, eu saio pela porta de trás. Ninguém precisa abrir a porta pra ninguém.", proxima: "c6_11" },
    c6_11: { quem: "eu", texto: "Ren. Quem é que vem?", proxima: "c6_12" },
    c6_12: { quem: "ren", texto: "Ninguém que grite. Ele não manda gente que grita. Manda gente que fala baixo e espera você ir junto.", proxima: "c6_13" },
    c6_13: { quem: "ren", texto: "E se você não vai, eles voltam. E perguntam pra quem estava do seu lado.", proxima: "c6_14" },
    c6_14: { tipo: "pensamento", texto: "Eu sei levantar um portão. Eu não sei o que fazer com um homem que fala baixo e não encosta em ninguém. Eu estou com medo. E não quero que ele veja.", proxima: "c6_15s" },
    c6_15s: { quem: "eu", texto: "Ren. Tem outra coisa. A Serena perguntou da sua costela. E eu falei seu nome. Ela não tinha falado.", proxima: "c6_15s2" },
    c6_15s2: { quem: "ren", texto: "...A ex do Kaito.", proxima: "c6_15s3" },
    c6_15s3: { quem: "eu", texto: "Desculpa.", proxima: "c6_15s4" },
    c6_15s4: { quem: "ren", texto: "Não pede desculpa. Ela ia descobrir. Gente assim sempre descobre. ...Só ficou mais perto.", proxima: "c6_esc8" },

    // ▶ ESCOLHA 8 — O Ren e o pai
    c6_esc8: { escolhas: [
      { texto: "A. “Ninguém vai te levar daqui sem você querer ir.”", proxima: "c6_8a1", pontos: {}, flags: ["Ninguem_leva"] },
      { texto: "B. “Tira a mochila. Come. Hoje você voltou pra escola.”", proxima: "c6_8b1", pontos: {}, flags: ["Hoje_voltou"] },
      { texto: "C. “Você está pensando em ir embora pra me proteger?”", proxima: "c6_8c1", pontos: {}, flags: ["Ir_proteger"] }
    ]},
    c6_8a1: { quem: "ren", texto: "Você não conhece ele.", proxima: "c6_8a2" },
    c6_8a2: { quem: "eu", texto: "Não conheço. E estou com medo dele. Mas se alguém bater nessa porta, quem abre sou eu. E eu vou falar que você não está.", proxima: "c6_8a3" },
    c6_8a3: { quem: "ren", texto: "...Você está com medo.", proxima: "c6_8a4" },
    c6_8a4: { quem: "eu", texto: "Estou. Uma coisa não impede a outra.", proxima: "c6_20" },
    c6_8b1: { quem: "ren", texto: "Se eu tirar, eu demoro pra sair.", proxima: "c6_8b2" },
    c6_8b2: { quem: "eu", texto: "Então demora. Ninguém vai entrar aqui hoje. A porta está trancada, a minha mãe tem a chave e eu estou acordada.", proxima: "c6_8b3" },
    c6_8b3: { tipo: "narracao", texto: "Ele demora. Depois tira uma alça. Depois a outra. Deixa a mochila no chão, encostada no sofá.", proxima: "c6_8b4" },
    c6_8b4: { quem: "ren", texto: "...O Takeo me deu bom dia hoje.", proxima: "c6_8b5" },
    c6_8b5: { quem: "eu", texto: "Eu sei.", proxima: "c6_8b6" },
    c6_8b6: { quem: "ren", texto: "Foi um dia bom. Até o portão.", proxima: "c6_20" },
    c6_8c1: { quem: "ren", texto: "Eu pensei nisso a tarde inteira.", proxima: "c6_8c2" },
    c6_8c2: { quem: "eu", texto: "E?", proxima: "c6_8c3" },
    c6_8c3: { quem: "ren", texto: "E eu fiquei. Não sei se é coragem ou se eu só não tenho pra onde ir.", proxima: "c6_8c4" },
    c6_8c4: { quem: "eu", texto: "Tanto faz. Você ficou. Fica de novo amanhã.", proxima: "c6_20" },

    c6_20: { tipo: "narracao", texto: "Eu abro o pote no escuro. O vapor sobe. Ele pega os hashis. Come devagar. Eu como também, mesmo sem fome.", proxima: "r_cam" },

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
    rk_02: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "O tio perguntou por que a Serena estava tão animada hoje. Eu contei por que acabou. Tudo. Ele nunca tinha perguntado.", proxima: "rk_03" },
    rk_03: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Ele ficou quieto. O tio nunca fica quieto.", proxima: "rk_esc" },
    rk_esc: { escolhas: [
      { texto: "A. “Como você está depois de contar?”", proxima: "rk_a1", pontos: { kaito: 3 }, flags: ["Contou_tio_bem"] },
      { texto: "B. “O que ele falou depois?”", proxima: "rk_b1", pontos: { kaito: 2 }, flags: ["Tio_falou_56"] },
      { texto: "C. “Você viu o carro preto na saída?”", proxima: "rk_c1", pontos: { kaito: 2 }, flags: ["Carro_Kaito"] }
    ]},
    rk_a1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Mais leve. Não sei explicar melhor que isso.", proxima: "r_fim" },
    rk_b1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Que a mesa do meio não é de ninguém. Que tem tomada em todas. E que eu esqueci de cobrar o seu lámen de novo.", proxima: "r_fim" },
    rk_c1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Vi. Anotei a placa. Ainda não sei pra quê.", proxima: "r_fim" },

    // ---------- Rota Takeo ----------
    rt_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Terça, 22h", sprite: null, texto: "Dez da noite. O Takeo.", proxima: "rt_02" },
    rt_02: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Passei a aula inteira pensando se dei bom dia por mim ou por você. Acho que foi por ele mesmo. Ele estava com cara de quem não esperava nada de ninguém.", proxima: "rt_esc" },
    rt_esc: { escolhas: [
      { texto: "A. “Foi por você. Você é assim.”", proxima: "rt_a1", pontos: { takeo: 3 }, flags: ["Foi_por_voce_Takeo"] },
      { texto: "B. “Amanhã ele disse que fala primeiro.”", proxima: "rt_b1", pontos: { takeo: 2 }, flags: ["Ren_fala_primeiro"] },
      { texto: "C. “Você está bem? O braço?”", proxima: "rt_c1", pontos: { takeo: 3 }, flags: ["Braco_Takeo_56"] }
    ]},
    rt_a1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Minha avó fala a mesma coisa. Ela fala como se fosse defeito.", proxima: "r_fim" },
    rt_b1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Então eu chego cedo. Pra ele não ter tempo de desistir.", proxima: "r_fim" },
    rt_c1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "O braço está bem. Ele passou do meu lado e eu nem lembrei do braço. Só lembrei agora.", proxima: "r_fim" },

    // ---------- Rota Blake ----------
    rb_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Terça, 22h", sprite: null, texto: "Dez da noite. O Blake.", proxima: "rb_02" },
    rb_02: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "O Ryuji não bateu em ninguém hoje. Ele perguntou pro Takeo do bom dia. O Takeo disse que ninguém mandou. O Ryuji ficou quieto o caminho inteiro.", proxima: "rb_esc" },
    rb_esc: { escolhas: [
      { texto: "A. “Obrigada por ficar com ele.”", proxima: "rb_a1", pontos: { blake: 2 }, flags: ["Segurou_Ryuji_56"] },
      { texto: "B. “E você, Blake? Quem fica com você?”", proxima: "rb_b1", pontos: { blake: 4 }, flags: ["Quem_segura_Blake"] },
      { texto: "C. “O carro preto na saída. Você viu?”", proxima: "rb_c1", pontos: { blake: 2 }, flags: ["Carro_Blake"] }
    ]},
    rb_a1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Eu só fiquei do lado. Ele se segurou sozinho. Fala isso pra ele um dia.", proxima: "r_fim" },
    rb_b1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "...Os gêmeos. Eles não deixam eu ficar mal. Ficam pulando em cima de mim até eu rir.", proxima: "r_fim" },
    rb_c1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Vi. Ninguém buzinou pra ele, e ele estava parado em lugar proibido. Isso me incomodou mais que o terno. Tranca a porta.", proxima: "r_fim" },

    // ---------- Rota Ryuji ----------
    rr_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Terça, 23h40", sprite: null, texto: "Quase meia-noite. O Ryuji.", proxima: "rr_02" },
    rr_02: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "o takeo disse que deu bom dia porque quis. tentei ficar bravo com isso a tarde toda. não consegui. aí fiquei bravo por não conseguir.", proxima: "rr_esc" },
    rr_esc: { escolhas: [
      { texto: "A. “Você não bateu em ninguém hoje.”", proxima: "rr_a1", pontos: { ryuji: 3 }, flags: ["Nao_bateu_56"] },
      { texto: "B. “Você ainda tá bravo comigo?”", proxima: "rr_b1", pontos: { ryuji: 2 }, flags: ["Bravo_ainda_56"] },
      { texto: "C. “Amanhã senta do meu lado no intervalo.”", proxima: "rr_c1", pontos: { ryuji: 3 }, flags: ["Senta_lado_56"] }
    ]},
    rr_a1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "chutei uma bola pra fora do muro. isso conta? ...tá, não conta.", proxima: "r_fim" },
    rr_b1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "um pouco. menos que ontem. traz coxinha amanhã e a gente vê.", proxima: "r_fim" },
    rr_c1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "...se ele estiver do outro lado do pátio. bem do outro lado.", proxima: "r_fim" },

    // ---------- Rota Victor ----------
    rv_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Terça, 22h", sprite: null, texto: "Dez da noite. O Victor.", proxima: "rv_02" },
    rv_02: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "A Serena passou na frente da oficina às seis. Sozinha. Sorrindo pro celular. Ninguém sai sorrindo assim de trabalho de história.", proxima: "rv_esc" },
    rv_esc: { escolhas: [
      { texto: "A. “Ela conseguiu uma coisa hoje. De mim.”", proxima: "rv_a1", pontos: { victor: 3 }, flags: ["Contou_Victor_56"] },
      { texto: "B. “Você ficou olhando ela passar?”", proxima: "rv_b1", pontos: { victor: 2 }, flags: ["Olhando_Serena_Victor"] },
      { texto: "C. “Obrigada por estar lá até as sete.”", proxima: "rv_c1", pontos: { victor: 3 }, flags: ["Ate_as_sete"] }
    ]},
    rv_a1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Não precisa contar o quê. Amanhã eu fico de olho nela. Ela vai ficar de olho em mim. Tudo bem.", proxima: "r_fim" },
    rv_b1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Eu fico olhando a rua o dia inteiro. É o que tem na frente da oficina. Ela só passou na hora errada.", proxima: "r_fim" },
    rv_c1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Eu fico até as sete todo dia. Hoje só teve motivo.", proxima: "r_fim" },

    /* =================== FIM =================== */
    r_fim: { tipo: "narracao", cenario: "cozinha-sn-noite", transicao: "tempo", legenda: "Quarta, 0h20", sprite: null, texto: "Meia-noite e vinte. Eu levanto pra beber água. Pela janela da cozinha, o poste da esquina.", proxima: "f_02" },
    f_02: { tipo: "narracao", efeito: "eco", texto: "Embaixo do poste, um carro preto. Motor desligado. Ninguém sai.", proxima: "f_03" },
    f_03: { tipo: "narracao", texto: "Eu fico parada com o copo na mão. Não acendo a luz.", proxima: "f_04" },
    f_04: { quem: "ren", texto: "(atrás de mim, baixo) É ele?", proxima: "f_05" },
    f_05: { quem: "eu", texto: "Volta a dormir.", proxima: "f_06" },
    f_06: { quem: "ren", texto: "Você está tremendo.", proxima: "f_07" },
    f_07: { quem: "eu", texto: "É frio.", proxima: "f_08" },
    f_08: { tipo: "narracao", texto: "Ele não volta pro sofá. Fica do meu lado, na janela, sem falar nada. O carro vai embora às duas e dez.", proxima: "ep_fim" },

    // Fim do Capítulo 56 (crie a entrada "capitulo56" em dados/capitulos.js).
    ep_fim: { fim: "capitulo56" }
  }
});

/*
 * GANCHOS PARA O CAPÍTULO 57 (anotações do roteiro)
 *  • O REN VOLTOU PRA ESCOLA. Chegou separado (Moto_sempre_56: o Kaito andou meio quarteirão do lado dele /
 *    A_pe_Ren_56 / Kaito_leva_Ren: "Não." "Não."). Usa a mochila velha da SN.
 *  • NA SALA: o Takeo deu BOM DIA pro Ren. "...Bom dia." (Olhou_Takeo_56 / Obrigada_Takeo_56 / Gripado_educado)
 *    (Devolve_bom_dia: amanhã o Ren fala primeiro.)
 *  • INTERVALO: o Ren comeu sozinho no sol. O Ryuji viu e não bateu. A Serena olhou de longe (Intervalo_Ren_56).
 *    O Victor perguntou pra representante se ela era boa em montar pote; ela chorou. A Serena vai saber que alguém sabe.
 *  • O CARRO PRETO na saída: "Seu pai ficou feliz de saber que você melhorou." O Ren ficou com medo de verdade.
 *  • A LOJA: o tio atolado na cozinha. Só SN, Serena e Kaito. (Sentou_mesa_56 / Frente_mesa_56 / Canto_56)
 *    A Serena encostou o ombro no Kaito e ele demorou pra tirar. Lembrou da letra dele e da quinta-feira.
 *    O GATO: ele desenhou um gato de bigode torto com um hashi no caderno dela, no nono ano, pra ela não chorar na prova.
 *    Ela guardou o caderno. O KAITO RIU. (Shoyu_56 / Dever_balcao / Estudavam_junto)
 *    A SERENA GANHOU:
 *      – do Kaito: a risada + a QUINTA de volta ("Quinta. Na biblioteca. Pra terminar o trabalho.").
 *      – da SN: O NOME. Ela falou da costela; a SN disse "o Ren". "Eu não falei nome nenhum, SN."
 *        (Disfarcou_nome / Defendeu_Ren_Serena / Calou_nome)
 *    Ninguém salvou ninguém. A Serena saiu sozinha, sorrindo pro celular.
 *    (Riu_gato: o Kaito admitiu que demorou e que riu / Contou_nome_Kaito: "ela pergunta do lado da coisa e espera você completar" / Tudo_bem_56)
 *  • O 407: o Ren de mochila nas costas, no escuro, desde as duas. "Não acende." Gente do pai "fala baixo e espera você ir junto".
 *    A SN com medo, sem quebrar nada, e defendendo ele (Ninguem_leva / Hoje_voltou / Ir_proteger).
 *    A SN contou pro Ren que falou o nome: "Ela ia descobrir. Só ficou mais perto."
 *  • À NOITE: o carro preto embaixo do poste até as duas e dez. O Ren do lado dela na janela. "Você está tremendo." / "É frio."
 *  • → NO 57: quarta. O Ren fala primeiro com o Takeo? O pai sabe onde ele dorme. A Serena tem um nome. Quinta é dela.
 *
 * ESCOLHAS DO CAPÍTULO
 *  1 O Ren voltando · 2 Como chegar · 3 Depois do bom dia · 4 Intervalo (livre, escolha interna) · 5 O carro preto
 *  6 Onde sentar · 6b O ombro · 6c O nome · 7 Eu e o Kaito · 8 O Ren e o pai · Rota
 *
 * FLAGS NOVAS
 *  Costela_escola · Me_procura · Medo_Ren · Moto_sempre_56 · A_pe_Ren_56 · Kaito_leva_Ren
 *  Olhou_Takeo_56 · Obrigada_Takeo_56 · Gripado_educado
 *  Intervalo_Ryuji_56 · Intervalo_Ren_56 · Intervalo_Kaito_56 · Intervalo_Blake_56 · Intervalo_Victor_56
 *  Consegue_nao_bater · Patio_sem_Ryuji · Pergunta_Takeo · So_aceita · Devolve_bom_dia · Bem_vindo_Ren
 *  Quatro_da_tarde · Cinco_minutos · Tirou_pote · Longe_hoje · Protegendo_Ren · Junto_Ryuji
 *  Vespeiro · Fala_antes_Victor · Se_metendo · Correu_portao · Mensagem_carro · Sem_plateia_Ren
 *  Sentou_mesa_56 · Frente_mesa_56 · Canto_56 · Shoyu_56 · Dever_balcao · Estudavam_junto
 *  Disfarcou_nome · Defendeu_Ren_Serena · Calou_nome · Riu_gato · Contou_nome_Kaito · Tudo_bem_56
 *  Ninguem_leva · Hoje_voltou · Ir_proteger · Contou_tio_bem · Tio_falou_56 · Carro_Kaito
 *  Foi_por_voce_Takeo · Ren_fala_primeiro · Braco_Takeo_56 · Segurou_Ryuji_56 · Quem_segura_Blake · Carro_Blake
 *  Nao_bateu_56 · Bravo_ainda_56 · Senta_lado_56 · Contou_Victor_56 · Olhando_Serena_Victor · Ate_as_sete
 *
 *  FLAGS QUE SAÍRAM (da versão anterior): Nao_olhou_mesa · Lavar_panela · Fica_quintas · Radio_alto · Cebolinha_dobrada
 *  · Mergulhar_panela · Lavou_panela_56 · Nao_levou_Serena · Tio_melhor · Disse_que_sabe · Chave_inglesa · Resposta_Serena_Victor
 */