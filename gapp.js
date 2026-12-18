/* App Gestor — demo interativa (dados de exemplo) */
(() => {
const BRL = v => v.toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
const N = v => v.toLocaleString('pt-BR');
const TABS = ['Início','NF','Metas','Vendas','Estoque','Finanças'];
const IC = {
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  moon:'<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',
  scan:'<path d="M3 7V4h3M21 7V4h-3M3 17v3h3M21 17v3h-3M7 8v8M10 8v8M13 8v8M16 8v8"/>',
  doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7"/>',
  chev:'<path d="M9 6l6 6-6 6"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  shirt:'<path d="M8 3l4 2 4-2 5 4-3 3-2-1v12H8V9l-2 1-3-3z"/>'
};
const svg = (p, s=18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

const seed = () => ({
  tab: 0, nfFilter: 'Pendentes', period: 'Semana', q: '', hide: false,
  nfs: [
    {n:'10234', f:'Fornecedor Alpha', v:1998.48, p:6, d:12, l:false},
    {n:'10251', f:'Moda Beta', v:802.81, p:7, d:9, l:false},
    {n:'10260', f:'Calçados Gama', v:2340.00, p:12, d:8, l:false},
    {n:'10277', f:'Têxtil Delta', v:3115.90, p:20, d:5, l:false},
    {n:'10283', f:'Acessórios Ômega', v:640.00, p:15, d:3, l:false}
  ],
  baseLanc: 58
});
const PROD = [
  {nm:'Camiseta básica algodão', ref:'0012', cores:['#111','#888','#e94b8a','#fff','#24315e','#2f7bff'], g:'P–GG', q:112, de:199, por:129.9},
  {nm:'Polo piquet', ref:'0031', cores:['#24315e','#fff','#7a1f2b','#4d7c5a','#111'], g:'P–GG', q:48, de:239, por:189.9},
  {nm:'Bermuda sarja', ref:'0027', cores:['#c9b48a','#24315e','#111','#6b6b5a'], g:'38–48', q:64, de:0, por:159.9},
  {nm:'Calça chino', ref:'0044', cores:['#c9b48a','#24315e','#111'], g:'38–48', q:37, de:0, por:229.9},
  {nm:'Tênis casual', ref:'0058', cores:['#fff','#111'], g:'38–44', q:22, de:349, por:299.9}
];
const VENDAS = {
  'Semana': {lucro:5120, pcs:64, fat:9840, lab:['S','T','Q','Q','S','S','D'], b:[.45,.6,.5,.7,.85,1,.35], k:1},
  'Mês': {lucro:21480, pcs:262, fat:41300, lab:['S1','S2','S3','S4'], b:[.62,.74,.81,1], k:4},
  'Ano': {lucro:238900, pcs:2980, fat:462000, lab:['J','F','M','A','M','J','J','A','S','O','N','D'], b:[.5,.45,.55,.6,.66,.58,.62,.64,.6,.7,.82,1], k:46}
};
const RANK = [['Camiseta básica algodão',18],['Polo piquet',11],['Bermuda sarja',9],['Calça chino',6],['Tênis casual',4]];
const METAS = [['Ana',96],['Bruno',81],['Carla',74],['Diego',64]];

function App(root, opts = {}) {
  let S = seed();
  root.innerHTML = `<div class="ga">
    <div class="ga-h"><div class="ga-lg">G</div><div class="ga-tt"><small>SUA LOJA</small><b>Gestor</b></div>
      <div class="ga-ic"><button data-act="eye" aria-label="Ocultar valores">${svg(IC.eye)}</button><button aria-label="Tema" tabindex="-1">${svg(IC.moon)}</button></div></div>
    <div class="ga-t" role="tablist">${TABS.map((t,i)=>`<button role="tab" data-tab="${i}">${t}</button>`).join('')}</div>
    <div class="ga-m"></div>
    <div class="ga-toast" aria-live="polite"></div>
    <div class="ga-f"><span>Configurações</span><span>Suporte</span><span class="y">Painel do chefe</span></div>
  </div>`;
  const ga = root.firstElementChild, M = ga.querySelector('.ga-m'), toastEl = ga.querySelector('.ga-toast');
  const $ = v => `<span class="m">${BRL(v)}</span>`;
  const pend = () => S.nfs.filter(x => !x.l);
  const total = () => S.baseLanc + S.nfs.length;
  const lanc = () => S.baseLanc + S.nfs.filter(x => x.l).length;

  const screens = {
    0: () => { const p = pend(), v = p.reduce((a,x)=>a+x.v,0), pc = p.reduce((a,x)=>a+x.p,0), pr = lanc()/total();
      return `<div class="ga-hi">Boa noite · ${new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})}</div>
      <div class="ga-big"><small>DINHEIRO PARADO EM NOTAS SEM ENTRADA</small><b data-c="${v}" data-f="brl" class="m">${BRL(v)}</b>
        <span>${p.length} notas sem entrada · ${pc} peças</span><div class="ga-bar"><i style="--w:${pr*100}%"></i></div><span>${lanc()} de ${total()} notas com entrada (${Math.round(pr*100)}%)</span></div>
      <button class="ga-btn ghost" data-go="1">${svg(IC.doc)} Relatório</button>
      <div class="ga-2">
        <button class="ga-tile o" data-go="1"><small>PARADAS 7+ DIAS</small><b>${p.filter(x=>x.d>=7).length} notas</b><span class="m">${BRL(p.filter(x=>x.d>=7).reduce((a,x)=>a+x.v,0))}</span></button>
        <button class="ga-tile o" data-go="4"><small>REPOSIÇÃO</small><b>24 peças</b><span>9 produtos em falta</span></button>
        <button class="ga-tile" data-go="4"><small>PEÇAS EM ESTOQUE</small><b data-c="1250">1.250</b><span>86 modelos</span></button>
        <button class="ga-tile" data-go="4"><small>ESTOQUE EM VALOR</small><b class="m">R$ 248.300</b><span>98% com preço</span></button>
      </div>
      <h4>Alertas</h4>
      <button class="ga-al r" data-go="4">9 campeões de venda sem estoque ${svg(IC.chev,14)}</button>
      <button class="ga-al" data-go="4">Estoque alto (9+ meses): 3 ${svg(IC.chev,14)}</button>
      <button class="ga-al r" data-go="1">Nota mais antiga sem entrada: ${p.length?Math.max(...p.map(x=>x.d)):0} dias ${svg(IC.chev,14)}</button>`; },

    1: () => { const p = pend(), v = p.reduce((a,x)=>a+x.v,0), pc = p.reduce((a,x)=>a+x.p,0);
      const list = S.nfs.filter(x => S.nfFilter==='Todas' || (S.nfFilter==='Pendentes' ? !x.l : x.l));
      return `<div class="ga-big o"><small>PENDENTE DE LANÇAR</small><b data-c="${v}" data-f="brl" class="m">${BRL(v)}</b>
        <span><strong>${p.length}</strong> notas · <strong>${pc}</strong> peças</span><div class="ga-bar"><i style="--w:${lanc()/total()*100}%"></i></div><span>Lançadas <strong>${lanc()} de ${total()}</strong></span></div>
      <div class="ga-seg">${['Pendentes','Lançadas','Todas'].map(t=>`<button data-nff="${t}" class="${S.nfFilter===t?'on':''}">${t}</button>`).join('')}</div>
      ${list.length ? list.map(x=>`<div class="ga-nf" data-nf="${x.n}"><div class="r1"><b>NF ${x.n}</b><b class="m">${BRL(x.v)}</b></div>
        <div class="r2"><span>${x.f}</span><span>${x.p} peças</span></div>
        <div class="r3">${x.l?'<em class="ok">Lançada ✓</em>':`<em class="${x.d>=7?'bad':'warn'}">Parada há ${x.d} dias</em>`}</div>
        ${x.l?'':`<button class="ga-btn" data-lanc="${x.n}">Marcar como lançada</button>`}</div>`).join('') : '<div class="ga-empty">Tudo lançado. Nenhuma nota parada. 🎉</div>'}`; },

    2: () => `<div class="ga-big"><small>META DA LOJA · SEMANA</small><b data-c="82" data-f="pct">82%</b><span class="m">R$ 32.800 de R$ 40.000</span><div class="ga-bar"><i style="--w:82%"></i></div><span>Faltam 2 dias · precisa de <span class="m">R$ 3.600</span>/dia</span></div>
      <h4>Equipe</h4>${METAS.map(([n,p],i)=>`<div class="ga-mt"><div class="av">${n[0]}</div><div class="nm"><b>${n}</b><div class="ga-bar sm"><i style="--w:${p}%;transition-delay:${i*.12}s"></i></div></div><em class="${p>=80?'ok':p>=70?'warn':'bad'}">${p}%</em></div>`).join('')}
      <div class="ga-note">Toque em Vendas para ver o que cada um mais vendeu.</div>`,

    3: () => { const V = VENDAS[S.period];
      return `<h4 class="t0">Mais vendidos</h4><div class="ga-chips">${Object.keys(VENDAS).map(k=>`<button data-per="${k}" class="${S.period===k?'on':''}">${k}</button>`).join('')}</div>
      <div class="ga-big"><small>LUCRO BRUTO DESSES PRODUTOS</small><b data-c="${V.lucro}" data-f="brl" class="m">${BRL(V.lucro)}</b><span><strong>${N(V.pcs)}</strong> peças · <strong class="m">${BRL(V.fat)}</strong> faturados</span></div>
      <div class="ga-chart">${V.b.map((h,i)=>`<div><i style="--h:${h};transition-delay:${i*.05}s"></i><span>${V.lab[i]}</span></div>`).join('')}</div>
      <h4>Ranking · Top 5</h4>${RANK.map(([n,u],i)=>`<div class="ga-rk"><span class="p">${i+1}º</span><span class="n">${n}</span><em>${N(u*V.k)} un</em></div>`).join('')}`; },

    4: () => { const q = S.q.trim().toLowerCase(), L = PROD.filter(x=>!q || (x.nm+' '+x.ref).toLowerCase().includes(q));
      return `<div class="ga-big"><small>PEÇAS EM ESTOQUE</small><b data-c="1250">1.250</b><span><strong>86</strong> modelos · <strong class="m">R$ 248.300</strong> a preço de venda</span></div>
      <button class="ga-btn" data-scan>${svg(IC.scan)} Bipar peça pela câmera</button>
      <label class="ga-q">${svg(IC.search,16)}<input type="search" placeholder="Buscar nome, ref. ou cor" value="${S.q.replace(/"/g,'&quot;')}" aria-label="Buscar produto"></label>
      <div class="ga-cnt">${L.length} modelos</div>
      ${L.map(x=>`<div class="ga-pr"><div class="im">${svg(IC.shirt,34)}</div><div class="tx"><b>${x.nm}</b><span>Ref. ${x.ref} · ${x.cores.length} cores · ${x.g}</span>
        <div class="dots">${x.cores.map(c=>`<i style="background:${c}"></i>`).join('')}</div>
        <div class="pz">${x.de?`<s class="m">${BRL(x.de)}</s>`:''}<b class="m">${BRL(x.por)}</b>${x.de?`<em>-${Math.round((1-x.por/x.de)*100)}%</em>`:''}</div></div>
        <div class="qt"><b>${x.q}</b><span>peças</span></div></div>`).join('') || '<div class="ga-empty">Nenhum produto encontrado.</div>'}`; },

    5: () => `<div class="ga-big"><small>RESULTADO DO MÊS</small><b data-c="23100" data-f="brl" class="m">${BRL(23100)}</b><span>Faturamento <strong class="m">${BRL(41300)}</strong> · Despesas <strong class="m">${BRL(18200)}</strong></span></div>
      <div class="ga-fin"><div><span>Faturamento</span><i style="--w:100%"></i></div><div><span>Despesas</span><i class="o" style="--w:44%"></i></div><div><span>Resultado</span><i class="g" style="--w:56%"></i></div></div>
      <h4>Contas a pagar</h4>
      ${[['Aluguel','vence 20/12',6500],['Fornecedor Alpha','vence 22/12',1998.48],['Energia','vence 28/12',820]].map(([a,b,c])=>`<div class="ga-rk"><span class="n">${a}<small>${b}</small></span><em class="m">${BRL(c)}</em></div>`).join('')}`
  };

  function countUp() {
    M.querySelectorAll('[data-c]').forEach(el => {
      const end = +el.dataset.c, f = el.dataset.f, t0 = performance.now();
      const fm = v => f==='brl' ? BRL(v) : f==='pct' ? Math.round(v)+'%' : N(Math.round(v));
      const step = t => { const k = Math.min(1,(t-t0)/800), e = 1-Math.pow(1-k,3); el.textContent = fm(end*e); if (k<1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }
  function render(anim = true) {
    ga.querySelectorAll('.ga-t button').forEach((b,i) => { b.classList.toggle('on', i===S.tab); b.setAttribute('aria-selected', i===S.tab); });
    const tb = ga.querySelector('.ga-t'), on = tb.querySelector('.on'); if (on) tb.scrollTo({left: on.offsetLeft - tb.clientWidth/2 + on.offsetWidth/2, behavior: anim?'smooth':'auto'});
    M.innerHTML = `<div class="ga-scr${anim?' in':''}">${screens[S.tab]()}</div>`;
    ga.classList.toggle('hide', S.hide);
    requestAnimationFrame(() => requestAnimationFrame(() => M.firstElementChild.classList.add('go')));
    if (anim) countUp();
  }
  function go(i) { S.tab = i; M.scrollTop = 0; render(); }
  function toast(t) { toastEl.textContent = t; toastEl.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(()=>toastEl.classList.remove('on'), 1800); }
  function lancar(n) {
    const card = M.querySelector(`[data-nf="${n}"]`); const x = S.nfs.find(y=>y.n===n); if (!x || x.l) return;
    x.l = true; card && card.classList.add('out');
    setTimeout(() => { render(false); countUpBig(); toast(`NF ${n} lançada ✓`); }, 380);
  }
  function countUpBig() { const b = M.querySelector('.ga-big b[data-c]'); if (b) { b.classList.add('pulse'); setTimeout(()=>b.classList.remove('pulse'),600); } }
  function scan() {
    const ov = document.createElement('div'); ov.className = 'ga-cam';
    ov.innerHTML = `<div class="fr"><i></i></div><p>Aponte para o código de barras</p><button class="ga-btn ghost" data-close>Cancelar</button>`;
    ga.appendChild(ov); requestAnimationFrame(()=>ov.classList.add('on'));
    const t = setTimeout(() => { const x = PROD[0];
      ov.innerHTML = `<div class="ga-found"><div class="im">${svg(IC.shirt,40)}</div><small>PEÇA ENCONTRADA</small><b>${x.nm}</b><span>Ref. ${x.ref} · Tam. M · Azul</span>
        <div class="row"><div><small>NO ESTOQUE</small><b>${x.q}</b></div><div><small>PREÇO</small><b class="m">${BRL(x.por)}</b></div></div>
        <button class="ga-btn" data-close>Pronto</button></div>`; }, 1700);
    ov.addEventListener('click', e => { if (e.target.closest('[data-close]')) { clearTimeout(t); ov.classList.remove('on'); setTimeout(()=>ov.remove(), 250); } });
  }
  if (opts.interactive) {
    ga.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.tab) go(+b.dataset.tab);
      else if (b.dataset.go) go(+b.dataset.go);
      else if (b.dataset.nff) { S.nfFilter = b.dataset.nff; render(false); }
      else if (b.dataset.per) { S.period = b.dataset.per; render(true); }
      else if (b.dataset.lanc) lancar(b.dataset.lanc);
      else if ('scan' in b.dataset) scan();
      else if (b.dataset.act === 'eye') { S.hide = !S.hide; ga.classList.toggle('hide', S.hide); toast(S.hide ? 'Valores ocultos' : 'Valores visíveis'); }
    });
    ga.addEventListener('input', e => { if (e.target.matches('.ga-q input')) { S.q = e.target.value; const pos = e.target.selectionStart; render(false); const inp = M.querySelector('.ga-q input'); inp.focus(); inp.setSelectionRange(pos,pos); } });
  } else ga.setAttribute('inert', '');
  render();
  return { go, lancar, scan, reset(){ S = seed(); render(); }, get tab(){ return S.tab; } };
}

function init() {
  const mini = document.getElementById('gmini'); if (!mini) return;
  const demo = App(mini.querySelector('.gs'));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let vis = true, paused = false, step = 0;
  new IntersectionObserver(e => vis = e[0].isIntersecting).observe(mini);
  const plan = [[0],[1],[1,'lanc'],[3],[4],[4,'scan'],[2],[5]];
  if (!reduce) setInterval(() => {
    if (!vis || paused) return;
    step = (step + 1) % plan.length; const [t, a] = plan[step];
    if (step === 0) demo.reset(); else if (demo.tab !== t) demo.go(t);
    if (a === 'lanc') demo.lancar(['10234','10251','10260','10277','10283'][0]);
    if (a === 'scan') demo.scan();
  }, 2600);

  const modal = document.getElementById('gmodal'), host = modal.querySelector('.gs');
  let big = null, last = null;
  const open = () => { last = document.activeElement; paused = true;
    big = App(host, {interactive:true}); modal.hidden = false; document.documentElement.classList.add('glock');
    requestAnimationFrame(()=>modal.classList.add('on')); modal.querySelector('.gx').focus(); };
  const close = () => { modal.classList.remove('on'); document.documentElement.classList.remove('glock');
    setTimeout(()=>{ modal.hidden = true; host.innerHTML = ''; }, 250); paused = false; last && last.focus(); };
  mini.addEventListener('click', open);
  mini.addEventListener('keydown', e => { if (e.key==='Enter' || e.key===' ') { e.preventDefault(); open(); } });
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.gx')) close(); if (e.target.closest('.grs')) big && big.reset(); });
  document.addEventListener('keydown', e => { if (e.key==='Escape' && !modal.hidden) close(); });
}
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
