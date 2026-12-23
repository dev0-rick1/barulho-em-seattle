const $ = (id) => document.getElementById(id);

const SALVO = "barulho-partida";
const FINAIS = "barulho-finais";
const SOM = "barulho-som";

const nomesProntos = [
  "Wet Sock", "Grandma's Amplifier", "Empty Fridge", "Pocket Thunder",
  "Suspicious Pigeon", "Five Minutes Late", "Mild Electric Shock", "Sad Lasagna",
  "The Unpaid Bills", "Basement Flood"
];

const nomeDoEfeito = { grana: "Dinheiro", som: "Som", fama: "Fama", todos: "Banda toda" };
const totalDeFinais = Object.values(cenas).filter((cena) => cena.fim).length;

let partida = null;

// REGRAS

function novaPartida(banda) {
  return {
    banda,
    genero: null,
    cena: primeiraCena,
    depois: null,
    grana: 200,
    som: 3,
    fama: 1,
    nomes: { vince: "Vince", moose: "Moose", doug: "Doug" },
    moral: { vince: 6, moose: 6, doug: 5 },
    semAtencao: 0,
    sairam: {},
    marcas: {}
  };
}

const ler = (valor, p) => (typeof valor === "function" ? valor(p) : valor);

// Quem entrou no lugar de alguém passa a aparecer no texto
function trocarNomes(texto, p) {
  return texto.replace(/\b(Vince|Moose|Doug)\b/g, (nome) => p.nomes[nome.toLowerCase()]);
}

function escolhasDisponiveis(p) {
  return cenas[p.cena].escolhas.filter((escolha) => !escolha.se || escolha.se(p));
}

function aplicarEfeito(efeito, p) {
  const mudancas = [];
  const limitar = (n) => Math.max(0, Math.min(10, n));

  for (const [chave, valor] of Object.entries(efeito)) {
    if (chave === "genero") p.genero = valor;
    else if (chave === "marca") p.marcas[valor] = true;
    else if (chave === "troca") {
      const [quem, nome] = valor;
      p.nomes[quem] = nome;
      p.moral[quem] = 7;
      p.sairam[quem] = true;
    } else if (chave === "volta") {
      p.moral[valor] = 5;
    } else if (chave === "todos") {
      for (const quem in p.moral) p.moral[quem] = limitar(p.moral[quem] + valor);
      mudancas.push([nomeDoEfeito.todos, valor]);
    } else if (chave in p.moral) {
      p.moral[chave] = limitar(p.moral[chave] + valor);
      mudancas.push([p.nomes[chave], valor]);
    } else if (valor) {
      p[chave] = Math.max(0, p[chave] + valor);
      mudancas.push([nomeDoEfeito[chave], valor]);
    }
  }
  return mudancas;
}

// Três escolhas seguidas sem animar o Doug e ele desanima
function cuidarDoDoug(efeito, mudancas, p) {
  if (p.sairam.doug || p.marcas.tiffany) return;
  if (efeito.doug || efeito.todos > 0) {
    p.semAtencao = 0;
  } else if (++p.semAtencao === 3) {
    p.semAtencao = 0;
    p.moral.doug = Math.max(0, p.moral.doug - 2);
    mudancas.push(["Doug se sentiu ignorado", -2]);
  }
}

// Aplica a escolha e devolve o que aconteceu
function escolher(escolha, p) {
  let ramo = escolha;
  if (escolha.risco) ramo = Math.random() < escolha.risco(p) ? escolha.certo : escolha.errado;

  const nomesAntes = { ...p, nomes: { ...p.nomes } };
  if (escolha.custo) p.grana -= escolha.custo;
  const mudancas = aplicarEfeito(ramo.efeito, p);
  if (escolha.custo) mudancas.unshift([nomeDoEfeito.grana, -escolha.custo]);

  cuidarDoDoug(ramo.efeito, mudancas, p);

  let proxima = ler(ramo.vai ?? escolha.vai, p);
  if (!cenas[proxima].fim) {
    const quemSaiu = Object.keys(p.moral).filter((quem) => p.moral[quem] <= 0);
    const totalFora = quemSaiu.length + Object.keys(p.sairam).length;
    if (quemSaiu.length && (totalFora >= 2 || p.sairam[quemSaiu[0]])) {
      proxima = "fim_separou";
    } else if (quemSaiu.length) {
      p.depois = proxima;
      proxima = `saiu_${quemSaiu[0]}`;
    }
  }

  const ehSaida = p.cena.startsWith("saiu_");
  const texto = ler(ramo.resultado, p);
  p.cena = proxima;
  return {
    texto: ehSaida ? texto : trocarNomes(texto, nomesAntes),
    mudancas,
    deuErrado: Boolean(escolha.risco) && ramo === escolha.errado
  };
}

// MEMÓRIA DO NAVEGADOR

function lerMemoria(chave, padrao) {
  try {
    return JSON.parse(localStorage.getItem(chave)) ?? padrao;
  } catch {
    return padrao;
  }
}

function guardar(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    // Sem espaço ou em aba anônima, o jogo continua sem salvar
  }
}

// TELA

function criar(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

function mostrarTela(nome) {
  for (const tela of ["abertura", "jogo"]) $(tela).hidden = tela !== nome;
}

function mostrarFigura(id) {
  $("figura-uso").setAttribute("href", `#fig-${id}`);
}

function escreverTexto(paragrafos) {
  $("texto").replaceChildren(...paragrafos.map((p) => criar("p", "", p)));
}

function humor(moral) {
  if (moral >= 9) return "Faria tudo pela banda";
  if (moral >= 6) return "De boa";
  if (moral >= 4) return "Reclamando baixinho";
  if (moral >= 2) return "Reclamando alto";
  return "Procurando outra banda";
}

function mostrarPainel() {
  const p = partida;
  $("grana").textContent = `US$ ${p.grana.toLocaleString("pt-BR")}`;
  for (const chave of ["som", "fama"]) {
    const nivel = Math.min(p[chave], 25);
    $(chave).style.setProperty("--nivel", nivel / 25);
    $(`${chave}-numero`).textContent = p[chave];
  }
  const papeis = { vince: "voz", moose: "baixo", doug: "bateria" };
  $("integrantes").replaceChildren(...Object.keys(papeis).map((quem) => {
    const item = criar("li", p.moral[quem] < 4 ? "irritado" : "");
    const nome = criar("strong", "", p.nomes[quem]);
    item.append(nome, criar("span", "papel", papeis[quem]), criar("span", "humor", humor(p.moral[quem])));
    return item;
  }));
}

function irParaOTopo() {
  $("titulo").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function mostrarCena() {
  const p = partida;
  const cena = cenas[p.cena];
  document.body.dataset.genero = p.genero ?? "";
  $("logo").textContent = p.banda;
  $("genero").textContent = p.genero ? generos[p.genero] : "";
  $("mudancas").replaceChildren();
  $("panfleto").classList.remove("resultado", "deu-errado", "final", "vitoria");
  mostrarPainel();
  guardar(SALVO, p);

  somDaCena(p);

  if (cena.fim) return mostrarFinal(cena);

  const nomear = (texto) => (p.cena.startsWith("saiu_") ? texto : trocarNomes(texto, p));
  mostrarFigura(ler(cena.figura, p));
  $("quando").textContent = ler(cena.quando, p);
  $("titulo").textContent = nomear(ler(cena.titulo, p));
  escreverTexto(ler(cena.texto, p).map(nomear));

  $("escolhas").replaceChildren(...escolhasDisponiveis(p).map((escolha) => {
    const botao = criar("button");
    botao.type = "button";
    botao.append(criar("span", "", nomear(ler(escolha.texto, p))));
    if (escolha.custo) {
      const falta = escolha.custo > p.grana;
      botao.disabled = falta;
      botao.append(criar("small", "", falta ? `Custa US$ ${escolha.custo}, falta dinheiro` : `Custa US$ ${escolha.custo}`));
    } else if (escolha.risco) {
      botao.append(criar("small", "", "Pode dar errado"));
    }
    botao.addEventListener("click", () => mostrarResultado(escolher(escolha, p)));
    return botao;
  }));
  irParaOTopo();
}

function mostrarResultado({ texto, mudancas, deuErrado }) {
  guardar(SALVO, partida);
  somDoResultado(partida);
  mostrarPainel();
  document.body.dataset.genero = partida.genero ?? "";
  $("genero").textContent = partida.genero ? generos[partida.genero] : "";
  $("panfleto").classList.add("resultado");
  $("panfleto").classList.toggle("deu-errado", deuErrado);
  $("titulo").textContent = deuErrado ? "Deu errado" : "E então...";
  escreverTexto([texto]);
  $("mudancas").replaceChildren(...mudancas.map(([nome, valor]) =>
    criar("li", valor < 0 ? "perdeu" : "ganhou", `${nome} ${valor > 0 ? "+" : "−"}${Math.abs(valor)}`)
  ));
  const botao = criar("button", "", "Continuar");
  botao.type = "button";
  botao.addEventListener("click", mostrarCena);
  $("escolhas").replaceChildren(botao);
  irParaOTopo();
}

function mostrarFinal(cena) {
  const p = partida;
  const venceu = cena.fim === "vitoria";
  const vistos = new Set(lerMemoria(FINAIS, []));
  vistos.add(p.cena);
  guardar(FINAIS, [...vistos]);
  localStorage.removeItem(SALVO);

  $("panfleto").classList.add("final");
  $("panfleto").classList.toggle("vitoria", venceu);
  mostrarFigura(cena.figura);
  $("quando").textContent = venceu ? "Missão concluída" : "Game over";
  $("titulo").textContent = trocarNomes(cena.titulo, p);
  escreverTexto([
    ...cena.texto(p).map((texto) => trocarNomes(texto, p)),
    ...(venceu ? lembrancas(p) : []),
    `Finais que você já viu: ${vistos.size} de ${totalDeFinais}.`
  ]);
  const botao = criar("button", "", venceu ? "Montar outra banda" : "Tentar de novo");
  botao.type = "button";
  botao.addEventListener("click", mostrarAbertura);
  $("escolhas").replaceChildren(botao);
  irParaOTopo();
}

function mostrarAbertura() {
  pararMusica();
  const salva = lerMemoria(SALVO, null);
  document.body.dataset.genero = "";
  $("continuar").hidden = !(salva && cenas[salva.cena]);
  if (!$("continuar").hidden) $("continuar").textContent = `Continuar com ${salva.banda}`;
  const vistos = lerMemoria(FINAIS, []).length;
  $("finais-vistos").textContent = vistos ? `Você já viu ${vistos} de ${totalDeFinais} finais.` : "";
  mostrarTela("abertura");
  window.scrollTo(0, 0);
}

function mostrarBotaoDeSom() {
  $("botao-som").textContent = som.ligado ? "Desligar música" : "Ligar música";
}

$("botao-som").addEventListener("click", () => {
  mudarSom(!som.ligado);
  guardar(SOM, som.ligado);
  mostrarBotaoDeSom();
  if (som.ligado) somDoResultado(partida);
});

function sortearNome() {
  const outros = nomesProntos.filter((nome) => nome !== $("banda").value);
  $("banda").value = outros[Math.floor(Math.random() * outros.length)];
}

$("sortear").addEventListener("click", sortearNome);

$("formulario").addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (!$("banda").value.trim()) sortearNome();
  partida = novaPartida($("banda").value.trim());
  mostrarTela("jogo");
  mostrarCena();
});

$("continuar").addEventListener("click", () => {
  partida = lerMemoria(SALVO, null);
  mostrarTela("jogo");
  mostrarCena();
});

mudarSom(lerMemoria(SOM, true));
mostrarBotaoDeSom();
mostrarAbertura();
