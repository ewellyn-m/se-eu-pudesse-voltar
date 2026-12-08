/*
 * =====================================================================
 *  CAPÍTULO 53 — Fogo baixo
 *  Sábado, o dia seguinte ao Capítulo 52.
 * =====================================================================
 *
 *  ROTAS: usa a flag do Cap. 27 (Rota_Kaito · Rota_Takeo · Rota_Blake · Rota_Ryuji · Rota_Victor).
 *    Bloco de rota curto no fim.
 *
 *  NARRAÇÃO: primeira pessoa, na voz da SN, no presente. Narração com respiro: tempo, lugar e silêncio antes de cada fala forte.
 *
 *  CONTEXTO (Cap. 52)
 *    • A mãe da SN estendeu o plantão. Fica fora o fim de semana.
 *    • Sexta às 22h, a SN levou o Ren na lan house, sem avisar o Kaito. O Victor apareceu e quase descobriu.
 *    • O Kaito só sabe do Ren se Contou_Kaito_Ren / Contou_depois / Conta_amanha. Se não souber, a SN conta tudo hoje.
 *    • O Victor chamou a SN pro ferro-velho às 10h (Vai_ferro_velho / Ferro_velho_Takeo / Outro_sabado).
 *    • Os meninos odeiam o Ren (a loja de lámen do tio, as fotos, o Takeo). Ninguém além do Kaito pode saber.
 *
 *  O QUE ACONTECE
 *    • Manhã: o ovo. A mãe não aparece (plantão estendido; a casa é só da SN e do Ren no sábado).
 *    • O Kaito traz o lámen do tio. Ela conta da lan. Ele fica bravo porque ela não ligou. Ela CONVIDA ELE PRA SUBIR: lámen pra três,
 *      o Kaito comendo de pé encostado na pia, o Ren perguntando "quanto eu devo?" olhando pra ele. "Ele sabe quem você é."
 *    • Ferro-velho com o Victor (ou em casa, Outro_sabado).
 *    • A SERENA ATACA: uma foto da SN de madrugada, na rua da lan, com um garoto de capuz e olho roxo. Primeiro só pro Kaito
 *      ("achei que você devia saber 🤍"). O Kaito responde "Eu sei." Então ela manda pro RYUJI, perguntando "esse não é o Ren?".
 *      E posta numa conta nova. O grupo dos meninos explode. E provoca a SN direto, de um número desconhecido.
 *    • A PORTA DO PRÉDIO: o Ryuji vem buscar o Ren. O Blake vem atrás. O KAITO chega primeiro e fica na frente da porta
 *      contra a própria gangue. O Takeo chega por último. O Ren desce sozinho.
 *    • Noite: o Ren diz que vai embora quando a costela deixar. Ninguém quer mais gritar por causa dele.
 *
 *  REGRAS
 *    • Sem xadrez no Ren. O Ren não manda mensagem. Fala pouco. Sem narrar roupa. Sem flashback.
 *    • Kaito: poucas palavras, cara de tédio, meio sorriso. O cuidado dele é de amigo: prático, sem clima.
 *    • Victor: reservado e observador. Humor seco. A Serena não explica plano.
 *    • A Mãe fica fora de cena.
 *
 *  PERSONAGENS
 *    Ren, Kaito, Victor, Takeo, Blake, Ryuji, Serena (só mensagem).
 *    Com imagem: Ren e Victor (roupa de fora da escola).
 *
 *  CENÁRIOS
 *    quarto-sn · sala-sn · cozinha · frente-casa-sn · rua (ônibus, barraca de pastel) · galpao (ferro-velho) · sala-sn-noite · cozinha-sn-noite · quarto-sn-noite
 *
 *  Crie a entrada "capitulo53" em dados/capitulos.js.
 */
Roteiro.registrar("capitulo53", {
  inicio: "c1_01",
  cenas: {

    /* =================== CENA 1 — O OVO =================== */
    c1_01: { roupa: "fora", tipo: "narracao", cenario: "quarto-sn", transicao: "tempo", legenda: "Sábado, 7h20 — Cena 1", sprite: null, texto: "Eu acordo com a luz cinza atrás da cortina e a boca seca. Sábado. Não tem escola. Eu fico deitada, enrolada no cobertor, decidindo se levanto ou se finjo que o mundo não existe por mais uma hora.", proxima: "c1_02" },
    c1_02: { caminhos: [
      { flag: "Amanha_faco_eu", proxima: "c1_f01" },
      { flag: "Troca_Ren", proxima: "c1_t01" }
    ], proxima: "c1_n01" },

    // --- Amanha_faco_eu: ela cozinha ---
    c1_f01: { tipo: "narracao", texto: "Da sala, uma voz. Baixa, mas dá pra ouvir através da porta.", proxima: "c1_f01b" },
    c1_f01b: { quem: "ren", texto: "Você falou que hoje era você.", proxima: "c1_f01c" },
    c1_f01c: { quem: "eu", texto: "...Bom dia pra você também, Ren.", proxima: "c1_f01d" },
    c1_f01d: { quem: "ren", texto: "Bom dia. Você falou que hoje era você.", proxima: "c1_f01e" },
    c1_f01e: { quem: "eu", texto: "Eu acabei de abrir o olho. Deixa eu acordar primeiro. Deixa eu lavar a cara.", proxima: "c1_f01f" },
    c1_f01f: { quem: "ren", texto: "Eu estou com fome desde as seis.", proxima: "c1_f01g" },
    c1_f01g: { quem: "eu", texto: "E por que você não comeu alguma coisa?", proxima: "c1_f01h" },
    c1_f01h: { quem: "ren", texto: "A sua mãe falou que eu não chego perto do fogão. E você falou que hoje era você.", proxima: "c1_f01i" },
    c1_f01i: { sprite: "ren", cenario: "cozinha", tipo: "narracao", texto: "Eu solto um gemido no travesseiro. Ele não insiste. Ele só espera, do jeito dele, em silêncio, o que é pior do que insistir. Eu levanto, lavo a cara, prendo o cabelo de qualquer jeito e vou para a cozinha. Quando eu coloco a frigideira no fogo, alto, do jeito que eu sempre faço, ele já está encostado no batente da porta, com a mão na costela e o pano de prato no ombro.", proxima: "c1_f03" },
    c1_f03: { quem: "ren", texto: "O fogo está alto.", proxima: "c1_f04" },
    c1_f04: { quem: "eu", texto: "Fogo alto é mais rápido.", proxima: "c1_f05" },
    c1_f05: { quem: "ren", texto: "Por isso o teto.", proxima: "c1_f06" },
    c1_f06: { tipo: "narracao", texto: "O ovo gruda na hora. A borda queima antes do meio cozinhar. A cozinha enche de fumaça fininha. Eu raspo do jeito que dá, coloco no prato dele e sento na frente, de braços cruzados, esperando o veredito.", proxima: "c1_f07" },
    c1_f07: { quem: "ren", texto: "Está salgado.", proxima: "c1_f08" },
    c1_f08: { tipo: "narracao", texto: "E come tudo. Devagar, até a parte queimada, sem beber água no meio. Igual comeu a lasanha. Quando termina, empurra o prato vazio na minha direção com um dedo, e eu entendo que isso é um elogio.", proxima: "c2_01" },

    // --- Troca_Ren: ele ensina ---
    c1_t01: { tipo: "narracao", texto: "Da cozinha, uma voz. Baixa.", proxima: "c1_t01b" },
    c1_t01b: { quem: "ren", texto: "Acordou? Vem. Hoje você faz o ovo.", proxima: "c1_t01c" },
    c1_t01c: { quem: "eu", texto: "Oxi. Calma aí. Eu acabei de acordar. Deixa eu pelo menos lavar a cara.", proxima: "c1_t01d" },
    c1_t01d: { quem: "ren", texto: "O ovo não espera.", proxima: "c1_t01e" },
    c1_t01e: { quem: "eu", texto: "O ovo está na geladeira, Ren. Ele espera, sim.", proxima: "c1_t01f" },
    c1_t01f: { tipo: "narracao", texto: "Silêncio do outro lado. Um silêncio de quem está pensando se eu tenho razão.", proxima: "c1_t01g" },
    c1_t01g: { quem: "ren", texto: "...Lava a cara. Rápido.", proxima: "c1_t01h" },
    c1_t01h: { sprite: "ren", cenario: "cozinha", tipo: "narracao", texto: "Eu lavo a cara devagar, de propósito. Quando eu chego na cozinha, ele está sentado à mesa, com dois ovos alinhados na frente dele e a frigideira esperando no fogão. Ele aponta para o fogão com o queixo.", proxima: "c1_t02" },
    c1_t02: { quem: "ren", texto: "Troca. Você ensinou o jogo. Fogo baixo. Mais baixo. ...Agora espera.", proxima: "c1_t03" },
    c1_t03: { quem: "eu", texto: "Esperar o quê? Não está acontecendo nada.", proxima: "c1_t04" },
    c1_t04: { quem: "ren", texto: "É isso que tem que acontecer. Nada. Por um tempo.", proxima: "c1_t05" },
    c1_t05: { tipo: "narracao", texto: "Eu espero. É a coisa mais difícil que eu faço na semana inteira. A frigideira não chia, o ovo não muda, e o Ren fica sentado, sério, contando alguma coisa em silêncio. Quando ele fala “agora”, eu mexo. O ovo fica amarelo, macio, sem nenhuma borda queimada. Eu fico olhando para a frigideira como se ela tivesse feito um truque.", proxima: "c1_t06" },
    c1_t06: { quem: "ren", texto: "Viu. Não precisa de força.", proxima: "c1_t07" },
    c1_t07: { tipo: "pensamento", texto: "Ele não sabe da minha força. Mesmo assim, é a frase mais certa que alguém me disse esse mês.", proxima: "c2_01" },

    // --- nenhum dos dois ---
    c1_n01: { sprite: "ren", cenario: "sala-sn", tipo: "narracao", texto: "Eu levanto devagar e vou até a sala. O Ren está acordado no sofá, de olho aberto, como se estivesse acordado faz tempo.", proxima: "c1_n01b" },
    c1_n01b: { quem: "eu", texto: "Você dormiu?", proxima: "c1_n01c" },
    c1_n01c: { quem: "ren", texto: "Um pouco.", proxima: "c1_n01d" },
    c1_n01d: { quem: "eu", texto: "Quanto é um pouco?", proxima: "c1_n01e" },
    c1_n01e: { quem: "ren", texto: "Menos que você.", proxima: "c1_n01f" },
    c1_n01f: { cenario: "cozinha", tipo: "narracao", texto: "Eu vou para a cozinha e passo o café no coador de pano, devagar. O cheiro enche a casa. Pela porta aberta, eu vejo que ele está olhando fixo para o teto da cozinha. Para a marca do ovo.", proxima: "c1_n02" },
    c1_n02: { quem: "eu", texto: "Para de olhar pra marca.", proxima: "c1_n03" },
    c1_n03: { quem: "ren", texto: "Eu estou tentando entender a física.", proxima: "c2_01" },

    // (todas as opções continuam aqui)
    /* =================== CENA 2 — O LÁMEN =================== */
    c2_01: { tipo: "narracao", cenario: "frente-casa-sn", transicao: "tempo", legenda: "9h — Cena 2", sprite: "kaito:fora", texto: "Às nove, o celular vibra em cima da mesa. Uma palavra só: “Embaixo.” Eu desço. A rua ainda está meio vazia, sábado de manhã, o sol começando a esquentar a calçada. Na frente do prédio, o Kaito, encostado na moto, segurando um pote embrulhado num pano de prato listrado, amarrado em cima com um nó. Ainda sai um fio de vapor pelo canto.", proxima: "c2_02" },
    c2_02: { quem: "kaito", texto: "O tio mandou. Ainda quente.", proxima: "c2_03" },
    c2_03: { quem: "eu", texto: "Você veio só pra isso?", proxima: "c2_04" },
    c2_04: { quem: "kaito", texto: "Ele falou que se esfriasse a culpa era minha.", proxima: "c2_05" },
    c2_05: { tipo: "pensamento", texto: "Eu pego o pote. Está quente nas minhas mãos. Ele está com a mesma olheira de ontem, talvez pior, e a queimadura nas costas da mão brilha de pomada. Ele passou. Eu mandei e ele passou. E eu fico parada ali, com o lámen do tio dele nas mãos, sabendo que eu não vou conseguir subir sem falar.", proxima: "c2_07" },
    c2_07: { caminhos: [
      { flag: "Contou_Kaito_Ren", proxima: "c2_k01" },
      { flag: "Contou_depois", proxima: "c2_k01" },
      { flag: "Conta_amanha", proxima: "c2_k01" }
    ], proxima: "c2_n01" },

    // --- o Kaito já sabe do Ren ---
    c2_k01: { quem: "eu", texto: "Ontem eu levei o Ren na lan.", proxima: "c2_k02" },
    c2_k02: { quem: "kaito", texto: "Que horas?", proxima: "c2_k03" },
    c2_k03: { quem: "eu", texto: "Dez. Da noite.", proxima: "c2_k04" },
    c2_k04: { tipo: "narracao", texto: "Ele não fala nada. Tira o capacete do guidão. Coloca de volta. Tira de novo. Eu nunca vi o Kaito sem saber o que fazer com as mãos.", proxima: "c2_k05" },
    c2_k05: { quem: "kaito", texto: "Eu falei pra ligar.", proxima: "c2_d01" },

    // --- o Kaito não sabe do Ren ---
    c2_n01: { quem: "eu", texto: "Kaito. O Ren não está gripado. Está no meu sofá. Costela quebrada, olho roxo. Faz uns dias.", proxima: "c2_n02" },
    c2_n02: { tipo: "narracao", texto: "O Kaito não muda a cara. Mas para de piscar.", proxima: "c2_n03" },
    c2_n03: { quem: "eu", texto: "E ontem à noite eu levei ele na lan. Às dez.", proxima: "c2_n04" },
    c2_n04: { tipo: "narracao", texto: "Ele não fala nada. Tira o capacete do guidão. Coloca de volta. Tira de novo. Eu nunca vi o Kaito sem saber o que fazer com as mãos.", proxima: "c2_n05" },
    c2_n05: { quem: "kaito", texto: "Ontem eu falei: qualquer coisa, liga.", proxima: "c2_d01" },

    // (os dois caminhos continuam aqui)
    c2_d01: { tipo: "narracao", texto: "Ele não grita. O Kaito nunca grita. Mas a voz dele sai mais baixa e mais dura do que eu já ouvi, e a senhora do segundo andar, que estava regando a planta da janela, para de regar.", proxima: "c2_d02" },
    c2_d02: { quem: "kaito", texto: "Alguém quebrou a costela dele. Essa pessoa ainda está por aí. E você saiu de noite com ele. Sozinha. Com ele sem conseguir nem correr.", proxima: "c2_d03" },
    c2_d03: { quem: "kaito", texto: "E se alguém tivesse visto vocês?", proxima: "c2_esc1" },

    // ▶ ESCOLHA 1 — O Kaito
    c2_esc1: { escolhas: [
      { texto: "A. “Você tem razão. Eu devia ter ligado.”", proxima: "c2_1a_1", pontos: { kaito: 3 }, flags: ["Admitiu_Kaito"] },
      { texto: "B. “Ele nunca tinha ido numa lan. Ninguém nunca chamou ele.”", proxima: "c2_1b_1", pontos: { kaito: 1 }, flags: ["Defendeu_Ren"] },
      { texto: "C. “Ninguém viu. Eu tomei cuidado.”", proxima: "c2_1c_1", pontos: { kaito: 1 }, flags: ["Ninguem_viu"] }
    ]},
    c2_1a_1: { quem: "eu", texto: "Você tem razão. Eu devia ter ligado.", proxima: "c2_1a_2" },
    c2_1a_2: { quem: "kaito", texto: "Eu não quero ter razão. Eu quero que você ligue.", proxima: "c2_e01" },
    c2_1b_1: { quem: "eu", texto: "Ele nunca tinha ido numa lan. Ninguém nunca chamou ele.", proxima: "c2_1b_2" },
    c2_1b_2: { quem: "kaito", texto: "Então chama de dia. Ou me chama junto. Eu fico na porta.", proxima: "c2_e01" },
    c2_1c_1: { quem: "eu", texto: "Ninguém viu. Eu tomei cuidado.", proxima: "c2_1c_2" },
    c2_1c_2: { quem: "kaito", texto: "O Victor viu. Você mesma falou.", proxima: "c2_1c_3" },
    c2_1c_3: { tipo: "narracao", texto: "Eu não tenho resposta. Ele não insiste.", proxima: "c2_e01" },

    // (todas as opções continuam aqui)
    c2_e01: { quem: "kaito", texto: "Dá metade pra ele. O tio põe ovo a mais. Ajuda a sarar.", proxima: "c2_e02" },
    c2_e02: { quem: "eu", texto: "Você ainda está bravo.", proxima: "c2_e03" },
    c2_e03: { quem: "kaito", texto: "Estou. Liga se acontecer alguma coisa. Hoje. Qualquer coisa.", proxima: "c2_e04" },
    c2_e04: { tipo: "narracao", texto: "Ele coloca a mão no capacete, como quem vai colocar. Não coloca. Fica olhando para a rua.", proxima: "c2_e05" },
    c2_e05: { quem: "eu", texto: "Sobe.", proxima: "c2_e06" },
    c2_e06: { quem: "kaito", texto: "Hm?", proxima: "c2_e07" },
    c2_e07: { quem: "eu", texto: "Sobe. Toma café com a gente. Tem lámen pra três, você mesmo trouxe.", proxima: "c2_e08" },
    c2_e08: { quem: "kaito", texto: "...Ele está lá.", proxima: "c2_e09" },
    c2_e09: { quem: "eu", texto: "Está. No sofá. Ele não morde. Ele mal consegue levantar.", proxima: "c2_e10" },
    c2_e10: { tipo: "narracao", texto: "Ele olha para a janela do quarto andar. Para mim. Para o pote quente nas minhas mãos. Suspira pelo nariz.", proxima: "c2_e11" },
    c2_e11: { quem: "kaito", texto: "Cinco minutos. Eu abro a loja às dez.", proxima: "c3_01" },

    /* =================== CENA 3 — QUANTO EU DEVO =================== */
    c3_01: { tipo: "narracao", cenario: "sala-sn", transicao: "tempo", legenda: "9h10 — Cena 3", sprite: "ren", texto: "A gente sobe a escada sem falar. Quando eu abro a porta, o Ren está sentado no sofá, de costas retas, como se tivesse ouvido a moto e se preparado. Os dois se olham. O Kaito, na porta, com o capacete na mão. O Ren, no sofá, com a mão na costela.", proxima: "c3_02" },
    c3_02: { tipo: "narracao", texto: "Ninguém fala. A geladeira faz barulho. Eu fico parada no meio, segurando o pote, sem saber se eu sou a dona da casa ou a juíza.", proxima: "c3_03" },
    c3_03: { quem: "kaito", texto: "...Bom dia.", proxima: "c3_04" },
    c3_04: { quem: "ren", texto: "...Bom dia.", proxima: "c3_05" },
    c3_05: { cenario: "cozinha", tipo: "narracao", texto: "Eu divido o lámen em três tigelas na mesa da cozinha. A do Ren com os dois ovos. O Kaito não senta. Fica encostado na pia, de braços cruzados, comendo de pé. O Ren senta devagar e olha para a tigela antes de olhar para qualquer um.", proxima: "c3_06" },
    c3_06: { quem: "ren", texto: "Quanto eu devo?", proxima: "c3_07" },
    c3_07: { tipo: "narracao", texto: "Ele pergunta olhando para o Kaito. Não para mim.", proxima: "c3_08" },
    c3_08: { quem: "kaito", texto: "Nada.", proxima: "c3_08b" },
    c3_08b: { quem: "ren", texto: "Ninguém dá nada sem querer nada.", proxima: "c3_08c" },
    c3_08c: { quem: "kaito", texto: "O meu tio quer que você coma. É só isso que ele quer de qualquer pessoa. Come.", proxima: "c3_08d" },
    c3_08d: { quem: "ren", texto: "O tio da loja que eu...", proxima: "c3_08e" },
    c3_08e: { tipo: "narracao", texto: "Ele não termina a frase. Fica olhando para a tigela, parado. A loja que ele atormentou por meses. O lámen daquela loja, na frente dele, ainda quente. E o sobrinho do dono encostado na pia.", proxima: "c3_08f" },
    c3_08f: { quem: "kaito", texto: "Ele sabe quem você é. Eu falei pra ele ontem à noite. Ele colocou o ovo a mais depois disso.", proxima: "c3_08g" },
    c3_08g: { tipo: "narracao", texto: "O Ren abaixa a cabeça. Pega os hashis. Come devagar, por causa da costela, e não para mais. Até o fim. Até o caldo. O Kaito termina antes, lava a própria tigela sem ninguém pedir e coloca no escorredor.", proxima: "c3_08h" },
    c3_08h: { quem: "kaito", texto: "A costela. Quem fez?", proxima: "c3_08i" },
    c3_08i: { quem: "ren", texto: "...Gente da minha casa.", proxima: "c3_08j" },
    c3_08j: { tipo: "narracao", texto: "O Kaito fica olhando para ele. Não pergunta mais nada. Só faz que sim, uma vez, devagar, como quem guarda uma informação num lugar seguro.", proxima: "c3_08k" },
    c3_08k: { quem: "kaito", texto: "Eu tenho que abrir a loja.", proxima: "c3_08l" },
    c3_08l: { tipo: "narracao", texto: "Eu levo ele até a porta. No corredor, ele coloca o capacete debaixo do braço e vira para mim.", proxima: "c3_08m" },
    c3_08m: { quem: "kaito", texto: "Ele lavou a tigela dele? Ou você lava tudo?", proxima: "c3_08n" },
    c3_08n: { quem: "eu", texto: "Ele lava. E alinha no escorredor.", proxima: "c3_08o" },
    c3_08o: { quem: "kaito", texto: "...Tá. Liga.", proxima: "c3_08p" },
    c3_08p: { tipo: "narracao", texto: "E desce. Eu ouço os passos dele na escada, depois o motor, depois mais nada. Quando eu volto para a cozinha, o Ren está empilhando a tigela dele em cima da minha, com os hashis alinhados do lado.", proxima: "c3_08q" },
    c3_08q: { quem: "ren", texto: "Ele não me bateu.", proxima: "c3_08r" },
    c3_08r: { quem: "eu", texto: "Ele não bate em quem já está quebrado.", proxima: "c3_10" },
    c3_10: { caminhos: [
      { flag: "Vai_ferro_velho", proxima: "c4_01" },
      { flag: "Ferro_velho_Takeo", proxima: "c4_01" }
    ], proxima: "c4_o01" },

    /* =================== CENA 4 — O FERRO-VELHO =================== */
    c4_01: { tipo: "narracao", cenario: "cozinha", transicao: "tempo", legenda: "9h40 — Cena 4", sprite: "ren", texto: "Eu olho o relógio da cozinha. Quase dez. O Victor. O ferro-velho. Eu tinha esquecido. Eu não tinha esquecido. Eu só não sabia se ia.", proxima: "c4_01b" },
    c4_01b: { quem: "eu", texto: "Ren. Eu combinei com o Victor de ir no ferro-velho da avenida. Às dez.", proxima: "c4_01c" },
    c4_01c: { quem: "ren", texto: "Vai.", proxima: "c4_01d" },
    c4_01d: { quem: "eu", texto: "Você vai ficar bem sozinho?", proxima: "c4_01e" },
    c4_01e: { quem: "ren", texto: "Eu fiquei bem sozinho a vida inteira. Vai. Leva o celular. Liga pro Kaito se precisar.", proxima: "c4_01f" },
    c4_01f: { quem: "eu", texto: "Você está me mandando ligar pro Kaito?", proxima: "c4_01g" },
    c4_01g: { quem: "ren", texto: "Ele pediu. Eu ouvi.", proxima: "c4_01h" },
    c4_01h: { tipo: "narracao", texto: "Eu me arrumo correndo, pego a mochila e deixo o remédio das duas em cima da mesa, do lado de um copo d'água, com um bilhete: “DUAS HORAS. NÃO ESQUECE.”", proxima: "c4_01i" },
    c4_01i: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "tô indo. atrasada uns dez minutos.", proxima: "c4_01j" },
    c4_01j: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Eu já estou aqui. Eu espero.", proxima: "c4_01k" },
    c4_01k: { caminhos: [
      { flag: "Ferro_velho_Takeo", proxima: "c4_01t" }
    ], proxima: "c4_01l" },
    c4_01t: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu também estou indo! Com a caixa de ferramenta! Ela é pesada! Eu vou demorar!", proxima: "c4_01l" },
    c4_01l: { sprite: null, tipo: "narracao", cenario: "rua", transicao: "tempo", legenda: "10h10", texto: "Eu pego o ônibus da esquina. Sábado de manhã, ônibus quase vazio, um senhor dormindo no banco da frente com a cabeça encostada no vidro. Eu fico olhando a avenida passar e pensando no Kaito encostado na pia, comendo de pé. No Ren perguntando quanto devia, olhando para ele.", proxima: "c4_01m" },
    c4_01m: { sprite: "victor", cenario: "galpao", tipo: "narracao", texto: "Eu desço dois pontos depois. O ferro-velho da avenida é um galpão sem parede de um lado, com pilhas de lata, roda empilhada até o teto e um cachorro magro dormindo no sol. Tem cheiro de ferrugem e óleo velho. O Victor está no portão, de pirulito na boca, as mãos no bolso.", proxima: "c4_01n" },
    c4_01n: { quem: "victor", texto: "Doze minutos.", proxima: "c4_01o" },
    c4_01o: { quem: "eu", texto: "Eu avisei dez.", proxima: "c4_01p" },
    c4_01p: { quem: "victor", texto: "Eu sei. Eu contei os dois a mais. ...Vem.", proxima: "c4_02" },
    c4_02: { caminhos: [
      { flag: "Ferro_velho_Takeo", proxima: "c4_t01" }
    ], proxima: "c4_03" },
    c4_t01: { tipo: "narracao", sprite: "takeo:fora", texto: "Dois minutos depois, o Takeo, correndo, com uma caixa de ferramenta vermelha maior que o braço que acabou de sarar.", proxima: "c4_t02" },
    c4_t02: { quem: "victor", texto: "...Você trouxe lixa.", proxima: "c4_t03" },
    c4_t03: { quem: "takeo", texto: "Sempre precisa de lixa.", proxima: "c4_03" },
    c4_03: { tipo: "narracao", sprite: "victor", transicao: "tempo", legenda: "10h50", texto: "O Victor anda pelo ferro-velho como quem conhece o lugar de cor. Passa reto pelos motores, pelos para-choques, pelas rodas. Ele procura uma coisa só. Quase uma hora depois, no fundo do galpão, embaixo de uma pilha de porta de geladeira, ele para. Abaixa. Puxa com as duas mãos. Um tanque amassado, com ferrugem na borda e a tinta quase toda descascada. Dá para ver que um dia foi verde-escuro.", proxima: "c4_03b" },
    c4_03b: { tipo: "narracao", texto: "Ele fica agachado, com a mão em cima do tanque, por muito tempo. O pirulito parado na boca. O barulho da avenida lá fora parece longe.", proxima: "c4_04" },
    c4_04: { quem: "victor", texto: "Era dessa cor.", proxima: "c4_esc2" },

    // ▶ ESCOLHA 2 — O tanque
    c4_esc2: { escolhas: [
      { texto: "A. “Quando ela ligar, você vai mostrar pra ele?”", proxima: "c4_2a_1", pontos: { victor: 2 }, flags: ["Mostrar_pai"] },
      { texto: "B. “Ela não precisa ser pra ninguém. Pode ser só sua.”", proxima: "c4_2b_1", pontos: { victor: 3 }, flags: ["So_sua"] },
      { texto: "C. Pegar o outro lado do tanque e ajudar a carregar.", proxima: "c4_2c_1", pontos: { victor: 3 }, flags: ["Carregou_tanque"] }
    ]},
    c4_2a_1: { quem: "victor", texto: "Eu não sei onde ele mora. Mas eu sei o barulho do motor. Se ele passar perto, ele vai saber.", proxima: "c4_10" },
    c4_2b_1: { quem: "victor", texto: "...Ninguém nunca falou isso.", proxima: "c4_10" },
    c4_2c_1: { tipo: "narracao", texto: "A gente levanta junto. Eu tomo cuidado para levantar só a minha metade.", proxima: "c4_2c_2" },
    c4_2c_2: { quem: "victor", texto: "...Obrigado.", proxima: "c4_10" },

    c4_10: { sprite: "victor", cenario: "rua", tipo: "narracao", transicao: "tempo", legenda: "12h40", texto: "Na barraca de pastel do lado do portão, banco de plástico, toldo listrado, óleo chiando. O Victor pede carne com queijo sem perguntar o que eu quero. É o que eu ia pedir. Quando eu vou pegar o dinheiro, ele já pagou. A gente come em silêncio, olhando a avenida, e é um silêncio bom.", proxima: "c4_11" },
    c4_11: { tipo: "narracao", texto: "Até o celular dele vibrar em cima do banco de plástico. Depois o meu. Depois o dele de novo. E de novo. Ele olha a tela. Para de mastigar. O pastel fica parado no meio do caminho.", proxima: "c5_01" },

    // --- Outro_sabado: ela não foi ---
    c4_o01: { tipo: "narracao", cenario: "sala-sn", transicao: "tempo", legenda: "10h — Cena 4", sprite: "ren", texto: "Às dez, o celular vibra. Uma foto do Victor: o portão do ferro-velho, vazio, e o pé dele no canto da foto. Sem legenda. Ele foi mesmo assim.", proxima: "c4_o01b" },
    c4_o01b: { tipo: "narracao", transicao: "tempo", legenda: "12h40", texto: "Eu fico em casa, sentada no chão da sala, fazendo lição de química do lado do sofá, para o caso de o Ren precisar de alguma coisa. Ele não precisa. Mas fica acordado olhando eu errar a mesma equação três vezes, e corrige o meu oxigênio sem levantar a cabeça do travesseiro.", proxima: "c4_o02" },
    c4_o02: { tipo: "narracao", texto: "Ao meio-dia e meia, o meu celular vibra em cima do caderno. Uma vez. Duas. Cinco. Não para. O Ren abre os olhos e olha para o celular antes de mim.", proxima: "c5_01" },

    /* =================== CENA 5 — A SERENA =================== */
    c5_01: { tipo: "narracao", transicao: "tempo", legenda: "12h45 — Cena 5", texto: "Eu desbloqueio a tela. Uma notificação de uma conta que eu não sigo. Conta nova. Sem foto. Uma publicação só.", proxima: "c5_02" },
    c5_02: { tipo: "narracao", efeito: "eco", texto: "Eu, de madrugada, na rua da lan, embaixo do poste da padaria. Do meu lado, um garoto de capuz, segurando a costela. A luz pega metade do rosto dele. O olho roxo. O corte na boca.", proxima: "c5_02b" },
    c5_02b: { tipo: "pensamento", texto: "Ontem. Na volta da lan. A esquina da padaria. Alguém estava lá. Alguém viu a gente e ficou parado, no escuro, esperando a hora certa de apertar o botão.", proxima: "c5_03" },
    c5_03: { quem: "mensagem", rotulo: "Legenda", texto: "a menina do capacete vermelho trocou de garupa? 👀 alguém reconhece o gripado?", proxima: "c5_04" },
    c5_04: { tipo: "pensamento", texto: "Uma conta nova. Uma foto de longe. A mesma letra minúscula. Eu já vi esse jeito antes. Na foto da tinta azul.", proxima: "c5_05" },
    c5_05: { quem: "mensagem", rotulo: "Comentários", texto: "“é o ren do terceiro b?” · “o filho do kawano??” · “ele tá sumido faz dias” · “a SN escondendo o ren?????” · “alguém marca o kaito”", proxima: "c5_06" },
    c5_06: { tipo: "narracao", texto: "Quarenta comentários em cinco minutos. Eu fico olhando o número subir e não consigo fazer nada. E aí o print chega no grupo dos meninos.", proxima: "c5_07" },
    c5_07: { quem: "mensagem", rotulo: "Mensagem — Ryuji (grupo dos meninos)", texto: "isso aqui é o REN??? a Serena acabou de me mandar perguntando se não é o Ren. É O REN. Na rua dela. De madrugada.", proxima: "c5_08" },
    c5_08: { quem: "mensagem", rotulo: "Mensagem — Ryuji (grupo dos meninos)", texto: "o cara que fez aquilo com o Takeo. o cara que atormentou a loja do tio por meses. SN. Responde.", proxima: "c5_09" },
    c5_09: { quem: "mensagem", rotulo: "Mensagem — Blake (grupo dos meninos)", texto: "Ryuji. Espera.", proxima: "c5_10" },
    c5_10: { quem: "mensagem", rotulo: "Mensagem — Ryuji (grupo dos meninos)", texto: "espera nada. eu tô indo aí.", proxima: "c5_11" },
    c5_11: { tipo: "narracao", texto: "O Takeo não escreve nada. O “visualizado por Takeo” aparece embaixo da foto. E fica lá. É pior do que se ele tivesse escrito.", proxima: "c5_12" },
    c5_12: { tipo: "narracao", texto: "E então, separada do grupo, uma notificação que eu não esperava. O Kaito encaminhou uma conversa para mim. Sem comentário.", proxima: "c5_13" },
    c5_13: { quem: "mensagem", rotulo: "Serena → Kaito (11h52)", texto: "[foto] achei que você devia saber 🤍 ela está escondendo ele. o menino que fez aquilo com o seu tio.", proxima: "c5_14" },
    c5_14: { quem: "mensagem", rotulo: "Kaito → Serena (11h53)", texto: "Eu sei.", proxima: "c5_15" },
    c5_15: { quem: "mensagem", rotulo: "Serena → Kaito (11h53)", texto: "...você SABE?", proxima: "c5_16" },
    c5_16: { tipo: "narracao", texto: "Depois disso, mais nada. Ele não respondeu. Às 12h40, a foto apareceu na conta nova. Às 12h44, a Serena mandou para o Ryuji.", proxima: "c5_17" },
    c5_17: { tipo: "pensamento", texto: "Ela tentou pelo Kaito primeiro. Não funcionou. Então ela foi pelo único que ia explodir.", proxima: "c5_17b" },
    c5_17b: { tipo: "narracao", texto: "E aí chega uma mensagem pra mim. De um número que eu não tenho salvo. Eu não preciso ter.", proxima: "c5_17c" },
    c5_17c: { quem: "mensagem", rotulo: "Mensagem — Número desconhecido", texto: "que pena, SN. agora todo mundo sabe quem você esconde no sofá. 🤍 o Kaito vai ter que escolher entre você e os amigos dele. eu só ajudei ele a escolher mais rápido.", proxima: "c5_17d" },
    c5_17d: { tipo: "narracao", texto: "Eu aperto o celular. A tela, que já estava rachada, racha mais um pouco, uma linha fina atravessando o coração branco. Eu respiro fundo. Uma vez. Duas. A minha mão não para de tremer.", proxima: "c5_esc_s" },

    // ▶ ESCOLHA — A mensagem da Serena
    c5_esc_s: { escolhas: [
      { texto: "A. Responder. “Você não ajudou ninguém a escolher. Ele já escolheu. Você que não aceita.”", proxima: "c5_sa_1", pontos: {}, flags: ["Respondeu_Serena_53"] },
      { texto: "B. Printar a mensagem e mandar pro Kaito. Sem comentário.", proxima: "c5_sb_1", pontos: { kaito: 2 }, flags: ["Print_pro_Kaito"] },
      { texto: "C. Não responder. Bloquear. Ela quer que eu responda.", proxima: "c5_sc_1", pontos: {}, flags: ["Bloqueou_Serena"] }
    ]},
    c5_sa_1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Você não ajudou ninguém a escolher. Ele já escolheu. Você que não aceita.", proxima: "c5_sa_2" },
    c5_sa_2: { quem: "mensagem", rotulo: "Mensagem — Número desconhecido", texto: "vamos ver segunda. 🤍", proxima: "c5_18" },
    c5_sb_1: { tipo: "narracao", texto: "Eu printo e mando pro Kaito. Ele visualiza na hora. Não responde. Trinta segundos depois, o meu celular toca.", proxima: "c5_18" },
    c5_sc_1: { tipo: "narracao", texto: "Eu bloqueio o número. Ela quer que eu responda. Ela quer que eu grite. Eu não vou dar isso pra ela.", proxima: "c5_18" },
    c5_18: { caminhos: [
      { flag: "Vai_ferro_velho", proxima: "c5_v01" },
      { flag: "Ferro_velho_Takeo", proxima: "c5_v01" }
    ], proxima: "c5_19" },
    c5_v01: { tipo: "narracao", sprite: null, texto: "Do outro lado do banco de plástico, o Victor guarda o celular no bolso. Não olha para mim. Olha para o óleo da barraca.", proxima: "c5_v02" },
    c5_v02: { caminhos: [
      { flag: "Distraiu_Victor", proxima: "c5_v02d" },
      { flag: "Deixou_ver", proxima: "c5_v02c" }
    ], proxima: "c5_v02p" },
    c5_v02p: { quem: "victor", texto: "O primo gripado.", proxima: "c5_v03" },
    c5_v02d: { quem: "victor", texto: "O seu “ninguém”. O que segurava a costela.", proxima: "c5_v03" },
    c5_v02c: { quem: "victor", texto: "O cara de capuz. Da máquina sete.", proxima: "c5_v03" },
    c5_v03: { quem: "eu", texto: "Victor...", proxima: "c5_v04" },
    c5_v04: { quem: "victor", texto: "Eu vi ele na lan. Eu não vou falar que vi. Pra ninguém. Mas os outros não precisam de mim. Eles têm a foto.", proxima: "c5_v05" },
    c5_v05: { quem: "victor", texto: "O Ryuji mora a dez minutos do seu prédio. Eu levo você. Agora.", proxima: "c5_19" },
    c5_19: { tipo: "narracao", texto: "O meu celular toca. O nome dele na tela. Eu atendo antes do segundo toque.", proxima: "c5_20" },
    c5_20: { quem: "kaito", texto: "Eu estou indo. Não abre a porta pra ninguém até eu chegar.", proxima: "c5_21" },
    c5_21: { quem: "eu", texto: "Kaito, é o Ryuji. Ele não vai—", proxima: "c5_22" },
    c5_22: { quem: "kaito", texto: "Eu sei o que o Ryuji vai. Eu conheço ele desde os nove. Não abre.", proxima: "c6_01" },

    /* =================== CENA 6 — A PORTA =================== */
    c6_01: { tipo: "narracao", cenario: "frente-casa-sn", transicao: "tempo", legenda: "13h05 — Cena 6", sprite: null, texto: "Na frente do prédio, o sábado continua normal para todo mundo. Uma senhora com carrinho de feira. Um menino de bicicleta. E duas motos virando a esquina quase juntas. A Relâmpago, amarela, cantando pneu. E a do Kaito, dois segundos antes.", proxima: "c6_02" },
    c6_02: { tipo: "narracao", sprite: "kaito:fora", texto: "O Kaito desce da moto e não tira o capacete. Anda até a porta do prédio, sem pressa, e para na frente dela. De braços cruzados. Como se a porta fosse dele.", proxima: "c6_03" },
    c6_03: { tipo: "narracao", sprite: "ryuji", texto: "O Ryuji desce da Relâmpago já andando, sem desligar o motor. Para a um metro do Kaito. A senhora do carrinho de feira atravessa a rua para o outro lado.", proxima: "c6_04" },
    c6_04: { quem: "ryuji", texto: "Sai da frente, Kaito.", proxima: "c6_05" },
    c6_05: { quem: "kaito", sprite: "kaito:fora", texto: "Não.", proxima: "c6_06" },
    c6_06: { quem: "ryuji", sprite: "ryuji", texto: "Ele está lá em cima. O Ren. No sofá dela. Você sabia?", proxima: "c6_07" },
    c6_07: { quem: "kaito", sprite: "kaito:fora", texto: "Sabia.", proxima: "c6_08" },
    c6_08: { tipo: "narracao", sprite: "ryuji", texto: "O Ryuji fica parado. Como se tivesse levado um soco de quem não esperava.", proxima: "c6_09" },
    c6_09: { quem: "ryuji", texto: "Você sabia. E não falou nada. Pra mim. Pro Blake. Pro TAKEO.", proxima: "c6_10" },
    c6_10: { quem: "ryuji", texto: "Você lembra o que ele fez com o Takeo, Kaito. Ele atormentou a loja do seu tio por meses. Ele seguiu a gente por meses. E ele está deitado no sofá dela comendo o lámen do seu tio.", proxima: "c6_11" },
    c6_11: { tipo: "narracao", sprite: "blake", texto: "O Blake chega a pé, correndo, com o rosto vermelho e sem fôlego. Para do lado do Ryuji. Não fala nada. Só olha para o Kaito na porta, como quem tenta entender de que lado ele está.", proxima: "c6_12" },
    c6_12: { caminhos: [
      { flag: "Vai_ferro_velho", proxima: "c6_v01" },
      { flag: "Ferro_velho_Takeo", proxima: "c6_v01" }
    ], proxima: "c6_13" },
    c6_v01: { tipo: "narracao", sprite: null, texto: "A moto do Victor encosta atrás deles. Eu desço da garupa. O Victor não desce. Fica sentado na moto, de capacete, olhando.", proxima: "c6_13" },
    c6_13: { tipo: "narracao", sprite: null, texto: "Eu paro do lado do Kaito, na frente da porta. O Ryuji olha para mim. Não é raiva. É pior. É a cara de quem confiava em alguém e não entende mais nada.", proxima: "c6_14" },
    c6_14: { quem: "ryuji", sprite: "ryuji", texto: "Por quê, SN? Ele. De todo mundo. Por que ele?", proxima: "c6_esc3" },

    // ▶ ESCOLHA 3 — Na frente da porta
    c6_esc3: { escolhas: [
      { texto: "A. Contar a verdade. “Porque eu achei ele no chão, quebrado, e ninguém mais foi.”", proxima: "c6_3a_1", pontos: { ryuji: 2 }, flags: ["Verdade_porta"] },
      { texto: "B. Não explicar. “É a minha casa, Ryuji. Ninguém sobe.”", proxima: "c6_3b_1", pontos: { kaito: 2 }, flags: ["Minha_casa"] },
      { texto: "C. Mostrar o celular. “Antes de subir, olha quem te mandou essa foto.”", proxima: "c6_3c_1", pontos: { blake: 2 }, flags: ["Mostrou_Serena"] }
    ]},
    c6_3a_1: { quem: "eu", texto: "Porque eu achei ele no chão, quebrado, e ninguém mais foi. Do mesmo jeito que ele foi atrás de mim no depósito quando ninguém mais foi.", proxima: "c6_3a_2" },
    c6_3a_2: { tipo: "narracao", texto: "O Ryuji abre a boca. Fecha. O depósito. Ele lembra do banco quebrado. Ele não sabia quem tinha ido atrás de mim.", proxima: "c6_15" },
    c6_3b_1: { quem: "eu", texto: "É a minha casa, Ryuji. Ninguém sobe.", proxima: "c6_3b_2" },
    c6_3b_2: { quem: "ryuji", texto: "Você acha que eu não subo?", proxima: "c6_3b_3" },
    c6_3b_3: { quem: "kaito", sprite: "kaito:fora", texto: "Ela acha. Eu tenho certeza.", proxima: "c6_15" },
    c6_3c_1: { quem: "eu", texto: "Antes de subir, olha quem te mandou essa foto.", proxima: "c6_3c_2" },
    c6_3c_2: { tipo: "narracao", texto: "Eu mostro o print. A Serena para o Kaito, às 11h52. O “achei que você devia saber 🤍”. O Blake lê por cima do ombro do Ryuji.", proxima: "c6_3c_3" },
    c6_3c_3: { quem: "blake", sprite: "blake", texto: "...Ela mandou pro Kaito primeiro. Não funcionou. Aí mandou pra você. Porque você ia vir.", proxima: "c6_3c_4" },
    c6_3c_4: { quem: "ryuji", sprite: "ryuji", texto: "Isso não muda o que ele fez com o Takeo.", proxima: "c6_3c_5" },
    c6_3c_5: { quem: "blake", sprite: "blake", texto: "Não. Mas muda quem está mandando você subir.", proxima: "c6_15" },

    // (todas as opções continuam aqui)
    c6_15: { tipo: "narracao", sprite: null, texto: "Um barulho de moto virando a esquina. Mais devagar que as outras. Todo mundo vira. O Takeo. Ele estaciona do outro lado da rua, tira o capacete, e a calçada inteira fica em silêncio.", proxima: "c6_16" },
    c6_16: { tipo: "narracao", sprite: "takeo:fora", texto: "Ele não olha para o Ryuji. Não olha para o Kaito. Olha para mim. Depois para a janela do quarto andar.", proxima: "c6_17" },
    c6_17: { quem: "takeo", texto: "Ele está lá?", proxima: "c6_18" },
    c6_18: { quem: "eu", texto: "Está.", proxima: "c6_19" },
    c6_19: { tipo: "narracao", sprite: null, texto: "E aí, atrás de mim, eu ouço a porta do prédio abrir.", proxima: "c6_20" },
    c6_20: { sprite: "ren", tipo: "narracao", texto: "O Ren. Com o capuz abaixado, segurando a costela com uma mão e o corrimão com a outra. O rosto branco de dor. Ele desceu os quatro andares sozinho, degrau por degrau, e ninguém ouviu.", proxima: "c6_20b" },
    c6_20b: { tipo: "pensamento", texto: "Quatro andares. Com a costela quebrada. Para descer até a única calçada do bairro onde quatro pessoas querem bater nele.", proxima: "c6_21" },
    c6_21: { quem: "eu", texto: "Ren. Volta lá pra cima.", proxima: "c6_22" },
    c6_22: { quem: "ren", texto: "Eles vieram por minha causa. Não é justo eles brigarem com você na sua porta.", proxima: "c6_23" },
    c6_23: { tipo: "narracao", texto: "Ele passa por mim sem olhar. Passa pelo Kaito. Para no meio da calçada, sozinho, na frente do Ryuji, do Blake e do Takeo. Não levanta as mãos. Não fecha os punhos. Só fica ali.", proxima: "c6_24" },
    c6_24: { quem: "ren", texto: "Eu pedi pra ela não contar. A culpa é minha. Se alguém vai bater em alguém hoje, bate em mim.", proxima: "c6_25" },
    c6_25: { tipo: "narracao", sprite: "ryuji", texto: "O Ryuji dá um passo. O punho dele fecha.", proxima: "c6_26" },
    c6_26: { tipo: "narracao", sprite: null, texto: "O Kaito não se mexe. Eu me mexo. Um passo, para ficar do lado do Ren. A minha mão já está fechada também. Eu sinto a força subindo pelo braço, quente, como água fervendo, e a barra de ferro do portão, que eu estou segurando sem perceber, começa a entortar.", proxima: "c6_27" },
    c6_27: { tipo: "pensamento", texto: "Se o Ryuji encostar nele, eu não sei o que eu faço. Eu não sei se eu consigo segurar.", proxima: "c6_28" },
    c6_28: { quem: "takeo", sprite: "takeo:fora", texto: "Ryuji.", proxima: "c6_29" },
    c6_29: { tipo: "narracao", texto: "Uma palavra. Baixa. O Ryuji para.", proxima: "c6_30" },
    c6_30: { quem: "takeo", texto: "Foi comigo. Quem decide sou eu.", proxima: "c6_31" },
    c6_31: { tipo: "narracao", texto: "O Takeo atravessa a rua devagar e para na frente do Ren. O Ren é mais alto. Mas agora, segurando a costela, com o rosto branco, ele parece menor que o Takeo.", proxima: "c6_32" },
    c6_32: { quem: "takeo", texto: "Quem fez isso com você?", proxima: "c6_33" },
    c6_33: { quem: "ren", texto: "...Gente da minha casa.", proxima: "c6_34" },
    c6_34: { tipo: "narracao", texto: "O Takeo fica olhando para ele muito tempo. Para a costela. Para o olho roxo.", proxima: "c6_35" },
    c6_35: { quem: "takeo", texto: "Hoje ninguém bate em ninguém que já está quebrado. Eu já estive quebrado. Não é justo.", proxima: "c6_36" },
    c6_36: { quem: "takeo", texto: "Mas eu não te perdoei. Eu só não vou bater.", proxima: "c6_37" },
    c6_37: { quem: "ren", texto: "...Eu sei.", proxima: "c6_37b" },
    c6_37b: { tipo: "narracao", texto: "Ninguém fala nada. Um carro passa devagar pela rua, o motorista olhando, e vai embora. O vento mexe a árvore da calçada. O Takeo continua olhando para o Ren mais um tempo. Depois vira as costas e volta para a moto dele.", proxima: "c6_38" },
    c6_38: { tipo: "narracao", sprite: "ryuji", texto: "O Ryuji fica parado mais um segundo, com o punho fechado. Depois abre a mão, devagar, como se doesse. Vira, sobe na Relâmpago e acelera até o motor gritar.", proxima: "c6_39" },
    c6_39: { quem: "ryuji", texto: "Você escondeu isso da gente, Kaito. Não esquece que você escondeu.", proxima: "c6_40" },
    c6_40: { tipo: "narracao", sprite: null, texto: "E vai, cantando pneu na esquina. O barulho demora para sumir. O Blake fica. Olha para o Kaito por um tempo longo. Depois para mim. Depois para o Ren, ainda parado no meio da calçada.", proxima: "c6_41" },
    c6_41: { quem: "blake", sprite: "blake", texto: "Eu vou atrás dele. Antes que ele faça uma besteira. Depois a gente conversa. Os quatro. Sem a Serena no meio.", proxima: "c6_42" },
    c6_42: { tipo: "narracao", sprite: "kaito:fora", texto: "Um por um, eles vão embora. A rua volta a ser uma rua de sábado. O Kaito tira o capacete. As mãos dele estão tremendo. Ele enfia as duas no bolso da jaqueta para eu não ver. Eu vejo.", proxima: "c6_43" },
    c6_43: { quem: "kaito", texto: "Ele vai ficar sem falar comigo um tempo. O Ryuji.", proxima: "c6_esc4" },

    // ▶ ESCOLHA 4 — Depois da porta
    c6_esc4: { escolhas: [
      { texto: "A. “Você ficou na frente da porta. Contra eles. Por mim.”", proxima: "c6_4a_1", pontos: { kaito: 3 }, flags: ["Ficou_na_porta"] },
      { texto: "B. “Eu vou atrás da Serena. Hoje.”", proxima: "c6_4b_1", pontos: { kaito: 2 }, flags: ["Atras_Serena"] },
      { texto: "C. “Desculpa. Isso é culpa minha.”", proxima: "c6_4c_1", pontos: { kaito: 2 }, flags: ["Desculpa_porta"] }
    ]},
    c6_4a_1: { quem: "eu", texto: "Você ficou na frente da porta. Contra eles. Por mim.", proxima: "c6_4a_2" },
    c6_4a_2: { quem: "kaito", texto: "Por você. E porque o Ryuji ia se arrepender. Ele não é assim. Ele só fica assim quando é com o Takeo.", proxima: "c6_44" },
    c6_4b_1: { quem: "eu", texto: "Eu vou atrás da Serena. Hoje.", proxima: "c6_4b_2" },
    c6_4b_2: { quem: "kaito", texto: "Não. Hoje não. Hoje você está com raiva. Você sabe o que acontece com as coisas quando você está com raiva.", proxima: "c6_4b_3" },
    c6_4b_3: { tipo: "narracao", texto: "Eu olho para a minha mão. A barra do portão do prédio está levemente torta, onde eu segurei sem perceber.", proxima: "c6_4b_4" },
    c6_4b_4: { quem: "kaito", texto: "Segunda. Juntos. Eu falo com ela primeiro.", proxima: "c6_44" },
    c6_4c_1: { quem: "eu", texto: "Desculpa. Isso é culpa minha.", proxima: "c6_4c_2" },
    c6_4c_2: { quem: "kaito", texto: "Não. É culpa de quem tirou a foto. Você só não ligou.", proxima: "c6_4c_3" },
    c6_4c_3: { quem: "kaito", texto: "Da próxima vez, liga.", proxima: "c6_44" },
    c6_44: { sprite: "ren", tipo: "narracao", texto: "O Ren está parado no meio da calçada, ainda segurando a costela. O Kaito olha para ele. Os dois se olham por um tempo.", proxima: "c6_45" },
    c6_45: { quem: "kaito", texto: "Sobe. Você não devia ter descido quatro andares com essa costela.", proxima: "c6_46" },
    c6_46: { quem: "ren", texto: "Eles vieram por mim.", proxima: "c6_47" },
    c6_47: { quem: "kaito", texto: "E você desceu. Eu vi. ...Sobe.", proxima: "c7_01" },

    /* =================== CENA 7 — CONTA QUE NÃO FECHA =================== */
    c7_01: { tipo: "narracao", cenario: "sala-sn-noite", transicao: "tempo", legenda: "Sábado, 21h — Cena 7", sprite: null, texto: "A tarde passa devagar e pesada. A conta nova some às três. O post também. Mas todo mundo já tinha printado. O grupo dos meninos fica em silêncio pela primeira vez desde que eu entrei nele.", proxima: "c7_02" },
    c7_02: { sprite: "ren", cenario: "cozinha-sn-noite", tipo: "narracao", texto: "À noite, na cozinha, só a luz de cima acesa. Eu e o Ren na mesa, com dois copos de leite morno. A casa só nossa. Lá fora, a rua quieta, um cachorro latindo longe.", proxima: "c7_03" },
    c7_03: { quem: "ren", texto: "Quando a costela deixar, eu vou embora.", proxima: "c7_04" },
    c7_04: { quem: "eu", texto: "Por causa de hoje?", proxima: "c7_05" },
    c7_05: { quem: "ren", texto: "Hoje o Kaito ficou contra os amigos dele na sua porta. Por minha causa. O Ryuji não fala mais com ele. O Takeo olhou pra mim e não bateu. Isso é pior.", proxima: "c7_06" },
    c7_06: { quem: "ren", texto: "Eu não consigo pagar isso. É uma conta que não fecha.", proxima: "c7_esc5" },

    // ▶ ESCOLHA 5 — A conta
    c7_esc5: { escolhas: [
      { texto: "A. “Você não é conta, Ren. Você é visita.”", proxima: "c7_5a_1", pontos: {}, flags: ["Visita_Ren"] },
      { texto: "B. “Vai embora pra onde? Pra casa que fez isso com você?”", proxima: "c7_5b_1", pontos: {}, flags: ["Casa_que_fez"] },
      { texto: "C. “Você desceu quatro andares hoje. Já pagou.”", proxima: "c7_5c_1", pontos: {}, flags: ["Ja_pagou"] }
    ]},
    c7_5a_1: { quem: "eu", texto: "Você não é conta, Ren. Você é visita. Visita não paga.", proxima: "c7_5a_2" },
    c7_5a_2: { quem: "ren", texto: "Eu nunca fui visita.", proxima: "c7_5a_3" },
    c7_5a_3: { quem: "eu", texto: "Agora é.", proxima: "c7_20" },
    c7_5b_1: { quem: "eu", texto: "Vai embora pra onde? Pra casa que fez isso com você?", proxima: "c7_5b_2" },
    c7_5b_2: { tipo: "narracao", texto: "A cara dele muda. Como se eu tivesse apertado justamente a costela.", proxima: "c7_5b_3" },
    c7_5b_3: { quem: "ren", texto: "...Não sei pra onde.", proxima: "c7_5b_4" },
    c7_5b_4: { quem: "eu", texto: "Então não vai. Não ainda.", proxima: "c7_20" },
    c7_5c_1: { quem: "eu", texto: "Você desceu quatro andares hoje. Sozinho. Pra levar a culpa na frente de quatro caras que te odeiam. Já pagou.", proxima: "c7_5c_2" },
    c7_5c_2: { quem: "ren", texto: "Isso não foi pagamento.", proxima: "c7_5c_3" },
    c7_5c_3: { quem: "eu", texto: "Eu sei. Foi coragem. É mais caro.", proxima: "c7_20" },

    // (todas as opções continuam aqui)
    c7_20: { quem: "ren", texto: "A garota da foto. A que mandou.", proxima: "c7_21" },
    c7_21: { quem: "eu", texto: "A Serena.", proxima: "c7_22" },
    c7_22: { quem: "ren", texto: "Ela não queria me machucar. Eu não importo pra ela. Ela queria que eles brigassem com o Kaito. E com você.", proxima: "c7_23" },
    c7_23: { tipo: "pensamento", texto: "Ele viu em uma tarde o que eu demorei semanas pra ver.", proxima: "c7_24" },
    c7_24: { quem: "ren", texto: "Liga pra ele. O Kaito. Ele está sozinho hoje.", proxima: "r_cam" },

    /* =================== ROTA — SÁBADO À NOITE =================== */
    r_cam: { caminhos: [
      { flag: "Rota_Kaito", proxima: "rk_01" },
      { flag: "Rota_Takeo", proxima: "rt_01" },
      { flag: "Rota_Blake", proxima: "rb_01" },
      { flag: "Rota_Ryuji", proxima: "rr_01" },
      { flag: "Rota_Victor", proxima: "rv_01" }
    ], proxima: "rk_01" },

    // ---------- Rota Kaito ----------
    rk_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 23h", sprite: null, texto: "Eu ligo. Ele atende no primeiro toque. Ao fundo, nada. Nem panela, nem o tio cantando.", proxima: "rk_02" },
    rk_02: { quem: "eu", texto: "Onde você está?", proxima: "rk_03" },
    rk_03: { quem: "kaito", texto: "Na frente da casa do Ryuji. Ele não abre.", proxima: "rk_esc" },
    rk_esc: { escolhas: [
      { texto: "A. “Fica aí. Ele vai abrir.”", proxima: "rk_a1", pontos: { kaito: 3 }, flags: ["Ele_vai_abrir"] },
      { texto: "B. “Quer que eu vá?”", proxima: "rk_b1", pontos: { kaito: 2 }, flags: ["Quer_que_eu_va"] },
      { texto: "C. “Obrigada por hoje, Kaito.”", proxima: "rk_c1", pontos: { kaito: 3 }, flags: ["Obrigada_porta"] }
    ]},
    rk_a1: { quem: "kaito", texto: "Eu sei. Eu fico até ele abrir. Nem que seja amanhã.", proxima: "r_fim" },
    rk_b1: { quem: "kaito", texto: "Não. Isso é entre eu e ele. Dorme.", proxima: "r_fim" },
    rk_c1: { quem: "kaito", texto: "...Liga amanhã também. Mesmo sem acontecer nada.", proxima: "r_fim" },

    // ---------- Rota Takeo ----------
    rt_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 23h", sprite: null, texto: "Onze da noite. O Takeo.", proxima: "rt_02" },
    rt_02: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu não bati nele. Eu fiquei a tarde inteira pensando se eu fui fraco ou se eu fui certo. A minha avó disse que as duas coisas às vezes são iguais.", proxima: "rt_esc" },
    rt_esc: { escolhas: [
      { texto: "A. “Você foi o mais forte de todos hoje.”", proxima: "rt_a1", pontos: { takeo: 4 }, flags: ["Mais_forte_Takeo"] },
      { texto: "B. “Você não precisa perdoar ele.”", proxima: "rt_b1", pontos: { takeo: 3 }, flags: ["Nao_precisa_perdoar"] },
      { texto: "C. “Desculpa por não ter te contado.”", proxima: "rt_c1", pontos: { takeo: 3 }, flags: ["Desculpa_Takeo"] }
    ]},
    rt_a1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu não me senti forte. Eu me senti com o braço doendo de novo. Mas obrigado.", proxima: "r_fim" },
    rt_b1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu sei. Eu não vou. Mas eu também não vou deixar o Ryuji fazer isso por mim.", proxima: "r_fim" },
    rt_c1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu entendo por que você não contou. Eu só queria ter sabido por você. Não por uma foto.", proxima: "r_fim" },

    // ---------- Rota Blake ----------
    rb_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 23h", sprite: null, texto: "Onze da noite. O Blake.", proxima: "rb_02" },
    rb_02: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "O Ryuji está no meu quarto. Ele quebrou a minha cadeira. Agora está dormindo no chão. Amanhã ele vai estar menos bravo. Segunda, talvez fale com o Kaito.", proxima: "rb_esc" },
    rb_esc: { escolhas: [
      { texto: "A. “Obrigada por ter ficado com ele.”", proxima: "rb_a1", pontos: { blake: 3 }, flags: ["Ficou_Ryuji"] },
      { texto: "B. “Você está bravo comigo também?”", proxima: "rb_b1", pontos: { blake: 3 }, flags: ["Bravo_Blake"] },
      { texto: "C. “E a Serena?”", proxima: "rb_c1", pontos: { blake: 2 }, flags: ["E_a_Serena"] }
    ]},
    rb_a1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Alguém tinha que ficar. O Kaito ficou com você. Eu fiquei com ele.", proxima: "r_fim" },
    rb_b1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Um pouco. Por você não ter confiado na gente. Mas eu entendo. A gente não ia ouvir.", proxima: "r_fim" },
    rb_c1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Segunda. Eu vou estar lá quando o Kaito falar com ela. Com o print.", proxima: "r_fim" },

    // ---------- Rota Ryuji ----------
    rr_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Domingo, 0h30", sprite: null, texto: "Meia-noite e meia. Uma mensagem. Do Ryuji. Só pra mim.", proxima: "rr_02" },
    rr_02: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "eu não ia bater em você. eu nunca ia. eu só não sabia o que fazer com a raiva. desculpa por ter gritado na sua porta.", proxima: "rr_esc" },
    rr_esc: { escolhas: [
      { texto: "A. “Eu sei que não ia, Ryuji.”", proxima: "rr_a1", pontos: { ryuji: 3 }, flags: ["Sei_que_nao_ia"] },
      { texto: "B. “Fala com o Kaito. Ele está na sua porta.”", proxima: "rr_b1", pontos: { ryuji: 3 }, flags: ["Kaito_na_porta_Ryuji"] },
      { texto: "C. “Você protege o Takeo. Eu entendo.”", proxima: "rr_c1", pontos: { ryuji: 3 }, flags: ["Protege_Takeo"] }
    ]},
    rr_a1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "eu ainda odeio ele. o Ren. mas eu odeio mais a Serena agora.", proxima: "r_fim" },
    rr_b1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "eu sei. eu vi da janela. eu vou deixar ele lá mais uma hora. depois eu abro.", proxima: "r_fim" },
    rr_c1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "desde o primário. ninguém encosta no Takeo. nem eu deixo o Takeo encostar em ninguém que vai machucar ele de volta.", proxima: "r_fim" },

    // ---------- Rota Victor ----------
    rv_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sábado, 23h", sprite: null, texto: "Onze da noite. O Victor. Dois dias seguidos.", proxima: "rv_02" },
    rv_02: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Eu não falei pra ninguém que vi ele na lan. Nem hoje, na sua porta. Ninguém perguntou. Eu também não ia responder.", proxima: "rv_esc" },
    rv_esc: { escolhas: [
      { texto: "A. “Obrigada, Victor.”", proxima: "rv_a1", pontos: { victor: 3 }, flags: ["Obrigada_Victor_porta"] },
      { texto: "B. “Por que você não desceu da moto hoje?”", proxima: "rv_b1", pontos: { victor: 3 }, flags: ["Nao_desceu"] },
      { texto: "C. “E o tanque?”", proxima: "rv_c1", pontos: { victor: 2 }, flags: ["E_o_tanque"] }
    ]},
    rv_a1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Não precisa. Eu sei como é precisar de um lugar onde ninguém pergunta nada.", proxima: "r_fim" },
    rv_b1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Porque se o Ryuji fosse subir, alguém tinha que estar com a moto ligada pra levar o Ren embora. Eu deixei ligada o tempo todo.", proxima: "r_fim" },
    rv_c1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Lixei a borda. Embaixo da tinta velha tem um adesivo. Um dragão pequeno. Vou deixar ele ficar.", proxima: "r_fim" },

    /* =================== FIM =================== */
    r_fim: { tipo: "narracao", cenario: "sala-sn-noite", transicao: "tempo", legenda: "Domingo, 1h", sprite: "ren", texto: "Uma da manhã. Eu não consigo dormir. Passo pela sala para pegar água. O Ren está acordado, sentado no sofá, no escuro, com as mãos em cima dos joelhos, olhando para a porta.", proxima: "f_02" },
    f_02: { tipo: "pensamento", texto: "Ele está esperando alguém subir. Ninguém vai subir hoje. Mas ele não sabe disso.", proxima: "f_03" },
    f_03: { tipo: "pensamento", texto: "A Serena tentou me derrubar pelo Kaito. Não deu. Então ela tentou derrubar o Kaito pelos amigos dele. Segunda, eu vou olhar na cara dela.", proxima: "ep_fim" },

    // Fim do Capítulo 53 (crie a entrada "capitulo53" em dados/capitulos.js).
    ep_fim: { fim: "capitulo53" }
  }
});

/*
 * GANCHOS PARA O CAPÍTULO 54 (anotações do roteiro)
 *  • MANHÃ: o ovo (Amanha_faco_eu: queimou, ele comeu tudo / Troca_Ren: "Não precisa de força."). A mãe fora de cena.
 *  • KAITO: lámen do tio. Bravo porque ela não ligou. Se não sabia do Ren, AGORA SABE. (Admitiu_Kaito / Defendeu_Ren / Ninguem_viu).
 *  • REN: "Quanto eu devo?" — o lámen da loja que ele atormentou. "Ele sabe quem você é. Mandou mesmo assim."
 *  • VICTOR (ferro-velho): achou o tanque verde-escuro. (Mostrar_pai / So_sua / Carregou_tanque). Viu o post e entendeu que o
 *    "primo" era o Ren. Não contou pra ninguém. Levou a SN de moto até o prédio e ficou com a moto ligada.
 *  • A SERENA ATACOU: conta nova (12h40), foto da SN e do Ren de madrugada na rua da lan. Antes, às 11h52, mandou só pro Kaito
 *    ("achei que você devia saber 🤍") — ele respondeu "Eu sei." — então ela mandou pro RYUJI ("esse não é o Ren?").
 *    Mensagem direta pra SN: "agora todo mundo sabe quem você esconde no sofá. 🤍 o Kaito vai ter que escolher entre você e os
 *    amigos dele." (Respondeu_Serena_53 / Print_pro_Kaito / Bloqueou_Serena). A conta sumiu às 15h. Todo mundo printou.
 *  • A PORTA: o Kaito chegou primeiro e ficou na frente da porta contra a própria gangue ("Sabia."). O Ryuji: "Você lembra o que
 *    ele fez com o Takeo." (Verdade_porta / Minha_casa / Mostrou_Serena: o Blake entendeu o jogo da Serena). O Takeo: "Foi comigo.
 *    Quem decide sou eu." / "Hoje ninguém bate em ninguém que já está quebrado. Mas eu não te perdoei." O REN DESCEU sozinho:
 *    "Se alguém vai bater em alguém hoje, bate em mim." / "Gente da minha casa." O Ryuji foi embora: "Você escondeu isso da gente, Kaito."
 *    O Blake foi atrás dele. O Kaito ficou com as mãos tremendo. (Ficou_na_porta / Atras_Serena: "Segunda. Juntos." / Desculpa_porta).
 *    A SN entortou a barra do portão do prédio sem perceber.
 *  • NOITE: o Ren quer ir embora (Visita_Ren / Casa_que_fez / Ja_pagou). "Ela queria que eles brigassem com o Kaito. E com você."
 *  • ROTAS: Kaito esperando na porta do Ryuji, que não abre · Takeo "fui fraco ou fui certo?" · Blake: o Ryuji quebrou a cadeira
 *    e dormiu no chão dele · Ryuji pede desculpa à SN · Victor ficou com a moto ligada pra tirar o Ren de lá se precisasse.
 *  • → NO 54: segunda-feira. A SN, o Kaito e o Blake vão olhar na cara da Serena. O Ryuji ainda não fala com o Kaito.
 *
 * ESCOLHAS DO CAPÍTULO
 *  1 O Kaito · 2 O tanque (só se foi ao ferro-velho) · 3 Na frente da porta · 4 Depois da porta · 5 A conta · Rota (1 por rota)
 *
 * FLAGS NOVAS
 *  Admitiu_Kaito · Defendeu_Ren · Ninguem_viu · Respondeu_Serena_53 · Print_pro_Kaito · Bloqueou_Serena · Mostrar_pai · So_sua · Carregou_tanque
 *  Verdade_porta · Minha_casa · Mostrou_Serena · Ficou_na_porta · Atras_Serena · Desculpa_porta
 *  Visita_Ren · Casa_que_fez · Ja_pagou · Ele_vai_abrir · Quer_que_eu_va · Obrigada_porta
 *  Mais_forte_Takeo · Nao_precisa_perdoar · Desculpa_Takeo · Ficou_Ryuji · Bravo_Blake · E_a_Serena
 *  Sei_que_nao_ia · Kaito_na_porta_Ryuji · Protege_Takeo · Obrigada_Victor_porta · Nao_desceu · E_o_tanque
 */