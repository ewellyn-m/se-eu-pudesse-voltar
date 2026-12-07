/*
 * =====================================================================
 *  CAPÍTULO 50 — 407
 *  Quarta-feira à noite, continuação direta do Capítulo 49.
 * =====================================================================
 *
 *  ROTAS: usa a flag do Cap. 27 (Rota_Kaito · Rota_Takeo · Rota_Blake · Rota_Ryuji · Rota_Victor).
 *    Bloco de rota no fim da noite.
 *
 *  CONTEXTO (Cap. 49)
 *    • O Ren dormindo no sexto andar do prédio abandonado desde sábado. Olho roxo, costelas machucadas. O pai.
 *    • "Não conta pra eles." Os meninos da gangue do Kaito não gostam do Ren. Ninguém sabe.
 *    • O Kaito esperando o "cheguei".
 *
 *  O QUE ACONTECE
 *    • Ela leva o Ren pra casa. Na esquina, vê a moto do Kaito na frente do prédio. Manda o Ren entrar pela PORTA DE TRÁS
 *      (garagem, escada de serviço) e esperar na porta do 407 (o apartamento dela).
 *    • Na frente do prédio, o Kaito. ESCOLHA GRANDE:
 *        A) A VERDADE: conta que é o Ren, o pai, o prédio, a loja do tio ("ele mandou os caras pararem porque eu pedi").
 *           Pede segredo: "Não conta pros meninos." E: "Se quiser, pode ficar hoje também." → o Kaito fica.
 *        B) MENTIR: "Eu estava com a Mio." → o Kaito vai embora.
 *    • No 407: a mãe abre a porta e encontra o Ren. Ela cuida. O Ren fica parado quando vê a mãe dela.
 *      (Se o Kaito ficou: o Kaito e o Ren na mesma sala. "...Obrigado." / "Não foi por você." / "Eu sei.")
 *    • Sofá pro Ren, colchonete pro Kaito (se ficou). "Ninguém entra no quarto dela."
 *    • Jantar: a MÃE viu o vídeo da chuva (a dona Cida do 402) e pergunta da LIVE. Com o Kaito: "Não teve live." / o Ren:
 *      "Teve. Ela cantou Evidências." / "Quem é o poste com capacete?" / "...Sou eu, senhora." Sem o Kaito: o Ren mente pela SN.
 *    • Truco (com o Kaito): o Ren ganha tudo calado; "Vocês parecem irmão brigando por controle remoto." / "Não." (os dois).
 *    • Madrugada (com o Kaito): ÁREA DE SERVIÇO. Ela puxa ele pela manga pra conversar baixo. O Ren ronca igual trator;
 *      o lençol cai no Kaito; os dois riem no chão; "Eu ouço até pensamento." / "Boa noite, poste." / "Boa noite, Evidências."
 *    • Bloco de rota.
 *
 *  FLAGS CRIADAS AQUI (usar depois)
 *    Contou_Kaito_Ren (= o Kaito sabe e dormiu no 407) · Mentiu_Kaito_Ren
 *
 *  REGRAS
 *    • Os meninos (Blake, Ryuji, Victor, Takeo) NÃO sabem. Segredo.
 *    • Sem xadrez no Ren. O Ren não manda mensagem. Fala pouco. Sem narrar roupa. Sem flashback.
 *    • Sem repetir as muletas antigas (o nome do térreo, a fita, a piada da escola).
 *
 *  PERSONAGENS
 *    Ren, Kaito, Mãe, Mio (mensagem), Takeo, Blake, Ryuji, Victor (mensagens / rota).
 *    Sem sprite / rótulo: Ren, Mãe, Porteiro.
 *
 *  CENÁRIOS
 *    beco-mercado (rua) · apartamento (frente do prédio / dentro do 407) · quarto-sn
 *
 *  Crie a entrada "capitulo50" em dados/capitulos.js.
 */
Roteiro.registrar("capitulo50", {
  inicio: "c1_01",
  cenas: {

    /* =================== CENA 1 — DESCER =================== */
    c1_01: { tipo: "narracao", cenario: "predio-abandonado-topo", transicao: "tempo", legenda: "Quarta, 18h50 — Cena 1", sprite: "ren", texto: "O sexto andar está quase escuro. Só a luz da estação lá embaixo, laranja, subindo pelos buracos do concreto. O Ren está sentado no cobertor, com a mochila no colo, olhando para mim. Esperando eu desistir.", proxima: "c1_02" },
    c1_02: { quem: "eu", texto: "Levanta. Você vai dormir na minha casa hoje.", proxima: "c1_03" },
    c1_03: { tipo: "narracao", texto: "Ele não se mexe. O olho bom olhando para mim, o roxo fechado pela metade.", proxima: "c1_04" },
    c1_04: { quem: "ren", texto: "Na sua casa.", proxima: "c1_05" },
    c1_05: { quem: "eu", texto: "Na minha casa. No sofá. Com comida de verdade. E gelo nessa costela. E uma parede de cada lado. Quatro paredes, Ren. Eu contei.", proxima: "c1_06" },
    c1_06: { quem: "ren", texto: "A sua mãe.", proxima: "c1_07" },
    c1_07: { quem: "eu", texto: "A minha mãe dá um jeito. Ela sempre dá.", proxima: "c1_08" },
    c1_08: { tipo: "narracao", texto: "Ele fica muito tempo em silêncio. Lá embaixo, um trem passa. Os trilhos fazem barulho de metal comprido. Quando o barulho acaba, ele fala.", proxima: "c1_09" },
    c1_09: { quem: "ren", texto: "Só hoje.", proxima: "c1_10" },
    c1_10: { quem: "eu", texto: "Só hoje. Amanhã a gente vê.", proxima: "c1_11" },
    c1_11: { tipo: "narracao", texto: "Ele levanta. Devagar. Com a mão nas costelas. A careta escapa e ele não esconde. Eu pego a mochila dele antes que ele pegue. Ele abre a boca para reclamar. Eu olho para ele. Ele fecha a boca.", proxima: "c1_12" },
    c1_12: { tipo: "narracao", texto: "Na escada sem corrimão, ele desce na frente, apoiado na parede. Eu vou atrás, com a mochila e o cobertor dobrado embaixo do braço. Em cada andar, ele para para respirar. Eu não falo nada. Só paro junto.", proxima: "c1_13" },
    c1_13: { cenario: "rua-noite", tipo: "narracao", texto: "Na rua, ele anda devagar. Mancando um pouco do lado direito. Eu ando do lado, a um braço de distância, pronta para segurar se ele tropeçar. Ele não tropeça. Ele não deixaria.", proxima: "c1_14" },
    c1_14: { tipo: "narracao", texto: "Trinta minutos de caminhada que viram cinquenta. A gente não conversa. Uma vez, numa esquina, ele para, encosta num poste e fecha os olhos. Eu espero. Ele abre. Continua.", proxima: "c1_15" },
    c1_15: { tipo: "pensamento", texto: "Ele não reclama. Nem uma vez. Ele deve estar acostumado a doer sem reclamar.", proxima: "c2_01" },

    /* =================== CENA 2 — A ESQUINA =================== */
    c2_01: { cenario: "frente-casa-sn-noite", tipo: "narracao", transicao: "tempo", legenda: "Quarta, 19h45 — Cena 2", sprite: null, texto: "Na esquina da minha rua, eu paro. De repente. O Ren para junto.", proxima: "c2_02" },
    c2_02: { sprite: "kaito", tipo: "narracao", texto: "Na frente do prédio, embaixo do poste, a moto. E o Kaito, sentado nela, de braços cruzados, olhando para a porta do prédio. Com o capacete vermelho pendurado no guidão. Com uma xícara de café do porteiro equilibrada no tanque.", proxima: "c2_03" },
    c2_03: { tipo: "pensamento", texto: "Ele está esperando. Desde as seis e meia. Ele disse que ia esperar e esperou.", proxima: "c2_04" },
    c2_04: { sprite: "ren", tipo: "narracao", texto: "O Ren vê também. O corpo dele muda inteiro. Os ombros sobem. A mão sai das costelas e vai para o bolso. A cara fecha. O Ren de antes, por um segundo, aparece por cima do Ren de agora.", proxima: "c2_05" },
    c2_05: { quem: "ren", texto: "Eu volto pro prédio.", proxima: "c2_06" },
    c2_06: { quem: "eu", texto: "Não volta.", proxima: "c2_07" },
    c2_07: { cenario: "rua-padaria-noite", tipo: "narracao", texto: "Puxo ele para trás da parede da padaria da esquina, fora da luz do poste. Penso rápido.", proxima: "c2_08" },
    c2_08: { quem: "eu", texto: "Escuta. Dá a volta no quarteirão. Na rua de trás, tem o portão da garagem do prédio. Fica sempre meio aberto, o porteiro nunca fecha. Entra por ali. Do lado do depósito do lixo tem uma porta de ferro. Escada de serviço.", proxima: "c2_09" },
    c2_09: { quem: "eu", texto: "Sobe até o quarto andar. Sete. Quatrocentos e sete. Espera na porta. Ninguém usa aquela escada. Ninguém vai te ver.", proxima: "c2_10" },
    c2_10: { quem: "ren", texto: "...407.", proxima: "c2_11" },
    c2_11: { quem: "eu", texto: "407. Se a minha mãe abrir a porta antes de eu chegar, fala que é da escola. Fala que é meu amigo.", proxima: "c2_12" },
    c2_12: { tipo: "narracao", texto: "Ele olha para mim quando eu falo “amigo”. Um segundo. Depois pega a mochila da minha mão, devagar, sem me deixar segurar mais.", proxima: "c2_13" },
    c2_13: { quem: "ren", texto: "E você?", proxima: "c2_14" },
    c2_14: { quem: "eu", texto: "Eu vou pela frente. Ele está esperando eu chegar.", proxima: "c2_15" },
    c2_15: { sprite: null, tipo: "narracao", texto: "O Ren olha por cima do meu ombro, para a moto embaixo do poste. Para o Kaito. Depois para mim. E não fala nada. Vira e vai, mancando, pela calçada escura, até sumir na esquina de trás.", proxima: "c2_16" },
    c2_16: { tipo: "pensamento", texto: "Eu tenho uns dois minutos até ele chegar lá em cima. E eu não sei o que eu vou falar.", proxima: "c3_01" },

    /* =================== CENA 3 — O KAITO =================== */
    c3_01: { tipo: "narracao", cenario: "frente-casa-sn-noite", transicao: "tempo", legenda: "Cena 3", sprite: "kaito", texto: "Saio de trás da padaria e ando até o prédio. Ele me vê antes de eu chegar na luz do poste. Levanta da moto tão rápido que a xícara de café do porteiro cai do tanque e quebra na calçada. Ele nem olha.", proxima: "c3_02" },
    c3_02: { quem: "eu", texto: "Cheguei.", proxima: "c3_03" },
    c3_03: { quem: "kaito", texto: "Eu estou vendo.", proxima: "c3_04" },
    c3_04: { tipo: "narracao", texto: "Ele olha para mim. De cima a baixo. Do jeito que ele nunca olha, rápido, como quem confere se está tudo no lugar. A poeira de cimento no meu cabelo. A ferrugem laranja na palma da minha mão, do vergalhão. Os joelhos sujos de concreto.", proxima: "c3_05" },
    c3_05: { tipo: "narracao", texto: "Ele não pergunta onde eu estava. Ele prometeu. Eu vejo ele segurar a pergunta dentro da boca, com força. Ele pergunta outra coisa.", proxima: "c3_06" },
    c3_06: { quem: "kaito", texto: "Você está machucada?", proxima: "c3_07" },
    c3_07: { quem: "eu", texto: "Não. Eu não.", proxima: "c3_08" },
    c3_08: { tipo: "narracao", texto: "“Eu não.” Ouço a minha própria frase. Ele ouve também. Eu vejo a palavra “eu” entrando nele, e ele entendendo que tem outra pessoa na história.", proxima: "c3_09" },
    c3_09: { quem: "kaito", texto: "...Quem está?", proxima: "c3_10" },
    c3_10: { tipo: "narracao", texto: "Silêncio. O poste zumbe. Lá em cima, em algum lugar da escada de serviço, um menino com as costelas quebradas está subindo devagar até o quarto andar.", proxima: "c3_11" },
    c3_11: { tipo: "pensamento", texto: "Item cinco. Perguntar antes de achar. Ele perguntou. E eu fiz ele prometer que ia escutar antes.", proxima: "c3_12" },
    c3_12: { tipo: "pensamento", texto: "Se eu mentir, eu sou igual a ele na semana da foto. Decidindo sozinha o que o outro pode saber.", proxima: "c3_13" },
    c3_13: { tipo: "pensamento", texto: "Se eu contar, eu quebro a promessa que eu fiz pro Ren. E o Kaito odeia o Ren. Todos eles odeiam.", proxima: "c3_esc1" },

    // ▶ ESCOLHA 1 — A verdade ou a mentira
    c3_esc1: { escolhas: [
      { texto: "A. Contar a verdade. Tudo. E pedir segredo.", proxima: "v_01", pontos: { kaito: 4 }, flags: ["Contou_Kaito_Ren"] },
      { texto: "B. Mentir. “Ninguém. Eu estava com a Mio. Ela caiu de bicicleta.”", proxima: "m_01", pontos: { kaito: 1 }, flags: ["Mentiu_Kaito_Ren"] }
    ]},

    /* ----- A) A VERDADE ----- */
    v_01: { quem: "eu", texto: "O Ren.", proxima: "v_02" },
    v_02: { tipo: "narracao", texto: "A cara dele muda. Não de uma vez. Devagar, como uma nuvem passando na frente do sol. O maxilar fecha. Os ombros sobem. O Kaito de sexta, do posto, aparece por um segundo.", proxima: "v_03" },
    v_03: { quem: "kaito", texto: "O Ren.", proxima: "v_04" },
    v_04: { quem: "eu", texto: "Você prometeu que ia escutar antes. Escuta.", proxima: "v_05" },
    v_05: { tipo: "narracao", texto: "Ele fica parado. Os punhos fechados do lado do corpo. Mas fica. E escuta.", proxima: "v_06" },
    v_06: { quem: "eu", texto: "A loja do seu tio. Os caras na porta. Eles sumiram na sexta. O tio está cantando. Você me perguntou se eu sabia de alguma coisa.", proxima: "v_07" },
    v_07: { quem: "eu", texto: "Eu sabia. Eu pedi pro Ren. Na sexta, depois do ultimato. Eu pedi pra ele parar de atormentar a loja. E ele parou. Ele mandou os caras dele pararem. Sem nada em troca.", proxima: "v_08" },
    v_08: { tipo: "narracao", texto: "O Kaito pisca. Os punhos abrem um pouco.", proxima: "v_09" },
    v_09: { quem: "eu", texto: "E a ordem de ir na loja não era dele. Era do pai dele. E o pai dele não gostou. A marca no rosto, no sábado. Foi o pai. Na segunda, foi pior. Ele não pode ir pra casa. Ele estava dormindo num prédio abandonado, no sexto andar, sem parede, desde sábado. Com as costelas quebradas.", proxima: "v_10" },
    v_10: { quem: "eu", texto: "Por causa da loja do seu tio. Porque eu pedi.", proxima: "v_11" },
    v_11: { tipo: "narracao", texto: "Silêncio. Comprido. O Kaito olha para a calçada. Para os cacos da xícara do porteiro. Para a moto. Para mim. Eu vejo ele fazendo a conta. A mesma conta que ele fez na corrida da educação física, quando falou “ninguém decide ser outra pessoa de graça”.", proxima: "v_12" },
    v_12: { quem: "kaito", texto: "...Ele apanhou do pai. Por causa do tio.", proxima: "v_13" },
    v_13: { quem: "eu", texto: "Por causa do tio.", proxima: "v_14" },
    v_14: { quem: "kaito", texto: "Onde ele está agora?", proxima: "v_15" },
    v_15: { quem: "eu", texto: "Subindo a escada de serviço. Pro 407. Eu mandei ele entrar por trás. Porque eu vi você aqui.", proxima: "v_16" },
    v_16: { tipo: "narracao", texto: "Ele olha para cima. Para o quarto andar. Para a janela da minha sala, com a luz acesa. Ele não fala nada por muito tempo.", proxima: "v_17" },
    v_17: { quem: "eu", texto: "Kaito. Não conta pros meninos. Pra nenhum. Nem pro Blake. Eles não vão entender. Eles vão achar que eu escolhi um lado.", proxima: "v_18" },
    v_18: { quem: "kaito", texto: "Você escolheu um lado?", proxima: "v_19" },
    v_19: { quem: "eu", texto: "Eu escolhi não deixar ninguém dormir num prédio sem parede. Esse é o meu lado.", proxima: "v_20" },
    v_20: { tipo: "narracao", texto: "Ele fecha os olhos. Respira fundo. Abre. E eu vejo, na cara dele, que ele não gosta. Ele não gosta nem um pouco. Ele não gosta do Ren. E vejo também que ele não vai deixar de gostar de mim por causa disso.", proxima: "v_21" },
    v_21: { quem: "kaito", texto: "Eu não conto. Pra ninguém.", proxima: "v_22" },
    v_22: { tipo: "narracao", texto: "Eu solto o ar. E aí, antes de pensar, falo.", proxima: "v_23" },
    v_23: { quem: "eu", texto: "Se quiser... pode ficar hoje também.", proxima: "v_24" },
    v_24: { tipo: "narracao", texto: "Ele olha para mim. Surpreso. Eu também estou surpresa. A frase saiu sozinha. Mas eu não retiro.", proxima: "v_25" },
    v_25: { quem: "kaito", texto: "Na sua casa. Com o Ren.", proxima: "v_26" },
    v_26: { quem: "eu", texto: "Com o Ren. E com a minha mãe. E com o sofá e um colchonete. Você não precisa. Mas você disse que ia ficar a noite inteira aqui embaixo na moto. Lá em cima tem café que não quebra.", proxima: "v_27" },
    v_27: { tipo: "narracao", texto: "Ele quase ri. Olha para os cacos da xícara. Depois olha para a janela do quarto andar. E faz que sim, devagar.", proxima: "v_28" },
    v_28: { quem: "kaito", texto: "Eu fico. Não por ele. Eu quero ver com os meus olhos. Ele, quebrado, numa casa que não é a dele.", proxima: "v_29" },
    v_29: { quem: "eu", texto: "Ele não vai fazer nada, Kaito.", proxima: "v_30" },
    v_30: { quem: "kaito", texto: "Eu sei. Eu acho que eu sei. É por isso que eu vou ficar. Pra ter certeza.", proxima: "v_31" },
    v_31: { tipo: "narracao", texto: "Ele pega o capacete vermelho do guidão. Tranca a moto. Fala alguma coisa com o porteiro, que faz que sim e começa a varrer os cacos da xícara. E entra no prédio comigo, pela frente.", proxima: "c4_01" },

    /* ----- B) A MENTIRA ----- */
    m_01: { quem: "eu", texto: "Ninguém. Eu estava com a Mio. Ela caiu de bicicleta. Na rua de trás da estação. Machucou o joelho. Eu fiquei com ela até a mãe dela chegar.", proxima: "m_02" },
    m_02: { tipo: "narracao", texto: "A mentira sai inteira. Rápida. Com detalhes. Eu fico com medo de como sai fácil.", proxima: "m_03" },
    m_03: { tipo: "narracao", texto: "O Kaito olha para mim. Eu vejo ele olhar para a ferrugem na minha mão. Bicicleta não deixa ferrugem na mão. Ele não fala isso.", proxima: "m_04" },
    m_04: { quem: "kaito", texto: "...Tá. A Mio está bem?", proxima: "m_05" },
    m_05: { quem: "eu", texto: "Está. Só o joelho.", proxima: "m_06" },
    m_06: { quem: "kaito", texto: "Que bom.", proxima: "m_07" },
    m_07: { tipo: "narracao", texto: "Ele pega o capacete vermelho do guidão. Fica olhando para ele, nas mãos. Depois pendura de volta.", proxima: "m_08" },
    m_08: { quem: "kaito", texto: "Eu vou indo, então. Você chegou. Era isso que eu precisava saber.", proxima: "m_09" },
    m_09: { tipo: "narracao", texto: "Ele sobe na moto. Coloca o capacete dele. Antes de ligar, ele vira a cabeça para mim.", proxima: "m_10" },
    m_10: { quem: "kaito", texto: "Amanhã. Seis e cinquenta. Se você quiser.", proxima: "m_11" },
    m_11: { tipo: "narracao", texto: "E vai. Devagar. Fico parada na calçada, olhando a moto virar a esquina. A mesma esquina onde, dois minutos atrás, o Ren sumiu mancando.", proxima: "m_12" },
    m_12: { tipo: "pensamento", texto: "Ele acreditou. Ou fingiu que acreditou. Com o Kaito, agora, eu não sei mais qual dos dois.", proxima: "m_13" },
    m_13: { tipo: "pensamento", texto: "Eu cobrei dele uma semana inteira por não me perguntar. E agora ele perguntou e eu menti.", proxima: "m_14" },
    m_14: { tipo: "narracao", texto: "Entro no prédio. Subo a escada da frente, de dois em dois degraus.", proxima: "c4_01" },

    /* =================== CENA 4 — O 407 =================== */
    c4_01: { tipo: "narracao", cenario: "sala-sn-noite", transicao: "tempo", legenda: "407 — Cena 4", sprite: "ren", texto: "No quarto andar, a porta do 407 está aberta. A luz da sala acesa, saindo pelo corredor. E, na porta, a minha mãe, de avental, com um pano de prato no ombro. E, na frente da minha mãe, de pé, encostado na parede do corredor, com a mochila nas costas, o Ren.", proxima: "c4_02" },
    c4_02: { tipo: "narracao", texto: "A minha mãe está olhando para o rosto dele. Para o olho roxo. Para a boca aberta. Para a mão dele nas costelas. Ela não fala nada. Ela só olha, com a mão parada no batente da porta.", proxima: "c4_03" },
    c4_03: { tipo: "narracao", texto: "E o Ren está olhando para a minha mãe. Parado. Muito parado. Do jeito que ele nunca fica parado. Como se tivesse visto um fantasma. O olho bom arregalado. A boca meio aberta.", proxima: "c4_04" },
    c4_04: { tipo: "pensamento", texto: "Por que ele está olhando assim pra minha mãe?", proxima: "c4_05" },
    c4_05: { sprite: "mae", quem: "mae", texto: "...Filha. Esse menino disse que é da sua escola. Que é seu amigo. Que você mandou ele esperar aqui.", proxima: "c4_06" },
    c4_06: { quem: "eu", texto: "Mandei, mãe. Ele é meu amigo. Ele não pode ir pra casa hoje.", proxima: "c4_07" },
    c4_07: { tipo: "narracao", texto: "A minha mãe olha para mim. Depois para o Ren. Para o olho dele. Ela não pergunta por que ele não pode ir para casa. Ela sabe. Ela olha para aquele olho e sabe, do jeito que as mães sabem.", proxima: "c4_08" },
    c4_08: { quem: "mae", texto: "Entra. Entra, menino. Senta. Não, não senta no chão, senta no sofá. Eu vou pegar gelo. E você vai comer. Você comeu hoje? Não responde. Eu sei que não comeu.", proxima: "c4_09" },
    c4_09: { tipo: "narracao", texto: "O Ren não se mexe. Ele continua olhando para ela. A minha mãe para no meio do caminho da cozinha e olha de volta.", proxima: "c4_10" },
    c4_10: { quem: "mae", texto: "O que foi, menino? Eu tenho cara de quem morde?", proxima: "c4_11" },
    c4_11: { sprite: "ren", quem: "ren", texto: "...Não, senhora. Desculpa.", proxima: "c4_12" },
    c4_12: { tipo: "narracao", texto: "“Senhora.” O Ren falando “senhora”. Ele abaixa a cabeça e entra. Devagar. Senta na ponta do sofá, com a mochila no colo, como quem está numa sala de espera.", proxima: "c4_13" },
    c4_13: { caminhos: [
      { flag: "Contou_Kaito_Ren", proxima: "c4_k01" }
    ], proxima: "c4_20" },

    // ----- Se o Kaito ficou -----
    c4_k01: { tipo: "narracao", sprite: "kaito", texto: "E aí a minha mãe vê o Kaito, atrás de mim, no corredor, com o capacete vermelho na mão.", proxima: "c4_k02" },
    c4_k02: { sprite: "mae", quem: "mae", texto: "O menino da moto! Você também? Hoje é festa? Ninguém me avisou que era festa!", proxima: "c4_k03" },
    c4_k03: { sprite: "kaito", quem: "kaito", texto: "Boa noite, senhora. Desculpa o horário. Eu... ela me convidou. Se a senhora deixar.", proxima: "c4_k04" },
    c4_k04: { tipo: "narracao", texto: "A minha mãe olha para o Kaito. Para o Ren no sofá. Para mim no meio dos dois, com poeira de cimento no cabelo. Ela solta um suspiro comprido de mãe.", proxima: "c4_k05" },
    c4_k05: { sprite: "mae", quem: "mae", texto: "Dois. Dois meninos. Numa quarta-feira. Tá. Tá bom. Entra. Tira o tênis. O sofá é dele, que está machucado. Você fica no colchonete. E ninguém, NINGUÉM, entra no quarto dela. Entendido?", proxima: "c4_k06" },
    c4_k06: { quem: "kaito", texto: "Entendido, senhora.", proxima: "c4_k07" },
    c4_k07: { sprite: "kaito", tipo: "narracao", texto: "O Kaito entra. Tira o tênis. E para no meio da sala. O Ren, no sofá, levanta os olhos. Os dois se olham.", proxima: "c4_k08" },
    c4_k08: { tipo: "narracao", sprite: null, texto: "O ar da sala muda. Eu sinto. A minha mãe sente também, da cozinha, e para de abrir o congelador.", proxima: "c4_k09" },
    c4_k09: { quem: "kaito", sprite: "kaito", texto: "Ren.", proxima: "c4_k10" },
    c4_k10: { sprite: "ren", quem: "ren", texto: "Kaito.", proxima: "c4_k11" },
    c4_k11: { tipo: "narracao", texto: "Silêncio. O Kaito olha para o olho roxo do Ren. Para a mão nas costelas. O Ren olha para o Kaito sem abaixar o olho, do jeito que ele olha para todo mundo. Nenhum dos dois se mexe.", proxima: "c4_k12" },
    c4_k12: { sprite: "kaito", quem: "kaito", texto: "O meu tio está cantando.", proxima: "c4_k13" },
    c4_k13: { sprite: "ren", quem: "ren", texto: "Eu sei. Canta mal.", proxima: "c4_k14" },
    c4_k14: { quem: "kaito", texto: "Canta muito mal.", proxima: "c4_k15" },
    c4_k15: { tipo: "narracao", texto: "Silêncio de novo. O Kaito fecha a mão em volta do capacete. Abre. Fecha. E fala, olhando para o chão, como quem arranca uma coisa que estava presa.", proxima: "c4_k16" },
    c4_k16: { sprite: "kaito", quem: "kaito", texto: "...Obrigado.", proxima: "c4_k17" },
    c4_k17: { tipo: "narracao", texto: "O Ren fica parado. Ele não esperava. Ninguém esperava. Eu, encostada na porta da cozinha, paro de respirar.", proxima: "c4_k18" },
    c4_k18: { sprite: "ren", quem: "ren", texto: "Não foi por você.", proxima: "c4_k19" },
    c4_k19: { quem: "kaito", texto: "Eu sei. Foi por ela. Obrigado mesmo assim.", proxima: "c4_k20" },
    c4_k20: { tipo: "narracao", texto: "O Ren olha para ele mais um segundo. Depois abaixa os olhos para a mochila no colo. Faz que sim. Uma vez. Pequeno.", proxima: "c4_k21" },
    c4_k21: { tipo: "narracao", texto: "Não é paz. Eu sei que não é paz. O Kaito não gosta do Ren. O Ren não gosta do Kaito. Mas, por um segundo, na sala pequena do 407, com a minha mãe segurando um saco de gelo na porta da cozinha, os dois não estão brigando. E isso já é mais do que eu achei que ia ver na vida.", proxima: "c4_20" },

    // (os dois caminhos continuam aqui)
    c4_20: { tipo: "narracao", sprite: null, texto: "A minha mãe volta com um saco de ervilha congelada enrolado num pano de prato. Entrega para o Ren. Ele não sabe o que fazer com aquilo. Ela pega a mão dele e coloca o saco nas costelas dele, do lado certo, e segura a mão dele em cima.", proxima: "c4_21" },
    c4_21: { sprite: "mae", quem: "mae", texto: "Assim. Vinte minutos. Depois tira, espera, coloca de novo. Se doer pra respirar fundo, amanhã você vai no posto. Eu levo. Não discute.", proxima: "c4_22" },
    c4_22: { tipo: "narracao", texto: "O Ren olha para a mão dela em cima da dele. Fica olhando muito tempo. A minha mãe tira a mão e volta para a cozinha, falando sozinha sobre o arroz.", proxima: "c4_23" },
    c4_23: { tipo: "narracao", texto: "Sento na outra ponta do sofá. O Ren não olha para mim. Ele está olhando para a porta da cozinha, por onde a minha mãe saiu.", proxima: "c4_24" },
    c4_24: { sprite: "ren", quem: "eu", texto: "Por que você ficou olhando pra minha mãe daquele jeito?", proxima: "c4_25" },
    c4_25: { tipo: "narracao", texto: "Ele não responde na hora. A mão aperta o saco de ervilha. Ele demora tanto que eu acho que ele não vai responder.", proxima: "c4_26" },
    c4_26: { quem: "ren", texto: "Ela é... parecida com você.", proxima: "c4_27" },
    c4_27: { tipo: "narracao", texto: "É só isso que ele fala. E volta a olhar para a porta da cozinha. Eu sei que não é só isso. Vejo na cara dele que não é só isso. Mas ele já fechou a porta por dentro. Hoje eu não vou abrir.", proxima: "c4_esc2" },

    // ▶ ESCOLHA 2 — No sofá
    c4_esc2: { escolhas: [
      { texto: "A. Não insistir. “Ela é. Todo mundo fala.”", proxima: "c4_2a_1", pontos: {}, flags: ["Nao_insistiu_mae"] },
      { texto: "B. “Ren. Você conhece a minha mãe?”", proxima: "c4_2b_1", pontos: {}, flags: ["Conhece_mae"] },
      { texto: "C. Ligar a TV. Deixar ele descansar sem precisar falar nada.", proxima: "c4_2c_1", pontos: {}, flags: ["TV_Ren"] }
    ]},
    c4_2a_1: { quem: "eu", texto: "Ela é. Todo mundo fala.", proxima: "c4_2a_2" },
    c4_2a_2: { tipo: "narracao", texto: "Ele faz que sim. Os ombros descem um pouco. Eu percebo que ele estava esperando eu perguntar mais. E que ficou aliviado quando eu não perguntei.", proxima: "c4_30" },
    c4_2b_1: { quem: "eu", texto: "Ren. Você conhece a minha mãe?", proxima: "c4_2b_2" },
    c4_2b_2: { tipo: "narracao", texto: "Ele fica parado. Completamente. Até a respiração para. Depois ele olha para mim, com o olho bom, e eu vejo ali uma coisa muito antiga, muito escondida, que ele não vai mostrar hoje.", proxima: "c4_2b_3" },
    c4_2b_3: { quem: "ren", texto: "Não hoje. Por favor.", proxima: "c4_2b_4" },
    c4_2b_4: { tipo: "narracao", texto: "“Por favor.” De novo. Eu fecho a boca. Não pergunto mais.", proxima: "c4_30" },
    c4_2c_1: { tipo: "narracao", texto: "Pego o controle e ligo a TV. Um programa de culinária qualquer. Abaixo o volume. Não falo nada. Ele também não. Nós dois ficamos olhando uma mulher na TV fazendo bolo, e, depois de cinco minutos, eu vejo os ombros dele descerem, um centímetro de cada vez.", proxima: "c4_30" },

    // (todas as opções continuam aqui)
    c4_30: { tipo: "narracao", transicao: "tempo", legenda: "407, 21h", texto: "O jantar é arroz, feijão, ovo frito e a sopa de ontem esquentada. A minha mãe coloca o prato do Ren em cima da mesinha da sala, para ele não precisar levantar do sofá. O Ren come devagar, do lado da boca que não está cortado. Ele come tudo. Ele come o segundo prato também, sem pedir, porque a minha mãe coloca sem perguntar.", proxima: "c4_31" },
    c4_31: { caminhos: [
      { flag: "Contou_Kaito_Ren", proxima: "c4_31k" }
    ], proxima: "c4_31m" },

    // ----- Jantar com o Kaito -----
    c4_31k: { tipo: "narracao", sprite: "kaito", texto: "O Kaito come na mesa da cozinha, comigo e com a minha mãe. A minha mãe pergunta da moto, do tio, da loja. Ele responde tudo com “sim, senhora” e “não, senhora”. Da mesa dá para ver o sofá, e o Ren comendo, e o Kaito olhando para lá às vezes, com uma cara que eu não conheço.", proxima: "c4_31k2" },
    c4_31k2: { sprite: "mae", quem: "mae", texto: "Vocês viram o vídeo da minha filha? Na chuva? A dona Cida do 402 me mostrou no elevador. Eu vi umas vinte vezes. Ela pulando na poça! A Mio caindo! A senhora da janela! Eu chorei.", proxima: "c4_31k3" },
    c4_31k3: { tipo: "narracao", texto: "O Kaito engasga com o arroz. Bebe água. Faz que sim, sério, como quem confirma uma informação de jornal.", proxima: "c4_31k4" },
    c4_31k4: { quem: "kaito", texto: "Vi, senhora.", proxima: "c4_31k5" },
    c4_31k5: { sprite: "ren", quem: "ren", texto: "Eu também.", proxima: "c4_31k6" },
    c4_31k6: { tipo: "narracao", texto: "Do sofá. Sem levantar os olhos do prato. Todo mundo vira para ele. Ele continua comendo.", proxima: "c4_31k7" },
    c4_31k7: { sprite: "mae", quem: "mae", texto: "Viu? Que bom! E a dona Cida falou de uma outra coisa. Uma tal de live. Que teve no mesmo dia. De madrugada. Que a escola inteira viu. Eu não achei. Que live é essa, filha?", proxima: "c4_31k8" },
    c4_31k8: { tipo: "narracao", texto: "Silêncio. A minha colher para no meio do caminho. Embaixo da mesa, chuto o tornozelo do Kaito. Forte demais. Ele não faz careta. Ele só fecha os olhos um segundo.", proxima: "c4_31k9" },
    c4_31k9: { sprite: "kaito", quem: "kaito", texto: "Não teve live, senhora.", proxima: "c4_31k10" },
    c4_31k10: { sprite: "ren", quem: "ren", texto: "Teve.", proxima: "c4_31k11" },
    c4_31k11: { tipo: "narracao", texto: "O Kaito vira a cabeça devagar para o sofá. O Ren limpa a boca com o guardanapo, calmo, como quem comenta o tempo.", proxima: "c4_31k12" },
    c4_31k12: { quem: "ren", texto: "Ela cantou “Evidências”. Melhor que o original. A cidade inteira concorda.", proxima: "c4_31k13" },
    c4_31k13: { sprite: "mae", quem: "mae", texto: "“Evidências”? De madrugada? Na casa da Mio? ...E quem é o tal do “poste com capacete”? A dona Cida falou que tem até adesivo.", proxima: "c4_31k14" },
    c4_31k14: { tipo: "narracao", texto: "O Ren olha para o Kaito. O Kaito olha para o prato. Eu olho para o teto e peço para o teto cair.", proxima: "c4_31k15" },
    c4_31k15: { sprite: "kaito", quem: "kaito", texto: "...Sou eu, senhora.", proxima: "c4_31k16" },
    c4_31k16: { tipo: "narracao", texto: "A minha mãe fica parada. Olha para o Kaito. Para o capacete vermelho pendurado na cadeira. E começa a rir. Ri tanto que precisa segurar na pia. Ri até chorar, com a mão no peito, dizendo “poste” entre uma risada e outra.", proxima: "c4_esc_j" },

    // ▶ ESCOLHA — A mãe e a live
    c4_esc_j: { escolhas: [
      { texto: "A. Contar a verdade pra mãe. “Mãe. A gente bebeu. Eu bebi demais. Eu não vou fazer de novo.”", proxima: "c4_ja_1", pontos: {}, flags: ["Contou_mae_live"] },
      { texto: "B. “Quem quer sobremesa? Eu quero. Eu vou fazer. Agora.”", proxima: "c4_jb_1", pontos: {}, flags: ["Fugiu_sobremesa"] },
      { texto: "C. “A culpa é da Mio. Toda. Os dois botões da mesma cor.”", proxima: "c4_jc_1", pontos: {}, flags: ["Culpa_Mio_mae"] }
    ]},
    c4_ja_1: { quem: "eu", texto: "Mãe. A gente bebeu. Na casa da Mio. Eu bebi demais. A live foi sem querer. E eu não vou fazer de novo.", proxima: "c4_ja_2" },
    c4_ja_2: { tipo: "narracao", texto: "A minha mãe para de rir. Olha para mim muito tempo. A cozinha fica quieta. O Kaito para de mastigar. O Ren, no sofá, para também.", proxima: "c4_ja_3" },
    c4_ja_3: { sprite: "mae", quem: "mae", texto: "Eu sei. Eu sou enfermeira, filha. Você chegou domingo com cara de quem bebeu um rio. Eu estava esperando você me contar. Obrigada por contar. A gente conversa amanhã. Sobre isso também.", proxima: "c4_32" },
    c4_jb_1: { quem: "eu", texto: "Quem quer sobremesa? Eu quero. Eu vou fazer. Agora. Pudim. De micro-ondas.", proxima: "c4_jb_2" },
    c4_jb_2: { sprite: "mae", quem: "mae", texto: "A gente não tem pudim. A gente não tem micro-ondas faz dois anos. Senta, filha. Amanhã a gente conversa. Sobre a live também.", proxima: "c4_32" },
    c4_jc_1: { quem: "eu", texto: "A culpa é da Mio. Toda. Os dois botões da mesma cor.", proxima: "c4_jc_2" },
    c4_jc_2: { sprite: "kaito", quem: "kaito", texto: "É verdade, senhora. São da mesma cor.", proxima: "c4_jc_3" },
    c4_jc_3: { sprite: "mae", quem: "mae", texto: "Que bonito. Dois meninos de testemunha. Amanhã eu ligo pra mãe da Mio. E a gente conversa. Sobre tudo.", proxima: "c4_32" },

    // ----- Jantar sem o Kaito -----
    c4_31m: { sprite: null, tipo: "narracao", texto: "Eu e a minha mãe comemos na mesa da cozinha. Da mesa dá para ver o sofá. A minha mãe pergunta coisas ao Ren por cima do ombro. Se ele gosta de feijão. Se ele quer mais ovo. Ele responde “sim, senhora”, “obrigado, senhora”, e mais nada.", proxima: "c4_31m2" },
    c4_31m2: { sprite: "mae", quem: "mae", texto: "Você viu o vídeo da minha filha? Na chuva? A dona Cida do 402 me mostrou. Eu chorei. E ela falou de uma tal de live também, de madrugada. Você sabe que live é essa, menino?", proxima: "c4_31m3" },
    c4_31m3: { tipo: "narracao", texto: "A minha colher para no ar. O Ren levanta os olhos do prato. Olha para mim. Eu vejo ele entender, em meio segundo, tudo que está em jogo.", proxima: "c4_31m4" },
    c4_31m4: { sprite: "ren", quem: "ren", texto: "Não teve live, senhora. A dona Cida confundiu. O vídeo da chuva que é bom. Eu vi.", proxima: "c4_31m5" },
    c4_31m5: { sprite: "mae", quem: "mae", texto: "...Ah, é? Tá. Ainda bem. Eu já estava pensando besteira.", proxima: "c4_31m6" },
    c4_31m6: { tipo: "narracao", texto: "A minha mãe volta para o arroz. O Ren volta para o prato. Eu fico olhando para ele, do outro lado da sala. Ele não olha de volta. Mas o canto da boca, o lado que não está cortado, sobe um milímetro.", proxima: "c4_31m7" },
    c4_31m7: { sprite: null, tipo: "pensamento", texto: "Ele mentiu pela minha mãe. Por mim. Com a cara mais séria do mundo. E eu nem pedi.", proxima: "c4_32" },

    // (os dois jantares continuam aqui)
    c4_32: { tipo: "narracao", sprite: null, texto: "Às dez, a minha mãe arruma o sofá com lençol, travesseiro e o cobertor bom, não o velho que o Ren trouxe. O Ren fica olhando o cobertor bom como quem olha uma coisa que não sabe se pode usar.", proxima: "c4_33" },
    c4_33: { caminhos: [
      { flag: "Contou_Kaito_Ren", proxima: "c4_33k" }
    ], proxima: "c4_34" },
    c4_33k: { sprite: "mae", tipo: "narracao", texto: "Antes de dormir, a minha mãe tira um baralho velho da gaveta. “Uma partida de truco. Pra digestão.” Eu, a minha mãe, o Kaito no colchonete e o Ren no sofá, com a mesinha no meio.", proxima: "c4_33k2" },
    c4_33k2: { tipo: "narracao", texto: "O Ren não grita truco nenhuma vez. Ele só joga a carta certa, calado, e ganha. Toda rodada. O Kaito grita “TRUCO!” na primeira mão com um quatro de copas e perde. Grita de novo na segunda. Perde de novo.", proxima: "c4_33k3" },
    c4_33k3: { sprite: "kaito", quem: "kaito", texto: "Você está roubando.", proxima: "c4_33k4" },
    c4_33k4: { sprite: "ren", quem: "ren", texto: "Você está gritando. É diferente.", proxima: "c4_33k5" },
    c4_33k5: { sprite: "kaito", quem: "kaito", texto: "No truco tem que gritar.", proxima: "c4_33k6" },
    c4_33k6: { sprite: "ren", quem: "ren", texto: "Tem que gritar quando tem carta. Você grita com quatro de copas. Igual cantar sofrência sem voz.", proxima: "c4_33k7" },
    c4_33k7: { tipo: "narracao", texto: "Eu engasgo de rir. A minha mãe também. O Kaito olha para o Ren com a sobrancelha baixa. O Ren olha de volta, sem expressão. E os dois, ao mesmo tempo, sem querer, viram para mim.", proxima: "c4_33k8" },
    c4_33k8: { sprite: "mae", quem: "mae", texto: "Vocês dois parecem irmão brigando por controle remoto.", proxima: "c4_33k9" },
    c4_33k9: { tipo: "narracao", texto: "“Não.” Os dois. Ao mesmo tempo. Na mesma voz. Depois se olham, com raiva de ter falado junto. A minha mãe recolhe as cartas, rindo, e manda todo mundo dormir.", proxima: "c4_33k10" },
    c4_33k10: { quem: "mae", texto: "Eu tenho o sono leve. Muito leve. Eu ouço até pensamento. Boa noite, meninos.", proxima: "c4_34" },
    c4_34: { sprite: "mae", quem: "mae", texto: "E você, filha. Cama. Amanhã a gente conversa. Sobre tudo.", proxima: "c4_35" },
    c4_35: { tipo: "narracao", texto: "“Sobre tudo.” A minha mãe fala olhando para mim, e depois para o Ren no sofá. Eu sei o que “tudo” quer dizer. A minha mãe vai querer saber quem fez aquilo no rosto dele. E eu vou ter que decidir quanto contar.", proxima: "c5_01" },

    /* =================== CENA 5 — A NOITE =================== */
    c5_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "407, 23h — Cena 5", sprite: null, texto: "No quarto, de luz apagada, eu não durmo. Fico deitada ouvindo a casa. A geladeira. O relógio da cozinha. A respiração da minha mãe, do outro quarto, que não é a respiração de quem está dormindo.", proxima: "c5_02" },
    c5_02: { caminhos: [
      { flag: "Contou_Kaito_Ren", proxima: "c5_k01" }
    ], proxima: "c5_m01" },

    // ----- Com o Kaito na sala -----
    c5_k01: { tipo: "narracao", texto: "Da sala, pela fresta da porta, um silêncio. Dois meninos que não se suportam, a meio metro um do outro, no escuro. Fico esperando alguma coisa. Um barulho. Uma briga.", proxima: "c5_k02" },
    c5_k02: { tipo: "narracao", texto: "Meia hora. Nada. Depois, uma voz. Baixa. O Kaito.", proxima: "c5_k03" },
    c5_k03: { quem: "kaito", texto: "...A costela. Dói muito?", proxima: "c5_k04" },
    c5_k04: { tipo: "narracao", texto: "Silêncio. Eu acho que o Ren não vai responder.", proxima: "c5_k05" },
    c5_k05: { quem: "ren", texto: "Só quando respira.", proxima: "c5_k06" },
    c5_k06: { quem: "kaito", texto: "Então não respira.", proxima: "c5_k07" },
    c5_k07: { tipo: "narracao", texto: "Um barulho curto, abafado, do sofá. O Ren rindo. Baixinho. Depois um “ai”, porque doeu rir. Depois, do colchonete, uma risada mais curta ainda.", proxima: "c5_k07b" },
    c5_k07b: { sprite: null, quem: "ren", texto: "...Poste.", proxima: "c5_k07c" },
    c5_k07c: { quem: "kaito", texto: "Dorme, Ren.", proxima: "c5_k08" },
    c5_k08: { tipo: "narracao", texto: "Ninguém fala mais nada. Fico ouvindo o silêncio da sala até cochilar. Não é silêncio de briga. É só silêncio de dois meninos cansados.", proxima: "c6_01" },

    /* =================== CENA 6 — A ÁREA DE SERVIÇO =================== */
    c6_01: { roupa: null, tipo: "narracao", cenario: "cozinha-sn-noite", transicao: "tempo", legenda: "407, 2h10 — Cena 6", sprite: "kaito", texto: "Duas da manhã. Acordo com sede. Na cozinha, no escuro, com a porta da geladeira aberta iluminando o chão, o Kaito. De pé, bebendo água direto da garrafa, como quem acha que ninguém está vendo.", proxima: "c6_02" },
    c6_02: { tipo: "narracao", texto: "Ele me vê. Congela com a garrafa na boca. Eu olho para a garrafa. Ele abaixa a garrafa devagar. E fecha a geladeira com o cotovelo.", proxima: "c6_03" },
    c6_03: { quem: "kaito", texto: "...Eu ia lavar.", proxima: "c6_04" },
    c6_04: { tipo: "narracao", texto: "Eu não respondo. Pego ele pela manga da camiseta e puxo, sem barulho, pela porta de correr, para a área de serviço. Longe do sofá. Longe do quarto da minha mãe. Um metro e meio de piso frio, o tanque, a máquina de lavar e um varal cheio de lençol pendurado.", proxima: "c6_05" },
    c6_05: { quem: "eu", texto: "Fala baixo. A minha mãe ouve pensamento.", proxima: "c6_06" },
    c6_06: { quem: "kaito", texto: "Eu ouvi ela falar. Eu acreditei.", proxima: "c6_07" },
    c6_07: { quem: "eu", texto: "Você contou pra ela que era o poste.", proxima: "c6_08" },
    c6_08: { quem: "kaito", texto: "Era verdade.", proxima: "c6_09" },
    c6_09: { quem: "eu", texto: "Você podia ter mentido. O Ren te entregou e você podia ter mentido.", proxima: "c6_10" },
    c6_10: { quem: "kaito", texto: "Eu fiz você contar a verdade lá embaixo. Não ia mentir pra sua mãe na mesa dela.", proxima: "c6_11" },
    c6_11: { tipo: "narracao", texto: "Encosto no tanque. Ele encosta na máquina de lavar. O lençol do varal balança entre nós dois com o vento que entra pela janelinha.", proxima: "c6_esc4" },

    // ▶ ESCOLHA — Na área de serviço
    c6_esc4: { escolhas: [
      { texto: "A. “Obrigada por não contar pros meninos. E por ter ficado.”", proxima: "c6_4a_1", pontos: { kaito: 3 }, flags: ["Obrigada_ficou"] },
      { texto: "B. “Você viu como o Ren olhou pra minha mãe?”", proxima: "c6_4b_1", pontos: { kaito: 2 }, flags: ["Viu_olhar_mae"] },
      { texto: "C. “Você ouviu a live inteira? De verdade? Até a parte da geladeira de padaria?”", proxima: "c6_4c_1", pontos: { kaito: 3 }, flags: ["Live_inteira"] }
    ]},
    c6_4a_1: { quem: "eu", texto: "Obrigada por não contar pros meninos. E por ter ficado.", proxima: "c6_4a_2" },
    c6_4a_2: { quem: "kaito", texto: "Eu fiquei pra ver. Eu vi. Ele não é o que eu achava. Eu ainda não gosto dele. Mas ele não é o que eu achava.", proxima: "c6_12" },
    c6_4b_1: { quem: "eu", texto: "Você viu como o Ren olhou pra minha mãe? Na porta?", proxima: "c6_4b_2" },
    c6_4b_2: { quem: "kaito", texto: "Vi. Ele conhece ela de algum lugar. Ou conhece alguém igual a ela. Não é coisa boa. Ele ficou branco.", proxima: "c6_4b_3" },
    c6_4b_3: { quem: "eu", texto: "Ele disse que ela é parecida comigo.", proxima: "c6_4b_4" },
    c6_4b_4: { quem: "kaito", texto: "Ela é. Mas não foi por isso que ele ficou branco.", proxima: "c6_12" },
    c6_4c_1: { quem: "eu", texto: "Você ouviu a live inteira? De verdade? Até a parte da geladeira de padaria?", proxima: "c6_4c_2" },
    c6_4c_2: { quem: "kaito", texto: "A geladeira foi no corredor. Não foi na live. Eu ouvi ao vivo. Pessoalmente. É pior.", proxima: "c6_4c_3" },
    c6_4c_3: { quem: "eu", texto: "Eu quero morrer.", proxima: "c6_4c_4" },
    c6_4c_4: { quem: "kaito", texto: "Não morre. O Ryuji imprimiu o adesivo. Tem cem. Alguém tem que ajudar a distribuir.", proxima: "c6_12" },
    c6_12: { tipo: "narracao", efeito: "tremor", texto: "E aí, da sala, vem um barulho. Alto. Comprido. Grosso. Como uma moto sem escapamento subindo ladeira.", proxima: "c6_13" },
    c6_13: { tipo: "narracao", texto: "Nós dois pulamos ao mesmo tempo. Eu bato o cotovelo no tanque. Ele bate a cabeça no varal, e o lençol inteiro cai em cima dele, e ele fica parado no meio da área de serviço, coberto de lençol florido da cabeça à cintura, como fantasma de festa junina.", proxima: "c6_14" },
    c6_14: { tipo: "narracao", texto: "O barulho de novo. Mais alto. Vindo do sofá.", proxima: "c6_15" },
    c6_15: { quem: "eu", texto: "...É o Ren. O Ren ronca.", proxima: "c6_16" },
    c6_16: { quem: "kaito", texto: "(de dentro do lençol) O Ren ronca igual trator.", proxima: "c6_17" },
    c6_17: { tipo: "narracao", texto: "Tapo a boca com as duas mãos. Não adianta. A risada sai pelo nariz, pelos olhos, pelo corpo inteiro. Escorrego pelo tanque até sentar no chão frio, chorando de rir sem som. Ele tira o lençol da cabeça, com o cabelo todo em pé, olha para mim no chão, e começa a rir também. Pela primeira vez, eu vejo o Kaito rir com a boca aberta.", proxima: "c6_18" },
    c6_18: { tipo: "narracao", texto: "O Ren ronca de novo. Nós dois rimos mais. E aí, do quarto da minha mãe, a voz. Calma. Muito calma.", proxima: "c6_19" },
    c6_19: { quem: "mae", texto: "Eu ouço até pensamento.", proxima: "c6_20" },
    c6_20: { tipo: "narracao", texto: "Silêncio absoluto. Nós dois congelamos. Eu no chão. Ele de pé, com o lençol na mão. A gente se olha. Ele pendura o lençol de volta no varal, torto, com muito cuidado, como quem desarma uma bomba.", proxima: "c6_21" },
    c6_21: { quem: "eu", texto: "(sussurrando) Boa noite, poste.", proxima: "c6_22" },
    c6_22: { quem: "kaito", texto: "(sussurrando) Boa noite, Evidências.", proxima: "c6_23" },
    c6_23: { sprite: null, tipo: "narracao", texto: "Volto para o quarto na ponta do pé. Ele volta para o colchonete. No sofá, o Ren ronca mais uma vez, tranquilo, como quem dorme com quatro paredes pela primeira vez em muitos dias.", proxima: "r_cam" },

    // ----- Sem o Kaito -----
    c5_m01: { tipo: "narracao", texto: "Da sala, pela fresta da porta, ouço o Ren se mexendo no sofá. Devagar, por causa das costelas. Depois para. Depois mexe de novo. Ele não consegue dormir também.", proxima: "c5_m02" },
    c5_m02: { tipo: "narracao", texto: "O celular vibra em cima da mesinha. Eu pego. Uma mensagem. Do Kaito.", proxima: "c5_m03" },
    c5_m03: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "A Mio postou um story agora. Dançando na sala dela. Com os dois joelhos.", proxima: "c5_m04" },
    c5_m04: { tipo: "narracao", texto: "O meu coração para. Leio de novo. Ele não pergunta nada. Ele não acusa nada. Ele só manda isso. E fica digitando. Para. Digitando.", proxima: "c5_m05" },
    c5_m05: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Eu não vou perguntar. Você me pediu pra escutar antes. Eu vou esperar você querer contar. Mas eu queria que você soubesse que eu sei que não foi a Mio.", proxima: "c5_esc3" },

    // ▶ ESCOLHA 3 — A mensagem do Kaito
    c5_esc3: { escolhas: [
      { texto: "A. Contar a verdade agora, por mensagem. “É o Ren. Ele está no meu sofá. Não conta pra ninguém.”", proxima: "c5_3a_1", pontos: { kaito: 3 }, flags: ["Contou_depois"] },
      { texto: "B. “Desculpa. Amanhã eu te conto. Pessoalmente.”", proxima: "c5_3b_1", pontos: { kaito: 2 }, flags: ["Conta_amanha"] },
      { texto: "C. Não responder.", proxima: "c5_3c_1", pontos: {}, flags: ["Nao_respondeu_Mio"] }
    ]},
    c5_3a_1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "É o Ren. Ele está no meu sofá. O pai dele bateu nele. Por causa da loja do seu tio. Porque eu pedi. Não conta pra ninguém. Desculpa ter mentido.", proxima: "c5_3a_2" },
    c5_3a_2: { tipo: "narracao", texto: "Lido. Nenhuma resposta. Cinco minutos. Dez. Eu acho que ele foi dormir com raiva. Depois chega.", proxima: "c5_3a_3" },
    c5_3a_3: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Eu não conto. Obrigado por contar. Eu não gosto. Mas obrigado. Amanhã às seis e cinquenta eu estou aí. Eu quero ver ele. Só ver.", proxima: "r_cam" },
    c5_3b_1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Desculpa. Amanhã eu te conto. Pessoalmente.", proxima: "c5_3b_2" },
    c5_3b_2: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Tá. Amanhã. Seis e cinquenta. Eu escuto antes.", proxima: "r_cam" },
    c5_3c_1: { tipo: "narracao", texto: "Eu não respondo. Deixo a mensagem lida. E fico deitada no escuro, com o celular em cima do peito, sentindo o peso da mentira e o peso do menino no sofá da sala. Os dois pesando igual.", proxima: "r_cam" },

    /* =================== ROTA — QUARTA, MADRUGADA =================== */
    r_cam: { caminhos: [
      { flag: "Rota_Kaito", proxima: "rk_01" },
      { flag: "Rota_Takeo", proxima: "rt_01" },
      { flag: "Rota_Blake", proxima: "rb_01" },
      { flag: "Rota_Ryuji", proxima: "rr_01" },
      { flag: "Rota_Victor", proxima: "rv_01" }
    ], proxima: "rk_01" },

    // ---------- Rota Kaito ----------
    rk_01: { caminhos: [
      { flag: "Kaito_dormiu_407", proxima: "rk_k01" },
      { flag: "Contou_Kaito_Ren", proxima: "rk_k01" }
    ], proxima: "rk_m01" },
    rk_k01: { roupa: null, tipo: "narracao", cenario: "sala-sn", transicao: "tempo", legenda: "Quinta, 6h05", sprite: "kaito", texto: "Seis da manhã. Saio do quarto. O Kaito já está acordado, dobrando o colchonete em quatro, com o cabelo ainda em pé de lençol. O Ren está sentado no sofá, de olho aberto, com o cobertor bom dobrado no colo, quadradinho.", proxima: "rk_k02" },
    rk_k02: { quem: "kaito", texto: "Ele ronca.", proxima: "rk_k03" },
    rk_k03: { sprite: "ren", quem: "ren", texto: "Eu não ronco.", proxima: "rk_esc" },
    rk_esc: { escolhas: [
      { texto: "A. “Ronca. Igual trator. Eu tenho testemunha.”", proxima: "rk_a1", pontos: { kaito: 2 }, flags: ["Testemunha_ronco"] },
      { texto: "B. “Os dois saem pela escada de serviço. Um de cada vez. Agora.”", proxima: "rk_b1", pontos: { kaito: 2 }, flags: ["Um_de_cada_vez"] },
      { texto: "C. “Obrigada, os dois. Por não brigar na minha sala.”", proxima: "rk_c1", pontos: { kaito: 3 }, flags: ["Nao_brigaram_sala"] }
    ]},
    rk_a1: { quem: "eu", texto: "Ronca. Igual trator. Eu tenho testemunha.", proxima: "rk_a2" },
    rk_a2: { sprite: "ren", quem: "ren", texto: "A testemunha estava embaixo de um lençol florido. Não vale.", proxima: "rk_a3" },
    rk_a3: { sprite: "kaito", tipo: "narracao", texto: "O Kaito para de dobrar o colchonete. Olha para o Ren. O Ren olha para a janela, com a cara mais inocente do mundo. Ele estava acordado. Ele ouviu tudo.", proxima: "r_fim" },
    rk_b1: { quem: "eu", texto: "Os dois saem pela escada de serviço. Um de cada vez. Agora. Antes da dona Cida do 402 acordar.", proxima: "rk_b2" },
    rk_b2: { sprite: "kaito", quem: "kaito", texto: "Eu saio pela frente. Eu tenho moto. A dona Cida já me viu. Ele vai por trás.", proxima: "rk_b3" },
    rk_b3: { sprite: "ren", quem: "ren", texto: "Eu vou por trás. Eu sei o caminho.", proxima: "r_fim" },
    rk_c1: { quem: "eu", texto: "Obrigada, os dois. Por não brigar na minha sala.", proxima: "rk_c2" },
    rk_c2: { sprite: null, tipo: "narracao", texto: "Os dois olham para mim. Depois um para o outro. Ninguém agradece de volta. Mas o Kaito empurra o pote de café para o lado do sofá, sem falar nada. E o Ren pega.", proxima: "r_fim" },
    rk_m01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quarta, 23h50", sprite: null, texto: "Quase meia-noite. O celular vibra de novo. O Kaito. Uma foto. A calçada na frente do meu prédio, vazia, embaixo do poste. Tirada agora.", proxima: "rk_m02" },
    rk_m02: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Eu voltei. Não vou subir. Eu só fiquei aqui um pouco. Pra ver se estava tudo bem aí em cima. Seja lá com quem for. Boa noite.", proxima: "r_fim" },

    // ---------- Rota Takeo ----------
    rt_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quarta, 23h", sprite: null, texto: "Às onze, uma mensagem do Takeo.", proxima: "rt_02" },
    rt_02: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Você chegou? A Mio parou de gritar no grupo. Eu acho que isso quer dizer que você chegou. Amanhã seis e quarenta?", proxima: "rt_esc" },
    rt_esc: { escolhas: [
      { texto: "A. “Cheguei. Amanhã eu não sei, Takeo. Eu te aviso.”", proxima: "rt_a1", pontos: { takeo: 2 }, flags: ["Amanha_nao_sei"] },
      { texto: "B. “Cheguei. Seis e quarenta.”", proxima: "rt_b1", pontos: { takeo: 3 }, flags: ["Seis_quarenta_quinta"] },
      { texto: "C. “Takeo. Você já fez uma coisa certa que ninguém ia entender?”", proxima: "rt_c1", pontos: { takeo: 3 }, flags: ["Coisa_certa"] }
    ]},
    rt_a1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Cheguei. Amanhã eu não sei, Takeo. Eu te aviso.", proxima: "rt_a2" },
    rt_a2: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Tá. Eu fico pronto às seis e quarenta mesmo assim. Caso você avise que sim.", proxima: "r_fim" },
    rt_b1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Cheguei. Seis e quarenta.", proxima: "rt_b2" },
    rt_b2: { tipo: "narracao", texto: "Mando antes de pensar. Depois olho para a porta do quarto. Para a sala, onde o Ren está no sofá. Seis e quarenta. O Takeo na calçada. O Ren descendo pela escada de serviço. Eu vou ter que calcular tudo.", proxima: "r_fim" },
    rt_c1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Takeo. Você já fez uma coisa certa que ninguém ia entender?", proxima: "rt_c2" },
    rt_c2: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Já. Eu sumi um tempo. Ninguém entendeu. Eu não podia explicar. Quem gostava de mim esperou. Eu espero também, se for isso.", proxima: "r_fim" },

    // ---------- Rota Blake ----------
    rb_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quarta, 23h", sprite: null, texto: "Às onze, uma mensagem do Blake.", proxima: "rb_02" },
    rb_02: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Passou uma hora. Passou mais de uma hora. Você chegou?", proxima: "rb_esc" },
    rb_esc: { escolhas: [
      { texto: "A. “Cheguei. Desculpa a demora.”", proxima: "rb_a1", pontos: { blake: 2 }, flags: ["Cheguei_Blake"] },
      { texto: "B. “Cheguei. E obrigada pela dica da costela.”", proxima: "rb_b1", pontos: { blake: 3 }, flags: ["Dica_costela"] },
      { texto: "C. “Blake. Se eu te pedir pra confiar em mim sem explicar, você confia?”", proxima: "rb_c1", pontos: { blake: 3 }, flags: ["Confia_Blake"] }
    ]},
    rb_a1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Cheguei. Desculpa a demora.", proxima: "rb_a2" },
    rb_a2: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Tá. Eu vou dormir. Eu estava acordado só por isso.", proxima: "r_fim" },
    rb_b1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Cheguei. E obrigada pela dica da costela.", proxima: "rb_b2" },
    rb_b2: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "De nada. Fala pra “sua mãe” não deitar do lado machucado.", proxima: "rb_b3" },
    rb_b3: { tipo: "narracao", texto: "As aspas. O Blake colocou aspas. Fico olhando para as aspas muito tempo.", proxima: "r_fim" },
    rb_c1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Blake. Se eu te pedir pra confiar em mim sem explicar, você confia?", proxima: "rb_c2" },
    rb_c2: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Confio. Até eu descobrir. Aí eu decido se continuo.", proxima: "r_fim" },

    // ---------- Rota Ryuji ----------
    rr_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quarta, 23h", sprite: null, texto: "Às onze, uma mensagem do Ryuji.", proxima: "rr_02" },
    rr_02: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "Você chegou? Fala só “sim”. Igual antes. Eu gostei do “sim”.", proxima: "rr_esc" },
    rr_esc: { escolhas: [
      { texto: "A. “Sim.”", proxima: "rr_a1", pontos: { ryuji: 3 }, flags: ["Sim_Ryuji"] },
      { texto: "B. “Sim. Obrigada por não perguntar nada.”", proxima: "rr_b1", pontos: { ryuji: 3 }, flags: ["Obrigada_Ryuji_53"] },
      { texto: "C. Mandar um emoji de coxinha.", proxima: "rr_c1", pontos: { ryuji: 3 }, flags: ["Emoji_coxinha"] }
    ]},
    rr_a1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Sim.", proxima: "rr_a2" },
    rr_a2: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "Ótimo! Boa noite! Eu vou dormir agora que eu sei!", proxima: "r_fim" },
    rr_b1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Sim. Obrigada por não perguntar nada.", proxima: "rr_b2" },
    rr_b2: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "Eu sou surdo desde hoje à tarde. Eu falei. É sério. Surdo e mudo. Mas não cego. Boa noite.", proxima: "r_fim" },
    rr_c1: { tipo: "narracao", texto: "Mando um emoji de coxinha. Ele responde com vinte emojis de coxinha. Depois um de pato. Depois uma foto do adesivo “POSTE” colado na bicicleta dele.", proxima: "r_fim" },

    // ---------- Rota Victor ----------
    rv_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quarta, 23h", sprite: null, texto: "Às onze, uma mensagem do Victor.", proxima: "rv_02" },
    rv_02: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Você chegou? Eu prometi não fazer piada. Eu estou segurando dez piadas. Está difícil. Uma delas é sobre a Mio em caixa alta.", proxima: "rv_esc" },
    rv_esc: { escolhas: [
      { texto: "A. “Cheguei. Pode fazer uma piada.”", proxima: "rv_a1", pontos: { victor: 3 }, flags: ["Uma_piada"] },
      { texto: "B. “Cheguei. A porta da sua mãe ainda está aberta?”", proxima: "rv_b1", pontos: { victor: 3 }, flags: ["Porta_aberta"] },
      { texto: "C. “Cheguei. Amanhã você não pergunta nada, combinado?”", proxima: "rv_c1", pontos: { victor: 3 }, flags: ["Combinado_Victor"] }
    ]},
    rv_a1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Cheguei. Pode fazer uma piada.", proxima: "rv_a2" },
    rv_a2: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Qual a diferença entre a Mio preocupada e um alarme de incêndio? O alarme tem botão de desligar. Boa noite!", proxima: "r_fim" },
    rv_b1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Cheguei. A porta da sua mãe ainda está aberta?", proxima: "rv_b2" },
    rv_b2: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Sempre. Ela nem tem chave mais. O Caramelo comeu.", proxima: "r_fim" },
    rv_c1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Cheguei. Amanhã você não pergunta nada, combinado?", proxima: "rv_c2" },
    rv_c2: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Combinado. Amanhã eu só falo do Caramelo. O assunto mais seguro do mundo.", proxima: "r_fim" },

    /* =================== FIM =================== */
    // (todas as rotas continuam aqui)
    r_fim: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Madrugada", sprite: null, texto: "Volto para a cama. Deito. Fico olhando o teto, no escuro.", proxima: "f_02" },
    f_02: { tipo: "pensamento", texto: "O Ren está no meu sofá. Com o cobertor bom da minha mãe. Com ervilha congelada nas costelas. Com dois pratos de arroz na barriga.", proxima: "f_03" },
    f_03: { tipo: "pensamento", texto: "E ele olhou pra minha mãe como se tivesse visto um fantasma. “Ela é parecida com você.” Não era só isso.", proxima: "f_04" },
    f_04: { tipo: "pensamento", texto: "Amanhã a minha mãe vai querer saber tudo. Amanhã os meninos vão querer saber onde eu estava. Amanhã o Ren vai ter que sair daqui sem ninguém ver.", proxima: "f_05" },
    f_05: { tipo: "pensamento", texto: "Amanhã é muito. Hoje, ele está dormindo com quatro paredes.", proxima: "ep_fim" },

    // Fim do Capítulo 50 (crie a entrada "capitulo50" em dados/capitulos.js).
    ep_fim: { fim: "capitulo50" }
  }
});

/*
 * GANCHOS PARA O CAPÍTULO 51 (anotações do roteiro)
 *  • O Ren aceitou "só hoje". Caminhada de 50 min, mancando, sem reclamar.
 *  • Na esquina: a moto do Kaito na frente do prédio (esperando o "cheguei" desde 18h30, café do porteiro).
 *    O Ren: "Eu volto pro prédio." / "Não volta." → PORTA DE TRÁS: portão da garagem (rua de trás, sempre meio aberto),
 *    porta de ferro do lado do depósito de lixo, escada de serviço, 4º andar, ESPERAR NO 407. "Fala que é meu amigo."
 *  • ESCOLHA GRANDE:
 *    A) Contou_Kaito_Ren: a verdade toda (a loja, o pai, o prédio, as costelas, "porque eu pedi"). "Não conta pros meninos."
 *       "Você escolheu um lado?" / "Eu escolhi não deixar ninguém dormir num prédio sem parede." "Eu não conto."
 *       "Se quiser... pode ficar hoje também." → Kaito fica ("pra ver"). Colchonete. Kaito e Ren: "O meu tio está cantando." /
 *       "Canta mal." / "...Obrigado." / "Não foi por você." / "Eu sei. Foi por ela. Obrigado mesmo assim."
 *       De noite: "A costela dói?" / "Só quando respira." / "Então não respira." — os dois riram.
 *       2h da manhã: a área de serviço, o ronco do Ren, o lençol. Rota Kaito: 6h, colchonete dobrado.
 *    B) Mentiu_Kaito_Ren: "Eu estava com a Mio, ela caiu de bicicleta." (a ferrugem na mão). Ele foi embora.
 *       À noite: "A Mio postou um story agora. Dançando. Com os dois joelhos." "Eu sei que não foi a Mio." → contar por
 *       mensagem / amanhã pessoalmente / não responder. Rota Kaito: ele voltou e ficou embaixo do poste.
 *  • A MÃE: abriu a porta e encontrou o Ren. Não perguntou por quê: sabe, "do jeito que as mães sabem". Ervilha congelada,
 *    dois pratos, cobertor bom. "Se doer pra respirar, amanhã você vai no posto. Eu levo." "Amanhã a gente conversa. Sobre tudo."
 *    Kaito: "Dois meninos numa quarta-feira." / "NINGUÉM entra no quarto dela."
 *  • O REN VIU A MÃE E PAROU "como se tivesse visto um fantasma". "Senhora." "Ela é... parecida com você." (Se B: "Não hoje.
 *    Por favor.") ← ele sabe quem ela é. A SN ainda não sabe que ele sabe.
 *  • Segredo mantido com Takeo, Blake (desconfiado: as ASPAS em "sua mãe"), Ryuji, Victor.
 *  • Amanhã: o Ren tem que sair sem ninguém ver; Takeo às 6h40 (se B na rota Takeo); Kaito às 6h50.
 *
 * ESCOLHAS DO CAPÍTULO
 *  1 A verdade ou a mentira · 2 No sofá · 3 A mensagem do Kaito (só se mentiu) · Rota (1 por rota)
 *
 * FLAGS NOVAS
 *  Contou_Kaito_Ren · Mentiu_Kaito_Ren · Nao_insistiu_mae · Conhece_mae · TV_Ren
 *  Contou_depois · Conta_amanha · Nao_respondeu_Mio · Contou_mae_live · Fugiu_sobremesa · Culpa_Mio_mae
 *  Obrigada_ficou · Viu_olhar_mae · Live_inteira · Testemunha_ronco · Um_de_cada_vez · Nao_brigaram_sala
 *  Amanha_nao_sei · Seis_quarenta_quinta · Coisa_certa · Cheguei_Blake · Dica_costela · Confia_Blake
 *  Sim_Ryuji · Obrigada_Ryuji_53 · Emoji_coxinha · Uma_piada · Porta_aberta · Combinado_Victor
 *  (Kaito_dormiu_407 = mesmo caso de Contou_Kaito_Ren; use Contou_Kaito_Ren nos testes.)
 */