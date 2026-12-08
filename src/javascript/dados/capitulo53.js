/*
 * =====================================================================
 *  CAPÍTULO 53 — Sábado livre
 *  Sábado, o dia seguinte ao Capítulo 52.
 * =====================================================================
 *
 *  ROTAS: usa a flag do Cap. 27 (Rota_Kaito · Rota_Takeo · Rota_Blake · Rota_Ryuji · Rota_Victor).
 *    O dia é com o Victor (combinado no Cap. 52: ferro-velho às 10h + pastel). Os outros aparecem por mensagem.
 *
 *  NARRAÇÃO: primeira pessoa, na voz da SN, no presente. Narração com respiro.
 *
 *  CONTEXTO (Cap. 52)
 *    • A mãe está no plantão (fora de cena). O Ren continua no sofá do 407.
 *    • Sexta à noite, a SN levou o Ren na lan. Na volta, um carro parado na esquina da padaria, vidro meio aberto.
 *    • O Kaito sabe do Ren se Contou_Kaito_Ren / Contou_depois / Conta_amanha / Avisou_Kaito_lan.
 *    • O Victor chamou a SN pro ferro-velho da avenida (Vai_ferro_velho / Ferro_velho_Takeo / Outro_sabado).
 *      É uma moto pra ele, do mesmo modelo da do pai, que vendeu a dele e foi embora. Falta o tanque original.
 *
 *  ACONTECIMENTO PRINCIPAL: à noite, a Serena posta a foto da SN de madrugada com um garoto de capuz.
 *    NINGUÉM SABE QUE É O REN (o rosto não aparece). E O KAITO ASSUME: "Era eu." — e a Serena responde que sabe que não era.
 *    → continua no 54.
 *
 *  REGRAS
 *    • Sem xadrez no Ren. O Ren não manda mensagem. Fala pouco. Sem narrar roupa. Sem flashback.
 *    • Kaito: poucas palavras, cuidado de amigo. Victor: chama todo mundo de gatinha/gatinho, brincalhão, desastrado,
 *      fala sem parar; só fica quieto quando o assunto é o pai.
 *      Ryuji: valentão de diretoria, protetor. Blake: sério, judô. Takeo: gentil, moto azul.
 *
 *  PERSONAGENS
 *    Ren, Kaito, Victor, Takeo, Mãe do Victor, Dono do ferro-velho. Ryuji, Blake e Serena só por mensagem/comentário.
 *    Ren e Victor aparecem com imagem (quem: "ren" / "victor"). Sem imagem: Mãe do Victor, Dono do ferro-velho.
 *
 *  CENÁRIOS
 *    quarto-sn · cozinha · sala-sn · frente-casa-sn · rua (ônibus, pastel) · galpao (ferro-velho) · quintal-victor (oficina) ·
 *    frente-casa-sn-tarde · cozinha-sn-noite · quarto-sn-noite · sala-sn-noite. Fim de semana: roupa "fora".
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
    c1_21: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Tô aqui embaixo. Desce quando puder.", proxima: "c2_01" },

    /* =================== CENA 2 — O LÁMEN =================== */
    c2_01: { tipo: "narracao", cenario: "frente-casa-sn", transicao: "tempo", legenda: "9h05 — Cena 2", sprite: "kaito", texto: "Lá embaixo, o sábado ainda está acordando. O Kaito está encostado na moto, segurando um pote embrulhado num pano de prato listrado, amarrado com um nó em cima. Ainda sai vapor pelo canto.", proxima: "c2_02" },
    c2_02: { quem: "kaito", texto: "Meu tio fez cedo. Disse que você anda comendo mal e que eu não saía da loja sem trazer isso.", proxima: "c2_03" },
    c2_03: { tipo: "narracao", texto: "Eu pego o pote. Está quente. Ele está com olheira de quem fechou a loja à uma da manhã.", proxima: "c2_04" },
    c2_04: { caminhos: [
      { flag: "Contou_Kaito_Ren", proxima: "c2_k01" },
      { flag: "Contou_depois", proxima: "c2_k01" },
      { flag: "Conta_amanha", proxima: "c2_k01" },
      { flag: "Avisou_Kaito_lan", proxima: "c2_k01" }
    ], proxima: "c2_n01" },

    // --- o Kaito sabe do Ren ---
    c2_k01: { quem: "kaito", texto: "E ele? Como passou a noite?", proxima: "c2_k02" },
    c2_k02: { quem: "eu", texto: "Ele fez ovo ontem. Hoje ele me mandou fazer. Está bem.", proxima: "c2_L01" },
    c2_L01: { quem: "eu", texto: "Kaito. Tem uma coisa que eu preciso te contar antes que você saiba de outro jeito.", proxima: "c2_L01c" },
    c2_L01c: { caminhos: [
      { flag: "Conto_amanha_lan", proxima: "c2_L02c" }
    ], proxima: "c2_L02" },
    c2_L02c: { quem: "kaito", texto: "A coisa que você ia me contar pessoalmente. Passei a noite lavando panela pensando no que era.", proxima: "c2_L03" },
    c2_L02: { quem: "kaito", texto: "Fala.", proxima: "c2_L03" },
    c2_L03: { quem: "eu", texto: "Ontem eu levei o Ren na lan. Às dez da noite. A pé. Só eu e ele. A gente ficou até meia-noite.", proxima: "c2_L04" },
    c2_L04: { tipo: "narracao", texto: "Ele não fala nada. Olha para a rua, depois para o pote na minha mão. O maxilar dele trava uma vez.", proxima: "c2_L05" },
    c2_L05: { quem: "kaito", texto: "Ele mal consegue subir uma escada. E tem gente procurando ele.", proxima: "c2_L06" },
    c2_L06: { quem: "kaito", texto: "Se alguém aparecesse naquela esquina, você ia brigar e segurar ele em pé ao mesmo tempo?", proxima: "c2_L07" },
    c2_L07: { quem: "eu", texto: "Ele estava há dias olhando pro teto. Eu achei que...", proxima: "c2_L08" },
    c2_L08: { quem: "kaito", texto: "Eu sei o que você achou. Não foi errado. Errado foi não me avisar. Eu estava a dez minutos de lá.", proxima: "c2_L09" },
    c2_L09: { tipo: "narracao", texto: "Ele não levanta a voz. O Kaito nunca levanta a voz. É pior assim.", proxima: "c2_L10" },
    c2_L10: { tipo: "pensamento", texto: "Ele tem razão. Eu sei que ele tem razão. Eu só não queria que ninguém precisasse cuidar da gente.", proxima: "c2_L11" },
    c2_L11: { quem: "kaito", texto: "Da próxima vez que sair de noite com ele, me manda uma mensagem. Só o lugar. Eu fico por perto, e ninguém precisa saber que eu estou lá.", proxima: "c2_L12" },
    c2_L12: { quem: "eu", texto: "Tá. Eu mando.", proxima: "c2_L13" },
    c2_L13: { tipo: "narracao", texto: "Ele faz que sim. O maxilar solta. Ele aponta o pote na minha mão com o queixo, como se a conversa tivesse sido sobre o lámen o tempo todo.", proxima: "c2_esc1" },

    // ▶ ESCOLHA 1 — Subir?
    c2_esc1: { escolhas: [
      { texto: "A. “Sobe. Toma café com a gente. Tem lámen pra três.”", proxima: "c2_ka1", pontos: { kaito: 3 }, flags: ["Kaito_subiu"] },
      { texto: "B. “Obrigada. Fala pro tio que eu agradeço.”", proxima: "c2_kb1", pontos: { kaito: 1 }, flags: [] },
      { texto: "C. “Você dormiu quanto? Vai pra casa dormir, Kaito.”", proxima: "c2_kc1", pontos: { kaito: 2 }, flags: ["Manda_dormir"] }
    ]},
    c2_ka1: { quem: "kaito", texto: "Ele não vai gostar de me ver na sala.", proxima: "c2_ka2" },
    c2_ka2: { quem: "eu", texto: "A sala é minha. E ele mal consegue levantar do sofá.", proxima: "c2_ka3" },
    c2_ka3: { quem: "kaito", texto: "Cinco minutos, então. Preciso abrir a loja às dez.", proxima: "c2_ka4" },
    c2_ka4: { sprite: "ren", cenario: "sala-sn", tipo: "narracao", texto: "Lá em cima, o Ren está sentado no sofá, de costas retas, como se tivesse ouvido a moto e se preparado. Os dois se olham. O Kaito na porta, com o capacete na mão. O Ren, com a mão na costela. Ninguém fala.", proxima: "c2_ka5" },
    c2_ka5: { quem: "kaito", texto: "...Bom dia.", proxima: "c2_ka6" },
    c2_ka6: { quem: "ren", texto: "...Bom dia.", proxima: "c2_ka7" },
    c2_ka7: { cenario: "cozinha", tipo: "narracao", texto: "Eu divido o lámen em três tigelas. O Kaito come de pé, encostado na pia. O Ren olha para a tigela antes de olhar para qualquer um.", proxima: "c2_ka8" },
    c2_ka8: { quem: "ren", texto: "Quanto eu devo?", proxima: "c2_ka9" },
    c2_ka9: { quem: "kaito", texto: "Nada. Meu tio não cobra comida de quem está machucado. Nunca cobrou de ninguém.", proxima: "c2_ka10" },
    c2_ka10: { quem: "ren", texto: "O tio da loja que eu...", proxima: "c2_ka11" },
    c2_ka11: { quem: "kaito", texto: "Ele sabe quem você é. Colocou ovo a mais mesmo assim. Come enquanto está quente.", proxima: "c2_ka12" },
    c2_ka12: { tipo: "narracao", texto: "O Ren come. Devagar, até o caldo. O Kaito lava a própria tigela sem ninguém pedir. Na porta, ele vira para mim.", proxima: "c2_ka13" },
    c2_ka13: { quem: "kaito", texto: "Ele não é quem eu achava. Continuo não gostando dele. Mas não é quem eu achava.", proxima: "c3_01" },
    c2_kb1: { quem: "kaito", texto: "Ele vai dizer que não precisa. Depois vai contar pra metade dos clientes que você agradeceu.", proxima: "c3_01" },
    c2_kc1: { quem: "kaito", texto: "Durmo depois do almoço, se o movimento deixar. No sábado nunca deixa.", proxima: "c3_01" },

    // --- o Kaito não sabe do Ren ---
    c2_n01: { quem: "kaito", texto: "Você está com cara de quem dormiu pouco.", proxima: "c2_n02" },
    c2_n02: { quem: "eu", texto: "Eu fui na lan ontem. Até meia-noite.", proxima: "c2_n03" },
    c2_n03: { quem: "kaito", texto: "Sozinha?", proxima: "c2_nesc" },

    // ▶ ESCOLHA 1 — Contar?
    c2_nesc: { escolhas: [
      { texto: "A. Contar tudo. “Não. Com o Ren. Ele está no meu sofá faz uns dias.”", proxima: "c2_na1", pontos: { kaito: 3 }, flags: ["Contou_hoje"] },
      { texto: "B. “Com um amigo.”", proxima: "c2_nb1", pontos: { kaito: 1 }, flags: ["Um_amigo"] },
      { texto: "C. “Sozinha.”", proxima: "c2_nc1", pontos: {}, flags: ["Mentiu_sozinha"] }
    ]},
    c2_na1: { tipo: "narracao", texto: "Ele não muda a cara. Mas para de piscar. Tira o capacete do guidão, coloca de volta. Tira de novo.", proxima: "c2_na2" },
    c2_na2: { quem: "kaito", texto: "Machucado como?", proxima: "c2_na3" },
    c2_na3: { quem: "eu", texto: "Costela. Olho roxo. Ele pediu pra eu não contar pra ninguém.", proxima: "c2_na4" },
    c2_na4: { quem: "kaito", texto: "...E eu sou ninguém, então. Tudo bem. Fica entre a gente. Mas da próxima vez que sair de noite com ele, me avisa antes.", proxima: "c3_01" },
    c2_nb1: { tipo: "narracao", texto: "Ele me olha por um tempo. Não pergunta qual amigo.", proxima: "c2_nb2" },
    c2_nb2: { quem: "kaito", texto: "Da próxima vez, me manda uma mensagem quando chegar. Só pra eu saber que você voltou.", proxima: "c3_01" },
    c2_nc1: { tipo: "narracao", texto: "Ele me olha por um tempo longo. Eu sei que ele não acredita. Ele também sabe que eu sei.", proxima: "c2_nc2" },
    c2_nc2: { quem: "kaito", texto: "Tá. Sozinha. ...Da próxima vez, me avisa quando chegar em casa.", proxima: "c3_01" },

    /* =================== CENA 3 — O COMBINADO =================== */
    c3_01: { tipo: "narracao", cenario: "cozinha", transicao: "tempo", legenda: "9h40 — Cena 3", sprite: "ren", texto: "Eu lavo as tigelas devagar, uma de cada vez. Quando eu olho o relógio da cozinha, faltam vinte para as dez. O Victor. O ferro-velho. O pastel. Eu não tinha esquecido. Eu só tinha deixado para depois.", proxima: "c3_02" },
    c3_02: { caminhos: [
      { flag: "Outro_sabado", proxima: "c3_o01" }
    ], proxima: "c3_03" },
    c3_o01: { tipo: "pensamento", texto: "Eu falei pra ele que esse sábado não dava. Ele respondeu que o ferro-velho não sai do lugar. Ele estava pronto pro não. Ele sempre está.", proxima: "c3_o02" },
    c3_o02: { tipo: "narracao", texto: "Eu pego o celular. Escrevo. Apago. Escrevo de novo.", proxima: "c3_o03" },
    c3_o03: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "mudei de ideia. o pastel ainda tá de pé?", proxima: "c3_o04" },
    c3_o04: { tipo: "narracao", texto: "Um minuto inteiro sem resposta. Depois, os três pontinhos aparecem e somem. Aparecem de novo.", proxima: "c3_o05" },
    c3_o05: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "GATINHA. Dez horas. No portão. Eu já ia mesmo assim, mas agora vou de banho tomado.", proxima: "c3_03" },
    c3_03: { quem: "eu", texto: "Ren. Eu combinei com o Victor. O ferro-velho da avenida. Às dez.", proxima: "c3_04" },
    c3_04: { quem: "ren", texto: "Vai.", proxima: "c3_05" },
    c3_05: { quem: "eu", texto: "Você vai ficar bem sozinho?", proxima: "c3_06" },
    c3_06: { quem: "ren", texto: "Eu fiquei sozinho a vida inteira. Vai. Leva o celular.", proxima: "c3_07" },
    c3_07: { tipo: "narracao", texto: "Ele fala isso olhando para o teto, como quem fala do tempo. Eu fico parada no meio da sala um segundo a mais do que devia.", proxima: "c3_esc" },

    // ▶ ESCOLHA 2 — Antes de sair
    c3_esc: { escolhas: [
      { texto: "A. Deixar o remédio separado, com um bilhete.", proxima: "c3_a1", pontos: {}, flags: ["Bilhete_remedio"] },
      { texto: "B. Deixar o meu celular velho carregando do lado dele.", proxima: "c3_b1", pontos: {}, flags: ["Celular_Ren"] },
      { texto: "C. “Eu volto antes de escurecer.”", proxima: "c3_c1", pontos: {}, flags: ["Volto_cedo"] }
    ]},
    c3_a1: { tipo: "narracao", texto: "Eu deixo o remédio das duas em cima da mesa, do lado de um copo d'água, com um bilhete em letra grande: “DUAS HORAS. NÃO ESQUECE.” Ele lê de longe.", proxima: "c3_a2" },
    c3_a2: { quem: "ren", texto: "Eu sei ler relógio.", proxima: "c3_a3" },
    c3_a3: { quem: "eu", texto: "Eu sei. O bilhete é pra mim. Pra eu parar de pensar nisso lá.", proxima: "c3_10" },
    c3_b1: { tipo: "narracao", texto: "Eu coloco o meu celular velho no carregador, do lado do sofá, com o meu número no topo da lista.", proxima: "c3_b2" },
    c3_b2: { quem: "ren", texto: "Eu não ligo pra ninguém.", proxima: "c3_b3" },
    c3_b3: { quem: "eu", texto: "Eu não estou pedindo pra você ligar pra ninguém. Estou pedindo pra ligar pra mim.", proxima: "c3_b4" },
    c3_b4: { tipo: "narracao", texto: "Ele não responde. Mas puxa o carregador um pouco mais para perto do travesseiro.", proxima: "c3_10" },
    c3_c1: { quem: "eu", texto: "Eu volto antes de escurecer.", proxima: "c3_c2" },
    c3_c2: { quem: "ren", texto: "Você não me deve horário.", proxima: "c3_c3" },
    c3_c3: { quem: "eu", texto: "Não é dever. É aviso.", proxima: "c3_c4" },
    c3_c4: { quem: "ren", texto: "...Antes de escurecer, então.", proxima: "c3_10" },
    c3_10: { caminhos: [
      { flag: "Ferro_velho_Takeo", proxima: "c3_t01" }
    ], proxima: "c3_11" },
    c3_t01: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu estou indo também! Com a caixa de ferramenta! Ela é pesada! Mas meio-dia eu tenho que voltar, a minha avó vai fazer bolo pra eu ligar a moto!", proxima: "c3_11" },
    c3_11: { tipo: "narracao", cenario: "rua", transicao: "tempo", legenda: "10h05", sprite: null, texto: "Eu pego o ônibus da esquina. Sábado de manhã, ônibus quase vazio, um senhor dormindo no banco da frente com a cabeça encostada no vidro. A avenida passa devagar: borracharia, igreja, uma loja de colchão com faixa de liquidação desde o ano passado. Eu fico pensando no pote de lámen ainda quente nas minhas mãos. No Ren sozinho no sofá.", proxima: "c3_12" },
    c3_12: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "tô no ônibus. atrasada uns dez minutos.", proxima: "c3_13" },
    c3_13: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Tô aqui faz vinte minutos, gatinha. Fiz amizade com um cachorro. Ele se chama Pneu. Fui eu que dei o nome.", proxima: "c3_14" },
    c3_14: { tipo: "pensamento", texto: "Vinte minutos. Ele chegou adiantado e vai fingir que chegou agora. O Victor escreve do jeito que fala: exagerando tudo, menos o que importa.", proxima: "fv_01" },

    /* =================== CENA 4 — O FERRO-VELHO =================== */
    fv_01: { tipo: "narracao", cenario: "galpao", transicao: "tempo", legenda: "10h12 — Cena 4", sprite: "victor", texto: "Eu desço dois pontos depois. O ferro-velho da avenida é um galpão sem parede de um lado, com pilhas de lata, roda empilhada até o teto e um cachorro magro dormindo no sol. Tem cheiro de ferrugem e óleo velho. O Victor está no portão, de pirulito na boca, explicando alguma coisa para o cachorro como se ele fosse cliente.", proxima: "fv_02" },
    fv_02: { quem: "victor", texto: "Gatinha! Doze minutos! Eu já ia chamar a polícia. O Pneu também ficou preocupado.", proxima: "fv_03" },
    fv_03: { quem: "eu", texto: "Eu avisei dez.", proxima: "fv_04" },
    fv_04: { quem: "victor", texto: "E eu contei os dois a mais, gatinha. Eu conto tudo. Menos dinheiro, isso quem conta é a minha mãe.", proxima: "fv_05" },
    fv_05: { quem: "eu", texto: "Pneu?", proxima: "fv_06" },
    fv_06: { quem: "victor", texto: "O cachorro. Ele não tinha nome, agora tem. Ele dormiu no meio da minha explicação, mas eu acho que gostou.", proxima: "fv_07" },
    fv_07: { caminhos: [
      { flag: "Ferro_velho_Takeo", proxima: "fv_t01" }
    ], proxima: "fv_10" },
    fv_t01: { tipo: "narracao", sprite: "takeo", texto: "Dois minutos depois, o Takeo, correndo pela calçada, com uma caixa de ferramenta vermelha maior que o braço que acabou de sarar.", proxima: "fv_t02" },
    fv_t02: { quem: "victor", texto: "TAKEO! Gatinho! Você trouxe... lixa?", proxima: "fv_t03" },
    fv_t03: { quem: "takeo", texto: "Sempre precisa de lixa.", proxima: "fv_t04" },
    fv_t04: { quem: "victor", texto: "Ninguém lixa nada em ferro-velho, gatinho. Aqui a gente só sofre.", proxima: "fv_t05" },
    fv_t05: { quem: "takeo", texto: "Então eu carrego. Eu vim pra aprender. E pra carregar.", proxima: "fv_10" },
    fv_10: { tipo: "narracao", sprite: "victor", texto: "O dono do ferro-velho está numa cadeira de praia, debaixo de um guarda-sol furado, ouvindo jogo num rádio de pilha. Ele levanta o boné quando vê o Victor.", proxima: "fv_11" },
    fv_11: { quem: "desconhecido", rotulo: "Dono do ferro-velho", texto: "O menino da oficina. Hoje veio com ajudante?", proxima: "fv_12" },
    fv_12: { quem: "victor", texto: "Ajudante não, seu Zé. Ela é a especialista. Eu sou só o rosto bonito da operação.", proxima: "fv_13" },
    fv_13: { quem: "eu", texto: "Especialista em quê?", proxima: "fv_14" },
    fv_14: { quem: "victor", texto: "Em escutar, gatinha. Você escuta motor. Pouca gente escuta. Hoje a gente vai escutar lata.", proxima: "fv_15" },
    fv_15: { tipo: "narracao", texto: "Ele anda pelo ferro-velho como quem conhece o lugar de cor e, mesmo assim, tropeça em três pneus no caminho, pedindo desculpa para cada um. Em cada tanque que encontra, ele bate de leve com o nó do dedo, encosta a orelha e segue.", proxima: "fv_16" },
    fv_16: { quem: "eu", texto: "O que você está fazendo?", proxima: "fv_17" },
    fv_17: { quem: "victor", texto: "Tanque bom tem som de sino. Tanque podre tem som de lata de biscoito. Eu aprendi isso com seis anos e nunca mais esqueci. É a única coisa que eu nunca esqueci. Bate nesse, gatinha.", proxima: "fv_esc" },

    // ▶ ESCOLHA 3 — O som do tanque
    fv_esc: { escolhas: [
      { texto: "A. Bater com o nó do dedo e escutar de verdade.", proxima: "fv_a1", pontos: { victor: 3 }, flags: ["Escutou_tanque"] },
      { texto: "B. Bater com vontade.", proxima: "fv_b1", pontos: { victor: 2 }, flags: ["Amassou_tanque"] },
      { texto: "C. “Isso é sério ou você está me zoando?”", proxima: "fv_c1", pontos: { victor: 2 }, flags: ["Zoando_Victor"] }
    ]},
    fv_a1: { tipo: "narracao", texto: "Eu bato. Uma vez. Fecho os olhos. O som sai curto, chocho, e morre antes de terminar.", proxima: "fv_a2" },
    fv_a2: { quem: "eu", texto: "Lata de biscoito.", proxima: "fv_a3" },
    fv_a3: { quem: "victor", texto: "...Lata de biscoito. GATINHA. Você tem ouvido de mecânico. Eu vou chorar.", proxima: "fv_a4" },
    fv_a4: { tipo: "narracao", texto: "Ele tira o pirulito da boca para comemorar, deixa cair no chão de terra e fica olhando para ele com luto verdadeiro.", proxima: "fv_20" },
    fv_b1: { tipo: "narracao", texto: "Eu bato. Forte demais. O tanque afunda com um barulho seco e fica lá, com a marca do meu dedo no meio.", proxima: "fv_b2" },
    fv_b2: { quem: "victor", texto: "...Tá. Esse não era o que a gente ia levar. Graças a Deus. Seu Zé, o senhor não viu nada!", proxima: "fv_b3" },
    fv_b3: { quem: "eu", texto: "Desculpa. Às vezes eu não sei a minha força.", proxima: "fv_b4" },
    fv_b4: { quem: "victor", texto: "Gatinha, eu sei. Eu vi a grade do estacionamento. Bate com o mindinho. O mindinho é inofensivo.", proxima: "fv_20" },
    fv_c1: { quem: "victor", texto: "Sério, gatinha! O meu pai fazia isso. Eu achava que era mágica. Depois eu descobri que era só ouvido.", proxima: "fv_c2" },
    fv_c2: { tipo: "narracao", texto: "Por um segundo, ele para de sorrir. Fala do pai como quem fala de uma ferramenta que perdeu: sem drama, mas sabendo exatamente em que gaveta ela ficava. Aí o sorriso volta, rápido, como se nunca tivesse saído.", proxima: "fv_20" },
    fv_20: { caminhos: [
      { flag: "Ferro_velho_Takeo", proxima: "fv_t10" }
    ], proxima: "fv_21" },
    fv_t10: { tipo: "narracao", sprite: "takeo", texto: "O Takeo bate em todos os tanques do corredor, um por um, com a orelha encostada, muito sério. Depois do décimo, ele levanta a cabeça.", proxima: "fv_t11" },
    fv_t11: { quem: "takeo", texto: "Todos parecem sino pra mim.", proxima: "fv_t12" },
    fv_t12: { quem: "victor", texto: "Porque você bate com carinho, gatinho. Tanque não quer carinho. Tanque quer respeito.", proxima: "fv_21" },
    fv_21: { tipo: "narracao", sprite: "victor", transicao: "tempo", legenda: "11h", texto: "Quase uma hora depois, no fundo do galpão, embaixo de uma pilha de porta de geladeira, ele para. Abaixa. Puxa com as duas mãos. A pilha inteira desmorona do lado dele, com um barulho de fim do mundo, e o seu Zé grita lá da cadeira. O Victor nem olha. Nas mãos dele, um tanque amassado, com ferrugem na borda e a tinta quase toda descascada. Dá para ver que um dia foi verde-escuro.", proxima: "fv_22" },
    fv_22: { tipo: "narracao", texto: "Ele bate com o nó do dedo. O som demora para morrer. Parece sino.", proxima: "fv_23" },
    fv_23: { tipo: "narracao", texto: "Ele fica agachado, com a mão em cima do tanque, por muito tempo. É a primeira vez no dia que ele fica quieto. O barulho da avenida lá fora parece longe.", proxima: "fv_24" },
    fv_24: { quem: "victor", texto: "Era dessa cor.", proxima: "fv_esc2" },

    // ▶ ESCOLHA 4 — O tanque
    fv_esc2: { escolhas: [
      { texto: "A. “Quando ela ligar, você vai mostrar pra ele?”", proxima: "fv_2a1", pontos: { victor: 2 }, flags: ["Mostrar_pai"] },
      { texto: "B. “Ela não precisa ser pra ninguém. Pode ser só sua.”", proxima: "fv_2b1", pontos: { victor: 3 }, flags: ["So_sua"] },
      { texto: "C. Pegar o outro lado do tanque e ajudar a carregar.", proxima: "fv_2c1", pontos: { victor: 3 }, flags: ["Carregou_tanque"] }
    ]},
    fv_2a1: { quem: "victor", texto: "Eu não sei onde ele mora. Mas eu sei o barulho do motor. Se ele passar perto, ele vai saber.", proxima: "fv_2a2" },
    fv_2a2: { quem: "eu", texto: "E você quer que ele saiba?", proxima: "fv_2a3" },
    fv_2a3: { quem: "victor", texto: "...Eu quero que ele escute. Só isso. Depois ele pode ir embora de novo. Ele é bom nisso.", proxima: "fv_30" },
    fv_2b1: { quem: "victor", texto: "...Ninguém nunca falou isso.", proxima: "fv_2b2" },
    fv_2b2: { tipo: "narracao", texto: "Ele fica olhando o tanque. Depois limpa a ferrugem da borda com a manga, devagar, como quem tira poeira de foto velha. Quando levanta a cabeça, funga alto e diz que é alergia a ferro-velho.", proxima: "fv_30" },
    fv_2c1: { tipo: "narracao", texto: "A gente levanta junto. Eu tomo cuidado para levantar só a minha metade.", proxima: "fv_2c2" },
    fv_2c2: { quem: "victor", texto: "...Valeu, gatinha. Você podia ter levantado sozinha. Eu sei que podia. Eu vi a grade.", proxima: "fv_2c3" },
    fv_2c3: { quem: "eu", texto: "Podia. Mas o tanque é seu. Eu só ajudo a carregar.", proxima: "fv_30" },
    fv_30: { tipo: "narracao", texto: "Na saída, o seu Zé pede oitenta. O Victor coloca a mão no peito como se tivesse levado um tiro. Oferece trinta. O seu Zé ri. O Victor ri mais alto. Os dois ficam rindo um da cara do outro enquanto o jogo do rádio vai para o intervalo.", proxima: "fv_31" },
    fv_31: { quem: "desconhecido", rotulo: "Dono do ferro-velho", texto: "Sessenta. É tanque original. Ninguém tem mais isso.", proxima: "fv_32" },
    fv_32: { quem: "victor", texto: "Seu Zé, gatinho, meu amigo. Por isso ninguém compra. Quarenta, e eu venho aqui toda semana fazer companhia pro senhor.", proxima: "fv_33" },
    fv_33: { tipo: "narracao", texto: "O dono olha para mim, como se eu fosse a juíza.", proxima: "fv_esc3" },

    // ▶ ESCOLHA 5 — A pechincha
    fv_esc3: { escolhas: [
      { texto: "A. Ficar quieta. O Victor sabe o que está fazendo.", proxima: "fv_3a1", pontos: { victor: 2 }, flags: ["Quieta_pechincha"] },
      { texto: "B. “Moço, olha a ferrugem na borda. Vai precisar de solda.”", proxima: "fv_3b1", pontos: { victor: 3 }, flags: ["Ferrugem_borda"] },
      { texto: "C. Tirar dez reais da mochila e completar.", proxima: "fv_3c1", pontos: { victor: 2 }, flags: ["Completou_dez"] }
    ]},
    fv_3a1: { tipo: "narracao", texto: "Eu fico quieta. O Victor também. O silêncio dura até o rádio voltar do intervalo. O dono suspira.", proxima: "fv_3a2" },
    fv_3a2: { quem: "desconhecido", rotulo: "Dono do ferro-velho", texto: "Quarenta e cinco. E leva esse menino daqui antes que ele me deixe sem nada.", proxima: "fv_40" },
    fv_3b1: { quem: "eu", texto: "Moço, olha a ferrugem na borda. Vai precisar de solda.", proxima: "fv_3b2" },
    fv_3b2: { tipo: "narracao", texto: "O Victor me olha de lado. O canto da boca dele sobe meio milímetro.", proxima: "fv_3b3" },
    fv_3b3: { quem: "desconhecido", rotulo: "Dono do ferro-velho", texto: "...Quarenta. Vocês dois juntos são piores que fiscal.", proxima: "fv_40" },
    fv_3c1: { tipo: "narracao", texto: "Eu tiro dez reais da mochila e coloco na mão do Victor. Ele olha o dinheiro como se fosse uma peça que ele não sabe onde encaixa.", proxima: "fv_3c2" },
    fv_3c2: { quem: "victor", texto: "Gatinha, não precisa!", proxima: "fv_3c3" },
    fv_3c3: { quem: "eu", texto: "Eu sei. É pelo pastel que você vai pagar sem me deixar pagar.", proxima: "fv_3c4" },
    fv_3c4: { quem: "victor", texto: "...Você está aprendendo rápido demais. Isso me assusta.", proxima: "fv_40" },
    fv_40: { caminhos: [
      { flag: "Ferro_velho_Takeo", proxima: "fv_t20" }
    ], proxima: "ps_01" },
    fv_t20: { tipo: "narracao", sprite: "takeo", texto: "O Takeo olha o celular e arregala os olhos.", proxima: "fv_t21" },
    fv_t21: { quem: "takeo", texto: "É meio-dia! A minha avó! Eu tenho que ligar a moto antes do bolo, ela já fez o bolo pra comemorar!", proxima: "fv_t22" },
    fv_t22: { tipo: "narracao", texto: "Ele deixa a caixa de ferramenta no chão, faz uma reverência rápida para o dono do ferro-velho, que não entende nada, e sai correndo pela calçada.", proxima: "fv_t23" },
    fv_t23: { quem: "victor", sprite: "victor", texto: "...O gatinho esqueceu a caixa.", proxima: "fv_t24" },
    fv_t24: { quem: "eu", texto: "Ele vai lembrar no meio do caminho.", proxima: "fv_t25" },
    fv_t25: { tipo: "narracao", texto: "Ele lembra no meio do quarteirão. Volta correndo. Pega a caixa. Vai de novo.", proxima: "ps_01" },

    /* =================== CENA 5 — O PASTEL =================== */
    ps_01: { tipo: "narracao", cenario: "rua", transicao: "tempo", legenda: "12h20 — Cena 5", sprite: "victor", texto: "Na barraca de pastel do lado do portão: banco de plástico, toldo listrado, óleo chiando. O tanque fica no chão, entre os nossos pés, como um terceiro cliente. O Victor pede carne com queijo sem perguntar o que eu quero. É o que eu ia pedir. Quando eu vou pegar o dinheiro, ele já pagou.", proxima: "ps_02" },
    ps_02: { quem: "eu", texto: "Como você sabia que eu ia pedir carne com queijo?", proxima: "ps_03" },
    ps_03: { quem: "victor", texto: "Gatinha. Toda quinta, na cantina, você olha o de frango, pensa, suspira e pega o de carne com queijo. Eu fico na fila atrás de você. Eu sei o pedido da escola inteira. O Ryuji pede dois e diz que um é pra Hana.", proxima: "ps_04" },
    ps_04: { quem: "eu", texto: "Você presta atenção em tudo?", proxima: "ps_05" },
    ps_05: { quem: "victor", texto: "Eu presto atenção em tudo. Menos nas aulas.", proxima: "ps_06" },
    ps_06: { tipo: "pensamento", texto: "Ele fala rindo. Mas eu lembro de todas as vezes em que ele sabia uma coisa que ninguém tinha contado pra ele.", proxima: "ps_07" },
    ps_07: { tipo: "narracao", texto: "A gente come olhando a avenida. O óleo do pastel escorre pelo pulso dele, ele tenta limpar e derruba o guaraná inteiro no próprio tênis. Ele olha para o tênis. Olha para mim. Dá de ombros e continua comendo. O Pneu acorda, atravessa a calçada e senta do lado do tanque, olhando para o pastel do Victor.", proxima: "ps_08" },
    ps_08: { quem: "victor", texto: "Não, Pneu. ...Não. Gatinho, você já comeu hoje, eu vi o pote. Não faz essa cara.", proxima: "ps_09" },
    ps_09: { tipo: "narracao", texto: "Ele dá a borda inteira para o cachorro mesmo assim.", proxima: "ps_10" },
    ps_10: { quem: "eu", texto: "Você é mole com cachorro.", proxima: "ps_11" },
    ps_11: { quem: "victor", texto: "Eu sou mole com quem fica esperando no portão, gatinha. Eu sei como é.", proxima: "ps_12" },
    ps_12: { tipo: "narracao", texto: "Ele fala isso e muda de assunto na mesma hora, apontando o tanque com o queixo.", proxima: "ps_13" },
    ps_13: { quem: "victor", texto: "Ela vai ser verde. Igual era. Eu tenho o nome da tinta anotado faz dois anos. Verde Floresta Escuro. Parece nome de perfume de tio.", proxima: "ps_esc" },

    // ▶ ESCOLHA 6 — No pastel
    ps_esc: { escolhas: [
      { texto: "A. “Ela vai ter nome? Moto tem que ter nome.”", proxima: "ps_a1", pontos: { victor: 3 }, flags: ["Nome_moto"] },
      { texto: "B. “Me conta do seu pai. Só se você quiser.”", proxima: "ps_b1", pontos: { victor: 2 }, flags: ["Pai_Victor"] },
      { texto: "C. “Quando ela ligar, eu quero estar lá.”", proxima: "ps_c1", pontos: { victor: 3 }, flags: ["Estar_la"] }
    ]},
    ps_a1: { quem: "victor", texto: "A do meu pai não tinha. Ele chamava de “ela”. Muito criativo, o meu pai.", proxima: "ps_a2" },
    ps_a2: { quem: "eu", texto: "Então a sua vai ter.", proxima: "ps_a3" },
    ps_a3: { quem: "victor", texto: "Você escolhe, gatinha. Regras: não pode ser nome de gente, nem de comida, nem Relâmpago, porque o Ryuji processa.", proxima: "ps_a4" },
    ps_a4: { quem: "eu", texto: "Caramelo.", proxima: "ps_a5" },
    ps_a5: { quem: "victor", texto: "Já é do cachorro. Do outro cachorro. Eu tenho muito cachorro na vida.", proxima: "ps_a6" },
    ps_a6: { quem: "eu", texto: "Sino. Porque ela é o único tanque que tocou.", proxima: "ps_a7" },
    ps_a7: { tipo: "narracao", texto: "Ele para de mastigar. Fica um tempo olhando o tanque no chão.", proxima: "ps_a8" },
    ps_a8: { quem: "victor", texto: "...Sino. Gatinha. Sino. Tá. Mas, na frente do Ryuji, ela se chama Trovão Assassino.", proxima: "ps_a9" },
    ps_a9: { tipo: "narracao", texto: "E ele ri. Alto, com a boca cheia, quase engasgando com o pastel. A moça da barraca ri junto, sem saber de quê.", proxima: "ps_20" },
    ps_b1: { tipo: "narracao", texto: "O sorriso dele some devagar. Ele mastiga. Engole. Fica olhando a avenida.", proxima: "ps_b2" },
    ps_b2: { quem: "victor", texto: "Ele consertava tudo. Rádio, ventilador, a moto dos vizinhos. Menos o que estava dentro de casa.", proxima: "ps_b3" },
    ps_b3: { quem: "victor", texto: "Um dia ele vendeu a moto. Eu achei que era pra pagar conta. Na semana seguinte, ele foi embora. Eu fiquei olhando o lugar na garagem onde ela ficava. Tinha uma mancha de óleo no chão. A minha mãe nunca lavou.", proxima: "ps_b4" },
    ps_b4: { quem: "eu", texto: "Victor...", proxima: "ps_b5" },
    ps_b5: { quem: "victor", texto: "Por isso eu quero ela de volta. Não ele. Ela. Pra mancha ter dona de novo.", proxima: "ps_b6" },
    ps_b6: { tipo: "narracao", texto: "Depois ele bate as mãos na calça, sorri de novo e pergunta se eu vou comer o resto do meu pastel. Eu entendo que a conversa acabou ali. E que ele nunca tinha contado isso pra ninguém em voz alta.", proxima: "ps_20" },
    ps_c1: { quem: "victor", texto: "...Gatinha, vai demorar. Meses. Falta carburador, falta banco, falta quase tudo. Falta a moto, se for pensar bem.", proxima: "ps_c2" },
    ps_c2: { quem: "eu", texto: "Eu espero.", proxima: "ps_c3" },
    ps_c3: { tipo: "narracao", texto: "Ele para de mastigar.", proxima: "ps_c4" },
    ps_c4: { quem: "victor", texto: "...Ninguém espera nada meu. Só a minha mãe. E ela espera eu lavar a louça.", proxima: "ps_c5" },
    ps_c5: { quem: "eu", texto: "Eu espero. Eu tenho tempo.", proxima: "ps_c6" },
    ps_c6: { quem: "victor", texto: "...Então você vai ser a primeira a ouvir. Antes da minha mãe. Ela vai brigar. Eu aguento. Eu sou forte. Mais ou menos.", proxima: "ps_20" },
    ps_20: { caminhos: [
      { flag: "Distraiu_Victor", proxima: "ps_21" },
      { flag: "Primo_gripado", proxima: "ps_21" },
      { flag: "Deixou_ver", proxima: "ps_21" }
    ], proxima: "ps_30" },
    ps_21: { quem: "victor", texto: "Gatinha. O gatinho de ontem. Da lan. Ele tá melhor?", proxima: "ps_22" },
    ps_22: { tipo: "narracao", texto: "Eu paro com o pastel na mão. Ele não olha para mim. Continua olhando a avenida, como se tivesse perguntado do tempo.", proxima: "ps_23" },
    ps_23: { quem: "victor", texto: "Não precisa falar quem é. Eu só perguntei se ele tá melhor.", proxima: "ps_24" },
    ps_24: { quem: "eu", texto: "...Está. Um pouco.", proxima: "ps_25" },
    ps_25: { quem: "victor", texto: "Bom. ...Bom. Agora me passa o vinagrete.", proxima: "ps_26" },
    ps_26: { tipo: "pensamento", texto: "Ele sabe. Eu não sei quanto. Mas ele não pergunta mais nada, e isso diz mais do que qualquer pergunta.", proxima: "ps_30" },
    ps_30: { tipo: "narracao", texto: "Quando o pastel acaba, ele levanta, pega o tanque e coloca debaixo do braço.", proxima: "ps_31" },
    ps_31: { quem: "victor", texto: "Bora pra oficina. A minha mãe quer te ver. Ela falou que, se eu fosse no ferro-velho com você e não te levasse lá, eu não entrava em casa.", proxima: "ps_32" },
    ps_32: { quem: "eu", texto: "Ela falou isso?", proxima: "ps_33" },
    ps_33: { quem: "victor", texto: "Ela falou pior. Com palavrão. Eu traduzi pra você.", proxima: "of_01" },

    /* =================== CENA 6 — A OFICINA =================== */
    of_01: { tipo: "narracao", cenario: "quintal-victor", transicao: "tempo", legenda: "13h30 — Cena 6", sprite: null, texto: "A rua das oficinas está do mesmo jeito: asfalto manchado de óleo, a loja de chaveiros do outro lado, o cachorro de pelúcia pendurado na porta. A placa azul está lá em cima. Um pouco torta no final. Eu sei exatamente qual letra.", proxima: "of_02" },
    of_02: { tipo: "narracao", foto: "caramelo", texto: "O Caramelo me vê da calçada e vem correndo, com o rabo batendo em tudo. Ele pula em mim, depois no tanque, depois em mim de novo.", proxima: "of_03" },
    of_03: { quem: "victor", texto: "Ele gosta mais de você do que de mim. Traidor. Eu te dou ração, Caramelo.", proxima: "of_04" },
    of_04: { quem: "eu", texto: "Ele gosta de todo mundo.", proxima: "of_05" },
    of_05: { quem: "victor", texto: "Não. Ele rosnou pro Ryuji. Eu dei um biscoito pra ele depois.", proxima: "of_06" },
    of_06: { quem: "desconhecido", rotulo: "Mãe do Victor", texto: "É ELA! A PADROEIRA! Victor, por que você não avisou que ela vinha? Eu estou de macacão!", proxima: "of_07" },
    of_07: { quem: "victor", texto: "Mãe, você sempre está de macacão.", proxima: "of_08" },
    of_08: { quem: "desconhecido", rotulo: "Mãe do Victor", texto: "Exatamente por isso! Entra, minha filha. Senta. Já almoçou? Pastel não é almoço. Pastel é lanche. Eu tenho arroz.", proxima: "of_09" },
    of_09: { tipo: "narracao", texto: "Na parede da oficina, do lado do quadro de ferramentas, tem uma foto minha. Do dia da placa: eu com a manga azul, olhando para cima. Alguém colocou uma moldura de plástico dourado.", proxima: "of_10" },
    of_10: { quem: "eu", texto: "Victor. Tem uma foto minha na parede.", proxima: "of_11" },
    of_11: { quem: "victor", texto: "Eu avisei, gatinha. Mandei áudio. Ninguém escuta os meus áudios.", proxima: "of_12" },
    of_12: { quem: "desconhecido", rotulo: "Mãe do Victor", texto: "Desde a placa, a oficina não parou. Três carros na semana. Duas motos. Um cortador de grama, que eu não sei consertar, mas consertei. Você dá sorte.", proxima: "of_13" },
    of_13: { tipo: "narracao", texto: "Ela me dá um prato de arroz com feijão que eu não pedi, e eu como inteiro, porque não tem como dizer não para essa mulher. O Victor encosta na bancada e come uma colherada direto da panela. Ela bate na mão dele com o pano de prato sem nem olhar.", proxima: "of_14" },
    of_14: { quem: "desconhecido", rotulo: "Mãe do Victor", texto: "E já que você está aqui: aquela vermelha está com um estalo que ninguém acha. Três dias. O Victor já deitou embaixo dela tantas vezes que eu vou cobrar aluguel.", proxima: "of_15" },
    of_15: { tipo: "narracao", sprite: "victor", texto: "O Victor deita no chão, embaixo da moto vermelha, só com as pernas de fora. Uma batida seca. “Ai.” Ele bateu a cabeça no motor. Depois sai, com graxa na bochecha e a mão na testa, e liga a moto. Um ronco. E, no meio do ronco, um estalo pequeno, irregular, quase escondido.", proxima: "of_16" },
    of_16: { quem: "victor", texto: "Ouviu, gatinha?", proxima: "of_esc" },

    // ▶ ESCOLHA 7 — O estalo
    of_esc: { escolhas: [
      { texto: "A. Fechar os olhos e escutar de verdade. “Vem lá de trás. Do lado esquerdo.”", proxima: "of_a1", pontos: { victor: 3 }, flags: ["Achou_barulho"] },
      { texto: "B. “Eu não ouço nada além de moto.”", proxima: "of_b1", pontos: { victor: 1 }, flags: [] },
      { texto: "C. “Você tem graxa na cara.”", proxima: "of_c1", pontos: { victor: 2 }, flags: ["Graxa_Victor"] }
    ]},
    of_a1: { tipo: "narracao", texto: "Ele me olha. Desliga o motor. Vai até o lado esquerdo, lá atrás, e passa a mão por baixo do para-lama. Volta com um parafuso solto entre os dedos.", proxima: "of_a2" },
    of_a2: { quem: "victor", texto: "...Três dias. TRÊS DIAS eu procurei isso. Você achou em dez segundos. Eu vou largar a oficina.", proxima: "of_a3" },
    of_a3: { quem: "eu", texto: "Eu escutei. Você mesmo falou que pouca gente escuta.", proxima: "of_a4" },
    of_a4: { quem: "victor", texto: "Gatinha. Eu não vou contar pra ninguém que você achou. Vou dizer que fui eu. Você vai deixar, né?", proxima: "of_a5" },
    of_a5: { quem: "desconhecido", rotulo: "Mãe do Victor", texto: "EU OUVI, VICTOR.", proxima: "of_20" },
    of_b1: { quem: "victor", texto: "Normal! Demora! Senta aí, gatinha. Me passa a chave dez. A da fita vermelha. Não, essa é a azul. A vermelha. Isso, a que eu derrubei.", proxima: "of_20" },
    of_c1: { quem: "victor", texto: "Eu sei. Eu deixo de propósito. Cliente confia mais em mecânico sujo.", proxima: "of_20" },
    of_20: { tipo: "narracao", transicao: "tempo", legenda: "15h30", texto: "Depois, a gente lixa o tanque no quintal da oficina, sentados em dois baldes virados. O balde dele vira duas vezes. Na terceira, ele desiste e senta no chão. A ferrugem sai em pó laranja e gruda no meu braço até o cotovelo. Embaixo, aparece um pedaço do verde-escuro antigo, do tamanho de uma moeda.", proxima: "of_21" },
    of_21: { quem: "victor", texto: "Ali! Gatinha, ali! A cor de verdade!", proxima: "of_22" },
    of_22: { tipo: "narracao", texto: "Ele passa o dedo em cima do verde, devagar. O rádio toca música velha. A mãe dele canta junto do outro lado da oficina, errando a letra de propósito.", proxima: "of_23" },
    of_23: { tipo: "narracao", texto: "A tarde passa assim. Ele trabalhando e falando sem parar: da moto, do Pneu, do Ryuji que pede dois pastéis, de uma cliente de setenta anos que ele chama de gatinha e que traz bolo toda semana. Eu passando ferramenta. O rádio tocando.", proxima: "of_24" },
    of_24: { quem: "victor", texto: "Gatinha, você está com ferrugem no nariz. Parece um palhaço triste.", proxima: "of_25" },
    of_25: { quem: "eu", texto: "E você está com graxa na cara desde as duas, e eu não falei nada.", proxima: "of_26" },
    of_26: { quem: "victor", texto: "Faz parte do uniforme. É o meu charme profissional.", proxima: "of_esc2" },

    // ▶ ESCOLHA 8 — No fim da tarde
    of_esc2: { escolhas: [
      { texto: "A. “Me ensina a trocar uma vela de motor.”", proxima: "of_2a1", pontos: { victor: 3 }, flags: ["Aprendeu_vela"] },
      { texto: "B. Tirar uma foto do tanque com o pedaço verde. “Pra comparar depois.”", proxima: "of_2b1", pontos: { victor: 2 }, flags: ["Foto_tanque"] },
      { texto: "C. Ficar com o Caramelo enquanto o Victor termina.", proxima: "of_2c1", pontos: { victor: 2 }, flags: ["Caramelo_tarde"] }
    ]},
    of_2a1: { tipo: "narracao", texto: "Ele me ensina sem pressa. Onde encaixa a chave, para que lado gira, quanto aperta. “Quando parar de girar fácil, mais um quarto. Só um quarto.” Eu aperto um quarto. Ele confere com a mão e não mexe em nada.", proxima: "of_2a2" },
    of_2a2: { quem: "victor", texto: "Primeira vela, gatinha. Agora você é perigosa. Mais perigosa. Você já era.", proxima: "of_2a3" },
    of_2a3: { quem: "desconhecido", rotulo: "Mãe do Victor", texto: "Eu sempre soube que ela era perigosa! Desde a placa!", proxima: "vt_01" },
    of_2b1: { tipo: "narracao", texto: "Eu tiro a foto. O tanque laranja de ferrugem, com o círculo verde no meio, como um olho.", proxima: "of_2b2" },
    of_2b2: { quem: "victor", texto: "Me manda, gatinha.", proxima: "of_2b3" },
    of_2b3: { quem: "eu", texto: "Pra quê?", proxima: "of_2b4" },
    of_2b4: { quem: "victor", texto: "Pra eu lembrar como ela era quando ninguém acreditava nela.", proxima: "vt_01" },
    of_2c1: { tipo: "narracao", texto: "Eu sento no chão da garagem e o Caramelo deita em cima dos meus pés, com o peso inteiro, como quem decide que eu não vou mais a lugar nenhum. Em dez minutos ele está roncando.", proxima: "of_2c2" },
    of_2c2: { quem: "victor", texto: "Pronto. Agora ele não deixa você ir embora. Problema seu, gatinha.", proxima: "of_2c3" },
    of_2c3: { quem: "eu", texto: "Ele ronca.", proxima: "of_2c4" },
    of_2c4: { quem: "victor", texto: "Puxou a minha mãe. Não conta pra ela. Ela me deserda.", proxima: "vt_01" },

    /* =================== A VOLTA =================== */
    vt_01: { tipo: "narracao", cenario: "rua", transicao: "tempo", legenda: "17h40", sprite: "victor", texto: "Ele me leva até o ponto a pé, empurrando a moto vermelha do cliente com o motor desligado, porque precisa testar o freio na descida. O freio funciona. Ele quase não: tropeça no meio-fio, se agarra no guidão, e a moto fica de pé por milagre. A rua das oficinas vai fechando as portas, uma por uma. O céu fica cor de ferrugem também.", proxima: "vt_02" },
    vt_02: { quem: "victor", texto: "Valeu, gatinha. Pelo tanque. Sério.", proxima: "vt_03" },
    vt_03: { quem: "eu", texto: "Eu só bati numa lata.", proxima: "vt_04" },
    vt_04: { quem: "victor", texto: "Você veio. O resto é lata.", proxima: "vt_05" },
    vt_05: { tipo: "narracao", texto: "O ônibus aparece na esquina. Ele levanta a mão antes de mim, para o motorista ver. Quando eu subo, ele grita “TCHAU, GATINHA!” tão alto que o motorista olha. Depois vira a moto para voltar. Mas, pela janela, eu vejo ele parar na esquina e olhar para trás. Uma vez. Só uma.", proxima: "vt_06" },
    vt_06: { tipo: "narracao", sprite: null, texto: "No ônibus, eu abro o celular. A tarde de todo mundo chegou de uma vez.", proxima: "vt_07" },
    vt_07: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "[áudio de 40 segundos: um motor ligando, alguém gritando, e uma senhora dizendo que o bolo afundou] ELA LIGOU.", proxima: "vt_08" },
    vt_08: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "socorro. carta. diretor. ...deixa. o Blake me ajudou. ficou parecendo que eu sou uma pessoa. não conta pra ninguém.", proxima: "vt_09" },
    vt_09: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Treino aberto hoje. Um menino do primeiro ano caiu certo na primeira vez. Lembrei de você.", proxima: "vt_10" },
    vt_10: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Sábado lotado. Meu tio cantou a tarde inteira e eu lavei cento e quarenta tigelas. Chegou bem em casa?", proxima: "vt_esc" },

    // ▶ ESCOLHA 9 — Quem responder primeiro
    vt_esc: { escolhas: [
      { texto: "A. O Takeo. “Eu ouvi o motor daqui. Parabéns.”", proxima: "vt_a1", pontos: { takeo: 2 }, flags: ["Respondeu_Takeo_53"] },
      { texto: "B. O Ryuji. “Eu sempre soube que você era uma pessoa.”", proxima: "vt_b1", pontos: { ryuji: 2 }, flags: ["Respondeu_Ryuji_53"] },
      { texto: "C. O Kaito. “Cento e quarenta?? Dorme.”", proxima: "vt_c1", pontos: { kaito: 2 }, flags: ["Respondeu_Kaito_53"] },
      { texto: "D. O Blake. “Eu caio certo até hoje.”", proxima: "vt_d1", pontos: { blake: 2 }, flags: ["Respondeu_Blake_53"] }
    ]},
    vt_a1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu chorei um pouco. Foi o cheiro de gasolina. E o bolo.", proxima: "vt_20" },
    vt_b1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "NÃO CONTA.", proxima: "vt_20" },
    vt_c1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Vou tentar. Ele começou a cantar de novo.", proxima: "vt_20" },
    vt_d1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Eu sei. Você bate o braço forte demais.", proxima: "vt_20" },
    vt_20: { tipo: "narracao", cenario: "frente-casa-sn-tarde", transicao: "tempo", legenda: "18h20", sprite: null, texto: "Eu desço na esquina quando o sol já está quase indo. Subo a escada devagar, com ferrugem no braço e cheiro de óleo no cabelo.", proxima: "vt_20b" },
    vt_20b: { tipo: "narracao", cenario: "sala-sn", sprite: "ren", texto: "Lá dentro, o Ren está acordado. Ele olha para o meu nariz.", proxima: "vt_21" },
    vt_21: { quem: "ren", texto: "Você está laranja.", proxima: "vt_22" },
    vt_22: { quem: "eu", texto: "É ferrugem. É uma longa história.", proxima: "vt_23" },
    vt_23: { quem: "ren", texto: "...Lava antes de sentar no meu sofá.", proxima: "vt_24" },
    vt_24: { quem: "eu", texto: "O sofá é meu.", proxima: "vt_25" },
    vt_25: { quem: "ren", texto: "Esta semana não.", proxima: "c5_01" },

    /* =================== CENA 7 — A NOITE =================== */
    c5_01: { tipo: "narracao", cenario: "cozinha-sn-noite", transicao: "tempo", legenda: "Sábado, 21h — Cena 7", sprite: "ren", texto: "À noite, a casa está quieta. Eu e o Ren na cozinha, com dois copos de leite morno. Lá fora, uma moto passa longe.", proxima: "c5_02" },
    c5_02: { quem: "ren", texto: "Como foi a sua tarde?", proxima: "c5_03" },
    c5_03: { tipo: "narracao", texto: "Ele pergunta como quem não sabe se pode perguntar. É a primeira vez que ele me pergunta alguma coisa sobre mim.", proxima: "c5_04" },
    c5_04: { quem: "eu", texto: "Foi boa. ...Ninguém nunca te pergunta como foi a sua tarde, né?", proxima: "c5_05" },
    c5_05: { quem: "ren", texto: "Não. Por isso eu perguntei. Pra ver como é.", proxima: "c5_06" },
    c5_06: { quem: "eu", texto: "E como é?", proxima: "c5_07" },
    c5_07: { quem: "ren", texto: "...Estranho. Bom. Estranho.", proxima: "c6_01" },

    /* =================== CENA 8 — A FOTO =================== */
    c6_01: { tipo: "narracao", transicao: "tempo", legenda: "22h40 — Cena 8", texto: "O meu celular vibra em cima da mesa. Depois de novo. Depois sem parar.", proxima: "c6_02" },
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

    // ▶ ESCOLHA 10 — O que fazer
    c6_esc3: { escolhas: [
      { texto: "A. Escrever no grupo. “É um amigo. Ele estava passando mal. Eu levei pra casa.”", proxima: "c6_a01", pontos: {}, flags: ["Amigo_mal"] },
      { texto: "B. Não responder no grupo. Ligar pro Kaito.", proxima: "c6_b01", pontos: { kaito: 2 }, flags: ["Ligou_Kaito_foto"] },
      { texto: "C. Não fazer nada. Desligar o celular. Ela quer que eu reaja.", proxima: "c6_c01", pontos: {}, flags: ["Desligou_foto"] }
    ]},
    c6_a01: { quem: "mensagem", rotulo: "Mensagem — SN (grupo dos meninos)", texto: "é um amigo. ele estava passando mal. eu levei pra casa.", proxima: "c6_a02" },
    c6_a02: { quem: "mensagem", rotulo: "Mensagem — Ryuji (grupo dos meninos)", texto: "que amigo? a gente conhece?", proxima: "c6_a03" },
    c6_a03: { tipo: "narracao", texto: "Eu fico olhando a pergunta. Os três pontinhos do Ryuji aparecem e somem. Aparecem de novo. E então outra mensagem chega antes da minha.", proxima: "c6_20" },
    c6_b01: { tipo: "narracao", texto: "Eu ligo. Ele atende no primeiro toque. Ao fundo, barulho de panela parando.", proxima: "c6_b02" },
    c6_b02: { quem: "kaito", texto: "Eu vi. Tô olhando agora.", proxima: "c6_b03" },
    c6_b03: { quem: "eu", texto: "Kaito, o Ryuji—", proxima: "c6_b04" },
    c6_b04: { quem: "kaito", texto: "Eu sei. Pode desligar. Eu resolvo.", proxima: "c6_20" },
    c6_c01: { tipo: "narracao", texto: "Eu desligo a tela e viro o celular para baixo. Trinta segundos depois, o meu celular velho, o que o Ren está usando, acende em cima do sofá com a notificação do grupo. Eu ainda estou logada nele. Eu leio de longe.", proxima: "c6_20" },

    // (todas as opções continuam aqui)
    c6_20: { quem: "mensagem", rotulo: "Mensagem — Kaito (grupo dos meninos)", texto: "Era eu.", proxima: "c6_21" },
    c6_21: { tipo: "narracao", texto: "O grupo para. Ninguém digita. Por um minuto inteiro, nada.", proxima: "c6_22" },
    c6_22: { quem: "mensagem", rotulo: "Mensagem — Kaito (grupo dos meninos)", texto: "Passei na lan depois de fechar a loja, ela estava lá e eu levei até a esquina. Estava frio, eu estava de capuz. É isso.", proxima: "c6_23" },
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
    c6_27k: { quem: "mensagem", rotulo: "Mensagem — Kaito (só pra SN)", texto: "Não fala nada. Deixa assim. Ele precisa se recuperar sem ninguém atrás dele.", proxima: "c6_30" },
    c6_27n: { quem: "mensagem", rotulo: "Mensagem — Kaito (só pra SN)", texto: "Eu não sei quem é. Você me conta quando quiser. Até lá, fui eu.", proxima: "c6_30" },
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
    rk_02: { quem: "kaito", texto: "Ela viu o post antes de todo mundo. Ficou esperando eu escrever. E eu escrevi.", proxima: "rk_esc" },
    rk_esc: { escolhas: [
      { texto: "A. “Você não devia ter mentido por mim.”", proxima: "rk_a1", pontos: { kaito: 2 }, flags: ["Nao_devia_mentir"] },
      { texto: "B. “Obrigada, Kaito.”", proxima: "rk_b1", pontos: { kaito: 3 }, flags: ["Obrigada_mentira"] },
      { texto: "C. “O que a gente faz agora?”", proxima: "rk_c1", pontos: { kaito: 3 }, flags: ["Faz_agora"] }
    ]},
    rk_a1: { quem: "kaito", texto: "Eu sei. E mentiria de novo.", proxima: "r_fim" },
    rk_b1: { quem: "kaito", texto: "Não precisa agradecer. Ainda tem a segunda-feira.", proxima: "r_fim" },
    rk_c1: { quem: "kaito", texto: "Segunda, seis e cinquenta, aqui embaixo. A gente resolve no caminho.", proxima: "r_fim" },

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
    rv_02: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Gatinha. Eu sei quem era. Eu não vou falar. Nem pra você. Só queria que você soubesse que eu sei e que eu não vou falar.", proxima: "rv_esc" },
    rv_esc: { escolhas: [
      { texto: "A. “Obrigada, Victor.”", proxima: "rv_a1", pontos: { victor: 3 }, flags: ["Obrigada_Victor_53"] },
      { texto: "B. “Como você sabe?”", proxima: "rv_b1", pontos: { victor: 2 }, flags: ["Como_sabe_Victor"] },
      { texto: "C. “E a Serena? Ela sabe?”", proxima: "rv_c1", pontos: { victor: 2 }, flags: ["Serena_sabe"] }
    ]},
    rv_a1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Não agradece, gatinha. Eu falo muito, mas sei a hora de calar. É o meu único talento além de moto.", proxima: "r_fim" },
    rv_b1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "O jeito de segurar a costela. Eu vi na lan. Hoje vi de novo, na foto. Eu presto atenção em tudo, lembra? Menos nas aulas.", proxima: "r_fim" },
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
 *  • LÁMEN: o Kaito trouxe o pote do tio. Se já sabia do Ren, a SN conta da lan (sexta, 22h, sem avisar). Ele não gosta:
 *    "Errado foi não me avisar. Eu estava a dez minutos de lá." Se Conto_amanha_lan, ele lembra da promessa.
 *    Se sabia do Ren: Kaito_subiu (Kaito e Ren no mesmo cômodo: "Ele não é o que eu achava.")
 *    Se não sabia: Contou_hoje / Um_amigo / Mentiu_sozinha.
 *  • ANTES DE SAIR: (Bilhete_remedio / Celular_Ren / Volto_cedo). Se Outro_sabado, ela muda de ideia e vai mesmo assim.
 *  • FERRO-VELHO com o Victor (e o Takeo, se Ferro_velho_Takeo; ele sai ao meio-dia pra ligar a moto).
 *    "Tanque bom tem som de sino." (Escutou_tanque / Amassou_tanque / Zoando_Victor). O tanque verde-escuro: "Era dessa cor."
 *    (Mostrar_pai / So_sua / Carregou_tanque). Pechincha (Quieta_pechincha / Ferrugem_borda / Completou_dez).
 *  • PASTEL: "Só no que faz barulho diferente." (Nome_moto: a moto se chama Sino / Pai_Victor: a mancha de óleo / Estar_la).
 *    Se ele viu o Ren na lan: "O cara de ontem. Ele está melhor?"
 *  • OFICINA: a mãe do Victor ("A PADROEIRA!"), a foto da SN na parede. O estalo da moto vermelha (Achou_barulho / Graxa_Victor).
 *    Lixando o tanque: um pedaço do verde antigo. (Aprendeu_vela / Foto_tanque / Caramelo_tarde).
 *  • VOLTA: "Você veio. O resto é lata." Mensagens: Takeo ligou a moto · Ryuji e a carta (o Blake ajudou) · Blake no treino ·
 *    Kaito lavou 140 tigelas. (Respondeu_Takeo_53 / Respondeu_Ryuji_53 / Respondeu_Kaito_53 / Respondeu_Blake_53).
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
 *  1 O lámen (subir / contar) · 2 Antes de sair · 3 O som do tanque · 4 O tanque · 5 A pechincha · 6 No pastel ·
 *  7 O estalo · 8 No fim da tarde · 9 Quem responder · 10 A foto · Rota
 *
 * FLAGS NOVAS
 *  Kaito_subiu · Manda_dormir · Contou_hoje · Um_amigo · Mentiu_sozinha
 *  Bilhete_remedio · Celular_Ren · Volto_cedo · Escutou_tanque · Amassou_tanque · Zoando_Victor
 *  Mostrar_pai · So_sua · Carregou_tanque · Quieta_pechincha · Ferrugem_borda · Completou_dez
 *  Nome_moto · Pai_Victor · Estar_la · Achou_barulho · Graxa_Victor · Aprendeu_vela · Foto_tanque · Caramelo_tarde
 *  Respondeu_Takeo_53 · Respondeu_Ryuji_53 · Respondeu_Kaito_53 · Respondeu_Blake_53 · Amigo_mal · Ligou_Kaito_foto · Desligou_foto
 *  Nao_devia_mentir · Obrigada_mentira · Faz_agora · Acredita_Takeo · Conta_segunda_Takeo · Ligou_moto
 *  Conta_segunda_Blake · Confia_mais_Blake · Conta_Ryuji_Blake · Segura_Ryuji · Precisava_ajuda · Serena_mente
 *  Obrigada_Victor_53 · Como_sabe_Victor · Serena_sabe
 */