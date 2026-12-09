/*
 * =====================================================================
 *  CAPÍTULO 55 — Dupla
 *  Segunda-feira, o dia seguinte ao Capítulo 54.
 * =====================================================================
 *
 *  ROTAS: usa a flag do Cap. 27 (Rota_Kaito · Rota_Takeo · Rota_Blake · Rota_Ryuji · Rota_Victor).
 *
 *  NARRAÇÃO: primeira pessoa, na voz da SN, no presente. Com respiro.
 *
 *  CONTEXTO (Cap. 54)
 *    • Os meninos sabem que o encapuzado era o Ren. A escola, não. O print do comentário da Serena roda em todo grupo.
 *    • O Ryuji saiu magoado. O Takeo prometeu falar com ele. O Kaito: "Segunda. Seis e cinquenta."
 *
 *  ACONTECIMENTO PRINCIPAL
 *    • O KAITO NÃO É DA SALA DA SN. Ele é da sala da SERENA.
 *    • O professor de história sorteia duplas para um trabalho de quinze dias. Kaito e Serena caem juntos.
 *      O Kaito não sabia do sorteio antes. Trabalho em dupla: um dia na casa de cada um.
 *      O TRABALHO: história do bairro. Entrevistar um morador antigo + cartaz. Apresentação em quinze dias.
 *      A Serena escolhe o tio do Kaito como entrevistado (a loja está no bairro há décadas).
 *    • A Serena ainda quer o Kaito de volta e tenta de tudo, do jeito dela: boato, foto com legenda, plateia,
 *      invadir os lugares dele (a loja do tio) e transformar a SN na vilã da história.
 *    • Boato novo: "a SN estava com outro e o Kaito mentiu pra não passar vergonha."
 *
 *  REGRAS
 *    • A Serena manipula, nunca explica o plano. Sem cena de flerte. Drama por boato, plateia e espaço.
 *    • A mãe da SN fora de cena (plantão). O Ren fala pouco. Sem narrar roupa. Sem flashback.
 *    • Ryuji: valentão, diretoria. Victor: banco do castigo, observador. Takeo de moto. Kaito: poucas palavras, gentil do jeito dele.
 *
 *  PERSONAGENS
 *    Ren, Kaito, Mio, Hana, Akane, Serena, Takeo, Blake, Ryuji, Victor.
 *    Ren, Victor e Akane aparecem com imagem (quem: "ren" / "victor" / "akane").
 *
 *  CENÁRIOS
 *    quarto-sn · cozinha · frente-casa-sn · saida-colegio · sala-de-aula · corredor · patio · patio-fundos · banheiro ·
 *    rua · parquinho-tarde · sala-sn-noite · quarto-sn-noite. Em casa: roupa "fora"; na escola: uniforme.
 *
 */
Roteiro.registrar("capitulo55", {
  inicio: "c1_01",
  cenas: {

    /* =================== CENA 1 — SEGUNDA, 6H =================== */
    c1_01: { roupa: "fora", tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Segunda, 6h05 — Cena 1", sprite: null, texto: "O despertador toca e eu fico olhando para o teto. Segunda-feira. O dia em que a escola inteira vai ter lido o print.", proxima: "c1_02" },
    c1_02: { sprite: "ren", cenario: "cozinha", tipo: "narracao", texto: "Na cozinha, o cheiro de café já chegou antes de mim. O Ren está de pé na frente do fogão, uma mão na costela, a outra na leiteira. Mais devagar que na sexta. Mas de pé.", proxima: "c1_03" },
    c1_03: { quem: "eu", texto: "Você devia estar deitado.", proxima: "c1_04" },
    c1_04: { quem: "ren", texto: "Eu deitei o fim de semana inteiro. Senta.", proxima: "c1_05" },
    c1_05: { tipo: "narracao", texto: "Eu sento. Ele coloca a xícara na minha frente e senta do outro lado, com cuidado, do jeito que quem tem costela machucada aprende a sentar.", proxima: "c1_06" },
    c1_06: { quem: "ren", texto: "Hoje vão falar de você o dia inteiro.", proxima: "c1_07" },
    c1_07: { quem: "eu", texto: "Eu sei.", proxima: "c1_08" },
    c1_08: { quem: "ren", texto: "Não. Você acha que sabe. Eu conheço gente igual a ela. Ela não vai falar da foto. A foto já fez o que tinha que fazer. Hoje ela vai falar de outra coisa.", proxima: "c1_esc1" },

    // ▶ ESCOLHA 1 — Café com o Ren
    c1_esc1: { escolhas: [
      { texto: "A. “De que coisa?”", proxima: "c1_1a1", pontos: {}, flags: ["Ren_avisou_55"] },
      { texto: "B. “Você conhece a Serena?”", proxima: "c1_1b1", pontos: {}, flags: ["Ren_Serena_55"] },
      { texto: "C. “Hoje eu não quero falar dela. Me conta como dormiu.”", proxima: "c1_1c1", pontos: {}, flags: ["Ren_dormiu_55"] }
    ]},
    c1_1a1: { quem: "ren", texto: "Eu não sei. Gente assim nunca repete a jogada. Só fica de olho no que ela quer, não no que ela fala.", proxima: "c1_10" },
    c1_1b1: { quem: "ren", texto: "Não. Eu conheço o tipo. Eu cresci numa casa cheia desse tipo. Sorriso na frente, conta feita atrás.", proxima: "c1_10" },
    c1_1c1: { tipo: "narracao", texto: "Ele pisca. Como se ninguém nunca tivesse perguntado isso para ele num café da manhã.", proxima: "c1_1c2" },
    c1_1c2: { quem: "ren", texto: "...Bem. Deitado. Pela primeira vez. Sem os pés no chão.", proxima: "c1_1c3" },
    c1_1c3: { quem: "eu", texto: "Eu vi.", proxima: "c1_1c4" },
    c1_1c4: { quem: "ren", texto: "...Toma o café. Vai esfriar. E não deixa ela escolher sobre o que vocês falam hoje.", proxima: "c1_10" },
    c1_10: { tipo: "narracao", texto: "Lá embaixo, um motor. Eu olho pela janela da cozinha. A moto preta. O capacete vermelho pendurado no guidão, me esperando. Seis e cinquenta. Ele sempre chega.", proxima: "c2_01" },

    /* =================== CENA 2 — A GARUPA =================== */
    c2_01: { roupa: null, cenario: "frente-casa-sn", tipo: "narracao", transicao: "tempo", legenda: "6h50 — Cena 2", sprite: "kaito", texto: "O Kaito está encostado na moto, de braço cruzado. Quando eu saio do prédio, ele me estende o capacete antes de falar bom dia. Ele nunca fala bom dia, na verdade.", proxima: "c2_02" },
    c2_02: { quem: "kaito", texto: "Dormiu?", proxima: "c2_03" },
    c2_03: { quem: "eu", texto: "Mais ou menos. E você?", proxima: "c2_04" },
    c2_04: { quem: "kaito", texto: "O tio cantou até uma da manhã. Depois eu fiquei olhando o teto.", proxima: "c2_05" },
    c2_05: { tipo: "narracao", texto: "Eu coloco o capacete. Ele espera eu fechar a fivela. Depois confere a fivela com dois dedos, rápido, como faz todo dia, como se eu não soubesse fechar uma fivela.", proxima: "c2_06" },
    c2_06: { quem: "kaito", texto: "Se alguém falar alguma coisa hoje, me manda mensagem.", proxima: "c2_esc2" },

    // ▶ ESCOLHA 2 — Na moto
    c2_esc2: { escolhas: [
      { texto: "A. “E você vai fazer o quê? Atravessar a escola por causa de um boato?”", proxima: "c2_2a1", pontos: { kaito: 3 }, flags: ["Atravessa_escola"] },
      { texto: "B. “Eu sei me virar, Kaito.”", proxima: "c2_2b1", pontos: { kaito: 2 }, flags: ["Sei_me_virar"] },
      { texto: "C. Segurar na camisa dele. “Só dirige.”", proxima: "c2_2c1", pontos: { kaito: 2 }, flags: ["So_dirige"] }
    ]},
    c2_2a1: { quem: "kaito", texto: "Por que não?", proxima: "c2_20" },
    c2_2b1: { quem: "kaito", texto: "Eu sei que sabe. Mesmo assim, manda. Eu gosto de saber.", proxima: "c2_20" },
    c2_2c1: { tipo: "narracao", texto: "Ele liga a moto. E dirige mais devagar que o normal, o caminho inteiro, como quem quer que a escola demore a chegar.", proxima: "c2_20" },
    c2_20: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", legenda: "7h10", texto: "No portão da escola, eu sinto antes de ouvir. Os olhares. As cabeças virando. Um grupo do segundo ano para de rir quando a moto passa e volta a rir quando a moto para.", proxima: "c2_21" },
    c2_21: { tipo: "narracao", texto: "Eu desço. Devolvo o capacete. O Kaito pendura no guidão e fica parado do meu lado um segundo, de propósito. Olhando para o grupo do segundo ano até eles acharem outra coisa para olhar.", proxima: "c2_22" },
    c2_22: { quem: "kaito", texto: "Bloco B. Até o intervalo.", proxima: "c2_23" },
    c2_23: { tipo: "pensamento", texto: "Ele vai para o bloco B. Eu vou para o bloco A. É assim todo dia. Hoje é a primeira vez que o caminho até a minha sala parece longo.", proxima: "c3_01" },

    /* =================== CENA 3 — A SALA DA SN =================== */
    c3_01: { tipo: "narracao", cenario: "sala-de-aula", transicao: "tempo", legenda: "Primeira aula — Cena 3", sprite: "mio", texto: "Eu nem chego na carteira. A Mio já está em cima dela, com o celular na mão, e a Hana atrás, com a cara de quem tentou impedir e perdeu.", proxima: "c3_02" },
    c3_02: { quem: "mio", texto: "SN. Amiga. Minha irmã de soju. Eu vou falar uma coisa com todo o amor do mundo: QUEM ERA?", proxima: "c3_03" },
    c3_03: { quem: "hana", sprite: "hana", texto: "Mio, ela acabou de chegar.", proxima: "c3_04" },
    c3_04: { quem: "mio", sprite: "mio", texto: "E eu acabei de passar dois dias sem dormir! A Serena falou que o Kaito estava lavando panela! O Kaito falou que era ele! Alguém está mentindo e eu preciso saber quem pra saber de quem eu tenho raiva!", proxima: "c3_05" },
    c3_05: { tipo: "narracao", texto: "Na fileira do lado, a Akane levanta os olhos do caderno. Na frente, a Reina finge que está lendo. Atrás, o Takeo me olha e balança a cabeça, bem de leve. Não por ele. Por mim. Ele quer saber o que eu vou fazer.", proxima: "c3_06" },
    c3_06: { tipo: "pensamento", texto: "A carteira do Ren está vazia. Três lugares atrás de mim. A professora vai fazer a chamada e alguém vai dizer: “gripado”.", proxima: "c3_esc3" },

    // ▶ ESCOLHA 3 — A Mio e a Hana
    c3_esc3: { escolhas: [
      { texto: "A. Puxar as duas pro canto. “Depois. Só vocês duas. Não aqui.”", proxima: "c3_3a1", pontos: {}, flags: ["Contar_meninas_depois"] },
      { texto: "B. “Era um amigo que precisava de ajuda. É só isso que eu posso falar.”", proxima: "c3_3b1", pontos: {}, flags: ["Amigo_meninas"] },
      { texto: "C. “Mio. Você postou a live sem querer. Você quer mesmo saber de um segredo?”", proxima: "c3_3c1", pontos: {}, flags: ["Provocou_Mio_55"] }
    ]},
    c3_3a1: { tipo: "narracao", texto: "A Mio abre a boca para reclamar. Olha para a sala inteira olhando para a gente. Fecha a boca.", proxima: "c3_3a2" },
    c3_3a2: { quem: "mio", texto: "...Depois. Mas depois HOJE. Eu não aguento até amanhã. Eu tenho uma condição.", proxima: "c3_3a3" },
    c3_3a3: { quem: "hana", sprite: "hana", texto: "Ela não tem condição nenhuma. Depois tá ótimo.", proxima: "c3_10" },
    c3_3b1: { quem: "hana", sprite: "hana", texto: "Tá. Então é isso. Um amigo. Mio, senta.", proxima: "c3_3b2" },
    c3_3b2: { quem: "mio", sprite: "mio", texto: "Eu sento. Mas eu sento PENSANDO.", proxima: "c3_10" },
    c3_3c1: { tipo: "narracao", texto: "A Mio fica vermelha até a orelha. A Hana tapa a boca para não rir. Na fileira do lado, a Akane ri sem tapar nada.", proxima: "c3_3c2" },
    c3_3c2: { quem: "mio", texto: "Golpe baixo. Muito baixo. ...Justo. Mas baixo.", proxima: "c3_10" },
    c3_10: { tipo: "narracao", sprite: null, texto: "A professora entra. A chamada. “Ren?” Alguém lá atrás: “gripado”. Ninguém olha para a carteira vazia. Todo mundo olha para mim.", proxima: "c3_11" },
    c3_11: { tipo: "narracao", transicao: "tempo", legenda: "Segunda aula", texto: "Na segunda aula, a sala começa a vibrar. Não o chão. Os celulares. Um depois do outro, embaixo das carteiras, como pipoca.", proxima: "c3_12" },
    c3_12: { quem: "akane", sprite: "akane:escolar", texto: "(sussurrando) SN. A minha prima é da sala do Kaito. Saiu o sorteio de história.", proxima: "c3_13" },
    c3_13: { tipo: "narracao", texto: "Ela vira o celular para mim, por baixo da carteira. Uma mensagem da prima. Uma frase só.", proxima: "c3_14" },
    c3_14: { quem: "mensagem", rotulo: "Mensagem — prima da Akane", texto: "KAITO E SERENA. DUPLA. QUINZE DIAS. O PROFESSOR TIROU O PAPEL E A SALA INTEIRA FEZ “UUUUH”.", proxima: "c3_15" },
    c3_15: { tipo: "narracao", texto: "Trinta e dois alunos na sala dele. Eu fico olhando a palavra “dupla” até ela parar de parecer uma palavra.", proxima: "c3_16" },
    c3_16: { quem: "mensagem", rotulo: "Mensagem — prima da Akane", texto: "ela nem pareceu surpresa. ela já tava com a cadeira puxada do lado dele antes do professor terminar de ler.", proxima: "c3_17" },
    c3_17: { tipo: "narracao", texto: "Dois minutos depois, um story. Da Serena. Uma foto de cima de uma carteira: dois cadernos abertos, um do lado do outro. Uma letra redonda, caprichada. Uma letra torta e apertada que eu conheço de bilhete grudado em capacete.", proxima: "c3_18" },
    c3_18: { quem: "mensagem", rotulo: "Story — Serena", texto: "o professor sorteou. o universo concordou. 🤍 dupla de novo.", proxima: "c3_19" },
    c3_19: { tipo: "pensamento", texto: "“De novo.” Duas palavras. Uma escola inteira lendo. E ninguém vai lembrar que foi um papel tirado de um pote. Vão lembrar de “de novo”.", proxima: "c3_20" },
    c3_20: { tipo: "narracao", texto: "O meu celular vibra. Não é a Serena. É ele.", proxima: "c3_21" },
    c3_21: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "O professor sorteou dupla pro trabalho de história. É sobre a história do bairro: entrevistar um morador antigo e montar um cartaz. Quinze dias pra apresentar. Caiu eu e ela. Eu ia te contar primeiro. Ela postou antes de eu pegar o celular.", proxima: "c3_esc4" },

    // ▶ ESCOLHA 4 — Responder o Kaito
    c3_esc4: { escolhas: [
      { texto: "A. “Eu sei. Você contou. Isso que importa.”", proxima: "c3_4a1", pontos: { kaito: 3 }, flags: ["Voce_contou_55"] },
      { texto: "B. “‘Dupla de novo.’ Que bonito.”", proxima: "c3_4b1", pontos: { kaito: 1 }, flags: ["Ironia_dupla"] },
      { texto: "C. Não responder agora. Guardar o celular.", proxima: "c3_4c1", pontos: {}, flags: ["Nao_respondeu_55"] }
    ]},
    c3_4a1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Eu pedi pra trocar. Ele disse que sorteio é sorteio.", proxima: "c4_01" },
    c3_4b1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Eu não escrevi isso. Eu não escreveria isso. Eu pedi pra trocar. Ele não deixou.", proxima: "c4_01" },
    c3_4c1: { tipo: "narracao", texto: "Eu viro o celular para baixo. Ele vibra mais uma vez. Eu não olho. Embaixo da carteira, a minha mão está fechada tão forte que a caneta entorta.", proxima: "c3_4c2" },
    c3_4c2: { tipo: "narracao", texto: "Na hora do intervalo, eu olho. “Eu pedi pra trocar. Ele não deixou.” Enviado às 8h12. Um minuto depois do story.", proxima: "c4_01" },

    /* =================== CENA 4 — O BOATO =================== */
    c4_01: { tipo: "narracao", cenario: "corredor", transicao: "tempo", legenda: "Intervalo — Cena 4", sprite: null, texto: "No corredor, a caminho do pátio, eu ouço o boato antes de ver quem está falando. Ele tem outra forma hoje. Mais redonda. Mais bem contada.", proxima: "c4_02" },
    c4_02: { quem: "desconhecido", rotulo: "Menina do segundo ano", texto: "...não, é sério, a Serena falou que ficou com pena. Que o Kaito mentiu pra não passar vergonha. Porque a SN estava com outro e ele descobriu pela foto, igual todo mundo.", proxima: "c4_03" },
    c4_03: { quem: "desconhecido", rotulo: "Outra menina", texto: "Coitado. E ainda leva ela de moto todo dia.", proxima: "c4_04" },
    c4_04: { tipo: "narracao", texto: "Elas me veem. Param de falar. Uma delas sorri como quem pede desculpa e não sente muito.", proxima: "c4_05" },
    c4_05: { tipo: "pensamento", texto: "Ah. É isso. O Ren tinha razão. Ela não está falando da foto. Ela está contando uma história nova. Uma em que o Kaito é o coitado. E eu sou o motivo.", proxima: "c4_06" },
    c4_06: { tipo: "pensamento", texto: "A gente nem namora. Mas isso não importa pra história dela. A história dela só precisa de um coitado, uma culpada e uma ex namorada que estava sempre ali, esperando ele perceber.", proxima: "c4_07" },
    c4_07: { tipo: "narracao", texto: "Eu respiro. Conto até cinco. Deixo o corredor para trás. O intervalo tem vinte minutos. E eu decido com quem eu passo.", proxima: "c4_esc5" },

    // ▶ ESCOLHA 5 — O intervalo (livre)
    c4_esc5: { sugerir: true, escolhas: [
      { texto: "Kaito — ele está no portão do bloco B, procurando alguém.", proxima: "c5_k01", personagem: "kaito", pontos: { kaito: 2 }, flags: ["Intervalo_Kaito_55"] },
      { texto: "Ryuji — dizem que ele foi pra diretoria de novo. Logo cedo.", proxima: "c5_r01", personagem: "ryuji", pontos: { ryuji: 2 }, flags: ["Intervalo_Ryuji_55"] },
      { texto: "Takeo — você prometeu contar as coisas pra ele antes.", proxima: "c5_t01", personagem: "takeo", pontos: { takeo: 2 }, flags: ["Intervalo_Takeo_55"] },
      { texto: "Blake — ele está sozinho no banco da árvore torta.", proxima: "c5_b01", personagem: "blake", pontos: { blake: 2 }, flags: ["Intervalo_Blake_55"] },
      { texto: "Victor — banco do castigo. Ele tem cara de quem viu alguma coisa.", proxima: "c5_v01", personagem: "victor", pontos: { victor: 2 }, flags: ["Intervalo_Victor_55"] }
    ]},

    // ---------- Intervalo: Kaito ----------
    c5_k01: { tipo: "narracao", cenario: "patio", sprite: "kaito", texto: "Ele me acha antes de eu achar ele. Vem pelo meio do pátio, sem desviar de ninguém, e as pessoas desviam dele. Para na minha frente.", proxima: "c5_k02" },
    c5_k02: { quem: "kaito", texto: "Você ouviu.", proxima: "c5_k03" },
    c5_k03: { quem: "eu", texto: "Que você é um coitado e eu sou a culpada? Ouvi. Tá bem contado.", proxima: "c5_k04" },
    c5_k04: { quem: "kaito", texto: "Eu vou desmentir.", proxima: "c5_k05" },
    c5_k05: { quem: "eu", texto: "Desmentir o quê? Se você falar que não era você, volta todo mundo a perguntar quem era.", proxima: "c5_k06" },
    c5_k06: { tipo: "narracao", texto: "Ele fica quieto. Eu vejo ele entender. A Serena não fez uma armadilha. Fez duas. Se ele fica quieto, eu sou a culpada. Se ele fala, o Ren aparece.", proxima: "c5_k07" },
    c5_k07: { quem: "kaito", texto: "...Ela é boa nisso.", proxima: "c5_k08" },
    c5_k08: { quem: "kaito", texto: "Trabalho em dupla. Quinze dias. Um dia na casa dela, outro na minha. Hoje é na dela. Ela marcou antes de eu abrir a boca.", proxima: "c5_kesc" },
    c5_kesc: { escolhas: [
      { texto: "A. “Na casa dela. Claro.”", proxima: "c5_ka1", pontos: { kaito: 2 }, flags: ["Casa_dela"] },
      { texto: "B. “Faz o trabalho. Faz bem feito. Tira dez. É o que mais vai irritar ela.”", proxima: "c5_kb1", pontos: { kaito: 3 }, flags: ["Tira_dez"] },
      { texto: "C. “Não precisa me explicar onde você vai, Kaito.”", proxima: "c5_kc1", pontos: { kaito: 1 }, flags: ["Nao_precisa_explicar"] }
    ]},
    c5_ka1: { quem: "kaito", texto: "Eu falei biblioteca. Ela disse que tem entrevista pra marcar e cartaz pra montar, e que nada disso cabe numa biblioteca. O professor concordou com ela.", proxima: "c5_k20" },
    c5_kb1: { tipo: "narracao", texto: "O canto da boca dele sobe. Quase nada. Para o Kaito, é uma gargalhada.", proxima: "c5_kb2" },
    c5_kb2: { quem: "kaito", texto: "Dez. Tá.", proxima: "c5_k20" },
    c5_kc1: { quem: "kaito", texto: "Eu sei que não precisa. Eu quero.", proxima: "c5_k20" },
    c5_k20: { tipo: "narracao", texto: "O sinal toca. Ele não vai embora logo. Ele espera eu ir primeiro. Quando eu olho para trás, ele ainda está ali, no meio do pátio, de braço cruzado, olhando para a escada do bloco B como quem olha para um ringue.", proxima: "c6_01" },

    // ---------- Intervalo: Ryuji ----------
    c5_r01: { tipo: "narracao", cenario: "corredor", sprite: "ryuji", texto: "O banco da frente da diretoria. O Ryuji está lá, de perna aberta, braço no encosto, com um curativo novo no nó dos dedos. Quando me vê, vira a cara para a parede.", proxima: "c5_r02" },
    c5_r02: { quem: "eu", texto: "O que você fez?", proxima: "c5_r03" },
    c5_r03: { quem: "ryuji", texto: "Nada.", proxima: "c5_r04" },
    c5_r04: { quem: "eu", texto: "Ryuji.", proxima: "c5_r05" },
    c5_r05: { quem: "ryuji", texto: "Um cara do terceiro tava contando a historinha da Serena no banheiro. Rindo. Falando de você. Eu bati na porta do box do lado. Com a mão. A porta amassou. Ele parou de rir. Fim.", proxima: "c5_r06" },
    c5_r06: { quem: "eu", texto: "Você tá bravo comigo e foi pra diretoria por minha causa?", proxima: "c5_r07" },
    c5_r07: { quem: "ryuji", texto: "Eu tô bravo com você. Ninguém mais pode falar de você. Só eu. São coisas diferentes.", proxima: "c5_r08" },
    c5_r08: { tipo: "narracao", texto: "Ele ainda não olha para mim. Mas também não manda eu ir embora.", proxima: "c5_resc" },
    c5_resc: { escolhas: [
      { texto: "A. Sentar do lado dele no banco. Sem falar nada.", proxima: "c5_ra1", pontos: { ryuji: 3 }, flags: ["Banco_Ryuji_55"] },
      { texto: "B. “Deixa eu ver a mão.”", proxima: "c5_rb1", pontos: { ryuji: 2 }, flags: ["Mao_Ryuji_55"] },
      { texto: "C. “Obrigada. Mesmo bravo.”", proxima: "c5_rc1", pontos: { ryuji: 2 }, flags: ["Obrigada_bravo"] }
    ]},
    c5_ra1: { tipo: "narracao", texto: "Eu sento. Ele bufa. Não levanta. A gente fica ali, os dois de frente para a porta da diretoria, até a secretária olhar feio para mim também.", proxima: "c5_ra2" },
    c5_ra2: { quem: "ryuji", texto: "...Agora vão achar que você também apanhou alguém. Parabéns.", proxima: "c5_r20" },
    c5_rb1: { quem: "ryuji", texto: "Tá bom. Não é nada.", proxima: "c5_rb2" },
    c5_rb2: { tipo: "narracao", texto: "Ele estende a mão sem olhar. O curativo está torto, colado por cima de um pedaço de pele aberta. Eu desgrudo e colo de novo, direito. Ele não reclama.", proxima: "c5_r20" },
    c5_rc1: { quem: "ryuji", texto: "Não agradece. Eu não fiz por você. Eu fiz porque o cara era chato.", proxima: "c5_rc2" },
    c5_rc2: { tipo: "pensamento", texto: "Ele fez por mim. Ele sabe que eu sei.", proxima: "c5_r20" },
    c5_r20: { quem: "ryuji", texto: "O Takeo falou comigo ontem. Do menino na chuva. ...Eu ainda tô bravo. Mas eu tô bravo sentado do seu lado. Já é alguma coisa.", proxima: "c6_01" },

    // ---------- Intervalo: Takeo ----------
    c5_t01: { tipo: "narracao", cenario: "patio-fundos", sprite: "takeo", texto: "O Takeo está no estacionamento dos fundos, sentado na moto azul parada, comendo um onigiri. Quando me vê, chega para o lado no banco da moto, como se fosse um sofá.", proxima: "c5_t02" },
    c5_t02: { quem: "takeo", texto: "Você veio me contar uma coisa antes.", proxima: "c5_t03" },
    c5_t03: { quem: "eu", texto: "Como você sabe?", proxima: "c5_t04" },
    c5_t04: { quem: "takeo", texto: "Você combinou ontem. E você cumpre o que combina. É meio irritante.", proxima: "c5_t05" },
    c5_t05: { quem: "eu", texto: "A Serena está contando que eu estava com outro e que o Kaito mentiu pra não passar vergonha. Se o Kaito desmentir, todo mundo volta a perguntar quem era. E aí...", proxima: "c5_t06" },
    c5_t06: { quem: "takeo", texto: "E aí o Ren aparece.", proxima: "c5_t07" },
    c5_t07: { tipo: "narracao", texto: "Ele fala o nome sem tropeçar. Eu percebo. Ele percebe que eu percebi.", proxima: "c5_t08" },
    c5_t08: { quem: "takeo", texto: "Eu não quero ele no meio disso. Não por ele. Porque se o nome dele aparecer, aparece o meu braço junto. E eu não quero a escola inteira falando do meu braço de novo.", proxima: "c5_tesc" },
    c5_tesc: { escolhas: [
      { texto: "A. “Então ninguém fala. A Serena que fique com a historinha dela.”", proxima: "c5_ta1", pontos: { takeo: 3 }, flags: ["Ninguem_fala"] },
      { texto: "B. “Obrigada por pensar nele também. Mesmo sem querer.”", proxima: "c5_tb1", pontos: { takeo: 2 }, flags: ["Pensou_nele"] },
      { texto: "C. “E você? Ela pode falar de mim. Eu aguento. Você aguenta?”", proxima: "c5_tc1", pontos: { takeo: 3 }, flags: ["Voce_aguenta"] }
    ]},
    c5_ta1: { quem: "takeo", texto: "Historinha passa. Na semana que vem vai ter outra. Sempre tem outra.", proxima: "c5_t20" },
    c5_tb1: { quem: "takeo", texto: "Não pensei nele. ...Tá, pensei um pouco. Não conta pra ninguém.", proxima: "c5_t20" },
    c5_tc1: { tipo: "narracao", texto: "Ele para de mastigar. Olha para o onigiri. Depois para mim.", proxima: "c5_tc2" },
    c5_tc2: { quem: "takeo", texto: "...Aguento. Porque agora eu sei antes. Antes é diferente de depois.", proxima: "c5_t20" },
    c5_t20: { quem: "takeo", texto: "Quer metade? É de ameixa. Ninguém gosta de ameixa. Por isso sempre sobra pra mim.", proxima: "c6_01" },

    // ---------- Intervalo: Blake ----------
    c5_b01: { tipo: "narracao", cenario: "patio", sprite: "blake", texto: "O banco da árvore torta. O Blake numa ponta, com um livro fechado no colo. Ele não lê. Ele está olhando o pátio inteiro, como se contasse quem está falando de quem.", proxima: "c5_b02" },
    c5_b02: { quem: "blake", texto: "Senta. Daqui dá pra ver todo mundo que está olhando pra você.", proxima: "c5_b03" },
    c5_b03: { quem: "eu", texto: "Que ótimo. Muito reconfortante.", proxima: "c5_b04" },
    c5_b04: { quem: "blake", texto: "Não é pra ser reconfortante. É pra você saber quem são. Aquelas três ali. O garoto de boné. E a menina de franja do segundo ano. Eles estão contando. O resto só está ouvindo.", proxima: "c5_b05" },
    c5_b05: { quem: "eu", texto: "E isso serve pra quê?", proxima: "c5_b06" },
    c5_b06: { quem: "blake", texto: "Boato é igual briga. Não adianta bater em todo mundo. Você acha quem segura o peso. A Serena não conta pra escola. Ela conta pra três pessoas. As três contam pro resto.", proxima: "c5_besc" },
    c5_besc: { escolhas: [
      { texto: "A. “Você está me ensinando a brigar com boato?”", proxima: "c5_ba1", pontos: { blake: 3 }, flags: ["Briga_boato"] },
      { texto: "B. “E se eu não quiser brigar? Se eu só deixar passar?”", proxima: "c5_bb1", pontos: { blake: 2 }, flags: ["Deixar_passar"] },
      { texto: "C. “Você sempre observa assim? Ou só hoje?”", proxima: "c5_bc1", pontos: { blake: 2 }, flags: ["Blake_observa"] }
    ]},
    c5_ba1: { quem: "blake", texto: "Estou te ensinando a não gastar energia com quem só está ouvindo. A Serena quer que você brigue com a escola inteira. Que você pareça louca. Não dá isso pra ela.", proxima: "c5_b20" },
    c5_bb1: { quem: "blake", texto: "Também é uma resposta. Às vezes a melhor. Quem não reage não vira história.", proxima: "c5_b20" },
    c5_bc1: { quem: "blake", texto: "Sempre. Desde pequeno. Em casa, quem não observava, apanhava primeiro.", proxima: "c5_bc2" },
    c5_bc2: { tipo: "narracao", texto: "Ele fala isso como quem fala do tempo. Depois abre o livro, finalmente, e eu entendo que a conversa sobre isso acabou.", proxima: "c5_b20" },
    c5_b20: { quem: "blake", texto: "A menina de franja parou de olhar. Viu? Ela sabe que eu sei.", proxima: "c6_01" },

    // ---------- Intervalo: Victor ----------
    c5_v01: { tipo: "narracao", cenario: "corredor", sprite: "victor", texto: "O banco do castigo, do lado da sala da coordenação. O Victor está lá, de pernas esticadas, mãos atrás da cabeça, como se fosse uma rede de praia.", proxima: "c5_v02" },
    c5_v02: { quem: "victor", texto: "Oxi. Visita. No banco do castigo. Você sabe que isso aqui é contagioso, né? Senta muito tempo e vira gente ruim.", proxima: "c5_v03" },
    c5_v03: { quem: "eu", texto: "O que você fez dessa vez?", proxima: "c5_v04" },
    c5_v04: { quem: "victor", texto: "Falei pro professor de química que a fórmula dele tava errada. Ela tava errada. Ele ficou bravo porque eu tava certo. Injustiça sistêmica.", proxima: "c5_v05" },
    c5_v05: { tipo: "narracao", texto: "Ele tira as mãos de trás da cabeça. O sorriso some devagar, como sempre some quando ele vai falar uma coisa de verdade.", proxima: "c5_v06" },
    c5_v06: { quem: "victor", texto: "Eu passei na frente da sala do Kaito antes de vir pra cá. A porta tava aberta. O sorteio. A Serena não fez nem cara de surpresa. E o professor tirou o papel do pote sem olhar. Mas quem montou o pote foi a representante de sala.", proxima: "c5_v07" },
    c5_v07: { quem: "eu", texto: "E quem é a representante?", proxima: "c5_v08" },
    c5_v08: { quem: "victor", texto: "Melhor amiga da Serena desde o sétimo ano.", proxima: "c5_vesc" },
    c5_vesc: { escolhas: [
      { texto: "A. “Você tem certeza?”", proxima: "c5_va1", pontos: { victor: 2 }, flags: ["Certeza_Victor"] },
      { texto: "B. “Não conta pro Kaito ainda. Deixa eu pensar.”", proxima: "c5_vb1", pontos: { victor: 3 }, flags: ["Segura_pote"] },
      { texto: "C. “Por que você está me contando?”", proxima: "c5_vc1", pontos: { victor: 2 }, flags: ["Por_que_Victor_55"] }
    ]},
    c5_va1: { quem: "victor", texto: "Não. Eu vi uma porta aberta e uma cara sem surpresa. Isso não é certeza. É cheiro. Mas eu tenho bom nariz.", proxima: "c5_v20" },
    c5_vb1: { quem: "victor", texto: "Eu não ia contar pra ele. Ele ia entrar na sala e virar o pote na cabeça de alguém. E aí quem vai pro banco do castigo é ele. E esse banco é meu.", proxima: "c5_v20" },
    c5_vc1: { quem: "victor", texto: "Porque eu vi você no corredor, ouvindo aquelas meninas. E você não quebrou nada. Eu fiquei impressionado. Achei que merecia um prêmio.", proxima: "c5_v20" },
    c5_v20: { quem: "victor", texto: "Agora vai. Se a coordenadora te pegar aqui, ela vai achar que eu tô te corrompendo. E ela vai estar certa.", proxima: "c6_01" },

    /* =================== CENA 6 — O BANHEIRO =================== */
    c6_01: { tipo: "narracao", cenario: "banheiro", transicao: "tempo", legenda: "Fim do intervalo — Cena 6", sprite: null, texto: "Faltam dois minutos para o sinal. Eu passo no banheiro do bloco A para lavar o rosto. A água está fria. Eu deixo ela escorrer pelo pulso até a minha mão parar de querer apertar alguma coisa.", proxima: "c6_02" },
    c6_02: { tipo: "narracao", texto: "Quando eu levanto a cabeça, ela está no espelho. Atrás de mim. Encostada na porta do banheiro do bloco A, que não é o bloco dela.", proxima: "c6_03" },
    c6_03: { quem: "serena", sprite: "serena", texto: "Oi, SN. Que coincidência.", proxima: "c6_04" },
    c6_04: { tipo: "pensamento", texto: "Coincidência. Igual a um papel num pote.", proxima: "c6_05" },
    c6_05: { quem: "serena", texto: "Eu só vim avisar, por educação. O trabalho é de quinze dias. Vai ser bastante tempo juntos. Tarde, fim de semana, talvez umas noites. Eu não quero que você fique imaginando coisas. Você já tem tanta coisa na cabeça.", proxima: "c6_06" },
    c6_06: { quem: "serena", texto: "Ah, e eu fiquei muito triste com aquela foto. Sério. Por você. Ninguém merece ser exposta assim. Mesmo quando está fazendo uma coisa errada.", proxima: "c6_07" },
    c6_07: { tipo: "narracao", texto: "Ela sorri. Um sorriso bonito. Treinado. O sorriso de quem já ganhou e só veio buscar o prêmio.", proxima: "c6_08" },
    c6_08: { quem: "serena", texto: "Quem era, SN? Pode me contar. Eu sou ótima com segredo.", proxima: "c6_cam" },

    // Continuidade: se no 54 a SN escolheu encarar a Serena (Cara_Serena_amanha), ela já entra preparada.
    c6_cam: { caminhos: [
      { flag: "Cara_Serena_amanha", proxima: "c6_p01" }
    ], proxima: "c6_esc6" },
    c6_p01: { tipo: "pensamento", texto: "Eu falei pro Kaito ontem que ia olhar na cara dela. Eu pensei que ia ter que procurar. Ela veio sozinha. Melhor. Assim eu não preciso fingir que foi coincidência.", proxima: "c6_esc6" },

    // ▶ ESCOLHA 6 — A Serena
    c6_esc6: { escolhas: [
      { texto: "A. Secar o rosto devagar. “Você é ótima com segredo, Serena? Então guarda o seu: quem montou o pote?”", proxima: "c6_6a1", pontos: {}, flags: ["Pote_Serena"] },
      { texto: "B. “A gente nem namora. Sua história tá bonita, mas falta isso.”", proxima: "c6_6b1", pontos: {}, flags: ["Nem_namora"] },
      { texto: "C. Não responder. Secar as mãos, passar do lado dela e abrir a porta.", proxima: "c6_6c1", pontos: {}, flags: ["Silencio_Serena"] }
    ]},
    c6_6a1: { tipo: "narracao", texto: "Por um segundo, só um, o sorriso dela falha no canto. Depois volta inteiro. Mas eu vi. E ela viu que eu vi.", proxima: "c6_6a2" },
    c6_6a2: { quem: "serena", texto: "Pote? Que pote? Você está bem, SN? Você parece cansada. Deve ser difícil dormir com tanta gente na sua casa.", proxima: "c6_6a3" },
    c6_6a3: { tipo: "pensamento", texto: "Tanta gente. Ela não sabe. Ela está jogando verde. Mas ela está jogando perto demais.", proxima: "c6_20" },
    c6_6b1: { quem: "serena", texto: "Não namoram? Ah, SN. Então é pior, né? Ele mentiu pra escola inteira por alguém que nem é dele. Ele sempre foi assim. Cuida de quem não merece. Eu que sei. Eu estava lá antes de você.", proxima: "c6_6b2" },
    c6_6b2: { quem: "eu", texto: "Antes de mim. É. E agora você está aqui. No banheiro do bloco errado. No fim do intervalo. Falando de mim.", proxima: "c6_6b3" },
    c6_6b3: { tipo: "narracao", texto: "O sorriso dela não falha. Mas a mão dela, na maçaneta, aperta um pouco.", proxima: "c6_20" },
    c6_6c1: { tipo: "narracao", texto: "Eu seco as mãos. Uma de cada vez. Passo do lado dela sem encostar. Ela tem que sair da frente da porta para eu abrir. Ela sai. Ela não planejou sair.", proxima: "c6_6c2" },
    c6_6c2: { quem: "serena", texto: "(atrás de mim) Silêncio também é resposta, SN!", proxima: "c6_6c3" },
    c6_6c3: { tipo: "pensamento", texto: "É. E é a única que você não consegue postar.", proxima: "c6_20" },
    c6_20: { cenario: "corredor", tipo: "narracao", sprite: null, texto: "No corredor, eu encosto a mão no armário de metal para respirar. Quando eu tiro a mão, tem uma marca. Cinco dedos, fundos, no metal. Eu olho em volta. Ninguém viu. Eu cubro com a mochila e vou para a aula.", proxima: "c7_01" },

    /* =================== CENA 7 — A SAÍDA =================== */
    c7_01: { tipo: "narracao", cenario: "saida-colegio", transicao: "tempo", legenda: "Saída — Cena 7", sprite: null, texto: "Na saída, a moto preta está no lugar de sempre. Sem ninguém em cima. O Kaito está na porta do bloco B, com a mochila num ombro e a Serena do lado dele, falando sem parar, rindo de alguma coisa que ninguém disse.", proxima: "c7_02" },
    c7_02: { tipo: "narracao", texto: "Eles vão juntos para a casa dela. Primeira reunião. Ele anda dois passos na frente dela até o portão. Ela acelera para ficar do lado. Ele acelera também.", proxima: "c7_03" },
    c7_03: { tipo: "narracao", texto: "No portão da escola, ela para, pega o celular e tira uma foto. Dele de costas, esperando ela, com a luz da tarde batendo bonito. Dez segundos depois, o meu celular vibra.", proxima: "c7_04" },
    c7_04: { quem: "mensagem", rotulo: "Story — Serena", texto: "primeira reunião lá em casa. igual nos velhos tempos. 📚🤍", proxima: "c7_05" },
    c7_05: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Trabalho na casa dela. Uma hora. Hoje não dá pra levar você. Desculpa. Vai com alguém. Não vai sozinha.", proxima: "c7_06" },
    c7_06: { tipo: "pensamento", texto: "Ele pediu desculpa. O Kaito. Por mensagem. Do mesmo celular que ela acabou de transformar em vitrine.", proxima: "c7_esc7" },

    // ▶ ESCOLHA 7 — A volta pra casa
    c7_esc7: { sugerir: true, escolhas: [
      { texto: "Takeo — a moto azul está ligando no estacionamento.", proxima: "c7_t01", personagem: "takeo", pontos: { takeo: 2 }, flags: ["Volta_Takeo_55"] },
      { texto: "Ryuji — a Relâmpago está no portão. Ele está bravo. Mas está lá.", proxima: "c7_r01", personagem: "ryuji", pontos: { ryuji: 2 }, flags: ["Volta_Ryuji_55"] },
      { texto: "Blake — ele vai a pé, pro mesmo lado.", proxima: "c7_b01", personagem: "blake", pontos: { blake: 2 }, flags: ["Volta_Blake_55"] },
      { texto: "Mio e Hana — e contar pra elas, longe da escola.", proxima: "c7_m01", pontos: {}, flags: ["Volta_meninas_55"] }
    ]},
    c7_t01: { tipo: "narracao", sprite: "takeo", texto: "O Takeo me estende um capacete azul, um pouco grande. A moto dele anda devagar. Muito devagar. Mais devagar que bicicleta. Ele para em todo sinal amarelo.", proxima: "c7_t02" },
    c7_t02: { quem: "takeo", texto: "Desculpa. Eu ainda tenho medo de curva. Desde o braço.", proxima: "c7_t03" },
    c7_t03: { quem: "eu", texto: "Eu não tenho pressa, Takeo.", proxima: "c7_t04" },
    c7_t04: { cenario: "frente-casa-sn", tipo: "narracao", texto: "Ele anda mais devagar ainda. Na frente do meu prédio, ele tira o capacete e fica olhando para a janela do quarto andar.", proxima: "c7_t05" },
    c7_t05: { quem: "takeo", texto: "Ele está aí em cima, né? ...Fala pra ele que eu não subi. Mas que eu trouxe você. Ele vai entender.", proxima: "c8_01" },
    c7_r01: { tipo: "narracao", sprite: "ryuji", texto: "O Ryuji está montado na Relâmpago, de capacete já posto, de viseira levantada. Quando eu chego, ele me joga o capacete reserva sem falar nada.", proxima: "c7_r02" },
    c7_r02: { quem: "ryuji", texto: "Eu ainda tô bravo. Sobe.", proxima: "c7_r03" },
    c7_r03: { cenario: "frente-casa-sn", tipo: "narracao", texto: "Ele não corre. Pela primeira vez, a Relâmpago anda no limite de velocidade. Na frente do prédio, ele não desliga a moto.", proxima: "c7_r04" },
    c7_r04: { quem: "ryuji", texto: "Não vou subir. Não pergunta. ...Mas se aquele cara do terceiro falar de você de novo, eu amasso a porta inteira. Não só o box.", proxima: "c8_01" },
    c7_b01: { cenario: "rua", tipo: "narracao", sprite: "blake", texto: "O Blake anda do meu lado sem falar por três quarteirões. No quarto quarteirão, ele fala.", proxima: "c7_b02" },
    c7_b02: { quem: "blake", texto: "A Serena não para quando ganha. Ela para quando perde o público. Hoje ela teve público.", proxima: "c7_b03" },
    c7_b03: { quem: "eu", texto: "E como tira o público dela?", proxima: "c7_b04" },
    c7_b04: { quem: "blake", texto: "Não sei ainda. Mas o Kaito já começou. Ele andou na frente dela até o portão. Todo mundo viu. Ninguém postou isso.", proxima: "c8_01" },
    c7_m01: { cenario: "parquinho-tarde", tipo: "narracao", sprite: "mio", texto: "Na pracinha do lado da escola, num banco de cimento, eu conto. Não tudo. Não o nome. Conto que era alguém machucado, que eu levei pra casa, que o Kaito sabia e mentiu pra me proteger.", proxima: "c7_m02" },
    c7_m02: { quem: "mio", texto: "...Então ela está inventando que você traiu um menino com quem você nem namora, por causa de um menino machucado que você salvou.", proxima: "c7_m03" },
    c7_m03: { quem: "hana", sprite: "hana", texto: "Mio. Respira.", proxima: "c7_m04" },
    c7_m04: { quem: "mio", sprite: "mio", texto: "Eu respiro. Eu respiro e eu crio uma conta fake também. Duas podem jogar esse jogo!", proxima: "c7_m05" },
    c7_m05: { quem: "eu", sprite: null, texto: "Não. Mio. Nenhuma conta fake. Promete.", proxima: "c7_m06" },
    c7_m06: { quem: "mio", sprite: "mio", texto: "...Prometo. Com o dedo cruzado nas costas. Brincadeira! Prometo. Sério. Mas eu vou olhar torto pra ela no corredor. Isso ninguém me tira.", proxima: "c8_01" },

    /* =================== CENA 8 — O 407 =================== */
    c8_01: { roupa: "fora", tipo: "narracao", cenario: "sala-sn-noite", transicao: "tempo", legenda: "407, 19h — Cena 8", sprite: "ren", texto: "Quando eu chego, o Ren está no sofá com o meu celular velho na mão. Ele não precisa falar. Ele já viu os dois stories.", proxima: "c8_02" },
    c8_02: { quem: "ren", texto: "“Igual nos velhos tempos.”", proxima: "c8_03" },
    c8_03: { quem: "eu", texto: "Você falou de manhã. Que ela ia falar de outra coisa.", proxima: "c8_04" },
    c8_04: { quem: "ren", texto: "Ela não quer ele de volta.", proxima: "c8_05" },
    c8_05: { quem: "eu", texto: "Ela quer. Todo mundo vê que ela quer.", proxima: "c8_06" },
    c8_06: { quem: "ren", texto: "Ela quer que todo mundo veja que ela quer. É diferente. Ela quer ganhar. Ele é o troféu. Você é o placar.", proxima: "c8_07" },
    c8_07: { tipo: "narracao", texto: "Eu sento no chão, encostada no sofá. O Ren fica quieto um tempo. Depois, sem eu pedir, ele estende o celular velho para mim. Na tela, o perfil da Serena. Ele rolou até lá embaixo.", proxima: "c8_08" },
    c8_08: { quem: "ren", texto: "Olha as datas. Ela posta foto com ele toda vez que alguém novo chega perto dele. Primeiro ano: uma menina do clube de corrida. Segundo semestre: a prima de alguém. Agora você. É o mesmo post. Muda só a legenda.", proxima: "c8_esc8" },

    // ▶ ESCOLHA 8 — O Ren e a Serena
    c8_esc8: { escolhas: [
      { texto: "A. “Você passou a tarde estudando a Serena?”", proxima: "c8_8a1", pontos: {}, flags: ["Ren_estudou"] },
      { texto: "B. “Eu não quero jogar o jogo dela, Ren.”", proxima: "c8_8b1", pontos: {}, flags: ["Nao_jogar"] },
      { texto: "C. “Obrigada. De verdade.”", proxima: "c8_8c1", pontos: {}, flags: ["Obrigada_Ren_55"] }
    ]},
    c8_8a1: { quem: "ren", texto: "Eu não tinha mais nada pra fazer. E ela fez uma foto de você na rua, de madrugada, por minha causa. Eu devia isso.", proxima: "c8_20" },
    c8_8b1: { quem: "ren", texto: "Não joga. Só não esquece que ela está jogando. Quem esquece perde, mesmo sem jogar.", proxima: "c8_20" },
    c8_8c1: { tipo: "narracao", texto: "Ele vira o rosto para a parede, igual ao Ryuji no banco da diretoria. Os meninos desta história têm todos o mesmo defeito: ninguém sabe receber obrigado.", proxima: "c8_8c2" },
    c8_8c2: { quem: "ren", texto: "...Não foi nada. Tinha miojo e internet. Foi uma tarde boa.", proxima: "c8_20" },
    c8_20: { tipo: "narracao", transicao: "tempo", legenda: "21h40", texto: "Às nove e quarenta, o meu celular toca. Não mensagem. Ligação. O Kaito nunca liga. Eu atendo e ouço o barulho da moto parada, o motor desligando.", proxima: "c8_21" },
    c8_21: { quem: "kaito", sprite: "kaito", texto: "Saí da casa dela agora. Era pra ser uma hora. Foram três.", proxima: "c8_22" },
    c8_22: { quem: "eu", texto: "Três horas de história do Japão?", proxima: "c8_23" },
    c8_23: { quem: "kaito", texto: "Quarenta minutos de história. O resto foi ela falando da gente. De antes. Do nono ano. Dos lugares. Eu falei que acabou. Ela chorou. Na sala da casa dela. A mãe dela apareceu na porta e me olhou como se eu tivesse batido nela.", proxima: "c8_24" },
    c8_24: { tipo: "narracao", texto: "Ele para. Do outro lado, um carro passa. Ele espera o carro passar.", proxima: "c8_25" },
    c8_25: { quem: "kaito", texto: "Aí ela parou de chorar. Do nada. Secou o rosto. E disse que amanhã é a vez da minha casa. Que o entrevistado vai ser o meu tio, porque a loja está no bairro faz mais tempo que a gente é vivo. Que ela já tinha ligado pra ele. Que ele adorou a ideia.", proxima: "c8_26" },
    c8_26: { tipo: "pensamento", texto: "A loja do tio. O balcão onde eu como lámen. A cozinha pequena com vapor. O único lugar onde o Kaito canta junto com o rádio quando acha que ninguém está ouvindo.", proxima: "c8_27" },
    c8_27: { quem: "kaito", texto: "Eu não sabia que ela ainda tinha o número dele.", proxima: "c8_esc9" },

    // ▶ ESCOLHA 9 — O Kaito no telefone
    c8_esc9: { escolhas: [
      { texto: "A. “Então amanhã eu vou comer lámen. Às quatro. No balcão. Como cliente.”", proxima: "c8_9a1", pontos: { kaito: 3 }, flags: ["Lamen_amanha"] },
      { texto: "B. “Liga pro seu tio. Explica. Ele vai entender.”", proxima: "c8_9b1", pontos: { kaito: 2 }, flags: ["Explica_tio"] },
      { texto: "C. “Você falou que acabou. Isso já é o que importa. O resto é palco.”", proxima: "c8_9c1", pontos: { kaito: 2 }, flags: ["Resto_palco"] }
    ]},
    c8_9a1: { tipo: "narracao", texto: "Silêncio do outro lado. Depois um som que eu demoro para entender. O Kaito rindo. Baixo. Pelo nariz.", proxima: "c8_9a2" },
    c8_9a2: { quem: "kaito", texto: "O tio vai te dar ovo a mais. Na frente dela. Ele vai fazer questão.", proxima: "c8_30" },
    c8_9b1: { quem: "kaito", texto: "O tio gosta de todo mundo. Ele acha que ela é a menina que vinha comer depois da escola. Ele não sabe. Eu nunca contei nada pra ele.", proxima: "c8_9b2" },
    c8_9b2: { quem: "eu", texto: "Então talvez seja hora de contar.", proxima: "c8_9b3" },
    c8_9b3: { quem: "kaito", texto: "...Talvez.", proxima: "c8_30" },
    c8_9c1: { quem: "kaito", texto: "Palco. É. Ela sempre gostou de palco. Eu sempre fui plateia.", proxima: "c8_9c2" },
    c8_9c2: { quem: "kaito", texto: "Não sou mais.", proxima: "c8_30" },
    c8_30: { quem: "kaito", texto: "Amanhã. Seis e cinquenta. Eu levo você. Isso ela não sorteia.", proxima: "r_cam" },

    /* =================== ROTA — SEGUNDA À NOITE =================== */
    r_cam: { caminhos: [
      { flag: "Rota_Kaito", proxima: "rk_01" },
      { flag: "Rota_Takeo", proxima: "rt_01" },
      { flag: "Rota_Blake", proxima: "rb_01" },
      { flag: "Rota_Ryuji", proxima: "rr_01" },
      { flag: "Rota_Victor", proxima: "rv_01" }
    ], proxima: "rk_01" },

    // ---------- Rota Kaito ----------
    rk_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Segunda, 23h", sprite: null, texto: "Onze da noite. Uma mensagem. Uma foto, sem legenda: um bloquinho de papel com o nome do tio, uma lista de compra, e embaixo, na letra torta: “ovo a mais. pra cliente das quatro.”", proxima: "rk_esc" },
    rk_esc: { escolhas: [
      { texto: "A. “Você já avisou o tio?”", proxima: "rk_a1", pontos: { kaito: 2 }, flags: ["Avisou_tio"] },
      { texto: "B. “Boa noite, poste.”", proxima: "rk_b1", pontos: { kaito: 3 }, flags: ["Boa_noite_poste_55"] },
      { texto: "C. “Você está bem? De verdade?”", proxima: "rk_c1", pontos: { kaito: 3 }, flags: ["Bem_Kaito_55"] }
    ]},
    rk_a1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Avisei. Ele perguntou se a cliente das quatro é a que canta Evidências. Eu não respondi. Ele cantou Evidências.", proxima: "r_fim" },
    rk_b1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Boa noite, Evidências.", proxima: "r_fim" },
    rk_c1: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Cansado. Ela fala muito. Você fala pouco hoje. Eu prefiro o seu pouco.", proxima: "r_fim" },

    // ---------- Rota Takeo ----------
    rt_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Segunda, 22h", sprite: null, texto: "Dez da noite. O Takeo.", proxima: "rt_02" },
    rt_02: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "A Akane me falou do pote. A prima dela confirmou. A representante montou o pote sozinha, no intervalo da sexta. Eu não sei o que fazer com isso. Mas agora você sabe. Antes.", proxima: "rt_esc" },
    rt_esc: { escolhas: [
      { texto: "A. “Você cumpriu o combinado ao contrário.”", proxima: "rt_a1", pontos: { takeo: 3 }, flags: ["Combinado_contrario"] },
      { texto: "B. “Não faz nada com isso ainda.”", proxima: "rt_b1", pontos: { takeo: 2 }, flags: ["Guarda_pote"] },
      { texto: "C. “Você não precisava ir atrás disso, Takeo.”", proxima: "rt_c1", pontos: { takeo: 2 }, flags: ["Nao_precisava_Takeo"] }
    ]},
    rt_a1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Combinado vale pros dois lados. Eu li o regulamento.", proxima: "r_fim" },
    rt_b1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Tá. Eu guardo. Eu sou bom em guardar coisa. Só não guardo onigiri de ameixa, esse eu como.", proxima: "r_fim" },
    rt_c1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Precisava. Ela mexeu com você. Eu tive gente sentando do meu lado, lembra? Agora eu sento do seu.", proxima: "r_fim" },

    // ---------- Rota Blake ----------
    rb_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Segunda, 22h", sprite: null, texto: "Dez da noite. O Blake.", proxima: "rb_02" },
    rb_02: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "A menina de franja do segundo ano apagou um story sobre você hoje à tarde. Eu não falei nada com ela. Só sentei na mesa do lado no almoço. Às vezes basta.", proxima: "rb_esc" },
    rb_esc: { escolhas: [
      { texto: "A. “Você é assustador quando quer, sabia?”", proxima: "rb_a1", pontos: { blake: 3 }, flags: ["Blake_assustador"] },
      { texto: "B. “Obrigada, Blake.”", proxima: "rb_b1", pontos: { blake: 2 }, flags: ["Obrigada_Blake_55"] },
      { texto: "C. “Me ensina a fazer isso.”", proxima: "rb_c1", pontos: { blake: 3 }, flags: ["Ensina_Blake"] }
    ]},
    rb_a1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Só quando quero. É a parte importante.", proxima: "r_fim" },
    rb_b1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Não agradece. Eu não gosto de boato. Nem quando é sobre gente de quem eu não gosto.", proxima: "r_fim" },
    rb_c1: { quem: "mensagem", rotulo: "Mensagem — Blake", texto: "Você não precisa. Você deixou cinco dedos num armário hoje. Eu vi. Ninguém mais viu. Você já assusta. Só não sabe.", proxima: "r_fim" },

    // ---------- Rota Ryuji ----------
    rr_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Segunda, 23h30", sprite: null, texto: "Onze e meia. O Ryuji.", proxima: "rr_02" },
    rr_02: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "minha mãe recebeu ligação da escola. três dias de advertência na ficha. ela perguntou por quê. eu falei que foi por uma amiga. ela perguntou se a amiga valia. eu falei que ainda tô bravo com ela. ela riu da minha cara.", proxima: "rr_esc" },
    rr_esc: { escolhas: [
      { texto: "A. “E eu valho?”", proxima: "rr_a1", pontos: { ryuji: 3 }, flags: ["Valho_Ryuji"] },
      { texto: "B. “Desculpa pela advertência.”", proxima: "rr_b1", pontos: { ryuji: 2 }, flags: ["Desculpa_advertencia"] },
      { texto: "C. “Sua mãe tem razão de rir.”", proxima: "rr_c1", pontos: { ryuji: 3 }, flags: ["Mae_Ryuji_riu"] }
    ]},
    rr_a1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "não vou responder isso. tô bravo. ...vale. dorme.", proxima: "r_fim" },
    rr_b1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "não pede desculpa por isso. a advertência é minha. eu ganhei ela honestamente.", proxima: "r_fim" },
    rr_c1: { quem: "mensagem", rotulo: "Mensagem — Ryuji", texto: "não começa. vocês duas contra mim não vale.", proxima: "r_fim" },

    // ---------- Rota Victor ----------
    rv_01: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Segunda, 22h", sprite: null, texto: "Dez da noite. O Victor, que quase nunca manda mensagem.", proxima: "rv_02" },
    rv_02: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Amanhã a Serena vai na loja do tio do Kaito. A irmã da representante postou. Eu vou estar na oficina, que é na mesma rua. Por acaso. Totalmente por acaso.", proxima: "rv_esc" },
    rv_esc: { escolhas: [
      { texto: "A. “Por acaso tipo o pote?”", proxima: "rv_a1", pontos: { victor: 3 }, flags: ["Acaso_pote"] },
      { texto: "B. “Você não precisa vigiar ninguém, Victor.”", proxima: "rv_b1", pontos: { victor: 2 }, flags: ["Nao_vigiar"] },
      { texto: "C. “Se for, passa no balcão. Eu pago um lámen.”", proxima: "rv_c1", pontos: { victor: 3 }, flags: ["Lamen_Victor"] }
    ]},
    rv_a1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Exatamente tipo o pote. Eu aprendo rápido.", proxima: "r_fim" },
    rv_b1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Eu não vigio. Eu observo. Vigiar é quando alguém te paga.", proxima: "r_fim" },
    rv_c1: { quem: "mensagem", rotulo: "Mensagem — Victor", texto: "Oxi. Fechado. Com ovo. Se o tio der ovo a mais pra você, eu exijo isonomia.", proxima: "r_fim" },

    /* =================== FIM =================== */
    r_fim: { tipo: "narracao", cenario: "quarto-sn-noite", transicao: "tempo", legenda: "Terça, 0h10", sprite: null, texto: "Meia-noite e dez. Mais um story. O último do dia. Uma foto de um pote de lámen de plástico, vazio, com a tampa da loja do tio. Uma foto antiga. Dá para ver pela data no canto.", proxima: "f_02" },
    f_02: { quem: "mensagem", rotulo: "Story — Serena", texto: "amanhã, no lugar de sempre. tem coisa que não se esquece. 🍜🤍", proxima: "f_03" },
    f_03: { tipo: "pensamento", texto: "No lugar de sempre. O lugar de sempre é meu agora. O balcão, o ovo a mais, o tio cantando. Ela sabe disso. Por isso escolheu.", proxima: "f_04" },
    f_04: { tipo: "pensamento", texto: "Amanhã, às quatro. Ela vai estar lá. Eu também.", proxima: "ep_fim" },

    // Fim do Capítulo 55
    ep_fim: { fim: "capitulo55" }
  }
});

/*
 * GANCHOS PARA O CAPÍTULO 56 (anotações do roteiro)
 *  • O KAITO É DA SALA DA SERENA (bloco B). A SN é do bloco A. Sorteio de história: Kaito e Serena, dupla por quinze dias.
 *    A Serena já estava com a cadeira puxada. Quem montou o pote foi a representante de sala, melhor amiga dela (Victor viu /
 *    Takeo confirmou pela prima da Akane). Ninguém fez nada com isso ainda.
 *  • STORIES DA SERENA: "dupla de novo" · "igual nos velhos tempos" · "amanhã, no lugar de sempre" (a loja do tio).
 *  • BOATO NOVO: "a SN estava com outro e o Kaito mentiu pra não passar vergonha." Se o Kaito desmente, voltam a perguntar
 *    quem era (e o nome do Ren e o braço do Takeo voltam junto). A SN: "A gente nem namora."
 *  • BANHEIRO DO BLOCO A: a Serena veio "avisar por educação". (Pote_Serena: o sorriso falhou; ela jogou verde: "tanta gente
 *    na sua casa" / Nem_namora: "eu estava lá antes de você" / Silencio_Serena: ela teve que sair da frente da porta.)
 *    A SN deixou cinco dedos no armário de metal. O Blake viu (rota Blake).
 *  • CASA DA SERENA (primeira reunião): três horas. Quarenta minutos de história. A Serena falou de antes, chorou, o Kaito disse que acabou.
 *    Ela parou de chorar de repente e marcou a próxima reunião na casa dele, NA LOJA DO TIO (ela ligou pro tio direto).
 *    (Lamen_amanha: a SN vai às quatro como cliente / Explica_tio / Resto_palco: "Não sou mais plateia.")
 *  • RYUJI: amassou a porta do box no banheiro por causa de um do terceiro. Diretoria. Advertência. Ainda bravo, mas perto.
 *  • REN: "Ela quer ganhar. Ele é o troféu. Você é o placar." Estudou o perfil da Serena: o mesmo post toda vez que alguém
 *    novo chega perto do Kaito.
 *  • MIO E HANA (Volta_meninas_55 / Contar_meninas_depois): sabem que era "alguém machucado", sem o nome. A Mio prometeu:
 *    nenhuma conta fake.
 *  • → NO 56: terça, quatro da tarde, a loja do tio (entrevista com o tio pro trabalho). A Serena no balcão. A SN como cliente. O tio no meio sem saber de nada.
 *    O Victor "por acaso" na mesma rua.
 *
 * ESCOLHAS DO CAPÍTULO
 *  1 Café com o Ren · 2 Na moto · 3 A Mio e a Hana · 4 Responder o Kaito · 5 Intervalo (livre, 5 meninos, escolha interna)
 *  6 A Serena no banheiro · 7 A volta pra casa (livre) · 8 O Ren e a Serena · 9 O Kaito no telefone · Rota
 *
 * FLAGS NOVAS
 *  Ren_avisou_55 · Ren_Serena_55 · Ren_dormiu_55 · Atravessa_escola · Sei_me_virar · So_dirige
 *  Contar_meninas_depois · Amigo_meninas · Provocou_Mio_55 · Voce_contou_55 · Ironia_dupla · Nao_respondeu_55
 *  Intervalo_Kaito_55 · Intervalo_Ryuji_55 · Intervalo_Takeo_55 · Intervalo_Blake_55 · Intervalo_Victor_55
 *  Casa_dela · Tira_dez · Nao_precisa_explicar · Banco_Ryuji_55 · Mao_Ryuji_55 · Obrigada_bravo
 *  Ninguem_fala · Pensou_nele · Voce_aguenta · Briga_boato · Deixar_passar · Blake_observa
 *  Certeza_Victor · Segura_pote · Por_que_Victor_55 · Pote_Serena · Nem_namora · Silencio_Serena
 *  Volta_Takeo_55 · Volta_Ryuji_55 · Volta_Blake_55 · Volta_meninas_55 · Ren_estudou · Nao_jogar · Obrigada_Ren_55
 *  Lamen_amanha · Explica_tio · Resto_palco · Avisou_tio · Boa_noite_poste_55 · Bem_Kaito_55
 *  Combinado_contrario · Guarda_pote · Nao_precisava_Takeo · Blake_assustador · Obrigada_Blake_55 · Ensina_Blake
 *  Valho_Ryuji · Desculpa_advertencia · Mae_Ryuji_riu · Acaso_pote · Nao_vigiar · Lamen_Victor
 */