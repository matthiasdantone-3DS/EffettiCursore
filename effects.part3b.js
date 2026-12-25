window.EFFECTS.push(
// ---------- SUONO ----------,
{
  id: 31, name: "Click sonoro", category: "suono",
  init(box) {
    let ctx;
    const ensure = () => { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); };
    const beep = () => {
      ensure();
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.frequency.value = 660; o.type = "sine";
      g.gain.setValueAtTime(0.15, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + 0.12);
    };
    const dot = document.createElement("div");
    dot.style.cssText = "position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:40px;height:40px;border-radius:50%;background:#ff6b6b;cursor:pointer;";
    box.appendChild(dot);
    const click = () => beep();
    const clean = dot.addEventListener("click", click) || (() => {});
    // ensure cleanup
    const cleanupClick = () => dot.removeEventListener("click", click);
    const label = document.createElement("div");
    label.textContent = "Clicca il cerchio";
    label.style.cssText = "position:absolute;left:50%;top:75%;transform:translate(-50%,-50%);font-size:12px;color:#9aa0a6;";
    box.appendChild(label);
    return () => { cleanupClick(); dot.remove(); label.remove(); if (ctx) ctx.close(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;"></div>\n<script>\nconst area=document.getElementById('area');let ctx;\nconst ensure=()=>{if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();};\nconst beep=()=>{ensure();const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=660;o.type='sine';g.gain.setValueAtTime(.15,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.12);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.12);};\nconst dot=document.createElement('div');dot.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:40px;height:40px;border-radius:50%;background:#ff6b6b;cursor:pointer;';area.appendChild(dot);\ndot.addEventListener('click',beep);\n</script>`
},
{
  id: 32, name: "Hover sonoro", category: "suono",
  init(box) {
    let ctx;
    const ensure = () => { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); };
    const beep = (freq) => {
      ensure();
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.frequency.value = freq; o.type = "triangle";
      g.gain.setValueAtTime(0.12, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + 0.08);
    };
    const items = [];
    for (let i = 0; i < 3; i++) {
      const b = document.createElement("div");
      b.style.cssText = "position:absolute;top:50%;transform:translateY(-50%);width:40px;height:40px;border-radius:8px;background:#7c5cff;cursor:pointer;";
      b.style.left = (40 + i * 60) + "px";
      box.appendChild(b);
      const freq = 440 + i * 110;
      const enter = () => beep(freq);
      b.addEventListener("mouseenter", enter);
      items.push({ b, enter });
    }
    const label = document.createElement("div");
    label.textContent = "Passa sui quadrati";
    label.style.cssText = "position:absolute;left:50%;top:80%;transform:translate(-50%,-50%);font-size:12px;color:#9aa0a6;";
    box.appendChild(label);
    return () => { items.forEach(it => it.b.removeEventListener("mouseenter", it.enter)); items.forEach(it => it.b.remove()); label.remove(); if (ctx) ctx.close(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;"></div>\n<script>\nconst area=document.getElementById('area');let ctx;\nconst ensure=()=>{if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();};\nconst beep=f=>{ensure();const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;o.type='triangle';g.gain.setValueAtTime(.12,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.08);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.08);};\nfor(let i=0;i<3;i++){const b=document.createElement('div');b.style.cssText='position:absolute;top:50%;transform:translateY(-50%);width:40px;height:40px;border-radius:8px;background:#7c5cff;cursor:pointer;';b.style.left=(40+i*60)+'px';area.appendChild(b);const f=440+i*110;b.addEventListener('mouseenter',()=>beep(f));}\n</script>`
},
{
  id: 33, name: "Scia sonora", category: "suono",
  init(box) {
    let ctx;
    const ensure = () => { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); };
    let osc, gain, running = false;
    const start = () => {
      ensure();
      if (running) return;
      running = true;
      osc = ctx.createOscillator(); gain = ctx.createGain();
      osc.type = "sine"; osc.frequency.value = 400;
      gain.gain.value = 0.08;
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start();
    };
    const stop = () => { if (osc) { osc.stop(); osc.disconnect(); } running = false; osc = null; };
    const move = (e) => {
      if (!running) start();
      const r = box.getBoundingClientRect();
      const freq = 200 + (e.clientX - r.left) / box.clientWidth * 600;
      if (osc) osc.frequency.setTargetAtTime(freq, ctx.currentTime, 0.05);
    };
    const leave = () => stop();
    const c1 = on(box, "mousemove", move);
    const c2 = on(box, "mouseleave", leave);
    const label = document.createElement("div");
    label.textContent = "Muovi il mouse per suonare";
    label.style.cssText = "position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:13px;color:#9aa0a6;pointer-events:none;";
    box.appendChild(label);
    return () => { c1(); c2(); stop(); label.remove(); if (ctx) ctx.close(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');let ctx,osc,gain,running=false;\nconst ensure=()=>{if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();};\nconst start=()=>{ensure();if(running)return;running=true;osc=ctx.createOscillator();gain=ctx.createGain();osc.type='sine';osc.frequency.value=400;gain.gain.value=.08;osc.connect(gain);gain.connect(ctx.destination);osc.start();};\nconst stop=()=>{if(osc){osc.stop();osc.disconnect();}running=false;osc=null;};\narea.addEventListener('mousemove',e=>{if(!running)start();const r=area.getBoundingClientRect();const freq=200+(e.clientX-r.left)/area.clientWidth*600;if(osc)osc.frequency.setTargetAtTime(freq,ctx.currentTime,.05);});\narea.addEventListener('mouseleave',stop);\n</script>`
},
{
  id: 34, name: "Particelle sonore", category: "suono",
  init(box) {
    let ctx;
    const ensure = () => { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); };
    const beep = (freq) => {
      ensure();
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.frequency.value = freq; o.type = "square";
      g.gain.setValueAtTime(0.08, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + 0.06);
    };
    const click = (e) => {
      const r = box.getBoundingClientRect();
      const cx = e.clientX - r.left, cy = e.clientY - r.top;
      for (let i = 0; i < 8; i++) {
        const p = document.createElement("div"); p.className = "fx-particle";
        p.style.background = "#3dd6c6";
        p.style.left = cx + "px"; p.style.top = cy + "px";
        box.appendChild(p);
        beep(300 + i * 60);
        let life = 1, vx = (Math.random() - 0.5) * 3, vy = (Math.random() - 0.5) * 3;
        const anim = () => {
          life -= 0.04; vx *= 0.95; vy *= 0.95;
          const x = parseFloat(p.style.left) + vx; const y = parseFloat(p.style.top) + vy;
          p.style.left = x + "px"; p.style.top = y + "px";
          p.style.opacity = Math.max(0, life).toString();
          if (life > 0) requestAnimationFrame(anim); else p.remove();
        };
        requestAnimationFrame(anim);
      }
    };
    const clean = on(box, "click", click);
    const label = document.createElement("div");
    label.textContent = "Clicca per particelle sonore";
    label.style.cssText = "position:absolute;left:50%;top:80%;transform:translate(-50%,-50%);font-size:12px;color:#9aa0a6;pointer-events:none;";
    box.appendChild(label);
    return () => { clean(); label.remove(); if (ctx) ctx.close(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:crosshair;"></div>\n<script>\nconst area=document.getElementById('area');let ctx;\nconst ensure=()=>{if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();};\nconst beep=f=>{ensure();const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;o.type='square';g.gain.setValueAtTime(.08,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.06);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.06);};\narea.addEventListener('click',e=>{const r=area.getBoundingClientRect();const cx=e.clientX-r.left,cy=e.clientY-r.top;for(let i=0;i<8;i++){const p=document.createElement('div');p.style.cssText='position:absolute;width:6px;height:6px;border-radius:50%;background:#3dd6c6;transform:translate(-50%,-50%);pointer-events:none;';p.style.left=cx+'px';p.style.top=cy+'px';area.appendChild(p);beep(300+i*60);let life=1,vx=(Math.random()-.5)*3,vy=(Math.random()-.5)*3;(function anim(){life-=.04;vx*=.95;vy*=.95;const x=parseFloat(p.style.left)+vx,y=parseFloat(p.style.top)+vy;p.style.left=x+'px';p.style.top=y+'px';p.style.opacity=Math.max(0,life);if(life>0)requestAnimationFrame(anim);else p.remove();})();}});\n</script>`
},
{
  id: 35, name: "Magnetico sonoro", category: "suono",
  init(box) {
    let ctx;
    const ensure = () => { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); };
    let osc, gain, running = false;
    const target = document.createElement("div");
    target.style.cssText = "position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:50px;height:50px;border-radius:50%;background:#7c5cff;box-shadow:0 0 16px #7c5cff;";
    box.appendChild(target);
    const start = () => {
      ensure();
      if (running) return;
      running = true;
      osc = ctx.createOscillator(); gain = ctx.createGain();
      osc.type = "sine"; osc.frequency.value = 300;
      gain.gain.value = 0.06;
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start();
    };
    const stop = () => { if (osc) { osc.stop(); osc.disconnect(); } running = false; osc = null; };
    const move = (e) => {
      const r = box.getBoundingClientRect();
      const cx = target.offsetLeft + 25, cy = target.offsetTop + 25;
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      const dist = Math.hypot(mx - cx, my - cy);
      if (dist < 100) {
        if (!running) start();
        const freq = 200 + (100 - dist) * 8;
        if (osc) osc.frequency.setTargetAtTime(freq, ctx.currentTime, 0.05);
        gain.gain.setTargetAtTime(0.06 + (100 - dist) / 100 * 0.1, ctx.currentTime, 0.05);
      } else {
        stop();
      }
    };
    const leave = () => stop();
    const c1 = on(box, "mousemove", move);
    const c2 = on(box, "mouseleave", leave);
    return () => { c1(); c2(); stop(); target.remove(); if (ctx) ctx.close(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;"></div>\n<script>\nconst area=document.getElementById('area');let ctx,osc,gain,running=false;\nconst ensure=()=>{if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();};\nconst target=document.createElement('div');target.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:50px;height:50px;border-radius:50%;background:#7c5cff;box-shadow:0 0 16px #7c5cff;';area.appendChild(target);\nconst start=()=>{ensure();if(running)return;running=true;osc=ctx.createOscillator();gain=ctx.createGain();osc.type='sine';osc.frequency.value=300;gain.gain.value=.06;osc.connect(gain);gain.connect(ctx.destination);osc.start();};\nconst stop=()=>{if(osc){osc.stop();osc.disconnect();}running=false;osc=null;};\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();const cx=target.offsetLeft+25,cy=target.offsetTop+25;const mx=e.clientX-r.left,my=e.clientY-r.top;const dist=Math.hypot(mx-cx,my-cy);if(dist<100){if(!running)start();const freq=200+(100-dist)*8;if(osc)osc.frequency.setTargetAtTime(freq,ctx.currentTime,.05);gain.gain.setTargetAtTime(.06+(100-dist)/100*.1,ctx.currentTime,.05);}else stop();});\narea.addEventListener('mouseleave',stop);\n</script>`
},
{
  id: 36, name: "Testo sonoro", category: "suono",
  init(box) {
    let ctx;
    const ensure = () => { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); };
    const beep = (freq) => {
      ensure();
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.frequency.value = freq; o.type = "triangle";
      g.gain.setValueAtTime(0.1, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + 0.1);
    };
    const t = document.createElement("div");
    t.textContent = "Passa sulle lettere";
    t.style.cssText = "position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:18px;font-weight:700;color:#e8eaed;letter-spacing:4px;";
    box.appendChild(t);
    const chars = t.textContent.split("");
    t.textContent = "";
    const spans = chars.map((ch) => {
      const s = document.createElement("span");
      s.textContent = ch === " " ? "\u00A0" : ch;
      s.style.cssText = "display:inline-block;transition:transform .1s;";
      s.addEventListener("mouseenter", () => { s.style.transform = "scale(1.4)"; beep(500 + Math.random() * 300); });
      s.addEventListener("mouseleave", () => { s.style.transform = "scale(1)"; });
      t.appendChild(s);
      return s;
    });
    return () => { spans.forEach(s => s.remove()); t.remove(); if (ctx) ctx.close(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;"></div>\n<script>\nconst area=document.getElementById('area');let ctx;\nconst ensure=()=>{if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();};\nconst beep=f=>{ensure();const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;o.type='triangle';g.gain.setValueAtTime(.1,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.1);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.1);};\nconst t=document.createElement('div');t.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:18px;font-weight:700;color:#e8eaed;letter-spacing:4px;';area.appendChild(t);\n'Passa sulle lettere'.split('').forEach(ch=>{const s=document.createElement('span');s.textContent=ch===' '?'\u00A0':ch;s.style.cssText='display:inline-block;transition:transform .1s;';s.addEventListener('mouseenter',()=>{s.style.transform='scale(1.4)';beep(500+Math.random()*300);});s.addEventListener('mouseleave',()=>s.style.transform='scale(1)');t.appendChild(s);});\n</script>`
}
);