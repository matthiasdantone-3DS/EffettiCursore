window.EFFECTS.push(
// ---------- MAGNETICO ----------,
{
  id: 19, name: "Pulsante magnetico", category: "magnetico",
  init(box) {
    const btn = document.createElement("button");
    btn.textContent = "Passa qui";
    btn.style.cssText = "position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:10px 16px;border-radius:8px;border:none;background:#7c5cff;color:#fff;cursor:pointer;transition:transform .1s;";
    box.appendChild(btn);
    const move = (e) => {
      const r = box.getBoundingClientRect();
      const bx = btn.offsetLeft + btn.offsetWidth / 2;
      const by = btn.offsetTop + btn.offsetHeight / 2;
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      const dx = mx - bx, dy = my - by;
      const dist = Math.hypot(dx, dy);
      if (dist < 80) {
        btn.style.transform = "translate(calc(-50% + " + (dx * 0.4) + "px), calc(-50% + " + (dy * 0.4) + "px))";
      } else {
        btn.style.transform = "translate(-50%,-50%)";
      }
    };
    const clean = on(box, "mousemove", move);
    return () => { clean(); btn.remove(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;"></div>\n<script>\nconst area=document.getElementById('area');\nconst btn=document.createElement('button');btn.textContent='Passa qui';btn.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:10px 16px;border-radius:8px;border:none;background:#7c5cff;color:#fff;cursor:pointer;';area.appendChild(btn);\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();const bx=btn.offsetLeft+btn.offsetWidth/2,by=btn.offsetTop+btn.offsetHeight/2;const mx=e.clientX-r.left,my=e.clientY-r.top;const dx=mx-bx,dy=my-by,dist=Math.hypot(dx,dy);if(dist<80)btn.style.transform='translate(calc(-50% + '+(dx*.4)+'px), calc(-50% + '+(dy*.4)+'px))';else btn.style.transform='translate(-50%,-50%)';});\n</script>`
},
{
  id: 20, name: "Testo magnetico", category: "magnetico",
  init(box) {
    const txt = document.createElement("span");
    txt.textContent = "Magnetico";
    txt.style.cssText = "position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:24px;font-weight:700;color:#e8eaed;transition:transform .1s;";
    box.appendChild(txt);
    const move = (e) => {
      const r = box.getBoundingClientRect();
      const cx = txt.offsetLeft + txt.offsetWidth / 2;
      const cy = txt.offsetTop + txt.offsetHeight / 2;
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      const dx = mx - cx, dy = my - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < 100) {
        txt.style.transform = "translate(calc(-50% + " + (dx * 0.3) + "px), calc(-50% + " + (dy * 0.3) + "px))";
      } else {
        txt.style.transform = "translate(-50%,-50%)";
      }
    };
    const clean = on(box, "mousemove", move);
    return () => { clean(); txt.remove(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;"></div>\n<script>\nconst area=document.getElementById('area');const txt=document.createElement('span');txt.textContent='Magnetico';txt.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:24px;font-weight:700;color:#e8eaed;';area.appendChild(txt);\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();const cx=txt.offsetLeft+txt.offsetWidth/2,cy=txt.offsetTop+txt.offsetHeight/2;const mx=e.clientX-r.left,my=e.clientY-r.top;const dx=mx-cx,dy=my-cy,dist=Math.hypot(dx,dy);if(dist<100)txt.style.transform='translate(calc(-50% + '+(dx*.3)+'px), calc(-50% + '+(dy*.3)+'px))';else txt.style.transform='translate(-50%,-50%)';});\n</script>`
},
{
  id: 21, name: "Icona magnetica", category: "magnetico",
  init(box) {
    const icon = document.createElement("div");
    icon.textContent = "★";
    icon.style.cssText = "position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:40px;color:#ffd93d;";
    box.appendChild(icon);
    const move = (e) => {
      const r = box.getBoundingClientRect();
      const cx = icon.offsetLeft + icon.offsetWidth / 2;
      const cy = icon.offsetTop + icon.offsetHeight / 2;
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      const dx = mx - cx, dy = my - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < 120) {
        icon.style.transform = "translate(calc(-50% + " + (dx * 0.35) + "px), calc(-50% + " + (dy * 0.35) + "px)) rotate(" + (dx * 0.2) + "deg)";
      } else {
        icon.style.transform = "translate(-50%,-50%)";
      }
    };
    const clean = on(box, "mousemove", move);
    return () => { clean(); icon.remove(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;"></div>\n<script>\nconst area=document.getElementById('area');const icon=document.createElement('div');icon.textContent='★';icon.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:40px;color:#ffd93d;';area.appendChild(icon);\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();const cx=icon.offsetLeft+icon.offsetWidth/2,cy=icon.offsetTop+icon.offsetHeight/2;const mx=e.clientX-r.left,my=e.clientY-r.top;const dx=mx-cx,dy=my-cy,dist=Math.hypot(dx,dy);if(dist<120)icon.style.transform='translate(calc(-50% + '+(dx*.35)+'px), calc(-50% + '+(dy*.35)+'px)) rotate('+(dx*.2)+'deg)';else icon.style.transform='translate(-50%,-50%)';});\n</script>`
},
{
  id: 22, name: "Card magnetica", category: "magnetico",
  init(box) {
    const card = document.createElement("div");
    card.style.cssText = "position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:120px;height:80px;background:#1e222c;border:1px solid #2a2f3a;border-radius:10px;transition:transform .1s;";
    box.appendChild(card);
    const move = (e) => {
      const r = box.getBoundingClientRect();
      const cx = card.offsetLeft + card.offsetWidth / 2;
      const cy = card.offsetTop + card.offsetHeight / 2;
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      const dx = (mx - cx) / (box.clientWidth / 2);
      const dy = (my - cy) / (box.clientHeight / 2);
      card.style.transform = "translate(-50%,-50%) perspective(400px) rotateY(" + (dx * 15) + "deg) rotateX(" + (-dy * 15) + "deg)";
    };
    const leave = () => { card.style.transform = "translate(-50%,-50%)"; };
    const c1 = on(box, "mousemove", move);
    const c2 = on(box, "mouseleave", leave);
    return () => { c1(); c2(); card.remove(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;"></div>\n<script>\nconst area=document.getElementById('area');const card=document.createElement('div');card.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:120px;height:80px;background:#1e222c;border:1px solid #2a2f3a;border-radius:10px;';area.appendChild(card);\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();const cx=card.offsetLeft+card.offsetWidth/2,cy=card.offsetTop+card.offsetHeight/2;const mx=e.clientX-r.left,my=e.clientY-r.top;const dx=(mx-cx)/(area.clientWidth/2),dy=(my-cy)/(area.clientHeight/2);card.style.transform='translate(-50%,-50%) perspective(400px) rotateY('+(dx*15)+'deg) rotateX('+(-dy*15)+'deg)';});\narea.addEventListener('mouseleave',()=>card.style.transform='translate(-50%,-50%)');\n</script>`
},
{
  id: 23, name: "Cursore attratto", category: "magnetico",
  init(box) {
    const target = document.createElement("div");
    target.style.cssText = "position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:40px;height:40px;border-radius:50%;background:#3dd6c6;box-shadow:0 0 16px #3dd6c6;";
    box.appendChild(target);
    const dot = document.createElement("div"); dot.className = "fx-dot";
    box.appendChild(dot);
    let x = 0, y = 0, tx = 0, ty = 0;
    const move = (e) => { const r = box.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; };
    const loop = () => {
      const tRect = { x: target.offsetLeft + 20, y: target.offsetTop + 20 };
      const dist = Math.hypot(tx - tRect.x, ty - tRect.y);
      let ax = tx, ay = ty;
      if (dist < 90) { const pull = (90 - dist) / 90; ax = tx + (tRect.x - tx) * pull * 0.6; ay = ty + (tRect.y - ty) * pull * 0.6; }
      x += (ax - x) * 0.2; y += (ay - y) * 0.2;
      dot.style.left = x + "px"; dot.style.top = y + "px";
      raf = requestAnimationFrame(loop);
    };
    let raf;
    const clean = on(box, "mousemove", move);
    loop();
    box.style.cursor = "none";
    return () => { clean(); cancelAnimationFrame(raf); dot.remove(); target.remove(); box.style.cursor = ""; };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');const target=document.createElement('div');target.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:40px;height:40px;border-radius:50%;background:#3dd6c6;box-shadow:0 0 16px #3dd6c6;';area.appendChild(target);\nconst dot=document.createElement('div');dot.style.cssText='position:absolute;width:12px;height:12px;border-radius:50%;background:#fff;transform:translate(-50%,-50%);pointer-events:none;';area.appendChild(dot);\nlet x=0,y=0,tx=0,ty=0,raf;\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;});\n(function loop(){const t={x:target.offsetLeft+20,y:target.offsetTop+20};const dist=Math.hypot(tx-t.x,ty-t.y);let ax=tx,ay=ty;if(dist<90){const pull=(90-dist)/90;ax=tx+(t.x-tx)*pull*.6;ay=ty+(t.y-ty)*pull*.6;}x+=(ax-x)*.2;y+=(ay-y)*.2;dot.style.left=x+'px';dot.style.top=y+'px';raf=requestAnimationFrame(loop);})();\n</script>`
},
{
  id: 24, name: "Elemento elastico", category: "magnetico",
  init(box) {
    const el = document.createElement("div");
    el.style.cssText = "position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:50px;height:50px;border-radius:50%;background:#7c5cff;box-shadow:0 0 16px #7c5cff;";
    box.appendChild(el);
    let x = box.clientWidth / 2, y = box.clientHeight / 2, vx = 0, vy = 0;
    const move = (e) => { const r = box.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; };
    let tx = x, ty = y;
    const loop = () => {
      const ax = (tx - x) * 0.08, ay = (ty - y) * 0.08;
      vx = (vx + ax) * 0.8; vy = (vy + ay) * 0.8;
      x += vx; y += vy;
      el.style.left = x + "px"; el.style.top = y + "px";
      raf = requestAnimationFrame(loop);
    };
    let raf;
    const clean = on(box, "mousemove", move);
    loop();
    return () => { clean(); cancelAnimationFrame(raf); el.remove(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;"></div>\n<script>\nconst area=document.getElementById('area');const el=document.createElement('div');el.style.cssText='position:absolute;width:50px;height:50px;border-radius:50%;background:#7c5cff;box-shadow:0 0 16px #7c5cff;transform:translate(-50%,-50%);';area.appendChild(el);\nlet x=area.clientWidth/2,y=area.clientHeight/2,vx=0,vy=0,tx=x,ty=y,raf;\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;});\n(function loop(){const ax=(tx-x)*.08,ay=(ty-y)*.08;vx=(vx+ax)*.8;vy=(vy+ay)*.8;x+=vx;y+=vy;el.style.left=x+'px';el.style.top=y+'px';raf=requestAnimationFrame(loop);})();\n</script>`
},

// ---------- TESTO ----------
);