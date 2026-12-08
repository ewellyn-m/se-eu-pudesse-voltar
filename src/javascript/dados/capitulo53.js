/*
 * =====================================================================
 *  CAPÍTULO 53 — Sábado livre
 *  Sábado, o dia seguinte ao Capítulo 52.
 * =====================================================================
 *
 *  ROTAS: usa a flag do Cap. 27 (Rota_Kaito · Rota_Takeo · Rota_Blake · Rota_Ryuji · Rota_Victor).
 *    Nenhum menino é "o escolhido" no roteiro principal: a SN escolhe onde passar a tarde.
 *
 *  NARRAÇÃO: primeira pessoa, na voz da SN, no presente. Narração com respiro.
 *
 *  CONTEXTO (Cap. 52)
 *    • A mãe está no plantão (fora de cena). O Ren continua no sofá do 407.
 *    • Sexta à noite, a SN levou o Ren na lan. Na volta, um carro parado na esquina da padaria, vidro meio aberto.
 *    • O Kaito sabe do Ren se Contou_Kaito_Ren / Contou_depois / Conta_amanha / Avisou_Kaito_lan.
 *    • Convites pra tarde: oficina do Victor · treino aberto do Blake no dojô · o Takeo vai ligar o motor da moto ·
 *      o Ryuji precisa escrever a carta pro diretor · a loja do tio do Kaito.
 *
 *  ACONTECIMENTO PRINCIPAL: à noite, a Serena posta a foto da SN de madrugada com um garoto de capuz.
 *    NINGUÉM SABE QUE É O REN (o rosto não aparece). E O KAITO ASSUME: "Era eu." — e a Serena responde que sabe que não era.
 *    → continua no 54.
 *
 *  REGRAS
 *    • Sem xadrez no Ren. O Ren não manda mensagem. Fala pouco. Sem narrar roupa. Sem flashback.
 *    • Kaito: poucas palavras, cuidado de amigo. Victor: oficina e moto, observador, humor seco.
 *      Ryuji: valentão de diretoria, protetor. Blake: sério, judô. Takeo: gentil, moto azul.
 *
 *  PERSONAGENS
 *    Ren, Kaito, Victor, Ryuji, Blake, Takeo, Tio do Kaito, Serena (só mensagem/comentário).
 *    Ren, Victor e Tio do Kaito aparecem com imagem (quem: "ren" / "victor" / "tio_kaito").
 *
 *  CENÁRIOS
 *    quarto-sn · cozinha · sala-sn · frente-casa-sn · oficina · dojo · garagem-takeo · rua-padaria ·
 *    loja-lamen · cozinha-sn-noite · quarto-sn-noite · sala-sn-noite. Fim de semana: roupa "fora".
 *
 */
Roteiro.registrar("capitulo53", {
  inicio: "c1_01",
  cenas: {

    /* =================== CENA 1 — ACORDAR =================== */
    c1_01: { roupa: "fora", tipo: "narracao", cenario: "quarto-sn", transicao: "tempo", legenda: "Sábado, 8h — Cena 1", sprite: null, texto: "Eu acordo com a luz atrás da cortina e a boca seca. Sábado. Sem escola. Eu fico deitada, enrolada no cobertor, decidindo se levanto ou se finjo que o mundo não existe por mais uma hora.", proxima: "c1_02" },
    c1_02: { caminhos: [
      { flag: "Amanha_faco_eu", proxima: "c1_f01" },
      { flag: "Troca_Ren", proxima: "c1_t01" }
    ], proxima: "c1_n01" },

    // --- ela prometeu cozinhar ---
    c1_f01: { tipo: "narracao", texto: "Da sala, uma voz, baixa, através da porta.", proxima: "c1_f02" },
    c1_f02: { quem: "ren", texto: "Você falou que hoje era você.", proxima: "c1_f03" },
    c1_f03: { quem: "eu", texto: "...Bom dia pra você também, Ren.", proxima: "c1_f04" },
    c1_f04: { quem: "ren", texto: "Bom dia. Você falou que hoje era você.", proxima: "c1_f05" },
    c1_f05: { quem: "eu", texto: "Eu acabei de abrir o olho. Deixa eu pelo menos lavar a cara.", proxima: "c1_f06" },
    c1_f06: { quem: "ren", texto: "Eu estou com fome desde as seis. E a sua mãe falou que eu não chego perto do fogão.", proxima: "c1_f07" },
    c1_f07: { sprite: "ren", cenario: "cozinha", tipo: "narracao", texto: "Eu solto um gemido no travesseiro. Ele não insiste. Ele só espera, em silêncio, o que é pior do que insistir. Eu levanto. Lavo a cara. Coloco a frigideira no fogo, alto, do jeito que eu sempre faço. Ele aparece no batente da porta, com o pano de prato no ombro.", proxima: "c1_f08" },
    c1_f08: { quem: "ren", texto: "O fogo está alto.", proxima: "c1_f09" },
    c1_f09: { quem: "eu", texto: "Fogo alto é mais rápido.", proxima: "c1_f10" },
    c1_f10: { quem: "ren", texto: "Por isso o teto.", proxima: "c1_f11" },
    c1_f11: { tipo: "narracao", texto: "O ovo gruda. A borda queima. Eu coloco no prato dele e sento na frente, de braços cruzados. Ele prova. Mastiga muito devagar.", proxima: "c1_f12" },
    c1_f12: { quem: "ren", texto: "Está salgado.", proxima: "c1_f13" },
    c1_f13: { tipo: "narracao", texto: "E come tudo, até a parte queimada. Quando termina, empurra o prato vazio na minha direção com um dedo. Eu entendo que isso é um elogio.", proxima: "c1_20" },

    // --- ele ensina ---
    c1_t01: { tipo: "narracao", texto: "Da cozinha, uma voz.", proxima: "c1_t02" },
    c1_t02: { quem: "ren", texto: "Acordou? Vem. Hoje você faz o ovo.", proxima: "c1_t03" },
    c1_t03: { quem: "eu", texto: "Oxi. Calma aí. Eu acabei de acordar. Deixa eu lavar a cara.", proxima: "c1_t04" },
    c1_t04: { quem: "ren", texto: "O ovo não espera.", proxima: "c1_t05" },
    c1_t05: { quem: "eu", texto: "O ovo está na geladeira, Ren. Ele espera, sim.", proxima: "c1_t06" },
    c1_t06: { tipo: "narracao", texto: "Silêncio. Um silêncio de quem está pensando se eu tenho razão.", proxima: "c1_t07" },
    c1_t07: { quem: "ren", texto: "...Lava a cara. Rápido.", proxima: "c1_t08" },
    c1_t08: { sprite: "ren", cenario: "cozinha", tipo: "narracao", texto: "Na cozinha, ele está sentado, com dois ovos alinhados na mesa. Ele não levanta. Fala, e eu faço.", proxima: "c1_t09" },
    c1_t09: { quem: "ren", texto: "Fogo baixo. Mais baixo. ...Agora espera.", proxima: "c1_t10" },
    c1_t10: { quem: "eu", texto: "Esperar o quê? Não está acontecendo nada.", proxima: "c1_t11" },
    c1_t11: { quem: "ren", texto: "É isso que tem que acontecer. Nada. Por um tempo.", proxima: "c1_t12" },
    c1_t12: { tipo: "narracao", texto: "Quando ele fala “agora”, eu mexo. O ovo fica amarelo, macio, sem nenhuma borda queimada. Eu fico olhando para a frigideira como se ela tivesse feito um truque.", proxima: "c1_t13" },
    c1_t13: { quem: "ren", texto: "Viu. Não precisa de força.", proxima: "c1_t14" },
    c1_t14: { tipo: "pensamento", texto: "Ele não sabe da minha força. Mesmo assim, é a frase mais certa que alguém me disse esse mês.", proxima: "c1_20" },

    // --- nenhum dos dois ---
    c1_n01: { sprite: "ren", cenario: "sala-sn", tipo: "narracao", texto: "Eu levanto devagar e vou até a sala. O Ren está acordado no sofá, de olho aberto, como quem está acordado faz tempo.", proxima: "c1_n02" },
    c1_n02: { quem: "eu", texto: "Você dormiu?", proxima: "c1_n03" },
    c1_n03: { quem: "ren", texto: "Um pouco.", proxima: "c1_n04" },
    c1_n04: { quem: "eu", texto: "Quanto é um pouco?", proxima: "c1_n05" },
    c1_n05: { quem: "ren", texto: "Menos que você. Você ronca.", proxima: "c1_n06" },
    c1_n06: { quem: "eu", texto: "Eu NÃO ronco.", proxima: "c1_n07" },
    c1_n07: { quem: "ren", texto: "Pouco. Baixo. Parece um gato.", proxima: "c1_20" },

    // (todas as opções continuam aqui)
    c1_20: { tipo: "narracao", transicao: "tempo", legenda: "9h", texto: "O celular vibra em cima da mesa. Uma palavra só.", proxima: "c1_21" },
    c1_21: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Embaixo.", proxima: "c2_01" },

    /* =================== CENA 2 — O LÁMEN =================== */
    c2_01: { tipo: "narracao", cenario: "frente-casa-sn", transicao: "tempo", legenda: "9h05 — Cena 2", sprite: "kaito", texto: "Lá embaixo, o sábado ainda está acordando. O Kaito está encostado na moto, segurando um pote embrulhado num pano de prato listrado, amarrado com um nó em cima. Ainda sai vapor pelo canto.", proxima: "c2_02" },
    c2_02: { quem: "kaito", texto: "O tio mandou. Ele falou que se esfriasse a culpa era minha.", proxima: "c2_03" },
    c2_03: { tipo: "narracao", texto: "Eu pego o pote. Está quente. Ele está com olheira de quem fechou a loja à uma da manhã.", proxima: "c2_04" },
    c2_04: { caminhos: [
      { flag: "Contou_Kaito_Ren", proxima: "c2_k01" },
      { flag: "Contou_depois", proxima: "c2_k01" },
      { flag: "Conta_amanha", proxima: "c2_k01" },
      { flag: "Avisou_Kaito_lan", proxima: "c2_k01" }
    ], proxima: "c2_n01" },

    // --- o Kaito sabe do Ren ---
    c2_k01: { quem: "kaito", texto: "Ele está bem?", proxima: "c2_k02" },
    c2_k02: { quem: "eu", texto: "Ele fez ovo ontem. Hoje ele me mandou fazer. Está bem.", proxima: "c2_esc1" },

    // ▶ ESCOLHA 1 — Subir?
    c2_esc1: { escolhas: [
      { texto: "A. “Sobe. Toma café com a gente. Tem lámen pra três.”", proxima: "c2_ka1", pontos: { kaito: 3 }, flags: ["Kaito_subiu"] },
      { texto: "B. “Obrigada. Fala pro tio que eu agradeço.”", proxima: "c2_kb1", pontos: { kaito: 1 }, flags: [] },
      { texto: "C. “Você dormiu quanto? Vai pra casa dormir, Kaito.”", proxima: "c2_kc1", pontos: { kaito: 2 }, flags: ["Manda_dormir"] }
    ]},
    c2_ka1: { quem: "kaito", texto: "...Ele está lá.", proxima: "c2_ka2" },
    c2_ka2: { quem: "eu", texto: "Está. No sofá. Ele não morde. Ele mal consegue levantar.", proxima: "c2_ka3" },
    c2_ka3: { quem: "kaito", texto: "Cinco minutos. Eu abro a loja às dez.", proxima: "c2_ka4" },
    c2_ka4: { sprite: "ren", cenario: "sala-sn", tipo: "narracao", texto: "Lá em cima, o Ren está sentado no sofá, de costas retas, como se tivesse ouvido a moto e se preparado. Os dois se olham. O Kaito na porta, com o capacete na mão. O Ren, com a mão na costela. Ninguém fala.", proxima: "c2_ka5" },
    c2_ka5: { quem: "kaito", texto: "...Bom dia.", proxima: "c2_ka6" },
    c2_ka6: { quem: "ren", texto: "...Bom dia.", proxima: "c2_ka7" },
    c2_ka7: { cenario: "cozinha", tipo: "narracao", texto: "Eu divido o lámen em três tigelas. O Kaito come de pé, encostado na pia. O Ren olha para a tigela antes de olhar para qualquer um.", proxima: "c2_ka8" },
    c2_ka8: { quem: "ren", texto: "Quanto eu devo?", proxima: "c2_ka9" },
    c2_ka9: { quem: "kaito", texto: "Nada. O meu tio quer que você coma. É só isso que ele quer de qualquer pessoa.", proxima: "c2_ka10" },
    c2_ka10: { quem: "ren", texto: "O tio da loja que eu...", proxima: "c2_ka11" },
    c2_ka11: { quem: "kaito", texto: "Ele sabe quem você é. Ele colocou ovo a mais mesmo assim. Come.", proxima: "c2_ka12" },
    c2_ka12: { tipo: "narracao", texto: "O Ren come. Devagar, até o caldo. O Kaito lava a própria tigela sem ninguém pedir. Na porta, ele vira para mim.", proxima: "c2_ka13" },
    c2_ka13: { quem: "kaito", texto: "Ele não é o que eu achava. Eu ainda não gosto dele. Mas ele não é o que eu achava.", proxima: "c3_01" },
    c2_kb1: { quem: "kaito", texto: "Ele vai falar que não precisa agradecer. Depois vai contar pra todos os clientes.", proxima: "c3_01" },
    c2_kc1: { quem: "kaito", texto: "Eu durmo depois do almoço. Se o tio deixar. Ele nunca deixa.", proxima: "c3_01" },

    // --- o Kaito não sabe do Ren ---
    c2_n01: { quem: "kaito", texto: "Você está com cara de quem não dormiu.", proxima: "c2_n02" },
    c2_n02: { quem: "eu", texto: "Eu fui na lan ontem. Até meia-noite.", proxima: "c2_n03" },
    c2_n03: { quem: "kaito", texto: "Sozinha?", proxima: "c2_nesc" },

    // ▶ ESCOLHA 1 — Contar?
    c2_nesc: { escolhas: [
      { texto: "A. Contar tudo. “Não. Com o Ren. Ele está no meu sofá faz uns dias.”", proxima: "c2_na1", pontos: { kaito: 3 }, flags: ["Contou_hoje"] },
      { texto: "B. “Com um amigo.”", proxima: "c2_nb1", pontos: { kaito: 1 }, flags: ["Um_amigo"] },
      { texto: "C. “Sozinha.”", proxima: "c2_nc1", pontos: {}, flags: ["Mentiu_sozinha"] }
    ]},
    c2_na1: { tipo: "narracao", texto: "Ele não muda a cara. Mas para de piscar. Tira o capacete do guidão, coloca de volta. Tira de novo.", proxima: "c2_na2" },
    c2_na2: { quem: "kaito", texto: "Machucado?", proxima: "c2_na3" },
    c2_na3: { quem: "eu", texto: "Costela. Olho roxo. Ele pediu pra eu não contar pra ninguém.", proxima: "c2_na4" },
    c2_na4: { quem: "kaito", texto: "...Então eu não sou ninguém. Tá. Fica entre a gente. Mas da próxima vez que sair de noite com ele, liga.", proxima: "c3_01" },
    c2_nb1: { tipo: "narracao", texto: "Ele me olha por um tempo. Não pergunta qual amigo.", proxima: "c2_nb2" },
    c2_nb2: { quem: "kaito", texto: "Da próxima vez, liga. Pra eu saber que voltou.", proxima: "c3_01" },
    c2_nc1: { tipo: "narracao", texto: "Ele me olha por um tempo longo. Eu sei que ele não acredita. Ele também sabe que eu sei.", proxima: "c2_nc2" },
    c2_nc2: { quem: "kaito", texto: "Tá. Sozinha. ...Liga da próxima vez.", proxima: "c3_01" },

    /* =================== CENA 3 — A TARDE (onde ir?) =================== */
    c3_01: { tipo: "narracao", cenario: "sala-sn", transicao: "tempo", legenda: "13h — Cena 3", sprite: "ren", texto: "Depois do almoço, eu fico parada no meio da sala, com o celular na mão. Sábado. A tarde inteira livre. Tem convite de todo lado.", proxima: "c3_02" },
    c3_02: { tipo: "narracao", texto: "O Victor vai estar na oficina com uma moto de cliente que ninguém descobre o barulho. O Blake tem treino aberto no dojô às três. O Takeo vai ligar o motor da moto azul pela primeira vez desde o braço. O Ryuji mandou uma mensagem que só dizia “socorro. carta. diretor.” E a loja do tio do Kaito enche no sábado à tarde.", proxima: "c3_03" },
    c3_03: { quem: "ren", texto: "Vai. Eu fico bem. Eu tenho o tutorial do cavaleiro.", proxima: "c3_esc2" },

    // ▶ ESCOLHA 2 — Onde passar a tarde
    c3_esc2: { sugerir: true, escolhas: [
      { texto: "A. Ir na oficina do Victor.", proxima: "c4_v01", personagem: "victor", pontos: { victor: 3 }, flags: ["Tarde_Victor"] },
      { texto: "B. Ir no treino aberto do Blake.", proxima: "c4_b01", personagem: "blake", pontos: { blake: 3 }, flags: ["Tarde_Blake"] },
      { texto: "C. Ir ver o Takeo ligar a moto.", proxima: "c4_t01", personagem: "takeo", pontos: { takeo: 3 }, flags: ["Tarde_Takeo"] },
      { texto: "D. Responder o “socorro” do Ryuji.", proxima: "c4_r01", personagem: "ryuji", pontos: { ryuji: 3 }, flags: ["Tarde_Ryuji"] },
      { texto: "E. Ir ajudar na loja do tio do Kaito.", proxima: "c4_k01", personagem: "kaito", pontos: { kaito: 3 }, flags: ["Tarde_Kaito"] },
      { texto: "F. Ficar em casa com o Ren.", proxima: "c4_ren01", pontos: {}, flags: ["Tarde_Ren"] }
    ]},

    // ---------- Victor: a oficina ----------
    c4_v01: { tipo: "narracao", cenario: "oficina", transicao: "tempo", legenda: "14h — Oficina", sprite: "victor", texto: "A oficina da mãe do Victor tem cheiro de óleo e de rádio velho tocando baixinho. A placa azul que eu pintei está lá em cima, um pouco torta no final. O Victor está deitado no chão, embaixo de uma moto vermelha, só com as pernas de fora.", proxima: "c4_v02" },
    c4_v02: { quem: "victor", texto: "Você veio.", proxima: "c4_v03" },
    c4_v03: { quem: "eu", texto: "Você falou que a porta ficava aberta.", proxima: "c4_v04" },
    c4_v04: { quem: "victor", texto: "Eu falo isso pra todo mundo. Ninguém vem.", proxima: "c4_v05" },
    c4_v05: { tipo: "narracao", texto: "Ele sai de baixo da moto, com graxa na bochecha, e liga o motor. Um ronco. E, no meio do ronco, um estalo pequeno, irregular, quase escondido.", proxima: "c4_v06" },
    c4_v06: { quem: "victor", texto: "Ouviu?", proxima: "c4_vesc" },
    c4_vesc: { escolhas: [
      { texto: "A. Fechar os olhos e escutar de verdade. “Vem lá de trás. Do lado esquerdo.”", proxima: "c4_va1", pontos: { victor: 3 }, flags: ["Achou_barulho"] },
      { texto: "B. “Eu não ouço nada além de moto.”", proxima: "c4_vb1", pontos: { victor: 1 }, flags: [] },
      { texto: "C. “Você tem graxa na cara.”", proxima: "c4_vc1", pontos: { victor: 2 }, flags: ["Graxa_Victor"] }
    ]},
    c4_va1: { tipo: "narracao", texto: "Ele me olha. Desliga o motor. Vai até o lado esquerdo, lá atrás, e passa a mão por baixo do para-lama. Volta com um parafuso solto entre os dedos.", proxima: "c4_va2" },
    c4_va2: { quem: "victor", texto: "...Três dias. Três dias eu procurei isso. Você achou em dez segundos.", proxima: "c4_va3" },
    c4_va3: { quem: "eu", texto: "Eu escutei. Você mesmo falou que pouca gente escuta.", proxima: "c4_va4" },
    c4_va4: { quem: "victor", texto: "Eu não vou contar pra ninguém que você achou. Vou dizer que fui eu. Você vai deixar.", proxima: "c4_v10" },
    c4_vb1: { quem: "victor", texto: "Normal. Demora. Senta. Me passa a chave dez. A que está com fita vermelha.", proxima: "c4_v10" },
    c4_vc1: { quem: "victor", texto: "Eu sei. Eu deixo. Cliente confia mais em mecânico sujo.", proxima: "c4_v10" },
    c4_v10: { tipo: "narracao", texto: "A tarde passa assim. Ele trabalhando, eu passando ferramenta, o rádio tocando música velha. Ele fala pouco. Quando fala, é exato.", proxima: "c4_v11" },
    c4_v11: { caminhos: [
      { flag: "Distraiu_Victor", proxima: "c4_v12" },
      { flag: "Primo_gripado", proxima: "c4_v12" },
      { flag: "Deixou_ver", proxima: "c4_v12" }
    ], proxima: "c4_v14" },
    c4_v12: { quem: "victor", texto: "O cara de ontem. Na lan. Ele está melhor?", proxima: "c4_v13" },
    c4_v13: { tipo: "narracao", texto: "Eu paro com a chave na mão. Ele não olha para mim. Continua apertando um parafuso, como se tivesse perguntado do tempo.", proxima: "c4_v13b" },
    c4_v13b: { quem: "victor", texto: "Não precisa falar quem é. Eu só perguntei se ele está melhor.", proxima: "c4_v13c" },
    c4_v13c: { quem: "eu", texto: "...Está. Um pouco.", proxima: "c4_v13d" },
    c4_v13d: { quem: "victor", texto: "Bom.", proxima: "c4_v14" },
    c4_v14: { tipo: "narracao", texto: "Quando eu vou embora, ele está de novo embaixo da moto. Só as pernas de fora. Ele levanta a mão, sem sair, e dá tchau assim.", proxima: "c5_01" },

    // ---------- Blake: o dojô ----------
    c4_b01: { tipo: "narracao", cenario: "dojo", transicao: "tempo", legenda: "15h — Dojô", sprite: "blake", texto: "O dojô fica em cima de uma padaria, no fim da avenida. Tatame verde, janela aberta, cheiro de pão subindo pela escada. Tem oito pessoas, quase todas do primeiro ano. E o Blake, no meio, descalço, sério, com a faixa amarrada.", proxima: "c4_b02" },
    c4_b02: { quem: "blake", texto: "Você veio. Tira o sapato. Pisa só no tatame.", proxima: "c4_b03" },
    c4_b03: { tipo: "narracao", texto: "Ele ensina a cair. Uma vez, duas, dez. O braço bate primeiro, o corpo rola, a cabeça não encosta. Eu caio certo na primeira vez. O tatame faz um barulho que não devia fazer. O Blake olha para o tatame. Para mim.", proxima: "c4_b04" },
    c4_b04: { quem: "blake", texto: "Mais leve. O tatame é novo.", proxima: "c4_b05" },
    c4_b05: { tipo: "narracao", texto: "No fim do treino, ele chama alguém para fazer dupla de demonstração. Ninguém levanta a mão. Ele olha para mim.", proxima: "c4_besc" },
    c4_besc: { escolhas: [
      { texto: "A. Levantar. “Eu faço.”", proxima: "c4_ba1", pontos: { blake: 3 }, flags: ["Dupla_Blake"] },
      { texto: "B. “Escolhe um deles. Eles vieram pra aprender.”", proxima: "c4_bb1", pontos: { blake: 2 }, flags: ["Escolhe_eles"] },
      { texto: "C. “Se eu derrubar você na frente deles, você não vai gostar.”", proxima: "c4_bc1", pontos: { blake: 2 }, flags: ["Derrubar_Blake"] }
    ]},
    c4_ba1: { tipo: "narracao", texto: "Ele segura a minha manga. Eu seguro a dele. Ele me mostra a entrada, devagar, para todo mundo ver. Eu deixo ele me derrubar. Eu caio certo, leve, do jeito que ele ensinou. Quando eu levanto, ele faz que sim uma vez.", proxima: "c4_ba2" },
    c4_ba2: { quem: "blake", texto: "Você deixou. Eu senti. ...Obrigado por deixar.", proxima: "c4_b10" },
    c4_bb1: { tipo: "narracao", texto: "Ele olha para mim. Depois escolhe um menino do primeiro ano, o menor, que levanta tremendo. Ele derruba o menino devagar, com tanto cuidado que parece que está colocando ele no chão.", proxima: "c4_bb2" },
    c4_bb2: { quem: "blake", texto: "Viu? Você caiu. E levantou. É só isso.", proxima: "c4_b10" },
    c4_bc1: { quem: "blake", texto: "Eu já caí na frente de muita gente. Mas você tem razão. Hoje não.", proxima: "c4_b10" },
    c4_b10: { cenario: "rua-padaria", tipo: "narracao", texto: "Na escada, descendo para a padaria, ele compra dois pães de queijo e me dá um sem perguntar.", proxima: "c4_b11" },
    c4_b11: { quem: "blake", texto: "Você bateu o braço forte demais de novo. Você sempre bate forte quando está com a cabeça em outro lugar.", proxima: "c5_01" },

    // ---------- Takeo: o motor ----------
    c4_t01: { tipo: "narracao", cenario: "garagem-takeo", transicao: "tempo", legenda: "14h — Garagem do Takeo", sprite: "takeo", texto: "A garagem do Takeo tem cheiro de gasolina e de bolo saindo do forno da cozinha. A moto azul está no meio, sem capa, brilhando. O Takeo está sentado nela, com as duas mãos no guidão, sem ligar.", proxima: "c4_t02" },
    c4_t02: { quem: "takeo", texto: "Você veio. Eu estou sentado aqui faz vinte minutos.", proxima: "c4_t03" },
    c4_t03: { quem: "eu", texto: "Sem ligar?", proxima: "c4_t04" },
    c4_t04: { quem: "takeo", texto: "Sem ligar. A mão fecha no guidão e o braço lembra. Eu solto. Fecho de novo. Lembra de novo.", proxima: "c4_tesc" },
    c4_tesc: { escolhas: [
      { texto: "A. Colocar a mão em cima da dele, no guidão. “Liga. Eu estou aqui.”", proxima: "c4_ta1", pontos: { takeo: 3 }, flags: ["Mao_guidao"] },
      { texto: "B. “Não precisa ser hoje, Takeo.”", proxima: "c4_tb1", pontos: { takeo: 2 }, flags: ["Nao_hoje"] },
      { texto: "C. “Conta até três. No três você liga.”", proxima: "c4_tc1", pontos: { takeo: 2 }, flags: ["Conta_tres"] }
    ]},
    c4_ta1: { tipo: "narracao", texto: "Eu coloco a mão em cima da dele, no guidão, só para ele saber que tem alguém ali. Ele respira fundo. Gira a chave. O motor pega. Ronca. A garagem inteira treme. Ele não solta.", proxima: "c4_t10" },
    c4_tb1: { tipo: "narracao", texto: "Ele fica quieto. Depois balança a cabeça, devagar.", proxima: "c4_tb2" },
    c4_tb2: { quem: "takeo", texto: "Precisa. Se não for hoje, vai ser nunca. Eu me conheço.", proxima: "c4_tb3" },
    c4_tb3: { tipo: "narracao", texto: "Ele gira a chave. O motor pega. Ronca. Ele não solta.", proxima: "c4_t10" },
    c4_tc1: { quem: "eu", texto: "Um. Dois...", proxima: "c4_tc2" },
    c4_tc2: { tipo: "narracao", texto: "No dois, ele liga. Sem esperar o três. O motor pega e ronca, e ele ri de nervoso.", proxima: "c4_tc3" },
    c4_tc3: { quem: "takeo", texto: "Eu não ia aguentar o três.", proxima: "c4_t10" },
    c4_t10: { tipo: "narracao", texto: "Ele deixa o motor ligado um minuto inteiro, de olho fechado, com as duas mãos no guidão. Quando desliga, o braço está tremendo. Mas ele está sorrindo. Da cozinha, uma voz de senhora grita que o bolo saiu.", proxima: "c4_t11" },
    c4_t11: { quem: "takeo", texto: "A minha avó fez bolo pra comemorar. Ela fez antes de eu ligar. Ela sabia que eu ia ligar. Fica pro bolo. Ele vai estar afundado no meio. Ele sempre afunda.", proxima: "c5_01" },

    // ---------- Ryuji: a carta ----------
    c4_r01: { tipo: "narracao", cenario: "rua-padaria", transicao: "tempo", legenda: "14h — Padaria da esquina", sprite: "ryuji", texto: "O Ryuji está na mesa do fundo da padaria, com a Relâmpago estacionada na calçada, uma folha de caderno amassada na frente dele e três canetas mordidas.", proxima: "c4_r02" },
    c4_r02: { quem: "ryuji", texto: "O diretor quer uma carta. Explicando. Por escrito. Eu sei explicar com a mão. Com caneta eu não sei.", proxima: "c4_r03" },
    c4_r03: { tipo: "narracao", texto: "Eu leio o que ele escreveu. Uma linha só: “Ele mereceu.”", proxima: "c4_r04" },
    c4_r04: { quem: "eu", texto: "Ryuji. Você não pode escrever “ele mereceu”.", proxima: "c4_r05" },
    c4_r05: { quem: "ryuji", texto: "Mas ele mereceu.", proxima: "c4_resc" },
    c4_resc: { escolhas: [
      { texto: "A. Escrever junto. “Começa contando o que ele falou da Hana.”", proxima: "c4_ra1", pontos: { ryuji: 3 }, flags: ["Carta_junto"] },
      { texto: "B. “Escreve a verdade. Que você não encostou nele.”", proxima: "c4_rb1", pontos: { ryuji: 2 }, flags: ["Carta_verdade"] },
      { texto: "C. “Deixa eu escrever e você assina.”", proxima: "c4_rc1", pontos: { ryuji: 1 }, flags: ["Carta_eu"] }
    ]},
    c4_ra1: { tipo: "narracao", texto: "A gente escreve junto. Ele fala, eu ajudo a colocar em frase. Quando ele fala da Hana, a voz dele muda. Fica baixa. Ele escreve essa parte sozinho, devagar, com a letra torta, apertando a caneta.", proxima: "c4_ra2" },
    c4_ra2: { quem: "ryuji", texto: "...Ficou bom. Ficou parecendo que eu sou uma pessoa.", proxima: "c4_ra3" },
    c4_ra3: { quem: "eu", texto: "Você é uma pessoa, Ryuji.", proxima: "c4_ra4" },
    c4_ra4: { quem: "ryuji", texto: "Não conta pra ninguém.", proxima: "c4_r10" },
    c4_rb1: { quem: "ryuji", texto: "Ninguém vai acreditar. Eu sou o Ryuji. Ninguém acredita no Ryuji.", proxima: "c4_rb2" },
    c4_rb2: { quem: "eu", texto: "Eu acredito. Escreve.", proxima: "c4_rb3" },
    c4_rb3: { tipo: "narracao", texto: "Ele me olha por um tempo. Depois pega a caneta menos mordida e escreve. Três linhas. Sem nenhum palavrão. É um recorde.", proxima: "c4_r10" },
    c4_rc1: { quem: "ryuji", texto: "Não. O diretor conhece a minha letra. Ela é horrível. Se vier bonita, ele vai saber que não fui eu. ...Mas fica do lado. Me fala as palavras.", proxima: "c4_r10" },
    c4_r10: { tipo: "narracao", texto: "Na saída da padaria, ele dobra a carta em quatro e guarda no bolso de dentro da jaqueta, como quem guarda dinheiro.", proxima: "c4_r11" },
    c4_r11: { quem: "ryuji", texto: "Se a Hana perguntar, eu tava aqui comendo pão. Sozinho. Te devo uma.", proxima: "c5_01" },

    // ---------- Kaito: a loja ----------
    c4_k01: { tipo: "narracao", cenario: "loja-lamen", transicao: "tempo", legenda: "14h — Loja de lámen", sprite: "kaito", texto: "A loja de lámen do tio do Kaito no sábado à tarde é vapor, barulho de panela e cliente esperando na calçada. O tio está no balcão, cantando. O Kaito está na cozinha, de toalha no ombro, com cara de quem não dormiu.", proxima: "c4_k02" },
    c4_k02: { quem: "tio_kaito", texto: "A MENINA DO LÁMEN! Kaito, olha quem veio! Avental! Dá um avental pra ela!", proxima: "c4_k03" },
    c4_k03: { quem: "kaito", texto: "Ela não veio trabalhar, tio.", proxima: "c4_k04" },
    c4_k04: { quem: "eu", texto: "Eu vim trabalhar, sim.", proxima: "c4_k05" },
    c4_k05: { tipo: "narracao", texto: "O Kaito me olha. Depois tira a toalha do próprio ombro e coloca no meu. O tio grita de alegria.", proxima: "c4_kesc" },
    c4_kesc: { escolhas: [
      { texto: "A. Ficar no balcão anotando pedido com o tio.", proxima: "c4_ka1", pontos: { kaito: 2 }, flags: ["Balcao_tio"] },
      { texto: "B. Ficar na cozinha lavando tigela do lado do Kaito.", proxima: "c4_kb1", pontos: { kaito: 3 }, flags: ["Cozinha_Kaito"] },
      { texto: "C. Mandar o Kaito dormir dez minutos e cobrir ele.", proxima: "c4_kc1", pontos: { kaito: 3 }, flags: ["Cobriu_Kaito"] }
    ]},
    c4_ka1: { tipo: "narracao", texto: "O tio me ensina a anotar pedido com abreviação que só ele entende. Eu erro três. Ele canta mais alto para os clientes não perceberem. Da cozinha, eu ouço o Kaito rindo pelo nariz.", proxima: "c4_k10" },
    c4_kb1: { tipo: "narracao", texto: "A gente lava tigela lado a lado, sem falar, com o vapor subindo. Ele lava, eu enxáguo. Em uma hora, a pilha some. Ele olha para a pia vazia como se fosse um milagre.", proxima: "c4_kb2" },
    c4_kb2: { quem: "kaito", texto: "Sábado nunca fica vazio assim. Nunca.", proxima: "c4_k10" },
    c4_kc1: { quem: "eu", texto: "Dorme dez minutos. No banquinho. Eu lavo.", proxima: "c4_kc2" },
    c4_kc2: { quem: "kaito", texto: "Eu não durmo em banquinho.", proxima: "c4_kc3" },
    c4_kc3: { tipo: "narracao", texto: "Dois minutos depois, ele está dormindo no banquinho, encostado na parede, de braço cruzado. O tio passa, vê, olha para mim e coloca o dedo na frente da boca. Ele canta mais baixo o resto da tarde.", proxima: "c4_k10" },
    c4_k10: { quem: "tio_kaito", texto: "Volta sempre, menina! O Kaito fica menos emburrado quando você está aqui!", proxima: "c4_k11" },
    c4_k11: { quem: "kaito", texto: "Tio.", proxima: "c5_01" },

    // ---------- Ren: em casa ----------
    c4_ren01: { tipo: "narracao", cenario: "sala-sn", transicao: "tempo", legenda: "14h — 407", sprite: "ren", texto: "Eu sento no chão da sala, encostada no sofá. O Ren abaixa o celular com o tutorial do cavaleiro e me olha como quem não esperava companhia.", proxima: "c4_ren02" },
    c4_ren02: { quem: "ren", texto: "Você tinha convite de todo mundo.", proxima: "c4_ren03" },
    c4_ren03: { quem: "eu", texto: "Eu sei.", proxima: "c4_ren04" },
    c4_ren04: { quem: "ren", texto: "E ficou aqui.", proxima: "c4_ren05" },
    c4_ren05: { quem: "eu", texto: "Fiquei. Me ensina o cavaleiro. Eu jogo de arqueira. Nunca joguei de cavaleiro.", proxima: "c4_renesc" },
    c4_renesc: { escolhas: [
      { texto: "A. Jogar no celular, um de cada vez, até ele ganhar dela.", proxima: "c4_rena1", pontos: {}, flags: ["Ren_ganhou_dela"] },
      { texto: "B. Perguntar da casa dele. “Quem é a gente da sua casa?”", proxima: "c4_renb1", pontos: {}, flags: ["Casa_Ren"] },
      { texto: "C. Não jogar nada. Ver um filme qualquer na TV, sem som, com legenda.", proxima: "c4_renc1", pontos: {}, flags: ["Filme_Ren"] }
    ]},
    c4_rena1: { tipo: "narracao", texto: "A gente passa o celular de mão em mão a tarde inteira. Ele morre muito. Eu morro pouco. Lá pelas cinco, ele me ganha numa partida. Ele não comemora. Só devolve o celular, muito sério.", proxima: "c4_rena2" },
    c4_rena2: { quem: "ren", texto: "Você deixou.", proxima: "c4_rena3" },
    c4_rena3: { quem: "eu", texto: "Eu não deixei.", proxima: "c4_rena4" },
    c4_rena4: { quem: "ren", texto: "...Então eu ganhei de você. Eu vou lembrar disso.", proxima: "c5_01" },
    c4_renb1: { tipo: "narracao", texto: "Ele fica quieto muito tempo. A TV sem som pisca na cara dele.", proxima: "c4_renb2" },
    c4_renb2: { quem: "ren", texto: "Gente que trabalha pro meu pai. Ele não bate. Ele manda. É diferente. É pior.", proxima: "c4_renb3" },
    c4_renb3: { quem: "eu", texto: "Por quê?", proxima: "c4_renb4" },
    c4_renb4: { quem: "ren", texto: "Porque eu falei não pra ele. Uma vez. Foi a primeira.", proxima: "c4_renb5" },
    c4_renb5: { tipo: "narracao", texto: "Ele não fala mais nada. Eu também não pergunto. Mas a tarde inteira, ele fica sentado mais perto da ponta do sofá onde eu estou encostada.", proxima: "c5_01" },
    c4_renc1: { tipo: "narracao", texto: "Um filme antigo, de detetive, com legenda. Sem som. A gente não sabe o nome. Na metade, ele começa a adivinhar quem é o culpado. Erra. Eu erro também. No fim, era o mordomo.", proxima: "c4_renc2" },
    c4_renc2: { quem: "ren", texto: "Sempre é o mordomo.", proxima: "c4_renc3" },
    c4_renc3: { quem: "eu", texto: "Você falou que era a mulher de chapéu.", proxima: "c4_renc4" },
    c4_renc4: { quem: "ren", texto: "Ela era suspeita. Ninguém usa chapéu sem motivo.", proxima: "c5_01" },

    /* =================== CENA 5 — A NOITE =================== */
    c5_01: { tipo: "narracao", cenario: "cozinha-sn-noite", transicao: "tempo", legenda: "Sábado, 21h — Cena 5", sprite: "ren", texto: "À noite, a casa está quieta. Eu e o Ren na cozinha, com dois copos de leite morno. Lá fora, uma moto passa longe.", proxima: "c5_02" },
    c5_02: { quem: "ren", texto: "Como foi a sua tarde?", proxima: "c5_03" },
    c5_03: { tipo: "narracao", texto: "Ele pergunta como quem não sabe se pode perguntar. É a primeira vez que ele me pergunta alguma coisa sobre mim.", proxima: "c5_04" },
    c5_04: { quem: "eu", texto: "Foi boa. ...Ninguém nunca te pergunta como foi a sua tarde, né?", proxima: "c5_05" },
    c5_05: { quem: "ren", texto: "Não. Por isso eu perguntei. Pra ver como é.", proxima: "c5_06" },
    c5_06: { quem: "eu", texto: "E como é?", proxima: "c5_07" },
    c5_07: { quem: "ren", texto: "...Estranho. Bom. Estranho.", proxima: "c6_01" },

    /* =================== CENA 6 — A FOTO =================== */
    c6_01: { tipo: "narracao", transicao: "tempo", legenda: "22h40 — Cena 6", texto: "O meu celular vibra em cima da mesa. Depois de novo. Depois sem parar.", proxima: "c6_02" },
    c6_02: { tipo: "narracao", texto: "Uma conta nova. Sem foto. Uma publicação só.", proxima: "c6_03" },
    c6_03: { tipo: "narracao", efeito: "eco", texto: "Eu, ontem, de madrugada, embaixo do poste da esquina da padaria. Do meu lado, um garoto de capuz. Tirada de longe, de dentro de um carro, pelo vidro meio aberto. O rosto dele não aparece. Só o capuz, a mão no lado do corpo, e eu olhando para ele.", proxima: "c6_04" },
    c6_04: { quem: "mensagem", rotulo: "Legenda", texto: "a menina do capacete vermelho trocou de garupa? 👀 meia-noite, sexta, sozinha com um encapuzado. quem será?", proxima: "c6_05" },
    c6_05: { tipo: "pensamento", texto: "O carro. Na esquina. O vidro meio aberto. Eu vi e não vi.", proxima: "c6_06" },
    c6_06: { quem: "mensagem", rotulo: "Comentários", texto: "“quem é esse???” · “é alguém do terceiro?” · “é o Victor, aposto” · “o Victor não usa capuz” · “ela não perde tempo hein” · “alguém marca o kaito”", proxima: "c6_07" },
    c6_07: { tipo: "narracao", texto: "Ninguém sabe quem é. Ninguém imagina que é o Ren. O Ren nem existe para essa gente, ele está “gripado”. Mas não importa quem é. Importa que eu estava lá, de madrugada, com alguém. E que todo mundo está olhando.", proxima: "c6_08" },
    c6_08: { sprite: "ren", tipo: "narracao", texto: "Do outro lado da mesa, o Ren olha a tela por cima do meu ombro. A cara dele não muda. Mas a mão volta para a costela.", proxima: "c6_09" },
    c6_09: { quem: "ren", texto: "Fui eu que levantei da cadeira na esquina. Fui eu que parei pra olhar a lan. Se eu não tivesse parado—", proxima: "c6_10" },
    c6_10: { quem: "eu", texto: "Ren. Não.", proxima: "c6_11" },
    c6_11: { tipo: "narracao", texto: "O grupo dos meninos explode.", proxima: "c6_12" },
    c6_12: { quem: "mensagem", rotulo: "Mensagem — Ryuji (grupo dos meninos)", texto: "QUEM É ESSE CARA. SN. QUEM É.", proxima: "c6_13" },
    c6_13: { quem: "mensagem", rotulo: "Mensagem — Blake (grupo dos meninos)", texto: "Ryuji. Calma. É uma conta fake. Igual a da tinta azul.", proxima: "c6_14" },
    c6_14: { quem: "mensagem", rotulo: "Mensagem — Ryuji (grupo dos meninos)", texto: "eu não ligo pra conta. eu ligo pra quem tá do lado dela de madrugada sem a gente saber.", proxima: "c6_15" },
    c6_15: { tipo: "narracao", texto: "O Victor não escreve nada. O Takeo não escreve nada. O “visualizado” dos dois aparece embaixo, um do lado do outro.", proxima: "c6_esc3" },

    // ▶ ESCOLHA 3 — O que fazer
    c6_esc3: { escolhas: [
      { texto: "A. Escrever no grupo. “É um amigo. Ele estava passando mal. Eu levei pra casa.”", proxima: "c6_a01", pontos: {}, flags: ["Amigo_mal"] },
      { texto: "B. Não responder no grupo. Ligar pro Kaito.", proxima: "c6_b01", pontos: { kaito: 2 }, flags: ["Ligou_Kaito_foto"] },
      { texto: "C. Não fazer nada. Desligar o celular. Ela quer que eu reaja.", proxima: "c6_c01", pontos: {}, flags: ["Desligou_foto"] }
    ]},
    c6_a01: { quem: "mensagem", rotulo: "Mensagem — SN (grupo dos meninos)", texto: "é um amigo. ele estava passando mal. eu levei pra casa.", proxima: "c6_a02" },
    c6_a02: { quem: "mensagem", rotulo: "Mensagem — Ryuji (grupo dos meninos)", texto: "que amigo? a gente conhece?", proxima: "c6_a03" },
    c6_a03: { tipo: "narracao", texto: "Eu fico olhando a pergunta. Os três pontinhos do Ryuji aparecem e somem. Aparecem de novo. E então outra mensagem chega antes da minha.", proxima: "c6_20" },
    c6_b01: { tipo: "narracao", texto: "Eu ligo. Ele atende no primeiro toque. Ao fundo, barulho de panela parando.", proxima: "c6_b02" },
    c6_b02: { quem: "kaito", texto: "Eu vi.", proxima: "c6_b03" },
    c6_b03: { quem: "eu", texto: "Kaito, o Ryuji—", proxima: "c6_b04" },
    c6_b04: { quem: "kaito", texto: "Eu sei. Desliga. Deixa comigo.", proxima: "c6_20" },
    c6_c01: { tipo: "narracao", texto: "Eu desligo a tela e viro o celular para baixo. Trinta segundos depois, o meu celular velho, o que o Ren está usando, acende em cima do sofá com a notificação do grupo. Eu ainda estou logada nele. Eu leio de longe.", proxima: "c6_20" },

    // (todas as opções continuam aqui)
    c6_20: { quem: "mensagem", rotulo: "Mensagem — Kaito (grupo dos meninos)", texto: "Era eu.", proxima: "c6_21" },
    c6_21: { tipo: "narracao", texto: "O grupo para. Ninguém digita. Por um minuto inteiro, nada.", proxima: "c6_22" },
    c6_22: { quem: "mensagem", rotulo: "Mensagem — Kaito (grupo dos meninos)", texto: "Eu passei na lan depois de fechar a loja. Ela estava lá. Eu levei ela até a esquina. Estava frio, eu estava de capuz. Fim.", proxima: "c6_23" },
    c6_23: { quem: "mensagem", rotulo: "Mensagem — Ryuji (grupo dos meninos)", texto: "...era você?? por que não falou logo, idiota. eu já tava pegando a chave da Relâmpago.", proxima: "c6_24" },
    c6_24: { quem: "mensagem", rotulo: "Mensagem — Blake (grupo dos meninos)", texto: "Tá. Então é só mais uma conta fake. Ignora.", proxima: "c6_25" },
    c6_25: { tipo: "pensamento", texto: "Ele mentiu. Na frente de todo mundo. Pra me cobrir. Pra cobrir alguém que ele nem sabe se merece.", proxima: "c6_26" },
    c6_26: { caminhos: [
      { flag: "Contou_Kaito_Ren", proxima: "c6_27k" },
      { flag: "Contou_depois", proxima: "c6_27k" },
      { flag: "Conta_amanha", proxima: "c6_27k" },
      { flag: "Avisou_Kaito_lan", proxima: "c6_27k" },
      { flag: "Contou_hoje", proxima: "c6_27k" }
    ], proxima: "c6_27n" },
    c6_27k: { quem: "mensagem", rotulo: "Mensagem — Kaito (só pra SN)", texto: "Fica quieta. Deixa assim. Ele precisa sarar sem ninguém atrás dele.", proxima: "c6_30" },
    c6_27n: { quem: "mensagem", rotulo: "Mensagem — Kaito (só pra SN)", texto: "Eu não sei quem é. Você me conta quando quiser. Até lá, era eu.", proxima: "c6_30" },
    c6_30: { tipo: "narracao", texto: "Eu solto o ar. O Ren, do outro lado da mesa, lê por cima do meu ombro. Fica muito tempo olhando para a palavra “eu”.", proxima: "c6_31" },
    c6_31: { quem: "ren", texto: "Ele mentiu por mim.", proxima: "c6_32" },
    c6_32: { quem: "eu", texto: "Por mim.", proxima: "c6_33" },
    c6_33: { quem: "ren", texto: "...Por nós dois.", proxima: "c6_34" },
    c6_34: { tipo: "narracao", texto: "E aí, embaixo da foto, na conta nova, aparece um comentário. De uma conta que todo mundo conhece. Com laço no avatar.", proxima: "c6_35" },
    c6_35: { quem: "mensagem", rotulo: "Comentário — Serena", texto: "engraçado. eu passei na loja de lámen sexta à meia-noite pra comprar um pote. o Kaito estava lá dentro, lavando panela. 🤍 então quem era?", proxima: "c6_36" },
    c6_36: { tipo: "narracao", efeito: "tremor", texto: "O copo de leite na minha mão racha. Uma linha fina, de cima a baixo. O leite começa a escorrer pela mesa. Eu não solto.", proxima: "c6_37" },
    c6_37: { tipo: "pensamento", texto: "Ela não estava atrás de mim. Ela estava atrás dele. Ela sabia que ele ia mentir. Ela estava esperando.", proxima: "r_cam" },

    /* =================== ROTA — SÁBADO À NOITE =================== */
    r_cam: { caminhos: [
      { flag: "Rota_Kaito", proxima: "rk_01" },
      { flag: "Rota_Takeo", proxima: "rt_01" },
      { flag: "Rota_Blake", proxima: "rb_01" },
      { flag: "Rota_Ryuji", proxima: "rr_01" },
      { flag: "Rota_Victor", proxima: "rv_01" }
    ], proxima: "rk_01" },

    // ---------- Rota Kaito ----------
    rk_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 23h30", sprite: null, texto: "Onze e meia. O Kaito liga. Eu atendo e ninguém fala por um tempo.", proxima: "rk_02" },
    rk_02: { quem: "kaito", texto: "Ela viu o post antes de todo mundo. Ela estava esperando eu escrever.", proxima: "rk_esc" },
    rk_esc: { escolhas: [
      { texto: "A. “Você não devia ter mentido por mim.”", proxima: "rk_a1", pontos: { kaito: 2 }, flags: ["Nao_devia_mentir"] },
      { texto: "B. “Obrigada, Kaito.”", proxima: "rk_b1", pontos: { kaito: 3 }, flags: ["Obrigada_mentira"] },
      { texto: "C. “O que a gente faz agora?”", proxima: "rk_c1", pontos: { kaito: 3 }, flags: ["Faz_agora"] }
    ]},
    rk_a1: { quem: "kaito", texto: "Eu sei. Eu mentiria de novo.", proxima: "r_fim" },
    rk_b1: { quem: "kaito", texto: "Não agradece ainda. Segunda ainda não chegou.", proxima: "r_fim" },
    rk_c1: { quem: "kaito", texto: "Segunda, seis e cinquenta. Aqui embaixo. A gente pensa no caminho.", proxima: "r_fim" },

    // ---------- Rota Takeo ----------
    rt_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 23h30", sprite: null, texto: "Onze e meia. O Takeo.", proxima: "rt_02" },
    rt_02: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu não acreditei na foto. Nem na resposta do Kaito. Nem no comentário da Serena. Eu só acredito no que você me falar. Quando quiser.", proxima: "rt_esc" },
    rt_esc: { escolhas: [
      { texto: "A. “Obrigada por isso, Takeo.”", proxima: "rt_a1", pontos: { takeo: 3 }, flags: ["Acredita_Takeo"] },
      { texto: "B. “Segunda eu te conto.”", proxima: "rt_b1", pontos: { takeo: 3 }, flags: ["Conta_segunda_Takeo"] },
      { texto: "C. “Você ligou a moto hoje?”", proxima: "rt_c1", pontos: { takeo: 2 }, flags: ["Ligou_moto"] }
    ]},
    rt_a1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Não precisa agradecer. É o mínimo.", proxima: "r_fim" },
    rt_b1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Segunda. Eu chego de moto. Devagar. Mas chego.", proxima: "r_fim" },
    rt_c1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Liguei. Ela ronca bonito. Segunda você vai ouvir.", proxima: "r_fim" },

    // ---------- Rota Blake ----------
    rb_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 23h30", sprite: null, texto: "Onze e meia. O Blake.", proxima: "rb_02" },
    rb_02: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Não era o Kaito. Eu conheço o capuz dele. Eu não vou falar nada no grupo. Mas segunda eu quero saber de você.", proxima: "rb_esc" },
    rb_esc: { escolhas: [
      { texto: "A. “Segunda eu te conto.”", proxima: "rb_a1", pontos: { blake: 3 }, flags: ["Conta_segunda_Blake"] },
      { texto: "B. “Confia em mim mais um pouco.”", proxima: "rb_b1", pontos: { blake: 2 }, flags: ["Confia_mais_Blake"] },
      { texto: "C. “Você vai contar pro Ryuji?”", proxima: "rb_c1", pontos: { blake: 2 }, flags: ["Conta_Ryuji_Blake"] }
    ]},
    rb_a1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Segunda. Antes da primeira aula. No banco.", proxima: "r_fim" },
    rb_b1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Mais um pouco. Depois eu pergunto direito.", proxima: "r_fim" },
    rb_c1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Não. O Ryuji não sabe segurar nada. Nem bandeja.", proxima: "r_fim" },

    // ---------- Rota Ryuji ----------
    rr_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 23h30", sprite: null, texto: "Onze e meia. O Ryuji, só pra mim.", proxima: "rr_02" },
    rr_02: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "eu li o comentário da Serena. se não era o Kaito, quem era? eu não vou brigar. eu juro. eu só quero saber se você tá segura.", proxima: "rr_esc" },
    rr_esc: { escolhas: [
      { texto: "A. “Eu estou segura, Ryuji.”", proxima: "rr_a1", pontos: { ryuji: 3 }, flags: ["Segura_Ryuji"] },
      { texto: "B. “É alguém que precisava de ajuda.”", proxima: "rr_b1", pontos: { ryuji: 2 }, flags: ["Precisava_ajuda"] },
      { texto: "C. “A Serena mente, Ryuji.”", proxima: "rr_c1", pontos: { ryuji: 2 }, flags: ["Serena_mente"] }
    ]},
    rr_a1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "tá. eu acredito. mas se alguém encostar em você, eu sei onde você mora. não pra mim. pra eles.", proxima: "r_fim" },
    rr_b1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "você ajuda todo mundo. um dia alguém vai ter que te ajudar. eu me inscrevo.", proxima: "r_fim" },
    rr_c1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "eu sei. por isso eu tô perguntando pra você e não pra ela.", proxima: "r_fim" },

    // ---------- Rota Victor ----------
    rv_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 23h30", sprite: null, texto: "Onze e meia. O Victor, que quase nunca manda mensagem.", proxima: "rv_02" },
    rv_02: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Eu sei quem era. Eu não vou falar. Nem pra você. Só queria que você soubesse que eu sei e que eu não vou falar.", proxima: "rv_esc" },
    rv_esc: { escolhas: [
      { texto: "A. “Obrigada, Victor.”", proxima: "rv_a1", pontos: { victor: 3 }, flags: ["Obrigada_Victor_53"] },
      { texto: "B. “Como você sabe?”", proxima: "rv_b1", pontos: { victor: 2 }, flags: ["Como_sabe_Victor"] },
      { texto: "C. “E a Serena? Ela sabe?”", proxima: "rv_c1", pontos: { victor: 2 }, flags: ["Serena_sabe"] }
    ]},
    rv_a1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Não agradece. Eu só não falo. É o que eu sei fazer melhor.", proxima: "r_fim" },
    rv_b1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "O jeito de segurar a costela. Eu vi ontem. Hoje eu vi de novo, na foto.", proxima: "r_fim" },
    rv_c1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Ela não sabe quem é. Ela só sabe quem não é. Por enquanto, isso basta pra ela.", proxima: "r_fim" },

    /* =================== FIM =================== */
    r_fim: { tipo: "narracao", cenario: "sala-sn-noite", transicao: "tempo", legenda: "Domingo, 0h30", sprite: null, texto: "Meia-noite e meia. O post sumiu às onze e quarenta. O comentário da Serena foi junto. Mas alguém tirou print antes. O print, não some.", proxima: "f_02" },
    f_02: { tipo: "pensamento", texto: "Ela não queria saber quem era o garoto de capuz. Ela queria pegar o Kaito mentindo. E pegou.", proxima: "f_03" },
    f_03: { tipo: "pensamento", texto: "Segunda, a escola inteira vai ter lido. E o Kaito vai chegar às seis e cinquenta como se nada tivesse acontecido. Ele sempre chega.", proxima: "ep_fim" },

    // Fim do Capítulo 53
    ep_fim: { fim: "capitulo53" }
  }
});

/*
 * GANCHOS PARA O CAPÍTULO 54 (anotações do roteiro)
 *  • MANHÃ: (Amanha_faco_eu: ela queimou o ovo, "Está salgado." / Troca_Ren: "Não precisa de força." / nenhum: "Você ronca.").
 *  • LÁMEN: o Kaito trouxe o pote do tio. Se sabia do Ren: Kaito_subiu (Kaito e Ren no mesmo cômodo: "Ele não é o que eu achava.")
 *    Se não sabia: Contou_hoje / Um_amigo / Mentiu_sozinha.
 *  • A TARDE (escolha livre): Victor na oficina (Achou_barulho: ela achou o parafuso; ele perguntou se "o cara de ontem" está melhor) ·
 *    Blake no dojô (Dupla_Blake: "Obrigado por deixar.") · Takeo ligou a moto azul (bolo da avó) · Ryuji e a carta pro diretor
 *    ("Ficou parecendo que eu sou uma pessoa.") · Loja de lámen com o Kaito e o tio (Cobriu_Kaito: ele dormiu no banquinho) ·
 *    Tarde com o Ren (Ren_ganhou_dela / Casa_Ren: "Gente que trabalha pro meu pai. Eu falei não pra ele." / Filme_Ren).
 *  • NOITE: o Ren pergunta "Como foi a sua tarde?" pela primeira vez.
 *  • A FOTO (22h40): conta fake, SN de madrugada com um encapuzado na esquina da padaria. NINGUÉM SABE QUE É O REN.
 *    (Amigo_mal / Ligou_Kaito_foto / Desligou_foto). O KAITO NO GRUPO: "Era eu." — passou na lan depois da loja, de capuz.
 *    O Ryuji se acalma. O Blake manda ignorar.
 *    A SERENA COMENTA: "eu passei na loja de lámen sexta à meia-noite. o Kaito estava lá dentro, lavando panela. 🤍 então quem era?"
 *    O copo de leite racha na mão da SN. "Ela não estava atrás de mim. Ela estava atrás dele."
 *  • ROTAS: Blake sabe que não era o Kaito ("eu conheço o capuz dele") · Victor sabe quem era e não vai falar ·
 *    Ryuji só quer saber se ela está segura · Takeo só acredita no que ela falar · Kaito: "Segunda, seis e cinquenta."
 *  • → NO 54: segunda-feira. A escola inteira leu o comentário da Serena. O Kaito foi pego mentindo.
 *
 * ESCOLHAS DO CAPÍTULO
 *  1 O lámen (subir / contar) · 2 A tarde (6 opções, cada uma com escolha interna) · 3 A foto · Rota
 *
 * FLAGS NOVAS
 *  Kaito_subiu · Manda_dormir · Contou_hoje · Um_amigo · Mentiu_sozinha
 *  Tarde_Victor · Tarde_Blake · Tarde_Takeo · Tarde_Ryuji · Tarde_Kaito · Tarde_Ren
 *  Achou_barulho · Graxa_Victor · Dupla_Blake · Escolhe_eles · Derrubar_Blake · Mao_guidao · Nao_hoje · Conta_tres
 *  Carta_junto · Carta_verdade · Carta_eu · Balcao_tio · Cozinha_Kaito · Cobriu_Kaito
 *  Ren_ganhou_dela · Casa_Ren · Filme_Ren · Amigo_mal · Ligou_Kaito_foto · Desligou_foto
 *  Nao_devia_mentir · Obrigada_mentira · Faz_agora · Acredita_Takeo · Conta_segunda_Takeo · Ligou_moto
 *  Conta_segunda_Blake · Confia_mais_Blake · Conta_Ryuji_Blake · Segura_Ryuji · Precisava_ajuda · Serena_mente
 *  Obrigada_Victor_53 · Como_sabe_Victor · Serena_sabe
 */