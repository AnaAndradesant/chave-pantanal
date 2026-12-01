(function () {
  const IMG = window.IMG_BASE || "imagens/";
  const raiz = document.getElementById("chave-root");
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  /* ---------- blocos ---------- */
  function bloco(cls, titulo, sub, alvo) {
    const b = el("button", "bloco " + cls, `<b>${titulo}</b>${sub ? `<small>${sub}</small>` : ""}`);
    b.type = "button";
    b.addEventListener("click", (ev) => { ev.stopPropagation(); abrir(alvo, b); });
    return b;
  }
  function blocoClasse(r, linha, row) {
    const c = CLASSES[r.classe];
    return bloco("c " + c.tipo, c.nome, r.obs, {
      titulo: `${linha.estrato} → ${c.nome}${r.obs ? " (" + r.obs + ")" : ""}`,
      exemplos: r.ex, container: row
    });
  }
  const seta = () => el("div", "seta");

  /* ---------- montagem ---------- */
  PASSOS.forEach(p => {
    const b = bloco("passo", p.titulo, p.sub, { titulo: p.titulo.split("·")[1].trim(), exemplos: p.exemplos });
    if (p.decisao) raiz.append(linhaPasso(p), el("div", "seta-rot", `se ${p.decisao.resposta === "sim" ? "não" : "sim"}, continue ↓`));
    else raiz.append(b);
    raiz.append(seta());
  });
  raiz.append(el("div", "cabec", "<span>Se removeu…</span><span>Passo 4 · Responda às perguntas, se houver</span><span>Passo 5 · Classe</span>"));
  const jaLigadas = LINHAS.map(l => l.simLeva).filter(Boolean);
  LINHAS.filter(l => l.grupo === "sem" && !jaLigadas.includes(l.id)).forEach(l => raiz.append(l.perguntas ? linhaPerguntas(l) : linhaSeta(l)));
  const grupo = el("div", "grupo-com");
  LINHAS.filter(l => l.grupo === "com").forEach(l => grupo.append(linhaSeta(l)));
  grupo.append(el("p", "nota", NOTA_POLIGONO));
  raiz.append(grupo, el("p", "nota-duvida", NOTA_DUVIDA));

  /* Passo que é pergunta: a "resposta" leva à classe ao lado e a outra segue para o próximo passo */
  function linhaPasso(p) {
    const row = el("div", "linha decisao linha-passo"), nome = p.titulo.split("·")[1].trim();
    const bP = bloco("passo", p.titulo, p.sub, { titulo: nome, exemplos: p.exemplos, container: row });
    const bC = blocoClasse(p.decisao, p.decisao, row);
    bC.classList.add("c-unica");
    row.append(bP, bC);
    setas(row, [{ de: bP, para: bC, tipo: "reta", rot: p.decisao.resposta, cor: CLASSES[p.decisao.classe].tipo }]);
    return row;
  }

  /* Estrato + duas perguntas. O último "sim" vai para a caixa de supressão ou,
     se a linha tem "simLeva", para o estrato seguinte, desenhado logo abaixo. */
  function linhaPerguntas(l) {
    const row = el("div", "linha decisao");
    const [q1, q2] = l.perguntas;
    const dest = l.simLeva && LINHAS.find(x => x.id === l.simLeva);
    const ex = [...new Set((l.supressao ? l.supressao.ex : []).concat(l.degradacao.ex))];
    const exQ = dest ? ex.concat(dest.direto.ex) : ex;
    const bE = bloco("estrato", l.estrato, l.sub, { titulo: l.estrato, exemplos: ex, container: row });
    const b1 = bloco("q q1", q1.texto, q1.sub, { titulo: q1.texto, exemplos: exQ, container: row });
    const b2 = bloco("q q2", q2.texto, q2.sub, { titulo: q2.texto, exemplos: exQ, container: row });
    const bD = blocoClasse(l.degradacao, l, row);
    bD.classList.add("c-deg");
    row.append(bE, b1, bD, b2);
    const lista = [
      { de: bE, para: b1, tipo: "h", cor: "n" },
      { de: b1, para: bD, tipo: "h", rot: q1.naoRotulo, cor: "deg" },
      { de: b1, para: b2, tipo: "v", rot: q1.simRotulo, cor: "n" },
      { de: b2, para: bD, tipo: "sobe", rot: q2.naoRotulo, cor: "deg" }
    ];
    if (dest) {
      row.classList.add("dupla");
      const bE2 = bloco("estrato2", dest.estrato, dest.sub, { titulo: dest.estrato, exemplos: dest.direto.ex, container: row });
      const bS2 = blocoClasse(dest.direto, dest, row);
      bS2.classList.add("c-dest");
      row.append(bE2, bS2);
      lista.push({ de: b2, para: bE2, tipo: "desce", rot: q2.simRotulo, cor: "n" },
        { de: bE2, para: bS2, tipo: "reta", cor: CLASSES[dest.direto.classe].tipo });
    } else {
      const bS = blocoClasse(l.supressao, l, row);
      bS.classList.add("c-sup");
      row.append(bS);
      lista.push({ de: b2, para: bS, tipo: "h", rot: q2.simRotulo, cor: "sup" });
    }
    setas(row, lista);
    return row;
  }

  /* Sem perguntas: o estrato leva direto à classe */
  function linhaSeta(l) {
    const row = el("div", "linha decisao");
    const bE = bloco("estrato", l.estrato, l.sub, { titulo: l.estrato, exemplos: l.direto.ex, container: row });
    const bC = blocoClasse(l.direto, l, row);
    bC.classList.add("c-unica");
    row.append(bE, bC);
    setas(row, [{ de: bE, para: bC, tipo: "reta", cor: CLASSES[l.direto.classe].tipo }]);
    return row;
  }

  /* Setas medidas a partir da posição real dos blocos (refeitas quando a tela muda) */
  function setas(row, lista) {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "setas"); svg.setAttribute("aria-hidden", "true");
    row.prepend(svg);
    const no = (t, at, pai) => { const n = document.createElementNS(NS, t); for (const k in at) n.setAttribute(k, at[k]); pai.append(n); return n; };
    const cx = b => b.offsetLeft + b.offsetWidth / 2, cy = b => b.offsetTop + b.offsetHeight / 2;
    function desenhar() {
      svg.replaceChildren();
      const estreito = matchMedia("(max-width:820px)").matches;
      lista.forEach(s => {
        const A = s.de, B = s.para;
        const ax = A.offsetLeft, aw = A.offsetWidth, ay = A.offsetTop, ah = A.offsetHeight;
        let pts, px, py;
        if (estreito) {
          /* celular: blocos empilhados; as setas para a degradação descem pelas laterais */
          if (s.cor === "deg" && s.tipo !== "reta") {
            const dir = s.tipo === "sobe";
            const x = dir ? ax + aw : ax, lado = dir ? x + 14 : x - 14;
            const bx = dir ? B.offsetLeft + B.offsetWidth : B.offsetLeft;
            pts = [[x, cy(A)], [lado, cy(A)], [lado, cy(B)], [bx, cy(B)]];
            px = x + (dir ? -20 : 26); py = ay + ah + 13;
          } else { pts = [[cx(A), ay + ah], [cx(A), B.offsetTop]]; px = cx(A) + 28; py = (ay + ah + B.offsetTop) / 2; }
        } else if (s.tipo === "reta") {
          pts = [[ax + aw, cy(A)], [B.offsetLeft, cy(A)]];
          px = (ax + aw + B.offsetLeft) / 2 - 4; py = cy(A) - 12;
        } else if (s.tipo === "desce") {
          pts = [[ax, cy(A)], [cx(B), cy(A)], [cx(B), B.offsetTop]]; px = (ax + cx(B)) / 2; py = cy(A) - 12;
        } else if (s.tipo === "h") {
          const y = s.cor === "deg" ? cy(A) - 8 : s.cor === "sup" ? cy(A) + 4 : cy(A);
          pts = [[ax + aw, y], [B.offsetLeft, y]]; px = (ax + aw + B.offsetLeft) / 2 - 6; py = s.cor === "sup" ? y + 14 : y - 12;
        } else if (s.tipo === "v") {
          pts = [[cx(A), ay + ah], [cx(A), B.offsetTop]]; px = cx(A) + 30; py = (ay + ah + B.offsetTop) / 2;
        } else {
          const x1 = ax + aw, y1 = cy(A) - 14, xm = x1 + 28, y2 = B.offsetTop + B.offsetHeight - 14;
          pts = [[x1, y1], [xm, y1], [xm, y2], [B.offsetLeft, y2]]; px = xm + 22; py = (y1 + y2) / 2 + 2;
        }
        const g = no("g", { class: "s-" + s.cor }, svg);
        no("path", { d: "M" + pts.map(p => p.join(" ")).join("L") }, g);
        const [p, q] = pts.slice(-2), t = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
        no("polygon", { points: "0,0 -8,-4.5 -8,4.5", transform: `translate(${q[0]} ${q[1]}) rotate(${t})` }, g);
        if (s.rot) no("text", { x: px, y: py + 4, "text-anchor": "middle" }, g).textContent = s.rot;
      });
    }
    new ResizeObserver(desenhar).observe(row);
    document.fonts && document.fonts.ready.then(desenhar);
  }
  /* ---------- painel ---------- */
  let painel = null;
  function limpar() {
    painel && painel.remove(); painel = null;
    raiz.classList.remove("foco");
    raiz.querySelectorAll(".ativa,.sel").forEach(n => n.classList.remove("ativa", "sel"));
  }

  function abrir(alvo, botao) {
    if (botao.classList.contains("sel")) { limpar(); return; }
    limpar();
    raiz.classList.add("foco");
    botao.classList.add("sel");
    (alvo.container || botao).classList.add("ativa");

    const ids = [...new Set(alvo.exemplos || [])].filter(id => EXEMPLOS[id]);
    painel = el("section", "painel");
    painel.setAttribute("aria-live", "polite");
    const fechar = el("button", "fechar", "✕"); fechar.type = "button"; fechar.setAttribute("aria-label", "Fechar");
    fechar.addEventListener("click", e => { e.stopPropagation(); limpar(); });
    painel.addEventListener("click", e => e.stopPropagation());

    const cab = el("div", "p-cab");
    cab.append(el("p", "eyebrow", "Feição na imagem"), el("h2", "p-titulo", alvo.titulo));
    painel.append(fechar, cab);

    if (!ids.length) {
      painel.append(el("p", "p-vazio", "Exemplo em preparação."));
    } else {
      const abas = el("div", "abas");
      const corpo = el("div", "p-corpo");
      ids.forEach((id, i) => {
        const ex = EXEMPLOS[id];
        const a = el("button", "aba" + (i ? "" : " on"), `<span class="dot ${ex.classe ? CLASSES[ex.classe].tipo : "q"}"></span>${ex.titulo}`);
        a.type = "button";
        a.addEventListener("click", () => { abas.querySelectorAll(".aba").forEach(x => x.classList.remove("on")); a.classList.add("on"); mostrar(corpo, ex); });
        abas.append(a);
      });
      if (ids.length > 1) painel.append(abas);
      painel.append(corpo);
      mostrar(corpo, EXEMPLOS[ids[0]]);
    }

    if (alvo.container) alvo.container.append(painel); else botao.after(painel);
    requestAnimationFrame(() => painel && painel.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  }

  function mostrar(corpo, ex) {
    corpo.innerHTML = "";
    const vis = el("div", "p-vis");
    if (ex.antes && ex.depois) vis.append(comparador(ex.antes, ex.depois));
    else if (ex.imagem) vis.append(figura(ex.imagem, "unica"));
    if (ex.sequencia) vis.append(sequencia(ex.sequencia));
    if (ex.planet) vis.append(figura(ex.planet, "planet"));
    if (ex.planetPar) vis.append(comparador(ex.planetPar.antes, ex.planetPar.depois, "Planet"));

    const ficha = el("div", "ficha");
    if (ex.classe) { const c = CLASSES[ex.classe]; ficha.append(el("span", "chip " + c.tipo, "Decisão: " + c.nome)); }
    else ficha.append(el("span", "chip", ex.chip || "Caso de referência / dúvida"));
    ficha.append(el("h3", "nome", ex.titulo), el("p", "desc", ex.texto));
    const meta = el("dl", "meta");
    meta.innerHTML = (ex.periodo ? `<dt>Período</dt><dd>${ex.periodo}</dd>` : "") + (ex.tile ? `<dt>Tile</dt><dd>${ex.tile}</dd>` : "") + (ex.coord ? `<dt>Coordenada</dt><dd class="coord"><span>${ex.coord}</span><button type="button" class="copiar">Copiar</button><a href="https://www.google.com/maps?t=k&q=${ex.coord.replace(/ /g, "")}" target="_blank" rel="noopener">Ver no mapa ↗</a></dd>` : "") + `<dt>Fonte</dt><dd>${ex.slide ? FONTE + ", slide " + ex.slide : ex.fonte}</dd>`;
    ficha.append(meta);
    const cp = meta.querySelector(".copiar");
    if (cp) cp.addEventListener("click", () => copiar(ex.coord, cp));
    if (ex.planetPar || (ex.antes && ex.depois)) ficha.append(el("p", "dica", "↔ Arraste a barra sobre a imagem para comparar as datas."));
    if (ex.sequencia) ficha.append(el("p", "dica", "Clique em uma data para parar nela; ▶ volta a reproduzir."));
    corpo.append(vis, ficha);
  }

  function copiar(texto, botao) {
    const fim = ok => { botao.textContent = ok ? "Copiado ✓" : "Não copiou"; setTimeout(() => { botao.textContent = "Copiar"; }, 1600); };
    if (!navigator.clipboard) { fim(false); return; }
    navigator.clipboard.writeText(texto).then(() => fim(true), () => fim(false));
  }

  /* Série de datas alinhadas: imagem grande + botão de reprodução + miniaturas */
  function sequencia(lista, grande) {
    const fig = el("figure", "fig seq"), tela = el("div", "seq-tela"), barra = el("div", "seq-barra n" + lista.length), tag = el("span", "tag");
    const imgs = lista.map(f => { const i = el("img"); i.src = IMG + f.src; i.alt = "Planet, " + f.rotulo; tela.append(i); return i; });
    const tocar = el("button", "seq-tocar"); tocar.type = "button";
    tela.append(tag, tocar);
    const minis = lista.map((f, i) => {
      const b = el("button", "seq-mini", `<img src="${IMG}${f.src}" alt=""><span>${f.rotulo}</span>`);
      b.type = "button"; b.addEventListener("click", () => { parar(); ver(i); }); barra.append(b); return b;
    });
    let atual = 0, timer = null;
    const ultima = lista.length - 1;
    function ver(i) {
      atual = i;
      imgs.forEach((m, k) => m.classList.toggle("on", k === i));
      minis.forEach((m, k) => { m.classList.toggle("on", k === i); m.setAttribute("aria-pressed", k === i); });
      tag.textContent = `Planet · ${lista[i].rotulo} (${i + 1}/${lista.length})`;
    }
    function parar() { clearTimeout(timer); timer = null; tocar.textContent = "▶"; tocar.setAttribute("aria-label", "Reproduzir a sequência"); }
    /* roda em ciclo como um gif, com pausa maior na última data */
    function seguir() {
      timer = setTimeout(() => {
        if (!fig.isConnected) { parar(); return; }
        ver(atual === ultima ? 0 : atual + 1);
        seguir();
      }, atual === ultima ? 2400 : 1200);
    }
    function reproduzir() { tocar.textContent = "❚❚"; tocar.setAttribute("aria-label", "Pausar a sequência"); seguir(); }
    tocar.addEventListener("click", () => { if (timer) parar(); else { ver(atual === ultima ? 0 : atual + 1); reproduzir(); } });
    imgs[0].addEventListener("load", () => { tela.style.aspectRatio = imgs[0].naturalWidth + " / " + imgs[0].naturalHeight; });
    parar(); ver(0);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      Promise.all(imgs.map(m => m.decode().catch(() => {}))).then(() => { if (fig.isConnected && !timer && atual === 0) reproduzir(); });
    fig.append(tela, barra);
    if (!grande) fig.append(legendaZoom(`Planet · ${lista[0].rotulo} a ${lista[ultima].rotulo}`, () => sequencia(lista, true)));
    return fig;
  }

  function figura(f, cls) {
    const fig = el("figure", "fig " + cls);
    const img = el("img"); img.src = IMG + f.src; img.alt = f.rotulo; img.loading = "lazy";
    img.addEventListener("click", () => zoom(f));
    fig.append(img, el("figcaption", "", f.rotulo + ' <span class="lupa">⤢ ampliar</span>'));
    return fig;
  }

  function comparador(a, d, sensor = "Sentinel", grande) {
    const wrap = el("figure", "fig");
    const box = el("div", "comparador");
    box.innerHTML = `
      <div class="img-wrap depois"><img src="${IMG}${d.src}" alt="${d.rotulo}"><span class="tag">${d.rotulo}</span></div>
      <div class="img-wrap antes"><img src="${IMG}${a.src}" alt="${a.rotulo}"><span class="tag">${a.rotulo}</span></div>
      <input class="slider" type="range" min="0" max="100" value="50" aria-label="Comparar ${a.rotulo} e ${d.rotulo}">
      <div class="divisor"><span>⇆</span></div>`;
    const s = box.querySelector(".slider"), antes = box.querySelector(".antes"), div = box.querySelector(".divisor");
    const set = v => { antes.style.clipPath = `inset(0 ${100 - v}% 0 0)`; div.style.left = v + "%"; };
    s.addEventListener("input", () => set(s.value)); set(50);
    if (sensor === "Planet") { const im = antes.querySelector("img"); im.addEventListener("load", () => { box.style.aspectRatio = im.naturalWidth + " / " + im.naturalHeight; }); }
    wrap.append(box);
    const nome = `${sensor} · ${a.rotulo.replace(/^(Sentinel-2|Planet) /, "")} ↔ ${d.rotulo.replace(/^(Sentinel-2|Planet) /, "")}`;
    if (grande) wrap.append(el("figcaption", "", nome));
    else wrap.append(legendaZoom(nome, () => comparador(a, d, sensor, true)));
    if (sensor === "Sentinel" && !grande) wrap.append(el("p", "cores", LEGENDA_SENTINEL));
    return wrap;
  }

  /* ---------- zoom ---------- */
  const lb = el("div", "lightbox"), lbCorpo = el("div", "lb-corpo"), lbX = el("button", "fechar", "✕");
  lbX.type = "button"; lbX.setAttribute("aria-label", "Fechar imagem ampliada");
  lb.append(lbX, lbCorpo); document.body.append(lb);
  let lbVolta = null;
  function fecharZoom() {
    if (!lb.classList.contains("on")) return;
    lb.classList.remove("on"); lbCorpo.innerHTML = "";
    if (lbVolta) lbVolta.focus({ preventScroll: true });
    lbVolta = null;
  }
  lb.addEventListener("click", e => { e.stopPropagation(); if (!lbCorpo.contains(e.target)) fecharZoom(); });
  function ampliar(no, volta) {
    lbCorpo.innerHTML = ""; lbVolta = volta || null;
    const im = no.querySelector("img"), medir = () => { if (im.naturalWidth) lbCorpo.style.setProperty("--r", im.naturalWidth / im.naturalHeight); };
    im.addEventListener("load", medir); medir();
    lbCorpo.append(no); lb.classList.add("on"); lbX.focus({ preventScroll: true });
  }
  function zoom(f) { const n = el("figure", "fig"); n.innerHTML = `<img src="${IMG}${f.src}" alt="${f.rotulo}"><figcaption>${f.rotulo}</figcaption>`; ampliar(n); }
  /* legenda da imagem com o botão que abre a mesma visualização em tela cheia */
  function legendaZoom(texto, fazer) {
    const cap = el("figcaption", "", `<span>${texto}</span>`), b = el("button", "lupa", "⤢ ampliar");
    b.type = "button"; b.addEventListener("click", () => ampliar(fazer(), b));
    cap.append(b); return cap;
  }

  document.addEventListener("click", limpar);
  document.addEventListener("keydown", e => { if (e.key === "Escape") { if (lb.classList.contains("on")) fecharZoom(); else limpar(); } });
})();
