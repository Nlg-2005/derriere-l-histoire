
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
  ];
  let niveau = 0, joueur, cible, sortie, gardes, murs, ciblePrise, fini;
  const touches = {};
  function demarrer(n) {
    niveau = n % niveaux.length;
    const conf = niveaux[niveau];
    murs = conf.murs.map(m => ({x:m[0],y:m[1],w:m[2],h:m[3]}));
    gardes = conf.gardes.map(g => Object.assign({}, g));
    joueur = {x:55,y:H-55,r:14};
    cible = {x:L-70,y:70,r:16};
    sortie = {x:L-70,y:H-60,w:56,h:56};
    ciblePrise = false; fini = false;
    niveauTexte.textContent = "Niveau " + (niveau + 1) + " / " + niveaux.length;
    etat.textContent = "Atteins la cible rouge.";
  }
  function collision(x,y,r) {
    if (x < r || y < r || x > L-r || y > H-r) return true;
    return murs.some(m => x+r > m.x && x-r < m.x+m.w && y+r > m.y && y-r < m.y+m.h);
  }
  function vu(g) {
    const dx = joueur.x-g.x, dy = joueur.y-g.y;
    const dist = Math.hypot(dx,dy);
    if (dist > 150) return false;
    const angleGarde = Math.atan2(g.dy,g.dx);
    let diff = Math.atan2(dy,dx) - angleGarde;
    while (diff > Math.PI) diff -= 2*Math.PI;
    while (diff < -Math.PI) diff += 2*Math.PI;
    return Math.abs(diff) < 0.55;
  }
  function maj() {
    if (!fini) {
      let vx = 0, vy = 0;
      if (touches.gauche) vx -= 3.4;
      if (touches.droite) vx += 3.4;
      if (touches.haut) vy -= 3.4;
      if (touches.bas) vy += 3.4;
      if (!collision(joueur.x+vx, joueur.y, joueur.r)) joueur.x += vx;
      if (!collision(joueur.x, joueur.y+vy, joueur.r)) joueur.y += vy;
      gardes.forEach(function (g) {
        g.x += g.dx; g.y += g.dy;
        if (g.dx && (g.x < g.min || g.x > g.max)) g.dx *= -1;
        if (g.dy && (g.y < g.min || g.y > g.max)) g.dy *= -1;
      });
      if (gardes.some(vu)) {
        fini = true;
        etat.textContent = "Repéré ! Appuie sur Recommencer.";
      } else if (!ciblePrise && Math.hypot(joueur.x-cible.x, joueur.y-cible.y) < joueur.r+cible.r) {
        ciblePrise = true;
        etat.textContent = "Cible atteinte. Rejoins la sortie verte.";
      } else if (ciblePrise && joueur.x > sortie.x-sortie.w/2 && joueur.x < sortie.x+sortie.w/2
          && joueur.y > sortie.y-sortie.h/2 && joueur.y < sortie.y+sortie.h/2) {
        fini = true;
        etat.textContent = niveau === niveaux.length-1
          ? "Synchronisation complète. Tu es un vrai Assassin."
          : "Niveau réussi. Niveau suivant dans 2 secondes.";
        setTimeout(function () { demarrer(niveau+1); }, 2000);
      }
    }
    dessiner();
    requestAnimationFrame(maj);
  }
  function dessiner() {
    ctx.fillStyle = "#070a12"; ctx.fillRect(0,0,L,H);
    ctx.strokeStyle = "rgba(199,158,78,.16)";
    for (let x=0;x<L;x+=45){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    for (let y=0;y<H;y+=45){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(L,y);ctx.stroke();}
    ctx.fillStyle = "#1c2436";
    murs.forEach(m => { ctx.fillRect(m.x,m.y,m.w,m.h); ctx.strokeStyle="#c79e4e"; ctx.strokeRect(m.x,m.y,m.w,m.h); });
    ctx.fillStyle = ciblePrise ? "rgba(34,197,94,.35)" : "rgba(34,197,94,.12)";
    ctx.fillRect(sortie.x-sortie.w/2, sortie.y-sortie.h/2, sortie.w, sortie.h);
    ctx.strokeStyle = "#22c55e"; ctx.strokeRect(sortie.x-sortie.w/2, sortie.y-sortie.h/2, sortie.w, sortie.h);
    if (!ciblePrise) {
      ctx.fillStyle = "#c8102e"; ctx.beginPath(); ctx.arc(cible.x,cible.y,cible.r,0,7); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "bold 18px Montserrat"; ctx.textAlign="center"; ctx.fillText("◆", cible.x, cible.y+6);
    }
    gardes.forEach(function (g) {
      const a = Math.atan2(g.dy,g.dx);
      ctx.fillStyle = "rgba(250,204,21,.20)";
      ctx.beginPath(); ctx.moveTo(g.x,g.y);
      ctx.arc(g.x,g.y,150,a-0.55,a+0.55); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#e9c979"; ctx.beginPath(); ctx.arc(g.x,g.y,14,0,7); ctx.fill();
      ctx.fillStyle = "#111"; ctx.font = "bold 14px Montserrat"; ctx.textAlign="center"; ctx.fillText("G", g.x, g.y+5);
    });
    ctx.fillStyle = "#f3ead2"; ctx.beginPath(); ctx.arc(joueur.x,joueur.y,joueur.r,0,7); ctx.fill();
    ctx.strokeStyle = "#c8102e"; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = "#c8102e"; ctx.font = "bold 15px Montserrat"; ctx.textAlign="center"; ctx.fillText("A", joueur.x, joueur.y+5);
  }
  const correspondance = {ArrowUp:"haut",KeyW:"haut",ArrowDown:"bas",KeyS:"bas",ArrowLeft:"gauche",KeyA:"gauche",ArrowRight:"droite",KeyD:"droite"}; // clavier AZERTY : ZQSD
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
  demarrer(0);
  maj();
})();
