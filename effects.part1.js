/* Effetti per il cursore - raccolta di 36 effetti */
window.EFFECTS_ENABLED = true;

function makeEl(tag, cls, parent) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (parent) parent.appendChild(el);
  return el;
}

function on(box, type, fn) { box.addEventListener(type, fn); return () => box.removeEventListener(type, fn); }

window.EFFECTS = window.EFFECTS || [];
window.EFFECTS.push(
{
  id: 1, name: "Punto luminoso", category: "puntatore",
  init(box) {
    const dot = makeEl("div", "fx-dot", box);
    const move = (e) => {
      const r = box.getBoundingClientRect();
      dot.style.left = (e.clientX - r.left) + "px";
      dot.style.top = (e.clientY - r.top) + "px";
    };
    const clean = on(box, "mousemove", move);
    return () => { clean(); dot.remove(); };
  },
  code: `<!-- HTML -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');\nconst dot=document.createElement('div');\ndot.style.cssText='position:absolute;width:12px;height:12px;border-radius:50%;background:#3dd6c6;transform:translate(-50%,-50%);box-shadow:0 0 12px #3dd6c6;pointer-events:none;';\narea.appendChild(dot);\narea.addEventListener('mousemove',e=>{\n  const r=area.getBoundingClientRect();\n  dot.style.left=(e.clientX-r.left)+'px';\n  dot.style.top=(e.clientY-r.top)+'px';\n});\n</script>`
},
{
  id: 2, name: "Anello che segue", category: "puntatore",
  init(box) {
    const ring = makeEl("div", "fx-ring", box);
    let x = 0, y = 0, tx = 0, ty = 0, raf;
    const move = (e) => { const r = box.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; };
    const loop = () => { x += (tx - x) * 0.15; y += (ty - y) * 0.15; ring.style.left = x + "px"; ring.style.top = y + "px"; raf = requestAnimationFrame(loop); };
    const clean = on(box, "mousemove", move);
    loop();
    return () => { clean(); cancelAnimationFrame(raf); ring.remove(); };
  },
  code: `<!-- HTML -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');\nconst ring=document.createElement('div');\nring.style.cssText='position:absolute;width:34px;height:34px;border-radius:50%;border:2px solid #7c5cff;transform:translate(-50%,-50%);pointer-events:none;';\narea.appendChild(ring);\nlet x=0,y=0,tx=0,ty=0,raf;\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;});\n(function loop(){x+=(tx-x)*.15;y+=(ty-y)*.15;ring.style.left=x+'px';ring.style.top=y+'px';raf=requestAnimationFrame(loop);})();\n</script>`
},
{
  id: 3, name: "Punto con alone", category: "puntatore",
  init(box) {
    const halo = makeEl("div", "", box);
    halo.style.cssText = "position:absolute;width:40px;height:40px;border-radius:50%;background:rgba(124,92,255,0.15);transform:translate(-50%,-50%);pointer-events:none;";
    const dot = makeEl("div", "fx-dot", box);
    const move = (e) => {
      const r = box.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      dot.style.left = x + "px"; dot.style.top = y + "px";
      halo.style.left = x + "px"; halo.style.top = y + "px";
    };
    const clean = on(box, "mousemove", move);
    return () => { clean(); dot.remove(); halo.remove(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');\nconst halo=document.createElement('div');halo.style.cssText='position:absolute;width:40px;height:40px;border-radius:50%;background:rgba(124,92,255,.15);transform:translate(-50%,-50%);pointer-events:none;';\nconst dot=document.createElement('div');dot.style.cssText='position:absolute;width:12px;height:12px;border-radius:50%;background:#3dd6c6;transform:translate(-50%,-50%);box-shadow:0 0 12px #3dd6c6;pointer-events:none;';\narea.append(halo,dot);\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;dot.style.left=x+'px';dot.style.top=y+'px';halo.style.left=x+'px';halo.style.top=y+'px';});\n</script>`
},
{
  id: 4, name: "Cursore triangolo", category: "puntatore",
  init(box) {
    const cur = makeEl("div", "", box);
    cur.style.cssText = "position:absolute;width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-bottom:14px solid #ff6b6b;transform:translate(-50%,-50%);pointer-events:none;";
    const move = (e) => { const r = box.getBoundingClientRect(); cur.style.left = (e.clientX - r.left) + "px"; cur.style.top = (e.clientY - r.top) + "px"; };
    const clean = on(box, "mousemove", move);
    box.style.cursor = "none";
    return () => { clean(); cur.remove(); box.style.cursor = ""; };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');\nconst cur=document.createElement('div');\ncur.style.cssText='position:absolute;width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-bottom:14px solid #ff6b6b;transform:translate(-50%,-50%);pointer-events:none;';\narea.appendChild(cur);\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();cur.style.left=(e.clientX-r.left)+'px';cur.style.top=(e.clientY-r.top)+'px';});\n</script>`
},
{
  id: 5, name: "Cursore quadrato", category: "puntatore",
  init(box) {
    const cur = makeEl("div", "", box);
    cur.style.cssText = "position:absolute;width:16px;height:16px;background:#7c5cff;transform:translate(-50%,-50%) rotate(45deg);pointer-events:none;box-shadow:0 0 10px #7c5cff;";
    const move = (e) => { const r = box.getBoundingClientRect(); cur.style.left = (e.clientX - r.left) + "px"; cur.style.top = (e.clientY - r.top) + "px"; };
    const clean = on(box, "mousemove", move);
    box.style.cursor = "none";
    return () => { clean(); cur.remove(); box.style.cursor = ""; };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');\nconst cur=document.createElement('div');\ncur.style.cssText='position:absolute;width:16px;height:16px;background:#7c5cff;transform:translate(-50%,-50%) rotate(45deg);pointer-events:none;box-shadow:0 0 10px #7c5cff;';\narea.appendChild(cur);\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();cur.style.left=(e.clientX-r.left)+'px';cur.style.top=(e.clientY-r.top)+'px';});\n</script>`
},
{
  id: 6, name: "Cursore con scia corta", category: "puntatore",
  init(box) {
    const dots = [];
    for (let i = 0; i < 5; i++) {
      const d = makeEl("div", "fx-dot", box);
      d.style.opacity = (1 - i * 0.18).toString();
      d.style.width = (12 - i * 1.5) + "px";
      d.style.height = (12 - i * 1.5) + "px";
      dots.push({ el: d, x: 0, y: 0 });
    }
    const hist = [];
    const move = (e) => { const r = box.getBoundingClientRect(); hist.unshift({ x: e.clientX - r.left, y: e.clientY - r.top }); if (hist.length > 8) hist.pop(); };
    const loop = () => {
      dots.forEach((d, i) => {
        const p = hist[i * 1] || hist[hist.length - 1] || { x: 0, y: 0 };
        d.x += (p.x - d.x) * 0.3; d.y += (p.y - d.y) * 0.3;
        d.el.style.left = d.x + "px"; d.el.style.top = d.y + "px";
      });
      raf = requestAnimationFrame(loop);
    };
    let raf;
    const clean = on(box, "mousemove", move);
    loop();
    box.style.cursor = "none";
    return () => { clean(); cancelAnimationFrame(raf); dots.forEach(d => d.el.remove()); box.style.cursor = ""; };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');\nconst dots=[];\nfor(let i=0;i<5;i++){const d=document.createElement('div');d.style.cssText='position:absolute;border-radius:50%;background:#3dd6c6;transform:translate(-50%,-50%);box-shadow:0 0 8px #3dd6c6;pointer-events:none;';d.style.opacity=1-i*.18;d.style.width=(12-i*1.5)+'px';d.style.height=(12-i*1.5)+'px';area.appendChild(d);dots.push({el:d,x:0,y:0});}\nconst hist=[];let raf;\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();hist.unshift({x:e.clientX-r.left,y:e.clientY-r.top});if(hist.length>8)hist.pop();});\n(function loop(){dots.forEach((d,i)=>{const p=hist[i]||hist[hist.length-1]||{x:0,y:0};d.x+=(p.x-d.x)*.3;d.y+=(p.y-d.y)*.3;d.el.style.left=d.x+'px';d.el.style.top=d.y+'px';});raf=requestAnimationFrame(loop);})();\n</script>`
},

// ---------- SCIA ----------,
{
  id: 7, name: "Scia di punti", category: "scia",
  init(box) {
    const trail = [];
    const MAX = 20;
    const move = (e) => {
      const r = box.getBoundingClientRect();
      const t = document.createElement("div");
      t.className = "fx-dot";
      t.style.left = (e.clientX - r.left) + "px";
      t.style.top = (e.clientY - r.top) + "px";
      t.style.opacity = "1";
      box.appendChild(t);
      trail.push(t);
      if (trail.length > MAX) { const old = trail.shift(); old.remove(); }
      trail.forEach((el, i) => { el.style.opacity = (1 - i / MAX).toString(); el.style.transform = "translate(-50%,-50%) scale(" + (1 - i / MAX) + ")"; });
    };
    const clean = on(box, "mousemove", move);
    return () => { clean(); trail.forEach(t => t.remove()); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<style>.t{position:absolute;width:10px;height:10px;border-radius:50%;background:#3dd6c6;transform:translate(-50%,-50%);pointer-events:none;}</style>\n<script>\nconst area=document.getElementById('area');const trail=[],MAX=20;\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();const t=document.createElement('div');t.className='t';t.style.left=(e.clientX-r.left)+'px';t.style.top=(e.clientY-r.top)+'px';area.appendChild(t);trail.push(t);if(trail.length>MAX){trail.shift().remove();}trail.forEach((el,i)=>{el.style.opacity=1-i/MAX;el.style.transform='translate(-50%,-50%) scale('+(1-i/MAX)+')';});});\n</script>`
},
{
  id: 8, name: "Scia di cerchi sfumati", category: "scia",
  init(box) {
    const trail = [];
    const MAX = 16;
    const move = (e) => {
      const r = box.getBoundingClientRect();
      const t = document.createElement("div");
      t.style.cssText = "position:absolute;border-radius:50%;border:2px solid rgba(124,92,255,0.6);transform:translate(-50%,-50%);pointer-events:none;";
      t.style.width = "28px"; t.style.height = "28px";
      t.style.left = (e.clientX - r.left) + "px"; t.style.top = (e.clientY - r.top) + "px";
      box.appendChild(t); trail.push(t);
      if (trail.length > MAX) { trail.shift().remove(); }
      trail.forEach((el, i) => { el.style.opacity = (1 - i / MAX).toString(); el.style.transform = "translate(-50%,-50%) scale(" + (1 - i / MAX * 0.6) + ")"; });
    };
    const clean = on(box, "mousemove", move);
    return () => { clean(); trail.forEach(t => t.remove()); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');const trail=[],MAX=16;\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();const t=document.createElement('div');t.style.cssText='position:absolute;border-radius:50%;border:2px solid rgba(124,92,255,.6);transform:translate(-50%,-50%);pointer-events:none;width:28px;height:28px;';t.style.left=(e.clientX-r.left)+'px';t.style.top=(e.clientY-r.top)+'px';area.appendChild(t);trail.push(t);if(trail.length>MAX)trail.shift().remove();trail.forEach((el,i)=>{el.style.opacity=1-i/MAX;el.style.transform='translate(-50%,-50%) scale('+(1-i/MAX*.6)+')';});});\n</script>`
},
{
  id: 9, name: "Scia di quadrati", category: "scia",
  init(box) {
    const trail = []; const MAX = 18;
    const move = (e) => {
      const r = box.getBoundingClientRect();
      const t = document.createElement("div");
      t.style.cssText = "position:absolute;width:10px;height:10px;background:#ff6b6b;transform:translate(-50%,-50%) rotate(45deg);pointer-events:none;";
      t.style.left = (e.clientX - r.left) + "px"; t.style.top = (e.clientY - r.top) + "px";
      box.appendChild(t); trail.push(t);
      if (trail.length > MAX) trail.shift().remove();
      trail.forEach((el, i) => { el.style.opacity = (1 - i / MAX).toString(); });
    };
    const clean = on(box, "mousemove", move);
    return () => { clean(); trail.forEach(t => t.remove()); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');const trail=[],MAX=18;\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();const t=document.createElement('div');t.style.cssText='position:absolute;width:10px;height:10px;background:#ff6b6b;transform:translate(-50%,-50%) rotate(45deg);pointer-events:none;';t.style.left=(e.clientX-r.left)+'px';t.style.top=(e.clientY-r.top)+'px';area.appendChild(t);trail.push(t);if(trail.length>MAX)trail.shift().remove();trail.forEach((el,i)=>el.style.opacity=1-i/MAX);});\n</script>`
},
{
  id: 10, name: "Scia di stelle", category: "scia",
  init(box) {
    const trail = []; const MAX = 14;
    const move = (e) => {
      const r = box.getBoundingClientRect();
      const t = document.createElement("div");
      t.textContent = "★";
      t.style.cssText = "position:absolute;color:#ffd93d;transform:translate(-50%,-50%);pointer-events:none;font-size:14px;";
      t.style.left = (e.clientX - r.left) + "px"; t.style.top = (e.clientY - r.top) + "px";
      box.appendChild(t); trail.push(t);
      if (trail.length > MAX) trail.shift().remove();
      trail.forEach((el, i) => { el.style.opacity = (1 - i / MAX).toString(); el.style.transform = "translate(-50%,-50%) scale(" + (1 - i / MAX * 0.5) + ")"; });
    };
    const clean = on(box, "mousemove", move);
    return () => { clean(); trail.forEach(t => t.remove()); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');const trail=[],MAX=14;\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();const t=document.createElement('div');t.textContent='★';t.style.cssText='position:absolute;color:#ffd93d;transform:translate(-50%,-50%);pointer-events:none;font-size:14px;';t.style.left=(e.clientX-r.left)+'px';t.style.top=(e.clientY-r.top)+'px';area.appendChild(t);trail.push(t);if(trail.length>MAX)trail.shift().remove();trail.forEach((el,i)=>{el.style.opacity=1-i/MAX;el.style.transform='translate(-50%,-50%) scale('+(1-i/MAX*.5)+')';});});\n</script>`
},
{
  id: 11, name: "Scia fluida", category: "scia",
  init(box) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "100%"); svg.setAttribute("height", "100%");
    svg.style.cssText = "position:absolute;inset:0;pointer-events:none;";
    box.appendChild(svg);
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("fill", "none"); path.setAttribute("stroke", "#7c5cff"); path.setAttribute("stroke-width", "3"); path.setAttribute("stroke-linecap", "round");
    svg.appendChild(path);
    const pts = [];
    const move = (e) => { const r = box.getBoundingClientRect(); pts.push({ x: e.clientX - r.left, y: e.clientY - r.top }); if (pts.length > 30) pts.shift(); };
    const loop = () => {
      if (pts.length) {
        let d = "M " + pts[0].x + " " + pts[0].y;
        for (let i = 1; i < pts.length; i++) d += " L " + pts[i].x + " " + pts[i].y;
        path.setAttribute("d", d);
      }
      raf = requestAnimationFrame(loop);
    };
    let raf;
    const clean = on(box, "mousemove", move);
    loop();
    return () => { clean(); cancelAnimationFrame(raf); svg.remove(); };
  },
  code: `<!-- HTML+SVG+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');\nconst svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('width','100%');svg.setAttribute('height','100%');svg.style.cssText='position:absolute;inset:0;pointer-events:none;';area.appendChild(svg);\nconst path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('fill','none');path.setAttribute('stroke','#7c5cff');path.setAttribute('stroke-width','3');path.setAttribute('stroke-linecap','round');svg.appendChild(path);\nconst pts=[];let raf;\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();pts.push({x:e.clientX-r.left,y:e.clientY-r.top});if(pts.length>30)pts.shift();});\n(function loop(){if(pts.length){let d='M '+pts[0].x+' '+pts[0].y;for(let i=1;i<pts.length;i++)d+=' L '+pts[i].x+' '+pts[i].y;path.setAttribute('d',d);}raf=requestAnimationFrame(loop);})();\n</script>`
},
{
  id: 12, name: "Scia con dissolvenza", category: "scia",
  init(box) {
    const trail = []; const MAX = 24;
    const move = (e) => {
      const r = box.getBoundingClientRect();
      const t = document.createElement("div");
      t.style.cssText = "position:absolute;width:8px;height:8px;border-radius:50%;background:#3dd6c6;transform:translate(-50%,-50%);pointer-events:none;";
      t.style.left = (e.clientX - r.left) + "px"; t.style.top = (e.clientY - r.top) + "px";
      box.appendChild(t); trail.push({ el: t, life: 1 });
      if (trail.length > MAX) { const old = trail.shift(); old.el.remove(); }
    };
    const loop = () => {
      trail.forEach((o) => { o.life -= 0.04; o.el.style.opacity = Math.max(0, o.life).toString(); o.el.style.transform = "translate(-50%,-50%) scale(" + Math.max(0.2, o.life) + ")"; });
      for (let i = trail.length - 1; i >= 0; i--) if (trail[i].life <= 0) { trail[i].el.remove(); trail.splice(i, 1); }
      raf = requestAnimationFrame(loop);
    };
    let raf;
    const clean = on(box, "mousemove", move);
    loop();
    return () => { clean(); cancelAnimationFrame(raf); trail.forEach(o => o.el.remove()); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');const trail=[];let raf;\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();const t=document.createElement('div');t.style.cssText='position:absolute;width:8px;height:8px;border-radius:50%;background:#3dd6c6;transform:translate(-50%,-50%);pointer-events:none;';t.style.left=(e.clientX-r.left)+'px';t.style.top=(e.clientY-r.top)+'px';area.appendChild(t);trail.push({el:t,life:1});});\n(function loop(){trail.forEach(o=>{o.life-=.04;o.el.style.opacity=Math.max(0,o.life);o.el.style.transform='translate(-50%,-50%) scale('+Math.max(.2,o.life)+')';});for(let i=trail.length-1;i>=0;i--)if(trail[i].life<=0){trail[i].el.remove();trail.splice(i,1);}raf=requestAnimationFrame(loop);})();\n</script>`
},

// ---------- PARTICELLE ----------
);
