/* =========================================================
   DADOS DA CHAVE — é aqui que você edita o conteúdo do site.

   EXEMPLOS: casos reais (do material "Regras de mapeamento 2026").
   Cada exemplo usa imagens da pasta /imagens:
     antes / depois  → recortes Sentinel do mesmo lugar (viram o comparador deslizante)
     imagem          → uma imagem única (quando não há par antes/depois)
     planet          → faixa com a série Planet
   Os blocos do fluxograma apontam para os exemplos pelo id.
   ========================================================= */

const EXEMPLOS = {
  p28: {
    titulo: "Maquinário progredindo em pouco tempo",
    classe: "sup", slide: 28, coord: "-16.888249, -58.116290",
    texto: "Inserido como supressão porque o solo ficou exposto, com marcas de maquinário progredindo em pouco tempo.",
    antes: { src: "p28_s_antes.jpg", rotulo: "Sentinel-2 2025" },
    depois: { src: "p28_s_depois.jpg", rotulo: "Sentinel-2 2026" },
    planet: { src: "p28_planet.jpg", rotulo: "Planet set → out → nov/2025" }
  },
  p32: {
    titulo: "Sinais de maquinário: com ou sem solo exposto",
    classe: null, slide: 32, coord: "-19.681881, -57.862546",
    texto: "Sinais de maquinário sem raspar a vegetação, sem de fato ver o solo exposto: DEGRADAÇÃO. Limpeza mecanizada mais intensa, raspando a vegetação rente ao solo e deixando o solo exposto: SUPRESSÃO.",
    imagem: { src: "p32_img.jpg", rotulo: "Planet · as duas situações na mesma cena" }
  },
  p35: {
    titulo: "Herbácea com solo exposto evidente",
    classe: "sup", slide: 35, tile: "021015", coord: "-18.935588, -55.507782",
    texto: "Limpeza mecanizada em herbácea com solo exposto evidente, tanto na data de supressão como na de detecção (Sentinel). Alta intensidade de solo exposto.",
    imagem: { src: "p35_s_comp.jpg", rotulo: "Sentinel-2 2025 (esq.) | 2026 (dir., área em vermelho)" },
    planet: { src: "p35_planet.jpg", rotulo: "Planet out/2025 → nov/2025 → jan/2026" }
  },
  p34: {
    titulo: "Herbácea com maquinário, sem solo exposto",
    classe: "deg", slide: 34, tile: "020026", coord: "-19.397656, -56.047377",
    texto: "Sinais de maquinário, sem solo exposto na data de detecção. Limpeza em herbácea que provavelmente vai se recuperar até o PRODES 2027.",
    antes: { src: "p34_s_antes.jpg", rotulo: "Sentinel-2 2025" },
    depois: { src: "p34_s_depois.jpg", rotulo: "Sentinel-2 2026" },
    planet: { src: "p34_planet.jpg", rotulo: "Planet 07/2025 → 07/2026 → 08/2026" }
  },
  p37: {
    titulo: "Limpeza mecanizada não tão intensa",
    classe: "deg", slide: 37, tile: "020026", coord: "-19.355095, -55.965900",
    texto: "Limpeza mecanizada não tão intensa, com baixa a média intensidade de solo exposto. Decisão: não inserir, considerado degradação.",
    antes: { src: "p37_s_antes.jpg", rotulo: "Sentinel-2 2025" },
    depois: { src: "p37_s_depois.jpg", rotulo: "Sentinel-2 2026" },
    planet: { src: "p37_planet.jpg", rotulo: "Planet jul/2025 → mar → jul/2026" }
  },
  p45: {
    titulo: "Arbustos removidos, regeneração parcial",
    classe: null, slide: 45, tile: "021023", coord: "-16.41842, -55.45102",
    texto: "Limpeza mecanizada removendo arbustos, com solo exposto na data de supressão (DETER) e forma sutil na Sentinel na data de detecção. Caso levado como dúvida.",
    antes: { src: "p45_s_antes.jpg", rotulo: "Sentinel-2 2025" },
    depois: { src: "p45_s_depois.jpg", rotulo: "Sentinel-2 2026" },
    planet: { src: "p45_planet.jpg", rotulo: "Planet ago/2025 → 10/2025 → 07/2026" }
  },
  p41: {
    titulo: "Herbácea + arbustos com solo exposto",
    classe: "sup", slide: 41, tile: "018023", coord: "-16.379297, -57.918574",
    texto: "Limpeza mecanizada intensa no estrato herbáceo e arbustivo, mantendo alguns indivíduos arbóreos. Supressão por mecanização com solo exposto.",
    antes: { src: "p41_s_antes.jpg", rotulo: "Sentinel-2 2025" },
    depois: { src: "p41_s_depois.jpg", rotulo: "Sentinel-2 2026" },
    planet: { src: "p41_planet.jpg", rotulo: "Planet 07/2025 → 11/2025 → 12/2026" }
  },
  p43: {
    titulo: "Limpeza moderada, pouco solo exposto",
    classe: "deg", slide: 43, tile: "019024", coord: "-17.73186, -56.91544",
    texto: "Limpeza mecanizada moderada, com pouco formato geométrico. Degradação: não ficou tão solo exposto nem na Planet nem na Sentinel.",
    antes: { src: "p43_s_antes.jpg", rotulo: "Sentinel-2 2025" },
    depois: { src: "p43_s_depois.jpg", rotulo: "Sentinel-2 2026" },
    planet: { src: "p43_planet.jpg", rotulo: "Planet mar → mai/2026" }
  },
  p23: {
    titulo: "Remoção arbórea sem solo exposto na detecção",
    classe: "sup", slide: 23, tile: "020026", coord: "-19.193397, -56.346679",
    texto: "Desmatamento em arbórea/arbustiva mantendo alguns indivíduos. Sem solo exposto na data de detecção, mas com solo exposto em 12/2025 e remoção arbórea.",
    antes: { src: "p23_s_antes.jpg", rotulo: "Sentinel-2 07/2025" },
    depois: { src: "p23_s_depois.jpg", rotulo: "Sentinel-2 07/2026" },
    planet: { src: "p23_planet.jpg", rotulo: "Planet 07/2025 · 12/2025 · 01/2026 · 07/2026" }
  },
  p38: {
    titulo: "Arbustos e arbóreas removidos, herbácea mantida",
    classe: "sup", slide: 38, tile: "019023", coord: "-16.539021, -56.875947",
    texto: "Limpeza mecanizada removendo arbustos, sem solo exposto e com forma sutil na Sentinel. Supressão por causa da remoção de arbustos e arbóreas; ficaram só as herbáceas.",
    antes: { src: "p38_s_antes.jpg", rotulo: "Sentinel-2 2025" },
    depois: { src: "p38_s_depois.jpg", rotulo: "Sentinel-2 2026" },
    planet: { src: "p38_planet.jpg", rotulo: "Planet ago/2024 → 06/2026 → jul/2026" }
  },
  p36: {
    titulo: "Remoção dos três estratos com leiras",
    classe: "sup", slide: 36, tile: "020025", coord: "-18.258884, -55.784167",
    texto: "Local com evidência de maquinário em curto intervalo de tempo, com solo bem exposto e leiras aparentes na data de detecção.",
    antes: { src: "p36_s_antes.jpg", rotulo: "Sentinel-2 2025" },
    depois: { src: "p36_s_depois.jpg", rotulo: "Sentinel-2 2026" },
    planet: { src: "p36_planet.jpg", rotulo: "Planet mai/2026 → jul/2026 → jul/2026 (leiras)" }
  },
  p39: {
    titulo: "Limpeza para inserir pasto exótico",
    classe: "sup", slide: 39, tile: "020026", coord: "-19.30360, -56.02365",
    texto: "Limpeza mecanizada intensa com regeneração quase completa na data de detecção, possivelmente pasto exótico. Supressão pelo solo exposto em meses anteriores e sinais de pasto exótico.",
    antes: { src: "p39_s_antes.jpg", rotulo: "Sentinel-2 2024" },
    depois: { src: "p39_s_depois.jpg", rotulo: "Sentinel-2 2025" },
    planet: { src: "p39_planet.jpg", rotulo: "Planet set/2024 → nov/2024 → jul/2026" }
  },
  p26: {
    titulo: "Verde brilhante (desmat_veg) após limpeza",
    classe: "sup", slide: 26, tile: "020027", coord: "-20.135098, -56.007666",
    texto: "Limpeza mecanizada intensa, sem solo exposto aparente na data de detecção, mas com sinais de desmat_veg brilhante evidente: inserir como supressão.",
    antes: { src: "p26_s_antes.jpg", rotulo: "Sentinel-2 2024" },
    depois: { src: "p26_s_depois.jpg", rotulo: "Sentinel-2 2025" },
    planet: { src: "p26_planet.jpg", rotulo: "Planet 08/25 → 09/25 → 07/26" }
  }
};

/* Exemplos exportados do QGIS (mosaicos Sentinel-2 2025 e 2026) com recortes Planet alinhados.
   Imagens: q_<id>_s_antes/depois.jpg (Sentinel) e q_<id>_p_antes/depois.jpg (Planet).
   Datas da Planet: quando souber, passe ["jul/2025", "jul/2026"] como último argumento. */
function exemploQgis(id, classe, titulo, coord, texto, datas = ["antes", "depois"]) {
  EXEMPLOS["q_" + id] = {
    titulo, classe, coord, texto, fonte: "Exemplos do projeto (QGIS)",
    antes: { src: `q_${id}_s_antes.jpg`, rotulo: "Sentinel-2 2025" },
    depois: { src: `q_${id}_s_depois.jpg`, rotulo: "Sentinel-2 2026" },
    planetPar: {
      antes: { src: `q_${id}_p_antes.jpg`, rotulo: "Planet " + datas[0] },
      depois: { src: `q_${id}_p_depois.jpg`, rotulo: "Planet " + datas[1] }
    }
  };
}
exemploQgis("herb_sup", "sup", "Herbácea · limites retos", "-19.765395, -57.678736",
  "Remoção do estrato herbáceo em área de limites retos, com solo exposto.");
exemploQgis("sup_herb", "sup", "Herbácea · capões mantidos", "-18.834075, -55.949589",
  "Remoção do estrato herbáceo, com solo exposto claro na área limpa e capões no entorno mantidos.");
exemploQgis("sup_herb_2", "sup", "Herbácea · área geométrica", "-19.032516, -55.797228",
  "Remoção do estrato herbáceo em área geométrica, com solo exposto evidente na Sentinel e na Planet.");
exemploQgis("sup_herb_3", "sup", "Herbácea · solo muito exposto", "-18.938847, -55.509815",
  "Remoção do estrato herbáceo com solo exposto evidente.");
exemploQgis("degrad", "man", "Herbácea · limpeza menos intensa", "-19.351607, -55.966415",
  "Sinais de limpeza com menor intensidade de solo exposto.");
exemploQgis("supr_arbu_herb", "sup", "Herbácea + arbustos · entre capões", "-19.441472, -56.088434",
  "Remoção de herbácea e arbustos entre os capões, com solo exposto claro.");
exemploQgis("sup_arbu_herb", "sup", "Herbácea + arbustos · árvores mantidas", "-16.345558, -57.931236",
  "Remoção de herbácea e arbustos com solo exposto, mantendo indivíduos arbóreos.");
exemploQgis("degrad_arbus", "deg", "Só arbustos · herbácea mantida", "-17.737028, -56.913666",
  "Só os arbustos foram removidos e a herbácea foi mantida: é limpeza, portanto degradação.");
exemploQgis("sup_arbu_arbo", "sup", "Arbustos + arbóreas · solo claro", "-16.539569, -56.876548",
  "Remoção de arbustos e arbóreas.");
exemploQgis("sup_tres_estratos", "sup", "Três estratos · leiras na Planet", "-19.261498, -56.129774",
  "Remoção dos três estratos, com leiras aparentes na Planet.");
exemploQgis("sup_tres_estratos_2", "sup", "Três estratos · árvores isoladas", "-19.664604, -55.515091",
  "Remoção em área geométrica, com indivíduos arbóreos isolados remanescentes.");
exemploQgis("sup_tres_estratos_3", "sup", "Três estratos · leiras e solo exposto", "-18.258089, -55.78626",
  "Remoção dos três estratos com solo exposto e leiras.");
exemploQgis("supr_past_exo", "sup", "Pasto exótico · verde mais claro", "-20.135773, -56.007394",
  "Área geométrica com tonalidade verde mais clara após a limpeza.");
exemploQgis("sup_past_exo", "sup", "Pasto exótico · entre lagoas", "-19.247634, -56.657347",
  "Área com tonalidade verde brilhante e limites retos após a limpeza.");
exemploQgis("sup_past_exo_2", "sup", "Pasto exótico · limites retos", "-19.5293, -56.951403",
  "Área com tonalidade verde brilhante e limites retos após a limpeza.");

/* Sequência do Passo 1: imagens Planet alinhadas, da mais antiga para a mais nova. Mesmo local do slide 45. */
EXEMPLOS.q_avanco = {
  titulo: "Avanço do maquinário", classe: null, chip: "Confirmação da remoção",
  fonte: "Exemplos do projeto (Planet)", periodo: "jun/25 a out/25", coord: "-16.41842, -55.45102",
  texto: "A mesma área em cinco datas: a remoção começa em um trecho pequeno, avança por partes e, na última data, ocupa quase toda a área entre as duas estradas.",
  sequencia: ["jun/25", "jul/25", "ago/25", "set/25", "out/25"].map((rotulo, i) => ({ src: `q_avanco_${i + 1}.jpg`, rotulo }))
};

/* Passo 1, contraexemplo: muda a cor na Sentinel, mas a Planet não mostra remoção. */
EXEMPLOS.q_sem_remocao = {
  titulo: "Sem remoção e sem maquinário", classe: "man",
  fonte: "Exemplos do projeto (Planet e QGIS)", periodo: "mai/26 a jul/26 (Planet)", coord: "-19.32266, -56.7305",
  texto: "A Sentinel fica mais rosada, mas na Planet a vegetação arbórea e as estradas continuam iguais nas três datas. Só muda o tom da herbácea e das lagoas. Não há faixas em linha reta nem avanço de maquinário.",
  antes: { src: "q_sem_remocao_s_antes.jpg", rotulo: "Sentinel-2 2025" },
  depois: { src: "q_sem_remocao_s_depois.jpg", rotulo: "Sentinel-2 2026" },
  sequencia: ["mai/26", "jun/26", "jul/26"].map((rotulo, i) => ({ src: `q_sem_remocao_${i + 1}.jpg`, rotulo }))
};

exemploQgis("degrad_p", "man", "Herbácea · junto ao curso d'água", "-19.314924, -57.326144",
  "Mudança de cor em manchas entre a estrada e o curso d'água, com exposição parcial do solo. É degradação, pois o solo não está tão exposto.", ["jan/26", "abr/26"]);
exemploQgis("degrad_q", "deg", "Só arbustos · junto à estrada", "-19.823157, -57.402207",
  "Áreas mais claras junto à estrada na segunda data, com vegetação remanescente. É degradação, pois o solo não está tão exposto.", ["mai/26", "ago/26"]);
exemploQgis("sup_arbo", "sup", "Arbóreas · junto à estrada", "-16.406395, -57.031536",
  "Vegetação arbórea removida junto à estrada: em jun/25 a área estava coberta e em ago/26 aparece aberta, com solo claro.", ["jun/25", "ago/26"]);

/* Passos no alto da chave. Com "decisao", o passo é uma pergunta: a "resposta" leva à classe ao lado e a outra segue abaixo. */
const PASSOS = [
  {
    id: "passo1",
    titulo: "Passo 1 · Identificou maquinário ou remoção de arbóreas?",
    sub: "Maquinário: faixas em linha reta que avançam em intervalo curto (Planet mês a mês, Sentinel a cada poucos dias). Arbóreas: se removeu, siga mesmo sem maquinário.",
    exemplos: ["q_avanco", "q_sem_remocao"],
    decisao: { resposta: "não", estrato: "Nenhum dos dois", classe: "man", obs: "sem maquinário e sem remoção de arbóreas", ex: ["q_sem_remocao"] }
  },
  {
    id: "pasto",
    titulo: "Passo 2 · Há sinal de pasto exótico plantado?",
    sub: "Limpeza mecanizada intensa para semeadura, seguida de tonalidade verde-limão brilhante e formato geométrico da área. Vale com os murundus mantidos ou removidos.",
    exemplos: ["q_sup_past_exo", "q_sup_past_exo_2"],
    decisao: { resposta: "sim", estrato: "Pasto exótico", classe: "sup", obs: "pasto exótico: sempre", ex: ["q_sup_past_exo", "q_sup_past_exo_2"] }
  },
  {
    id: "passo3",
    titulo: "Passo 3 · Quais estratos foram removidos? Siga a linha correspondente abaixo",
    sub: "Confirme se houve remoção de um dos estratos: herbácea, arbustos e arbóreas, na Planet ou em alta resolução",
    exemplos: ["q_sup_herb_2", "q_sup_arbu_herb", "q_sup_arbu_arbo", "q_sup_tres_estratos_3"]
  }
];

/* Classes finais */
const CLASSES = {
  sup: { nome: "Supressão", tipo: "sup" },
  deg: { nome: "Degradação", tipo: "deg" },
  man: { nome: "Manejo ou degradação", tipo: "deg" }
};

/* Linhas do fluxograma. "ex" indica os exemplos de cada caixa de classe.
   Com "perguntas": as duas levam à mesma caixa "degradacao" pela seta naoRotulo.
   Com "simLeva": o último "sim" leva ao estrato com esse id, em vez de uma supressão própria.
   Com "direto": o estrato leva direto à classe. */
const LINHAS = [
  {
    id: "herb", estrato: "Só herbácea", sub: "gramíneas e ervas", grupo: "sem",
    perguntas: [
      { texto: "Solo exposto visível na Sentinel do ano?", sub: "olhe a data de detecção", simRotulo: "sim", naoRotulo: "não" },
      { texto: "Identificou limpeza mecanizada intensa?", sub: "raspou a vegetação rente ao solo", simRotulo: "sim", naoRotulo: "não" }
    ],
    supressao: { classe: "sup", obs: "com limpeza intensa", ex: ["q_sup_herb_3", "q_herb_sup", "q_sup_herb", "q_sup_herb_2"] },
    degradacao: { classe: "man", obs: "sem solo exposto ou sem limpeza intensa", ex: ["q_degrad", "q_degrad_p"] }
  },
  {
    id: "arb", estrato: "Só arbustos", sub: "vegetação lenhosa baixa", grupo: "sem",
    perguntas: [
      { texto: "Identificou limpeza mecanizada?", simRotulo: "sim", naoRotulo: "não" },
      { texto: "A limpeza é intensa?", sub: "se for, removeu também a herbácea", simRotulo: "sim", naoRotulo: "não" }
    ],
    degradacao: { classe: "deg", obs: "herbácea mantida: é limpeza", ex: ["q_degrad_arbus", "q_degrad_q"] },
    simLeva: "herbarb"
  },
  {
    id: "herbarb", estrato: "Herbácea + arbustos", sub: "árvores mantidas", grupo: "sem",
    direto: { classe: "sup", obs: "removeu os dois estratos", ex: ["q_sup_arbu_herb", "q_supr_arbu_herb"] }
  },
  {
    id: "arbo", estrato: "Removeu arbóreas", sub: "com ou sem os outros estratos", grupo: "com",
    direto: { classe: "sup", obs: "mesmo sem maquinário ou solo exposto", ex: ["q_sup_arbo", "q_sup_arbu_arbo", "q_sup_tres_estratos_3", "q_sup_tres_estratos", "q_sup_tres_estratos_2"] }
  }
];

const NOTA_POLIGONO = "Forma do polígono (arbóreas/arbustivas): mapear só onde havia vegetação arbórea na imagem do ano anterior. Sem maquinário identificado, insira somente as arbóreas que foram retiradas.";

const NOTA_DUVIDA = "<b>Não deu para decidir?</b> Não force a classe: leve o caso como dúvida.";

/* Legenda sob cada comparação Sentinel */
const LEGENDA_SENTINEL = '<span><i style="background:#1fb51f"></i>vegetação verde</span><span><i style="background:#f0a6b4"></i>solo exposto ou vegetação seca</span><span><i style="background:#2a2fc0"></i>água (azul ou preto)</span><span><i style="background:#3a3036"></i>polígono escuro: máscara 2025</span><em>O rosa sozinho não confirma remoção: confira na Planet.</em>';

const FONTE = "Regras de mapeamento PRODES Pantanal 2026";
