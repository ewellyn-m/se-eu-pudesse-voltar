/*
 * =====================================================================
 *  CAPÍTULO 42 — Cinco dias
 *  De sexta a quarta-feira, logo depois do Capítulo 41.
 *  (Junta e substitui os antigos 42, 43, 44 e 45.)
 * =====================================================================
 *
 *  ROTAS: usa a flag do Cap. 27 (Rota_Kaito · Rota_Takeo · Rota_Blake · Rota_Ryuji · Rota_Victor).
 *    Cenas com todos os meninos. Bloco de rota na quarta à noite.
 *
 *  CONTEXTO (Cap. 41)
 *    • A SN pintou a placa da oficina só com o Victor. Ele tirou um risco de tinta azul da bochecha dela com o polegar.
 *      Do outro lado da rua, alguém tirou foto desse segundo. A Serena mandou a foto pro Kaito. Ele não contou nada.
 *    • "Amanhã. Sete horas."
 *
 *  O QUE ACONTECE
 *    • SEXTA: o Kaito distante ("Você fecha sozinha"). Repete uma frase que não é dele. A Serena finge que torce o pé
 *      no vôlei (a SN não fica calada). Na chuva, ele olha pra SN e leva a Serena com o capacete vermelho.
 *    • SÁBADO: mensagens dele à meia-noite. A placa da oficina do Victor.
 *    • SEGUNDA: ele não vem. Foi buscar a Serena ("ela ligou chorando"). A SN vai a pé. A FORÇA escapa com a raiva.
 *      "Eu não sei dizer não quando ela chora." / "Eu sou o quê?" / "O depois."
 *    • TERÇA: 4h, lan house até 6h52. A Serena posta A FOTO por uma conta nova. O banco. A parede. Atrás do depósito,
 *      a SN desmorona e quem vai atrás é o REN. Só ele vê. "Fui eu."
 *    • QUARTA: o Kaito pagou a lan. Pouca palavra, uma verdade. "Posso?". A escola culpa a "licitação" pelas coisas
 *      quebradas. O Takeo tira o gesso. O Kaito manda o Ryuji levar a Serena.
 *
 *  REGRAS
 *    • Sala da SN: Takeo, Mio, Hana, Reina, Ren, Akane. Kaito, Blake, Ryuji, Victor e Serena são de outras salas.
 *    • Sem xadrez no Ren. O Ren não manda mensagem. Fala pouco. Sem narrar roupa. Sem flashback.
 *    • A Serena não explica plano. A SN não é boba e não defende a Serena. O Kaito fala pouco.
 *    • Hana normal (sem planilha).
 *
 *  PERSONAGENS
 *    Mio, Hana, Reina, Kaito, Takeo, Victor, Blake, Ryuji, Ren, Serena.
 *    Sem sprite / rótulo: Victor, Ren, Mãe, Mãe do Victor, Dono da lan house, Inspetor geral, Professor de educação física.
 *
 *  CENÁRIOS
 *    apartamento · sala-de-aula · patio-fundos · saida-colegio · beco-mercado (rua, garagem, lan) · vestiario · corredor · quarto-sn
 *
 *  Crie a entrada "capitulo42" em dados/capitulos.js (e apague as entradas antigas 43, 44 e 45).
 */
Roteiro.registrar("capitulo42", {
  inicio: "c1_01",
  cenas: {

    /* =================== SEXTA — CENA 1 — A FIVELA =================== */
    c1_01: { roupa: "escolar", tipo: "narracao", cenario: "frente-casa-sn", transicao: "tempo", legenda: "Sexta, 7h — Cena 1", sprite: "kaito", texto: "Sexta-feira. Sete horas. Ele está lá, encostado na moto, olhando o celular. Quando ela abre a porta do prédio, ele vira a tela para baixo, rápido, e guarda no bolso. Igual ontem, na esquina da padaria.", proxima: "c1_02" },
    c1_02: { quem: "kaito", texto: "Oi.", proxima: "c1_03" },
    c1_03: { tipo: "narracao", texto: "Ele estende o capacete vermelho. Ela pega. Encaixa na cabeça. Espera os dois dedos embaixo do queixo, o clique, os dois tapinhas no topo. Ele já está virado para a moto.", proxima: "c1_04" },
    c1_04: { quem: "kaito", texto: "Você fecha sozinha.", proxima: "c1_05" },
    c1_05: { tipo: "pensamento", texto: "Ele fecha todo dia. Faz um mês que ele fecha todo dia. Ele fechou até no dia da chuva do lámen, com a mão gelada.", proxima: "c1_esc1" },

    // ▶ ESCOLHA 1 — A fivela
    c1_esc1: { escolhas: [
      { texto: "A. “Aconteceu alguma coisa?”", proxima: "c1_1a_1", pontos: { kaito: 1 }, flags: ["Aconteceu_algo"] },
      { texto: "B. Fechar sozinha, com força no clique. “Pronto. Sozinha.”", proxima: "c1_1b_1", pontos: {}, flags: ["Fechou_sozinha"] },
      { texto: "C. Tirar o capacete e estender de volta. “Fecha você. Ou eu vou de ônibus.”", proxima: "c1_1c_1", pontos: { kaito: 2 }, flags: ["Fecha_voce"] }
    ]},
    c1_1a_1: { quem: "eu", texto: "Aconteceu alguma coisa?", proxima: "c1_1a_2" },
    c1_1a_2: { quem: "kaito", texto: "Nada.", proxima: "c1_1a_3" },
    c1_1a_3: { quem: "eu", texto: "Nada não deixa ninguém com essa cara.", proxima: "c1_1a_4" },
    c1_1a_4: { quem: "kaito", texto: "Sobe.", proxima: "c1_06" },
    c1_1b_1: { tipo: "narracao", texto: "Ela fecha. Clique. Alto, de propósito. Ele ouve. Os ombros dele mexem um pouco. Ele não vira.", proxima: "c1_1b_2" },
    c1_1b_2: { quem: "eu", texto: "Pronto. Sozinha.", proxima: "c1_06" },
    c1_1c_1: { quem: "eu", texto: "Fecha você. Ou eu vou de ônibus.", proxima: "c1_1c_2" },
    c1_1c_2: { tipo: "narracao", texto: "Ele olha para o capacete na mão dela. Para ela. Pega, coloca na cabeça dela, fecha. Clique. Sem tapinha. A mão dele sai rápido, como quem encostou em panela quente.", proxima: "c1_06" },
    c1_06: { tipo: "narracao", transicao: "tempo", sprite: null, texto: "Na garupa, no sinal da avenida, ela tira a mão da camisa dele e deixa em cima da coxa, do jeito de sempre. Toda manhã, no sinal, ele coloca a mão em cima da dela. Um segundo. O sinal abre. Ele tira.", proxima: "c1_07" },
    c1_07: { tipo: "narracao", texto: "Hoje o sinal fecha, fica vermelho, abre. A mão dele não sai do guidão.", proxima: "c1_08" },
    c1_08: { tipo: "pensamento", texto: "Ontem ele virou o celular pra baixo na padaria. Hoje de novo. Tem alguma coisa naquele celular que ele não quer que eu veja. E eu vou descobrir o que é.", proxima: "c2_01" },

    /* =================== SEXTA — CENA 2 — NA SALA =================== */
    c2_01: { tipo: "narracao", cenario: "sala-de-aula", transicao: "tempo", legenda: "Primeira aula — Cena 2", sprite: "takeo:escolar", texto: "Na sala, o Takeo está com o gesso em cima da carteira, todo rabiscado, e um papel de exame do lado, mostrando para quem passa como se fosse um boletim com dez.", proxima: "c2_02" },
    c2_02: { quem: "takeo", sprite: "takeo:escolar", texto: "O osso colou. Reto. O médico falou que eu tenho osso de atleta. Quarta eu tiro o gesso. Quarta. Eu vou poder coçar o braço. Eu sonho com isso toda noite.", proxima: "c2_03" },
    c2_03: { quem: "eu", texto: "Parabéns, Takeo. De verdade.", proxima: "c2_04" },
    c2_04: { tipo: "narracao", texto: "Ele sorri. Depois para de sorrir, olhando para a cara dela.", proxima: "c2_05" },
    c2_05: { quem: "takeo", sprite: "takeo:escolar", texto: "...Você está com cara de quem caiu de um balanço.", proxima: "c2_06" },
    c2_06: { quem: "eu", texto: "Eu não caí de nada.", proxima: "c2_07" },
    c2_07: { quem: "takeo", sprite: "takeo:escolar", texto: "Eu caí de um balanço. Eu sei a cara.", proxima: "c2_08" },
    c2_08: { tipo: "narracao", sprite: "hana", texto: "Do lado, a Hana não pergunta nada. Ela só arrasta a cadeira dois centímetros para perto da dela e encosta o ombro no ombro dela, por baixo da mesa, onde ninguém vê.", proxima: "c2_09" },
    c2_09: { quem: "hana", texto: "Você está bem?", proxima: "c2_10" },
    c2_10: { quem: "eu", texto: "Vou estar.", proxima: "c2_11" },
    c2_11: { tipo: "narracao", sprite: "ren", texto: "Perto da porta, o Ren está lendo. Ele não levanta os olhos. Mas, quando ela fala “vou estar”, ele para de virar a página.", proxima: "c3_01" },

    /* =================== SEXTA — CENA 3 — A GRADE =================== */
    c3_01: { tipo: "narracao", cenario: "patio-fundos", transicao: "tempo", legenda: "Intervalo — Cena 3", sprite: "serena", texto: "No intervalo, o Kaito não vem para o banco da árvore torta. Ele senta na grade da quadra, do outro lado do pátio. A Serena chega em trinta segundos, com duas caixinhas de suco de pêssego, e senta do lado dele. Ela fala. Ele escuta. Ela coloca o canudinho no suco dele antes de entregar.", proxima: "c3_02" },
    c3_02: { tipo: "pensamento", texto: "Suco de pêssego. Ela sabe qual ele gosta. Ela sabe desde o nono ano.", proxima: "c3_03" },
    c3_03: { tipo: "narracao", sprite: null, texto: "No banco, o Ryuji está contando uma história comprida sobre um pombo. O Blake come em silêncio, olhando para a grade. Ninguém fala nada sobre o lugar vazio. Todo mundo olha para ele.", proxima: "c3_04" },
    c3_04: { tipo: "narracao", sprite: "kaito", texto: "No fim do intervalo, o Kaito levanta da grade e passa pelo banco, no caminho da escada. Para do lado dela. Não senta.", proxima: "c3_05" },
    c3_05: { quem: "kaito", texto: "Você anda muito com eles.", proxima: "c3_06" },
    c3_06: { quem: "eu", texto: "Com quem?", proxima: "c3_07" },
    c3_07: { quem: "kaito", texto: "Com todo mundo. Você trata todo mundo igual.", proxima: "c3_08" },
    c3_08: { tipo: "pensamento", texto: "Essa frase não é dele. O Kaito não fala “todo mundo igual”. O Kaito fala três palavras e vai embora. Alguém colocou essa frase na boca dele. Com canudinho.", proxima: "c3_esc2" },

    // ▶ ESCOLHA 2 — A frase
    c3_esc2: { escolhas: [
      { texto: "A. “Quem te falou isso? Porque essa frase não é sua.”", proxima: "c3_2a_1", pontos: { kaito: 2 }, flags: ["Quem_disse"] },
      { texto: "B. “Se tem alguma coisa, pergunta. Na minha cara. Agora.”", proxima: "c3_2b_1", pontos: { kaito: 2 }, flags: ["Pergunta_na_cara"] },
      { texto: "C. “Vai lá, Kaito. O seu suco de pêssego está esquentando.”", proxima: "c3_2c_1", pontos: { kaito: 1 }, flags: ["Suco_esquentando"] }
    ]},
    c3_2a_1: { quem: "eu", texto: "Quem te falou isso? Porque essa frase não é sua.", proxima: "c3_2a_2" },
    c3_2a_2: { tipo: "narracao", texto: "Ele não responde. Mas os olhos dele vão, sozinhos, um segundo, para a grade. Para onde a Serena está jogando a caixinha de suco no lixo e acenando para ele.", proxima: "c3_09" },
    c3_2b_1: { quem: "eu", texto: "Se tem alguma coisa, pergunta. Na minha cara. Agora.", proxima: "c3_2b_2" },
    c3_2b_2: { tipo: "narracao", texto: "Ele abre a boca. Ela vê a pergunta ali, na ponta. Ele fecha.", proxima: "c3_09" },
    c3_2c_1: { quem: "eu", texto: "Vai lá, Kaito. O seu suco de pêssego está esquentando.", proxima: "c3_2c_2" },
    c3_2c_2: { tipo: "narracao", texto: "O Ryuji engasga com a coxinha. O Blake para de mastigar. O Kaito fica parado, ouvindo a frase dela bater nele.", proxima: "c3_09" },
    c3_09: { quem: "kaito", texto: "Eu não sei se eu quero ouvir a resposta.", proxima: "c3_10" },
    c3_10: { tipo: "narracao", sprite: null, texto: "E vai. Sobe a escada sem olhar para trás. Ela fica olhando para a escada vazia.", proxima: "c3_11" },
    c3_11: { tipo: "pensamento", texto: "Que resposta? Ele nem fez a pergunta.", proxima: "c3_12" },
    c3_12: { sprite: "victor", tipo: "narracao", texto: "Alguém senta no lugar vazio do banco, de pirulito de morango na boca, com o joelho balançando.", proxima: "c3_13" },
    c3_13: { quem: "victor", texto: "Quem fica com essa cara por causa de uma fivela merece uma fivela melhor. Eu vi da janela. Eu vejo tudo da janela. Eu sou praticamente um porteiro.", proxima: "c3_14" },
    c3_14: { tipo: "narracao", texto: "E, sem aviso, ele faz a cara do Caramelo tentando entender a placa da oficina. A testa franzida, a cabeça de lado, a língua um pouco para fora. É tão igual que ela ri. Pela metade. Mas ri.", proxima: "c3_15" },
    c3_15: { quem: "victor", texto: "Amanhã. Sete da noite. A minha mãe chega às sete e quinze. A placa tem que estar acesa antes. Você vai?", proxima: "c3_16" },
    c3_16: { quem: "eu", texto: "Eu vou.", proxima: "c4_01" },

    /* =================== SEXTA — CENA 4 — O VÔLEI =================== */
    c4_01: { tipo: "narracao", cenario: "patio-fundos", transicao: "tempo", legenda: "Educação física — Cena 4", sprite: null, texto: "A última aula é educação física, com a turma do bloco C, porque a quadra é uma só. Vôlei. O céu está cinza, baixo, pesado. A turma da Serena tem aula vaga e metade dela está na arquibancada. A Serena, na primeira fila. Do lado da rede. Do lado de onde o Kaito está jogando.", proxima: "c4_02" },
    c4_02: { tipo: "narracao", texto: "Uma bola sai da quadra e vai parar na arquibancada. A Serena levanta para pegar. Desce os degraus com a bola na mão. E, no último degrau, ela para, coloca o pé de lado com cuidado, e senta no chão. E grita.", proxima: "c4_03" },
    c4_03: { quem: "desconhecido", rotulo: "Professor de educação física", texto: "Ninguém mexe! Deixa eu ver!", proxima: "c4_04" },
    c4_04: { tipo: "narracao", sprite: "serena", texto: "O tornozelo não está inchado. Não está roxo. A Serena está chorando, segurando o tornozelo esquerdo com as duas mãos, olhando para a quadra. Para o Kaito.", proxima: "c4_05" },
    c4_05: { quem: "serena", texto: "Kaito... você me ajuda? Só até a enfermaria. Eu não consigo apoiar.", proxima: "c4_06" },
    c4_06: { tipo: "pensamento", texto: "Ela não caiu. Eu vi. Ela sentou. E desceu o degrau com o pé direito na frente. Se fosse torcer, era o direito.", proxima: "c4_07" },
    c4_07: { tipo: "narracao", sprite: "blake", texto: "Do lado dela, o Blake, com a bola embaixo do braço, fala baixo, sem tirar o olho da Serena.", proxima: "c4_08" },
    c4_08: { quem: "blake", texto: "Não é assim que se cai.", proxima: "c4_esc3" },

    // ▶ ESCOLHA 3 — O tornozelo
    c4_esc3: { escolhas: [
      { texto: "A. Falar alto, pra quadra inteira: “Professor, ela desceu com o pé direito. Está segurando o esquerdo.”", proxima: "c4_3a_1", pontos: {}, flags: ["Expos_tornozelo"] },
      { texto: "B. Chegar primeiro. “Deixa que eu levo. Eu sou forte.” E levantar ela como um saco de arroz.", proxima: "c4_3b_1", pontos: {}, flags: ["Saco_de_arroz"] },
      { texto: "C. Não falar nada agora. Guardar. “Eu vou falar, Mio. Na hora certa.”", proxima: "c4_3c_1", pontos: {}, flags: ["Hora_certa"] }
    ]},
    c4_3a_1: { quem: "eu", texto: "Professor, ela desceu com o pé direito. Ela está segurando o esquerdo.", proxima: "c4_3a_2" },
    c4_3a_2: { tipo: "narracao", sprite: "serena", texto: "A quadra fica quieta. Alguém na arquibancada ri, baixinho. A Serena olha para as próprias mãos. E troca. Do esquerdo para o direito. Devagar, como se a dor tivesse mudado de lugar sozinha. Mais duas pessoas riem.", proxima: "c4_3a_3" },
    c4_3a_3: { quem: "serena", texto: "...Dói os dois. Eu caí torta.", proxima: "c4_09" },
    c4_3b_1: { tipo: "narracao", texto: "Ela atravessa a quadra antes de qualquer um. Abaixa, passa um braço pelas costas da Serena, outro embaixo dos joelhos, e levanta. Sem esforço nenhum. Como quem levanta uma mochila.", proxima: "c4_3b_2" },
    c4_3b_2: { quem: "eu", texto: "Deixa que eu levo. Eu sou forte. A enfermaria é ali.", proxima: "c4_3b_3" },
    c4_3b_3: { tipo: "narracao", sprite: "serena", texto: "A Serena arregala os olhos. Esperneia. As duas pernas. As duas funcionando muito bem.", proxima: "c4_3b_4" },
    c4_3b_4: { quem: "serena", texto: "Não! Me põe no chão! O Kaito! Eu quero o Kaito!", proxima: "c4_3b_5" },
    c4_3b_5: { tipo: "narracao", texto: "Ela põe. Em pé. A Serena fica em pé nos dois pés por um segundo inteiro, na frente da turma toda, antes de lembrar de mancar.", proxima: "c4_09" },
    c4_3c_1: { tipo: "narracao", sprite: "mio", texto: "A Mio para do lado dela, com a bola de vôlei esquecida na mão.", proxima: "c4_3c_2" },
    c4_3c_2: { quem: "mio", texto: "Ela desceu igual atriz de novela. Você não vai falar nada?", proxima: "c4_3c_3" },
    c4_3c_3: { quem: "eu", texto: "Eu vou falar, Mio. Na hora certa. Quando não der pra ela chorar por cima.", proxima: "c4_09" },
    c4_09: { tipo: "narracao", sprite: "kaito", texto: "O Kaito vem. Ele olha para a Serena. Olha, um segundo, para a SN. E passa o braço da Serena por cima dos ombros e leva ela para a enfermaria, devagar. A Serena encosta a cabeça no ombro dele. Na porta da quadra, ela levanta os olhos e olha para a SN. Não sorri. Só olha.", proxima: "c4_10" },
    c4_10: { tipo: "pensamento", texto: "Ele viu. Eu sei que ele viu. Ele só não quer ver.", proxima: "c4_11" },
    c4_11: { tipo: "narracao", sprite: null, texto: "Lá em cima, o céu faz um barulho comprido. As primeiras gotas caem na quadra, grossas, espaçadas, como moedas.", proxima: "c5_01" },

    /* =================== SEXTA — CENA 5 — A CHUVA =================== */
    c5_01: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", legenda: "Saída — Cena 5", sprite: null, texto: "Na saída, chove forte. Do tipo que enche a calçada em dois minutos. O portão está cheio de gente embaixo da marquise. Do outro lado da rua, o Kaito, do lado da moto, com o capacete dele na cabeça e o capacete vermelho dela na mão. Molhado. Esperando.", proxima: "c5_02" },
    c5_02: { tipo: "pensamento", texto: "Ele está esperando. E na moto eu pergunto. Eu pergunto tudo. O celular, a frase, a resposta que ele não quer ouvir.", proxima: "c5_03" },
    c5_03: { tipo: "narracao", sprite: "serena", texto: "A Serena sai pelo portão, mancando, com um saquinho de gelo enrolado no tornozelo. Para na calçada, embaixo da chuva, sem guarda-chuva.", proxima: "c5_04" },
    c5_04: { quem: "serena", texto: "Kaito! O ônibus é muito longe, e a minha mãe não atende... Você passa perto da minha rua, não passa? Do mesmo jeito que passava?", proxima: "c5_05" },
    c5_05: { tipo: "narracao", sprite: "kaito", texto: "Alto. Alto o suficiente para atravessar a rua e a chuva, para o portão inteiro ouvir. O Kaito fica parado do lado da moto, com o capacete vermelho na mão. Olha para a Serena, encharcada. Olha para a marquise. Para ela. Os olhos se encontram um segundo.", proxima: "c5_esc4" },

    // ▶ ESCOLHA 4 — A marquise
    c5_esc4: { escolhas: [
      { texto: "A. Sair da marquise. Atravessar a rua na chuva. Ir até ele.", proxima: "c5_4a_1", pontos: { kaito: 2 }, flags: ["Atravessou_chuva"] },
      { texto: "B. Ficar parada. Não pedir. Se ele quiser, ele sabe onde ela está.", proxima: "c5_4b_1", pontos: {}, flags: ["Deixou_escolher"] },
      { texto: "C. Falar alto, pra rua inteira: “O tornozelo melhorou rápido, hein, Serena? Ontem era o esquerdo.”", proxima: "c5_4c_1", pontos: {}, flags: ["Gritou_tornozelo"] }
    ]},
    c5_4a_1: { tipo: "narracao", texto: "Ela sai da marquise. A chuva cai em cima dela de uma vez, gelada. Ela dá três passos na direção da rua.", proxima: "c5_06" },
    c5_4b_1: { tipo: "narracao", texto: "Ela fica parada. Segurando a alça da mochila tão forte que a mão fica branca. Ela não vai correr atrás de ninguém.", proxima: "c5_06" },
    c5_4c_1: { quem: "eu", texto: "O tornozelo melhorou rápido, hein, Serena? Na quadra era o esquerdo.", proxima: "c5_4c_2" },
    c5_4c_2: { tipo: "narracao", texto: "Umas risadas embaixo da marquise. A Serena nem vira. Ela só começa a chorar mais, na chuva, onde ninguém sabe o que é lágrima e o que é água.", proxima: "c5_06" },
    c5_06: { tipo: "narracao", texto: "O Kaito abaixa os olhos. Olha para o capacete vermelho na mão dele. E atravessa a rua. Não na direção dela.", proxima: "c5_07" },
    c5_07: { tipo: "narracao", efeito: "eco", texto: "Na direção da Serena.", proxima: "c5_08" },
    c5_08: { tipo: "narracao", sprite: "serena", texto: "Ele ajuda a Serena a subir na garupa. E coloca o capacete vermelho na cabeça dela. Ele não fecha a fivela. A Serena fecha sozinha. Passa os braços em volta da cintura dele, não na camisa, na cintura, e, por cima do ombro do Kaito, olha para a marquise.", proxima: "c5_09" },
    c5_09: { tipo: "narracao", sprite: null, efeito: "tremor", texto: "A moto liga e vai embora pela rua alagada, levantando água dos dois lados, com o capacete vermelho na garupa, até virar a esquina. O portão inteiro viu. Os celulares vibram em volta dela, um atrás do outro, como grilo.", proxima: "c5_10" },
    c5_10: { tipo: "pensamento", texto: "Ele olhou pra mim. E escolheu ela. Então fica com ela.", proxima: "c5_11" },
    c5_11: { tipo: "narracao", texto: "A Mio segura o braço dela. A Hana fica do outro lado, encostada no ombro dela, em silêncio. E aí alguém para na frente das três, com um guarda-chuva preto enorme, torto, com uma vareta quebrada. E um pirulito de morango na boca.", proxima: "c5_12" },
    c5_12: { quem: "victor", texto: "Eu não tenho moto hoje. Mas eu tenho um guarda-chuva quebrado e duas pernas. Eu te levo a pé. É romântico, se você não pensar muito.", proxima: "c5_esc5" },

    // ▶ ESCOLHA 5 — O guarda-chuva
    c5_esc5: { escolhas: [
      { texto: "A. Entrar embaixo do guarda-chuva. Sem falar nada.", proxima: "c5_5a_1", pontos: { victor: 3 }, flags: ["Guarda_chuva_Victor"] },
      { texto: "B. “Victor. Você está tomando chuva no ombro inteiro.”", proxima: "c5_5b_1", pontos: { victor: 3 }, flags: ["Ombro_chuva"] },
      { texto: "C. “Obrigada. Mas hoje eu vou sozinha.”", proxima: "c5_5c_1", pontos: { victor: 1 }, flags: ["Sozinha_chuva"] }
    ]},
    c5_5a_1: { tipo: "narracao", texto: "Ela entra. Eles andam. A vareta quebrada pinga no ombro dele o caminho inteiro. Ele não reclama uma vez. No meio do caminho, ela segura no braço dele, e ele finge que não percebeu, para ela não soltar.", proxima: "c5_13" },
    c5_5b_1: { quem: "eu", texto: "Victor. Você está tomando chuva no ombro inteiro.", proxima: "c5_5b_2" },
    c5_5b_2: { quem: "victor", texto: "O meu ombro é à prova d'água. É de fábrica. Eu sou praticamente um peixe.", proxima: "c5_5b_3" },
    c5_5b_3: { tipo: "narracao", texto: "Ela ri, pela metade, com os olhos ardendo. Ele chega o guarda-chuva mais para o lado dela e toma mais chuva ainda, e parece feliz.", proxima: "c5_13" },
    c5_5c_1: { quem: "eu", texto: "Obrigada. Mas hoje eu vou sozinha.", proxima: "c5_5c_2" },
    c5_5c_2: { tipo: "narracao", texto: "Ele faz que sim. Coloca o guarda-chuva torto na mão dela e sai andando na chuva sem nada, com as mãos no bolso, assobiando.", proxima: "c5_5c_3" },
    c5_5c_3: { quem: "victor", texto: "Sozinha, mas seca! Amanhã, sete horas! Traz o guarda-chuva, ele é da minha mãe!", proxima: "c5_13" },
    c5_13: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Sexta, à noite", sprite: null, texto: "À noite, a Mio manda um print sem falar nada. Um story da Serena. Foto de baixo, da garupa: as costas de uma camisa preta molhada, um pedaço da rua alagada. Na legenda, só um emoji de capacete e um coração vermelho.", proxima: "c5_14" },
    c5_14: { tipo: "narracao", texto: "Ela bloqueia a tela. Desbloqueia. Bloqueia. À meia-noite, o celular vibra duas vezes em cima da mesa. Ela não olha. Ela vira para a parede e não olha.", proxima: "c6_01" },

    /* =================== SÁBADO — CENA 6 — A PLACA =================== */
    c6_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn", transicao: "tempo", legenda: "Sábado — Cena 6", sprite: null, texto: "Sábado. Ela olha de manhã.", proxima: "c6_02" },
    c6_02: { quem: "mensagem", rotulo: "Mensagem — Kaito (00h04)", texto: "Desculpa.", proxima: "c6_03" },
    c6_03: { quem: "mensagem", rotulo: "Mensagem — Kaito (00h11)", texto: "Segunda eu passo. Sete horas.", proxima: "c6_04" },
    c6_04: { tipo: "pensamento", texto: "Desculpa pelo quê? Ele não falou. Ele nunca fala. Ele pede desculpa pra deixar a porta aberta e não entra.", proxima: "c6_05" },
    c6_05: { tipo: "narracao", texto: "Ela não responde. Deixa o celular na gaveta o dia inteiro.", proxima: "c6_06" },
    c6_06: { roupa: "fora", sprite: "victor", tipo: "narracao", cenario: "quintal-victor-noite", transicao: "tempo", legenda: "Sábado, 19h", texto: "Às sete da noite, na rua da garagem, o Victor está em cima de uma escada, mexendo num fio, e o Takeo, embaixo, segura a escada com o braço bom e dá ordens que ninguém pediu. A placa está pronta. Azul. As letras que ela pintou. Um pouco tortas no final.", proxima: "c6_07" },
    c6_07: { quem: "victor", texto: "Ela está chegando! O ônibus parou! Takeo, a tomada! A TOMADA!", proxima: "c6_08" },
    c6_08: { tipo: "narracao", texto: "O Takeo enfia o plugue com o pé. A placa acende. E uma mulher cansada, com bolsa no ombro, vira a esquina e para no meio da calçada, olhando para cima.", proxima: "c6_09" },
    c6_09: { tipo: "narracao", texto: "Ela não fala nada. Ela coloca a mão na boca. E chora. Ali, no meio da calçada, de bolsa no ombro, olhando o próprio nome aceso na frente da garagem.", proxima: "c6_10" },
    c6_10: { quem: "desconhecido", rotulo: "Mãe do Victor", texto: "Quem fez isso? Quem pintou?", proxima: "c6_11" },
    c6_11: { tipo: "narracao", texto: "O Victor aponta para a SN sem descer da escada. A mãe dele abraça ela tão forte que ela precisa lembrar de não abraçar de volta com força. Depois tem jantar. Arroz, ovo, e o Takeo comendo três pratos com uma mão só. E, na saída, um pote de margarina cheio de comida que, segundo a mãe do Victor, dura um ano.", proxima: "c6_12" },
    c6_12: { tipo: "pensamento", texto: "Foi a melhor hora da semana. A única hora inteira em que eu não pensei nele.", proxima: "c7_01" },

    /* =================== SEGUNDA — CENA 7 — A PÉ =================== */
    c7_01: { roupa: "escolar", tipo: "narracao", cenario: "frente-casa-sn", transicao: "tempo", legenda: "Segunda, 7h — Cena 7", sprite: null, texto: "Segunda-feira. Ela desce às sete. A calçada na frente do prédio está vazia.", proxima: "c7_02" },
    c7_02: { tipo: "narracao", texto: "Sete e cinco. Sete e dez. Um ônibus passa. Uma senhora com carrinho de feira. Um cachorro. Moto nenhuma.", proxima: "c7_03" },
    c7_03: { tipo: "narracao", texto: "Sete e doze. O celular vibra. Não é mensagem. É a rede de fofoca. Um story da Serena, de dez minutos atrás. A mesma garupa. O mesmo capacete vermelho, visto de dentro. Na legenda: “carona de novo 🤍”.", proxima: "c7_04" },
    c7_04: { tipo: "narracao", efeito: "tremor", texto: "A tela do celular racha na mão dela. Uma teia de vidro, do canto até o meio, atravessando o coração branco. Ela não apertou. Ela só segurou. A mão fechou sozinha.", proxima: "c7_05" },
    c7_05: { tipo: "pensamento", texto: "Ele escolheu ela. Então fica com ela. Eu não vou ficar aqui esperando, igual um poste.", proxima: "c7_06" },
    c7_06: { tipo: "narracao", cenario: "rua", transicao: "tempo", sprite: null, texto: "Ela vai a pé. Rápido. No beco do mercado, desviando de caixote, de carrinho, de poça. Um caixote de laranja está no meio do caminho. Ela só empurra com o pé, para tirar da frente. O caixote voa. Bate na parede do outro lado do beco e abre no meio, e as laranjas rolam até a sarjeta.", proxima: "c7_07" },
    c7_07: { tipo: "narracao", texto: "O feirante fica olhando para o caixote. Para ela. Para o caixote de novo. Ela pede desculpa, junta duas laranjas, deixa uma moeda na banca e vai embora andando mais rápido, com o coração batendo na garganta.", proxima: "c7_08" },
    c7_08: { tipo: "pensamento", texto: "Eu não chutei. Eu juro que eu não chutei. Eu só empurrei. Está saindo sozinha. Igual quando eu acordei aqui, no primeiro dia. Só que pior.", proxima: "c7_09" },
    c7_09: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", texto: "No portão da escola, ela para para respirar e segura a barra de ferro do portão, só para ter onde segurar. A barra entorta. Devagar, sem barulho, como canudo. Ela solta. A barra fica torta, com a marca dos dedos dela.", proxima: "c7_10" },
    c7_10: { tipo: "narracao", sprite: "kaito", texto: "E aí a moto chega. Encosta na calçada. A Serena desce da garupa, tira o capacete vermelho, arruma o cabelo. O Kaito desliga a moto. Ele vê ela. Ele vê ela ali, a pé, sozinha, sem fôlego.", proxima: "c7_11" },
    c7_11: { quem: "kaito", texto: "Ela ligou chorando. Seis e vinte. Eu achei que dava tempo.", proxima: "c7_12" },
    c7_12: { quem: "eu", texto: "Deu tempo pra ela.", proxima: "c7_13" },
    c7_13: { tipo: "narracao", texto: "Ele abaixa os olhos. E fala uma coisa que ela não esperava. Baixo, sem desculpa nenhuma dentro.", proxima: "c7_14" },
    c7_14: { quem: "kaito", texto: "Eu não sei dizer não quando ela chora.", proxima: "c7_15" },
    c7_15: { tipo: "pensamento", texto: "Ele sabe. Ele sabe o defeito dele. E foi mesmo assim.", proxima: "c7_esc6" },

    // ▶ ESCOLHA 6 — No portão
    c7_esc6: { escolhas: [
      { texto: "A. “Eu sou o quê, Kaito?”", proxima: "c7_6a_1", pontos: { kaito: 2 }, flags: ["Eu_sou_o_que"] },
      { texto: "B. “Então fica com ela.”", proxima: "c7_6b_1", pontos: { kaito: 1 }, flags: ["Fica_com_ela"] },
      { texto: "C. “Eu vou a pé. Todo dia. Pode parar de passar.”", proxima: "c7_6c_1", pontos: { kaito: 1 }, flags: ["Vou_a_pe"] }
    ]},
    c7_6a_1: { quem: "eu", texto: "Eu sou o quê, Kaito?", proxima: "c7_6a_2" },
    c7_6a_2: { tipo: "narracao", texto: "Ele abre a boca. Uma palavra quase sai.", proxima: "c7_6a_3" },
    c7_6a_3: { quem: "serena", sprite: "serena", texto: "Kaito... o sinal vai tocar. A gente vai se atrasar.", proxima: "c7_6a_4" },
    c7_6a_4: { quem: "eu", texto: "Eu respondo por você. Eu sou o depois. Eu sou quem sobra quando ela não liga.", proxima: "c7_16" },
    c7_6b_1: { quem: "eu", texto: "Então fica com ela.", proxima: "c7_6b_2" },
    c7_6b_2: { quem: "kaito", texto: "Não é...", proxima: "c7_6b_3" },
    c7_6b_3: { quem: "eu", texto: "É. Você mostrou que é. Duas vezes. Eu não preciso de uma terceira.", proxima: "c7_16" },
    c7_6c_1: { quem: "eu", texto: "Eu vou a pé. Todo dia. Pode parar de passar.", proxima: "c7_6c_2" },
    c7_6c_2: { quem: "kaito", texto: "Eu vou passar.", proxima: "c7_6c_3" },
    c7_6c_3: { quem: "eu", texto: "Passa. Eu não vou estar lá.", proxima: "c7_16" },
    c7_16: { tipo: "narracao", sprite: "serena", texto: "A Serena coloca a mão no braço dele, de leve, olhando para a SN com os olhos molhados.", proxima: "c7_17" },
    c7_17: { quem: "serena", texto: "Ela está brava por minha causa? Eu falei pra ele que eu podia ir de ônibus...", proxima: "c7_18" },
    c7_18: { tipo: "pensamento", texto: "Mentira. Ela ligou chorando às seis e vinte. Ninguém liga chorando às seis e vinte pra dizer que vai de ônibus.", proxima: "c7_19" },
    c7_19: { tipo: "narracao", sprite: null, texto: "Ela entra. Não olha para trás. Na porta, um menino do primeiro ano olha a barra torta do portão e fala para o amigo: “Foi um caminhão. Eu vi um caminhão ontem.”", proxima: "c7_20" },
    c7_20: { sprite: "ren", tipo: "narracao", texto: "E, encostado no muro do lado do portão, de mãos no bolso, o Ren. Ele olha para a barra torta. Para a mão dela. Para o rosto dela. Ela passa por ele sem parar.", proxima: "c7_21" },
    c7_21: { quem: "ren", texto: "Andou bem.", proxima: "c8_01" },

    /* =================== SEGUNDA — CENA 8 — O VESTIÁRIO =================== */
    c8_01: { tipo: "narracao", cenario: "sala-de-aula", transicao: "tempo", legenda: "Segunda — Cena 8", sprite: "takeo:escolar", texto: "Na sala, o Takeo coloca em cima da carteira dela, sem falar nada, uma bala de gengibre. Depois outra. Depois a terceira.", proxima: "c8_02" },
    c8_02: { quem: "takeo", sprite: "takeo:escolar", texto: "A minha avó falou que gengibre é bom pra raiva. Eu não falei pra ela que era você. Ela adivinhou. Ela adivinha tudo.", proxima: "c8_03" },
    c8_03: { quem: "takeo", sprite: "takeo:escolar", texto: "Quarta eu tiro o gesso. Quarta, se você quiser, eu vou a pé com você. Eu ando devagar. Mas eu ando.", proxima: "c8_04" },
    c8_04: { tipo: "narracao", sprite: null, texto: "Ela chupa a bala. Arde. Ajuda um pouco.", proxima: "c8_05" },
    c8_05: { tipo: "narracao", cenario: "vestiario", transicao: "tempo", texto: "Depois do intervalo, ela vai lavar o rosto no vestiário. Sozinha. A água gelada ajuda mais que a bala. Ela está com as duas mãos na pia quando a porta abre. E a Serena entra. Andando normal. Sem mancar nenhum.", proxima: "c8_06" },
    c8_06: { quem: "serena", sprite: "serena", texto: "Ah, oi! Que bom que eu te achei. Eu queria agradecer. Pelo capacete. O Kaito disse que eu podia usar quando precisasse.", proxima: "c8_07" },
    c8_07: { tipo: "pensamento", texto: "Ela não sabe se é verdade. Ela não vai dar o gosto de perguntar.", proxima: "c8_esc7" },

    // ▶ ESCOLHA 7 — No espelho
    c8_esc7: { escolhas: [
      { texto: "A. “Usa. Mas fecha a fivela sozinha. Ele só fecha a minha.”", proxima: "c8_7a_1", pontos: {}, flags: ["So_fecha_minha"] },
      { texto: "B. “O tornozelo sarou rápido, né? Melhor que o capacete. Esse não sara.”", proxima: "c8_7b_1", pontos: {}, flags: ["Tornozelo_rapido"] },
      { texto: "C. Não responder. Só olhar pra ela pelo espelho até ela ir embora.", proxima: "c8_7c_1", pontos: {}, flags: ["Olhou_espelho"] }
    ]},
    c8_7a_1: { quem: "eu", texto: "Usa. Mas fecha a fivela sozinha. Ele só fecha a minha.", proxima: "c8_7a_2" },
    c8_7a_2: { tipo: "narracao", texto: "Pela primeira vez, o sorriso da Serena para no meio. Só um segundo. Porque ela sabe. Ela estava na garupa. Ela fechou sozinha.", proxima: "c8_08" },
    c8_7b_1: { quem: "eu", texto: "O tornozelo sarou rápido, né? Você entrou andando. Melhor que o capacete. Esse não sara.", proxima: "c8_7b_2" },
    c8_7b_2: { tipo: "narracao", texto: "A Serena olha para os próprios pés. E, tarde demais, começa a mancar.", proxima: "c8_08" },
    c8_7c_1: { tipo: "narracao", texto: "Ela não fala nada. Ela só olha para a Serena pelo espelho, sem piscar. Dez segundos. Quinze. A Serena para de sorrir. Pega uma toalha de papel que não precisa. E sai.", proxima: "c8_08" },
    c8_08: { tipo: "narracao", efeito: "tremor", texto: "Quando a porta fecha, ela percebe as mãos. Ainda na pia. A louça rachou embaixo delas, de um lado ao outro, uma linha fina e escura, e a água escorre pela rachadura até o chão.", proxima: "c8_09" },
    c8_09: { tipo: "pensamento", texto: "Uma pia. Um portão. Um celular. Uma laranja. E se fosse a mão de alguém? E se fosse a Mio me abraçando? E se fosse ele?", proxima: "c8_10" },
    c8_10: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", legenda: "Segunda, saída", texto: "Na saída, a moto do outro lado da rua. O Kaito do lado dela, de pé, esperando. Ela passa pela calçada da escola, pelo lado de cá, e vai a pé. Ela não olha. Ela ouve a moto não ligar.", proxima: "c9_01" },

    /* =================== TERÇA — CENA 9 — QUATRO DA MANHÃ =================== */
    c9_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Terça, 4h — Cena 9", sprite: null, texto: "Quatro da manhã. Ela acorda e não dorme mais. Fica olhando o teto com as mãos fechadas em cima do lençol, com medo de abrir e rasgar o lençol junto.", proxima: "c9_02" },
    c9_02: { tipo: "pensamento", texto: "Se eu ficar aqui, eu quebro a cama. Se eu ficar aqui, eu fico esperando dar sete horas pra ver se ele vem. Eu não vou esperar.", proxima: "c9_03" },
    c9_03: { tipo: "narracao", texto: "Ela se veste no escuro. Pega a mochila. Na geladeira, um bilhete, com letra de quem está com pressa: “Tô bem. Saí cedo. Não precisa ligar.”", proxima: "c9_04" },
    c9_04: { roupa: "escolar", tipo: "narracao", cenario: "lan-house", transicao: "tempo", legenda: "Lan house, 4h30", texto: "A lan house do bairro abre vinte e quatro horas, ou pelo menos o dono dorme lá dentro, enrolado num cobertor, atrás do balcão. Ele acorda com o sininho da porta, olha para ela, olha para o relógio.", proxima: "c9_05" },
    c9_05: { quem: "dono_lan", texto: "Quatro e meia. Sozinha. Você não é a menina do torneio? ...Máquina sete. Não me conta nada. Eu não quero saber.", proxima: "c9_06" },
    c9_06: { tipo: "narracao", texto: "Arena dos Reinos. Sozinha. Fila ranqueada. Ela joga como joga quando tem vinte e oito anos por dentro e raiva por fora. Rápido, limpo, sem piedade. Ganha uma. Duas. Sete. Os outros jogadores começam a sair da fila quando veem o nome dela.", proxima: "c9_07" },
    c9_07: { tipo: "narracao", efeito: "tremor", texto: "Na décima primeira, alguém do time dela abandona no meio. Ela bate o mouse na mesa. Uma vez. O mouse abre no meio, como uma noz. Duas peças e uma mola no chão.", proxima: "c9_08" },
    c9_08: { tipo: "narracao", texto: "Ela pega o mouse da máquina do lado e continua. Às seis e meia, arranca o fone da cabeça sem pensar. A haste fica na mão dela. O resto fica na cabeça.", proxima: "c9_09" },
    c9_09: { tipo: "narracao", texto: "Seis e cinquenta e dois. Ela vai até o balcão com um mouse em duas peças e um fone em duas peças. O dono olha para os pedaços. Para ela.", proxima: "c9_10" },
    c9_10: { quem: "dono_lan", texto: "Isso aí é dívida, menina do torneio.", proxima: "c9_esc8" },

    // ▶ ESCOLHA 8 — No balcão
    c9_esc8: { escolhas: [
      { texto: "A. “Anota. Eu pago tudo até o fim do mês.”", proxima: "c9_8a_1", pontos: {}, flags: ["Divida_lan"] },
      { texto: "B. “Eu não tenho dinheiro. Mas eu sei jogar. Eu treino quem você quiser.”", proxima: "c9_8b_1", pontos: {}, flags: ["Treinar_lan"] },
      { texto: "C. Colocar todo o dinheiro da carteira no balcão e sair sem falar nada.", proxima: "c9_8c_1", pontos: {}, flags: ["Silencio_lan"] }
    ]},
    c9_8a_1: { quem: "eu", texto: "Anota. Eu pago tudo até o fim do mês.", proxima: "c9_8a_2" },
    c9_8a_2: { tipo: "narracao", texto: "Ele anota num caderninho, com uma letra torta: “Menina do torneio — mouse + fone”. E desenha uma carinha triste do lado.", proxima: "c9_11" },
    c9_8b_1: { quem: "eu", texto: "Eu não tenho dinheiro. Mas eu sei jogar. Eu treino quem você quiser.", proxima: "c9_8b_2" },
    c9_8b_2: { quem: "dono_lan", texto: "...Tem três moleques que vêm sábado. Os piores do bairro. Se eles ganharem uma partida, a gente fica quite.", proxima: "c9_11" },
    c9_8c_1: { tipo: "narracao", texto: "Ela coloca no balcão tudo que tem. Onze reais e uma moeda de cinquenta. O dono olha para o dinheiro e não pega. Ela sai antes de ele falar alguma coisa.", proxima: "c9_11" },
    c9_11: { tipo: "pensamento", texto: "Eu não sei se ele foi. Eu não vou olhar o celular. Se ele foi, ele achou a calçada vazia. Agora ele sabe como é.", proxima: "c10_01" },

    /* =================== TERÇA — CENA 10 — O PORTÃO =================== */
    c10_01: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", legenda: "Terça, 7h20 — Cena 10", sprite: "kaito", texto: "Ela chega na escola direto da lan, com os olhos vermelhos de tela e o cabelo amassado. E ele está no portão. Encostado na moto. Sem a Serena na garupa. Com o capacete vermelho no braço. Ele vê ela e endireita o corpo.", proxima: "c10_02" },
    c10_02: { quem: "kaito", texto: "Onde você estava?", proxima: "c10_03" },
    c10_03: { tipo: "narracao", texto: "Não é pergunta de briga. É pergunta de quem ficou dez minutos na frente de um prédio, tocou o interfone, e ouviu a mãe dela descer de roupão e dizer que ela saiu de madrugada.", proxima: "c10_04" },
    c10_04: { quem: "kaito", texto: "A sua mãe desceu. Ela não sabia onde você estava. Eu também não.", proxima: "c10_05" },
    c10_05: { tipo: "narracao", sprite: "serena", texto: "E, do nada, como se tivesse brotado do muro, a Serena. Do lado dele. Com a mão no braço dele. Com a cara preocupada mais bonita do mundo.", proxima: "c10_06" },
    c10_06: { quem: "serena", texto: "Ai, SN, a gente ficou tão preocupado... Sozinha? De madrugada? Foi uma noite difícil, né?", proxima: "c10_esc9" },

    // ▶ ESCOLHA 9 — No portão (terça)
    c10_esc9: { escolhas: [
      { texto: "A. Para o Kaito: “Não te interessa. Você não estava lá ontem. Hoje também não precisa.”", proxima: "c10_9a_1", pontos: { kaito: 1 }, flags: ["Nao_interessa"] },
      { texto: "B. Para a Serena: “A gente quem, Serena? Você e o meu capacete?”", proxima: "c10_9b_1", pontos: {}, flags: ["A_gente_quem"] },
      { texto: "C. Para o Kaito, baixo: “Agora você sabe como é chegar e não ter ninguém.”", proxima: "c10_9c_1", pontos: { kaito: 2 }, flags: ["Agora_sabe"] }
    ]},
    c10_9a_1: { quem: "eu", texto: "Não te interessa. Você não estava lá ontem. Hoje também não precisa.", proxima: "c10_07" },
    c10_9b_1: { quem: "eu", texto: "A gente quem, Serena? Você e o meu capacete?", proxima: "c10_9b_2" },
    c10_9b_2: { tipo: "narracao", texto: "A Serena pisca. Pela primeira vez, ela não tem a frase pronta. O Kaito olha para o capacete vermelho no braço dele como se tivesse acabado de lembrar de quem é.", proxima: "c10_07" },
    c10_9c_1: { quem: "eu", texto: "Agora você sabe como é chegar e não ter ninguém.", proxima: "c10_9c_2" },
    c10_9c_2: { tipo: "narracao", texto: "Ele não responde. Mas a frase entra. Ela vê entrar.", proxima: "c10_07" },
    c10_07: { tipo: "narracao", cenario: "sala-de-aula", transicao: "tempo", sprite: null, texto: "Na sala, ela apoia os cotovelos na carteira para não dormir. Na terceira aula, ouve um estalo. A tampa da carteira afundou embaixo dos cotovelos dela. Duas marcas redondas, perfeitas, na madeira. Ela coloca o caderno em cima.", proxima: "c10_08" },
    c10_08: { sprite: "ren", tipo: "narracao", texto: "Do outro lado da sala, o Ren levanta os olhos do livro. Olha para o caderno. Olha para ela. Volta para o livro. Não vira a página o resto da aula inteira.", proxima: "c11_01" },

    /* =================== TERÇA — CENA 11 — A FOTO =================== */
    c11_01: { tipo: "narracao", cenario: "patio-fundos", transicao: "tempo", legenda: "Intervalo — Cena 11", sprite: null, texto: "No intervalo, ela vai para o muro do bebedouro, com a Mio, a Hana e a Reina. O Blake já está lá, com a lancheira azul aberta. O Ryuji senta no chão com as coxinhas. No banco da árvore torta, do outro lado do pátio, o Kaito. Do lado dele, a Serena, com uma marmita aberta no colo.", proxima: "c11_02" },
    c11_02: { tipo: "narracao", texto: "E aí os celulares começam a vibrar. Primeiro o da Reina. Depois o da Hana. Depois três, quatro, o pátio inteiro, um atrás do outro. A rede de fofoca acordou.", proxima: "c11_03" },
    c11_03: { quem: "reina", sprite: "reina", texto: "Não é nada. Spam. Hana, canta alguma coisa. Agora.", proxima: "c11_04" },
    c11_04: { quem: "eu", texto: "Reina. Me mostra.", proxima: "c11_05" },
    c11_05: { tipo: "narracao", sprite: null, texto: "Ela não mostra. Ela pega o dela. O rachado. E abre.", proxima: "c11_06" },
    c11_06: { tipo: "narracao", efeito: "eco", texto: "Uma conta nova, sem foto, criada ontem às onze da noite. Uma publicação só. A garagem do Victor, de longe, do outro lado da rua. Ela e o Victor, a um palmo de distância, ele com o polegar na bochecha dela, olhando para a boca dela. Na legenda: “a menina do capacete vermelho não perde tempo 👀”.", proxima: "c11_07" },
    c11_07: { tipo: "pensamento", texto: "Era tinta. Tinta azul. Foi um segundo e o Caramelo latiu. Mas na foto não tem tinta. Na foto não tem Caramelo. Na foto tem só um segundo, parado, pra sempre.", proxima: "c11_08" },
    c11_08: { tipo: "pensamento", texto: "Quinta. A padaria. O celular virado pra baixo. A fivela. O “você trata todo mundo igual”. O capacete na cabeça dela. Era isso. Desde quinta.", proxima: "c11_09" },
    c11_09: { tipo: "narracao", sprite: "kaito", texto: "Do outro lado do pátio, o Kaito está olhando para ela. Sem o celular. Ele não precisa. Ele está olhando do jeito de quem já sabia o que ela ia ver.", proxima: "c11_10" },
    c11_10: { tipo: "narracao", texto: "Ela atravessa o pátio. A Mio levanta para ir atrás e a Hana segura a Mio pelo pulso. Ela para na frente do banco.", proxima: "c11_11" },
    c11_11: { quem: "eu", texto: "Era isso?", proxima: "c11_12" },
    c11_12: { quem: "kaito", texto: "...Eu recebi. Na quinta.", proxima: "c11_13" },
    c11_13: { quem: "eu", texto: "E não me perguntou. Viu uma foto, resolveu sozinho o que ela era, e foi buscar ela de moto.", proxima: "c11_14" },
    c11_14: { quem: "serena", sprite: "serena", texto: "SN, não é culpa dele... ninguém sabe quem postou isso. Coitado, ele está sofrendo tanto desde quinta...", proxima: "c11_15" },
    c11_15: { tipo: "pensamento", texto: "“Desde quinta.” A conta foi criada ontem. Como ela sabe que é desde quinta?", proxima: "c11_16" },
    c11_16: { tipo: "narracao", texto: "A Serena olha de volta, com os olhos molhados, perfeitos. E, tão rápido que ninguém mais no pátio vê, o canto da boca dela sobe.", proxima: "c11_esc10" },

    // ▶ ESCOLHA 10 — A foto
    c11_esc10: { escolhas: [
      { texto: "A. “Como você sabe que foi na quinta, Serena? Alto. Pra todo mundo ouvir.”", proxima: "c11_10a_1", pontos: { kaito: 1 }, flags: ["Como_sabe_quinta"] },
      { texto: "B. Ignorar a Serena. “Era tinta, Kaito. Tinta azul. Você não sabe nem perguntar.”", proxima: "c11_10b_1", pontos: { kaito: 2 }, flags: ["Era_tinta"] },
      { texto: "C. Não falar nada. Se ela abrir a boca, ela quebra alguma coisa.", proxima: "c11_10c_1", pontos: {}, flags: ["Calou_banco"] }
    ]},
    c11_10a_1: { quem: "eu", texto: "Como você sabe que foi na quinta, Serena? A conta foi criada ontem.", proxima: "c11_10a_2" },
    c11_10a_2: { tipo: "narracao", texto: "Meio segundo de silêncio. O pátio inteiro ouviu. A Serena pisca.", proxima: "c11_10a_3" },
    c11_10a_3: { quem: "serena", texto: "Ué... ele me contou. Não foi, Kaito?", proxima: "c11_10a_4" },
    c11_10a_4: { tipo: "narracao", sprite: "kaito", texto: "O Kaito vira a cabeça devagar para a Serena. Ele não lembra de ter contado. Dessa vez, ele não decide que contou. Ele fica olhando para ela, calado, e é a primeira vez que a Serena desvia o olho.", proxima: "c11_17" },
    c11_10b_1: { quem: "eu", texto: "Era tinta, Kaito. Tinta azul. Na minha bochecha. Ele tirou. Uma pergunta. Você não sabe nem perguntar.", proxima: "c11_10b_2" },
    c11_10b_2: { tipo: "narracao", texto: "Ela vê a palavra “tinta” entrando nele, devagar. Ele quer acreditar. E vê a mão da Serena no ombro dele, de leve, e a vontade ficando pela metade.", proxima: "c11_17" },
    c11_10c_1: { tipo: "narracao", texto: "Ela aperta os dentes. A mão fecha do lado do corpo, e ela sente a força subindo pelo braço como água fervendo.", proxima: "c11_17" },
    c11_17: { tipo: "narracao", sprite: null, efeito: "tremor", texto: "Ela segura no encosto do banco da árvore torta, só para ter onde colocar a mão. E o encosto quebra. Um estalo alto, de tábua velha, que faz o pátio inteiro virar. A tábua fica na mão dela, com os pregos enferrujados pendurados.", proxima: "c11_18" },
    c11_18: { quem: "serena", sprite: "serena", texto: "Kaito... ela está me assustando...", proxima: "c11_19" },
    c11_19: { tipo: "narracao", sprite: null, texto: "Ela solta a tábua. A tábua cai no chão com um barulho oco. Todo mundo olhando. A rede inteira com o celular na mão. Ela corre.", proxima: "c11_20" },
    c11_20: { tipo: "narracao", sprite: "kaito", texto: "O Kaito dá um passo. Um só. A Serena segura o braço dele com as duas mãos.", proxima: "c11_21" },
    c11_21: { quem: "serena", texto: "Não vai. Ela precisa de espaço. Você vai piorar.", proxima: "c11_22" },
    c11_22: { tipo: "narracao", sprite: null, texto: "Ele fica. Com a Serena pendurada no braço, olhando para o lugar onde ela sumiu. O sinal toca. O inspetor bate palma na porta do pátio, mandando todo mundo subir. E, na escada, ninguém percebe que um menino da sala dela desce, em vez de subir.", proxima: "c12_01" },

    /* =================== TERÇA — CENA 12 — ATRÁS DO DEPÓSITO =================== */
    c12_01: { tipo: "narracao", cenario: "patio-fundos", transicao: "tempo", legenda: "Atrás do depósito — Cena 12", sprite: null, texto: "Atrás do depósito de material de educação física tem um corredor estreito entre a parede e o muro da escola, onde ninguém vai. Mato, uma bola de vôlei murcha, uma cadeira sem assento. Ela para ali. Encosta as duas mãos na parede, respirando rápido demais.", proxima: "c12_02" },
    c12_02: { tipo: "pensamento", texto: "Um mouse. Um fone. Uma pia. Um portão. Um banco. Na frente de todo mundo. “Ela está me assustando.” E ele ficou.", proxima: "c12_03" },
    c12_03: { tipo: "narracao", efeito: "tremor", texto: "O punho dela bate na parede. Ela não decidiu bater. O reboco racha em volta da mão dela, numa estrela. E de novo. E de novo. A parede vai abrindo, rachadura em cima de rachadura, poeira branca caindo no cabelo. É como se o corpo fosse de outra pessoa e ela só estivesse dentro, assistindo.", proxima: "c12_04" },
    c12_04: { tipo: "narracao", texto: "Até as pernas pararem de segurar. Ela escorrega pela parede até o chão, no meio do mato, com as mãos abertas no colo, os nós dos dedos brancos de cimento. E chora. Do jeito que sai tudo de uma vez. O capacete, a calçada vazia, a foto, a tábua. Sem som no começo. Depois com som.", proxima: "c12_05" },
    c12_05: { tipo: "pensamento", texto: "Eu tenho vinte e oito anos e estou chorando atrás de um depósito de bola. Eu voltei no tempo pra consertar as coisas e não consigo nem segurar um banco sem quebrar.", proxima: "c12_06" },
    c12_06: { tipo: "narracao", texto: "Passos no mato. Devagar. Parando a alguns metros. Ela levanta a cabeça, com o rosto sujo de lágrima e poeira, esperando a Mio. Esperando ele. Esperando qualquer pessoa.", proxima: "c12_07" },
    c12_07: { sprite: "ren", tipo: "narracao", texto: "É o Ren. Parado na entrada do corredor, com as mãos nos bolsos. Olhando para ela. Para a estrela de rachaduras em cima da cabeça dela, do tamanho de uma janela.", proxima: "c12_08" },
    c12_08: { quem: "eu", texto: "Sai daqui, Ren. Você é a última pessoa que eu quero ver.", proxima: "c12_09" },
    c12_09: { quem: "ren", texto: "Eu sei.", proxima: "c12_10" },
    c12_10: { tipo: "narracao", texto: "Ele não sai. Ele também não chega perto. Senta no chão, ali mesmo, encostado no muro do outro lado, longe dela. E fica.", proxima: "c12_11" },
    c12_11: { quem: "eu", texto: "Por que você? Por que justo você?", proxima: "c12_12" },
    c12_12: { quem: "ren", texto: "Porque ninguém mais veio.", proxima: "c12_13" },
    c12_13: { tipo: "narracao", texto: "Ele não fala para machucar. Fala como quem fala que está chovendo. E é por isso que machuca. Muito tempo. Ela chorando. Ele olhando para o mato, como quem dá privacidade sem ir embora.", proxima: "c12_14" },
    c12_14: { quem: "ren", texto: "O portão. Ontem. Foi você. A carteira hoje também.", proxima: "c12_15" },
    c12_15: { quem: "eu", texto: "Você vai contar.", proxima: "c12_16" },
    c12_16: { quem: "ren", texto: "Não.", proxima: "c12_17" },
    c12_17: { tipo: "narracao", texto: "Ele não pergunta como. Não pergunta o que ela é. Não olha para as mãos dela com medo, do jeito que a Serena fingiu ter. Ele tira do casaco um livro velho, de capa mole, e coloca no chão, no meio do caminho entre os dois. E volta para o lugar dele.", proxima: "c12_18" },
    c12_18: { quem: "ren", texto: "Rasga. Papel não machuca ninguém. Eu já li.", proxima: "c12_esc11" },

    // ▶ ESCOLHA 11 — O livro
    c12_esc11: { escolhas: [
      { texto: "A. Pegar o livro. E rasgar. Página por página.", proxima: "c12_11a_1", pontos: {}, flags: ["Rasgou_livro"] },
      { texto: "B. “Eu não quero nada seu, Ren.” E não pegar.", proxima: "c12_11b_1", pontos: {}, flags: ["Recusou_livro"] },
      { texto: "C. Pegar o livro e só apertar contra o peito, sem rasgar.", proxima: "c12_11c_1", pontos: {}, flags: ["Segurou_livro"] }
    ]},
    c12_11a_1: { tipo: "narracao", texto: "Ela arranca a primeira página. O barulho do papel rasgando é bom. Pequeno, seco, e não quebra nada que não deveria. Ela rasga o livro inteiro, em pedaços tão pequenos que parecem neve. Quando acaba, as mãos dela, pela primeira vez desde as quatro da manhã, estão paradas.", proxima: "c12_19" },
    c12_11b_1: { quem: "eu", texto: "Eu não quero nada seu, Ren.", proxima: "c12_11b_2" },
    c12_11b_2: { tipo: "narracao", texto: "Ele não pega de volta. O livro fica ali. E, depois de muito tempo, a mão dela vai até ele sozinha. Ela arranca uma página. Só uma. Rasga devagar. E a raiva desce um pouco, como água escorrendo de um copo.", proxima: "c12_19" },
    c12_11c_1: { tipo: "narracao", texto: "Ela aperta o livro contra o peito. A capa mole amassa. A lombada estala. Mas é só papel. Papel não racha igual parede. Ela aperta até as mãos pararem de tremer.", proxima: "c12_19" },
    c12_19: { quem: "eu", texto: "Por que você está fazendo isso?", proxima: "c12_20" },
    c12_20: { tipo: "narracao", texto: "Ele demora. O Ren sempre demora. Olha para as próprias mãos, como se a resposta estivesse escrita nelas.", proxima: "c12_21" },
    c12_21: { quem: "ren", texto: "Você disse que eu escolho quem eu quero ser.", proxima: "c12_22" },
    c12_22: { tipo: "pensamento", texto: "Eu odeio ele. Eu odeio o que ele fez com a loja, com as fotos, com o Takeo. Eu odeio ele ter sido o único que veio. E eu odeio não conseguir odiar ele direito agora.", proxima: "c12_23" },
    c12_23: { quem: "desconhecido", rotulo: "Inspetor geral", texto: "Quem está aí atrás? O sinal tocou faz vinte minutos! Que barulho foi aquele... O que aconteceu com essa parede?", proxima: "c12_24" },
    c12_24: { tipo: "narracao", texto: "Ela abre a boca. Não sai nada. Não existe mentira que explique uma parede. O Ren levanta, bate a poeira da calça, e coloca as mãos nos bolsos, com aquela cara que faz os meninos do primeiro ano mudarem de corredor.", proxima: "c12_25" },
    c12_25: { quem: "ren", texto: "Fui eu. Com um pedaço de ferro. Joguei no mato. Ela veio ver o barulho. Eu assustei ela.", proxima: "c12_26" },
    c12_26: { tipo: "narracao", texto: "O inspetor olha para o Ren. Para a parede. Para ela, chorando no chão. E acredita na versão que faz sentido para ele: a do menino problema, de cara fechada, que anda com gente estranha.", proxima: "c12_27" },
    c12_27: { quem: "desconhecido", rotulo: "Inspetor geral", texto: "Diretoria. Agora. E você, menina, lava esse rosto e sobe. Não precisa ter medo dele.", proxima: "c12_28" },
    c12_28: { tipo: "narracao", texto: "O Ren passa do lado dela sem olhar. E, sem diminuir o passo, fala tão baixo que só ela ouve.", proxima: "c12_29" },
    c12_29: { quem: "ren", texto: "Lava as mãos também.", proxima: "c12_30" },
    c12_30: { sprite: null, tipo: "narracao", texto: "E vai. Ela fica sozinha, no meio do papel e da poeira, olhando os nós dos dedos brancos de cimento. No mato, a capa mole do livro dele. Ela guarda na mochila sem saber por quê.", proxima: "c12_31" },
    c12_31: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", legenda: "Terça, saída", texto: "Na saída, o Kaito está do outro lado da rua. Sozinho, sem a Serena, com o capacete vermelho na mão. Ele não atravessa. Ela não atravessa. Ela vai a pé, e na esquina olha para trás uma vez só. Ele ainda está lá.", proxima: "c13_01" },

    /* =================== QUARTA — CENA 13 — POSSO? =================== */
    c13_01: { tipo: "narracao", cenario: "frente-casa-sn", transicao: "tempo", legenda: "Quarta, 7h — Cena 13", sprite: null, texto: "Quarta-feira. Ela dorme. Pouco, mas dorme. O Takeo manda mensagem às seis: o médico mudou a hora do gesso pra sete e meia, ele não vai conseguir ir a pé com ela. Ela desce às sete para ir sozinha.", proxima: "c13_02" },
    c13_02: { tipo: "narracao", sprite: "kaito", texto: "Ele está lá. Na calçada. Não encostado na moto, do jeito de sempre. De pé, do lado dela, com as mãos no bolso e o capacete vermelho pendurado no guidão. Cara de quem não dormiu.", proxima: "c13_03" },
    c13_03: { quem: "kaito", texto: "Eu passei na lan. Ontem à noite.", proxima: "c13_04" },
    c13_04: { tipo: "narracao", texto: "Ela para no último degrau.", proxima: "c13_05" },
    c13_05: { quem: "kaito", texto: "O dono me contou. Quatro e meia. Sozinha. Quase sete. O mouse e o fone. Eu paguei.", proxima: "c13_06" },
    c13_06: { quem: "eu", texto: "Eu não pedi.", proxima: "c13_07" },
    c13_07: { quem: "kaito", texto: "Eu sei. A conta era minha.", proxima: "c13_08" },
    c13_08: { tipo: "narracao", texto: "Silêncio. Um ônibus passa. Ele não olha para o chão. Isso ela percebe. Ele olha para ela, e é difícil para ele, e ele olha mesmo assim.", proxima: "c13_09" },
    c13_09: { quem: "kaito", texto: "A foto. Eu devia ter perguntado. Eu não perguntei porque eu tive medo da resposta.", proxima: "c13_10" },
    c13_10: { quem: "eu", texto: "Era tinta.", proxima: "c13_11" },
    c13_11: { quem: "kaito", texto: "Agora eu sei.", proxima: "c13_12" },
    c13_12: { quem: "eu", texto: "Saber agora não devolve segunda. Não devolve a chuva.", proxima: "c13_13" },
    c13_13: { quem: "kaito", texto: "Não devolve.", proxima: "c13_14" },
    c13_14: { tipo: "narracao", texto: "Ele não pede desculpa. Ele não tenta explicar mais nada. Ele pega o capacete vermelho do guidão e estende. E, antes de ela pegar, ele fala uma palavra que nunca falou.", proxima: "c13_15" },
    c13_15: { quem: "kaito", texto: "Posso?", proxima: "c13_esc12" },

    // ▶ ESCOLHA 12 — O capacete
    c13_esc12: { escolhas: [
      { texto: "A. Fazer que sim. Deixar ele fechar. E não dizer mais nada.", proxima: "c13_12a_1", pontos: { kaito: 3 }, flags: ["Deixou_fivela"] },
      { texto: "B. Pegar o capacete. “Eu fecho. Isso não muda nada, Kaito.”", proxima: "c13_12b_1", pontos: { kaito: 1 }, flags: ["Isso_nao_muda"] },
      { texto: "C. “Hoje eu vou a pé.” E ir.", proxima: "c13_12c_1", pontos: { kaito: 2 }, flags: ["Empurrando_moto"] }
    ]},
    c13_12a_1: { tipo: "narracao", texto: "Ela faz que sim. Ele fecha a fivela. Dois dedos. Clique. A mão dele fica um segundo a mais. Sem tapinha. Ele não acha que ganhou o direito ao tapinha ainda.", proxima: "c13_16" },
    c13_12b_1: { quem: "eu", texto: "Eu fecho. Isso não muda nada, Kaito.", proxima: "c13_12b_2" },
    c13_12b_2: { quem: "kaito", texto: "Eu sei. Sobe mesmo assim.", proxima: "c13_16" },
    c13_12c_1: { quem: "eu", texto: "Hoje eu vou a pé.", proxima: "c13_12c_2" },
    c13_12c_2: { tipo: "narracao", texto: "Ela vai. E, atrás dela, um barulho de pneu na calçada. Ele está empurrando a moto. Desligada. Os dois quilômetros até a escola, dez metros atrás dela, sem falar nada. Ela não manda ele parar.", proxima: "c13_16" },
    c13_16: { tipo: "pensamento", texto: "Ele não falou bonito. Ele não falou muito. Ele foi na lan de noite e pagou e não contou pra ninguém. Isso não conserta. Mas é mais do que palavra.", proxima: "c14_01" },

    /* =================== QUARTA — CENA 14 — LICITAÇÃO =================== */
    c14_01: { tipo: "narracao", cenario: "sala-de-aula", transicao: "tempo", legenda: "Quarta — Cena 14", sprite: null, texto: "Quarta é um dia normal. Quase. A raiva ainda está nas mãos, mas agora ela está cansada, e cansada sai engraçado.", proxima: "c14_02" },
    c14_02: { tipo: "narracao", texto: "Na aula de química, a professora pede para ela escrever uma fórmula no quadro. O primeiro giz quebra. O segundo quebra. O terceiro quebra. O quarto vira pó na mão dela, uma nuvenzinha branca. A sala inteira fica em silêncio, olhando para a nuvem.", proxima: "c14_03" },
    c14_03: { quem: "desconhecido", rotulo: "Professora", texto: "...Esse giz veio da licitação. Eu falei pra direção. Giz de licitação não presta. Senta, querida, eu escrevo.", proxima: "c14_04" },
    c14_04: { sprite: "ren", tipo: "narracao", texto: "Na volta para a carteira, o Ren estende, sem olhar para ela, um pedaço de papel toalha para limpar as mãos. E levanta uma sobrancelha. Uma só. Ele voltou da diretoria com uma advertência. Não falou para ninguém.", proxima: "c14_05" },
    c14_05: { tipo: "narracao", sprite: "takeo:escolar", texto: "Na terceira aula, a porta abre. O Takeo. Atrasado. Sem gesso. Com o braço direito mais fino que o esquerdo, pálido, peludo, e levantado no ar como um troféu.", proxima: "c14_06" },
    c14_06: { quem: "takeo", sprite: "takeo:escolar", texto: "BRAÇO DE FRANGO. Olha. Ele mexe. Ele coça. Eu cocei no carro por vinte minutos. A minha avó chorou.", proxima: "c14_esc13" },

    // ▶ ESCOLHA 13 — O braço novo
    c14_esc13: { escolhas: [
      { texto: "A. “Toca aqui, frango.” E bater na mão dele. Bem devagar.", proxima: "c14_13a_1", pontos: { takeo: 3 }, flags: ["Toca_aqui_frango"] },
      { texto: "B. “É o braço de frango mais lindo que eu já vi.”", proxima: "c14_13b_1", pontos: { takeo: 3 }, flags: ["Frango_lindo"] },
      { texto: "C. “Eu senti falta de você ontem de manhã, Takeo.”", proxima: "c14_13c_1", pontos: { takeo: 4 }, flags: ["Falta_Takeo"] }
    ]},
    c14_13a_1: { tipo: "narracao", texto: "Ela bate na mão dele. Devagar. Tão devagar que parece câmera lenta. Ele ri tanto que a professora manda ele sentar. Ele senta rindo.", proxima: "c14_07" },
    c14_13b_1: { quem: "takeo", sprite: "takeo:escolar", texto: "Ele é lindo. Ele é fraco e lindo. Eu vou levantar peso com ele. Uma garrafa de água. Depois duas.", proxima: "c14_07" },
    c14_13c_1: { tipo: "narracao", texto: "Ele para de mostrar o braço. Fica vermelho. Senta. E, pelo resto da aula, de vez em quando, olha para ela e olha para o braço como se os dois tivessem ganhado alguma coisa.", proxima: "c14_07" },
    c14_07: { tipo: "narracao", cenario: "patio-fundos", transicao: "tempo", sprite: "ryuji", texto: "No intervalo, ela aperta o botão do bebedouro. Só aperta. O botão afunda, alguma coisa lá dentro estala, e um jato de água sobe dois metros no ar e cai inteiro em cima do Ryuji, que estava sentado embaixo comendo coxinha.", proxima: "c14_08" },
    c14_08: { tipo: "narracao", texto: "O Ryuji fica parado, encharcado, com a coxinha pingando. O pátio inteiro olha. Ele levanta os braços.", proxima: "c14_09" },
    c14_09: { quem: "ryuji", texto: "...FAZ DE NOVO.", proxima: "c14_10" },
    c14_10: { quem: "desconhecido", rotulo: "Inspetor geral", texto: "Ninguém mexe nesse bebedouro! Licitação de 2009! Eu avisei! Esse prédio está caindo aos pedaços! Primeiro o portão, depois a parede, agora isso!", proxima: "c14_11" },
    c14_11: { tipo: "narracao", sprite: null, texto: "Uma hora depois, tem uma placa de papel colada no bebedouro, escrita à mão: “NÃO APERTAR FORTE”. E a escola inteira tem uma piada nova. Alguém derruba um lápis: “licitação”. A porta range: “licitação”.", proxima: "c14_12" },
    c14_12: { tipo: "narracao", sprite: "kaito", texto: "Do banco da árvore torta, com o encosto quebrado, o Kaito vê o gêiser. Vê o Ryuji. Vê ela, parada do lado do bebedouro, com a mão ainda no botão. E, pela primeira vez em uma semana, ele ri. Baixo, de lado, com a mão na boca. Ela vê.", proxima: "c14_13" },
    c14_13: { tipo: "narracao", sprite: "serena", texto: "Do lado dele, a Serena abre uma marmita. Bonita, com arroz em forma de coração. Estende para ele.", proxima: "c14_14" },
    c14_14: { quem: "serena", texto: "Eu fiz pra você. Igual a do nono ano.", proxima: "c14_15" },
    c14_15: { tipo: "narracao", sprite: "blake", texto: "E o Blake, que estava passando com a lancheira azul, para. Pega a marmita da mão da Serena. Senta do outro lado do Kaito. E começa a comer.", proxima: "c14_16" },
    c14_16: { quem: "blake", texto: "Ele é alérgico. A essa marmita. Eu provo por ele. ...Obrigado. Eu estava com fome.", proxima: "c14_17" },
    c14_17: { tipo: "narracao", sprite: "kaito", texto: "O Kaito não desmente. Ele só abaixa a cabeça, com aquele meio sorriso de canto, e deixa o Blake comer o coração de arroz inteiro.", proxima: "c15_01" },

    /* =================== QUARTA — CENA 15 — A SAÍDA =================== */
    c15_01: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", legenda: "Quarta, saída — Cena 15", sprite: "serena", texto: "Na saída, a Serena desce o último degrau da escada da frente e, de novo, o pé vira. De novo, ela senta. De novo, olha para o Kaito, que está do outro lado da rua, do lado da moto.", proxima: "c15_02" },
    c15_02: { quem: "serena", texto: "Kaito... o degrau... eu não consigo ir de ônibus assim...", proxima: "c15_03" },
    c15_03: { tipo: "narracao", sprite: "kaito", texto: "A calçada inteira espera. Ela também. O Kaito olha para a Serena. Depois vira a cabeça para o lado.", proxima: "c15_04" },
    c15_04: { quem: "kaito", texto: "Ryuji.", proxima: "c15_05" },
    c15_05: { tipo: "narracao", sprite: "ryuji", texto: "O Ryuji aparece do nada, ainda meio molhado do gêiser, empurrando a Relâmpago, a bicicleta enferrujada dele, com uma buzina de palhaço no guidão.", proxima: "c15_06" },
    c15_06: { quem: "kaito", texto: "Leva ela.", proxima: "c15_07" },
    c15_07: { quem: "ryuji", texto: "SIM, SENHOR. Sobe, princesa. A Relâmpago aguenta duas pessoas. Às vezes. Se ninguém respirar.", proxima: "c15_08" },
    c15_08: { tipo: "narracao", sprite: "serena", texto: "A cara da Serena. Ela olha para a bicicleta. Para o Ryuji. Para o Kaito, que já está olhando para outro lugar. E sobe, porque o portão inteiro está assistindo e ela não pode descer do tornozelo agora.", proxima: "c15_09" },
    c15_09: { tipo: "narracao", sprite: null, texto: "A Relâmpago sai rangendo, buzinando, o Ryuji cantando alto. E o Kaito olha para ela. Do outro lado da rua. O capacete vermelho na mão. Ele não chama. Ele espera.", proxima: "c15_10" },
    c15_10: { tipo: "pensamento", texto: "Uma bicicleta enferrujada. Não é um basta. Mas é a primeira vez que ele não foi.", proxima: "c15_esc14" },

    // ▶ ESCOLHA 14 — A saída
    c15_esc14: { escolhas: [
      { texto: "A. Atravessar. Subir. “Isso foi um começo. Só um começo.”", proxima: "c15_14a_1", pontos: { kaito: 3 }, flags: ["Volta_moto_quarta"] },
      { texto: "B. Ir a pé. Mas, na esquina, acenar uma vez.", proxima: "c15_14b_1", pontos: { kaito: 2 }, flags: ["Acenou_esquina"] },
      { texto: "C. Atravessar só pra falar: “Amanhã. Sete horas. Se você vier.” E ir a pé.", proxima: "c15_14c_1", pontos: { kaito: 2 }, flags: ["Amanha_sete"] }
    ]},
    c15_14a_1: { tipo: "narracao", texto: "Ela atravessa. Ele estende o capacete. “Posso?” Ela faz que sim. Clique.", proxima: "c15_14a_2" },
    c15_14a_2: { quem: "eu", texto: "Isso foi um começo. Só um começo.", proxima: "c15_14a_3" },
    c15_14a_3: { quem: "kaito", texto: "Eu sei.", proxima: "r_cam" },
    c15_14b_1: { tipo: "narracao", texto: "Ela vai a pé. Na esquina, sem virar o corpo inteiro, levanta a mão. Uma vez. Do outro lado da rua, ele levanta a dele.", proxima: "r_cam" },
    c15_14c_1: { quem: "eu", texto: "Amanhã. Sete horas. Se você vier.", proxima: "c15_14c_2" },
    c15_14c_2: { quem: "kaito", texto: "Seis e cinquenta e cinco.", proxima: "r_cam" },

    /* =================== ROTA — QUARTA À NOITE =================== */
    r_cam: { caminhos: [
      { flag: "Rota_Kaito", proxima: "rk_01" },
      { flag: "Rota_Takeo", proxima: "rt_01" },
      { flag: "Rota_Blake", proxima: "rb_01" },
      { flag: "Rota_Ryuji", proxima: "rr_01" },
      { flag: "Rota_Victor", proxima: "rv_01" }
    ], proxima: "rk_01" },

    // ---------- Rota Kaito ----------
    rk_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quarta, 22h", sprite: null, texto: "Dez da noite. O celular vibra.", proxima: "rk_02" },
    rk_02: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "O bebedouro foi você?", proxima: "rk_esc" },
    rk_esc: { escolhas: [
      { texto: "A. “Licitação de 2009.”", proxima: "rk_a1", pontos: { kaito: 2 }, flags: ["Licitacao_2009"] },
      { texto: "B. “Você riu. Eu vi.”", proxima: "rk_b1", pontos: { kaito: 3 }, flags: ["Voce_riu"] },
      { texto: "C. “Por que você pagou o mouse e não me contou?”", proxima: "rk_c1", pontos: { kaito: 3 }, flags: ["Obrigada_mouse"] }
    ]},
    rk_a1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Licitação de 2009.", proxima: "rk_a2" },
    rk_a2: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Entendi. Vou proteger as colheres lá de casa.", proxima: "r_fim" },
    rk_b1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Você riu. Eu vi.", proxima: "rk_b2" },
    rk_b2: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Foi a primeira vez em uma semana. Foi por sua causa. Também foi a primeira coisa boa.", proxima: "r_fim" },
    rk_c1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Por que você pagou o mouse e não me contou?", proxima: "rk_c2" },
    rk_c2: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Porque não era pra você me agradecer. Era pra estar pago.", proxima: "r_fim" },

    // ---------- Rota Takeo ----------
    rt_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quarta, 20h", sprite: null, texto: "Às oito, o Takeo manda uma foto. O braço de frango segurando uma garrafa de água, tremendo.", proxima: "rt_02" },
    rt_02: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Primeiro treino. Eu ia ir a pé com você amanhã. Mas eu acho que o Kaito vai. Se ele não for, eu vou. Eu já deixei o tênis do lado da porta.", proxima: "rt_esc" },
    rt_esc: { escolhas: [
      { texto: "A. “Deixa o tênis lá. Se ele falhar, eu te ligo.”", proxima: "rt_a1", pontos: { takeo: 3 }, flags: ["Tenis_porta"] },
      { texto: "B. “O seu braço está tremendo, Takeo. Larga a garrafa.”", proxima: "rt_b1", pontos: { takeo: 3 }, flags: ["Larga_garrafa"] },
      { texto: "C. “Você sempre aparece, né? Mesmo com um braço só.”", proxima: "rt_c1", pontos: { takeo: 4 }, flags: ["Sempre_aparece"] }
    ]},
    rt_a1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Ele vai ficar lá. Pronto. Igual bombeiro.", proxima: "r_fim" },
    rt_b1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu larguei. No pé. Doeu mais que o braço. Valeu a pena.", proxima: "r_fim" },
    rt_c1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Agora eu tenho dois. Vou aparecer em dobro.", proxima: "r_fim" },

    // ---------- Rota Blake ----------
    rb_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quarta, 21h", sprite: null, texto: "Às nove, o Blake.", proxima: "rb_02" },
    rb_02: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "A conta da foto foi apagada hoje às seis da manhã. O Victor descobriu antes. Ela seguia três pessoas. As três da sala C. Eu não vou falar o nome. Você sabe.", proxima: "rb_esc" },
    rb_esc: { escolhas: [
      { texto: "A. “Eu sei. E ele também vai saber.”", proxima: "rb_a1", pontos: { blake: 3 }, flags: ["Sei_quem_Blake"] },
      { texto: "B. “A marmita estava boa, Blake?”", proxima: "rb_b1", pontos: { blake: 3 }, flags: ["Marmita_Blake"] },
      { texto: "C. “Obrigada por ter visto o tornozelo na sexta.”", proxima: "rb_c1", pontos: { blake: 3 }, flags: ["Viu_tornozelo"] }
    ]},
    rb_a1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Vai. Eu vou estar do lado quando ele souber.", proxima: "r_fim" },
    rb_b1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Sem sal. Valeu cada grão.", proxima: "r_fim" },
    rb_c1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Eu caio de verdade toda semana no treino. Eu sei a diferença.", proxima: "r_fim" },

    // ---------- Rota Ryuji ----------
    rr_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quarta, 20h30", sprite: null, texto: "Às oito e meia, um áudio do Ryuji.", proxima: "rr_02" },
    rr_02: { quem: "ryuji", sprite: null, texto: "RELATÓRIO! Ela desceu da Relâmpago duas quadras antes da casa dela! E foi andando! SEM MANCAR! Eu olhei! Eu tenho prova! Eu gravei! Eu não vou postar porque eu sou um cavalheiro! Mas eu gravei!", proxima: "rr_esc" },
    rr_esc: { escolhas: [
      { texto: "A. “Manda pro Kaito.”", proxima: "rr_a1", pontos: { ryuji: 3 }, flags: ["Manda_Kaito"] },
      { texto: "B. “Desculpa pelo gêiser, Ryuji.”", proxima: "rr_b1", pontos: { ryuji: 3 }, flags: ["Desculpa_geiser"] },
      { texto: "C. “Você é o melhor, sabia?”", proxima: "rr_c1", pontos: { ryuji: 4 }, flags: ["Melhor_Ryuji"] }
    ]},
    rr_a1: { quem: "ryuji", sprite: null, texto: "Já mandei. Ele visualizou. Ele não respondeu. Mas ele visualizou por um tempão.", proxima: "r_fim" },
    rr_b1: { quem: "ryuji", sprite: null, texto: "Desculpa nada! Foi o melhor banho da minha vida! Faz de novo amanhã!", proxima: "r_fim" },
    rr_c1: { quem: "ryuji", sprite: null, texto: "...Eu sabia. Mas é bom ouvir. Fala de novo. Não, não fala. Eu vou chorar e a minha mãe vai achar que é o gêiser.", proxima: "r_fim" },

    // ---------- Rota Victor ----------
    rv_01: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quarta, 21h", sprite: null, texto: "Às nove, o Victor. Sem emoji. Isso já é estranho.", proxima: "rv_02" },
    rv_02: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Eu derrubei a conta. Mas a foto foi tirada por minha causa. Eu tirei a tinta. Eu não me arrependo de ter tirado. Eu me arrependo de ter tido gente olhando.", proxima: "rv_esc" },
    rv_esc: { escolhas: [
      { texto: "A. “A culpa é de quem tirou a foto, Victor. Não sua.”", proxima: "rv_a1", pontos: { victor: 3 }, flags: ["Culpa_quem_tirou"] },
      { texto: "B. “Sábado foi o melhor dia da minha semana.”", proxima: "rv_b1", pontos: { victor: 4 }, flags: ["Melhor_dia_tambem"] },
      { texto: "C. “Você se arrepende de mais alguma coisa?”", proxima: "rv_c1", pontos: { victor: 3 }, flags: ["Se_arrepende"] }
    ]},
    rv_a1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Tá. Eu vou tentar acreditar. Você fala com uma cara que dá vontade de acreditar.", proxima: "r_fim" },
    rv_b1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "O meu também. A minha mãe pendurou o pote de margarina vazio na parede. Do lado da placa. É arte agora.", proxima: "r_fim" },
    rv_c1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "De ter tirado a tinta tão rápido. ...Boa noite, SN.", proxima: "r_fim" },

    /* =================== FIM =================== */
    r_fim: { roupa: null, tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Quarta, 23h", sprite: null, texto: "Onze da noite. Ela está deitada. Na mesa, o celular rachado. Na mochila, a capa mole de um livro rasgado.", proxima: "f_02" },
    f_02: { tipo: "pensamento", texto: "Cinco dias. A fivela, a chuva, o capacete na cabeça dela. A calçada vazia. A lan, a foto, a parede. O Ren no mato. O “posso?”.", proxima: "f_03" },
    f_03: { tipo: "pensamento", texto: "Ele mandou o Ryuji. Ele pagou a lan. Ele riu. Não é um basta. Não é uma resposta. E eu ainda não esqueci a chuva.", proxima: "f_04" },
    f_04: { tipo: "pensamento", texto: "E tem uma coisa que eu não quero pensar e penso mesmo assim. Quem desceu a escada em vez de subir foi o Ren.", proxima: "ep_fim" },

    // Fim do Capítulo 42 (crie a entrada "capitulo42" em dados/capitulos.js).
    ep_fim: { fim: "capitulo42" }
  }
});

/*
 * GANCHOS PARA O CAPÍTULO 43 (anotações do roteiro)
 *  • SEXTA: o Kaito distante ("Você fecha sozinha"; sem a mão no sinal). Sentou na grade com a Serena (suco de pêssego).
 *    "Você anda muito com eles. Você trata todo mundo igual." (frase dela) / "Eu não sei se eu quero ouvir a resposta."
 *    Vôlei: a Serena fingiu torcer o pé (a SN viu; o Blake: "Não é assim que se cai"). A SN pôde expor ou carregar ela.
 *    Chuva: ele olhou pra SN e levou a Serena com o CAPACETE VERMELHO. Não fechou a fivela dela. Victor: guarda-chuva torto.
 *  • SÁBADO: "Desculpa." / "Segunda eu passo. Sete horas." (sem resposta). A PLACA: a mãe do Victor chorou; margarina.
 *  • SEGUNDA: ele não veio. Story "carona de novo 🤍". A SN foi a pé. "Ela ligou chorando. Seis e vinte."
 *    "EU NÃO SEI DIZER NÃO QUANDO ELA CHORA." / "Eu sou o quê?" — "O depois." Ren: "Andou bem."
 *    Vestiário: "Obrigada pelo capacete." Takeo: bala de gengibre.
 *  • A FORÇA FORA DE CONTROLE (raiva): tela do celular, caixote de laranja, barra do portão ("foi um caminhão"), pia,
 *    tampa da carteira, mouse e fone da lan, ENCOSTO DO BANCO DA ÁRVORE TORTA, PAREDE DO DEPÓSITO.
 *  • TERÇA: 4h, lan house até 6h52 (Divida_lan / Treinar_lan / Silencio_lan). O Kaito foi ao prédio; a mãe desceu.
 *    A FOTO postada por conta nova ("a menina do capacete vermelho não perde tempo 👀"). "Era isso?" / "Eu recebi. Na quinta."
 *    A Serena: "desde quinta". "Ela está me assustando." O Kaito deu um passo; ela segurou; ele ficou.
 *    ATRÁS DO DEPÓSITO: a SN desmoronou. Só o REN veio. "Porque ninguém mais veio." Livro pra rasgar. "Você disse que eu
 *    escolho quem eu quero ser." "Fui eu" (pedaço de ferro). Advertência. "Lava as mãos também." Ela guardou a capa.
 *  • QUARTA: o Kaito pagou a lan ("A conta era minha."). "Eu não perguntei porque eu tive medo da resposta." / "POSSO?"
 *    LICITAÇÃO: 4 gizes, BEBEDOURO-GÊISER no Ryuji ("FAZ DE NOVO"), placa "NÃO APERTAR FORTE". O Kaito riu.
 *    O Takeo tirou o gesso: BRAÇO DE FRANGO. A marmita "igual a do nono ano": o Blake comeu ("Ele é alérgico.").
 *    Saída: a Serena "torceu" de novo; o Kaito: "Ryuji. Leva ela." (Relâmpago). Ela desceu duas quadras antes sem mancar.
 *  • → Quinta: a Feira de Talentos.
 *
 * ESCOLHAS DO CAPÍTULO
 *  1 A fivela · 2 A frase · 3 O tornozelo · 4 A marquise · 5 O guarda-chuva · 6 No portão · 7 No espelho
 *  8 No balcão · 9 No portão (terça) · 10 A foto · 11 O livro · 12 O capacete · 13 O braço novo · 14 A saída · Rota
 *
 * FLAGS NOVAS
 *  Aconteceu_algo · Fechou_sozinha · Fecha_voce · Quem_disse · Pergunta_na_cara · Suco_esquentando
 *  Expos_tornozelo · Saco_de_arroz · Hora_certa · Atravessou_chuva · Deixou_escolher · Gritou_tornozelo
 *  Guarda_chuva_Victor · Ombro_chuva · Sozinha_chuva · Eu_sou_o_que · Fica_com_ela · Vou_a_pe
 *  So_fecha_minha · Tornozelo_rapido · Olhou_espelho · Divida_lan · Treinar_lan · Silencio_lan
 *  Nao_interessa · A_gente_quem · Agora_sabe · Como_sabe_quinta · Era_tinta · Calou_banco
 *  Rasgou_livro · Recusou_livro · Segurou_livro · Deixou_fivela · Isso_nao_muda · Empurrando_moto
 *  Toca_aqui_frango · Frango_lindo · Falta_Takeo · Volta_moto_quarta · Acenou_esquina · Amanha_sete
 *  Licitacao_2009 · Voce_riu · Obrigada_mouse · Tenis_porta · Larga_garrafa · Sempre_aparece
 *  Sei_quem_Blake · Marmita_Blake · Viu_tornozelo · Manda_Kaito · Desculpa_geiser · Melhor_Ryuji
 *  Culpa_quem_tirou · Melhor_dia_tambem · Se_arrepende
 */