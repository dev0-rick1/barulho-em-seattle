// As músicas são tocadas pelo navegador, sem arquivo de áudio.
// Cada compasso tem 16 passos: "x" toca, "m" toca abafado e "." é silêncio.
// A melodia é uma lista de [passo, nota, duração], contando 4 compassos (64 passos).

const musicas = {
  ensaio: {
    bpm: 92, base: 40, acorde: [0, 7], raizes: [0, 0, 5, 0], sujeira: 0.3,
    guitarra: "x.......x.......", baixo: "x...x...x...x...",
    bumbo: "x.......x..x....", caixa: "....x.........x.", prato: "x...x...x...x...",
    melodia: []
  },
  grunge: {
    bpm: 104, base: 38, acorde: [0, 7, 12], raizes: [0, 3, 8, 6], sujeira: 1,
    guitarra: "x..xx.m.x..x.mm.", baixo: "x..xx...x..xx...",
    bumbo: "x..x....x.x.....", caixa: "....x.......x...", prato: "x...x...x...x...",
    melodia: [[0, 24, 6], [8, 27, 6], [16, 26, 4], [22, 24, 8], [32, 20, 6], [40, 24, 6], [48, 22, 12]]
  },
  metal: {
    bpm: 168, base: 40, acorde: [0, 7], raizes: [0, 0, 1, 5], sujeira: 1,
    guitarra: "xmmxmmxmxmmxmmxx", baixo: "x.xxx.xxx.xxx.xx",
    bumbo: "xxxxxxxxxxxxxxxx", caixa: "....x.......x...", prato: "x...x...x...x...",
    melodia: [[0, 24, 2], [2, 27, 2], [4, 31, 2], [6, 27, 2], [8, 24, 2], [10, 27, 2], [12, 31, 4], [32, 25, 2], [34, 29, 2], [36, 32, 2], [38, 29, 2], [40, 36, 8], [48, 34, 4], [52, 32, 4], [56, 29, 8]]
  },
  rock: {
    bpm: 126, base: 45, acorde: [0, 7, 12], raizes: [0, 5, 7, 5], sujeira: 0.6,
    guitarra: "x.x.x.xx..x.x.x.", baixo: "x.x.x.x.x.x.x.x.",
    bumbo: "x.....x.x.......", caixa: "....x.......x...", prato: "x.x.x.x.x.x.x.x.",
    melodia: [[4, 24, 3], [8, 27, 3], [12, 28, 4], [20, 29, 4], [26, 28, 5], [36, 31, 4], [42, 28, 5], [52, 24, 10]]
  },
  pospunk: {
    bpm: 144, base: 40, acorde: [12, 15, 19], raizes: [0, 8, 3, 10], sujeira: 0.05, baixoForte: true,
    guitarra: "x.....x.....x...", baixo: "x.x.x.x.x.x.x.x.",
    bumbo: "x.......x.x.....", caixa: "....x.......x...", prato: "x.xxx.xxx.xxx.xx",
    melodia: [[0, 31, 8], [12, 27, 6], [20, 24, 10], [32, 27, 8], [44, 26, 6], [52, 22, 12]]
  },
  britpop: {
    bpm: 112, base: 43, acorde: [0, 4, 7, 12], raizes: [0, 9, 5, 7], sujeira: 0.15,
    guitarra: "x...x.xx..xxx.x.", baixo: "x...x.x.x...x.x.",
    bumbo: "x.....x.x.......", caixa: "....x.......x...", prato: "x.x.x.x.x.x.x.x.",
    melodia: [[0, 28, 4], [4, 31, 6], [12, 28, 4], [16, 24, 10], [32, 29, 4], [36, 28, 4], [40, 26, 6], [48, 23, 6], [56, 26, 8]]
  },
  numetal: {
    bpm: 94, base: 33, acorde: [0, 7, 12], raizes: [0, 0, 1, 3], sujeira: 1,
    guitarra: "x..x..x.m.x.....", baixo: "x..x..x...x.....",
    bumbo: "x..x..x...x.....", caixa: "....x.......x..x", prato: "x.x.x.x.x.x.x.xx",
    melodia: [[8, 36, 1], [10, 37, 1], [12, 36, 2], [24, 36, 1], [26, 39, 1], [28, 37, 2], [40, 36, 1], [42, 37, 1], [44, 36, 2], [56, 43, 2], [60, 42, 3]]
  }
};

const som = {
  audio: null,
  ligado: true,
  atual: null,
  passo: 0,
  proximo: 0,
  relogio: null
};

const frequencia = (nota) => 440 * 2 ** ((nota - 69) / 12);

function prepararAudio() {
  if (som.audio) {
    if (som.audio.state === "suspended") som.audio.resume();
    return;
  }
  const audio = new AudioContext();
  som.audio = audio;

  som.saida = audio.createGain();
  som.saida.gain.value = 0.4;
  const limite = audio.createDynamicsCompressor();
  som.saida.connect(limite).connect(audio.destination);

  // A banda passa por aqui, para poder ser cortada de uma vez
  som.banda = audio.createGain();
  som.banda.connect(som.saida);

  som.pedal = audio.createWaveShaper();
  const caixaDeSom = audio.createBiquadFilter();
  caixaDeSom.type = "lowpass";
  caixaDeSom.frequency.value = 2600;
  som.volumeGuitarra = audio.createGain();
  som.pedal.connect(caixaDeSom).connect(som.volumeGuitarra).connect(som.banda);

  const ruido = audio.createBuffer(1, audio.sampleRate / 2, audio.sampleRate);
  const amostras = ruido.getChannelData(0);
  for (let i = 0; i < amostras.length; i++) amostras[i] = Math.random() * 2 - 1;
  som.ruido = ruido;
}

function regularPedal(sujeira) {
  const forca = 1 + sujeira * 30;
  const curva = new Float32Array(1024);
  for (let i = 0; i < 1024; i++) {
    curva[i] = Math.tanh((i / 511.5 - 1) * forca);
  }
  som.pedal.curve = curva;
  som.volumeGuitarra.gain.value = 0.55 - sujeira * 0.33;
}

// INSTRUMENTOS

function tocarNota({ nota, quando, dura, volume, onda, destino }) {
  const oscilador = som.audio.createOscillator();
  const ganho = som.audio.createGain();
  oscilador.type = onda;
  oscilador.frequency.value = frequencia(nota);
  ganho.gain.setValueAtTime(0, quando);
  ganho.gain.linearRampToValueAtTime(volume, quando + 0.005);
  ganho.gain.setTargetAtTime(volume * 0.6, quando + 0.01, dura / 2);
  ganho.gain.setTargetAtTime(0, quando + dura, 0.02);
  oscilador.connect(ganho).connect(destino);
  oscilador.start(quando);
  oscilador.stop(quando + dura + 0.15);
  return oscilador;
}

function tocarRuido(quando, dura, volume, corte) {
  const fonte = som.audio.createBufferSource();
  const filtro = som.audio.createBiquadFilter();
  const ganho = som.audio.createGain();
  fonte.buffer = som.ruido;
  filtro.type = "highpass";
  filtro.frequency.value = corte;
  ganho.gain.setValueAtTime(volume, quando);
  ganho.gain.exponentialRampToValueAtTime(0.001, quando + dura);
  fonte.connect(filtro).connect(ganho).connect(som.banda);
  fonte.start(quando);
  fonte.stop(quando + dura);
}

function tocarBumbo(quando) {
  const oscilador = som.audio.createOscillator();
  const ganho = som.audio.createGain();
  oscilador.frequency.setValueAtTime(130, quando);
  oscilador.frequency.exponentialRampToValueAtTime(45, quando + 0.1);
  ganho.gain.setValueAtTime(0.9, quando);
  ganho.gain.exponentialRampToValueAtTime(0.001, quando + 0.18);
  oscilador.connect(ganho).connect(som.banda);
  oscilador.start(quando);
  oscilador.stop(quando + 0.2);
}

function tocarCaixa(quando) {
  tocarRuido(quando, 0.16, 0.45, 1200);
  tocarNota({ nota: 55, quando, dura: 0.05, volume: 0.3, onda: "triangle", destino: som.banda });
}

// A BANDA TOCANDO

function tocarPasso(musica, passo, quando) {
  const duracao = 15 / musica.bpm;
  const noCompasso = passo % 16;
  const raiz = musica.base + musica.raizes[Math.floor(passo / 16)];

  const golpe = musica.guitarra[noCompasso];
  if (golpe !== ".") {
    const dura = golpe === "m" ? 0.05 : duracao * 1.8;
    for (const intervalo of musica.acorde) {
      tocarNota({ nota: raiz + intervalo, quando, dura, volume: 0.16, onda: "sawtooth", destino: som.pedal });
    }
  }
  if (musica.baixo[noCompasso] === "x") {
    tocarNota({
      nota: raiz, quando, dura: duracao * 0.9,
      volume: musica.baixoForte ? 0.4 : 0.25, onda: "triangle", destino: som.banda
    });
  }
  if (musica.bumbo[noCompasso] === "x") tocarBumbo(quando);
  if (musica.caixa[noCompasso] === "x") tocarCaixa(quando);
  if (musica.prato[noCompasso] === "x") tocarRuido(quando, 0.04, 0.12, 7000);

  for (const [inicio, nota, passos] of musica.melodia) {
    if (inicio === passo) {
      tocarNota({ nota: musica.base + nota, quando, dura: duracao * passos * 0.9, volume: 0.09, onda: "square", destino: som.banda });
    }
  }
}

function agendar() {
  const musica = musicas[som.atual];
  // Se a página ficou travada, recomeça do agora em vez de tocar tudo junto
  if (som.proximo < som.audio.currentTime) som.proximo = som.audio.currentTime + 0.05;
  while (som.proximo < som.audio.currentTime + 0.15) {
    tocarPasso(musica, som.passo, som.proximo);
    som.proximo += 15 / musica.bpm;
    som.passo = (som.passo + 1) % 64;
  }
}

function tocarMusica(nome) {
  if (som.atual === nome) return;
  pararMusica();
  som.atual = nome;
  som.passo = 0;
  regularPedal(musicas[nome].sujeira);
  const agora = som.audio.currentTime;
  som.proximo = agora + 0.12;
  som.banda.gain.cancelScheduledValues(agora);
  som.banda.gain.setValueAtTime(0, agora);
  som.banda.gain.setValueAtTime(1, agora + 0.1);
  som.relogio = setInterval(agendar, 30);
}

function pararMusica() {
  clearInterval(som.relogio);
  som.relogio = null;
  som.atual = null;
  if (som.audio) {
    som.banda.gain.cancelScheduledValues(som.audio.currentTime);
    som.banda.gain.setTargetAtTime(0, som.audio.currentTime, 0.015);
  }
}

// EFEITOS

function efeitoLuzCaindo() {
  const agora = som.audio.currentTime;
  const queda = tocarNota({ nota: 57, quando: agora, dura: 0.7, volume: 0.55, onda: "sawtooth", destino: som.saida });
  queda.frequency.exponentialRampToValueAtTime(25, agora + 0.7);
}

function efeitoAlarme() {
  const agora = som.audio.currentTime + 0.4;
  for (let i = 0; i < 10; i++) {
    tocarNota({ nota: i % 2 ? 76 : 81, quando: agora + i * 0.28, dura: 0.2, volume: 0.22, onda: "square", destino: som.saida });
  }
}

function efeitoFrase(notas, passo) {
  const agora = som.audio.currentTime + 0.1;
  notas.forEach((nota, i) => {
    const dura = i === notas.length - 1 ? 0.9 : passo * 0.9;
    tocarNota({ nota, quando: agora + i * passo, dura, volume: 0.2, onda: "square", destino: som.saida });
  });
}

// O QUE TOCA EM CADA CENA

function somDaCena(p) {
  if (!som.ligado) return;
  prepararAudio();
  const cena = cenas[p.cena];
  const musica = p.genero ?? "ensaio";

  if (p.cena === "bar" || p.cena === "estadio") {
    pararMusica();
    efeitoLuzCaindo();
  } else if (cena.fim === "derrota") {
    pararMusica();
    efeitoFrase([58, 57, 56, 55], 0.38);
  } else {
    tocarMusica(musica);
    if (cena.fim === "vitoria") efeitoFrase([67, 71, 74, 79], 0.13);
    if (p.cena === "meio_do_show" && p.marcas.van_no_palco) efeitoAlarme();
  }
}

// Depois da escolha, a banda volta a tocar
function somDoResultado(p) {
  if (!som.ligado) return;
  prepararAudio();
  tocarMusica(p.genero ?? "ensaio");
}

function mudarSom(ligado) {
  som.ligado = ligado;
  if (!ligado) pararMusica();
}

// Com a aba escondida, a banda faz uma pausa
document.addEventListener("visibilitychange", () => {
  if (!som.audio) return;
  if (document.hidden) som.audio.suspend();
  else som.audio.resume();
});
