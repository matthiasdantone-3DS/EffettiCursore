window.EFFECTS.push(
{
  id: 13, name: "Esplosione al click", category: "particelle",
  init(box) {
    const click = (e) => {
      const r = box.getBoundingClientRect();
      const cx = e.clientX - r.left, cy = e.clientY - r.top;
      for (let i = 0; i < 18; i++) {
        const p = document.createElement("div"); p.className = "fx-particle";
        p.style.left = cx + "px"; p.style.top = cy + "px";
        const color = ["#7c5cff", "#3dd6c6", "#ff6b6b", "#ffd93d"][i % 4];
        p.style.background = color;
        box.appendChild(p);
        const ang = (Math.PI * 2 * i) / 18;
        const speed = 2 + Math.random() * 3;
        let vx = Math.cos(ang) * speed, vy = Math.sin(ang) * speed, life = 1;
        const anim = () => {
          life -= 0.03; vx *= 0.96; vy *= 0.96; vy += 0.05;
          const x = parseFloat(p.style.left) + vx; const y = parseFloat(p.style.top) + vy;
          p.style.left = x + "px"; p.style.top = y + "px";
          p.style.opacity = Math.max(0, life).toString();
          if (life > 0) requestAnimationFrame(anim); else p.remove();
        };
        requestAnimationFrame(anim);
      }
    };
    const clean = on(box, "click", click);
    return () => { clean(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:crosshair;"></div>\n<script>\nconst area=document.getElementById('area');\narea.addEventListener('click',e=>{const r=area.getBoundingClientRect();const cx=e.clientX-r.left,cy=e.clientY-r.top;\nfor(let i=0;i<18;i++){const p=document.createElement('div');p.style.cssText='position:absolute;width:6px;height:6px;border-radius:50%;transform:translate(-50%,-50%);pointer-events:none;';p.style.left=cx+'px';p.style.top=cy+'px';const c=['#7c5cff','#3dd6c6','#ff6b6b','#ffd93d'][i%4];p.style.background=c;area.appendChild(p);\nconst ang=Math.PI*2*i/18,sp=2+Math.random()*3;let vx=Math.cos(ang)*sp,vy=Math.sin(ang)*sp,life=1;\n(function anim(){life-=.03;vx*=.96;vy*=.96;vy+=.05;const x=parseFloat(p.style.left)+vx,y=parseFloat(p.style.top)+vy;p.style.left=x+'px';p.style.top=y+'px';p.style.opacity=Math.max(0,life);if(life>0)requestAnimationFrame(anim);else p.remove();})();}\n});\n</script>`
},
{
  id: 14, name: "Particelle che seguono", category: "particelle",
  init(box) {
    const particles = [];
    for (let i = 0; i < 12; i++) {
      const p = document.createElement("div"); p.className = "fx-particle";
      p.style.background = "#7c5cff"; p.style.opacity = "0.7";
      box.appendChild(p); particles.push({ el: p, x: 0, y: 0 });
    }
    let tx = 0, ty = 0;
    const move = (e) => { const r = box.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; };
    const loop = () => {
      particles.forEach((p, i) => {
        const lag = (i + 1) * 0.08;
        p.x += (tx - p.x) * (0.2 - i * 0.01);
        p.y += (ty - p.y) * (0.2 - i * 0.01);
        p.el.style.left = p.x + "px"; p.el.style.top = p.y + "px";
        p.el.style.opacity = (1 - i / particles.length * 0.6).toString();
      });
      raf = requestAnimationFrame(loop);
    };
    let raf;
    const clean = on(box, "mousemove", move);
    loop();
    return () => { clean(); cancelAnimationFrame(raf); particles.forEach(p => p.el.remove()); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');const ps=[];\nfor(let i=0;i<12;i++){const p=document.createElement('div');p.style.cssText='position:absolute;width:6px;height:6px;border-radius:50%;background:#7c5cff;transform:translate(-50%,-50%);pointer-events:none;';area.appendChild(p);ps.push({el:p,x:0,y:0});}\nlet tx=0,ty=0,raf;\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;});\n(function loop(){ps.forEach((p,i)=>{p.x+=(tx-p.x)*(0.2-i*.01);p.y+=(ty-p.y)*(0.2-i*.01);p.el.style.left=p.x+'px';p.el.style.top=p.y+'px';p.el.style.opacity=1-i/ps.length*.6;});raf=requestAnimationFrame(loop);})();\n</script>`
},
{
  id: 15, name: "Pioggia di particelle", category: "particelle",
  init(box) {
    const particles = [];
    const spawn = () => {
      const p = document.createElement("div"); p.className = "fx-particle";
      p.style.background = "#3dd6c6";
      p.style.left = Math.random() * box.clientWidth + "px";
      p.style.top = "-6px";
      box.appendChild(p);
      particles.push({ el: p, vy: 1 + Math.random() * 2, vx: (Math.random() - 0.5) * 0.5 });
    };
    const interval = setInterval(spawn, 80);
    const loop = () => {
      particles.forEach((p, i) => {
        const x = parseFloat(p.el.style.left) + p.vx;
        const y = parseFloat(p.el.style.top) + p.vy;
        p.vy += 0.05;
        p.el.style.left = x + "px"; p.el.style.top = y + "px";
        if (y > box.clientHeight + 10) { p.el.remove(); particles.splice(i, 1); }
      });
      raf = requestAnimationFrame(loop);
    };
    let raf;
    loop();
    return () => { clearInterval(interval); cancelAnimationFrame(raf); particles.forEach(p => p.el.remove()); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;"></div>\n<script>\nconst area=document.getElementById('area');const ps=[];\nconst spawn=()=>{const p=document.createElement('div');p.style.cssText='position:absolute;width:6px;height:6px;border-radius:50%;background:#3dd6c6;transform:translate(-50%,-50%);pointer-events:none;';p.style.left=Math.random()*area.clientWidth+'px';p.style.top='-6px';area.appendChild(p);ps.push({el:p,vy:1+Math.random()*2,vx:(Math.random()-.5)*.5});};\nconst iv=setInterval(spawn,80);let raf;\n(function loop(){ps.forEach((p,i)=>{const x=parseFloat(p.el.style.left)+p.vx,y=parseFloat(p.el.style.top)+p.vy;p.vy+=.05;p.el.style.left=x+'px';p.el.style.top=y+'px';if(y>area.clientHeight+10){p.el.remove();ps.splice(i,1);}});raf=requestAnimationFrame(loop);})();\n</script>`
},
{
  id: 16, name: "Particelle magnetiche", category: "particelle",
  init(box) {
    const pts = [];
    for (let i = 0; i < 24; i++) {
      const p = document.createElement("div"); p.className = "fx-particle";
      p.style.background = "#7c5cff";
      p.style.left = Math.random() * box.clientWidth + "px";
      p.style.top = Math.random() * box.clientHeight + "px";
      box.appendChild(p);
      pts.push({ el: p, x: parseFloat(p.style.left), y: parseFloat(p.style.top), vx: 0, vy: 0 });
    }
    let tx = box.clientWidth / 2, ty = box.clientHeight / 2;
    const move = (e) => { const r = box.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; };
    const loop = () => {
      pts.forEach((p) => {
        const dx = tx - p.x, dy = ty - p.y;
        const dist = Math.max(20, Math.hypot(dx, dy));
        p.vx += dx / dist * 0.4; p.vy += dy / dist * 0.4;
        p.vx *= 0.85; p.vy *= 0.85;
        p.x += p.vx; p.y += p.vy;
        p.el.style.left = p.x + "px"; p.el.style.top = p.y + "px";
      });
      raf = requestAnimationFrame(loop);
    };
    let raf;
    const clean = on(box, "mousemove", move);
    loop();
    return () => { clean(); cancelAnimationFrame(raf); pts.forEach(p => p.el.remove()); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');const pts=[];\nfor(let i=0;i<24;i++){const p=document.createElement('div');p.style.cssText='position:absolute;width:6px;height:6px;border-radius:50%;background:#7c5cff;transform:translate(-50%,-50%);pointer-events:none;';p.style.left=Math.random()*area.clientWidth+'px';p.style.top=Math.random()*area.clientHeight+'px';area.appendChild(p);pts.push({el:p,x:parseFloat(p.style.left),y:parseFloat(p.style.top),vx:0,vy:0});}\nlet tx=area.clientWidth/2,ty=area.clientHeight/2,raf;\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;});\n(function loop(){pts.forEach(p=>{const dx=tx-p.x,dy=ty-p.y,dist=Math.max(20,Math.hypot(dx,dy));p.vx+=dx/dist*.4;p.vy+=dy/dist*.4;p.vx*=.85;p.vy*=.85;p.x+=p.vx;p.y+=p.vy;p.el.style.left=p.x+'px';p.el.style.top=p.y+'px';});raf=requestAnimationFrame(loop);})();\n</script>`
},
{
  id: 17, name: "Particelle con gravità", category: "particelle",
  init(box) {
    const pts = [];
    const spawn = (x, y) => {
      const p = document.createElement("div"); p.className = "fx-particle";
      p.style.background = "#ffd93d";
      p.style.left = x + "px"; p.style.top = y + "px";
      box.appendChild(p);
      pts.push({ el: p, x, y, vx: (Math.random() - 0.5) * 4, vy: -Math.random() * 4 - 1, life: 1 });
    };
    const click = (e) => { const r = box.getBoundingClientRect(); spawn(e.clientX - r.left, e.clientY - r.top); };
    const clean = on(box, "click", click);
    const loop = () => {
      pts.forEach((p, i) => {
        p.vy += 0.15; p.x += p.vx; p.y += p.vy; p.life -= 0.01;
        p.el.style.left = p.x + "px"; p.el.style.top = p.y + "px";
        p.el.style.opacity = Math.max(0, p.life).toString();
        if (p.life <= 0 || p.y > box.clientHeight + 20) { p.el.remove(); pts.splice(i, 1); }
      });
      raf = requestAnimationFrame(loop);
    };
    let raf;
    loop();
    return () => { clean(); cancelAnimationFrame(raf); pts.forEach(p => p.el.remove()); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:crosshair;"></div>\n<script>\nconst area=document.getElementById('area');const pts=[];\narea.addEventListener('click',e=>{const r=area.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;const p=document.createElement('div');p.style.cssText='position:absolute;width:6px;height:6px;border-radius:50%;background:#ffd93d;transform:translate(-50%,-50%);pointer-events:none;';p.style.left=x+'px';p.style.top=y+'px';area.appendChild(p);pts.push({el:p,x,y,vx:(Math.random()-.5)*4,vy:-Math.random()*4-1,life:1});});\nlet raf;\n(function loop(){pts.forEach((p,i)=>{p.vy+=.15;p.x+=p.vx;p.y+=p.vy;p.life-=.01;p.el.style.left=p.x+'px';p.el.style.top=p.y+'px';p.el.style.opacity=Math.max(0,p.life);if(p.life<=0||p.y>area.clientHeight+20){p.el.remove();pts.splice(i,1);}});raf=requestAnimationFrame(loop);})();\n</script>`
},
{
  id: 18, name: "Stelle scintillanti", category: "particelle",
  init(box) {
    const stars = [];
    for (let i = 0; i < 30; i++) {
      const s = document.createElement("div");
      s.textContent = "✦";
      s.style.cssText = "position:absolute;color:#ffd93d;pointer-events:none;font-size:12px;transform:translate(-50%,-50%);";
      s.style.left = Math.random() * box.clientWidth + "px";
      s.style.top = Math.random() * box.clientHeight + "px";
      box.appendChild(s);
      stars.push({ el: s, base: Math.random() * Math.PI * 2, speed: 0.02 + Math.random() * 0.04 });
    }
    let t = 0;
    const loop = () => {
      t += 0.05;
      stars.forEach((s) => {
        const op = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * s.speed * 10 + s.base));
        s.el.style.opacity = op.toString();
        s.el.style.transform = "translate(-50%,-50%) scale(" + (0.8 + 0.4 * Math.sin(t + s.base)) + ")";
      });
      raf = requestAnimationFrame(loop);
    };
    let raf;
    loop();
    return () => { cancelAnimationFrame(raf); stars.forEach(s => s.el.remove()); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;"></div>\n<script>\nconst area=document.getElementById('area');const stars=[];\nfor(let i=0;i<30;i++){const s=document.createElement('div');s.textContent='✦';s.style.cssText='position:absolute;color:#ffd93d;pointer-events:none;font-size:12px;transform:translate(-50%,-50%);';s.style.left=Math.random()*area.clientWidth+'px';s.style.top=Math.random()*area.clientHeight+'px';area.appendChild(s);stars.push({el:s,base:Math.random()*Math.PI*2,speed:.02+Math.random()*.04});}\nlet t=0,raf;\n(function loop(){t+=.05;stars.forEach(s=>{const op=.3+.7*(.5+.5*Math.sin(t*s.speed*10+s.base));s.el.style.opacity=op;s.el.style.transform='translate(-50%,-50%) scale('+(.8+.4*Math.sin(t+s.base))+')';});raf=requestAnimationFrame(loop);})();\n</script>`
},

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
      const dx