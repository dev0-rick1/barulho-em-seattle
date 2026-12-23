// A história inteira fica aqui. Cada cena tem um texto e as escolhas dela.
// "vai" diz qual é a próxima cena. "risco" é a chance de dar certo.
// Quando o texto depende do que já aconteceu, ele vira uma função que recebe a partida (p).

const generos = {
  grunge: "Grunge",
  metal: "Metal",
  rock: "Rock",
  pospunk: "Pós-punk",
  britpop: "Britpop",
  numetal: "Nu metal"
};

const mudarGenero = (genero) => ({ genero });

const cenas = {

  // 1989, O COMEÇO

  genero: {
    quando: "Seattle, março de 1989",
    figura: "amplificador",
    titulo: "O porão da sua mãe",
    texto: (p) => [
      `Você tem uma guitarra, um amplificador que dá choque e um lençol escrito "${p.banda}" com tinta de parede.`,
      "Você também tem uma banda. Vince canta e se acha poeta. Moose toca baixo e come tudo o que encontra. Doug toca bateria quando a namorada deixa.",
      "Falta decidir uma coisa. Que som vocês fazem?"
    ],
    escolhas: [
      { texto: "Grunge", efeito: mudarGenero("grunge"), vai: "porao", resultado: "Distorção, tristeza e roupa do seu avô. Vocês moram no lugar certo para isso." },
      { texto: "Metal", efeito: mudarGenero("metal"), vai: "porao", resultado: "Moose bate cabeça para comemorar e acerta o cano de água. O porão ganha uma piscina." },
      { texto: "Rock", efeito: mudarGenero("rock"), vai: "porao", resultado: "Três acordes e confiança. Todo mundo gosta. Ninguém se lembra, mas todo mundo gosta." },
      { texto: "Pós-punk", efeito: mudarGenero("pospunk"), vai: "porao", resultado: "Vince compra um sobretudo preto. Em março tudo bem. Em agosto ele vai desmaiar." },
      { texto: "Britpop", efeito: mudarGenero("britpop"), vai: "porao", resultado: "O nome ainda nem existe. Vocês são quatro americanos cantando com sotaque de Manchester." },
      { texto: "Nu metal", efeito: mudarGenero("numetal"), vai: "porao", resultado: "Vocês chegaram uns cinco anos antes de todo mundo. Ser pioneiro é isso: ninguém entende nada." }
    ]
  },

  porao: {
    quando: "Seattle, abril de 1989",
    figura: "bateria",
    titulo: "Primeiro ensaio",
    texto: [
      "Doug chega 40 minutos atrasado. Atrás dele vem Tiffany, a namorada, com uma cadeira de praia e um cronômetro.",
      "\"Vocês têm uma hora\", ela avisa. \"Já gastaram seis minutos me olhando.\"",
      "Doug sorri, sem graça, e derruba uma baqueta."
    ],
    escolhas: [
      {
        texto: "Dizer que Doug é o melhor baterista da cidade, bem alto",
        efeito: { doug: 3 }, vai: (p) => `inicio_${p.genero}`,
        resultado: "Doug fica vermelho e toca como nunca. Tiffany anota alguma coisa em um caderninho. Você não gosta do caderninho."
      },
      {
        texto: "Ignorar os dois e ensaiar",
        efeito: { som: 2, doug: -2 }, vai: (p) => `inicio_${p.genero}`,
        resultado: "O ensaio rende. Na saída, Tiffany pergunta ao Doug se alguém ali sabe o sobrenome dele. Ninguém sabe."
      },
      {
        texto: "Entregar um pandeiro para a Tiffany",
        efeito: { doug: 1, fama: 1, vince: -2, marca: "pandeiro" }, vai: (p) => `inicio_${p.genero}`,
        resultado: "Ela toca fora do tempo e olhando nos seus olhos. Os vizinhos adoram. Vince diz que não dividiu o palco com Deus para dividir com um pandeiro."
      }
    ]
  },

  // CADA GÊNERO COMEÇA DE UM JEITO

  inicio_grunge: {
    quando: "Seattle, maio de 1989",
    figura: "amplificador",
    titulo: "A concorrência",
    texto: [
      "Na sua rua existem onze bandas de grunge. O carteiro tem uma. O cachorro do carteiro faz a segunda voz.",
      "Vocês precisam aparecer."
    ],
    escolhas: [
      {
        texto: "Comprar flanela para a banda toda", custo: 40,
        efeito: { fama: 2 }, vai: "guitarra",
        resultado: "Agora ninguém sabe quem é da banda e quem é da plateia. Um fã toca duas músicas inteiras no lugar do Moose."
      },
      {
        texto: "Afinar mais grave e tocar mais alto",
        efeito: { som: 2, moose: 1 }, vai: "guitarra",
        resultado: "Sua mãe desce para avisar que o quadro da vovó caiu. A vovó mora em outra casa."
      },
      {
        texto: "Colar cartazes na cidade de madrugada", risco: () => 0.6, vai: "guitarra",
        certo: { efeito: { fama: 3 }, resultado: "De manhã, a cidade inteira conhece o nome da banda. Vocês esqueceram de escrever onde vai ser o show." },
        errado: { efeito: { grana: -60 }, resultado: "Moose colou um cartaz em um carro de polícia. Com o policial dentro. A multa é de 60 dólares." }
      }
    ]
  },

  inicio_metal: {
    quando: "Seattle, maio de 1989",
    figura: "amplificador",
    titulo: "Uma questão de cabelo",
    texto: [
      "Metal em 1989 exige três coisas: velocidade, couro e laquê suficiente para abrir um buraco no céu.",
      "Vocês têm uma calça de couro. Uma só, para os quatro."
    ],
    escolhas: [
      {
        texto: "Investir em laquê", custo: 50,
        efeito: { fama: 3 }, vai: "guitarra",
        resultado: "O cabelo do Vince não passa mais na porta. Ele agora entra em casa de lado, e entra feliz."
      },
      {
        texto: "Compor um solo de 11 minutos",
        efeito: { som: 3, vince: -2 }, vai: "guitarra",
        resultado: "É uma obra-prima. Vince passa os 11 minutos parado com a mão na cintura. No nono, ele se senta."
      },
      {
        texto: "Testar fogos de artifício no porão", risco: () => 0.4, vai: "guitarra",
        certo: { efeito: { fama: 3, moose: 1 }, resultado: "Funciona. É lindo. O bairro inteiro aparece na janela e três pessoas aplaudem." },
        errado: { efeito: { grana: -80, doug: -1 }, resultado: "A máquina de lavar não resistiu. Ninguém se machucou, só a sobrancelha esquerda do Doug. Sua mãe cobra 80 dólares." }
      }
    ]
  },

  inicio_rock: {
    quando: "Seattle, maio de 1989",
    figura: "microfone",
    titulo: "O casamento da prima",
    texto: [
      "Como vocês tocam rock, qualquer pessoa pode contratar vocês. A primeira é sua prima Debbie, que casa no sábado.",
      "Ela quer música romântica. Vince quer mostrar uma chamada \"O amor é um caixão\"."
    ],
    escolhas: [
      {
        texto: "Tocar só o que a noiva pediu",
        efeito: { grana: 150, vince: -1 }, vai: "guitarra",
        resultado: "Vocês recebem 150 dólares e Moose come metade do bolo. A metade de cima, com os noivinhos."
      },
      {
        texto: "Tocar \"O amor é um caixão\"", risco: () => 0.4, vai: "guitarra",
        certo: { efeito: { fama: 3, vince: 2 }, resultado: "O padre pede bis. Debbie se emociona e dança com o microfone. Ninguém esperava, muito menos o Vince." },
        errado: { efeito: { fama: 1, vince: 1, grana: -30 }, resultado: "A noiva chora, e não é de emoção. Você paga o táxi da avó, que quis ir embora." }
      },
      {
        texto: "Fazer um acordo: uma música própria no final",
        efeito: { grana: 70, som: 1, fama: 1 }, vai: "guitarra",
        resultado: "Sobraram seis convidados e um garçom. O garçom diz que vocês têm futuro. Ele também acha isso do frango."
      }
    ]
  },

  inicio_pospunk: {
    quando: "Seattle, maio de 1989",
    figura: "microfone",
    titulo: "Rádio às três da manhã",
    texto: [
      "O auge do pós-punk já passou, mas a rádio da faculdade ainda não foi avisada. Eles dão a vocês o horário das três da manhã.",
      "A audiência é de quatro pessoas. Uma delas é a mãe do locutor."
    ],
    escolhas: [
      {
        texto: "Ficar em silêncio durante a entrevista inteira",
        efeito: { fama: 3, moose: 1 }, vai: "guitarra",
        resultado: "Nove minutos de silêncio e o barulho do Moose abrindo um salgadinho. A revista da faculdade chama de \"corajoso\"."
      },
      {
        texto: "Tocar ao vivo e caprichar",
        efeito: { som: 2, fama: 1 }, vai: "guitarra",
        resultado: "A mãe do locutor liga para dizer que gostou. Depois pede para o filho levar um casaco."
      },
      {
        texto: "Deixar Vince ler um poema dele",
        efeito: { vince: 3, fama: -1 }, vai: "guitarra",
        resultado: "O poema tem 22 páginas. A audiência cai para três. A mãe do locutor foi dormir."
      }
    ]
  },

  inicio_britpop: {
    quando: "Seattle, maio de 1989",
    figura: "microfone",
    titulo: "Ninguém entendeu nada",
    texto: [
      "Vocês fazem um teste em um bar. Vince entra de terninho e canta sobre chá, chuva e trem atrasado.",
      "Um homem de boné pergunta se ele está passando mal ou se aquilo é sotaque.",
      "Britpop não funciona nos Estados Unidos. Em 1989, na verdade, não funciona em lugar nenhum. Mas na Inglaterra talvez entendam a piada."
    ],
    escolhas: [
      {
        texto: "Vender quase tudo e mudar para Londres", custo: 150,
        efeito: { doug: -1, vince: 2, marca: "londres" }, vai: "londres_chegada",
        resultado: "Você vende a bicicleta, a televisão e, sem querer, a televisão da sua mãe. Vocês embarcam na quinta."
      },
      {
        texto: "Insistir em Seattle",
        efeito: { som: 2, fama: -1, moose: -1 }, vai: "guitarra",
        resultado: "\"Eles vão se acostumar\", você diz. Um copo passa voando ao lado da sua orelha. De plástico, pelo menos."
      },
      {
        texto: "Fingir que sempre foi uma banda de rock",
        efeito: { genero: "rock", vince: -2, fama: 1 }, vai: "guitarra",
        resultado: "Vocês tiram os terninhos. Vince guarda o dele no armário e faz um minuto de silêncio."
      }
    ]
  },

  inicio_numetal: {
    quando: "Seattle, maio de 1989",
    figura: "amplificador",
    titulo: "Cedo demais",
    texto: [
      "Você mostra a primeira música. Tem guitarra grave, grito, rima e um barulho que parece um portão.",
      "Sua mãe desce e pergunta se a guitarra está com defeito. Os vizinhos perguntam se a sua mãe está bem."
    ],
    escolhas: [
      {
        texto: "Insistir. Um dia o mundo vai entender",
        efeito: { som: 3, fama: -1, marca: "pioneiro" }, vai: "guitarra",
        resultado: "Você anota no caderno: \"Estamos certos, só chegamos cedo\". Moose anota: \"comprar pão\"."
      },
      {
        texto: "Colocar um DJ na banda",
        efeito: { fama: 2, moose: -1, marca: "dj" }, vai: "guitarra",
        resultado: "O único disponível é o primo do Vince, de 12 anos, com uma vitrola de brinquedo. Ele é muito bom. Ele cobra em figurinhas."
      },
      {
        texto: "Virar uma banda de metal, que já existe",
        efeito: { genero: "metal", fama: 1 }, vai: "guitarra",
        resultado: "Vocês tiram a rima e aumentam o cabelo. De repente, todo mundo entende."
      }
    ]
  },

  // A GUITARRA

  guitarra: {
    quando: "Seattle, julho de 1989",
    figura: "guitarra",
    titulo: "Dois minutos no mercado",
    texto: [
      "Você entra no mercado para comprar pilha. A guitarra fica no banco de trás.",
      "Quando você volta, o carro está lá. O vidro está lá. Até a moeda no painel está lá. A guitarra não.",
      "O primeiro show é em um mês."
    ],
    escolhas: [
      {
        texto: "Arrumar um emprego de garçom",
        efeito: {}, vai: "garcom",
        resultado: "O restaurante Camarão do Earl contrata você na hora. Ninguém perguntou se você tinha experiência. Isso deveria ter preocupado você."
      },
      {
        texto: "Pegar emprestada a guitarra da sua sobrinha",
        efeito: { som: -1, fama: 2, marca: "rosa" }, vai: "bar",
        resultado: "É rosa, tem um adesivo de unicórnio e metade do tamanho normal. Você parece um gigante triste. Ficou marcante."
      },
      {
        texto: "Procurar na loja de penhores", custo: 180,
        efeito: { som: 1 }, vai: "bar",
        resultado: "Tem uma igual à sua. Com o seu nome escrito atrás. O vendedor jura que é coincidência e não faz desconto."
      }
    ]
  },

  garcom: {
    quando: "Seattle, agosto de 1989",
    figura: "camarao",
    titulo: "Camarão do Earl",
    texto: [
      "O uniforme é uma fantasia de camarão. As antenas entram na sopa dos clientes. Earl diz que isso é \"parte da experiência\".",
      "Na mesa 9 tem um homem de terno que parece ser de gravadora. Na mesa 4 tem uma família de 13 pessoas dividindo uma batata."
    ],
    escolhas: [
      {
        texto: "Trabalhar quieto e fazer hora extra",
        efeito: { grana: 230, doug: -2 }, vai: "guitarra_nova",
        resultado: "Você ganha um bom dinheiro e um cheiro que não sai mais. Doug ligou três vezes querendo conversar. Você estava descascando camarão."
      },
      {
        texto: "Cantar os pedidos", risco: () => 0.55, vai: "guitarra_nova",
        certo: { efeito: { grana: 300, fama: 1 }, resultado: "\"Duas lagostas\" vira um sucesso no salão. As gorjetas triplicam e Earl chora de orgulho." },
        errado: { efeito: { grana: 60 }, resultado: "Você segura uma nota aguda perto de um aquário. Earl demite você com água até o joelho." }
      },
      {
        texto: "Dar atenção especial para a mesa 9",
        efeito: { grana: 110, marca: "mesa9" }, vai: "guitarra_nova",
        resultado: "Sua antena entra no vinho dele. Ele ri tanto que deixa um cartão: \"Gravadora Colosso. Me ligue quando não for um camarão\"."
      }
    ]
  },

  guitarra_nova: {
    quando: "Seattle, agosto de 1989",
    figura: "guitarra",
    titulo: "A guitarra nova",
    texto: ["Você tira a fantasia e entra na loja de instrumentos. O vendedor sente o cheiro e abre a janela."],
    escolhas: [
      { texto: "Comprar a boa", custo: 220, efeito: { som: 3 }, vai: "bar", resultado: "Ela é linda. Você dorme abraçado com ela. Sua mãe tira uma foto." },
      { texto: "Comprar a usada", custo: 90, efeito: { som: 1 }, vai: "bar", resultado: "O antigo dono escreveu \"DESCULPA\" atrás do braço. Você prefere não saber." },
      { texto: "Montar uma com peças do lixo", efeito: { som: -1, moose: 2, fama: 1 }, vai: "bar", resultado: "Moose ajuda. A guitarra tem um pedaço de porta e a maçaneta funciona. Ninguém sabe o que ela abre." }
    ]
  },

  // O PRIMEIRO SHOW

  bar: {
    quando: "Seattle, setembro de 1989",
    figura: "lampada",
    titulo: "O bar Alce Molhado",
    texto: (p) => [
      `Primeiro show de ${p.banda}. São 23 pessoas na plateia, sendo que 9 estão na fila do banheiro.`,
      "No meio da segunda música, puf. Acaba a luz. Fica tudo escuro, e só se ouve o Moose mastigando.",
      "Ninguém sabe de onde veio a comida."
    ],
    escolhas: [
      {
        texto: "Continuar no escuro, sem microfone",
        risco: (p) => p.som >= 5 ? 0.85 : 0.35, vai: (p) => p.sairam.doug ? "turne" : "tiffany",
        certo: { efeito: { fama: 3, todos: 1 }, resultado: "O bar inteiro bate palma no ritmo. Quem estava na fila do banheiro volta sem ter ido. É esse o tamanho do sucesso." },
        errado: { efeito: { fama: -1, vince: -1 }, resultado: "Sem ver nada, Vince canta a música inteira virado para a parede. A parede foi educada." }
      },
      {
        texto: "Ligar os faróis da van pela janela",
        efeito: { fama: 2, som: 1, marca: "farol" }, vai: (p) => p.sairam.doug ? "turne" : "tiffany",
        resultado: "Sheila, sua van de 1974, ilumina o palco como em um clipe. O motor faz um barulho estranho. Você decide que isso é problema do futuro."
      },
      {
        texto: "Procurar o disjuntor", risco: () => 0.55, vai: (p) => p.sairam.doug ? "turne" : "tiffany",
        certo: { efeito: { grana: 80, fama: 1 }, resultado: "A luz volta e o dono paga 80 dólares a mais. Ele oferece um emprego de eletricista. Paga melhor que a banda." },
        errado: { efeito: { todos: -1 }, resultado: "Você aperta o botão errado e liga o karaokê. Um senhor chamado Walter canta seis músicas. Ele é melhor que vocês." }
      }
    ]
  },

  tiffany: {
    quando: "Seattle, novembro de 1989",
    figura: "bateria",
    titulo: "O caderninho",
    texto: (p) => [
      "Tiffany abre o caderninho. O título é \"Motivos para o Doug sair da banda\". São 14 itens, com gráfico.",
      p.marcas.pandeiro
        ? "O item 6 é \"me deram um pandeiro e nenhum reconhecimento\"."
        : "O item 6 é \"ninguém me ofereceu nem um copo de água\".",
      p.moral.doug <= 4
        ? "Doug olha para o chão. Ele já trouxe a mochila."
        : "Doug olha para o chão. Depois olha para você, esperando que você diga alguma coisa."
    ],
    escolhas: [
      {
        texto: "Falar para o Doug tudo o que ele faz de bom",
        efeito: { doug: 4 }, vai: "turne",
        resultado: "\"Você acha mesmo?\", ele pergunta, já chorando. Vocês se abraçam por tempo demais. Tiffany risca um item. Sobraram 13."
      },
      {
        texto: "Contratar a Tiffany como empresária",
        efeito: { doug: 3, vince: -2, grana: 150, marca: "tiffany" }, vai: "turne",
        resultado: "Em uma tarde ela marca cinco shows, cobra três dívidas e faz o dono do Alce Molhado pedir desculpas. Você nem sabia do quê."
      },
      {
        texto: "\"Doug, é ela ou a banda\"", risco: (p) => p.moral.doug >= 7 ? 0.8 : 0.1, vai: "turne",
        certo: { efeito: { doug: 1, som: 1 }, resultado: "Doug escolhe a banda. Tiffany diz \"veremos\" e sai andando de costas, sem piscar." },
        errado: { efeito: { doug: -10 }, resultado: "\"Ela\", responde Doug, antes de você terminar a frase. Ele leva a bateria. Leva também o seu tapete." }
      }
    ]
  },

  // A TURNÊ

  turne: {
    quando: "Idaho, junho de 1990",
    figura: "van",
    titulo: "Sheila morreu",
    texto: (p) => [
      "Primeira turnê. Seis cidades, uma van e nenhum ar-condicionado.",
      p.marcas.farol
        ? "Lembra do barulho estranho no motor? O futuro chegou. Sheila solta um suspiro e para no meio do nada."
        : "Sheila solta um suspiro, uma fumaça em forma de coração e para no meio do nada.",
      "O show é em três horas, a onze quilômetros daqui."
    ],
    escolhas: [
      {
        texto: "Pagar um mecânico", custo: 150,
        efeito: { som: 1, todos: 1 }, vai: (p) => `meio_${p.genero}`,
        resultado: "O mecânico tira do motor três palhetas, uma meia e um sanduíche. Moose pergunta se ele vai jogar o sanduíche fora."
      },
      {
        texto: "Empurrar a van até a cidade",
        efeito: { fama: 2, todos: -1 }, vai: (p) => `meio_${p.genero}`,
        resultado: "Vocês chegam destruídos e empurrando. A cidade acha que é uma apresentação artística e aplaude a van."
      },
      {
        texto: "Pegar carona em um caminhão de galinhas",
        efeito: { fama: 2, moose: 2, vince: -3 }, vai: (p) => `meio_${p.genero}`,
        resultado: "Vocês sobem no palco cobertos de penas. Uma galinha veio junto e fica ao lado da bateria o show inteiro. Vince não fala com ninguém por dois dias."
      }
    ]
  },

  // 1991: O MUNDO MUDA, E CADA GÊNERO SENTE DE UM JEITO

  meio_grunge: {
    quando: "Seattle, outubro de 1991",
    figura: "disco",
    titulo: "Todo mundo quer Seattle",
    texto: [
      "O grunge explode. As gravadoras chegam à cidade com malas de dinheiro e contratam qualquer pessoa com o cabelo sujo.",
      "O carteiro já assinou. O cachorro está negociando."
    ],
    escolhas: [
      { texto: "Aproveitar a onda e dar entrevista para todo mundo", efeito: { fama: 4, som: -1 }, vai: "camarim", resultado: "Você diz \"tanto faz\" em 31 entrevistas. Uma revista elege a sua frase como a melhor do ano." },
      { texto: "Se trancar no porão e melhorar as músicas", efeito: { som: 4, vince: -1 }, vai: "camarim", resultado: "Três meses sem ver o sol. As músicas ficam ótimas. Vocês ficam meio transparentes." },
      { texto: "Desfilar flanela em uma loja chique", efeito: { grana: 350, vince: 2, som: -1, moose: -2 }, vai: "camarim", resultado: "A camisa custa 900 dólares e já vem rasgada. Moose reconhece: era a dele." }
    ]
  },

  meio_metal: {
    quando: "Seattle, outubro de 1991",
    figura: "disco",
    titulo: "O fim do laquê",
    texto: [
      "De um dia para o outro, todo mundo usa flanela. O preço do laquê despenca. Vince encontra uma mecha do próprio cabelo chorando no travesseiro.",
      "O metal perdeu espaço em Seattle, mas chegou uma carta do Japão. Lá, vocês têm um fã-clube com hino."
    ],
    escolhas: [
      { texto: "Cortar o cabelo e virar grunge", efeito: { genero: "grunge", fama: 3, moose: -3, vince: -1 }, vai: "camarim", resultado: "Vocês doam o cabelo. Dá para fazer onze perucas e um tapete. Moose diz que nunca vai esquecer isso." },
      { texto: "Resistir. Metal até o fim", efeito: { som: 4, moose: 2, fama: -1 }, vai: "camarim", resultado: "Sobram menos fãs, mas os que sobram tatuam o nome da banda. Um deles tatuou errado. Ele não quer falar sobre isso." },
      {
        texto: "Gastar o que têm e ir para o Japão", custo: 200, risco: () => 0.7, vai: "camarim",
        certo: { efeito: { fama: 5, grana: 350, todos: 1 }, resultado: "Dez mil pessoas cantam o hino do fã-clube. Vocês não conhecem a letra. É sobre o Moose." },
        errado: { efeito: { fama: 1, todos: -1 }, resultado: "O avião vai para o Japão. As malas vão para o Peru. Vocês tocam de quimono emprestado e com instrumentos de escola." }
      }
    ]
  },

  meio_rock: {
    quando: "Seattle, outubro de 1991",
    figura: "disco",
    titulo: "O comercial de picape",
    texto: [
      "Uma marca de picapes quer usar uma música de vocês na televisão. O roteiro tem uma águia, uma bandeira e um homem abraçando um pneu.",
      "Vince diz que prefere morrer. Depois pergunta quanto pagam."
    ],
    escolhas: [
      { texto: "Vender a música", efeito: { grana: 500, fama: 2, vince: -3 }, vai: "camarim", resultado: "Agora o país inteiro canta o refrão, só que com o nome da picape. Vocês nunca mais conseguem cantar a letra certa." },
      { texto: "Recusar com orgulho", efeito: { som: 3, vince: 2 }, vai: "camarim", resultado: "Vocês saem da reunião de cabeça erguida e voltam para buscar o Moose, que ficou nos salgadinhos." },
      {
        texto: "Exigir que a Sheila apareça no comercial", risco: () => 0.5, vai: "camarim",
        certo: { efeito: { grana: 300, fama: 4 }, resultado: "Sheila solta fumaça em forma de coração, ao vivo. O país se apaixona. A picape some da propaganda." },
        errado: { efeito: { fama: 1, grana: -50 }, resultado: "Sheila perde o freio e estaciona em cima da picape nova. Era o único modelo pronto." }
      }
    ]
  },

  meio_pospunk: {
    quando: "Seattle, outubro de 1991",
    figura: "disco",
    titulo: "A banda mais triste do estado",
    texto: [
      "Um crítico famoso escreve que vocês são \"a banda mais triste do estado de Washington\". Para vocês, é o maior elogio possível.",
      "Vince emoldura a página e tenta não sorrir na foto."
    ],
    escolhas: [
      { texto: "Fazer a turnê \"Sem Motivo\"", efeito: { fama: 3, som: 1, doug: -1 }, vai: "camarim", resultado: "Os fãs vão de preto, ficam parados e não aplaudem. No fim, um deles acena com a cabeça. Vocês choram no camarim." },
      { texto: "Tocar em uma galeria de arte", efeito: { grana: 280, som: 2 }, vai: "camarim", resultado: "Uma senhora compra o amplificador, achando que era uma escultura. Vocês não corrigem." },
      {
        texto: "Lançar uma música feliz, só para assustar", risco: () => 0.5, vai: "camarim",
        certo: { efeito: { fama: 5, vince: -1 }, resultado: "\"Terça de Sol\" vira um sucesso nas festas de criança. Vince precisa se deitar." },
        errado: { efeito: { fama: -2, todos: -1 }, resultado: "Os fãs se sentem traídos. Alguém deixa um guarda-chuva quebrado na sua porta. Você não sabe o que significa, mas dói." }
      }
    ]
  },

  meio_britpop: {
    quando: "Seattle, outubro de 1991",
    figura: "disco",
    titulo: "Ainda não funciona",
    texto: [
      "Faz dois anos que vocês insistem. O público fiel é formado por três pessoas, e uma é inglesa e só estava perdida.",
      "Ela diz que em Londres alguma coisa está começando. Enquanto isso, Seattle inteira virou grunge."
    ],
    escolhas: [
      { texto: "Agora sim, mudar para Londres", custo: 120, efeito: { vince: 2, marca: "londres" }, vai: "londres_chegada", resultado: "Vocês deixam a Sheila com a sua mãe. Ela vai plantar flores dentro." },
      { texto: "Virar grunge, mas manter o sotaque", efeito: { genero: "grunge", fama: 3, vince: -2 }, vai: "camarim", resultado: "Flanela por cima do terninho. Um crítico chama de \"confuso\". Outro chama de \"confuso, nota 10\"." },
      { texto: "Insistir mais um pouco", efeito: { som: 2, fama: -3, todos: -2 }, vai: "camarim", resultado: "Vocês servem chá no show para criar um clima. Jogam o chá em vocês. Estava quente." }
    ]
  },

  meio_numetal: {
    quando: "Seattle, outubro de 1991",
    figura: "disco",
    titulo: "Os meninos do skate",
    texto: (p) => [
      "Os adultos continuam não entendendo. Os adolescentes da pista de skate, por outro lado, já sabem as letras.",
      p.marcas.dj
        ? "O DJ fez 14 anos e pediu aumento: agora são figurinhas e um refrigerante."
        : "Um deles pergunta por que vocês não têm um DJ. Você não tem uma boa resposta."
    ],
    escolhas: [
      { texto: "Fazer um show na pista de skate", efeito: { fama: 4 }, vai: "camarim", resultado: "Duzentos adolescentes e nenhum joelho inteiro. Moose desce a rampa com o baixo na mão, sem querer. Ele é carregado como herói." },
      { texto: "Gravar uma fita e distribuir nas escolas", custo: 60, efeito: { fama: 2, som: 2 }, vai: "camarim", resultado: "Os diretores proíbem a fita. No dia seguinte, todos os alunos têm uma cópia." },
      { texto: "Desistir e virar grunge", efeito: { genero: "grunge", fama: 2, moose: -2 }, vai: "camarim", resultado: "Vocês trocam o boné pela flanela. Anos depois, isso vai doer." }
    ]
  },

  // LONDRES

  londres_chegada: {
    quando: "Londres, chuva",
    figura: "van",
    titulo: "Um quarto e uma cama",
    texto: (p) => [
      "Vocês alugam um quarto em cima de uma peixaria. São quatro pessoas, uma cama e uma goteira com ritmo melhor que o de vocês.",
      p.sairam.doug
        ? `${p.nomes.doug} dorme na banheira e diz que já morou em lugar pior.`
        : "Tiffany liga a cobrar todas as noites. Ela descobriu o número antes de vocês.",
      "O dono da peixaria empresta a van dele, o Nigel. Nigel tem cheiro de bacalhau e volante do lado errado."
    ],
    escolhas: [
      { texto: "Tocar em todos os pubs que deixarem", efeito: { fama: 3, som: 1, doug: -1 }, vai: "londres_irmaos", resultado: "São 19 pubs em 20 dias. No vigésimo, você toca dormindo. A crítica elogia a sua calma." },
      { texto: "Trabalhar de garçom de novo", efeito: { grana: 260, todos: -1 }, vai: "londres_irmaos", resultado: "Desta vez a fantasia é de bule. Você sente falta do camarão." },
      { texto: "Pagar as ligações da Tiffany e animar o Doug", custo: 40, efeito: { doug: 4 }, se: (p) => !p.sairam.doug, vai: "londres_irmaos", resultado: "Doug desliga o telefone sorrindo. \"Ela disse que odeia vocês um pouco menos.\" É o melhor dia da viagem." },
      { texto: "Estudar o sotaque com o dono da peixaria", efeito: { som: 2, vince: 1 }, vai: "londres_irmaos", resultado: "Vince aprende direitinho. Infelizmente, só frases sobre bacalhau." }
    ]
  },

  londres_irmaos: {
    quando: "Londres, mais chuva",
    figura: "microfone",
    titulo: "Os irmãos Gallows",
    texto: [
      "A banda rival tem dois irmãos que se odeiam. Eles brigam no palco, no ônibus e por carta, morando na mesma casa.",
      "Hoje eles pararam de brigar entre si. Decidiram brigar com vocês."
    ],
    escolhas: [
      {
        texto: "Responder pelo jornal", risco: () => 0.6, vai: "camarim",
        certo: { efeito: { fama: 5 }, resultado: "Você diz que eles tocam como quem procura a chave de casa. O país escolhe um lado. Metade é o seu." },
        errado: { efeito: { fama: 2, vince: -2 }, resultado: "O jornal troca as fotos. Agora todos acham que o Vince é o irmão mais velho. O irmão mais velho também acha." }
      },
      { texto: "Fazer os irmãos brigarem entre si de novo", efeito: { fama: 2, som: 2 }, vai: "camarim", resultado: "Você pergunta qual dos dois a mãe prefere. Eles somem por quatro meses e vocês ficam com as datas deles." },
      { texto: "Convidar os dois para um chá", efeito: { todos: 2, fama: 1 }, vai: "camarim", resultado: "Os três primeiros minutos são ótimos. Depois voa um bule. Mesmo assim, Moose achou os biscoitos excelentes." }
    ]
  },

  // O PRIMEIRO GRANDE SHOW

  camarim: {
    quando: (p) => p.marcas.londres ? "Festival de Mudford, 1993" : "Seattle, fevereiro de 1992",
    figura: "microfone",
    titulo: "O primeiro grande show",
    texto: (p) => [
      p.marcas.londres
        ? "Um festival na lama, 5 mil pessoas. Vocês tocam antes de uma lenda do rock que não sabe em que país está."
        : "Teatro lotado, 2 mil pessoas. Vocês abrem para os Old Coyotes, uma banda tão antiga que o baterista é o neto do baterista.",
      `Faltam dez minutos e ${p.nomes.vince} se trancou no banheiro. Ele diz que viu a plateia e que a plateia viu ele.`
    ],
    escolhas: [
      {
        texto: "Sentar do outro lado da porta e conversar",
        efeito: { vince: 3 }, vai: "entrada",
        resultado: "Você diz que também está com medo. A porta abre. Vocês saem de mãos dadas e soltam a mão rápido quando aparece alguém."
      },
      {
        texto: "Mentir que só tem 12 pessoas", risco: () => 0.5, vai: "entrada",
        certo: { efeito: { vince: 1, som: 1 }, resultado: "\"Ah, 12 eu aguento.\" As luzes cegam, ele não vê ninguém e canta como um anjo. Descobre a verdade só no estacionamento." },
        errado: { efeito: { vince: -2, som: -1 }, resultado: "Ele sobe no palco, conta até 13 e desmaia. Acorda na segunda música, no meio do refrão, e continua." }
      },
      {
        texto: "Cantar você mesmo", risco: (p) => p.som >= 9 ? 0.75 : 0.3, vai: "entrada",
        certo: { efeito: { fama: 2, som: 1, vince: -2 }, resultado: "Você canta bem. Bem demais. A porta do banheiro abre na hora, de puro ciúme." },
        errado: { efeito: { fama: -2, vince: 1 }, resultado: "Um cachorro responde lá de fora. A porta do banheiro abre: \"Deixa comigo, pelo amor de Deus\"." }
      }
    ]
  },

  entrada: {
    quando: (p) => p.marcas.londres ? "Festival de Mudford, 1993" : "Seattle, fevereiro de 1992",
    figura: "van",
    titulo: "Como vocês entram?",
    texto: (p) => [
      `O produtor pergunta como ${p.banda} vai entrar no palco. Ele tem uma prancheta e nenhuma paciência.`,
      `${p.nomes.moose} sugere entrar dirigindo ${p.marcas.londres ? "o Nigel" : "a Sheila"}. Todos riem. Depois todos param de rir e pensam no assunto.`
    ],
    escolhas: [
      {
        texto: (p) => `Entrar dirigindo ${p.marcas.londres ? "o Nigel" : "a Sheila"}`,
        efeito: { fama: 4, marca: "van_no_palco" }, vai: "meio_do_show",
        resultado: "A plateia enlouquece. Você freia no centro do palco, desliga o motor e faz pose. Ficou perfeito. Era só isso que tinha que acontecer."
      },
      { texto: "Entrar andando, como gente normal", efeito: { som: 2 }, vai: "meio_do_show", resultado: "Ninguém tropeça. Para vocês, já é um efeito especial." },
      {
        texto: "Descer do teto por uma corda", risco: () => 0.4, vai: "meio_do_show",
        certo: { efeito: { fama: 5 }, resultado: "Vocês descem como deuses. Moose desce mais rápido que os outros, mas como um deus também." },
        errado: { efeito: { fama: 2, todos: -1 }, resultado: "A corda trava a dois metros do chão. Vocês tocam a primeira música pendurados, girando devagar." }
      }
    ]
  },

  meio_do_show: {
    quando: (p) => p.marcas.londres ? "Festival de Mudford, 1993" : "Seattle, fevereiro de 1992",
    figura: (p) => p.marcas.van_no_palco ? "van" : "guitarra",
    titulo: (p) => p.marcas.van_no_palco ? "A van não liga mais" : "A corda arrebentou",
    texto: (p) => p.marcas.van_no_palco
      ? ["Terceira música. Vocês precisam tirar a van do palco e ela não liga. Ela morreu no meio do show, atravessada na frente da bateria.", "E o alarme dispara. Bem na balada."]
      : ["Terceira música, a melhor de vocês. No começo do solo, três cordas da guitarra arrebentam ao mesmo tempo.", "Uma delas acerta o cantor da banda principal, que assistia da lateral. Ele acha que é carinho."],
    escolhas: [
      {
        texto: (p) => p.marcas.van_no_palco ? "Tocar no ritmo do alarme" : "Fazer o solo com as cordas que sobraram",
        risco: (p) => Math.min(0.9, 0.2 + p.som * 0.06), vai: "resultado_show",
        certo: { efeito: { fama: 4, som: 1 }, resultado: "Encaixa certinho. O público acha que foi ensaiado. Você nunca vai contar a verdade." },
        errado: { efeito: { fama: -2, todos: -1 }, resultado: "Não encaixa. Não encaixa de um jeito que as pessoas vão lembrar por muito tempo." }
      },
      {
        texto: (p) => `Pedir um solo de bateria e resolver o problema`,
        risco: (p) => p.moral.doug >= 6 ? 0.9 : 0.35, vai: "resultado_show",
        certo: { efeito: { fama: 3, doug: 3 }, resultado: (p) => `${p.nomes.doug} esperou a vida inteira por isso. O solo dura sete minutos e o teatro fica de pé.` },
        errado: { efeito: { fama: -1, doug: -1 }, resultado: (p) => `${p.nomes.doug} está sem ânimo nenhum. O solo é uma batida. Uma. Ele olha para você e dá de ombros.` }
      },
      {
        texto: "Pedir desculpas e contar uma piada",
        efeito: { fama: 1, moose: 1 }, vai: "resultado_show",
        resultado: (p) => `A piada é ruim. ${p.nomes.moose} ri tanto que cai do palco. A plateia ri do tombo e perdoa tudo.`
      }
    ]
  },

  resultado_show: {
    quando: "No dia seguinte",
    figura: "disco",
    titulo: (p) => p.fama >= 14 ? "Saiu no jornal" : "Saiu no jornal, infelizmente",
    texto: (p) => p.fama >= 14
      ? [`"${p.banda} é a melhor coisa que eu já vi dar errado", diz a manchete.`, "O telefone da sua mãe não para de tocar. Ela atende todas as ligações como \"escritório da banda\"."]
      : [`"Havia uma banda no palco antes da banda", diz o jornal. O nome de vocês saiu errado.`, `${p.nomes.vince} está deitado no chão da cozinha. ${p.nomes.moose} está comendo por cima dele.`],
    escolhas: [
      { texto: "Atender a gravadora", se: (p) => p.fama >= 14, efeito: { todos: 1 }, vai: "gravadora", resultado: "\"Queremos conversar sobre um disco.\" Você tampa o telefone e grita. Todos ouvem do outro lado do telefone, porque você tampou o lado errado." },
      { texto: "Mandar uma fita para todas as gravadoras do país", custo: 80, se: (p) => p.fama < 14, efeito: { fama: 2 }, vai: "gravadora", resultado: "Vocês recebem 41 recusas, um cupom de pizza e uma resposta. A pizza estava boa." },
      { texto: "Juntar a banda e jurar que não acabou", se: (p) => p.fama < 14, efeito: { todos: 1, som: 1 }, vai: "gravadora", resultado: "Vocês juntam as mãos e gritam o nome da banda. Cada um grita em um momento diferente. Mas gritam." },
      { texto: "Largar tudo e voltar para o Camarão do Earl", se: (p) => p.fama < 14, efeito: {}, vai: "fim_garcom", resultado: "Você liga para o Earl. Ele guardou as suas antenas." }
    ]
  },

  // A GRAVADORA E O DISCO

  gravadora: {
    quando: (p) => p.marcas.londres ? "Londres, 1993" : "Seattle, 1992",
    figura: "disco",
    titulo: "O contrato",
    texto: (p) => [
      "O Selo Lavanderia grava discos no fundo de uma lavanderia. O dono é gente boa e as roupas saem limpas.",
      p.fama >= 14 || p.marcas.mesa9
        ? "A Gravadora Colosso ocupa um prédio de 40 andares. A recepção tem uma cachoeira. O contrato tem 212 páginas."
        : "A Gravadora Colosso tem 40 andares e não atendeu a sua ligação em nenhum deles."
    ],
    escolhas: [
      { texto: "Assinar com o Selo Lavanderia", efeito: { som: 3, grana: 120, todos: 1, marca: "lavanderia" }, vai: "estudio", resultado: "O contrato foi escrito em um guardanapo: \"não briguem perto das secadoras\". Todos assinam." },
      { texto: "Assinar com a Colosso", se: (p) => p.fama >= 14 && !p.marcas.tiffany, efeito: { grana: 800, marca: "colosso" }, vai: "letras_miudas", resultado: "O dinheiro cai na hora. A caneta era de ouro, e o Moose está mastigando ela." },
      { texto: "Mandar a Tiffany negociar com a Colosso", se: (p) => p.marcas.tiffany && !p.sairam.doug, efeito: { grana: 1000, fama: 2, som: 1, marca: "colosso" }, vai: "estudio", resultado: "Ela entra sozinha com o caderninho. Quarenta minutos depois, o presidente sai abatido e pede água. Vocês ganharam até a cachoeira." },
      { texto: "Ligar para o homem da mesa 9", se: (p) => p.marcas.mesa9, efeito: { grana: 500, som: 2, marca: "colosso" }, vai: "estudio", resultado: "\"O camarão!\", ele grita. Ele tira do contrato todas as partes ruins. Sobram duas páginas." }
    ]
  },

  letras_miudas: {
    quando: (p) => p.marcas.londres ? "Londres, 1993" : "Seattle, 1992",
    figura: "disco",
    titulo: "Página 147",
    texto: [
      "Você resolve ler o contrato no banheiro. Na página 147, em letras minúsculas, está escrito que a gravadora é dona do nome da banda, das músicas e \"do baixista, se necessário\"."
    ],
    escolhas: [
      {
        texto: "Fingir que não leu", risco: () => 0.45, vai: "estudio",
        certo: { efeito: { grana: 100 }, resultado: "Ninguém na Colosso leu também. Você descobre que o contrato foi copiado de uma empresa de aspiradores." },
        errado: { efeito: {}, vai: "fim_contrato", resultado: "Na segunda-feira, vocês chegam ao estúdio e já tem uma banda lá dentro. Com o nome de vocês." }
      },
      { texto: "Contratar o primo advogado do Moose", custo: 150, efeito: { som: 1, moose: 1 }, vai: "estudio", resultado: "Ele se formou por correspondência e usa gravata de clipe. Ganha a causa em oito minutos. Ninguém sabe como, nem ele." },
      { texto: "Devolver metade do dinheiro e ficar com o nome", custo: 400, efeito: { todos: 1, fama: 1 }, vai: "estudio", resultado: "Dói na conta, mas o nome é de vocês. O Moose também." }
    ]
  },

  estudio: {
    quando: "No estúdio",
    figura: "amplificador",
    titulo: "Gravando o primeiro disco",
    texto: (p) => [
      p.marcas.lavanderia
        ? "O estúdio fica entre duas máquinas de lavar. Se alguém centrifugar, a bateria some."
        : "O estúdio tem 300 botões. Pediram para vocês não encostarem em 299.",
      "Agora falta decidir como gravar."
    ],
    escolhas: [
      { texto: "Chamar um produtor famoso", custo: 350, efeito: { som: 4, todos: -1 }, vai: "gato", resultado: "Ele usa óculos escuros de madrugada e pede 94 vezes a mesma nota. A 95ª ficou linda. Ele usou a primeira." },
      { texto: "Gravar tudo ao vivo em três dias", efeito: { som: 2, todos: 1 }, vai: "gato", resultado: "Dá para ouvir um espirro na faixa 4 e uma discussão sobre pizza na faixa 7. Os fãs vão amar as duas." },
      {
        texto: "Gravar no porão da sua mãe, em segredo", risco: () => 0.6, vai: "gato",
        certo: { efeito: { som: 3, fama: 2, marca: "mae" }, resultado: "Sua mãe grita \"o jantar está pronto\" no fim da última música. Fica no disco. É a melhor parte." },
        errado: { efeito: { som: -1, grana: -40 }, resultado: "O amplificador que dá choque finalmente dá o choque. A fita apaga e vocês regravam correndo." }
      }
    ]
  },

  gato: {
    quando: "No estúdio, de madrugada",
    figura: "microfone",
    titulo: "O poema do gato",
    texto: (p) => [
      `${p.nomes.vince} quer colocar no disco um poema de 14 minutos sobre o gato dele. O gato se chama Senhor Bigodes e está vivo. O poema é de luto.`,
      "\"É para quando acontecer\", ele explica."
    ],
    escolhas: [
      { texto: "Colocar o poema inteiro", efeito: { vince: 4, som: -2, marca: "gato" }, vai: "musica", resultado: "Todos choram na gravação. O gato também está presente e parece ofendido." },
      { texto: "Esconder o poema depois da última música", efeito: { vince: 1, fama: 1, marca: "gato" }, vai: "musica", resultado: "Quem esquecer o disco tocando vai levar um susto com uma voz sussurrando \"ração\". Perfeito." },
      { texto: "Dizer que não, de jeito nenhum", efeito: { vince: -4, som: 2 }, vai: "musica", resultado: "Ele sai batendo a porta. Volta para pegar o casaco. Sai batendo a porta de novo." }
    ]
  },

  musica: {
    quando: "Na sala de reunião",
    figura: "disco",
    titulo: "A música de trabalho",
    texto: ["Uma música vai tocar nas rádios e decidir se vocês viram uma banda ou uma história para contar no Natal. Qual vai ser?"],
    escolhas: [
      { texto: (p) => p.marcas.londres ? "\"Bacalhau e Solidão\", a engraçada" : "\"Sheila Não Pega\", a engraçada", efeito: { fama: 3 }, vai: "capa", resultado: "É sobre a van, mas metade do país acha que é sobre um divórcio. Vocês recebem cartas muito emocionantes." },
      {
        texto: "A balada, que faz até o Moose chorar", risco: (p) => ["rock", "britpop", "pospunk"].includes(p.genero) ? 0.8 : 0.4, vai: "capa",
        certo: { efeito: { fama: 4, som: 1 }, resultado: "Vira a música mais pedida em casamentos e, no mesmo mês, em separações." },
        errado: { efeito: { fama: -1, moose: -1 }, resultado: "Seu público não esperava ternura. Um fã pede o dinheiro de volta e um abraço." }
      },
      {
        texto: "A mais pesada, sem medo", risco: (p) => ["grunge", "metal", "numetal"].includes(p.genero) ? 0.8 : 0.35, vai: "capa",
        certo: { efeito: { fama: 4, som: 1 }, resultado: "Uma rádio toca e perde os vidros da janela. As outras rádios ficam com inveja e tocam também." },
        errado: { efeito: { fama: -2 }, resultado: "A rádio toca uma vez, pede desculpas aos ouvintes e coloca o som de um riacho." }
      }
    ]
  },

  capa: {
    quando: "Na gráfica",
    figura: "disco",
    titulo: "A capa do disco",
    texto: ["A gráfica fecha em uma hora. Vocês tiveram seis meses para pensar na capa. Ninguém pensou na capa."],
    escolhas: [
      { texto: (p) => `Uma foto de ${p.nomes.moose} dormindo com um sanduíche`, efeito: { fama: 2, moose: 2 }, vai: (p) => p.genero === "numetal" ? "espera" : "lancamento", resultado: "Trinta anos depois, isso vai estar em camisetas. Hoje, o dono da gráfica só pergunta se está tudo bem em casa." },
      { texto: "Um retrato sério, todos olhando para o lado", efeito: { som: 1, vince: 2 }, vai: (p) => p.genero === "numetal" ? "espera" : "lancamento", resultado: "Cada um olha para um lado diferente. Parece que vocês perderam um ônibus, cada um o seu." },
      {
        texto: "Deixar a capa em branco e dizer que é arte", risco: () => 0.5, vai: (p) => p.genero === "numetal" ? "espera" : "lancamento",
        certo: { efeito: { fama: 4 }, resultado: "\"Genial\", diz um crítico. \"O vazio de uma geração.\" Vocês concordam bem sérios." },
        errado: { efeito: { fama: -1 }, resultado: "As lojas acham que veio com defeito e devolvem duas mil cópias. Sua mãe faz porta-copos." }
      }
    ]
  },

  espera: {
    quando: "Seattle, 1992",
    figura: "disco",
    titulo: "O disco certo na hora errada",
    texto: ["O disco está pronto e é muito bom. O problema é o calendário. O dono da gravadora ouve, fica pálido e diz: \"Isso aqui é música de 1994\"."],
    escolhas: [
      { texto: "Lançar agora mesmo", efeito: { fama: -3, som: 1 }, vai: "lancamento", resultado: "As lojas não sabem em que prateleira colocar. Uma coloca em \"ferramentas\"." },
      { texto: "Guardar o disco e esperar dois anos", efeito: { fama: 4, todos: -2 }, vai: "lancamento", resultado: "Vocês passam dois anos servindo camarão. Em 1994, outras bandas começam a soar igual. O mundo finalmente está pronto." }
    ]
  },

  lancamento: {
    quando: "O dia do lançamento",
    figura: "disco",
    titulo: "Chegou às lojas",
    texto: (p) => {
      const nota = notaDoDisco(p);
      if (nota >= NOTA_SUCESSO) return [`O disco de ${p.banda} vende tudo em um dia. A fila dá a volta no quarteirão, e a sua mãe está nela, disfarçada, pela terceira vez.`, "O telefone toca. É sobre um estádio."];
      if (nota >= NOTA_MEDIA) return ["O disco vende mais ou menos. Mais em alguns lugares, menos em quase todos.", "Ele ainda pode decolar, mas vai precisar de um empurrão. Vocês têm experiência com empurrar coisas."];
      return ["O disco vende 214 cópias. Sua mãe comprou 200.", "A gravadora liga e fala com a voz que as pessoas usam no hospital."];
    },
    escolhas: [
      { texto: "Atender a ligação do estádio", se: (p) => notaDoDisco(p) >= NOTA_SUCESSO, efeito: { todos: 2, grana: 2000 }, vai: "estadio", resultado: "\"Sessenta mil lugares\", diz a voz. Você pergunta se dá para fazer por menos gente. Não dá." },
      {
        texto: "Tocar na televisão, ao vivo", se: (p) => meioDisco(p), risco: (p) => Math.min(0.85, 0.25 + (notaDoDisco(p) - NOTA_MEDIA) * 0.05), vai: "estadio",
        certo: { efeito: { fama: 6, grana: 1000, todos: 1 }, resultado: (p) => `${p.nomes.moose} come a planta do cenário achando que era salada. O país inteiro vê. No dia seguinte, o disco esgota.` },
        errado: { efeito: {}, vai: "fim_fracasso", resultado: "O apresentador erra o nome da banda. Depois erra de novo. Depois desiste e chama os comerciais." }
      },
      {
        texto: "Vender o disco de porta em porta", se: (p) => meioDisco(p), risco: (p) => Math.min(...Object.values(p.moral)) >= 5 ? 0.65 : 0.25, vai: "estadio",
        certo: { efeito: { fama: 5, grana: 600, todos: 1 }, resultado: "Vocês batem em 4 mil portas e tocam na varanda de quem deixar. Uma das portas é a de um apresentador de rádio. Pronto." },
        errado: { efeito: {}, vai: "fim_fracasso", resultado: "Sem união, cada um vai para um bairro. Moose entra para jantar na primeira casa e nunca mais sai." }
      },
      { texto: "Atender a gravadora", se: (p) => notaDoDisco(p) < NOTA_MEDIA, efeito: {}, vai: "fim_fracasso", resultado: "\"A gente gostou muito de vocês como pessoas\", diz ela." }
    ]
  },

  // O GRANDE SHOW

  estadio: {
    quando: "O grande show",
    figura: "lampada",
    titulo: "Sessenta mil pessoas",
    texto: (p) => [
      `Um estádio inteiro grita "${p.banda}". ${p.nomes.moose} chora. ${p.nomes.vince} chora. Você diz que é alergia.`,
      "No meio da segunda música, puf. Acaba a luz. Igualzinho ao Alce Molhado, só que com 59.977 pessoas a mais.",
      "Desta vez você sabe o que fazer."
    ],
    escolhas: [
      { texto: "Tocar no escuro, com o estádio cantando junto", efeito: {}, vai: "vitoria_coro", resultado: "Sessenta mil vozes cobrem o silêncio. Você para de tocar só para ouvir." },
      { texto: (p) => `Ligar os faróis ${p.marcas.londres ? "do Nigel" : "da Sheila"}`, efeito: {}, vai: "vitoria_van", resultado: "Você gira a chave e pede com carinho. Uma vez, nada. Duas, nada. Na terceira, dois faróis tortos iluminam o estádio." },
      { texto: "Mandar a Tiffany falar com a companhia de luz", se: (p) => p.marcas.tiffany && !p.sairam.doug, efeito: {}, vai: "vitoria_tiffany", resultado: "Ela pega o telefone e diz só uma palavra: \"Agora\". A luz volta no estádio e em três bairros que nem tinham apagado." },
      { texto: "Pular na plateia, no escuro", efeito: {}, vai: "vitoria_gesso", resultado: "Você voa. É o momento mais bonito da sua vida. No escuro, porém, ninguém viu você pular." }
    ]
  },

  // QUANDO ALGUÉM SAI DA BANDA

  saiu_doug: {
    quando: "Um bilhete na bateria",
    figura: "bateria",
    titulo: "Doug foi embora",
    texto: ["O bilhete diz: \"Estou indo. Ninguém aqui me dá valor. A Tiffany me ajudou a escrever isso\". A letra é toda da Tiffany.", "Vocês precisam de alguém para a bateria."],
    escolhas: [
      { texto: "Chamar Kevin, de 15 anos, que toca muito", efeito: { som: 1, troca: ["doug", "Kevin"] }, vai: (p) => p.depois, resultado: "Kevin é excelente. Kevin precisa estar em casa às dez." },
      { texto: "Chamar Walter, o senhor do karaokê", efeito: { fama: 1, troca: ["doug", "Walter"] }, vai: (p) => p.depois, resultado: "Walter tem 71 anos e tocou em uma banda militar. Ele acha vocês todos moles." }
    ]
  },

  saiu_vince: {
    quando: "Um poema na porta",
    figura: "microfone",
    titulo: "Vince foi embora",
    texto: ["Vince deixou a banda por \"diferenças artísticas\". Ele explica as diferenças em um poema de 9 páginas, colado na sua porta com chiclete.", "Falta alguém para cantar."],
    escolhas: [
      { texto: "Chamar Chuck, o cantor da churrascaria", efeito: { fama: 1, troca: ["vince", "Chuck"] }, vai: (p) => p.depois, resultado: "Chuck canta bem e termina toda música com \"bom apetite\"." },
      { texto: "Fazer um teste com 40 candidatos", custo: 60, efeito: { som: 2, troca: ["vince", "Randy"] }, vai: (p) => p.depois, resultado: "Trinta e nove cantam mal. Randy só tinha entrado para perguntar as horas. Está contratado." }
    ]
  },

  saiu_moose: {
    quando: "A geladeira está vazia",
    figura: "guitarra",
    titulo: "Moose foi embora",
    texto: ["Você percebe porque sobrou comida. Moose saiu sem falar nada, o que no caso dele demorou uma semana para alguém notar.", "Falta alguém no baixo."],
    escolhas: [
      { texto: "Chamar Bruce, o irmão do Moose", efeito: { som: 2, troca: ["moose", "Bruce"] }, vai: (p) => p.depois, resultado: "Ele toca melhor, fala menos e come mais. Vocês nem sabiam que era possível." },
      { texto: "Implorar para o Moose voltar, com pizza", custo: 40, efeito: { fama: 0, volta: "moose" }, vai: (p) => p.depois, resultado: "São quatro pizzas. Na terceira, ele já perdoou. A quarta foi por garantia." }
    ]
  },

  // FINAIS

  fim_separou: {
    fim: "derrota", figura: "bateria", titulo: "Cada um para o seu lado",
    texto: (p) => [`Já saiu gente demais. Sobrou você, um lençol pintado e o amplificador que dá choque.`, `${p.banda} acaba em uma terça-feira, sem nenhum anúncio. O bar Alce Molhado só percebe em outubro.`, "Quem sabe na próxima você elogia mais as pessoas."]
  },
  fim_garcom: {
    fim: "derrota", figura: "camarao", titulo: "Camarão do mês",
    texto: () => ["Você volta para o restaurante e vira funcionário do mês. Depois do ano. Depois sócio.", "Às vezes toca uma música de vocês no rádio da cozinha. É a sua fita. Você que colocou.", "A banda acabou, mas o molho é excelente."]
  },
  fim_contrato: {
    fim: "derrota", figura: "disco", titulo: "Vocês, sem vocês",
    texto: (p) => [`A nova ${p.banda} tem quatro modelos que nunca seguraram um instrumento. Um deles está com o baixo de cabeça para baixo.`, "Eles vendem 9 milhões de discos. Você compra um. É bom, infelizmente.", "Da próxima vez, leia a página 147."]
  },
  fim_fracasso: {
    fim: "derrota", figura: "disco", titulo: "O disco virou porta-copo",
    texto: (p) => ["O disco não aconteceu. As cópias que sobraram viram porta-copos no Alce Molhado, e são ótimos porta-copos.", `Anos depois, alguém encontra um deles em um brechó, limpa a marca de cerveja e escuta. Acha que ${p.banda} era a maior banda do mundo.`, "Mas aí já era tarde."]
  },
  vitoria_coro: {
    fim: "vitoria", figura: "microfone", titulo: "Sessenta mil vozes",
    texto: () => ["Quando a luz volta, ninguém liga para a luz. O estádio canta mais três músicas sem vocês tocarem uma nota.", "No camarim, já existe um segundo disco para gravar e uma turnê mundial para sobreviver."]
  },
  vitoria_van: {
    fim: "vitoria", figura: "van", titulo: "A van pegou",
    texto: (p) => [`${p.marcas.londres ? "Nigel" : "Sheila"} ilumina o show inteiro e só morre no último acorde, na hora certa, como uma artista.`, "Ela vai para um museu do rock. A banda vai para uma turnê mundial, de avião, o que todos acham muito menos emocionante."]
  },
  vitoria_tiffany: {
    fim: "vitoria", figura: "lampada", titulo: "Quem manda é a Tiffany",
    texto: () => ["No fim do show, Tiffany abre o caderninho e risca o último dos 14 itens. Depois vira a página. O novo título é \"Turnê mundial\".", "Doug é o homem mais feliz do planeta. Ela deu a ele 15 minutos para comemorar."]
  },
  vitoria_gesso: {
    fim: "vitoria", figura: "guitarra", titulo: "Vitória com gesso",
    texto: () => ["Duas costelas, um pé e o orgulho. Você termina o show deitado em uma maca, tocando, e é a foto mais famosa da década.", "A turnê mundial começa em três meses. O médico disse seis. Vocês combinaram três."]
  }
};

const primeiraCena = "genero";

// Nota que o disco precisa para vender bem ou mais ou menos
const NOTA_SUCESSO = 43;
const NOTA_MEDIA = 35;

// Quanto a época ajuda ou atrapalha cada gênero
const pesoDoGenero = { grunge: 3, rock: 1, britpop: 1, pospunk: -1, metal: -2, numetal: -4 };

// O disco soma o que a banda tem de som, de fama e de amizade
function notaDoDisco(p) {
  const amizade = (p.moral.vince + p.moral.moose + p.moral.doug) / 3;
  const peso = p.genero === "britpop" && !p.marcas.londres ? -12 : pesoDoGenero[p.genero];
  return p.som + p.fama + amizade + peso;
}

function meioDisco(p) {
  const nota = notaDoDisco(p);
  return nota >= NOTA_MEDIA && nota < NOTA_SUCESSO;
}

// Frases do final feliz, conforme o que aconteceu na partida
function lembrancas(p) {
  const frases = [];
  if (p.marcas.rosa) frases.push("A guitarra rosa foi leiloada por 80 mil dólares. Sua sobrinha quer 90%.");
  if (p.marcas.gato) frases.push("O Senhor Bigodes tem mais fãs que o baixista.");
  if (p.marcas.mae) frases.push("\"O jantar está pronto\" é o verso mais cantado do disco.");
  if (p.marcas.mesa9) frases.push("Todo ano você manda um camarão para o homem da mesa 9.");
  if (p.sairam.doug) frases.push("Doug viu o show pela televisão. Tiffany disse que o som estava alto.");
  else if (!p.marcas.tiffany) frases.push("Tiffany estava na primeira fila, com o cronômetro. No bis, ela esqueceu de apertar.");
  if (p.sairam.vince) frases.push("Vince lançou um disco solo de poemas. Vendeu bem na família.");
  if (p.sairam.moose) frases.push("Moose abriu um restaurante. É o melhor cliente.");
  if (p.marcas.dj) frases.push("O DJ tirou a carteira de motorista na semana do show.");
  return frases.slice(0, 3);
}
