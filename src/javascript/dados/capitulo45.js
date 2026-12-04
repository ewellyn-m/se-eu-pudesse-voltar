/*
 * =====================================================================
 *  CAPÍTULO 45 — Arranhões
 *  Sábado, logo depois do Capítulo 44.
 * =====================================================================
 *
 *  ROTAS: usa a flag do Cap. 27 (Rota_Kaito · Rota_Takeo · Rota_Blake · Rota_Ryuji · Rota_Victor).
 *    Cenas com todos os meninos em todas as rotas. Bloco de rota à noite.
 *
 *  CONTEXTO (Cap. 44)
 *    • Ultimato: "Só fala comigo quando você se decidir. E eu não vou esperar muito." O Kaito: "Quase."
 *    • O Ren: "Os meus param. A partir de hoje. O resto... eu tento." (a loja de lámen do tio do Kaito)
 *
 *  O QUE ACONTECE
 *    • Sábado, sem escola (assunto de gangue pode aparecer, fora da escola).
 *    • A SN vai na lan à tarde (o dono pediu pra ela ajudar três moleques que não sabem jogar).
 *    • Blake, Ryuji e Victor chegam na lan arranhados. Ontem à noite: briga da gangue do Kaito contra a do Taijo. A do Kaito ganhou.
 *      O BLAKE e o VICTOR se gabam de como derrotaram a gangue do Taijo. O Ryuji tem um curativo no nariz.
 *    • O Takeo não foi (braço recém-saído do gesso), ficou bravo de não ter sido chamado.
 *    • A gangue do KAITO ganhou. O KAITO estava na briga, derrubou o próprio Taijo e saiu SEM NENHUM ARRANHÃO ("ele nunca tem").
 *      O Ryuji: "ele brigou com raiva". Chega na lan depois. Respeita o ultimato: não fala com ela.
 *    • A SN não acha bonito: briga é briga. Ela faz curativo neles e chama de idiotas.
 *    • No fim da tarde, a loja de lámen sem ninguém na porta pela primeira vez. O REN do outro lado da rua, com a boca cortada.
 *    • FESTA DO PIJAMA na casa da Mio (só Mio, Hana e SN). Chuva: "All The Things She Said" na rua, gravado; a Mio
 *      ia postar no privado e postou PÚBLICO. Viraliza (positivo). O Blake mostra pro Kaito e pros outros.
 *    • "Esquecer os garotos": ice + soju. A SN bebe demais. Live sem querer: sofrência cantada bem demais, xinga o Kaito.
 *    • O Blake bate na casa do Kaito. Kaito, Blake e Ryuji vão na casa da Mio. O Kaito cuida dela. "Amanhã. Sete da noite."
 *    • Bloco de rota na madrugada. Domingo de manhã: vídeo viral, trecho da live nos grupos, story de ódio da Serena.
 *
 *  REGRAS
 *    • Sem xadrez no Ren. O Ren não manda mensagem. Fala pouco. Sem narrar roupa. Sem flashback.
 *    • A Serena não explica plano (aparece só por story).
 *    • Nada de inventar ligação entre o Taijo e o Ren.
 *
 *  PERSONAGENS
 *    Kaito, Takeo, Victor, Blake, Ryuji, Ren, Mio, Serena (story).
 *    Sem sprite / rótulo: Victor, Ren, Dono da lan house, Tio do Kaito, Moleques da lan (Pipoca, Dentinho, Juninho).
 *    Mencionado: Taijo (líder de outra gangue, não aparece).
 *
 *  CENÁRIOS
 *    quarto-sn (também o quarto da Mio) · beco-mercado (rua, lan house, loja de lámen, a rua da Mio na chuva) · apartamento (hall)
 *
 *  Crie a entrada "capitulo45" em dados/capitulos.js.
 */
Roteiro.registrar("capitulo45", {
  inicio: "c1_01",
  cenas: {

    /* =================== CENA 1 — SÁBADO =================== */
    c1_01: { tipo: "narracao", cenario: "quarto-sn", transicao: "tempo", legenda: "Sábado, 9h — Cena 1", sprite: null, texto: "Sábado. Sem despertador. Sem hall. Sem sete horas. Ela acorda às nove com o sol batendo na cara e fica um tempo deitada, olhando o teto, sem pensar em nada. Depois pensa em tudo de uma vez.", proxima: "c1_02" },
    c1_02: { tipo: "narracao", texto: "O celular rachado. Ela pega. Nenhuma mensagem do Kaito. Ela sabia que não ia ter. Ela confere mesmo assim. Fica brava consigo mesma. Coloca o celular de volta, virado para baixo.", proxima: "c1_03" },
    c1_03: { tipo: "narracao", texto: "No grupo, a Mio mandou um story da Serena, sem comentário. Uma foto do pôr do sol, com a legenda “às vezes a gente espera porque sabe que vale a pena 🤍”. Ela fecha o grupo sem responder.", proxima: "c1_04" },
    c1_04: { tipo: "pensamento", texto: "Não vou pensar nela. Não vou pensar nele. Hoje eu tenho três moleques que não sabem andar no mapa.", proxima: "c1_05" },
    c1_05: { caminhos: [
      { flag: "Treinar_lan", proxima: "c1_05a" }
    ], proxima: "c1_05b" },
    c1_05a: { tipo: "pensamento", texto: "Eu combinei com o dono. Sábado, duas horas. Se eles ganharem uma, a gente fica quite. Mesmo o Kaito tendo pagado o mouse. Combinado é combinado.", proxima: "c1_06" },
    c1_05b: { tipo: "pensamento", texto: "O Kaito pagou o mouse e o fone. Mas o dono mandou mensagem ontem: “os três moleques do sábado estão perguntando da menina do torneio”. Eu falei que ia. Eu não sei falar não pra moleque.", proxima: "c1_06" },
    c1_06: { tipo: "narracao", texto: "Ela levanta. Toma café. A xícara sobrevive. Ela considera isso um bom sinal para o dia.", proxima: "c2_01" },

    /* =================== CENA 2 — A LAN =================== */
    c2_01: { tipo: "narracao", roupa: "fora", cenario: "lan-house", transicao: "tempo", legenda: "Lan house, 14h — Cena 2", sprite: null, texto: "Às duas da tarde, a lan house está cheia de criança. O dono, sem cobertor dessa vez, aponta para a fileira do fundo, onde três moleques de uns dez anos estão sentados, balançando as pernas, com cara de quem está esperando uma celebridade.", proxima: "c2_02" },
    c2_02: { quem: "dono_lan", rotulo: "Dono da lan house", texto: "Pipoca, Dentinho e Juninho. Os piores jogadores do bairro. Eles morrem pra parede. Literalmente. Eles andam pra parede e morrem.", proxima: "c2_03" },
    c2_03: { quem: "pipoca", rotulo: "Pipoca", texto: "Você é a menina que quebrou o mouse?", proxima: "c2_04" },
    c2_04: { quem: "eu", texto: "...Quem te contou isso?", proxima: "c2_05" },
    c2_05: { quem: "dentinho", rotulo: "Dentinho", texto: "O tio. Ele contou pra todo mundo. Ele disse que você é a pessoa mais brava que ele já viu jogar. A gente quer ser bravo igual.", proxima: "c2_06" },
    c2_06: { tipo: "narracao", texto: "Ela olha para o dono. O dono finge que está contando moeda.", proxima: "c2_07" },
    c2_07: { tipo: "narracao", texto: "Ela senta com eles. Uma hora inteira. Ensina onde fica a base, onde ficam os inimigos, por que não se anda para a parede. O Juninho morre para a parede duas vezes. Na terceira, ele desvia da parede e grita como se tivesse ganhado a copa do mundo.", proxima: "c2_08" },
    c2_08: { tipo: "narracao", texto: "É bom. É simples. Criança erra e tenta de novo. Ninguém fica parado do outro lado da rua sem saber o que quer. Ela ri de verdade duas vezes. O Pipoca anota as risadas dela numa folha, porque acha que é estratégia.", proxima: "c2_09" },
    c2_09: { tipo: "narracao", texto: "Às três e pouco, a porta de vidro da lan abre com tudo. E entram três meninos que ela conhece muito bem, falando alto, rindo, empurrando um ao outro.", proxima: "c3_01" },

    /* =================== CENA 3 — OS ARRANHÕES =================== */
    c3_01: { tipo: "narracao", transicao: "tempo", legenda: "Cena 3", sprite: "blake", texto: "O Blake primeiro. Com um arranhão comprido na bochecha, do olho até o queixo, e os nós dos dedos da mão direita enrolados numa faixa meio suja. Andando tranquilo, como sempre, mas com o peito um pouco mais estufado que o normal.", proxima: "c3_02" },
    c3_02: { tipo: "narracao", sprite: "victor", texto: "Atrás dele, o Victor, com o pirulito na boca, um corte pequeno em cima da sobrancelha e o cotovelo ralado, vermelho, sem curativo nenhum, como quem quer que todo mundo veja.", proxima: "c3_03" },
    c3_03: { tipo: "narracao", sprite: "ryuji", texto: "E, por último, o Ryuji, com um curativo enorme atravessado no nariz, daqueles de criança, com desenho de dinossauro, e um galo na testa do tamanho de uma ameixa.", proxima: "c3_04" },
    c3_04: { quem: "victor", rotulo: "Victor", texto: "...e aí eu falei “Taijo, meu querido, essa rua tem dono”, e ele veio pra cima, e eu fiz assim, ó, eu abaixei, e ele passou direto e bateu na grade do posto! A grade fez “blém”! Igual sino de igreja!", proxima: "c3_05" },
    c3_05: { quem: "blake", sprite: "blake", texto: "Você abaixou porque escorregou no óleo do posto.", proxima: "c3_06" },
    c3_06: { quem: "victor", rotulo: "Victor", texto: "Eu escorreguei com estilo! É técnica! Escorregar com estilo é uma técnica milenar!", proxima: "c3_07" },
    c3_07: { quem: "blake", texto: "Eu derrubei três. O grandão do Taijo, aquele que fica sempre na frente. Um soco só. Ele sentou no chão e ficou sentado. Depois levantou e foi embora sozinho. Não chamou ninguém.", proxima: "c3_08" },
    c3_08: { tipo: "narracao", texto: "O Blake fala isso com a voz tranquila de sempre, mas ela percebe. Ele está se gabando. O Blake. O Blake que fala três palavras por dia está contando história de briga com detalhe, com movimento de mão, com o queixo levantado.", proxima: "c3_09" },
    c3_09: { quem: "victor", rotulo: "Victor", texto: "Seis contra quatro! E a gente ganhou! A gangue do Taijo saiu correndo pela avenida igual barata quando acende a luz! Eu nunca vi o Taijo correr! Ele corre feio! Ele corre igual pato!", proxima: "c3_10" },
    c3_10: { tipo: "narracao", texto: "E o Victor imita o Taijo correndo. Com os braços para trás, o pescoço esticado, pelo corredor da lan inteira. Os três moleques morrem de rir. O dono da lan grita “ninguém correndo no corredor”.", proxima: "c3_11" },
    c3_11: { quem: "ryuji", sprite: "ryuji", texto: "Eu também ajudei! Eu segurei a porta que tinha no posto! E aí a porta bateu no meu nariz! E aí eu caí! E aí eu fiquei no chão e ninguém me bateu porque acharam que eu já tinha apanhado! Foi uma estratégia! Sem querer!", proxima: "c3_12" },
    c3_12: { tipo: "narracao", sprite: null, texto: "E aí os três olham para o fundo da lan. E veem ela. Sentada no meio de três moleques de dez anos, com o fone no pescoço, olhando para eles.", proxima: "c3_13" },
    c3_13: { tipo: "narracao", texto: "O Victor para no meio da imitação do pato. O Ryuji coloca a mão no curativo de dinossauro, como se pudesse esconder. O Blake abaixa a mão enfaixada, devagar, para trás do corpo.", proxima: "c3_14" },
    c3_14: { quem: "victor", rotulo: "Victor", texto: "...Oi. A gente não sabia que você estava aqui. A gente... a gente veio jogar. Só jogar. Normal.", proxima: "c3_15" },
    c3_15: { tipo: "narracao", texto: "Ela levanta. Vai até eles. Devagar. Para na frente dos três. Olha o arranhão do Blake. O corte do Victor. O galo do Ryuji.", proxima: "c3_16" },
    c3_16: { tipo: "pensamento", texto: "Eu tenho vinte e oito anos por dentro. Eu sei o que uma briga de rua é. Eu sei o que vem depois de uma briga de rua. Vem outra. Sempre vem outra.", proxima: "c3_17" },
    c3_17: { tipo: "pensamento", texto: "E eles estão rindo. Contando como se fosse jogo. Como se ninguém pudesse ter levado uma faca.", proxima: "c3_esc1" },

    // ▶ ESCOLHA 1 — Os arranhões
    c3_esc1: { escolhas: [
      { texto: "A. “Vocês são três idiotas.” E pedir pro dono da lan a caixa de primeiros socorros.", proxima: "c3_1a_1", pontos: { blake: 1, victor: 1, ryuji: 1 }, flags: ["Tres_idiotas"] },
      { texto: "B. “Quantos eram? Tinha faca?” Séria. Sem sorrir.", proxima: "c3_1b_1", pontos: { blake: 2 }, flags: ["Tinha_faca"] },
      { texto: "C. Segurar o queixo do Ryuji e olhar o galo. “Isso aqui você não ganhou de estratégia.”", proxima: "c3_1c_1", pontos: { ryuji: 2 }, flags: ["Galo_Ryuji"] }
    ]},
    c3_1a_1: { quem: "eu", texto: "Vocês são três idiotas.", proxima: "c3_1a_2" },
    c3_1a_2: { tipo: "narracao", texto: "Ela fala sem gritar. Os três ficam parados como cachorro que comeu o sofá. Ela vira para o balcão.", proxima: "c3_1a_3" },
    c3_1a_3: { quem: "eu", texto: "Moço, o senhor tem caixa de primeiros socorros?", proxima: "c3_1a_4" },
    c3_1a_4: { quem: "dono_lan", rotulo: "Dono da lan house", texto: "Tenho. Do lado da caixa de mouse reserva. Que eu comprei por sua causa.", proxima: "c3_18" },
    c3_1b_1: { quem: "eu", texto: "Quantos eram? Tinha faca?", proxima: "c3_1b_2" },
    c3_1b_2: { tipo: "narracao", texto: "O Victor abre a boca para fazer piada. Ela olha para ele. Ele fecha. O Blake responde, sério, pela primeira vez sem o queixo levantado.", proxima: "c3_1b_3" },
    c3_1b_3: { quem: "blake", texto: "Seis. Um tinha um canivete. Não chegou a abrir. Eu segurei o pulso dele antes.", proxima: "c3_1b_4" },
    c3_1b_4: { quem: "eu", texto: "Antes. E se não desse tempo de segurar antes, Blake?", proxima: "c3_1b_5" },
    c3_1b_5: { tipo: "narracao", texto: "O Blake não responde. Os três ficam quietos. Os três moleques da lan também, porque percebem que a brincadeira acabou.", proxima: "c3_18" },
    c3_1c_1: { tipo: "narracao", texto: "Ela segura o queixo do Ryuji com dois dedos, com muito cuidado, e vira a cabeça dele para a luz. O galo está roxo. Ele faz “ai” baixinho.", proxima: "c3_1c_2" },
    c3_1c_2: { quem: "eu", texto: "Isso aqui você não ganhou de estratégia, Ryuji.", proxima: "c3_1c_3" },
    c3_1c_3: { quem: "ryuji", texto: "...Não. Foi a porta. Mas a porta era minha. Então eu me derrotei sozinho. Ainda conta como vitória do time.", proxima: "c3_18" },

    // (todas as opções continuam aqui)
    c3_18: { tipo: "narracao", texto: "Ela senta os três nas cadeiras do fundo, um do lado do outro, como paciente de pronto-socorro. Os três moleques assistem, fascinados. Ela abre a caixa de primeiros socorros do dono da lan.", proxima: "c3_19" },
    c3_19: { tipo: "narracao", texto: "Pega o frasco de antisséptico. Aperta para sair um pouco no algodão. O frasco amassa inteiro na mão dela e o antisséptico espirra para cima, num jato fino, e acerta o Victor bem no meio da testa.", proxima: "c3_20" },
    c3_20: { quem: "victor", rotulo: "Victor", texto: "AI! Arde! Mas eu mereço! Eu mereço! Pode jogar mais!", proxima: "c3_21" },
    c3_21: { quem: "juninho", rotulo: "Juninho", texto: "Ela é brava mesmo...", proxima: "c3_22" },
    c3_22: { tipo: "narracao", texto: "Ela limpa o corte do Victor, que faz careta e fala sem parar sobre o Taijo correndo igual pato. Coloca um curativo. O curativo fica torto. Ele não deixa ela arrumar. Diz que torto é mais bonito.", proxima: "c3_23" },
    c3_23: { tipo: "narracao", texto: "Depois o Ryuji. Ela troca o curativo de dinossauro por um normal. Ele pede para ficar com o de dinossauro. Ela coloca os dois, um em cima do outro. Ele fica feliz.", proxima: "c3_24" },
    c3_24: { tipo: "narracao", sprite: "blake", texto: "Depois o Blake. Ela desenrola a faixa suja da mão dele. Os nós dos dedos estão abertos, vermelhos, inchados. Ela limpa devagar. Ele não faz careta nenhuma. Ele fica olhando para ela enquanto ela limpa.", proxima: "c3_25" },
    c3_25: { quem: "blake", texto: "Foi a primeira vez que a gente ganhou do Taijo. Em dois anos. Por isso que a gente estava... assim.", proxima: "c3_26" },
    c3_26: { quem: "eu", texto: "Eu sei. Eu vi. O Victor imitou um pato pela lan inteira.", proxima: "c3_27" },
    c3_27: { quem: "blake", texto: "Ele vai imitar o pato por um ano.", proxima: "c3_28" },
    c3_28: { tipo: "narracao", texto: "Ela enrola uma faixa nova na mão dele. Bem apertada, mas não demais. Com muito cuidado. É a mão que segurou o pulso do canivete antes de dar tempo de abrir.", proxima: "c3_29" },
    c3_29: { quem: "eu", texto: "E o Kaito?", proxima: "c3_30" },
    c3_30: { tipo: "narracao", texto: "Ela pergunta sem pensar. Os três se olham. O Victor tira o pirulito da boca, e os olhos dele brilham.", proxima: "c3_31" },
    c3_31: { quem: "victor", rotulo: "Victor", texto: "O líder? O líder acabou com o Taijo. O Taijo em pessoa. O Taijo não conseguiu acertar um soco nele. Nenhum. Ele desviava e desviava, e aí, pá. Um só. O Taijo foi pro chão e não levantou mais pra brigar, só pra correr.", proxima: "c3_32" },
    c3_32: { quem: "blake", texto: "Ele não tem um arranhão. Ele nunca tem.", proxima: "c3_33" },
    c3_33: { quem: "ryuji", texto: "Mas ele brigou com uma cara esquisita. Com raiva. O Kaito nunca briga com raiva. Ele briga com cara de tédio. Ontem ele estava com cara de quem estava batendo em outra coisa.", proxima: "c3_34" },
    c3_34: { tipo: "narracao", sprite: null, texto: "Ninguém fala mais nada. Os três olham para ela. Ela olha para a faixa na mão do Blake.", proxima: "c3_35" },
    c3_35: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eles foram ontem sem me chamar. Por causa do braço. O Kaito decidiu. Eu estou bravo. Eu sei que ele está certo. Eu estou bravo mesmo assim. Fala pra eles que eu estou bravo.", proxima: "c3_36" },
    c3_36: { quem: "eu", texto: "O Takeo mandou dizer que está bravo.", proxima: "c3_37" },
    c3_37: { quem: "blake", sprite: "blake", texto: "Ele tirou o gesso quarta. Ele queria ir. O Kaito falou que não. Se ele fosse e o braço quebrasse de novo, a avó dele ia matar o Kaito. A gente tem mais medo da avó do Takeo que do Taijo.", proxima: "c4_01" },

    /* =================== CENA 4 — O KAITO =================== */
    c4_01: { tipo: "narracao", transicao: "tempo", legenda: "Cena 4", sprite: null, texto: "A porta de vidro abre de novo. Devagar, dessa vez. Ninguém empurrando ninguém.", proxima: "c4_02" },
    c4_02: { tipo: "narracao", sprite: "kaito", texto: "O Kaito. Sem um arranhão. Sem um roxo. Sem nada. Como se a briga de ontem tivesse acontecido com outra pessoa. Só os nós dos dedos da mão direita um pouco vermelhos, e a cara de quem não dormiu.", proxima: "c4_03" },
    c4_03: { tipo: "narracao", texto: "Ele para na porta. Vê os três sentados nas cadeiras do fundo, com curativo. Vê ela, de pé, com a caixa de primeiros socorros aberta na mão. Vê o curativo torto do Victor. A faixa nova do Blake. Os dois curativos do Ryuji.", proxima: "c4_04" },
    c4_04: { tipo: "narracao", texto: "Ele fica parado na porta, como quem entrou na sala errada.", proxima: "c4_05" },
    c4_05: { quem: "kaito", texto: "Eu falei pra vocês passarem na farmácia ontem.", proxima: "c4_06" },
    c4_06: { quem: "blake", sprite: "blake", texto: "A gente não passou. Ela fez.", proxima: "c4_07" },
    c4_07: { quem: "victor", rotulo: "Victor", sprite: "victor", texto: "Líder! Eu estava contando do Taijo! Da parte que você desviou três vezes e ele bateu a mão no poste! Conta você, você conta melhor! Não, você conta pior, você não conta nada, deixa que eu conto!", proxima: "c4_08" },
    c4_08: { quem: "kaito", sprite: "kaito", texto: "Para de contar, Victor.", proxima: "c4_09" },
    c4_09: { tipo: "narracao", texto: "Ele fala baixo. O Victor para. O Kaito olha para ela, e ela vê na cara dele que ele não queria que ela soubesse. Que ele não queria que ela visse os arranhões dos amigos, nem ouvisse a parte do poste.", proxima: "c4_10" },
    c4_10: { tipo: "pensamento", texto: "Ele brigou ontem com o Taijo. Ganhou. Sem um arranhão. Com raiva, disse o Ryuji. Batendo em outra coisa.", proxima: "c4_11" },
    c4_11: { tipo: "pensamento", texto: "E hoje ele entra aqui inteiro, e os amigos dele estão cheios de curativo. E eu não sei se a raiva era do Taijo. Ou era de mim. Ou era dele mesmo.", proxima: "c4_12" },
    c4_12: { tipo: "narracao", texto: "Ele abre a boca, olhando para ela. Ela vê ele quase falar com ela.", proxima: "c4_13" },
    c4_13: { tipo: "narracao", texto: "E ele fecha. Ele não fala. Ele só faz que sim para ela, pequeno, uma vez, e desvia os olhos.", proxima: "c4_14" },
    c4_14: { tipo: "pensamento", texto: "Ele não falou comigo. “Só fala comigo quando você se decidir.” Ele está obedecendo. Ele ainda não decidiu.", proxima: "c4_15" },
    c4_15: { tipo: "pensamento", texto: "Ele sabe brigar com seis caras no posto sem levar um arranhão. Mas não sabe falar uma frase comigo.", proxima: "c4_esc2" },

    // ▶ ESCOLHA 2 — O Kaito na lan
    c4_esc2: { escolhas: [
      { texto: "A. Não falar com ele. Voltar a enrolar a faixa do Blake. Ele que venha quando decidir.", proxima: "c4_2a_1", pontos: { blake: 1 }, flags: ["Ignorou_lan"] },
      { texto: "B. Falar com ele, mas sobre os amigos, não sobre ela: “Você sabe ganhar do Taijo. Então sabe decidir. Decide antes da próxima briga.”", proxima: "c4_2b_1", pontos: { kaito: 2 }, flags: ["Pensa_rapido"] },
      { texto: "C. Entregar a caixa de primeiros socorros na mão dele. “Termina você. Eles são seus.”", proxima: "c4_2c_1", pontos: { kaito: 2 }, flags: ["Termina_voce"] }
    ]},
    c4_2a_1: { tipo: "narracao", texto: "Ela não fala com ele. Volta para a faixa do Blake, que já estava pronta, e dá mais uma volta só para ter o que fazer com as mãos. O Kaito fica parado na porta um tempo. Depois vai até o balcão e paga as horas dos três, sem falar nada.", proxima: "c4_21" },
    c4_2b_1: { quem: "eu", texto: "Você sabe ganhar do Taijo, Kaito. Então você sabe decidir. Decide antes da próxima briga. Briga com raiva é briga que alguém sai machucado.", proxima: "c4_2b_2" },
    c4_2b_2: { tipo: "narracao", texto: "Ele levanta os olhos. A frase acerta. Ela vê. Ele faz que sim, devagar, sem responder, porque responder seria falar com ela. E ele ainda não pode.", proxima: "c4_21" },
    c4_2c_1: { quem: "eu", texto: "Termina você. Eles são seus.", proxima: "c4_2c_2" },
    c4_2c_2: { tipo: "narracao", texto: "Ela coloca a caixa de primeiros socorros na mão dele. Ele segura. Os dedos não se encostam. Ele vai até o Ryuji e começa a arrumar o curativo do nariz, que estava ótimo, só para ter o que fazer. O Ryuji deixa. O Ryuji entende.", proxima: "c4_21" },

    // (todas as opções continuam aqui)
    c4_21: { tipo: "narracao", texto: "Ela volta para os três moleques. O Pipoca está com a folha das risadas dela na mão.", proxima: "c4_22" },
    c4_22: { quem: "pipoca", rotulo: "Pipoca", texto: "Ele é o seu namorado?", proxima: "c4_23" },
    c4_23: { tipo: "narracao", texto: "A lan inteira fica em silêncio. O Victor engasga com o pirulito. O Ryuji para de respirar. O Blake olha para o teto. O Kaito, do lado do Ryuji, fica com o curativo parado na mão.", proxima: "c4_24" },
    c4_24: { quem: "eu", texto: "Não, Pipoca. Ele ainda está decidindo o que ele é.", proxima: "c4_25" },
    c4_25: { quem: "pipoca", rotulo: "Pipoca", texto: "Ah. O meu primo também. Ele está decidindo faz três anos. A minha tia diz que ele é lerdo.", proxima: "c4_26" },
    c4_26: { tipo: "narracao", texto: "O Victor cai da cadeira de rir. O Ryuji ri tanto que o curativo de dinossauro solta. O Blake vira de costas para ninguém ver ele rindo. E o Kaito... o Kaito fica vermelho até a orelha, olhando para o curativo na mão dele, sem rir, sem falar nada.", proxima: "c4_27" },
    c4_27: { tipo: "narracao", texto: "Ela volta a ensinar o Juninho a não andar para a parede. Na última partida da tarde, os três moleques ganham. Pela primeira vez na vida. A lan inteira aplaude. Até o Kaito, de longe, encostado no balcão.", proxima: "c4_28" },
    c4_28: { quem: "dono_lan", rotulo: "Dono da lan house", texto: "Ganharam! Estamos quites, menina do torneio. E pode voltar sábado que vem. Eles vão morrer de saudade.", proxima: "c5_01" },

    /* =================== CENA 5 — A LOJA DE LÁMEN =================== */
    c5_01: { tipo: "narracao", cenario: "rua", transicao: "tempo", legenda: "Sábado, 17h30 — Cena 5", sprite: null, texto: "No fim da tarde, ela volta para casa sozinha. Não foi de propósito. Os meninos ficaram na lan. O Kaito foi embora antes, sem falar com ninguém. Ela escolheu o caminho mais longo. O que passa pela rua da loja de lámen.", proxima: "c5_02" },
    c5_02: { tipo: "pensamento", texto: "Só pra ver. Só pra ver se o Ren falou sério.", proxima: "c5_03" },
    c5_03: { tipo: "narracao", texto: "A loja de lámen está aberta. A cortininha de pano na porta, balançando com o vento. O cheiro de caldo saindo pela janela. E, na calçada da frente, onde nas últimas semanas sempre tinha dois ou três meninos sentados no meio-fio, encostados no poste, olhando quem entrava... não tem ninguém.", proxima: "c5_04" },
    c5_04: { tipo: "narracao", texto: "Ninguém. A calçada vazia. Só uma senhora com sacola de feira entrando na loja, sem olhar para trás, sem medo.", proxima: "c5_05" },
    c5_05: { tipo: "narracao", texto: "Pela janela, ela vê o tio do Kaito atrás do balcão. Ele está servindo a senhora. E está sorrindo. Ela nunca viu ele sorrir assim, solto, com o rosto inteiro.", proxima: "c5_06" },
    c5_06: { tipo: "narracao", cenario: "loja-lamen", texto: "Ele levanta os olhos. Vê ela na calçada. E acena, com a concha na mão, chamando ela para entrar.", proxima: "c5_07" },
    c5_07: { tipo: "narracao", texto: "Ela entra. O sino da porta toca. O tio já está colocando um onigiri no balcão para ela antes de ela pedir.", proxima: "c5_08" },
    c5_08: { quem: "tio_kaito", rotulo: "Tio do Kaito", texto: "A cliente pequenininha. Senta, senta. Hoje é por conta da casa. Hoje é dia bom.", proxima: "c5_09" },
    c5_09: { quem: "eu", texto: "Dia bom?", proxima: "c5_10" },
    c5_10: { quem: "tio_kaito", rotulo: "Tio do Kaito", texto: "Os meninos da porta. Os que ficavam ali sentados, olhando feio pros clientes. Hoje não vieram. Ontem também não. Ninguém sabe por quê. Eu não pergunto. Eu só fiz caldo dobrado.", proxima: "c5_11" },
    c5_11: { quem: "tio_kaito", rotulo: "Tio do Kaito", texto: "Tive mais cliente hoje do que no mês inteiro. A senhora do três já voltou duas vezes. Disse que estava com medo de vir.", proxima: "c5_12" },
    c5_12: { tipo: "pensamento", texto: "“Os meus param. A partir de hoje.” Ele falou sério.", proxima: "c5_13" },
    c5_13: { tipo: "narracao", texto: "Ela come o onigiri devagar. O tio fala do caldo, do preço do alho, do sobrinho que anda esquisito e não come direito. Ela não fala nada do sobrinho. Só ouve. Na saída, o tio coloca mais dois onigiri num saquinho para ela levar.", proxima: "c5_14" },
    c5_14: { quem: "tio_kaito", rotulo: "Tio do Kaito", texto: "Um pra você. Um pra quem você quiser. Você sempre tem cara de quem conhece alguém que não comeu.", proxima: "c5_15" },
    c5_15: { tipo: "narracao", cenario: "rua", sprite: null, texto: "Ela sai. O sino toca. E, do outro lado da rua, sentado no muro baixo de uma casa abandonada, de costas para o sol, com as mãos nos bolsos, ela vê.", proxima: "c5_16" },
    c5_16: { tipo: "narracao", texto: "O Ren. Olhando para a loja. Para a calçada vazia. Para ela saindo com o saquinho de onigiri.", proxima: "c5_17" },
    c5_17: { tipo: "narracao", texto: "Ela atravessa a rua. Ele não levanta do muro. Quando ela chega perto, ela vê. O canto da boca dele está cortado, inchado, com uma crosta escura. E tem uma marca vermelha na bochecha, do lado esquerdo, do formato de uma mão aberta.", proxima: "c5_18" },
    c5_18: { quem: "eu", texto: "O que aconteceu com a sua boca?", proxima: "c5_19" },
    c5_19: { quem: "ren", rotulo: "Ren", texto: "Nada.", proxima: "c5_20" },
    c5_20: { quem: "eu", texto: "Isso não é nada, Ren. Isso é uma mão.", proxima: "c5_21" },
    c5_21: { tipo: "narracao", texto: "Ele olha para a loja. A cortininha balançando. O tio lá dentro, sorrindo para mais um cliente que entra.", proxima: "c5_22" },
    c5_22: { quem: "ren", rotulo: "Ren", texto: "Custou um pouco.", proxima: "c5_23" },
    c5_23: { tipo: "narracao", texto: "Ele não fala de quem é a mão. Ele não precisa. Ela lembra do “o rei, não”. Ela lembra de “a ordem não é minha”. E fica com o estômago gelado.", proxima: "c5_24" },
    c5_24: { quem: "ren", rotulo: "Ren", texto: "Valeu. Olha.", proxima: "c5_25" },
    c5_25: { tipo: "narracao", texto: "Ele faz um gesto pequeno com o queixo, na direção da loja. Da calçada vazia. Do tio sorrindo. Da senhora do três saindo com uma sacola de marmita.", proxima: "c5_26" },
    c5_26: { quem: "ren", rotulo: "Ren", texto: "Ele sorri desse jeito? Eu nunca tinha visto.", proxima: "c5_27" },
    c5_27: { quem: "eu", texto: "Eu também não.", proxima: "c5_esc3" },

    // ▶ ESCOLHA 3 — O Ren no muro
    c5_esc3: { escolhas: [
      { texto: "A. Abrir o saquinho e dar um dos onigiris pra ele. “O tio disse que é pra quem não comeu.”", proxima: "c5_3a_1", pontos: {}, flags: ["Onigiri_Ren"] },
      { texto: "B. Sentar no muro do lado dele. Sem falar nada.", proxima: "c5_3b_1", pontos: {}, flags: ["Sentou_muro_Ren"] },
      { texto: "C. “Quem fez isso com você, Ren?”", proxima: "c5_3c_1", pontos: {}, flags: ["Quem_fez_Ren"] }
    ]},
    c5_3a_1: { tipo: "narracao", texto: "Ela abre o saquinho. Tira um onigiri. Estende para ele.", proxima: "c5_3a_2" },
    c5_3a_2: { quem: "eu", texto: "O tio disse que é pra quem não comeu. Você tem cara de quem não comeu.", proxima: "c5_3a_3" },
    c5_3a_3: { tipo: "narracao", texto: "Ele olha para o onigiri. Para a loja. Para ela. Ele não pega na hora. Ela continua com a mão estendida. Ele pega. Segura com as duas mãos, como quem segura uma coisa que pode quebrar.", proxima: "c5_3a_4" },
    c5_3a_4: { quem: "ren", rotulo: "Ren", texto: "...Do tio dele.", proxima: "c5_3a_5" },
    c5_3a_5: { quem: "eu", texto: "Do tio dele. Por causa de você. Come.", proxima: "c5_3a_6" },
    c5_3a_6: { tipo: "narracao", texto: "Ele dá uma mordida. Do lado da boca que não está cortado. Mastiga devagar. E fica olhando para a loja enquanto come, sem falar nada, com uma cara que ela não sabe nomear.", proxima: "c5_28" },
    c5_3b_1: { tipo: "narracao", texto: "Ela senta no muro baixo, do lado dele. A um braço de distância. Ele não se mexe. Os dois ficam olhando a loja, a cortininha, a calçada vazia, o sol baixando por trás das casas.", proxima: "c5_3b_2" },
    c5_3b_2: { tipo: "narracao", texto: "Ninguém fala. Dez minutos. O tio aparece na janela uma vez, olha para o muro, vê os dois sentados. Não reconhece o menino. Acena para ela. Ela acena de volta. O Ren não acena. Mas abaixa a cabeça, pequeno, como quem cumprimenta.", proxima: "c5_28" },
    c5_3c_1: { quem: "eu", texto: "Quem fez isso com você, Ren?", proxima: "c5_3c_2" },
    c5_3c_2: { tipo: "narracao", texto: "Ele não responde. Ele tira a mão do bolso, devagar, e passa o polegar no canto da boca, em cima do corte, como quem confere se ainda está lá.", proxima: "c5_3c_3" },
    c5_3c_3: { quem: "ren", rotulo: "Ren", texto: "Você pediu uma coisa. Eu escolhi fazer. Isso aqui é a parte da escolha que vem junto.", proxima: "c5_3c_4" },
    c5_3c_4: { quem: "ren", rotulo: "Ren", texto: "Não pergunta mais. Por favor.", proxima: "c5_3c_5" },
    c5_3c_5: { tipo: "narracao", texto: "“Por favor.” O Ren falando “por favor”. Ela fecha a boca. Não pergunta mais.", proxima: "c5_28" },

    // (todas as opções continuam aqui)
    c5_28: { tipo: "pensamento", texto: "Ele levou uma mão na cara por causa de uma loja de lámen que nem é dele. Do tio de um menino que ele odeia. Porque eu pedi.", proxima: "c5_29" },
    c5_29: { tipo: "pensamento", texto: "E o Kaito ganhou do Taijo sem um arranhão. E ainda não sabe me dizer uma frase.", proxima: "c5_30" },
    c5_30: { tipo: "pensamento", texto: "Não. Não compara. Eu falei que não ia comparar.", proxima: "c5_31" },
    c5_31: { tipo: "narracao", texto: "O Ren levanta do muro. Bate a poeira. Olha para ela uma última vez.", proxima: "c5_32" },
    c5_32: { quem: "ren", rotulo: "Ren", texto: "Não conta pra ele. Que fui eu.", proxima: "c5_33" },
    c5_33: { quem: "eu", texto: "Por quê?", proxima: "c5_34" },
    c5_34: { quem: "ren", rotulo: "Ren", texto: "Porque ele vai achar que eu quero alguma coisa em troca.", proxima: "c5_35" },
    c5_35: { quem: "eu", texto: "E você quer?", proxima: "c5_36" },
    c5_36: { tipo: "narracao", texto: "Ele fica parado. O sol está atrás dele, e ela não consegue ver direito a cara dele. Só o contorno.", proxima: "c5_37" },
    c5_37: { quem: "ren", rotulo: "Ren", texto: "Eu queria que aquele senhor sorrisse. Ele sorriu. Já tenho o que eu queria.", proxima: "c5_38" },
    c5_38: { tipo: "narracao", texto: "E vai embora pela rua, com as mãos nos bolsos, sem olhar para trás. Ela fica parada na calçada, com o saquinho de onigiri na mão, olhando ele ir até virar a esquina.", proxima: "c5_39" },
    c5_39: { tipo: "pensamento", texto: "Eu não sei se ele mentiu. Eu não sei se é só isso que ele quer. Mas o tio sorriu. Isso é verdade. Isso eu vi.", proxima: "c6_01" },

    /* =================== CENA 6 — A FESTA DO PIJAMA =================== */
    c6_01: { tipo: "narracao", cenario: "quarto-sn", transicao: "tempo", legenda: "Sábado, 18h40 — Cena 6", sprite: null, texto: "Em casa, ela fica cinco minutos parada no meio do quarto, com o saquinho de onigiri vazio na mão, olhando para a parede. Depois pega o celular rachado e manda no grupo das meninas uma mensagem só.", proxima: "c6_02" },
    c6_02: { quem: "mensagem", rotulo: "Mensagem — SN (grupo das meninas)", texto: "Eu não quero ficar em casa hoje.", proxima: "c6_03" },
    c6_03: { quem: "mensagem", rotulo: "Mensagem — Mio", texto: "OS MEUS PAIS FORAM PRO CASAMENTO DA PRIMA NO INTERIOR. VOLTAM AMANHÃ À TARDE. FESTA DO PIJAMA. AQUI. SÓ NÓS TRÊS. TRAZ TRAVESSEIRO. NÃO TRAZ HOMEM.", proxima: "c6_04" },
    c6_04: { quem: "mensagem", rotulo: "Mensagem — Hana", texto: "Eu levo brigadeiro de panela. E a minha escova de dente.", proxima: "c6_05" },
    c6_05: { quem: "mensagem", rotulo: "Mensagem — Mio", texto: "REINA?", proxima: "c6_06" },
    c6_06: { quem: "mensagem", rotulo: "Mensagem — Reina", texto: "Tive que sair com a minha avó. Eu vou chorar de inveja de vocês a noite inteira. Não façam nada que eu faria.", proxima: "c6_07" },
    c6_07: { tipo: "narracao", texto: "A mãe dela deixa na hora. Ela olha para a filha, para a cara da filha, e só fala: “Vai. Leva o casaco. E me manda mensagem quando chegar.” E coloca um pacote de biscoito na mochila dela, como quem coloca um curativo.", proxima: "c6_08" },
    c6_08: { tipo: "narracao", roupa: "pijama", cenario: "quarto-mio-noite", transicao: "tempo", legenda: "Casa da Mio, 19h30", sprite: "mio", texto: "A casa da Mio é pequena, barulhenta, com foto de família em todas as paredes e um gato gordo que odeia todo mundo. O quarto dela tem luzinha pisca-pisca no teto, pôster de grupo de K-pop atrás da porta e três colchões já arrumados no chão, um do lado do outro, com cobertor de oncinha.", proxima: "c6_09" },
    c6_09: { quem: "mio", texto: "Regras da festa. Um: proibido falar de menino. Dois: proibido olhar o celular pra ver se algum menino mandou mensagem. Três: se alguém quebrar a regra um ou a regra dois, paga uma prenda. Quatro: eu sou a juíza.", proxima: "c6_10" },
    c6_10: { quem: "hana", sprite: "hana", texto: "Quem vai quebrar primeiro vai ser você.", proxima: "c6_11" },
    c6_11: { quem: "mio", sprite: "mio", texto: "Eu sou a juíza. A juíza não quebra regra. A juíza aplica.", proxima: "c6_12" },
    c6_12: { tipo: "narracao", sprite: null, texto: "Elas comem brigadeiro de colher, direto da panela. Pintam a unha da Hana de três cores diferentes porque ninguém concorda. Fazem máscara de argila verde e tiram foto com cara de zumbi. A Mio quebra a regra um em onze minutos (“o Blake falou que…”) e paga a prenda: imitar o gato. O gato, ofendido, sai do quarto.", proxima: "c6_13" },
    c6_13: { tipo: "pensamento", texto: "Faz uma semana que eu não rio assim. Com a barriga. Até doer.", proxima: "c6_14" },
    c6_14: { tipo: "narracao", efeito: "tremor", texto: "E aí, às nove e pouco, o céu desaba. Um trovão tão alto que a luzinha pisca-pisca apaga e acende. E a chuva vem de uma vez, grossa, barulhenta, batendo na janela como se quisesse entrar.", proxima: "c6_15" },
    c6_15: { tipo: "narracao", texto: "As três vão até a janela. A rua inteira virou rio. A água corre pelo meio-fio, a luz do poste fica amarela e embaçada, e não tem ninguém na rua. Ninguém. Só chuva.", proxima: "c6_16" },
    c6_16: { tipo: "pensamento", texto: "A última vez que eu vi uma chuva assim, eu estava embaixo de uma marquise, vendo o meu capacete ir embora na cabeça de outra.", proxima: "c6_17" },
    c6_17: { tipo: "pensamento", texto: "Não. Essa chuva não é dele. Essa chuva é minha.", proxima: "c6_18" },
    c6_18: { quem: "eu", texto: "Mio. Liga a caixinha de som. Coloca All The Things She Said.", proxima: "c6_19" },
    c6_19: { quem: "mio", sprite: "mio", texto: "...Por quê?", proxima: "c6_20" },
    c6_20: { quem: "eu", texto: "Porque a gente vai lá fora. Agora. Na chuva. Cantar e dançar. Igual em clipe.", proxima: "c6_21" },
    c6_21: { tipo: "narracao", texto: "Silêncio de dois segundos. A Hana olha para a chuva. A Mio olha para a Hana. E a Mio grita tão alto que o gato, no corredor, pula.", proxima: "c6_22" },
    c6_22: { quem: "mio", texto: "EU VOU GRAVAR. Isso aqui é história. Eu vou colocar no privado, só pra gente. Pra quando a gente tiver quarenta anos e precisar lembrar que já foi feliz.", proxima: "c6_esc4" },

    // ▶ ESCOLHA 4 — A chuva
    c6_esc4: { escolhas: [
      { texto: "A. Sair primeiro, descalça, correndo, sem esperar a música começar.", proxima: "c6_4a_1", pontos: {}, flags: ["Saiu_primeiro"] },
      { texto: "B. Puxar a Hana pela mão. “Você canta. Eu danço. A Mio grava.”", proxima: "c6_4b_1", pontos: {}, flags: ["Hana_canta_chuva"] },
      { texto: "C. “Se a gente pegar gripe, a culpa é minha. Vamos.”", proxima: "c6_4c_1", pontos: {}, flags: ["Culpa_gripe"] }
    ]},
    c6_4a_1: { tipo: "narracao", texto: "Ela sai primeiro. Descalça, de pijama, correndo pelo corredor, abrindo a porta da frente, e a chuva acerta ela inteira de uma vez, gelada, e ela grita, e o grito vira risada.", proxima: "c6_23" },
    c6_4b_1: { quem: "eu", texto: "Você canta. Eu danço. A Mio grava.", proxima: "c6_4b_2" },
    c6_4b_2: { tipo: "narracao", texto: "A Hana fica vermelha. Mas segura a mão dela de volta. E vai.", proxima: "c6_23" },
    c6_4c_1: { quem: "eu", texto: "Se a gente pegar gripe, a culpa é minha. Vamos.", proxima: "c6_4c_2" },
    c6_4c_2: { quem: "mio", texto: "Culpa assinada. Testemunha: o gato.", proxima: "c6_23" },
    c6_23: { tipo: "narracao", cenario: "mioruachuva", transicao: "tempo", legenda: "Na chuva — Cena 7", sprite: null, texto: "A caixinha de som fica na varanda, embaixo do toldo, no volume máximo. O celular da Mio, num pote de sorvete virado de cabeça para baixo, em cima do muro, gravando. E elas três no meio da rua alagada, de pijama, de pé no chão, com a água batendo no tornozelo.", proxima: "c6_24" },
    c6_24: { tipo: "narracao", texto: "A música começa. E alguma coisa nelas solta. A SN dança como se a rua fosse um palco e a chuva fosse a plateia. A Mio rodopia de braço aberto e escorrega e cai sentada numa poça e continua dançando sentada. E a Hana, no refrão, abre a boca e canta.", proxima: "c6_25" },
    c6_25: { tipo: "narracao", texto: "A voz dela no meio da chuva. Limpa. Forte. Por cima do trovão. A SN para de dançar um segundo só para ouvir. E as três gritam o refrão juntas, desafinadas, de olho fechado, com a chuva entrando na boca, rindo tanto que no final ninguém consegue mais cantar.", proxima: "c6_26" },
    c6_26: { tipo: "narracao", texto: "No último refrão, a SN pula, e cai com os dois pés numa poça, e a água sobe tão alto que acerta o pote de sorvete em cima do muro. O celular continua gravando. Pela tela molhada, as três parecem pintura.", proxima: "c6_27" },
    c6_27: { tipo: "narracao", texto: "Uma senhora abre a janela da casa da frente. Elas param, congeladas, esperando a bronca. A senhora olha, ri, e grita: “De novo! Essa eu conheço!”", proxima: "c6_28" },
    c6_28: { tipo: "narracao", texto: "Elas fazem de novo.", proxima: "c7_01" },

    /* =================== CENA 8 — PRIVADO =================== */
    c7_01: { tipo: "narracao", cenario: "quarto-mio-noite", transicao: "tempo", legenda: "Casa da Mio, 22h — Cena 8", sprite: "mio", texto: "Dentro de casa, enroladas em toalha, com o cabelo pingando no chão do quarto, elas assistem o vídeo no celular da Mio. Três vezes seguidas. Na terceira, a Hana esconde a cara no travesseiro quando chega a parte em que ela canta.", proxima: "c7_02" },
    c7_02: { quem: "mio", texto: "Ficou PERFEITO. A luz do poste. A poça. A senhora da janela. Eu vou postar. No privado. Só a gente e os melhores amigos.", proxima: "c7_03" },
    c7_03: { tipo: "narracao", texto: "Ela digita a legenda (“3 malucas e uma tempestade ⛈️”), escolhe a capa, aperta postar. E vai buscar mais brigadeiro na cozinha. A SN pega o celular dela da cama, para ver de novo. E vê o cadeado.", proxima: "c7_04" },
    c7_04: { tipo: "narracao", texto: "Não tem cadeado.", proxima: "c7_05" },
    c7_05: { quem: "eu", texto: "Mio.", proxima: "c7_06" },
    c7_06: { quem: "mio", texto: "Hm? (de boca cheia)", proxima: "c7_07" },
    c7_07: { quem: "eu", texto: "Tá público.", proxima: "c7_08" },
    c7_08: { tipo: "narracao", texto: "A Mio para no meio do quarto com a colher na boca. Pega o celular. Olha. O vídeo está no ar faz quatro minutos. Público. Quarenta e dois comentários. Mil e duzentas visualizações.", proxima: "c7_09" },
    c7_09: { quem: "mio", texto: "...O botão. Eu apertei o botão errado. Os dois botões são da mesma cor. QUEM FAZ DOIS BOTÕES DA MESMA COR?", proxima: "c7_10" },
    c7_10: { quem: "hana", sprite: "hana", texto: "Apaga. Agora. Mio. Apaga.", proxima: "c7_11" },
    c7_11: { tipo: "narracao", sprite: null, texto: "A Mio abre os comentários para apagar. E para. As três param. Porque os comentários não são o que elas esperavam.", proxima: "c7_12" },
    c7_12: { quem: "mensagem", rotulo: "Comentários", texto: "“A VOZ DA DE CABELO PRETO???” · “isso é melhor que muito clipe” · “a do meio dança demais” · “a que caiu na poça e continuou é a minha pessoa favorita do mundo” · “a senhora da janela merece um prêmio” · “quem são elas”", proxima: "c7_13" },
    c7_13: { tipo: "narracao", texto: "Três mil visualizações. pessoas da escola. Gente que nunca viu elas na vida. Alguém de outra cidade. Elas ficam olhando o número subir em silêncio, enroladas na toalha, sem conseguir decidir se é a melhor ou a pior coisa que já aconteceu.", proxima: "c7_14" },
    c7_14: { quem: "hana", texto: "...Falaram da minha voz.", proxima: "c7_15" },
    c7_15: { tipo: "narracao", texto: "Ela fala baixinho, olhando a tela, com uma cara que a SN nunca viu nela. A Mio abaixa o dedo do botão de apagar.", proxima: "c7_16" },
    c7_16: { quem: "mio", texto: "Eu não vou apagar. Desculpa. Eu não vou. A Hana está com essa cara. Eu não apago essa cara.", proxima: "c7_17" },
    c7_17: { tipo: "narracao", texto: "O celular da SN vibra na cama. O grupo dos meninos. Ela não devia olhar, é a regra dois. Ela olha.", proxima: "c7_18" },
    c7_18: { quem: "mensagem", rotulo: "Mensagem — Blake (grupo dos meninos)", texto: "[vídeo] @Kaito olha isso.", proxima: "c7_19" },
    c7_19: { quem: "mensagem", rotulo: "Mensagem — Ryuji (grupo dos meninos)", texto: "AS MENINAS ESTÃO NA CHUVA DE PIJAMA E ESTÃO MAIS FELIZES QUE A GENTE. EU ASSISTI ONZE VEZES. A MIO CAIU NA POÇA. EU CHOREI.", proxima: "c7_20" },
    c7_20: { quem: "mensagem", rotulo: "Mensagem — Victor (grupo dos meninos)", texto: "a senhora da janela é minha tia avó. eu vou mostrar pra ela. ela vai ficar famosa", proxima: "c7_21" },
    c7_21: { quem: "mensagem", rotulo: "Mensagem — Takeo (grupo dos meninos)", texto: "Elas vão pegar gripe. Alguém fala pra elas tomarem banho quente.", proxima: "c7_22" },
    c7_22: { tipo: "narracao", texto: "O Kaito não responde. Mas o “visualizado por Kaito” aparece embaixo do vídeo do Blake. E fica lá.", proxima: "c7_23" },
    c7_23: { quem: "mio", sprite: "mio", texto: "REGRA DOIS. Você olhou o celular. Eu vi. PRENDA.", proxima: "c7_24" },
    c7_24: { quem: "eu", texto: "Que prenda?", proxima: "c7_25" },
    c7_25: { tipo: "narracao", texto: "A Mio sorri. Uma cara de quem teve uma ideia péssima. Ela some no corredor e volta com uma sacola de mercado, que tilinta.", proxima: "c8_01" },

    /* =================== CENA 9 — ESQUECER OS GAROTOS =================== */
    c8_01: { tipo: "narracao", transicao: "tempo", legenda: "Casa da Mio, 23h — Cena 9", sprite: "mio", texto: "Dentro da sacola: seis garrafinhas de ice de limão, do estoque que o irmão mais velho da Mio esconde atrás das latas de tinta da área de serviço, e uma garrafa verde de soju que a tia trouxe de viagem e ninguém nunca abriu.", proxima: "c8_02" },
    c8_02: { quem: "mio", texto: "Proposta. Hoje a gente esquece os garotos. Todos. Os que existem e os que vão existir. Brinde ao esquecimento.", proxima: "c8_03" },
    c8_03: { quem: "hana", sprite: "hana", texto: "Mio. A gente tem dezesseis anos.", proxima: "c8_04" },
    c8_04: { quem: "mio", sprite: "mio", texto: "E é só uma vez. E é em casa. E ninguém vai dirigir. E o meu irmão não conta as garrafinhas, ele é burro.", proxima: "c8_05" },
    c8_05: { tipo: "pensamento", texto: "Eu tenho vinte e oito anos por dentro. Eu já bebi muito mais do que isso. Isso é ice. Isso é refrigerante com vergonha.", proxima: "c8_06" },
    c8_06: { tipo: "pensamento", texto: "O que eu esqueci é que o meu corpo tem dezesseis anos. E o meu corpo nunca bebeu nada.", proxima: "c8_esc5" },

    // ▶ ESCOLHA 5 — O brinde
    c8_esc5: { escolhas: [
      { texto: "A. Pegar uma garrafinha. “Ao esquecimento.”", proxima: "c8_5a_1", pontos: {}, flags: ["Brinde_esquecimento"] },
      { texto: "B. Pegar duas. Uma em cada mão. “Um brinde pra cada idiota.”", proxima: "c8_5b_1", pontos: {}, flags: ["Duas_maos"] },
      { texto: "C. “Eu cuido de vocês. Uma só.” (Não vai ser uma só.)", proxima: "c8_5c_1", pontos: {}, flags: ["Uma_so"] }
    ]},
    c8_5a_1: { quem: "eu", texto: "Ao esquecimento.", proxima: "c8_07" },
    c8_5b_1: { quem: "eu", texto: "Um brinde pra cada idiota. Essa é do capacete. Essa é do suco de pêssego.", proxima: "c8_07" },
    c8_5c_1: { quem: "eu", texto: "Eu cuido de vocês. Uma só.", proxima: "c8_5c_2" },
    c8_5c_2: { tipo: "narracao", texto: "Não vai ser uma só.", proxima: "c8_07" },
    c8_07: { tipo: "narracao", sprite: null, texto: "Ela abre a garrafinha com o polegar. Não a tampa. A garrafinha. O gargalo inteiro sai na mão dela, com a tampa ainda presa. A Mio e a Hana olham para o gargalo. Para ela.", proxima: "c8_08" },
    c8_08: { quem: "eu", texto: "...Vidro de licitação.", proxima: "c8_09" },
    c8_09: { tipo: "narracao", texto: "As duas caem na gargalhada. E aí começa.", proxima: "c8_10" },
    c8_10: { tipo: "narracao", texto: "A primeira desce doce, gelada, fácil. A segunda, mais fácil. A SN vira a terceira de uma vez, sem respirar, e a Mio aplaude. Ela vira a quarta. A Hana para na primeira, que segura pela metade a noite inteira, olhando as duas com o olho cada vez mais preocupado.", proxima: "c8_11" },
    c8_11: { tipo: "narracao", texto: "Em vinte minutos, o quarto está girando um pouco. Em quarenta, a SN está deitada no colchão de oncinha, olhando para a luzinha pisca-pisca, rindo de uma coisa que ninguém falou.", proxima: "c8_12" },
    c8_12: { quem: "eu", texto: "Mio. A luzinha está piscando em código Morse. Ela está dizendo “Kaito é um bunda mole”.", proxima: "c8_13" },
    c8_13: { quem: "mio", sprite: "mio", texto: "REGRA UM! Você falou de menino! PRENDA! A prenda é... a prenda é abrir o soju!", proxima: "c8_14" },
    c8_14: { quem: "hana", sprite: "hana", texto: "Não. A prenda é beber água. Toma. Água.", proxima: "c8_15" },
    c8_15: { tipo: "narracao", sprite: null, texto: "Ela bebe a água. E abre o soju. As duas coisas, na mesma ordem, em dez segundos.", proxima: "c8_16" },
    c8_16: { tipo: "narracao", texto: "Lá pelas onze e meia, a Mio pega o celular para ver quantas visualizações o vídeo tem. Vinte e oito mil. Ela grita. Joga o celular para cima, pega no ar, e aperta alguma coisa no meio da comemoração. E coloca o celular de pé, encostado na garrafa de soju, na frente dos colchões, virado para elas.", proxima: "c8_17" },
    c8_17: { tipo: "narracao", efeito: "eco", texto: "No canto da tela, pequeno, vermelho, um botão que ninguém vê: AO VIVO.", proxima: "c9_01" },

    /* =================== CENA 10 — AO VIVO =================== */
    c9_01: { tipo: "narracao", transicao: "tempo", legenda: "Ao vivo — 23h41 — Cena 10", sprite: null, texto: "Quatro espectadores. Depois doze. Depois cento e vinte. Ninguém olha para o celular. Ninguém lê os comentários subindo. Elas estão ocupadas demais sendo felizes, bêbadas e barulhentas.", proxima: "c9_02" },
    c9_02: { quem: "eu", texto: "Eu quero cantar. Eu quero cantar uma música de sofrência. Uma das brabas. Mio. Coloca “Infiel”.", proxima: "c9_03" },
    c9_03: { quem: "mio", sprite: "mio", texto: "Da Marília? Você vai sofrer? Você vai sofrer de verdade? EU AMO.", proxima: "c9_04" },
    c9_04: { tipo: "narracao", sprite: null, texto: "A Mio coloca. E a SN levanta do colchão. Sobe em cima da cama da Mio, de pé, com a garrafa de soju vazia como microfone, o cabelo ainda molhado da chuva, o pijama de pinguim.", proxima: "c9_05" },
    c9_05: { tipo: "narracao", texto: "E canta.", proxima: "c9_06" },
    c9_06: { tipo: "narracao", texto: "Bem. Bem demais. Do jeito que só canta sofrência quem tem vinte e oito anos por dentro e já sofreu de verdade, com voz rasgada, de olho fechado, com a mão no peito, apontando para o teto nas partes mais tristes, virando o rosto devagar como cantora de bar às três da manhã. A Hana para de rir. A Mio para de rir. As duas ficam de boca aberta.", proxima: "c9_07" },
    c9_07: { quem: "mensagem", rotulo: "Comentários da live (que ninguém está lendo)", texto: "“MEU DEUS” · “ela tá cantando melhor que a original” · “quem machucou ela” · “alguém dá um contrato pra essa menina” · “eu tô chorando no ônibus” · “é a do vídeo da chuva???”", proxima: "c9_08" },
    c9_08: { tipo: "narracao", texto: "Quando acaba, ela não para. Ela emenda outra. “Supera.” E depois “Evidências”, e nessa a Mio e a Hana cantam junto, gritando, abraçadas, as três em cima da cama, que range como quem pede socorro.", proxima: "c9_09" },
    c9_09: { quem: "eu", texto: "Sabe o que é pior? Sabe o que é o pior de tudo? Ele nem canta. Ele subiu no palco e NÃO CANTOU. Ficou parado. Igual um poste. Um poste com capacete.", proxima: "c9_10" },
    c9_10: { quem: "mio", texto: "REGRA UM—", proxima: "c9_11" },
    c9_11: { quem: "eu", texto: "EU NÃO LIGO PRA REGRA UM. Kaito, seu bunda mole. Seu bunda mole de jaqueta. Você me deu o MEU capacete pra outra na CHUVA. Quem faz isso? Quem? Um babaca. Um babaca de moto.", proxima: "c9_12" },
    c9_12: { quem: "mensagem", rotulo: "Comentários da live", texto: "“KAITO???” · “o kaito do bloco c???” · “CAPACETE?” · “EU SEI QUEM É” · “alguém chama ele” · “#capacetevermelho”", proxima: "c9_13" },
    c9_13: { quem: "eu", texto: "E o suco de pêssego. Ela leva suco de pêssego e ele BEBE. Com o canudinho que ela COLOCOU. Eu nunca coloquei canudinho no suco de ninguém. Eu tenho dignidade. Eu tenho força. Eu entorto PORTÃO.", proxima: "c9_14" },
    c9_14: { quem: "hana", sprite: "hana", texto: "Você entorta o quê?", proxima: "c9_15" },
    c9_15: { quem: "eu", texto: "...Coração. Eu entorto coração. É uma metáfora. Me dá mais soju.", proxima: "c9_16" },
    c9_16: { quem: "hana", texto: "Acabou o soju. Você bebeu o soju. Inteiro. Bebe água.", proxima: "c9_17" },
    c9_17: { tipo: "narracao", sprite: null, texto: "Ela bebe a água da garrafa da Hana inteira, de uma vez, igual bebeu o resto. E deita de costas na cama, de braços abertos, olhando a luzinha.", proxima: "c9_18" },
    c9_18: { quem: "eu", texto: "Pergunta séria. Seríssima. Qual foi a coisa mais vergonhosa que vocês já fizeram na vida?", proxima: "c9_19" },
    c9_19: { tipo: "narracao", sprite: "mio", texto: "A Mio fica vermelha até a orelha. Ela abraça o travesseiro.", proxima: "c9_20" },
    c9_20: { quem: "mio", texto: "Sexto ano. Eu chamei a professora de “mãe”. Na frente da sala inteira. E, em vez de parar, eu continuei a frase. “Mãe, posso ir no banheiro?” Ela deixou. Eu fui. Eu fiquei no banheiro vinte minutos.", proxima: "c9_21" },
    c9_21: { quem: "eu", texto: "Vinte minutos?", proxima: "c9_22" },
    c9_22: { quem: "mio", texto: "Eu estava esperando a vergonha ir embora. Ela não foi. Ela está aqui até hoje.", proxima: "c9_23" },
    c9_23: { quem: "mensagem", rotulo: "Comentários da live", texto: "“KKKKKKKKKK MÃE” · “eu já fiz isso” · “todo mundo já fez isso” · “a vergonha nunca vai embora mio”", proxima: "c9_24" },
    c9_24: { tipo: "narracao", sprite: "hana", texto: "A Hana demora. Olha para o teto. E, pela primeira vez na noite, ri de vergonha.", proxima: "c9_25" },
    c9_25: { quem: "hana", texto: "No aniversário do meu tio, ano passado, teve karaokê. Eu cantei uma música inteira. Cinco minutos. De olho fechado. Com a mão no peito. E o microfone estava desligado. Desde o começo. E ninguém teve coragem de me avisar. Eles bateram palma no final.", proxima: "c9_26" },
    c9_26: { tipo: "narracao", sprite: null, texto: "A Mio rola no colchão de tanto rir. A SN ri tanto que bate a cabeça na parede, e a parede faz um barulho que não devia fazer, e ninguém percebe.", proxima: "c9_27" },
    c9_27: { quem: "mio", sprite: "mio", texto: "E VOCÊ?", proxima: "c9_28" },
    c9_28: { quem: "eu", texto: "Eu? A mais vergonhosa ainda não aconteceu. Eu sinto. Eu sinto no meu fígado. Ela vai acontecer hoje.", proxima: "c9_29" },
    c9_29: { tipo: "narracao", texto: "E aí a voz dela quebra. No meio da risada. Sem aviso. Ela fica deitada, olhando a luzinha, e a lágrima escorre pelo canto do olho até a orelha, quente, e ela nem tenta parar.", proxima: "c9_30" },
    c9_30: { quem: "eu", texto: "Ele era a primeira pessoa que eu via todo dia. Sete horas. Todo dia. E ele me deixou na chuva. Eu confiei nele. E ele não sabe dizer não pra ninguém. Só pra mim ele sabe.", proxima: "c9_31" },
    c9_31: { tipo: "narracao", texto: "A Mio para de rir. A Hana deita do lado dela, no colchão de oncinha, e segura a mão dela. A Mio deita do outro lado. As três ficam ali, deitadas, olhando a luzinha piscar, em silêncio. E o celular encostado na garrafa vazia continua mostrando tudo para mil e oitocentas pessoas.", proxima: "c9_32" },
    c9_32: { quem: "mensagem", rotulo: "Comentários da live", texto: "“gente eu não tô bem” · “abraça ela” · “alguém avisa que tá ao vivo” · “MIO A LIVE TÁ LIGADA” · “Reina: MIO DESLIGA ISSO AGORA” · “Takeo: bebe água por favor”", proxima: "c10_01" },

    /* =================== CENA 11 — A CAMPAINHA =================== */
    c10_01: { tipo: "narracao", cenario: "frente-lamen-noite", roupa: "fora", transicao: "tempo", legenda: "Do outro lado do bairro, 23h50 — Cena 11", sprite: "blake", texto: "Do outro lado do bairro, na frente da casa em cima da loja de lámen, o Blake bate na porta. Forte. Encharcado, sem guarda-chuva, com o celular na mão, a tela acesa.", proxima: "c10_02" },
    c10_02: { tipo: "narracao", sprite: "kaito", texto: "O Kaito abre. Cara de quem não estava dormindo. O celular dele, na mão também, com doze chamadas perdidas da Serena na tela, uma em cima da outra.", proxima: "c10_03" },
    c10_03: { quem: "blake", sprite: "blake", texto: "Ela está ao vivo. Não sabe que está ao vivo. Ela está bêbada. Ela falou o seu nome. Muitas vezes. Duas mil pessoas estão vendo.", proxima: "c10_04" },
    c10_04: { tipo: "narracao", sprite: "kaito", texto: "O Kaito pega o celular do Blake. Assiste. Dez segundos. A SN deitada no colchão, de olho molhado, a voz baixinha: “Ele me deixou na chuva.” Ele assiste mais dez. O maxilar dele fecha.", proxima: "c10_05" },
    c10_05: { tipo: "narracao", texto: "Ele não fala nada. Ele entra, pega a jaqueta, pega a chave da moto, pega o capacete vermelho do gancho do lado da porta. E desce a escada de dois em dois degraus.", proxima: "c10_06" },
    c10_06: { tipo: "narracao", sprite: "ryuji", texto: "Na calçada, a Relâmpago, com o Ryuji em cima, de capa de chuva amarela de pato, com o celular amarrado, assistindo a live.", proxima: "c10_07" },
    c10_07: { quem: "ryuji", texto: "EU VIM. O Blake mandou mensagem. Eu estou aqui faz dois minutos. Eu não sabia se vocês iam. Eu ia sozinho. Ela cantou “Evidências”, Kaito. Ela cantou “Evidências” MELHOR QUE O ORIGINAL.", proxima: "c10_08" },
    c10_08: { quem: "kaito", sprite: "kaito", texto: "Onde é a casa da Mio?", proxima: "c10_09" },
    c10_09: { quem: "ryuji", sprite: "ryuji", texto: "Rua da padaria. A casa azul. Do lado da senhora da janela. Eu sei porque eu assisti o vídeo da chuva onze vezes.", proxima: "c10_10" },
    c10_10: { tipo: "narracao", sprite: null, texto: "A moto liga. O Blake sobe na garupa, enorme, encharcado, sem capacete, segurando o vermelho no colo para não molhar por dentro. O Ryuji vai atrás, gritando “ESPERA”.", proxima: "c10_11" },
    c10_11: { tipo: "narracao", cenario: "quarto-mio-noite", transicao: "tempo", legenda: "Casa da Mio, 0h05", texto: "Na casa da Mio, a campainha toca. Três vezes. As três levantam a cabeça do colchão ao mesmo tempo.", proxima: "c10_12" },
    c10_12: { quem: "mio", sprite: "mio", texto: "...A minha mãe voltou. A gente vai morrer. Escondam as garrafinhas. ESCONDAM AS GARRAFINHAS.", proxima: "c10_13" },
    c10_13: { tipo: "narracao", sprite: null, texto: "A Hana enfia as garrafinhas embaixo do colchão. A SN tenta levantar e o chão faz uma curva que ela não esperava. A Mio vai até a porta na ponta do pé, abre uma fresta. E grita.", proxima: "c10_14" },
    c10_14: { quem: "mio", texto: "É O BLAKE. É O BLAKE MOLHADO. E O KAITO. E O RYUJI VESTIDO DE PATO.", proxima: "c10_15" },
    c10_15: { tipo: "narracao", sprite: "kaito", texto: "O Kaito entra primeiro, pingando, sem pedir licença. Atravessa a sala. Para na porta do quarto. Olha para o celular encostado na garrafa de soju, com o “AO VIVO” piscando. E para a SN, sentada no colchão de oncinha, de pijama de pinguim, com a cara inchada de choro, olhando para ele como quem vê um fantasma.", proxima: "c10_16" },
    c10_16: { quem: "kaito", texto: "Blake. Desliga.", proxima: "c10_17" },
    c10_17: { tipo: "narracao", sprite: "blake", texto: "O Blake atravessa o quarto em dois passos, pega o celular da Mio e encerra a live. Na tela, antes de apagar, a última coisa que aparece: três mil e quatrocentos espectadores. E um comentário: “ELE VEIO 😭😭😭”.", proxima: "c10_18" },
    c10_18: { quem: "mio", sprite: "mio", texto: "...Ao vivo? AO VIVO? Desde quando ao vivo? Eu vou morrer. Eu vou me mudar de país. Eu vou morar com o gato.", proxima: "c10_19" },
    c10_19: { tipo: "narracao", sprite: null, texto: "A Mio desaba no chão. O Blake, ainda pingando, entrega para ela, sem falar nada, uma garrafa de água que ele trouxe no bolso do casaco. A Hana, a única que ainda está em pé direito, olha para os três meninos encharcados na porta do quarto e suspira.", proxima: "c10_20" },
    c10_20: { quem: "hana", sprite: "hana", texto: "Tirem o sapato. O tapete é da mãe dela.", proxima: "c11_01" },

    /* =================== CENA 12 — BÊBADA =================== */
    c11_01: { tipo: "narracao", transicao: "tempo", legenda: "Cena 12", sprite: "kaito", texto: "O Kaito tira o sapato. Entra no quarto. Abaixa na frente dela, no colchão, para ficar da altura dela. Ela fica olhando para ele, de cabeça meio inclinada, como quem olha um bicho estranho.", proxima: "c11_02" },
    c11_02: { quem: "eu", texto: "Você não é de verdade. Você é a luzinha. Você está piscando.", proxima: "c11_03" },
    c11_03: { quem: "kaito", texto: "Sou de verdade.", proxima: "c11_04" },
    c11_04: { tipo: "narracao", texto: "Ela cutuca a bochecha dele com o dedo. Uma vez. Duas. Forte demais na segunda. A cabeça dele vira para o lado. Ele volta, sem reclamar.", proxima: "c11_05" },
    c11_05: { quem: "eu", texto: "...É de verdade. Que droga. Eu queria que fosse a luzinha. A luzinha não me deixa na chuva.", proxima: "c11_06" },
    c11_06: { quem: "kaito", texto: "Eu sei.", proxima: "c11_07" },
    c11_07: { quem: "eu", texto: "Você sabe. Você sempre sabe. “Eu sei.” “Eu sei.” Você sabe e faz mesmo assim. Seu bunda mole. Eu falei isso na live? Eu falei. Eu falo de novo. Bunda mole. Bunda mole de capacete.", proxima: "c11_08" },
    c11_08: { tipo: "narracao", sprite: "ryuji", texto: "Na porta, o Ryuji, ainda de capa de pato, faz que sim com a cabeça, sério, como quem concorda com um juiz.", proxima: "c11_09" },
    c11_09: { quem: "ryuji", texto: "Ela está certa, Kaito. Eu ouvi todas. Ela tem argumento.", proxima: "c11_10" },
    c11_10: { quem: "kaito", sprite: "kaito", texto: "Ryuji.", proxima: "c11_11" },
    c11_11: { quem: "ryuji", sprite: "ryuji", texto: "Eu vou fazer café. Café é bom. Onde é a cozinha. Eu vou achar a cozinha.", proxima: "c11_12" },
    c11_12: { tipo: "narracao", sprite: "kaito", texto: "O Kaito pega a garrafa de água da mão da Hana e coloca na mão dela. Ela olha para a garrafa. Ele abre a tampa. Ela bebe, porque ele está olhando, e porque a garrafa é a única coisa no quarto que não está girando.", proxima: "c11_13" },
    c11_13: { quem: "eu", texto: "Você falou que ia aprender a dizer não. Na calçada. Lembra? “Eu sei.” E aí? E AÍ, KAITO? E aí que no dia seguinte ela chorou e você—", proxima: "c11_14" },
    c11_14: { tipo: "narracao", texto: "Ela para. O rosto muda de cor. Ela larga a garrafa, levanta do colchão rápido demais, cambaleia, e a Hana, que já sabe, pega ela pelo braço e leva para o banheiro do corredor. A porta fecha. E do outro lado vem o barulho que todo mundo conhece.", proxima: "c11_15" },
    c11_15: { tipo: "narracao", sprite: null, texto: "O quarto inteiro fica em silêncio, ouvindo. A Mio, no chão, abraçada no travesseiro, fala baixinho: “Eu nunca mais vou beber nada na vida. Nem guaraná.”", proxima: "c11_16" },
    c11_16: { tipo: "narracao", texto: "Quando a porta do banheiro abre, a Hana sai segurando o cabelo dela num coque torto, com a cara de quem viu coisas. A SN está pálida, com a boca lavada, os olhos vermelhos. E muito mais acordada.", proxima: "c11_17" },
    c11_17: { quem: "hana", sprite: "hana", texto: "Ela está melhor. Ela vai sentar. Alguém dá mais água. E ninguém comenta nada do banheiro. Nunca. Em nenhum momento da vida.", proxima: "c11_18" },
    c11_18: { tipo: "narracao", sprite: null, texto: "O Kaito não comenta. Ele senta no chão do corredor, encostado na parede, do lado da porta do banheiro. E ela, em vez de voltar para o quarto, escorrega pela parede até sentar do lado dele. Os dois de pé no chão. O ombro dele quase encostando no dela.", proxima: "c11_19" },
    c11_19: { tipo: "narracao", texto: "Da cozinha, vem cheiro de café queimado e a voz do Ryuji conversando com o gato.", proxima: "c11_20" },
    c11_20: { quem: "eu", texto: "...Eu xinguei você pra três mil pessoas.", proxima: "c11_21" },
    c11_21: { quem: "kaito", sprite: "kaito", texto: "Três mil e quatrocentas.", proxima: "c11_22" },
    c11_22: { quem: "eu", texto: "Eu vou ter que mudar de escola.", proxima: "c11_23" },
    c11_23: { quem: "kaito", texto: "Não vai. Você estava certa em tudo.", proxima: "c11_24" },
    c11_24: { tipo: "narracao", texto: "Ela vira a cabeça devagar. O mundo ainda roda um pouco. Ele não está olhando para o chão. Ele está olhando para ela.", proxima: "c11_25" },
    c11_25: { quem: "kaito", texto: "Bunda mole. Babaca de moto. Poste com capacete. Tudo. Eu ouvi tudo no caminho. Na garupa, pelo celular do Blake. Eu não discordei de nenhuma.", proxima: "c11_26" },
    c11_26: { quem: "eu", texto: "...“Poste com capacete” foi boa.", proxima: "c11_27" },
    c11_27: { quem: "kaito", texto: "Foi a melhor.", proxima: "c11_28" },
    c11_28: { tipo: "narracao", texto: "E ele sorri. Meio sorriso, de canto, cansado. Ela ri. Pelo nariz. E dói a cabeça. E ela ri mais por causa da dor.", proxima: "c11_29" },
    c11_29: { quem: "eu", texto: "Por que você veio?", proxima: "c11_30" },
    c11_30: { quem: "kaito", texto: "Porque você chorou. E eu estava longe. E dessa vez eu não fiquei.", proxima: "c11_esc6" },

    // ▶ ESCOLHA 6 — No corredor
    c11_esc6: { escolhas: [
      { texto: "A. “Isso não conserta a chuva, Kaito.”", proxima: "c11_6a_1", pontos: { kaito: 2 }, flags: ["Nao_conserta_chuva"] },
      { texto: "B. Tirar o capacete vermelho do colo dele e colocar na própria cabeça. “Esse é meu.”", proxima: "c11_6b_1", pontos: { kaito: 3 }, flags: ["Capacete_corredor"] },
      { texto: "C. “Você tem doze ligações dela. Eu vi. Atende ou desliga. Mas para de deixar tocando.”", proxima: "c11_6c_1", pontos: { kaito: 3 }, flags: ["Doze_ligacoes"] }
    ]},
    c11_6a_1: { quem: "eu", texto: "Isso não conserta a chuva, Kaito.", proxima: "c11_6a_2" },
    c11_6a_2: { quem: "kaito", texto: "Não conserta. Amanhã eu começo a consertar.", proxima: "c11_31" },
    c11_6b_1: { tipo: "narracao", texto: "Ela pega o capacete vermelho do colo dele e coloca na cabeça. Torto. De pijama de pinguim. Ele olha para ela e não ri, porque ela está falando sério.", proxima: "c11_6b_2" },
    c11_6b_2: { quem: "eu", texto: "Esse é meu.", proxima: "c11_6b_3" },
    c11_6b_3: { quem: "kaito", texto: "É seu. Ninguém mais usa.", proxima: "c11_31" },
    c11_6c_1: { quem: "eu", texto: "Você tem doze ligações dela. Eu vi na sua mão. Atende ou desliga. Mas para de deixar tocando.", proxima: "c11_6c_2" },
    c11_6c_2: { tipo: "narracao", texto: "O celular dele vibra no bolso. Treze. Ele tira o celular, olha o nome, e desliga o aparelho inteiro. A tela fica preta. Ele coloca no chão, virado para baixo, longe dele.", proxima: "c11_31" },
    c11_31: { tipo: "narracao", texto: "Ela fica olhando para a cara dele, com a cabeça inclinada. Depois cutuca o nariz dele com a ponta do dedo.", proxima: "c11_32" },
    c11_32: { quem: "eu", texto: "Você tem cara de geladeira. Geladeira de padaria. Daquelas que fazem barulho e não falam nada.", proxima: "c11_33" },
    c11_33: { quem: "kaito", texto: "Eu sei.", proxima: "c11_34" },
    c11_34: { quem: "eu", texto: "PARA DE SABER.", proxima: "c11_36" },
    c11_36: { quem: "kaito", texto: "Amanhã. Sete da noite. No seu prédio. Eu vou com a resposta inteira.", proxima: "c11_37" },
    c11_37: { quem: "eu", texto: "Eu não vou lembrar disso.", proxima: "c11_38" },
    c11_38: { quem: "kaito", texto: "Eu mando por escrito. De manhã.", proxima: "c11_39" },
    c11_39: { tipo: "narracao", sprite: "ryuji", texto: "E aí o Ryuji aparece no corredor com cinco xícaras de café numa bandeja, a capa de pato ainda no corpo, o gato no ombro.", proxima: "c11_40" },
    c11_40: { quem: "ryuji", texto: "Café. Eu queimei. Mas eu queimei com amor. O gato me ajudou. Ele não me ajudou. Ele ficou olhando.", proxima: "c11_41" },
    c11_41: { tipo: "narracao", sprite: null, texto: "Eles tomam o café queimado sentados no chão do quarto, os seis, no meio dos colchões de oncinha, com a chuva ainda batendo na janela. A Mio cochila sentada, de boca aberta. O Blake cobre ela com o cobertor de oncinha e senta perto da porta, de braço cruzado, como segurança de festa. A Hana guarda as garrafinhas vazias numa sacola, uma por uma, contando.", proxima: "c11_42" },
    c11_42: { tipo: "narracao", texto: "Lá pelas três e meia, a SN dorme de verdade, no colchão, com o cobertor de oncinha até o queixo. O Kaito tira o celular dela de baixo da bochecha dela, coloca para carregar, e deixa do lado uma garrafa de água cheia e um comprimido para dor de cabeça que ele achou na cozinha, com um papel embaixo, escrito à mão.", proxima: "c11_43" },
    c11_43: { quem: "mensagem", rotulo: "Papel", texto: "Bebe tudo. Depois dorme de novo.", proxima: "c11_44" },
    c11_44: { tipo: "narracao", texto: "Os meninos vão embora às duas. Na calçada, a chuva já virou garoa. O Kaito liga o celular só para ver as horas. Dezenove ligações perdidas. Um áudio de três minutos. Ele não ouve. Ele olha para o nome dela na tela por muito tempo, parado do lado da moto. E guarda o celular no bolso com cara de quem decidiu uma coisa.", proxima: "r_cam" },

    /* =================== ROTA — MADRUGADA =================== */
    r_cam: { caminhos: [
      { flag: "Rota_Kaito", proxima: "rk_01" },
      { flag: "Rota_Takeo", proxima: "rt_01" },
      { flag: "Rota_Blake", proxima: "rb_01" },
      { flag: "Rota_Ryuji", proxima: "rr_01" },
      { flag: "Rota_Victor", proxima: "rv_01" }
    ], proxima: "rk_01" },

    // ---------- Rota Kaito ----------
    rk_01: { tipo: "narracao", cenario: "quarto-mio", transicao: "tempo", legenda: "Domingo, 4h10", sprite: null, texto: "Quatro e pouco. Ela acorda com a boca seca e a cabeça batendo. Bebe a garrafa inteira, igual o papel mandou. O celular, carregado, tem uma mensagem.", proxima: "rk_02" },
    rk_02: { quem: "mensagem", rotulo: "Mensagem — Kaito (2h31)", texto: "Você lembrou de beber a água? Se você está lendo isso, você lembrou. Eu fiquei até a luz do quarto apagar.", proxima: "rk_esc" },
    rk_esc: { escolhas: [
      { texto: "A. “Eu lembro do papel. Obrigada pela água.”", proxima: "rk_a1", pontos: { kaito: 3 }, flags: ["Lembra_papel"] },
      { texto: "B. “Eu bebi. Não acha que isso resolve alguma coisa.”", proxima: "rk_b1", pontos: { kaito: 2 }, flags: ["Bebi_nao_resolve"] },
      { texto: "C. Não responder. Dormir com o celular apertado na mão.", proxima: "rk_c1", pontos: { kaito: 2 }, flags: ["Dormiu_celular"] }
    ]},
    rk_a1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Eu lembro do papel. Obrigada pela água.", proxima: "rk_a2" },
    rk_a2: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Dorme. Hoje às sete.", proxima: "r_fim" },
    rk_b1: { quem: "mensagem", rotulo: "Mensagem — SN", texto: "Eu bebi. Não acha que isso resolve alguma coisa.", proxima: "rk_b2" },
    rk_b2: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Não acho. Amanhã resolve.", proxima: "r_fim" },
    rk_c1: { tipo: "narracao", texto: "Ela não responde. Dorme com o celular apertado na mão, a tela ainda acesa na mensagem dele, até apagar sozinha.", proxima: "r_fim" },

    // ---------- Rota Takeo ----------
    rt_01: { tipo: "narracao", cenario: "quarto-mio", transicao: "tempo", legenda: "Domingo, 4h10", sprite: null, texto: "Quatro e pouco. Ela acorda com a boca seca. O celular tem uma mensagem do Takeo, de meia-noite e dez.", proxima: "rt_02" },
    rt_02: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu vi a live. A minha avó viu também, por cima do meu ombro. Ela disse que você canta igual a cantora da rádio de quando ela era moça. Ela também disse que você bebeu demais. Bebe água. Eu mando isso a cada hora até você responder.", proxima: "rt_03" },
    rt_03: { tipo: "narracao", texto: "Embaixo, mais quatro mensagens. Uma por hora. Todas iguais. “Bebe água.”", proxima: "rt_esc" },
    rt_esc: { escolhas: [
      { texto: "A. “Bebi. Pode dormir, Takeo.”", proxima: "rt_a1", pontos: { takeo: 3 }, flags: ["Pode_dormir_Takeo"] },
      { texto: "B. “Você ficou acordado até agora?”", proxima: "rt_b1", pontos: { takeo: 4 }, flags: ["Acordado_Takeo"] },
      { texto: "C. “Fala pra sua avó que eu canto pra ela um dia. Sóbria.”", proxima: "rt_c1", pontos: { takeo: 3 }, flags: ["Canta_avo"] }
    ]},
    rt_a1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Dormindo. Agora sim. (Essa mensagem foi enviada em quatro segundos.)", proxima: "r_fim" },
    rt_b1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Eu não ia dormir sem saber. Com dois braços eu teria ido aí. Com um e meio, eu fiquei mandando mensagem.", proxima: "r_fim" },
    rt_c1: { quem: "mensagem", rotulo: "Mensagem — Takeo", texto: "Ela já escolheu a música. É uma que fala de rio. Ela quer que você cante no aniversário dela. Ela disse que vai fazer bolo. Vai afundar.", proxima: "r_fim" },

    // ---------- Rota Blake ----------
    rb_01: { tipo: "narracao", cenario: "quarto-mio", transicao: "tempo", legenda: "Domingo, 1h50", sprite: "blake", texto: "Antes de ir embora, o Blake para na porta do quarto. Ela ainda está acordada, sentada no colchão, com a garrafa de água no colo. A Mio dorme de verdade agora, babando no travesseiro. Ele abaixa a voz.", proxima: "rb_02" },
    rb_02: { quem: "blake", texto: "Fui eu que mostrei pra ele. O vídeo e a live. Eu não sabia se devia. Eu achei que ele precisava ver. Você está brava?", proxima: "rb_esc" },
    rb_esc: { escolhas: [
      { texto: "A. “Não. Ele precisava ver.”", proxima: "rb_a1", pontos: { blake: 3 }, flags: ["Precisava_ver"] },
      { texto: "B. “Um pouco. Mas obrigada por ter vindo também.”", proxima: "rb_b1", pontos: { blake: 3 }, flags: ["Obrigada_vindo_Blake"] },
      { texto: "C. “Você vai contar pra alguém do banheiro?”", proxima: "rb_c1", pontos: { blake: 3 }, flags: ["Que_banheiro"] }
    ]},
    rb_a1: { quem: "blake", texto: "Ele precisava. Ele ficou olhando pra tela na garupa o caminho inteiro. Eu nunca vi ele assim.", proxima: "r_fim" },
    rb_b1: { quem: "blake", texto: "Eu viria de qualquer jeito. Ele só chegou primeiro porque tem moto.", proxima: "r_fim" },
    rb_c1: { quem: "blake", texto: "Que banheiro? Eu não vi banheiro. Essa casa não tem banheiro. Boa noite.", proxima: "r_fim" },

    // ---------- Rota Ryuji ----------
    rr_01: { tipo: "narracao", cenario: "quarto-sn", transicao: "tempo", legenda: "Domingo, 1h40", sprite: "ryuji", texto: "Na cozinha, ela vai buscar mais água e encontra o Ryuji lavando as cinco xícaras de café queimado, de capa de pato, cantando “Evidências” baixinho, desafinado, com o gato sentado na pia assistindo.", proxima: "rr_02" },
    rr_02: { quem: "ryuji", texto: "Você canta muito. Eu achei que eu cantava bem. Eu canto mal. Eu descobri hoje. Foi um choque.", proxima: "rr_esc" },
    rr_esc: { escolhas: [
      { texto: "A. Cantar o refrão de “Evidências” junto com ele, baixinho.", proxima: "rr_a1", pontos: { ryuji: 4 }, flags: ["Dueto_cozinha"] },
      { texto: "B. “Obrigada por ter vindo de bicicleta na chuva.”", proxima: "rr_b1", pontos: { ryuji: 3 }, flags: ["Bicicleta_chuva"] },
      { texto: "C. “Por que capa de pato, Ryuji?”", proxima: "rr_c1", pontos: { ryuji: 3 }, flags: ["Capa_pato"] }
    ]},
    rr_a1: { tipo: "narracao", texto: "Ela canta junto. Baixinho, para não acordar ninguém. Ele erra a letra, ela ri, ele continua errando de propósito para ela continuar rindo. O gato vai embora de desgosto.", proxima: "r_fim" },
    rr_b1: { quem: "ryuji", texto: "A Relâmpago é à prova de chuva. Eu não sou. Mas eu vim. Eu sempre venho. Eu sou tipo pizza.", proxima: "r_fim" },
    rr_c1: { quem: "ryuji", texto: "É a única que eu tenho. Era da minha irmã. Ela tem seis anos. Ela me emprestou. Eu prometi que ia salvar alguém com ela.", proxima: "r_fim" },

    // ---------- Rota Victor ----------
    rv_01: { tipo: "narracao", cenario: "quarto-sn", transicao: "tempo", legenda: "Domingo, 1h20", sprite: null, texto: "Uma e vinte, a campainha toca de novo. É o Victor. De moto, encharcado, com um pote de margarina embrulhado num pano de prato.", proxima: "rv_02" },
    rv_02: { quem: "desconhecido", rotulo: "Victor", texto: "Sopa. A minha mãe viu a live. Ela acordou eu, ela esquentou a sopa, ela me colocou na moto. Eu não tive escolha. Eu não ia vir. Mentira. Eu ia vir. Ela só esquentou a sopa mais rápido.", proxima: "rv_esc" },
    rv_esc: { escolhas: [
      { texto: "A. Tomar a sopa ali mesmo, sentada na escada, com ele do lado.", proxima: "rv_a1", pontos: { victor: 4 }, flags: ["Sopa_escada"] },
      { texto: "B. “Fala pra sua mãe que eu amo ela.”", proxima: "rv_b1", pontos: { victor: 3 }, flags: ["Amo_mae_Victor"] },
      { texto: "C. “Você viu a live inteira?”", proxima: "rv_c1", pontos: { victor: 3 }, flags: ["Viu_live_Victor"] }
    ]},
    rv_a1: { tipo: "narracao", texto: "Ela senta na escada da frente da casa da Mio, com o pote no colo. Ele senta do lado, com o pirulito, olhando a garoa. A sopa é quente, salgada, perfeita. Ela toma tudo. Ele não fala nada a noite inteira. É a coisa mais legal que ele podia ter feito.", proxima: "r_fim" },
    rv_b1: { quem: "desconhecido", rotulo: "Victor", texto: "Ela sabe. Ela fala de você na oficina como se você fosse santa. Agora ela vai falar que você é santa que canta Marília.", proxima: "r_fim" },
    rv_c1: { quem: "desconhecido", rotulo: "Victor", texto: "Inteira. Duas vezes. A parte do “poste com capacete” eu salvei. Pra usar em momentos especiais da minha vida.", proxima: "r_fim" },

    /* =================== FIM — DOMINGO DE MANHÃ =================== */
    r_fim: { tipo: "narracao", cenario: "quarto-mio-noite", transicao: "tempo", legenda: "Domingo, 9h", sprite: "mio", texto: "Nove da manhã. Sol. Como se a chuva nunca tivesse existido. As três acordam ao mesmo tempo com o celular da Mio tocando sem parar em cima da garrafa de soju vazia. A Mio pega. Olha. Senta de uma vez no colchão.", proxima: "f_02" },
    f_02: { quem: "mio", texto: "...Trezentas e dez mil.", proxima: "f_03" },
    f_03: { tipo: "narracao", texto: "O vídeo da chuva. Trezentas e dez mil visualizações. E, embaixo, uma página de fofoca da cidade repostou com a legenda “as meninas da chuva que a gente precisava”. Os comentários são todos bons. A voz da Hana. O pulo da SN na poça. A Mio caindo e continuando. A senhora da janela, que agora tem fã-clube.", proxima: "f_04" },
    f_04: { tipo: "narracao", sprite: "hana", texto: "A Hana lê os comentários sobre a voz dela em silêncio, com a mão na boca. Depois esconde o celular embaixo do travesseiro. Depois pega de novo para ler mais.", proxima: "f_05" },
    f_05: { tipo: "narracao", sprite: null, texto: "E aí a parte ruim. Alguém gravou a tela da live. Um pedaço de quarenta segundos está rodando pelos grupos da escola: ela em cima da cama, com a garrafa de soju de microfone, cantando sofrência bem demais. E, no fim, de olho fechado: “Kaito, seu bunda mole de jaqueta.” Com a hashtag #capacetevermelho.", proxima: "f_06" },
    f_06: { tipo: "narracao", texto: "As três ficam um minuto inteiro em silêncio. Depois a Mio coloca o cobertor de oncinha em cima da cabeça. A Hana coloca o travesseiro em cima da cara. E a SN fica deitada olhando a luzinha pisca-pisca, agora apagada, desejando ser engolida pelo colchão.", proxima: "f_07" },
    f_07: { quem: "eu", texto: "Eu vou morar com o gato.", proxima: "f_08" },
    f_08: { quem: "mio", texto: "O gato não quer a gente. Eu já perguntei.", proxima: "f_09" },
    f_09: { tipo: "narracao", texto: "No grupo, a Reina manda um print sem comentário. Um story da Serena, postado às sete da manhã: uma foto preta, só com letra branca. “Tem gente que faz qualquer coisa por atenção. Até se humilhar ao vivo. 🙄”", proxima: "f_10" },
    f_10: { tipo: "narracao", sprite: null, texto: "Embaixo, a Reina escreveu uma frase só: “Ela apagou depois de dez minutos. Eu printei em dois.”", proxima: "f_11" },
    f_11: { tipo: "pensamento", texto: "Trezentas mil pessoas viram a gente feliz. E uma pessoa só ficou com ódio. Eu sei qual das duas coisas eu vou lembrar.", proxima: "f_12" },
    f_12: { tipo: "narracao", texto: "O celular dela vibra na mão. Uma mensagem. Mandada às sete da manhã.", proxima: "f_13" },
    f_13: { quem: "mensagem", rotulo: "Mensagem — Kaito", texto: "Por escrito, como eu falei. Hoje. Sete da noite. No hall. Eu vou estar lá com uma resposta inteira. Se você quiser descer, desce. Se não quiser, eu entendo, e eu volto amanhã às sete da manhã do mesmo jeito.", proxima: "f_14" },
    f_14: { tipo: "pensamento", texto: "Ele lembrou. Eu quase não lembrei. Ele lembrou por nós dois.", proxima: "ep_fim" },

    // Fim do Capítulo 45 (crie a entrada "capitulo45" em dados/capitulos.js).
    ep_fim: { fim: "capitulo45" }
  }
});

/*
 * GANCHOS PARA O CAPÍTULO 46 (anotações do roteiro)
 *  • SÁBADO NA LAN: a SN treinou Pipoca, Dentinho e Juninho (venceram a primeira da vida; "estamos quites").
 *  • A GANGUE DO TAIJO entrou no território na sexta à noite. Seis contra quatro. A GANGUE DO KAITO GANHOU.
 *    BLAKE e VICTOR SE GABARAM. RYUJI: curativo de dinossauro no nariz. TAKEO não foi (o Kaito decidiu por causa do braço).
 *    O KAITO DERRUBOU O TAIJO, SEM NENHUM ARRANHÃO. Respeitou o ultimato na lan: não falou com ela.
 *  • A LOJA DE LÁMEN: calçada vazia. O REN com a boca cortada e a marca de mão. "Não conta pra ele. Que fui eu."
 *  • FESTA DO PIJAMA na casa da MIO (pais no casamento de uma prima; gato gordo; colchões de oncinha; luzinha pisca-pisca).
 *    Só as três (a Reina no aniversário da avó). Regras: proibido falar de menino / olhar o celular → prenda.
 *  • A CHUVA: ideia da SN. "All The Things She Said" na rua alagada, de pijama. A Hana cantou o refrão na chuva.
 *    A senhora da janela: "De novo!". A Mio ia postar no PRIVADO e apertou PÚBLICO. Viralizou POSITIVO (310 mil de manhã;
 *    página de fofoca repostou: "as meninas da chuva que a gente precisava"). O Blake mandou no grupo dos meninos pro Kaito.
 *  • A BEBIDA: as garrafinhas de ice do irmão da Mio + o soju da tia. A SN virou várias e o soju quase inteiro
 *    (abriu a garrafinha arrancando o gargalo: "vidro de licitação"). A Hana bebeu meia, foi a responsável.
 *  • A LIVE SEM QUERER (23h41): sofrência ("Infiel", "Supera", "Evidências") cantada bem demais em cima da cama, soju de microfone.
 *    XINGOU O KAITO: "bunda mole de jaqueta", "babaca de moto", "poste com capacete". #capacetevermelho.
 *    "A coisa mais vergonhosa": Mio chamou a professora de "mãe" (6º ano, 20 min no banheiro); Hana cantou 5 min com o
 *    microfone desligado no karaokê do tio. SN: "A mais vergonhosa vai acontecer hoje." (aconteceu, ao vivo)
 *    "Ele era a primeira pessoa que eu via todo dia... e me deixou na chuva." 3.400 espectadores no pico.
 *  • O BLAKE bateu na porta do Kaito com a live. O KAITO veio de moto (Blake na garupa), o RYUJI de Relâmpago e capa de pato.
 *    "Blake. Desliga." ("ELE VEIO 😭"). A SN vomitou (a Hana segurou o cabelo; ninguém comenta). No corredor:
 *    "Você estava certa em tudo." / "Poste com capacete foi a melhor." / "Porque você chorou. E dessa vez eu não fiquei."
 *    O capacete: "Esse é meu." / "É seu. Ninguém mais usa." (se escolhido). "Geladeira de padaria." /
 *    "Amanhã. Sete da noite. A resposta inteira." Papel: "Bebe tudo. Depois dorme de novo." Água + remédio.
 *    O Kaito: 19 ligações da Serena, um áudio de 3 min que ele não ouviu. "Cara de quem decidiu." → no 46 ele vai na porta dela.
 *  • DOMINGO 9h: o vídeo viral (bom). O trecho da live rodando nos grupos da escola (vergonha mortal).
 *    A SERENA: story às 7h ("Tem gente que faz qualquer coisa por atenção. Até se humilhar ao vivo. 🙄"), apagou em 10 min;
 *    a Reina printou. Mensagem do Kaito às 7h: "Por escrito, como eu falei. Hoje. Sete da noite."
 *
 * ESCOLHAS DO CAPÍTULO
 *  1 Os arranhões · 2 O Kaito na lan · 3 O Ren no muro · 4 A chuva · 5 O brinde · 6 No corredor · Rota (1 por rota)
 *
 * FLAGS NOVAS
 *  Tres_idiotas · Tinha_faca · Galo_Ryuji · Ignorou_lan · Pensa_rapido · Termina_voce
 *  Onigiri_Ren · Sentou_muro_Ren · Quem_fez_Ren · Saiu_primeiro · Hana_canta_chuva · Culpa_gripe
 *  Brinde_esquecimento · Duas_maos · Uma_so · Nao_conserta_chuva · Capacete_corredor · Doze_ligacoes
 *  Lembra_papel · Bebi_nao_resolve · Dormiu_celular · Pode_dormir_Takeo · Acordado_Takeo · Canta_avo
 *  Precisava_ver · Obrigada_vindo_Blake · Que_banheiro · Dueto_cozinha · Bicicleta_chuva · Capa_pato
 *  Sopa_escada · Amo_mae_Victor · Viu_live_Victor
 */