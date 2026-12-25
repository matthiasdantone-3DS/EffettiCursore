window.EFFECTS.push(
{
  id: 25, name: "Testo che segue", category: "testo",
  init(box) {
    const t = document.createElement("div");
    t.textContent = "Ciao!";
    t.style.cssText = "position:absolute;pointer-events:none;font-size:18px;font-weight:600;color:#3dd6c6;transform:translate(-50%,-120%);";
    box.appendChild(t);
    const move = (e) => { const r = box.getBoundingClientRect(); t.style.left = (e.clientX - r.left) + "px"; t.style.top = (e.clientY - r.top) + "px"; };
    const clean = on(box, "mousemove", move);
    return () => { clean(); t.remove(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');const t=document.createElement('div');t.textContent='Ciao!';t.style.cssText='position:absolute;pointer-events:none;font-size:18px;font-weight:600;color:#3dd6c6;transform:translate(-50%,-120%);';area.appendChild(t);\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();t.style.left=(e.clientX-r.left)+'px';t.style.top=(e.clientY-r.top)+'px';});\n</script>`
},
{
  id: 26, name: "Testo che si deforma", category: "testo",
  init(box) {
    const t = document.createElement("div");
    t.textContent = "Hover me";
    t.style.cssText = "position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:22px;font-weight:700;color:#e8eaed;transition:transform .15s;";
    box.appendChild(t);
    const move = (e) => {
      const r = box.getBoundingClientRect();
      const cx = t.offsetLeft + t.offsetWidth / 2;
      const cy = t.offsetTop + t.offsetHeight / 2;
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      const dx = mx - cx, dy = my - cy;
      const dist = Math.hypot(dx, dy);
      const scale = dist < 80 ? 1 + (80 - dist) / 80 * 0.6 : 1;
      t.style.transform = "translate(-50%,-50%) scale(" + scale + ")";
    };
    const leave = () => { t.style.transform = "translate(-50%,-50%) scale(1)"; };
    const c1 = on(box, "mousemove", move);
    const c2 = on(box, "mouseleave", leave);
    return () => { c1(); c2(); t.remove(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;"></div>\n<script>\nconst area=document.getElementById('area');const t=document.createElement('div');t.textContent='Hover me';t.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:22px;font-weight:700;color:#e8eaed;transition:transform .15s;';area.appendChild(t);\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();const cx=t.offsetLeft+t.offsetWidth/2,cy=t.offsetTop+t.offsetHeight/2;const mx=e.clientX-r.left,my=e.clientY-r.top;const dx=mx-cx,dy=my-cy,dist=Math.hypot(dx,dy);const scale=dist<80?1+(80-dist)/80*.6:1;t.style.transform='translate(-50%,-50%) scale('+scale+')';});\narea.addEventListener('mouseleave',()=>t.style.transform='translate(-50%,-50%) scale(1)');\n</script>`
},
{
  id: 27, name: "Testo con alone", category: "testo",
  init(box) {
    const t = document.createElement("div");
    t.textContent = "Glow";
    t.style.cssText = "position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:26px;font-weight:700;color:#fff;text-shadow:0 0 12px #7c5cff;";
    box.appendChild(t);
    const glow = document.createElement("div");
    glow.style.cssText = "position:absolute;width:60px;height:60px;border-radius:50%;background:radial-gradient(circle,rgba(124,92,255,.5),transparent);transform:translate(-50%,-50%);pointer-events:none;";
    box.appendChild(glow);
    const move = (e) => { const r = box.getBoundingClientRect(); glow.style.left = (e.clientX - r.left) + "px"; glow.style.top = (e.clientY - r.top) + "px"; };
    const clean = on(box, "mousemove", move);
    return () => { clean(); t.remove(); glow.remove(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;"></div>\n<script>\nconst area=document.getElementById('area');const t=document.createElement('div');t.textContent='Glow';t.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:26px;font-weight:700;color:#fff;text-shadow:0 0 12px #7c5cff;';area.appendChild(t);\nconst glow=document.createElement('div');glow.style.cssText='position:absolute;width:60px;height:60px;border-radius:50%;background:radial-gradient(circle,rgba(124,92,255,.5),transparent);transform:translate(-50%,-50%);pointer-events:none;';area.appendChild(glow);\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();glow.style.left=(e.clientX-r.left)+'px';glow.style.top=(e.clientY-r.top)+'px';});\n</script>`
},
{
  id: 28, name: "Testo che appare", category: "testo",
  init(box) {
    const t = document.createElement("div");
    t.textContent = "Ciao!";
    t.style.cssText = "position:absolute;pointer-events:none;font-size:16px;color:#3dd6c6;opacity:0;transition:opacity .2s;transform:translate(-50%,-150%);";
    box.appendChild(t);
    const move = (e) => {
      const r = box.getBoundingClientRect();
      t.style.left = (e.clientX - r.left) + "px";
      t.style.top = (e.clientY - r.top) + "px";
      t.style.opacity = "1";
    };
    const leave = () => { t.style.opacity = "0"; };
    const c1 = on(box, "mousemove", move);
    const c2 = on(box, "mouseleave", leave);
    return () => { c1(); c2(); t.remove(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');const t=document.createElement('div');t.textContent='Ciao!';t.style.cssText='position:absolute;pointer-events:none;font-size:16px;color:#3dd6c6;opacity:0;transition:opacity .2s;transform:translate(-50%,-150%);';area.appendChild(t);\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();t.style.left=(e.clientX-r.left)+'px';t.style.top=(e.clientY-r.top)+'px';t.style.opacity='1';});\narea.addEventListener('mouseleave',()=>t.style.opacity='0');\n</script>`
},
{
  id: 29, name: "Testo scritto al movimento", category: "testo",
  init(box) {
    const chars = "Effetto".split("");
    let idx = 0, last = 0;
    const move = (e) => {
      const r = box.getBoundingClientRect();
      const now = Date.now();
      if (now - last < 60) return;
      last = now;
      const ch = chars[idx % chars.length];
      idx++;
      const s = document.createElement("span");
      s.textContent = ch;
      s.style.cssText = "position:absolute;color:#7c5cff;font-weight:700;pointer-events:none;font-size:16px;transform:translate(-50%,-50%);";
      s.style.left = (e.clientX - r.left) + "px";
      s.style.top = (e.clientY - r.top) + "px";
      box.appendChild(s);
      let life = 1;
      const anim = () => { life -= 0.03; s.style.opacity = life.toString(); s.style.transform = "translate(-50%,-50%) translateY(" + (- (1 - life) * 20) + "px)"; if (life > 0) requestAnimationFrame(anim); else s.remove(); };
      requestAnimationFrame(anim);
    };
    const clean = on(box, "mousemove", move);
    return () => { clean(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;cursor:none;"></div>\n<script>\nconst area=document.getElementById('area');const chars='Effetto'.split('');let idx=0,last=0;\narea.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect();const now=Date.now();if(now-last<60)return;last=now;const ch=chars[idx%chars.length];idx++;\nconst s=document.createElement('span');s.textContent=ch;s.style.cssText='position:absolute;color:#7c5cff;font-weight:700;pointer-events:none;font-size:16px;transform:translate(-50%,-50%);';s.style.left=(e.clientX-r.left)+'px';s.style.top=(e.clientY-r.top)+'px';area.appendChild(s);\nlet life=1;(function anim(){life-=.03;s.style.opacity=life;s.style.transform='translate(-50%,-50%) translateY('+(-(1-life)*20)+'px)';if(life>0)requestAnimationFrame(anim);else s.remove();})();});\n</script>`
},
{
  id: 30, name: "Macchina da scrivere", category: "testo",
  init(box) {
    const t = document.createElement("div");
    t.style.cssText = "position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:18px;font-weight:600;color:#e8eaed;";
    box.appendChild(t);
    const full = "Ciao mondo";
    let i = 0, typing = false, interval;
    const start = () => {
      if (typing) return;
      typing = true; i = 0; t.textContent = "";
      interval = setInterval(() => {
        t.textContent = full.slice(0, i + 1);
        i++;
        if (i >= full.length) { clearInterval(interval); typing = false; }
      }, 80);
    };
    const enter = () => start();
    const c1 = on(box, "mouseenter", enter);
    return () => { c1(); clearInterval(interval); t.remove(); };
  },
  code: `<!-- HTML+CSS+JS -->\n<div id="area" style="position:relative;height:160px;background:#171a21;overflow:hidden;"></div>\n<script>\nconst area=document.getElementById('area');const t=document.createElement('div');t.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:18px;font-weight:600;color:#e8eaed;';area.appendChild(t);\nconst full='Ciao mondo';let i=0,typing=false,iv;\narea.addEventListener('mouseenter',()=>{if(typing)return;typing=true;i=0;t.textContent='';iv=setInterval(()=>{t.textContent=full.slice(0,i+1);i++;if(i>=full.length){clearInterval(iv);typing=false;}},80);});\n</script>`
},
);