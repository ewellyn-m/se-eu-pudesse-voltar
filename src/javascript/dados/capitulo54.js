/*
 * =====================================================================
 *  CAPÍTULO 54 — Quem estava de capuz
 *  Domingo, o dia seguinte ao Capítulo 53.
 * =====================================================================
 *
 *  ROTAS: usa a flag do Cap. 27 (Rota_Kaito · Rota_Takeo · Rota_Blake · Rota_Ryuji · Rota_Victor).
 *
 *  NARRAÇÃO: primeira pessoa, na voz da SN, no presente. Narração com respiro.
 *
 *  CONTEXTO (Cap. 53)
 *    • Sábado à noite, a Serena postou a foto da SN com um encapuzado. Ninguém sabe que é o Ren.
 *    • O Kaito escreveu no grupo: "Era eu." A Serena comentou que ele estava na loja lavando panela à meia-noite.
 *    • A mãe da SN está de plantão (fora de cena). O Ren continua no sofá do 407.
 *
 *  ACONTECIMENTO PRINCIPAL: os meninos vão até a casa da SN, o Ryuji principalmente, por curiosidade e na brincadeira,
 *    querendo saber quem é o encapuzado. A SN CONTA QUE É O REN. O Ryuji fica o mais chateado de todos e vai embora.
 *    Os outros ficam. Eles entendem, mas não perdoam o Ren. A SN conversa em particular com o Takeo e pede desculpas.
 *    Conta o que o Ren contou da infância: que eles se conheceram pequenos, e que ela foi embora e deixou ele sozinho.
 *    "Não justifica nada. Mas eu não consegui fechar os olhos."
 *
 *  REGRAS
 *    • Sem xadrez no Ren. O Ren fala pouco. Sem narrar roupa. Sem flashback (a infância é contada em diálogo).
 *    • Kaito: poucas palavras. Ryuji: valentão, protetor do Takeo. Blake: sério. Victor: observador. Takeo: gentil, ferido.
 *
 *  PERSONAGENS
 *    Ren, Kaito, Ryuji, Blake, Victor, Takeo. Ren e Victor aparecem com imagem (quem: "ren" / "victor").
 *
 *  CENÁRIOS
 *    sala-sn · cozinha · escada-predio · quarto-sn-noite · sala-sn-noite. Domingo: roupa "fora".
 *
 */
Roteiro.registrar("capitulo54", {
  inicio: "c1_01",
  cenas: {

    /* =================== CENA 1 — DOMINGO =================== */
    c1_01: { roupa: "fora", tipo: "narracao", cenario: "sala-sn", transicao: "tempo", legenda: "Domingo, 10h — Cena 1", sprite: null, texto: "Eu durmo pouco. Acordo com o celular ainda na mão e o leite seco na mesa da cozinha, onde o copo rachou ontem à noite. O post sumiu ontem à noite. O print do comentário da Serena, não. Está rodando em todo grupo da escola.", proxima: "c1_02" },
    c1_02: { sprite: "ren", tipo: "narracao", texto: "Na sala, o Ren está acordado. Sentado no sofá, com os pés no chão, como quem está pronto para sair a qualquer momento.", proxima: "c1_03" },
    c1_03: { quem: "ren", texto: "Eu posso ir embora hoje. A costela aguenta a escada.", proxima: "c1_04" },
    c1_04: { quem: "eu", texto: "Aguenta? Ontem você chorou pra sentar.", proxima: "c1_05" },
    c1_05: { quem: "ren", texto: "Eu não chorei. O olho lacrimejou.", proxima: "c1_06" },
    c1_06: { quem: "eu", texto: "Ren. Você não vai embora por causa de uma foto.", proxima: "c1_07" },
    c1_07: { quem: "ren", texto: "Não é a foto. É o Kaito. Ele mentiu por mim na frente dos amigos dele. E foi pego. Agora ele vai ter que explicar. Por minha causa.", proxima: "c1_08" },
    c1_08: { tipo: "narracao", texto: "Eu não tenho resposta. Eu faço café. Ele toma. Ninguém fala mais nada até o celular vibrar.", proxima: "c1_09" },
    c1_09: { quem: "mensagem", rotulo: "Mensagem — Ryuji (grupo dos meninos)", texto: "domingo. tédio. eu vou na casa da SN conhecer o encapuzado misterioso. quem vem?", proxima: "c1_10" },
    c1_10: { quem: "mensagem", rotulo: "Mensagem — Ryuji (grupo dos meninos)", texto: "brincadeira. ou não. eu levo coxinha.", proxima: "c1_11" },
    c1_11: { quem: "mensagem", rotulo: "Mensagem — Victor (grupo dos meninos)", texto: "Ryuji.", proxima: "c1_12" },
    c1_12: { quem: "mensagem", rotulo: "Mensagem — Ryuji (grupo dos meninos)", texto: "o Kaito mentiu pra gente ontem. eu quero saber por quem. eu tô saindo de casa.", proxima: "c1_13" },
    c1_13: { quem: "mensagem", rotulo: "Mensagem — Blake (grupo dos meninos)", texto: "Eu vou junto. Pra você não fazer besteira.", proxima: "c1_14" },
    c1_14: { tipo: "pensamento", texto: "Brincadeira. Ou não. O Ryuji não sabe que, do outro lado da porta, tem exatamente a pessoa que ele mais odeia no mundo.", proxima: "c1_esc1" },

    // ▶ ESCOLHA 1 — Antes deles chegarem
    c1_esc1: { escolhas: [
      { texto: "A. Avisar o Ren. “Eles estão vindo. Você pode ficar no meu quarto.”", proxima: "c1_1a1", pontos: {}, flags: ["Ren_no_quarto"] },
      { texto: "B. Avisar o Kaito. “O Ryuji está vindo aqui.”", proxima: "c1_1b1", pontos: { kaito: 2 }, flags: ["Avisou_Kaito_54"] },
      { texto: "C. Não esconder nada. “Ren. Eles vão saber hoje. De mim.”", proxima: "c1_1c1", pontos: {}, flags: ["Nao_esconder"] }
    ]},
    c1_1a1: { quem: "ren", texto: "Eu não vou me esconder no seu quarto. Se eles vierem, eles vêm.", proxima: "c1_20" },
    c1_1b1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Eu sei. Eu estou indo também. Chego antes dele.", proxima: "c1_20" },
    c1_1c1: { tipo: "narracao", texto: "Ele me olha por muito tempo. Depois faz que sim, uma vez, devagar.", proxima: "c1_1c2" },
    c1_1c2: { quem: "ren", texto: "De você. Tá. Melhor de você do que de uma foto.", proxima: "c1_20" },

    /* =================== CENA 2 — A PORTA =================== */
    c1_20: { tipo: "narracao", transicao: "tempo", legenda: "11h — Cena 2", texto: "Às onze, a campainha. Pelo olho mágico, o corredor está cheio. O Ryuji na frente, com um saco de papel engordurado na mão. O Blake atrás. O Victor encostado na parede. O Takeo por último. E o Kaito subindo a escada, dois degraus de cada vez.", proxima: "c1_21" },
    c1_21: { tipo: "narracao", texto: "Eu abro só uma fresta. O Ryuji enfia a cara na fresta, sorrindo.", proxima: "c1_22" },
    c1_22: { quem: "ryuji", sprite: "ryuji", texto: "Bom dia, vizinha. Eu trouxe coxinha. Cadê ele? O encapuzado. Eu quero conhecer o meu rival.", proxima: "c1_23" },
    c1_23: { quem: "eu", texto: "Ryuji...", proxima: "c1_24" },
    c1_24: { quem: "ryuji", texto: "O Kaito mentiu pra gente. O Kaito nunca mente. Então quem quer que seja, deve ser muito importante. Eu fiquei curioso. Só isso. Eu juro que é só isso.", proxima: "c1_25" },
    c1_25: { tipo: "narracao", sprite: "kaito", texto: "O Kaito chega no corredor e para do meu lado da porta. Não fala nada. Só fica ali.", proxima: "c1_26" },
    c1_26: { quem: "ryuji", sprite: "ryuji", texto: "Até você, Kaito? Sério? Quem é que vale uma mentira sua?", proxima: "c1_27" },
    c1_27: { tipo: "pensamento", texto: "Eu posso fechar a porta. Eu posso mentir de novo. Eu posso deixar o Kaito carregando essa mentira sozinho. Ou eu posso abrir.", proxima: "c1_esc2" },

    // ▶ ESCOLHA 2 — Como contar
    c1_esc2: { escolhas: [
      { texto: "A. Abrir a porta inteira. Deixar eles verem o sofá.", proxima: "c2_a01", pontos: {}, flags: ["Abriu_porta"] },
      { texto: "B. Sair pro corredor e fechar a porta atrás de mim. Contar ali, primeiro.", proxima: "c2_b01", pontos: {}, flags: ["Contou_corredor"] },
      { texto: "C. Olhar pro Kaito antes. “Eu conto. Não é sua mentira pra carregar.”", proxima: "c2_c01", pontos: { kaito: 3 }, flags: ["Nao_e_sua_mentira"] }
    ]},
    c2_a01: { tipo: "narracao", texto: "Eu abro a porta inteira. O corredor inteiro vê a sala. O sofá. O cobertor bom. O gelo derretido numa vasilha no chão. E o Ren, sentado, com a mão na costela, olhando para eles.", proxima: "c2_10" },
    c2_b01: { tipo: "narracao", texto: "Eu saio para o corredor e fecho a porta atrás de mim. Os cinco olhando para mim, apertados entre a parede e a escada.", proxima: "c2_b02" },
    c2_b02: { quem: "eu", texto: "Era o Ren.", proxima: "c2_b03" },
    c2_b03: { tipo: "narracao", texto: "Silêncio. O Ryuji para de sorrir. E aí, atrás de mim, a porta abre sozinha. O Ren, de pé, segurando a maçaneta e a costela ao mesmo tempo.", proxima: "c2_b04" },
    c2_b04: { quem: "ren", texto: "Ela não precisa falar por mim no corredor.", proxima: "c2_10" },
    c2_c01: { quem: "eu", texto: "Eu conto. Não é sua mentira pra carregar.", proxima: "c2_c02" },
    c2_c02: { quem: "kaito", texto: "...Tá.", proxima: "c2_c03" },
    c2_c03: { tipo: "narracao", texto: "Ele dá um passo para trás. Eu abro a porta inteira. O sofá. O cobertor. O Ren, sentado, olhando para eles.", proxima: "c2_c04" },
    c2_c04: { quem: "eu", texto: "Era o Ren. Ele está aqui faz uns dias. O Kaito mentiu porque eu pedi. A culpa é minha.", proxima: "c2_10" },

    // (todas as opções continuam aqui)
    c2_10: { tipo: "narracao", sprite: "ryuji", texto: "O saco de coxinha escorrega da mão do Ryuji e cai no chão do corredor. Ninguém pega.", proxima: "c2_11" },
    c2_11: { quem: "ryuji", texto: "...Não.", proxima: "c2_12" },
    c2_12: { quem: "ryuji", texto: "Não. Não, não, não. O Ren? O REN? No seu sofá? Com o seu cobertor?", proxima: "c2_13" },
    c2_13: { tipo: "narracao", texto: "Ele olha para mim. Para o Kaito. Para o Ren. Para o Takeo, atrás dele. E a cara dele muda. A brincadeira some inteira. Fica só uma coisa crua.", proxima: "c2_14" },
    c2_14: { quem: "ryuji", texto: "Você sabe o que ele fez com o Takeo. Você sabe. Você estava lá quando o Takeo voltou com aquela cara. E você trouxe ele pra cá. Pra sua casa.", proxima: "c2_15" },
    c2_15: { quem: "ryuji", texto: "E você, Kaito. Você mentiu pra gente. Por ELE.", proxima: "c2_16" },
    c2_16: { quem: "kaito", texto: "Eu menti por ela.", proxima: "c2_17" },
    c2_17: { quem: "ryuji", texto: "Dá no mesmo!", proxima: "c2_18" },
    c2_18: { tipo: "narracao", sprite: null, texto: "A voz dele ecoa no corredor. Uma porta do quarto andar abre um dedo e fecha de novo. O Ren levanta do sofá, devagar, com a mão na costela, e vem até a porta.", proxima: "c2_19" },
    c2_19: { quem: "ren", texto: "Ele tem razão. Pode gritar comigo. Não com ela.", proxima: "c2_20" },
    c2_20: { tipo: "narracao", sprite: "ryuji", texto: "O Ryuji olha para ele. O punho dele fecha. Ele dá um passo. O Blake segura o ombro dele, sem força, só encostando.", proxima: "c2_21" },
    c2_21: { quem: "blake", sprite: "blake", texto: "Ele está quebrado, Ryuji.", proxima: "c2_22" },
    c2_22: { quem: "ryuji", sprite: "ryuji", texto: "Eu sei que ele está quebrado. Eu não vou bater nele. Eu não bato em quem está no chão. Mas eu também não fico aqui.", proxima: "c2_23" },
    c2_23: { tipo: "narracao", texto: "Ele olha para mim uma última vez. Não é raiva. É mágoa. É a cara de quem confiava em alguém e não entende mais nada.", proxima: "c2_24" },
    c2_24: { quem: "ryuji", texto: "Eu achei que você era da gangue.", proxima: "c2_esc3" },

    // ▶ ESCOLHA 3 — O Ryuji indo embora
    c2_esc3: { escolhas: [
      { texto: "A. “Eu sou, Ryuji. Por isso eu estou contando.”", proxima: "c2_3a1", pontos: { ryuji: 3 }, flags: ["Sou_da_gangue"] },
      { texto: "B. Ir atrás dele na escada.", proxima: "c2_3b1", pontos: { ryuji: 2 }, flags: ["Foi_atras_Ryuji"] },
      { texto: "C. Deixar ele ir. Ele precisa ir.", proxima: "c2_3c1", pontos: { ryuji: 1 }, flags: ["Deixou_Ryuji_ir"] }
    ]},
    c2_3a1: { quem: "eu", texto: "Eu sou, Ryuji. Por isso eu estou contando. Eu podia ter mentido de novo.", proxima: "c2_3a2" },
    c2_3a2: { quem: "ryuji", texto: "...Devia ter contado antes. Antes da foto. Antes do Kaito mentir.", proxima: "c2_30" },
    c2_3b1: { tipo: "narracao", texto: "Ele já está descendo. Eu vou atrás até o terceiro andar. Ele para no meio do lance, sem virar.", proxima: "c2_3b2" },
    c2_3b2: { quem: "ryuji", texto: "Não. Hoje não. Se você falar alguma coisa agora, eu vou acabar escutando. E eu não quero escutar hoje.", proxima: "c2_30" },
    c2_3c1: { tipo: "narracao", texto: "Eu deixo. Ele pega o saco de coxinha do chão, sem olhar para ninguém, e desce a escada. No segundo andar, ele para. Volta dois degraus. E deixa o saco encostado na porta do vizinho, onde ele sabe que eu vou ver depois.", proxima: "c2_30" },
    c2_30: { tipo: "narracao", sprite: null, texto: "Lá embaixo, a Relâmpago liga. Acelera até gritar. E vai. O barulho demora para sumir.", proxima: "c3_01" },

    /* =================== CENA 3 — A COZINHA =================== */
    c3_01: { cenario: "cozinha", tipo: "narracao", transicao: "tempo", legenda: "11h30 — Cena 3", texto: "Os outros ficam. Ninguém combinou, mas ninguém vai embora. A gente acaba na cozinha, porque é o único lugar com cadeira para todo mundo. O Ren fica no sofá. A porta da cozinha aberta. Dá para ver ele de lá. Ele também dá para ver a gente.", proxima: "c3_02" },
    c3_02: { tipo: "narracao", texto: "Eu faço café. Ninguém pede. Eu faço mesmo assim, porque minha mão precisa fazer alguma coisa.", proxima: "c3_03" },
    c3_03: { quem: "blake", sprite: "blake", texto: "Desde quando?", proxima: "c3_04" },
    c3_04: { quem: "eu", texto: "Quarta. No sexto andar do prédio abandonado. Ele estava lá desde sábado. Costela machucada. Olho roxo. Ninguém tinha ido.", proxima: "c3_05" },
    c3_05: { quem: "blake", texto: "Quem fez?", proxima: "c3_06" },
    c3_06: { quem: "eu", texto: "O pai dele. Porque ele falou não.", proxima: "c3_07" },
    c3_07: { tipo: "narracao", texto: "O Blake fica olhando para a xícara. O Victor, encostado na pia, não fala nada. Ele já sabia. Eu vejo no rosto dele que ele já sabia.", proxima: "c3_08" },
    c3_08: { quem: "victor", texto: "Eu reconheci na lan. Eu não falei pra ninguém.", proxima: "c3_09" },
    c3_09: { quem: "blake", texto: "Você sabia e não falou, Victor?", proxima: "c3_10" },
    c3_10: { quem: "victor", texto: "Não era meu pra falar.", proxima: "c3_11" },
    c3_11: { tipo: "narracao", sprite: "blake", texto: "O Blake solta o ar. Fica um tempo quieto. Depois fala, devagar, escolhendo cada palavra.", proxima: "c3_12" },
    c3_12: { quem: "blake", texto: "Eu entendo por que você ajudou. Eu ajudaria um cachorro na rua com a costela quebrada. Eu entendo.", proxima: "c3_13" },
    c3_13: { quem: "blake", texto: "Mas eu não perdoo ele. O que ele fez com o Takeo, com a loja do tio, com a gente. Eu não perdoo. Eu só não vou fazer nada.", proxima: "c3_14" },
    c3_14: { quem: "victor", texto: "Eu também não perdoo. Mas eu sei o que é apanhar de quem devia cuidar. Isso eu sei.", proxima: "c3_15" },
    c3_15: { tipo: "narracao", sprite: "kaito", texto: "O Kaito está na porta da cozinha, de braço cruzado. Olhando para o sofá.", proxima: "c3_15c" },
    c3_15c: { caminhos: [
      { flag: "Kaito_subiu", proxima: "c3_16" },
      { flag: "Contou_Kaito_Ren", proxima: "c3_16s" },
      { flag: "Contou_depois", proxima: "c3_16s" },
      { flag: "Conta_amanha", proxima: "c3_16s" },
      { flag: "Avisou_Kaito_lan", proxima: "c3_16s" },
      { flag: "Contou_hoje", proxima: "c3_16s" }
    ], proxima: "c3_16n" },
    c3_16s: { quem: "kaito", texto: "Eu sabia. Faz dias. Ele não é o que eu achava. Mas ele também não é inocente. As duas coisas ao mesmo tempo.", proxima: "c3_esc4" },
    c3_16n: { quem: "kaito", texto: "Eu não sabia que era ele. Eu menti sem saber. Mentiria de novo. Ele não é inocente. Mas ela não deixou ninguém no chão. Isso eu entendo.", proxima: "c3_esc4" },
    c3_16: { quem: "kaito", texto: "Eu falei com ele ontem. Ele não é o que eu achava. Mas ele também não é inocente. As duas coisas ao mesmo tempo.", proxima: "c3_esc4" },

    // ▶ ESCOLHA 4 — Na cozinha
    c3_esc4: { escolhas: [
      { texto: "A. “Eu não estou pedindo pra vocês perdoarem. Só pra entenderem.”", proxima: "c3_4a1", pontos: { blake: 2 }, flags: ["Nao_pede_perdao"] },
      { texto: "B. “Eu fiz errado em esconder de vocês. Desculpa.”", proxima: "c3_4b1", pontos: { kaito: 1, blake: 1, victor: 1 }, flags: ["Desculpa_esconder"] },
      { texto: "C. Chamar o Ren pra cozinha. “Ren. Vem. Eles estão falando de você. Fala também.”", proxima: "c3_4c1", pontos: {}, flags: ["Chamou_Ren_cozinha"] }
    ]},
    c3_4a1: { quem: "eu", texto: "Eu não estou pedindo pra vocês perdoarem. Só pra entenderem por que eu não consegui deixar ele lá.", proxima: "c3_4a2" },
    c3_4a2: { quem: "blake", texto: "Entender eu entendo. Perdoar é outra coisa. Não pede isso pra ninguém. Nem pra você.", proxima: "c3_20" },
    c3_4b1: { quem: "eu", texto: "Eu fiz errado em esconder de vocês. Desculpa. Vocês mereciam saber por mim. Não por uma foto.", proxima: "c3_4b2" },
    c3_4b2: { quem: "victor", texto: "A gente merecia. Mas eu também não teria contado. Então eu não posso falar nada.", proxima: "c3_20" },
    c3_4c1: { tipo: "narracao", texto: "O Ren levanta do sofá. Vem até a porta da cozinha, devagar. Para ali, sem entrar. Os quatro olhando para ele.", proxima: "c3_4c2" },
    c3_4c2: { quem: "ren", texto: "Eu não vou pedir desculpa. Desculpa é pouco. E vocês não iam acreditar. Eu só vou embora quando a costela deixar. E não vou mais chegar perto de vocês. Nem da loja.", proxima: "c3_4c3" },
    c3_4c3: { quem: "blake", texto: "...Isso é um começo.", proxima: "c3_20" },
    c3_20: { tipo: "narracao", sprite: "takeo", texto: "O Takeo não falou nada desde que chegou. Está sentado na ponta da mesa, com as duas mãos em volta da xícara, olhando para o café sem beber.", proxima: "c3_21" },
    c3_21: { tipo: "pensamento", texto: "De todo mundo, é com ele que eu devo uma conversa. Não com o grupo. Com ele.", proxima: "c3_22" },
    c3_22: { quem: "eu", texto: "Takeo. Vem comigo um minuto?", proxima: "c4_01" },

    /* =================== CENA 4 — O TAKEO =================== */
    c4_01: { cenario: "escada-predio", tipo: "narracao", transicao: "tempo", legenda: "Escada do prédio — Cena 4", sprite: "takeo", texto: "A gente senta na escada do prédio, entre o terceiro e o quarto andar. A luz automática apaga. Nenhum dos dois levanta para acender. O Takeo fica olhando para os próprios joelhos.", proxima: "c4_02" },
    c4_02: { quem: "eu", texto: "Desculpa, Takeo.", proxima: "c4_03" },
    c4_03: { quem: "takeo", texto: "Pelo quê?", proxima: "c4_04" },
    c4_04: { quem: "eu", texto: "Por ter ajudado ele. Sabendo de tudo. Sabendo do que ele fez com você. Eu sabia. E ajudei mesmo assim. Você é meu amigo. E eu levei pra dentro de casa a pessoa que te machucou.", proxima: "c4_05" },
    c4_05: { tipo: "narracao", texto: "Ele não responde. Fica olhando para o joelho. O braço que sarou está apoiado em cima dele, quieto.", proxima: "c4_06" },
    c4_06: { quem: "takeo", texto: "Por quê?", proxima: "c4_07" },
    c4_07: { tipo: "narracao", texto: "Não é acusação. É uma pergunta de verdade. Ele quer entender. Ele sempre quer entender.", proxima: "c4_08" },
    c4_08: { quem: "eu", texto: "Numa dessas noites, quando ele não conseguia dormir por causa da costela, ele me contou uma coisa.", proxima: "c4_09" },
    c4_09: { quem: "eu", texto: "Ele disse que a gente já se conhecia. De pequenos. Eu tinha uns cinco anos. Ele usava uns óculos enormes, de armação marrom, e andava com um tabuleiro de xadrez dobrado embaixo do braço. Um dia, eu sentei do lado dele e mexi as peças tudo errado. O cavalo andando reto. A torre pulando.", proxima: "c4_10" },
    c4_10: { quem: "eu", texto: "Eu não lembrava. Eu juro que eu não lembrava. Mas ele lembrava de tudo. Que a gente jogou errado a tarde inteira. Que eu voltei mais umas vezes, sempre no mesmo lugar. Que o meu cavalo era especial.", proxima: "c4_10b" },
    c4_10b: { quem: "eu", texto: "Ele disse que eu fui a única criança que brincava com ele. Que ele sofria bullying, e não só das outras crianças. Da própria família também. E que eu fui a única que nunca viu ele como diferente.", proxima: "c4_11" },
    c4_11: { quem: "eu", texto: "E aí um dia eu sumi. Uma mulher veio me buscar, com muita pressa, e me levou pelo braço. Eu deixei o cavalo branco cair. E ele voltou. No mesmo lugar, no mesmo horário, com o tabuleiro embaixo do braço. Trinta e um dias. Choveu em nove. Ele foi nos nove.", proxima: "c4_12" },
    c4_12: { tipo: "narracao", texto: "O Takeo vira a cabeça devagar para mim. A luz automática acende sozinha, porque alguém abriu uma porta lá embaixo, e apaga de novo.", proxima: "c4_13" },
    c4_13: { quem: "eu", texto: "Isso não justifica nada, Takeo. Nada. O que ele fez com você não tem desculpa. Ele sabe. Eu sei.", proxima: "c4_14" },
    c4_14: { quem: "eu", texto: "Mas quando eu achei ele naquele prédio, machucado, sozinho, eu lembrei do menino de óculos. Esperando na chuva, trinta e um dias. E eu não consegui fechar os olhos. Eu tentei. Eu não consegui.", proxima: "c4_15" },
    c4_15: { tipo: "narracao", texto: "O Takeo fica quieto muito tempo. Lá embaixo, a porta do prédio bate. Alguém sobe a escada, vê a gente sentado no escuro, e desce de novo, sem falar nada.", proxima: "c4_16" },
    c4_16: { quem: "takeo", texto: "Quando ele fez aquilo comigo... eu também estava sozinho. Ninguém sentou do meu lado.", proxima: "c4_17" },
    c4_17: { quem: "eu", texto: "Eu sei.", proxima: "c4_18" },
    c4_18: { quem: "takeo", texto: "Mas você sentou. Depois. Você foi até mim. O Ryuji foi. O Kaito foi. O Blake. O Victor. Todo mundo foi. Eu tive gente sentando do meu lado.", proxima: "c4_19" },
    c4_19: { quem: "takeo", texto: "Ele não teve.", proxima: "c4_esc5" },

    // ▶ ESCOLHA 5 — Na escada
    c4_esc5: { escolhas: [
      { texto: "A. “Você não precisa perdoar ele, Takeo. Nunca.”", proxima: "c4_5a1", pontos: { takeo: 3 }, flags: ["Nao_precisa_perdoar"] },
      { texto: "B. “Você é a melhor pessoa que eu conheço. Isso me assusta às vezes.”", proxima: "c4_5b1", pontos: { takeo: 3 }, flags: ["Melhor_pessoa"] },
      { texto: "C. Não falar nada. Ficar ali do lado dele no escuro.", proxima: "c4_5c1", pontos: { takeo: 3 }, flags: ["Escuro_Takeo"] }
    ]},
    c4_5a1: { quem: "eu", texto: "Você não precisa perdoar ele, Takeo. Nunca. Isso é seu.", proxima: "c4_5a2" },
    c4_5a2: { quem: "takeo", texto: "Eu não perdoo. Eu não sei se um dia vou. Mas eu não quero que ele fique no chão. As duas coisas. Ao mesmo tempo. Igual o Kaito falou.", proxima: "c4_20" },
    c4_5b1: { quem: "eu", texto: "Você é a melhor pessoa que eu conheço. Isso me assusta às vezes.", proxima: "c4_5b2" },
    c4_5b2: { quem: "takeo", texto: "Eu não sou bom. Eu só fico com medo de virar ele. De deixar alguém esperando na chuva. Eu tenho medo disso desde pequeno.", proxima: "c4_20" },
    c4_5c1: { tipo: "narracao", texto: "Eu não falo nada. A gente fica ali, lado a lado, no escuro da escada, até a luz automática acender e apagar mais três vezes. No fim, ele encosta o ombro no meu. Só um pouco. Só para dizer que ainda está ali.", proxima: "c4_20" },
    c4_20: { quem: "takeo", texto: "O Ryuji vai demorar. Ele não perdoa rápido. Ele não perdoou nem o professor de matemática do sexto ano. Mas ele volta. Ele sempre volta.", proxima: "c4_21" },
    c4_21: { quem: "takeo", texto: "Eu falo com ele. Hoje à noite. Ele escuta mais quando é comigo.", proxima: "c4_22" },
    c4_22: { quem: "eu", texto: "Obrigada, Takeo.", proxima: "c4_23" },
    c4_23: { quem: "takeo", texto: "Não agradece. Só... da próxima vez, me conta antes. Antes de todo mundo. Pode ser?", proxima: "c4_24" },
    c4_24: { quem: "eu", texto: "Pode.", proxima: "c5_01" },

    /* =================== CENA 5 — A TARDE =================== */
    c5_01: { tipo: "narracao", cenario: "sala-sn", transicao: "tempo", legenda: "14h — Cena 5", sprite: "kaito", texto: "Eles vão embora um por um. O Victor primeiro, sem tchau, levantando a mão na porta. O Blake depois, lavando a própria xícara antes. O Takeo por último, descendo devagar. O Kaito fica na porta.", proxima: "c5_02" },
    c5_02: { quem: "kaito", texto: "Você contou.", proxima: "c5_03" },
    c5_03: { quem: "eu", texto: "Eu não ia deixar você carregando a mentira.", proxima: "c5_04" },
    c5_04: { quem: "kaito", texto: "Eu carregava.", proxima: "c5_05" },
    c5_05: { quem: "eu", texto: "Eu sei. Por isso eu não deixei.", proxima: "c5_06" },
    c5_06: { tipo: "narracao", texto: "Ele faz que sim. Olha para o sofá por cima do meu ombro. O Ren está de olhos fechados, mas não está dormindo.", proxima: "c5_07" },
    c5_07: { quem: "kaito", texto: "E a Serena?", proxima: "c5_esc6" },

    // ▶ ESCOLHA 6 — A Serena
    c5_esc6: { escolhas: [
      { texto: "A. “Amanhã. Eu vou olhar na cara dela.”", proxima: "c5_6a1", pontos: { kaito: 2 }, flags: ["Cara_Serena_amanha"] },
      { texto: "B. “Ela não ganhou nada. Ela queria uma briga. A briga acabou aqui.”", proxima: "c5_6b1", pontos: { kaito: 3 }, flags: ["Briga_acabou"] },
      { texto: "C. “Deixa ela. Ela vai cansar.”", proxima: "c5_6c1", pontos: { kaito: 1 }, flags: ["Deixa_Serena"] }
    ]},
    c5_6a1: { quem: "kaito", texto: "Juntos. Eu menti. Eu respondo.", proxima: "c5_10" },
    c5_6b1: { quem: "kaito", texto: "...Ela queria que o Ryuji subisse aqui com raiva. Ele subiu brincando. Saiu triste. É diferente. Ela não planejou triste.", proxima: "c5_10" },
    c5_6c1: { quem: "kaito", texto: "Ela não cansa. Eu conheço ela desde o nono ano. Ela nunca cansou de nada.", proxima: "c5_10" },
    c5_10: { quem: "kaito", texto: "Segunda. Seis e cinquenta.", proxima: "c5_11" },
    c5_11: { sprite: "ren", tipo: "narracao", texto: "E vai. Eu fecho a porta. Fico encostada nela um tempo. Do sofá, sem abrir os olhos, o Ren fala.", proxima: "c5_12" },
    c5_12: { quem: "ren", texto: "Você contou pra ele. Do tabuleiro.", proxima: "c5_13" },
    c5_13: { quem: "eu", texto: "Pro Takeo. Você ouviu?", proxima: "c5_14" },
    c5_14: { quem: "ren", texto: "A escada faz eco.", proxima: "c5_15" },
    c5_15: { tipo: "narracao", texto: "Ele abre os olhos. Fica olhando para o teto por muito tempo.", proxima: "c5_16" },
    c5_16: { quem: "ren", texto: "Ele falou que não perdoa. E que não quer que eu fique no chão. ...Ninguém nunca falou as duas coisas pra mim ao mesmo tempo.", proxima: "c5_esc7" },

    // ▶ ESCOLHA 7 — O Ren
    c5_esc7: { escolhas: [
      { texto: "A. “Isso é o melhor que você vai conseguir dele. E é muito.”", proxima: "c5_7a1", pontos: {}, flags: ["Melhor_que_consegue"] },
      { texto: "B. “Eu ainda não lembro de tudo. Mas eu lembro da sua risada.”", proxima: "c5_7b1", pontos: {}, flags: ["Lembra_risada"] },
      { texto: "C. “Um dia, você pede desculpa pra ele. Não hoje. Mas um dia.”", proxima: "c5_7c1", pontos: {}, flags: ["Um_dia_desculpa"] }
    ]},
    c5_7a1: { quem: "ren", texto: "É mais do que eu mereço. Eu sei.", proxima: "c5_20" },
    c5_7b1: { tipo: "narracao", texto: "Ele vira a cabeça para mim. Por um segundo, atrás do olho roxo, eu quase vejo os óculos enormes de armação marrom que ele não usa mais.", proxima: "c5_7b2" },
    c5_7b2: { quem: "ren", texto: "...Ninguém lembra da minha risada. Nem eu.", proxima: "c5_20" },
    c5_7c1: { quem: "ren", texto: "Um dia. Quando eu tiver alguma coisa pra oferecer além de desculpa.", proxima: "c5_20" },
    c5_20: { tipo: "narracao", texto: "Eu sento no chão, encostada no sofá. A tarde passa devagar, cinza. Ninguém liga a TV. Lá pelas cinco, o meu celular vibra. Uma foto, sem mensagem: o saco de coxinha do Ryuji, que ficou na porta do vizinho, agora em cima do capacho do 407. Ele voltou para deixar na porta certa.", proxima: "r_cam" },

    /* =================== ROTA — DOMINGO À NOITE =================== */
    r_cam: { caminhos: [
      { flag: "Rota_Kaito", proxima: "rk_01" },
      { flag: "Rota_Takeo", proxima: "rt_01" },
      { flag: "Rota_Blake", proxima: "rb_01" },
      { flag: "Rota_Ryuji", proxima: "rr_01" },
      { flag: "Rota_Victor", proxima: "rv_01" }
    ], proxima: "rk_01" },

    // ---------- Rota Kaito ----------
    rk_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Domingo, 22h", sprite: null, texto: "Dez da noite. O Kaito.", proxima: "rk_02" },
    rk_02: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "O Ryuji respondeu no grupo. Uma palavra. “ok.” É o começo.", proxima: "rk_esc" },
    rk_esc: { escolhas: [
      { texto: "A. “Obrigada por ter ficado na porta hoje.”", proxima: "rk_a1", pontos: { kaito: 3 }, flags: ["Porta_54"] },
      { texto: "B. “Você vai falar com ele amanhã?”", proxima: "rk_b1", pontos: { kaito: 2 }, flags: ["Falar_Ryuji_Kaito"] },
      { texto: "C. “Dorme, Kaito. Você não dormiu o fim de semana inteiro.”", proxima: "rk_c1", pontos: { kaito: 2 }, flags: ["Dorme_Kaito_54"] }
    ]},
    rk_a1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Eu fico na porta sempre que precisar. Você abre ela. É o combinado.", proxima: "r_fim" },
    rk_b1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Amanhã não. Quando ele vier. Ele vem.", proxima: "r_fim" },
    rk_c1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Vou. Se o tio parar de cantar.", proxima: "r_fim" },

    // ---------- Rota Takeo ----------
    rt_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Domingo, 22h", sprite: null, texto: "Dez da noite. O Takeo.", proxima: "rt_02" },
    rt_02: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Falei com o Ryuji. Ele chorou. Ele vai negar até morrer. Eu contei do menino na chuva. Ele ficou quieto um tempão. Depois falou: “mesmo assim”. Mas ele vai voltar.", proxima: "rt_esc" },
    rt_esc: { escolhas: [
      { texto: "A. “Você é bom demais, Takeo.”", proxima: "rt_a1", pontos: { takeo: 3 }, flags: ["Bom_demais"] },
      { texto: "B. “Obrigada por ter ido falar com ele.”", proxima: "rt_b1", pontos: { takeo: 3 }, flags: ["Falou_Ryuji_Takeo"] },
      { texto: "C. “E você? Como você está?”", proxima: "rt_c1", pontos: { takeo: 4 }, flags: ["Como_esta_Takeo"] }
    ]},
    rt_a1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu não sou. Eu só não sei ser de outro jeito.", proxima: "r_fim" },
    rt_b1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Alguém tinha que sentar do lado dele também.", proxima: "r_fim" },
    rt_c1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "...Ninguém pergunta isso. Eu estou cansado. Mas bem. Amanhã eu vou de moto. Devagar.", proxima: "r_fim" },

    // ---------- Rota Blake ----------
    rb_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Domingo, 22h", sprite: null, texto: "Dez da noite. O Blake.", proxima: "rb_02" },
    rb_02: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Eu falei que não perdoo. Continua valendo. Mas se ele precisar de alguém pra ajudar a descer a escada quando for embora, me chama. Eu desço com ele. Sem conversa.", proxima: "rb_esc" },
    rb_esc: { escolhas: [
      { texto: "A. “Isso é muito, Blake.”", proxima: "rb_a1", pontos: { blake: 3 }, flags: ["Muito_Blake"] },
      { texto: "B. “Por que você faria isso?”", proxima: "rb_b1", pontos: { blake: 2 }, flags: ["Por_que_Blake"] },
      { texto: "C. “Eu chamo.”", proxima: "rb_c1", pontos: { blake: 3 }, flags: ["Chamo_Blake"] }
    ]},
    rb_a1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "É uma escada. Não é perdão.", proxima: "r_fim" },
    rb_b1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Porque você pediria. E porque costela quebrada em escada é perigoso. As duas coisas.", proxima: "r_fim" },
    rb_c1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Tá. Boa noite.", proxima: "r_fim" },

    // ---------- Rota Ryuji ----------
    rr_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Domingo, 23h50", sprite: null, texto: "Quase meia-noite. Uma mensagem. Do Ryuji. Só pra mim.", proxima: "rr_02" },
    rr_02: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "o Takeo me contou do menino na chuva. eu não ligo pra chuva. eu ligo pra você ter escondido de mim. ...a coxinha era de frango. você gosta de frango.", proxima: "rr_esc" },
    rr_esc: { escolhas: [
      { texto: "A. “Eu comi. Estava fria. Estava boa.”", proxima: "rr_a1", pontos: { ryuji: 3 }, flags: ["Comeu_coxinha"] },
      { texto: "B. “Desculpa, Ryuji. De verdade.”", proxima: "rr_b1", pontos: { ryuji: 3 }, flags: ["Desculpa_Ryuji_54"] },
      { texto: "C. “Você voltou pra deixar na porta certa.”", proxima: "rr_c1", pontos: { ryuji: 3 }, flags: ["Porta_certa"] }
    ]},
    rr_a1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "coxinha fria é a melhor. ...eu ainda tô bravo. amanhã eu sento longe de você. depois de amanhã talvez não.", proxima: "r_fim" },
    rr_b1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "eu sei. eu ainda tô bravo. mas eu sei.", proxima: "r_fim" },
    rr_c1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "o vizinho ia comer. eu não ia deixar o vizinho comer a sua coxinha. não pensa que é outra coisa.", proxima: "r_fim" },

    // ---------- Rota Victor ----------
    rv_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Domingo, 22h", sprite: null, texto: "Dez da noite. O Victor.", proxima: "rv_02" },
    rv_02: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Eu falei que sei o que é apanhar de quem devia cuidar. Eu nunca falei isso pra ninguém. Não pergunta. Só deixa ficar falado.", proxima: "rv_esc" },
    rv_esc: { escolhas: [
      { texto: "A. Não perguntar. “Tá. Fica falado.”", proxima: "rv_a1", pontos: { victor: 4 }, flags: ["Fica_falado"] },
      { texto: "B. “Se um dia você quiser contar, eu escuto.”", proxima: "rv_b1", pontos: { victor: 3 }, flags: ["Escuto_Victor"] },
      { texto: "C. “Você também não perguntou nada na lan.”", proxima: "rv_c1", pontos: { victor: 2 }, flags: ["Nao_perguntou_lan"] }
    ]},
    rv_a1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Obrigado. Por não perguntar.", proxima: "r_fim" },
    rv_b1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Eu sei que escuta. Por isso eu falei pra você e não pra eles.", proxima: "r_fim" },
    rv_c1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Não. Cada um carrega o que dá. Eu carrego o meu calado.", proxima: "r_fim" },

    /* =================== FIM =================== */
    r_fim: { tipo: "narracao", cenario: "sala-sn-noite", transicao: "tempo", legenda: "Segunda, 0h", sprite: "ren", texto: "Meia-noite. Eu passo pela sala. O Ren está dormindo. Pela primeira vez, de verdade, sem os pés no chão. Deitado, como quem não vai precisar sair correndo.", proxima: "f_02" },
    f_02: { tipo: "pensamento", texto: "O Ryuji saiu triste. O Blake não perdoa. O Victor sabia. O Takeo entendeu o menino da chuva. O Kaito ficou na porta. E eu abri.", proxima: "f_03" },
    f_03: { tipo: "pensamento", texto: "Amanhã é segunda. A escola inteira leu o comentário da Serena. Mas agora, quem precisava saber, sabe. Por mim.", proxima: "ep_fim" },

    // Fim do Capítulo 54
    ep_fim: { fim: "capitulo54" }
  }
});

/*
 * GANCHOS PARA O CAPÍTULO 55 (anotações do roteiro)
 *  • DOMINGO: o Ren quis ir embora ("Ele mentiu por mim... por minha causa."). (Ren_no_quarto / Avisou_Kaito_54 / Nao_esconder)
 *  • O RYUJI veio "conhecer o encapuzado" na brincadeira, com coxinha. Os cinco no corredor. (Abriu_porta / Contou_corredor /
 *    Nao_e_sua_mentira). A SN CONTOU QUE ERA O REN. O Ryuji: "Você sabe o que ele fez com o Takeo." / "Eu achei que você era da gangue."
 *    Foi embora (Sou_da_gangue / Foi_atras_Ryuji / Deixou_Ryuji_ir). Voltou depois pra deixar a coxinha na porta certa.
 *    O Kaito: "Eu menti por ela."
 *  • COZINHA: Blake e Victor e Kaito ficaram. "Eu entendo. Mas eu não perdoo." (Blake) · "Eu sei o que é apanhar de quem devia
 *    cuidar." (Victor, que já sabia desde a lan) · "Ele não é o que eu achava. Mas também não é inocente." (Kaito).
 *    (Nao_pede_perdao / Desculpa_esconder / Chamou_Ren_cozinha: o Ren prometeu não chegar mais perto deles nem da loja).
 *  • ESCADA COM O TAKEO: a SN pediu desculpa por ter ajudado sabendo de tudo. Contou o que o Ren contou: eles se conheceram pequenos;
 *    o menino de óculos e tabuleiro, o xadrez errado, o bullying (escola e família), a mulher com pressa que levou ela,
 *    os trinta e um dias na chuva (como no Cap. 33 e 39). "Não justifica nada. Mas eu não consegui fechar os olhos."
 *    O Takeo: "Eu tive gente sentando do meu lado. Ele não teve."
 *    Ele não perdoa, mas não quer o Ren no chão. "Da próxima vez, me conta antes." (Nao_precisa_perdoar / Melhor_pessoa / Escuro_Takeo)
 *  • O Ren ouviu tudo pela escada ("A escada faz eco"). "Ninguém nunca falou as duas coisas pra mim ao mesmo tempo."
 *    (Melhor_que_consegue / Lembra_risada / Um_dia_desculpa)
 *  • A SERENA: (Cara_Serena_amanha: segunda, juntos / Briga_acabou / Deixa_Serena).
 *  • → NO 55: segunda-feira. O Ryuji senta longe. A escola leu o comentário. A Serena.
 *
 * ESCOLHAS DO CAPÍTULO
 *  1 Antes deles chegarem · 2 Como contar · 3 O Ryuji indo embora · 4 Na cozinha · 5 Na escada (Takeo) · 6 A Serena · 7 O Ren · Rota
 *
 * FLAGS NOVAS
 *  Ren_no_quarto · Avisou_Kaito_54 · Nao_esconder · Abriu_porta · Contou_corredor · Nao_e_sua_mentira
 *  Sou_da_gangue · Foi_atras_Ryuji · Deixou_Ryuji_ir · Nao_pede_perdao · Desculpa_esconder · Chamou_Ren_cozinha
 *  Nao_precisa_perdoar · Melhor_pessoa · Escuro_Takeo · Cara_Serena_amanha · Briga_acabou · Deixa_Serena
 *  Melhor_que_consegue · Lembra_risada · Um_dia_desculpa · Porta_54 · Falar_Ryuji_Kaito · Dorme_Kaito_54
 *  Bom_demais · Falou_Ryuji_Takeo · Como_esta_Takeo · Muito_Blake · Por_que_Blake · Chamo_Blake
 *  Comeu_coxinha · Desculpa_Ryuji_54 · Porta_certa · Fica_falado · Escuto_Victor · Nao_perguntou_lan
 */