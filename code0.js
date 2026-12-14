gdjs.openingCode = {};
gdjs.openingCode.localVariables = [];
gdjs.openingCode.idToCallbackMap = new Map();
gdjs.openingCode.GDbackgroundObjects1= [];
gdjs.openingCode.GDbackgroundObjects2= [];
gdjs.openingCode.GDBlueButtonObjects1= [];
gdjs.openingCode.GDBlueButtonObjects2= [];
gdjs.openingCode.GDNewTileMapObjects1= [];
gdjs.openingCode.GDNewTileMapObjects2= [];
gdjs.openingCode.GDNewTextInputObjects1= [];
gdjs.openingCode.GDNewTextInputObjects2= [];
gdjs.openingCode.GDNewTextObjects1= [];
gdjs.openingCode.GDNewTextObjects2= [];
gdjs.openingCode.GDMenuZombieObjects1= [];
gdjs.openingCode.GDMenuZombieObjects2= [];
gdjs.openingCode.GDMenuTowerBaseObjects1= [];
gdjs.openingCode.GDMenuTowerBaseObjects2= [];
gdjs.openingCode.GDMenuTowerHeadObjects1= [];
gdjs.openingCode.GDMenuTowerHeadObjects2= [];
gdjs.openingCode.GDMenuTextObjects1= [];
gdjs.openingCode.GDMenuTextObjects2= [];
gdjs.openingCode.GDMenuPaintObjects1= [];
gdjs.openingCode.GDMenuPaintObjects2= [];
gdjs.openingCode.GDMenuPaintTopObjects1= [];
gdjs.openingCode.GDMenuPaintTopObjects2= [];
gdjs.openingCode.GDBulletObjects1= [];
gdjs.openingCode.GDBulletObjects2= [];


gdjs.openingCode.userFunc0x11cb8b0 = function GDJSInlineCode(runtimeScene) {
"use strict";
// =====================================================================
//  TITLE SCREEN background (drawn with code - no image files needed)
//  CHRISTMAS night: snow, moon, Christmas tree, presents, snowman, lights,
//  and towers shooting a parade of zombies in Santa hats.
// =====================================================================
const S = runtimeScene;
if (!S.__menu) {
  try { gdjs.__emSkipIntro = false; } catch (e) {}  // coming from the menu = show the intro movie
  const M = S.__menu = { t: 0, z: [], stars: [], fog: [], bats: [], shots: [], parts: [], towers: [] };
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 90; i++) M.stars.push({ x: rnd() * 1280, y: rnd() * 420, r: 0.6 + rnd() * 1.6, p: rnd() * 6 });
  for (let i = 0; i < 7; i++) M.fog.push({ x: rnd() * 1500 - 100, y: 560 + rnd() * 110, w: 300 + rnd() * 300, s: 8 + rnd() * 14 });
  for (let i = 0; i < 4; i++) M.bats.push({ x: rnd() * 1280, y: 80 + rnd() * 200, s: 50 + rnd() * 40, p: rnd() * 6 });
  // Christmas music playlist on the title screen (files in the assets folder). Songs rotate forever.
  M.playlist = [['music_title.mp3', 120.0, 'Jingle Bells'], ['music_title2.mp3', 65.6, 'We Wish You a Merry Christmas'], ['music_title3.mp3', 65.5, 'Silent Night']];
  M.playSong = (i) => {
    M.song = i % M.playlist.length; M.songT = 0; M.heard = false;
    try {
      const so = gdjs.evtTools.sound;
      if (so.playMusicOnChannel) so.playMusicOnChannel(S, M.playlist[M.song][0], 1, false, 80, 1);
      else if (so.playMusic) so.playMusic(S, M.playlist[M.song][0], false, 80, 1);
    } catch (e) {}
  };
  M.playSong(0);
  M.paint = (S.getObjects('MenuPaint') || [])[0];
  M.top = (S.getObjects('MenuPaintTop') || [])[0];
  if (M.top) { M.top.setPosition(0, 0); if (M.top.setClearBetweenFrames) M.top.setClearBetweenFrames(true); }
  M.snow = [];
  for (let i = 0; i < 160; i++) M.snow.push({ x: rnd() * 1280, y: rnd() * 720, r: 1 + rnd() * 2.5, s: 25 + rnd() * 50, p: rnd() * 6 });
  if (M.paint) { M.paint.setPosition(0, 0); if (M.paint.setClearBetweenFrames) M.paint.setClearBetweenFrames(true); }
  const kinds = [['255;255;255', 1.0, 60], ['255;225;110', 0.8, 105], ['215;95;95', 1.4, 38], ['110;255;150', 1.0, 55],
    ['255;140;50', 1.2, 70], ['185;115;255', 1.3, 45], ['170;205;255', 1.0, 80], ['235;70;70', 2.0, 28]];
  kinds.forEach((k, i) => {
    const o = S.createObject('MenuZombie');
    if (!o) return;
    o.setLayer(''); o.setColor(k[0]); o.setScale(k[1]); o.setZOrder(30);
    M.z.push({ o, x: -80 - i * 160, y: 684 - (k[1] - 1) * 18, s: k[1], spd: k[2], w: rnd() * 6, ghost: i === 6, tint: k[0], hit: 0 });
  });
  [[1215, 600, '255;255;255'], [1120, 640, '120;175;255']].forEach(([x, y, tint]) => {
    const b = S.createObject('MenuTowerBase'), h = S.createObject('MenuTowerHead');
    if (!b || !h) return;
    b.setLayer(''); h.setLayer(''); b.setScale(0.5); h.setScale(0.6); h.setColor(tint);
    b.setPosition(x, y); h.setPosition(x, y); b.setZOrder(25); h.setZOrder(26);
    M.towers.push({ x, y, h, cd: rnd() * 1.5, ang: 180 });
  });
  const best = (n) => { try { return Number(window.localStorage.getItem('EvenMaskTD_best_' + n)) || 0; } catch (e) { return 0; } };
  const t = S.createObject('MenuText');
  if (t) {
    t.setLayer(''); t.setZOrder(40);
    const str = 'MERRY CHRISTMAS!   BEST SCORE   NORMAL: ' + best('NORMAL') + '     HARD: ' + best('HARD') + '\nIn the game, press H or ? HELP to learn how to play.';
    if (t.setTextAlignment) t.setTextAlignment('center');
    if (t.setText) t.setText(str); else t.setString(str);
    t.setPosition(640 - t.getWidth() / 2, 40);
  }
  // ---- CATCH THE PRESENTS mini game (like the Lucky Present Rain in the game) ----
  M.catch = { gifts: [], spawn: 1, caught: 0, streak: 0, prevDown: false, confetti: [],
    best: (() => { try { return Number(window.localStorage.getItem('EvenMaskTD_catchBest')) || 0; } catch (e) { return 0; } })() };
  M.catchText = S.createObject('MenuText');
  if (M.catchText) { M.catchText.setLayer(''); M.catchText.setZOrder(41); if (M.catchText.setTextAlignment) M.catchText.setTextAlignment('center'); M.catchStr = ''; }
}
const M = S.__menu, P = M.paint, PT = M.top, dt = Math.min(0.05, S.getElapsedTime() / 1000);
M.t += dt;
const T = M.t;
// next song when the current one ends
M.songT += dt;
{
  let playing = null;
  try { const so = gdjs.evtTools.sound; if (so.isMusicOnChannelPlaying) playing = so.isMusicOnChannelPlaying(S, 1); } catch (e) {}
  if (playing === true) M.heard = true;
  if (M.songT > M.playlist[M.song][1] + 1 || (M.heard && playing === false)) M.playSong(M.song + 1);
}
function st(fc, fa, lc, la, lw, p) { const P = p || M.paint; P.setFillColor(fc); P.setFillOpacity(Math.max(0, Math.min(1, fa)) * 255); P.setOutlineColor(lc || fc); P.setOutlineOpacity(Math.max(0, Math.min(1, la || 0)) * 255); P.setOutlineSize(lw || 0); }
function rect(x, y, w, h, c, a) { st(c, a); P.drawRectangle(x, y, x + w, y + h); }
function circ(x, y, r, c, a) { st(c, a); P.drawCircle(x, y, r); }
function ell(x, y, w, h, c, a) { st(c, a); P.drawEllipse(x, y, w, h); }
function line(x1, y1, x2, y2, c, a, w) { st(c, 0, c, a, w); P.drawLineV2(x1, y1, x2, y2, w); }
const XC = ['255;60;60', '80;220;100', '255;220;60', '90;170;255', '255;140;220'];
const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(';');

if (P) {
  // sky
  for (let i = 0; i < 16; i++) rect(0, i * 36, 1280, 37, mix([8, 10, 35], [40, 50, 100], i / 15), 1);
  for (const s of M.stars) circ(s.x, s.y, s.r, '255;250;230', 0.35 + 0.65 * Math.abs(Math.sin(T * 1.3 + s.p)));
  // moon
  const mx = 1150, my = 115;
  for (let i = 4; i >= 1; i--) circ(mx, my, 70 + i * 26, '200;220;255', 0.05);
  circ(mx, my, 62, '250;245;225', 1);
  circ(mx - 22, my - 14, 14, '230;190;140', 0.8); circ(mx + 20, my + 22, 10, '230;190;140', 0.8); circ(mx + 26, my - 26, 7, '230;190;140', 0.7);
  // clouds drifting over the moon
  for (let i = 0; i < 3; i++) {
    const cx = ((T * (12 + i * 5) + i * 500) % 1700) - 200, cy = 110 + i * 55;
    ell(cx, cy, 260, 40, '25;12;40', 0.75); ell(cx + 70, cy - 14, 160, 34, '25;12;40', 0.75);
  }
  // bats
  for (const b of M.bats) {
    b.x += b.s * dt; if (b.x > 1340) b.x = -60;
    const by = b.y + Math.sin(T * 2 + b.p) * 20, f = Math.sin(T * 14 + b.p) * 7;
    line(b.x - 12, by - f, b.x, by, '10;5;20', 1, 3); line(b.x, by, b.x + 12, by - f, '10;5;20', 1, 3);
  }
  // hills
  ell(250, 640, 900, 260, '200;210;235', 1); ell(900, 650, 1100, 230, '180;190;220', 1); ell(1250, 640, 600, 240, '200;210;235', 1);
  // Christmas tree
  const tx = 150, ty = 600;
  ell(tx, ty, 240, 40, '255;255;255', 0.9);
  rect(tx - 10, ty - 30, 20, 30, '90;50;25', 1);
  [[0, 150, 60], [50, 115, 55], [95, 80, 50], [135, 45, 40]].forEach(([dy, w, h]) => {
    for (let k = 0; k < 5; k++) { const ww = w - k * w / 5.5; rect(tx - ww / 2, ty - 30 - dy - (k + 1) * h / 5, ww, h / 5 + 1, k % 2 ? '30;130;60' : '25;110;50', 1); }
  });
  for (let i = 0; i < 22; i++) { const u = i / 22, ly = ty - 40 - u * 140, lx = tx + Math.sin(i * 2.4) * (65 - u * 55); circ(lx, ly, 4, XC[i % 5], 0.45 + 0.55 * Math.abs(Math.sin(T * 3 + i))); }
  circ(tx, ty - 192, 18, '255;220;60', 0.3 + 0.15 * Math.sin(T * 3)); circ(tx, ty - 192, 10, '255;235;120', 1);
  line(tx - 16, ty - 192, tx + 16, ty - 192, '255;235;120', 1, 4); line(tx, ty - 208, tx, ty - 176, '255;235;120', 1, 4);
  // presents under the tree
  [[-70, 26, 22], [-38, 30, 28], [60, 28, 24], [88, 22, 18], [30, 20, 16]].forEach(([dx, w, h], i) => {
    const x = tx + dx, y = ty + 6, c = XC[i % 5];
    rect(x - w / 2, y - h, w, h, c, 1); rect(x - w / 10, y - h, w / 5, h, '255;255;255', 0.9); rect(x - w / 2, y - h * 0.6, w, h / 6, '255;255;255', 0.9);
    circ(x - w / 7, y - h - 3, w / 7, '255;255;255', 1); circ(x + w / 7, y - h - 3, w / 7, '255;255;255', 1);
  });
  // snowman
  const sx = 700, sy = 600;
  circ(sx, sy - 22, 28, '245;248;255', 1); circ(sx, sy - 66, 20, '245;248;255', 1); circ(sx, sy - 98, 14, '245;248;255', 1);
  circ(sx - 5, sy - 101, 2.5, '20;20;20', 1); circ(sx + 5, sy - 101, 2.5, '20;20;20', 1); line(sx, sy - 97, sx + 14, sy - 95, '255;140;40', 1, 4);
  rect(sx - 16, sy - 116, 32, 5, '20;20;30', 1); rect(sx - 10, sy - 136, 20, 21, '20;20;30', 1); rect(sx - 18, sy - 84, 36, 7, '220;40;50', 1);
  line(sx - 20, sy - 66, sx - 46, sy - 86, '90;50;25', 1, 3); line(sx + 20, sy - 66, sx + 46, sy - 84, '90;50;25', 1, 3);
  // graveyard
  [[790, 575], [860, 566], [925, 578]].forEach(([x, y], i) => {
    if (i % 2) { line(x, y, x, y - 46, '50;42;66', 1, 8); line(x - 16, y - 32, x + 16, y - 32, '50;42;66', 1, 8); rect(x - 20, y - 37, 40, 5, '255;255;255', 0.9); rect(x - 5, y - 50, 10, 5, '255;255;255', 0.9); }
    else { st('50;42;66', 1); P.drawRoundedRectangle(x - 18, y - 44, x + 18, y, 14); ell(x, y - 42, 36, 10, '255;255;255', 0.95); }
  });
  // ground + road
  rect(0, 610, 1280, 110, '235;240;255', 1);
  rect(0, 652, 1280, 60, '120;110;120', 1);
  for (let i = 0; i < 30; i++) ell(i * 47 + 20, 654, 40, 8, '235;240;255', 1);
  for (let i = 0; i < 26; i++) rect(i * 52 + ((T * 0) % 52), 680, 26, 4, '80;64;50', 0.6);
  // fog
  for (const f of M.fog) { f.x += f.s * dt; if (f.x > 1500) f.x = -300; ell(f.x, f.y, f.w, 60, '200;190;230', 0.07); }
  // towers shoot the parade
  for (const tw of M.towers) {
    let target = null, bd = 520;
    for (const z of M.z) { const d = Math.hypot(z.x - tw.x, z.y - tw.y); if (z.x > 0 && d < bd) { bd = d; target = z; } }
    if (target) {
      tw.ang = Math.atan2(target.y - tw.y, target.x - tw.x) * 180 / Math.PI;
      tw.cd -= dt;
      if (tw.cd <= 0) { tw.cd = 1.2 + Math.random(); M.shots.push({ x1: tw.x, y1: tw.y, x2: target.x, y2: target.y, t: 0 }); target.hit = 0.12; target.hp = (target.hp || 3) - 1;
        for (let i = 0; i < 6; i++) M.parts.push({ x: target.x, y: target.y, vx: (Math.random() - 0.5) * 200, vy: (Math.random() - 0.8) * 160, t: 0 });
        if (target.hp <= 0) { target.hp = 3; target.x = -150 - Math.random() * 300; } }
    }
    tw.h.setAngle(tw.ang);
  }
  for (const s of M.shots) { s.t += dt; line(s.x1, s.y1, s.x2, s.y2, '255;240;180', 1 - s.t / 0.15, 3); }
  M.shots = M.shots.filter((s) => s.t < 0.15);
  for (const p of M.parts) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 400 * dt; circ(p.x, p.y, 3, '90;160;60', 1 - p.t / 0.5); }
  M.parts = M.parts.filter((p) => p.t < 0.5);
}
// string lights across the top
if (P) {
  for (let i = 0; i < 26; i++) {
    const x0 = i * 52, x1 = x0 + 52;
    for (let k = 0; k < 4; k++) { const u0 = k / 4, u1 = (k + 1) / 4; line(x0 + 52 * u0, 6 + Math.sin(u0 * Math.PI) * 18, x0 + 52 * u1, 6 + Math.sin(u1 * Math.PI) * 18, '20;40;20', 1, 2); }
    const on = Math.sin(T * 3 + i * 1.7) > -0.3;
    circ(x0 + 26, 26, 6, XC[i % 5], on ? 1 : 0.3); if (on) circ(x0 + 26, 26, 13, XC[i % 5], 0.2);
  }
}
// ---- CATCH THE PRESENTS mini game ----
if (PT && M.catch) {
  const Q = M.catch, so = gdjs.evtTools.sound, inp = gdjs.evtTools.input;
  const mx = inp.getCursorX(S, '', 0), my = inp.getCursorY(S, '', 0);
  const down = inp.isMouseButtonPressed(S, 'Left'), press = down && !Q.prevDown; Q.prevDown = down;
  Q.spawn -= dt;
  if (Q.spawn <= 0 && Q.gifts.length < 5) {
    Q.spawn = 0.9 + Math.random() * 0.9;
    const gold = Math.random() < 0.12;
    Q.gifts.push({ x: 60 + Math.random() * 1160, y: -30, vy: (gold ? 60 : 75) + Math.random() * 60, ph: Math.random() * 6, gold,
      c: gold ? '255;205;40' : XC[Math.floor(Math.random() * XC.length)], w: gold ? 40 : 30 });
  }
  let hitOne = false;
  for (const g of Q.gifts) {
    g.y += g.vy * dt; g.ph += dt * 2.5; g.x += Math.sin(g.ph) * 25 * dt;
    const hover = Math.hypot(mx - g.x, my - g.y) < g.w * 0.85;
    if (press && hover && !hitOne) {
      hitOne = true; g.dead = true;
      Q.caught += g.gold ? 5 : 1; Q.streak++;
      if (Q.streak > Q.best) { Q.best = Q.streak; try { window.localStorage.setItem('EvenMaskTD_catchBest', String(Q.best)); } catch (e) {} }
      const cols = ['255;60;60', '80;220;100', '255;220;60', '90;170;255', '255;255;255'];
      for (let i = 0; i < (g.gold ? 30 : 14); i++) Q.confetti.push({ x: g.x, y: g.y, vx: (Math.random() - 0.5) * 300, vy: -80 - Math.random() * 220, t: 0, c: cols[i % 5] });
      try { so.playSound(S, g.gold ? 'Coins 8.aac' : 'Coins 1.aac', false, 40, 1 + Math.min(Q.streak, 15) * 0.03); } catch (e) {}
      continue;
    }
    if (g.y > 640) { g.dead = true; if (Q.streak > 0) Q.streak = 0; }
    // draw the present
    const w = g.w, h = w * 0.85, x = g.x, y = g.y + h / 2;
    if (hover) { st('255;255;255', 0.25, null, 0, 0, PT); PT.drawCircle(g.x, g.y, w * 0.9); }
    st(g.c, 1, '0;0;0', 0.3, 1.5, PT); PT.drawRectangle(x - w / 2, y - h, x + w / 2, y);
    st('255;255;255', 0.9, null, 0, 0, PT); PT.drawRectangle(x - w / 10, y - h, x + w / 10, y); PT.drawRectangle(x - w / 2, y - h * 0.6, x + w / 2, y - h * 0.44);
    PT.drawCircle(x - w / 7, y - h - 3, w / 7); PT.drawCircle(x + w / 7, y - h - 3, w / 7);
    if (g.gold) { st('255;240;150', 0, '255;240;150', 0.5 + 0.5 * Math.sin(T * 10), 3, PT); PT.drawCircle(g.x, g.y, w * 0.95); }
  }
  Q.gifts = Q.gifts.filter((g) => !g.dead);
  for (const c of Q.confetti) {
    c.t += dt; c.x += c.vx * dt; c.y += c.vy * dt; c.vy += 500 * dt;
    st(c.c, 1 - c.t / 0.9, null, 0, 0, PT); PT.drawRectangle(c.x - 3, c.y - 3, c.x + 3, c.y + 3);
  }
  Q.confetti = Q.confetti.filter((c) => c.t < 0.9);
  if (M.catchText) {
    const str = 'CATCH THE PRESENTS! Click them!\nCaught: ' + Q.caught + '   Streak: ' + Q.streak + '   Best streak: ' + Q.best;
    if (str !== M.catchStr) { M.catchStr = str; if (M.catchText.setText) M.catchText.setText(str); else M.catchText.setString(str); }
    M.catchText.setPosition(1080 - M.catchText.getWidth() / 2, 250);
  }
}
if (PT) {
  for (const f of M.snow) {
    f.y += f.s * dt; f.x += Math.sin(T + f.p) * 12 * dt;
    if (f.y > 720) { f.y = -5; f.x = Math.random() * 1280; }
    st('255;255;255', 0.85, null, 0, 0, PT); PT.drawCircle(f.x, f.y, f.r);
  }
}
// zombie parade
for (const z of M.z) {
  z.x += z.spd * dt; z.w += dt * 7; z.hit -= dt;
  if (z.x > 1380) z.x = -120;
  z.o.setPosition(z.x, z.y - Math.abs(Math.sin(z.w)) * 3);
  z.o.setAngle(Math.sin(z.w) * 8);
  z.o.setColor(z.hit > 0 ? '255;120;120' : z.tint);
  if (z.ghost) z.o.setOpacity(150 + 100 * Math.sin(T * 2));
  if (PT) { // Santa hat (zombies face right)
    const hx = z.x, hy = z.y - Math.abs(Math.sin(z.w)) * 3, s = z.s;
    st('255;255;255', 0.95, null, 0, 0, PT); PT.drawCircle(hx, hy, 12 * s);
    st('220;30;40', 1, null, 0, 0, PT); PT.drawCircle(hx, hy, 9.5 * s);
    st('190;20;30', 1, null, 0, 0, PT); PT.drawCircle(hx - 6 * s, hy, 6 * s);
    st('255;255;255', 1, null, 0, 0, PT); PT.drawCircle(hx - 14 * s, hy + Math.sin(z.w) * 2, 4.5 * s);
  }
}

};
gdjs.openingCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("BlueButton"), gdjs.openingCode.GDBlueButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.openingCode.GDBlueButtonObjects1.length;i<l;++i) {
    if ( gdjs.openingCode.GDBlueButtonObjects1[i].IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.openingCode.GDBlueButtonObjects1[k] = gdjs.openingCode.GDBlueButtonObjects1[i];
        ++k;
    }
}
gdjs.openingCode.GDBlueButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "GameScene", false);
}
}

}


{


gdjs.openingCode.userFunc0x11cb8b0(runtimeScene);

}


};

gdjs.openingCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.openingCode.GDbackgroundObjects1.length = 0;
gdjs.openingCode.GDbackgroundObjects2.length = 0;
gdjs.openingCode.GDBlueButtonObjects1.length = 0;
gdjs.openingCode.GDBlueButtonObjects2.length = 0;
gdjs.openingCode.GDNewTileMapObjects1.length = 0;
gdjs.openingCode.GDNewTileMapObjects2.length = 0;
gdjs.openingCode.GDNewTextInputObjects1.length = 0;
gdjs.openingCode.GDNewTextInputObjects2.length = 0;
gdjs.openingCode.GDNewTextObjects1.length = 0;
gdjs.openingCode.GDNewTextObjects2.length = 0;
gdjs.openingCode.GDMenuZombieObjects1.length = 0;
gdjs.openingCode.GDMenuZombieObjects2.length = 0;
gdjs.openingCode.GDMenuTowerBaseObjects1.length = 0;
gdjs.openingCode.GDMenuTowerBaseObjects2.length = 0;
gdjs.openingCode.GDMenuTowerHeadObjects1.length = 0;
gdjs.openingCode.GDMenuTowerHeadObjects2.length = 0;
gdjs.openingCode.GDMenuTextObjects1.length = 0;
gdjs.openingCode.GDMenuTextObjects2.length = 0;
gdjs.openingCode.GDMenuPaintObjects1.length = 0;
gdjs.openingCode.GDMenuPaintObjects2.length = 0;
gdjs.openingCode.GDMenuPaintTopObjects1.length = 0;
gdjs.openingCode.GDMenuPaintTopObjects2.length = 0;
gdjs.openingCode.GDBulletObjects1.length = 0;
gdjs.openingCode.GDBulletObjects2.length = 0;

gdjs.openingCode.eventsList0(runtimeScene);
gdjs.openingCode.GDbackgroundObjects1.length = 0;
gdjs.openingCode.GDbackgroundObjects2.length = 0;
gdjs.openingCode.GDBlueButtonObjects1.length = 0;
gdjs.openingCode.GDBlueButtonObjects2.length = 0;
gdjs.openingCode.GDNewTileMapObjects1.length = 0;
gdjs.openingCode.GDNewTileMapObjects2.length = 0;
gdjs.openingCode.GDNewTextInputObjects1.length = 0;
gdjs.openingCode.GDNewTextInputObjects2.length = 0;
gdjs.openingCode.GDNewTextObjects1.length = 0;
gdjs.openingCode.GDNewTextObjects2.length = 0;
gdjs.openingCode.GDMenuZombieObjects1.length = 0;
gdjs.openingCode.GDMenuZombieObjects2.length = 0;
gdjs.openingCode.GDMenuTowerBaseObjects1.length = 0;
gdjs.openingCode.GDMenuTowerBaseObjects2.length = 0;
gdjs.openingCode.GDMenuTowerHeadObjects1.length = 0;
gdjs.openingCode.GDMenuTowerHeadObjects2.length = 0;
gdjs.openingCode.GDMenuTextObjects1.length = 0;
gdjs.openingCode.GDMenuTextObjects2.length = 0;
gdjs.openingCode.GDMenuPaintObjects1.length = 0;
gdjs.openingCode.GDMenuPaintObjects2.length = 0;
gdjs.openingCode.GDMenuPaintTopObjects1.length = 0;
gdjs.openingCode.GDMenuPaintTopObjects2.length = 0;
gdjs.openingCode.GDBulletObjects1.length = 0;
gdjs.openingCode.GDBulletObjects2.length = 0;


return;

}

gdjs['openingCode'] = gdjs.openingCode;
