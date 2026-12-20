
// Jeu d'infiltration : eviter les champs de vision, atteindre la cible, sortir.
(function () {
  const toile = document.getElementById("toile-jeu");
  const ctx = toile.getContext("2d");
  const etat = document.getElementById("etat-jeu");
  const niveauTexte = document.getElementById("niveau-jeu");
  const L = toile.width, H = toile.height;
  const niveaux = [
    { murs: [[180,120,26,300],[420,60,26,260],[640,220,26,300]], gardes: [
      {x:320,y:150,dx:0,dy:1.4,min:90,max:430},{x:560,y:420,dx:0,dy:-1.5,min:140,max:470}] },
    { murs: [[150,80,26,240],[150,400,300,26],[520,120,26,300],[700,60,26,220]], gardes: [
      {x:340,y:220,dx:1.5,dy:0,min:210,max:480},{x:620,y:470,dx:-1.6,dy:0,min:470,max:820},
      {x:790,y:360,dx:0,dy:1.5,min:300,max:500}] },
    { murs: [[130,150,300,26],[130,150,26,280],[470,80,26,300],[620,300,240,26],[620,300,26,200]], gardes: [
      {x:300,y:330,dx:1.7,dy:0,min:190,max:440},{x:560,y:180,dx:0,dy:1.7,min:90,max:430},
      {x:760,y:140,dx:-1.8,dy:0,min:560,max:830},{x:720,y:470,dx:0,dy:-1.6,min:360,max:510}] }
,
    { murs: [[160,60,26,220],[160,380,320,26],[560,140,26,300],[740,60,26,200]], gardes: [
      {x:360,y:180,dx:1.8,dy:0,min:220,max:520},{x:660,y:470,dx:-1.9,dy:0,min:500,max:830},
      {x:800,y:330,dx:0,dy:1.8,min:270,max:500},{x:280,y:470,dx:0,dy:-1.7,min:430,max:520}] },
    { murs: [[120,200,280,26],[120,200,26,260],[500,60,26,260],[500,420,320,26],[700,180,26,240]], gardes: [
      {x:300,y:120,dx:1.9,dy:0,min:150,max:460},{x:610,y:300,dx:0,dy:1.9,min:120,max:470},
      {x:790,y:120,dx:-2,dy:0,min:580,max:840},{x:350,y:480,dx:1.8,dy:0,min:180,max:620}] },
    { murs: [[150,100,26,320],[150,100,300,26],[560,140,26,320],[560,434,300,26],[380,260,26,200]], gardes: [
      {x:300,y:220,dx:2,dy:0,min:200,max:520},{x:680,y:90,dx:-2.1,dy:0,min:500,max:840},
      {x:720,y:360,dx:0,dy:2,min:180,max:500},{x:260,y:480,dx:2,dy:0,min:120,max:520},
      {x:470,y:120,dx:0,dy:1.9,min:70,max:230}] }
  ];
  let niveau = 0, joueur, cible, sortie, gardes, murs, ciblePrise, fini, debutChrono, ombres, difficulte = 1, fragments, alerte, particules, animationFin = null;
  const touches = {};
  function demarrer(n) {
    niveau = n % niveaux.length;
    const conf = niveaux[niveau];
    murs = conf.murs.map(m => ({x:m[0],y:m[1],w:m[2],h:m[3]}));
    gardes = conf.gardes.map(g => { const c = Object.assign({}, g); c.dx *= difficulte; c.dy *= difficulte; return c; });
    joueur = {x:55,y:H-55,r:14,angle:-Math.PI/2,pas:0};
    cible = {x:L-70,y:70,r:16};
    sortie = {x:L-70,y:H-60,w:56,h:56};
    ciblePrise = false; fini = false; debutChrono = Date.now(); alerte = 0; particules = []; animationFin = null;
    fragments = [{x:120,y:120,pris:false},{x:L/2,y:90,pris:false},{x:L-140,y:H/2,pris:false}]; ombres = [{x:90,y:90,w:150,h:110},{x:L-260,y:H-190,w:150,h:110},{x:L/2-80,y:H/2-55,w:160,h:110}];
    niveauTexte.textContent = "Niveau " + (niveau + 1) + " / " + niveaux.length;
    etat.textContent = "Ramasse les 3 fragments dorés, puis atteins la cible rouge. Maj pour courir.";
  }
  function collision(x,y,r) {
    if (x < r || y < r || x > L-r || y > H-r) return true;
    return murs.some(m => x+r > m.x && x-r < m.x+m.w && y+r > m.y && y-r < m.y+m.h);
  }
  function dansOmbre() { return ombres.some(o => joueur.x > o.x && joueur.x < o.x+o.w && joueur.y > o.y && joueur.y < o.y+o.h); }
  function vu(g) {
    if (dansOmbre()) return false;
    const dx = joueur.x-g.x, dy = joueur.y-g.y;
    const dist = Math.hypot(dx,dy);
    if (dist > 150 * difficulte) return false;
    const angleGarde = Math.atan2(g.dy,g.dx);
    let diff = Math.atan2(dy,dx) - angleGarde;
    while (diff > Math.PI) diff -= 2*Math.PI;
    while (diff < -Math.PI) diff += 2*Math.PI;
    return Math.abs(diff) < 0.55;
  }
  function maj() {
    if (!fini) {
      const vitesse = touches.sprint ? 5.6 : 3.4;
      let vx = 0, vy = 0;
      if (touches.gauche) vx -= vitesse;
      if (touches.droite) vx += vitesse;
      if (touches.haut) vy -= vitesse;
      if (touches.bas) vy += vitesse;
      if ((vx || vy) && Math.random() < 0.5) particules.push({x:joueur.x,y:joueur.y,vie:22});
      if (vx || vy) { joueur.angle = Math.atan2(vy, vx); joueur.pas += touches.sprint ? 0.55 : 0.32; }
      if (!collision(joueur.x+vx, joueur.y, joueur.r)) joueur.x += vx;
      if (!collision(joueur.x, joueur.y+vy, joueur.r)) joueur.y += vy;
      gardes.forEach(function (g) {
        g.x += g.dx; g.y += g.dy;
        if (g.dx && (g.x < g.min || g.x > g.max)) g.dx *= -1;
        if (g.dy && (g.y < g.min || g.y > g.max)) g.dy *= -1;
      });
      fragments.forEach(function (f) {
        if (!f.pris && Math.hypot(joueur.x-f.x, joueur.y-f.y) < joueur.r+13) {
          f.pris = true;
          const reste = fragments.filter(x => !x.pris).length;
          etat.textContent = reste ? "Fragment ramassé. Encore " + reste + "." : "Tous les fragments. Atteins la cible rouge.";
        }
      });
      if (gardes.some(vu)) {
        alerte = Math.min(100, alerte + (touches.sprint ? 3.2 : 2.1) * difficulte);
      } else {
        alerte = Math.max(0, alerte - 1.1);
      }
      if (alerte >= 100) {
        fini = true;
        animationFin = { type: "echec", debut: Date.now(), eclats: Array.from({length:60}, function(){ return {x:joueur.x,y:joueur.y,vx:(Math.random()-.5)*9,vy:(Math.random()-.5)*9}; }) };
        etat.textContent = "Repéré ! Appuie sur Recommencer.";
      } else if (!ciblePrise && fragments.every(f => f.pris) && Math.hypot(joueur.x-cible.x, joueur.y-cible.y) < joueur.r+cible.r) {
        ciblePrise = true;
        etat.textContent = "Cible atteinte. Rejoins la sortie verte.";
      } else if (ciblePrise && joueur.x > sortie.x-sortie.w/2 && joueur.x < sortie.x+sortie.w/2
          && joueur.y > sortie.y-sortie.h/2 && joueur.y < sortie.y+sortie.h/2) {
        fini = true;
        animationFin = { type: niveau === niveaux.length-1 ? "victoire-finale" : "victoire", debut: Date.now(),
          eclats: Array.from({length: niveau === niveaux.length-1 ? 220 : 110}, function(){ return {x:Math.random()*L,y:-20-Math.random()*180,vx:(Math.random()-.5)*2.4,vy:2+Math.random()*3.4,couleur:["#e9c979","#c8102e","#38bdf8","#22c55e","#f3ead2"][Math.floor(Math.random()*5)]}; }) };
        const secondes = Math.round((Date.now()-debutChrono)/1000);
        etat.textContent = (niveau === niveaux.length-1 ? "Synchronisation complète. Tu es un vrai Assassin." : "Niveau réussi.") + " Temps : " + secondes + " secondes." + (niveau === niveaux.length-1 ? "" : " Niveau suivant dans 2 secondes.");
        setTimeout(function () { demarrer(niveau+1); }, 2000);
      }
    }
    dessiner();
    requestAnimationFrame(maj);
  }
  function dessiner() {
    ctx.fillStyle = "#070a12"; ctx.fillRect(0,0,L,H);
    ctx.fillStyle = "rgba(255,255,255,.025)";
    for (let i=0;i<70;i++){ const px=(i*137)%L, py=(i*89)%H; ctx.fillRect(px,py,26,10); }
    [[70,70],[L-70,70],[70,H-70],[L-70,H-70],[L/2,60]].forEach(function (pos, i) {
      const flamme = 26 + Math.sin(Date.now()/90 + i*1.7)*7;
      const halo = ctx.createRadialGradient(pos[0],pos[1],2,pos[0],pos[1],flamme*2.6);
      halo.addColorStop(0,"rgba(249,115,22,.5)"); halo.addColorStop(1,"rgba(249,115,22,0)");
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(pos[0],pos[1],flamme*2.6,0,7); ctx.fill();
      ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.arc(pos[0],pos[1],5,0,7); ctx.fill();
    });
    ctx.strokeStyle = "rgba(199,158,78,.16)";
    for (let x=0;x<L;x+=45){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    for (let y=0;y<H;y+=45){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(L,y);ctx.stroke();}
    ctx.fillStyle = "rgba(2,4,10,.82)"; ombres.forEach(o => ctx.fillRect(o.x,o.y,o.w,o.h)); ctx.strokeStyle = "rgba(56,189,248,.5)"; ombres.forEach(o => ctx.strokeRect(o.x,o.y,o.w,o.h)); ctx.fillStyle = "rgba(56,189,248,.75)"; ctx.font = "bold 13px Montserrat"; ctx.textAlign = "left"; ctx.fillText("OMBRE", ombres[0].x+8, ombres[0].y+20);
    murs.forEach(function (m) {
      ctx.fillStyle = "rgba(0,0,0,.55)"; ctx.fillRect(m.x+7,m.y+9,m.w,m.h);
      const toit = ctx.createLinearGradient(m.x,m.y,m.x+m.w,m.y+m.h);
      toit.addColorStop(0,"#3b2f4a"); toit.addColorStop(.5,"#24304a"); toit.addColorStop(1,"#171f33");
      ctx.fillStyle = toit; ctx.fillRect(m.x,m.y,m.w,m.h);
      ctx.strokeStyle = "rgba(233,201,121,.75)"; ctx.lineWidth = 2; ctx.strokeRect(m.x,m.y,m.w,m.h);
      ctx.strokeStyle = "rgba(255,255,255,.13)"; ctx.lineWidth = 1;
      for (let y=m.y+16;y<m.y+m.h-6;y+=18){ctx.beginPath();ctx.moveTo(m.x+4,y);ctx.lineTo(m.x+m.w-4,y);ctx.stroke();}
      ctx.fillStyle = "rgba(250,204,21,.85)";
      for (let y=m.y+12;y<m.y+m.h-10;y+=34){ if ((y*7+m.x)%3) ctx.fillRect(m.x+m.w/2-4,y,8,10); }
    });
    particules = particules.filter(pt => --pt.vie > 0);
    particules.forEach(function (pt) { ctx.fillStyle = "rgba(233,201,121,"+(pt.vie/28)+")"; ctx.beginPath(); ctx.arc(pt.x,pt.y,4,0,7); ctx.fill(); });
    fragments.forEach(function (f) {
      if (f.pris) return;
      const pulse = 11 + Math.sin(Date.now()/220)*3;
      ctx.fillStyle = "#e9c979"; ctx.beginPath(); ctx.arc(f.x,f.y,pulse,0,7); ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#111"; ctx.font = "bold 13px Montserrat"; ctx.textAlign = "center"; ctx.fillText("◆", f.x, f.y+5);
    });
    ctx.fillStyle = ciblePrise ? "rgba(34,197,94,.35)" : "rgba(34,197,94,.12)";
    ctx.fillRect(sortie.x-sortie.w/2, sortie.y-sortie.h/2, sortie.w, sortie.h);
    ctx.strokeStyle = "#22c55e"; ctx.strokeRect(sortie.x-sortie.w/2, sortie.y-sortie.h/2, sortie.w, sortie.h);
    if (!ciblePrise) {
      ctx.fillStyle = "#c8102e"; ctx.beginPath(); ctx.arc(cible.x,cible.y,cible.r,0,7); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "bold 18px Montserrat"; ctx.textAlign="center"; ctx.fillText("◆", cible.x, cible.y+6);
    }
    gardes.forEach(function (g) {
      const a = Math.atan2(g.dy,g.dx);
      const degrade = ctx.createRadialGradient(g.x,g.y,8,g.x,g.y,150*difficulte);
      degrade.addColorStop(0,"rgba(250,204,21,.42)"); degrade.addColorStop(1,"rgba(250,204,21,.03)");
      ctx.fillStyle = degrade;
      ctx.beginPath(); ctx.moveTo(g.x,g.y);
      ctx.arc(g.x,g.y,150*difficulte,a-0.55,a+0.55); ctx.closePath(); ctx.fill();
      const bobG = Math.sin(Date.now()/130 + g.x)*2;
      ctx.fillStyle = "rgba(0,0,0,.5)"; ctx.beginPath(); ctx.ellipse(g.x,g.y+15,15,5,0,0,7); ctx.fill();
      ctx.fillStyle = "#991b1b"; ctx.beginPath(); ctx.arc(g.x,g.y+bobG,15,0,7); ctx.fill();
      ctx.strokeStyle = "#e9c979"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#e9c979"; ctx.beginPath(); ctx.arc(g.x+Math.cos(a)*9,g.y+bobG+Math.sin(a)*9,6,0,7); ctx.fill();
      ctx.fillStyle = "#111"; ctx.font = "bold 14px Montserrat"; ctx.textAlign="center"; ctx.fillText("G", g.x, g.y+5);
    });
    const bobJ = Math.sin(joueur.pas)*2.2;
    ctx.fillStyle = "rgba(0,0,0,.55)"; ctx.beginPath(); ctx.ellipse(joueur.x,joueur.y+16,16,5,0,0,7); ctx.fill();
    ctx.save(); ctx.translate(joueur.x, joueur.y+bobJ); ctx.rotate(joueur.angle);
    ctx.fillStyle = dansOmbre() ? "#334155" : "#7f1d1d";
    ctx.beginPath(); ctx.moveTo(-6,0); ctx.lineTo(-26,-11+Math.sin(joueur.pas)*3); ctx.lineTo(-30,0); ctx.lineTo(-26,11-Math.sin(joueur.pas)*3); ctx.closePath(); ctx.fill();
    ctx.fillStyle = dansOmbre() ? "#64748b" : "#f3ead2";
    ctx.beginPath(); ctx.arc(0,0,joueur.r,0,7); ctx.fill();
    ctx.strokeStyle = "#c8102e"; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.arc(6,0,7,0,7); ctx.fill();
    ctx.fillStyle = "#e9c979"; ctx.beginPath(); ctx.moveTo(16,0); ctx.lineTo(7,-5); ctx.lineTo(7,5); ctx.closePath(); ctx.fill();
    ctx.restore();
    if (animationFin) {
      const ecoule = (Date.now() - animationFin.debut) / 1000;
      if (animationFin.type === "echec") {
        ctx.fillStyle = "rgba(153,27,27," + Math.min(.55, ecoule*.8) + ")";
        ctx.fillRect(0,0,L,H);
        animationFin.eclats.forEach(function (e) {
          e.x += e.vx; e.y += e.vy; e.vy += .22;
          ctx.fillStyle = "rgba(239,68,68,.9)"; ctx.beginPath(); ctx.arc(e.x,e.y,4,0,7); ctx.fill();
        });
        ctx.save(); ctx.translate(L/2,H/2); ctx.scale(1+Math.min(.25,ecoule*.3),1+Math.min(.25,ecoule*.3));
        ctx.fillStyle = "#fff"; ctx.font = "800 54px Cinzel, serif"; ctx.textAlign = "center";
        ctx.shadowColor = "#ef4444"; ctx.shadowBlur = 34;
        ctx.fillText("REPÉRÉ", 0, 0); ctx.restore();
      } else {
        const finale = animationFin.type === "victoire-finale";
        ctx.fillStyle = finale ? "rgba(20,16,4,.45)" : "rgba(4,20,10,.35)";
        ctx.fillRect(0,0,L,H);
        animationFin.eclats.forEach(function (e) {
          e.x += e.vx + Math.sin(Date.now()/240 + e.y)*1.1; e.y += e.vy;
          if (e.y > H+16) { e.y = -16; e.x = Math.random()*L; }
          ctx.save(); ctx.translate(e.x,e.y); ctx.rotate(Date.now()/300 + e.x);
          ctx.fillStyle = e.couleur; ctx.fillRect(-5,-3,10,6); ctx.restore();
        });
        const rayon = 60 + Math.sin(Date.now()/260)*14;
        const halo = ctx.createRadialGradient(L/2,H/2,4,L/2,H/2,rayon*3.2);
        halo.addColorStop(0,"rgba(233,201,121,.65)"); halo.addColorStop(1,"rgba(233,201,121,0)");
        ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(L/2,H/2,rayon*3.2,0,7); ctx.fill();
        ctx.save(); ctx.translate(L/2,H/2); ctx.scale(1+Math.min(.3,ecoule*.35),1+Math.min(.3,ecoule*.35));
        ctx.fillStyle = "#fff"; ctx.font = "800 " + (finale ? 46 : 52) + "px Cinzel, serif"; ctx.textAlign = "center";
        ctx.shadowColor = "#e9c979"; ctx.shadowBlur = 36;
        ctx.fillText(finale ? "SYNCHRONISATION COMPLÈTE" : "NIVEAU RÉUSSI", 0, 0);
        ctx.font = "700 22px Montserrat"; ctx.shadowBlur = 16;
        ctx.fillText(finale ? "Tu es un vrai Assassin" : "La Confrérie est fière de toi", 0, 42);
        ctx.restore();
      }
    }
    ctx.strokeStyle = "rgba(148,197,255,.28)"; ctx.lineWidth = 1;
    for (let i=0;i<55;i++){ const rx=(i*173 + Date.now()/7)%L, ry=(i*97 + Date.now()/3.2)%H; ctx.beginPath(); ctx.moveTo(rx,ry); ctx.lineTo(rx-4,ry+11); ctx.stroke(); }
    ctx.fillStyle = "rgba(6,8,13,.8)"; ctx.fillRect(18,14,230,22);
    ctx.fillStyle = alerte > 65 ? "#ef4444" : alerte > 30 ? "#f97316" : "#e9c979";
    ctx.fillRect(20,16,226*alerte/100,18);
    ctx.strokeStyle = "rgba(233,201,121,.8)"; ctx.strokeRect(18,14,230,22);
    ctx.fillStyle = "#fff"; ctx.font = "bold 12px Montserrat"; ctx.textAlign = "left";
    ctx.fillText("ALERTE " + Math.round(alerte) + "%", 26, 29);
  }
  const correspondance = {ArrowUp:"haut",KeyW:"haut",ArrowDown:"bas",KeyS:"bas",ArrowLeft:"gauche",KeyA:"gauche",ArrowRight:"droite",KeyD:"droite",ShiftLeft:"sprint",ShiftRight:"sprint"}; // clavier AZERTY : ZQSD
  window.addEventListener("keydown", function (e) {
    const dir = correspondance[e.code] || correspondance[e.key];
    if (dir) { touches[dir] = true; e.preventDefault(); }
  });
  window.addEventListener("keyup", function (e) {
    const dir = correspondance[e.code] || correspondance[e.key];
    if (dir) touches[dir] = false;
  });
  document.querySelectorAll(".pad-jeu button").forEach(function (b) {
    const dir = b.dataset.dir;
    b.addEventListener("pointerdown", function (e) { touches[dir] = true; e.preventDefault(); });
    b.addEventListener("pointerup", function () { touches[dir] = false; });
    b.addEventListener("pointerleave", function () { touches[dir] = false; });
  });
  document.getElementById("recommencer-jeu").addEventListener("click", function () { demarrer(niveau); });
  document.querySelectorAll(".difficulte-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      difficulte = Number(b.dataset.niveau);
      document.querySelectorAll(".difficulte-btn").forEach(x => x.classList.toggle("actif", x === b));
      demarrer(niveau);
    });
  });
  demarrer(0);
  maj();
})();
