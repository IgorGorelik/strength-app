// Strength: Back in Shape. Без скрипта каждая страница читается целиком.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, calm = !root.classList.contains('move');
  const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
  root.classList.add('js');

  // Другой язык предлагаем строкой сверху, не навязываем
  const ask = $('.suggest'), langs = $$('#langs a');
  if (ask && !keep('site-lang')) {
    const have = Object.fromEntries(langs.map(a => [a.lang, a]));
    const pick = (navigator.languages || []).map(l => /^iw/.test(l) ? 'he' : l.slice(0, 2)).find(l => have[l]);
    if (pick && pick !== root.lang) {
      const a = $('a', ask);
      a.href = have[pick].href; a.lang = pick; a.textContent = have[pick].dataset.say; a.onclick = () => keep('site-lang', pick);
      $('button', ask).onclick = () => { keep('site-lang', root.lang); ask.hidden = true; };
      ask.hidden = false;
    }
  }
  langs.forEach(a => a.addEventListener('click', () => { keep('site-lang', a.lang); if (location.hash) a.hash = location.hash; }));

  // Пункт меню, который ведёт вниз этой же страницы, меню закрывает
  $$('#menu a[href^="#"]').forEach(a => a.addEventListener('click', () => a.closest('[popover]').hidePopover()));

  // App Store или APK: на своём устройстве одна кнопка, на прочих компьютерах в конце страницы обе. Планшет Android в Chrome зовёт себя Linux
  const agent = navigator.userAgent, tablet = /Linux/.test(agent) && navigator.maxTouchPoints > 1 && matchMedia('(hover: none)').matches;
  const mine = /android/i.test(agent) || tablet ? 'android' : /iPhone|iPad|Macintosh/.test(agent) ? 'apple' : '';
  if (mine) $$('[data-for]').forEach(x => x.hidden = x.dataset.for !== mine);

  const rod = $('#rod');
  if (rod) {
    const SAY = JSON.parse($('#say').textContent), fmt = n => root.lang === 'ru' ? String(n).replace('.', ',') : String(n);
    // Штанга: тот же рисунок, что в приложении (Shared/BarbellView.swift)
const LOOK={20:['#2f6fd0',64,15],15:['#e0b32e',58,13.5],10:['#3d9b5b',50,12],5:['#e9eaec',39,11],2.5:['#c8453b',30,9.5],1.25:['#9aa0a8',23,8]};
const HAVE=[20,15,10,5,5,2.5,1.25],BAR=20,TURN=.3,SLEEVE=5.2;
const pick=(need,i=0)=>{if(Math.abs(need)<.01)return[];for(let j=i;j<HAVE.length;j++){if(HAVE[j]>need+.01)continue;const r=pick(need-HAVE[j],j+1);if(r)return[HAVE[j],...r]}return null};
const tone=(h,f)=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>f<=1?x*f:x+(1-x)*(f-1));return`rgb(${c.map(x=>Math.round(Math.min(1,x)*255))})`};
const grey=v=>{const n=Math.round(Math.min(1,v)*255);return`rgb(${n},${n},${n})`};
const rod=$('#rod'),c=rod.getContext('2d');
const down=(r,stops)=>{const g=c.createLinearGradient(0,-r,0,r);for(const[o,k]of stops)g.addColorStop(o,k);return g};
const metal=(r,b)=>down(r,[[0,.42],[.2,.82],[.32,1.1],[.48,.72],[.8,.36],[.92,.5],[1,.3]].map(([o,v])=>[o,grey(v*b)]));
const oval=(x,r,t=TURN)=>{c.beginPath();c.ellipse(x,0,r*t,r,0,0,7)};
const barrel=(a,b,r,t=TURN)=>{c.beginPath();c.ellipse(b,0,r*t,r,0,-Math.PI/2,Math.PI/2);c.ellipse(a,0,r*t,r,0,Math.PI/2,Math.PI*1.5);c.closePath()};
const fill=f=>{c.fillStyle=f;c.fill()},line=(s,w)=>{c.strokeStyle=s;c.lineWidth=w;c.stroke()};
const tube=(a,b,shade)=>{barrel(a,b,SLEEVE);fill(metal(SLEEVE,.95));if(shade){const g=c.createLinearGradient(a-1,0,a+9,0);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');barrel(a,Math.min(b,a+12),SLEEVE);fill(g)}
 oval(b,SLEEVE);fill(down(SLEEVE,[[0,grey(.9)],[1,grey(.55)]]));line('rgba(0,0,0,.3)',.5);oval(b,SLEEVE*.45);fill(grey(.3))};
const plate=(x,w,r,hex,kg,t,spin)=>{const f=x+w,k=v=>tone(hex,v);
 barrel(x,f,r,t);fill(down(r,[[0,k(.8)],[.08,k(1.25)],[.17,k(1.45)],[.3,k(1)],[.62,k(.72)],[.9,k(.42)],[1,k(.34)]]));
 oval(f,r,t);fill(down(r,[[0,k(1.2)],[.5,k(.92)],[1,k(.62)]]));oval(f,r-.4,t);line(down(r,[[0,'rgba(255,255,255,.55)'],[.5,'rgba(255,255,255,.12)'],[1,'rgba(0,0,0,.25)']]),.8);
 oval(f,r*.87,t);fill(down(r,[[0,k(.55)],[.35,k(.74)],[1,k(.86)]]));line(down(r,[[0,'rgba(0,0,0,.4)'],[1,'rgba(255,255,255,.3)']]),.6);
 if(r>17){oval(f,r*.48,t);fill(down(r*.5,[[0,k(1.12)],[1,k(.66)]]));line('rgba(0,0,0,.22)',.6);
  c.save();c.translate(f,0);c.scale(t,1);c.rotate(spin);c.fillStyle=kg===5||kg===15?'rgba(0,0,0,.72)':'rgba(255,255,255,.92)';c.font=`800 ${r*.29}px ui-rounded,system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';
  for(let i=0;i<2;i++){c.fillText(fmt(kg),0,-r*.725);c.rotate(Math.PI)}c.restore()}
 const hub=Math.min(r*.62,7.6);oval(f,hub,t);fill(down(hub,[[0,grey(.92)],[1,grey(.5)]]));oval(f,SLEEVE+.5,t);fill(grey(.08))};

let set=[],gone=[],born=0,clampFrom=0;
const wide=l=>l.reduce((s,p)=>s+LOOK[p.kg][2],0);
const ease=q=>{q=Math.min(1,Math.max(0,q));return 1-(1-q)**3};
function draw(now){
 const dpr=Math.min(devicePixelRatio||1,2),pw=rod.clientWidth,ph=rod.clientHeight;
 if(rod.width!==Math.round(pw*dpr)||rod.height!==Math.round(ph*dpr)){rod.width=Math.round(pw*dpr);rod.height=Math.round(ph*dpr)}
 const t=(now-born)/1000,k=ph/70,W=pw/k;let busy=false,dip=0;
 const all=[...gone.map(p=>({...p,out:Math.min(1,Math.max(0,(t-p.at)/.32))**2,leave:1})),...set.map(p=>{const q=(t-p.at)/.5;if(p.fresh&&q<1.6)busy=true;if(p.fresh&&q>.95){const d=t-p.at-.475;dip+=(.4+p.kg*.05)*Math.exp(-9*d)*Math.sin(30*d)}return{...p,out:p.fresh?1-ease(q):0}})];
 if(gone.some(p=>t<p.at+.32))busy=true;
 c.setTransform(dpr*k,0,0,dpr*k,0,0);c.clearRect(0,0,W,70);c.translate(0,35+dip);
 const start=W*(W>150?.38:.24),end=Math.min(W-10,start+118),away=W+16,sq=Math.min(1,(end-start-20)/Math.max(1,wide(set)));
 c.fillStyle=metal(3.4,.88);c.fillRect(0,-3.4,start-6,6.8);
 c.save();c.beginPath();c.rect(0,-3.4,start-30,6.8);c.clip();c.beginPath();for(let x=-8;x<start;x+=2){c.moveTo(x,-3.4);c.lineTo(x+6.8,3.4);c.moveTo(x+6.8,-3.4);c.lineTo(x,3.4)}line('rgba(0,0,0,.28)',.5);c.restore();
 barrel(start-8,start,10.5);fill(metal(10.5,.86));oval(start,10.5);fill(down(10.5,[[0,grey(.69)],[1,grey(.43)]]));line('rgba(255,255,255,.35)',.6);tube(start,end);
 all.map(p=>{const seat=start+p.under*sq;return{...p,x:seat+(away-seat)*p.out}}).sort((a,b)=>a.x-b.x).forEach(p=>{if(p.out>.995)return;const[h,H,w]=LOOK[p.kg],air=Math.min(1,Math.max(0,(p.x-end)/(away-end)));
  c.save();c.translate(0,-7*air);c.globalAlpha=Math.min(1,(1-air)*2.2);plate(p.x,w*sq,H/2*(1+.05*air),h,p.kg,TURN*(1+.5*air),p.out*3.4);c.restore();if(p.x+w*sq<end)tube(p.x+w*sq,end,1)});
 const last=set.length?set.at(-1).at+.42:.25,on=ease((t-last)/.34);if(on<1)busy=true;
 if(on>0){const s=start+wide(set)*sq,x=s+(away-s)*(1-on),r=8.8;c.save();c.globalAlpha=Math.min(1,on*3);barrel(x,x+9,r);fill(down(r,[[0,grey(.2)],[.2,grey(.48)],[.45,grey(.2)],[1,grey(.06)]]));oval(x+9,r);fill(down(r,[[0,grey(.34)],[1,grey(.14)]]));line('rgba(255,255,255,.22)',.6);oval(x+9,SLEEVE+.6);fill(grey(.05));
  if(x+9<end)tube(x+9,end,1);c.fillStyle='#ff7a1a';c.beginPath();c.roundRect(x+.5,-10.2,10,3.4,1.6);c.fill();c.restore()}
 if(busy&&!calm)requestAnimationFrame(draw);
}
const kg=$('#w');
function load(first){
 const v=+kg.value,side=pick((v-BAR)/2)||[],old=set.map(p=>p.kg);let same=0;while(!first&&same<side.length&&old[same]===side[same])same++;
 gone=first?[]:set.slice(same).reverse().map((p,i)=>({...p,at:i*.09}));
 const from=gone.length*.09+(gone.length?.18:0);let under=0;
 set=side.map((w,i)=>{const p={kg:w,under,at:i<same?0:from+(i-same)*.2,fresh:i>=same};under+=LOOK[w][2];return p});
 $('#kg').textContent=SAY.kg.replace('{n}',fmt(v));kg.setAttribute('aria-valuetext',SAY.kg.replace('{n}',fmt(v)));
 $('#side').innerHTML=side.length?SAY.side.replace('{plates}',`<bdi dir="ltr">${side.map(fmt).join(' + ')}</bdi>`):SAY.empty;
 born=performance.now()-(calm?9e3:0);requestAnimationFrame(draw);
}
kg.addEventListener('input',()=>load());
$('#less').onclick=()=>{kg.stepDown();load()};$('#more').onclick=()=>{kg.stepUp();load()};
    const sizes = new ResizeObserver(() => requestAnimationFrame(draw)); sizes.observe(rod); load(true);
    document.fonts?.ready.then(() => requestAnimationFrame(draw));

    // Праздники языка и страны посетителя (FestiveKit). В обычный день ничего нет. Посмотреть любой: ?holiday=hanukkah
    const hero = $('.hero'), sill = document.createElement('span');
    const lay = () => { const k = rod.clientHeight / 70, W = rod.clientWidth / k; sill.style.cssText = `left:2px;top:${rod.offsetTop + 31.6 * k}px;width:${(W * (W > 150 ? .38 : .24) - 9) * k - 2}px;height:${6.8 * k}px`; };
    sill.className = 'sill'; hero.append(sill); lay();
    const party = () => window.Festive?.start({ hero, caps: '.sill', words: 'h1, .lead, .small', holiday: new URLSearchParams(location.search).get('holiday') || undefined });
    let feast = party();
    if (feast?.holiday) {
      // Набор живёт только на первом экране, поэтому у остальной страницы свой неподвижный слой: падающее — за текстом, ответ на нажатие — поверх
      const fall = document.createElement('div'), over = document.createElement('div'), dusk = matchMedia('(prefers-color-scheme: dark)');
      fall.className = 'fall'; over.className = 'fall over'; $('main').before(fall, over);
      let rest, from;
      const lift = () => rest.on && over.append(fall.lastChild);
      const cover = () => { rest?.stop(); over.replaceChildren(); rest = Festive.start({ hero: fall, dark: dusk.matches, garland: false, holiday: feast.holiday }); lift(); };
      cover(); dusk.addEventListener('change', () => { feast.stop(); feast = party(); cover(); say(); });
      document.addEventListener('pointerdown', e => { from = e.isPrimary && !e.button && !e.target.closest('.hero, .head, [popover]') ? e : null; }, { passive: true });
      document.addEventListener('pointerup', e => {
        if (from && Math.hypot(e.clientX - from.clientX, e.clientY - from.clientY) < 10 && e.timeStamp - from.timeStamp < 500) rest.tap(e.clientX, e.clientY);
        from = null;
      }, { passive: true });
      const icon = document.createElement('button'), row = document.createElement('button');
      const say = () => { hero.classList.toggle('feast', feast.on); root.classList.toggle('party', feast.on); lay(); [icon, row].forEach(b => b.setAttribute('aria-checked', feast.on)); };
      for (const b of [icon, row]) { b.type = 'button'; b.setAttribute('role', 'switch'); b.onclick = () => { feast.toggle(); rest.set(feast.on); lift(); say(); }; }
      icon.className = 'ghost fest'; icon.title = feast.label; icon.setAttribute('aria-label', feast.label);
      icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4l1.9 5.1L18 11l-5.1 1.9L11 18l-1.9-5.1L4 11l5.1-1.9zM18.5 15.5v5M16 18h5"/></svg>';
      row.className = 'fest'; row.textContent = feast.label;
      $('.head .ghost').before(icon); $('#menu').append(row); say();
      new ResizeObserver(lay).observe(rod);
    }

    // Фигура: прокрутка ведёт румынскую тягу. Без движения — все шаги списком и нижняя точка
    const N = 26, frames = [], fig = $('#fig'), g = fig.getContext('2d'), steps = $$('.lift li'), lift = $('.lift');
    const base = new URL('.', $('script[src$="site.js"]').src);
    fig.width = fig.height = 720; let shown = -1;
    const show = i => {
      let j = i; while (j >= 0 && !(frames[j]?.complete && frames[j].naturalWidth)) j--; if (j < 0 || j === shown) return; shown = j; g.clearRect(0, 0, 720, 720);
      const s = g.createRadialGradient(360, 676, 10, 360, 676, 250); s.addColorStop(0, 'rgba(0,0,0,.34)'); s.addColorStop(1, 'rgba(0,0,0,0)');
      g.save(); g.translate(0, 600); g.scale(1, .112); g.fillStyle = s; g.fillRect(0, 300, 720, 760); g.restore(); g.drawImage(frames[j], 0, 0, 720, 720);
    };
    if (!calm) root.classList.add('live');
    const follow = () => {
      if (calm) return show(16);
      const r = lift.getBoundingClientRect(), q = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))); show(Math.round(q * (N - 1)));
      const at = q < .5 ? 0 : q < .66 ? 1 : q < .93 ? 2 : 3; steps.forEach((s, k) => s.classList.toggle('on', k === at));
    };
    const fetchFrames = () => { for (let i = 0; i < N; i++) { const m = new Image; m.onload = () => { shown = -1; follow(); }; m.src = new URL(`f/${String(i).padStart(2, '0')}.webp`, base); frames.push(m); } };
    new IntersectionObserver((es, o) => { if (es.some(x => x.isIntersecting)) { o.disconnect(); fetchFrames(); } }, { rootMargin: '150% 0px' }).observe(lift);

    // Гриф в шапке: дошёл до главы, и её блин встаёт на место
    const plates = $$('.bar a'), parts = plates.map(a => $(a.hash));
    let due = 0;
    const scrolled = () => { due = 0; follow(); const end = innerHeight + scrollY >= root.scrollHeight - 4; parts.forEach((s, i) => plates[i].classList.toggle('on', end || s.getBoundingClientRect().top < innerHeight * .5)); };
    const later = () => { due ||= requestAnimationFrame(scrolled); };
    addEventListener('scroll', later, { passive: true }); addEventListener('resize', later); scrolled();
    if (location.hash) addEventListener('load', () => { try { $(location.hash)?.scrollIntoView({ behavior: 'instant' }); } catch {} });
  }

  // Руководство: блины глав, затем одна глава; поиск до пункта, выбор устройства
  const chaps = $$('.chap');
  if (chaps.length) {
    const later = 'onbeforematch' in root, box = $('#find'), found = $('.found'), list = $('ol', found), none = $('.none'), toc = $$('aside a:not(.up)'), devs = $$('#devs input');
    const low = s => s.toLocaleLowerCase(root.lang).replace(/[’‘׳]/g, "'").replace(/[”“״]/g, '"').replace(/\u00a0/g, ' ').replaceAll('ё', 'е'); let at = -1;
    const clear = () => { root.classList.remove('seek'); found.hidden = true; box.value = ''; };
    const open = c => {
      root.classList.toggle('open', !!c); $$('img', c || document.createElement('i')).forEach(i => { i.loading = 'eager'; });
      chaps.forEach(x => { x.classList.toggle('on', x === c); if (later) x === c ? x.removeAttribute('hidden') : x.setAttribute('hidden', 'until-found'); });
      toc.forEach(a => c && a.hash.slice(1) === c.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    };
    const go = () => {
      const x = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))), c = x && x.closest('.chap');
      clear(); open(c || x && chaps.find(k => k.classList.contains('on')) || null); // полка внизу страницы открытую главу не закрывает
      c && c !== x ? x.scrollIntoView({ behavior: 'instant', block: 'center' }) : c ? scrollTo({ top: $('.gd').offsetTop - 80, behavior: 'instant' }) : x ? x.scrollIntoView() : scrollTo({ top: 0, behavior: 'instant' });
    };
    const points = chaps.flatMap(c => $$('.pts section', c).map(s => ({ id: s.id, dev: c.dataset.d, where: $('h2', c).textContent, head: $('h3', s).textContent, body: [...s.children].slice(1).flatMap(x => x.children.length && /^[UO]L$/.test(x.tagName) ? [...x.children] : [x]).map(x => x.textContent).join(' ') })));
    points.forEach(p => p.low = low(`${p.where} ${p.head} ${p.body}`));
    const lit = (s, words) => {
      const f = document.createDocumentFragment(), l = low(s); let i = 0;
      while (i < s.length) {
        let best = -1, len = 0;
        for (const w of words) { const k = l.indexOf(w, i); if (k >= 0 && (best < 0 || k < best)) { best = k; len = w.length; } }
        if (best < 0) break;
        const m = document.createElement('mark'); m.textContent = s.slice(best, best + len); f.append(s.slice(i, best), m); i = best + len;
      }
      f.append(s.slice(i)); return f;
    };
    const cut = (p, words) => { const k = Math.min(...words.map(w => low(p.body).indexOf(w)).filter(k => k >= 0), 1e4), a = k > 110 && k < 1e4 ? p.body.lastIndexOf(' ', k - 60) + 1 : 0; return (a ? '… ' : '') + p.body.slice(a, a + 190).trim() + (p.body.length > a + 190 ? '…' : ''); };
    const look = () => {
      // Окончания открыты: «штанга» находит и «штангу»
      const words = low(box.value).split(/\s+/).filter(Boolean).map(w => root.lang === 'ru' ? w.length > 5 ? w.slice(0, -2) : w.length > 3 ? w.slice(0, -1) : w : w.length > 5 ? w.slice(0, -1) : w), dev = devs.find(d => d.checked).value; at = -1;
      root.classList.toggle('seek', words.length > 0); found.hidden = !words.length; if (!words.length) return;
      const rate = p => (dev && !p.dev.includes(dev) ? 3 : 0) + (words.every(w => low(p.head).includes(w)) ? 0 : words.some(w => low(p.head + p.where).includes(w)) ? 1 : 2);
      const hits = points.filter(p => words.every(w => p.low.includes(w))).sort((a, b) => rate(a) - rate(b)).slice(0, 30);
      list.replaceChildren(...hits.map(p => {
        const li = document.createElement('li'), a = document.createElement('a'), s = document.createElement('small'), b = document.createElement('b'), t = document.createElement('p');
        a.href = '#' + p.id; s.textContent = p.where; b.append(lit(p.head, words)); t.append(lit(cut(p, words), words)); a.append(s, b, t);
        a.onclick = () => { if (a.hash === location.hash) go(); }; li.append(a); return li;
      }));
      none.hidden = hits.length > 0;
    };
    box.addEventListener('input', look);
    box.addEventListener('keydown', e => {
      const as = $$('a', list); if (e.isComposing) return;
      if (e.key === 'Escape') return clear();
      if (e.key === 'Enter') return void as[Math.max(at, 0)]?.click();
      const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d || !as.length) return;
      e.preventDefault(); as[at]?.classList.remove('at'); at = (at + d + as.length) % as.length; as[at].classList.add('at'); as[at].scrollIntoView({ block: 'nearest' });
    });
    const choose = () => { const d = devs.find(x => x.checked).value; $$('.tile').forEach(t => t.classList.toggle('off', !!d && !t.dataset.d.split(' ').includes(d))); look(); };
    devs.forEach(d => d.addEventListener('change', choose)); choose();
    chaps.forEach(c => c.addEventListener('beforematch', () => {
      const to = document.getElementById(location.hash.slice(1)); if (to && c.contains(to)) return;
      clear(); open(c); try { history.replaceState(null, '', '#' + c.id); } catch {}
    }));
    $('aside .up').onclick = e => { e.preventDefault(); location.hash ? location.hash = '' : go(); };
    go(); addEventListener('hashchange', go);
  }
}
