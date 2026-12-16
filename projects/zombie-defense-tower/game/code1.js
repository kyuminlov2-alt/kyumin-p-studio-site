gdjs.GameSceneCode = {};
gdjs.GameSceneCode.localVariables = [];
gdjs.GameSceneCode.idToCallbackMap = new Map();
gdjs.GameSceneCode.GDIndicatorObjects1= [];
gdjs.GameSceneCode.GDIndicatorObjects2= [];
gdjs.GameSceneCode.GDTowerBaseObjects1= [];
gdjs.GameSceneCode.GDTowerBaseObjects2= [];
gdjs.GameSceneCode.GDTowerHead1Objects1= [];
gdjs.GameSceneCode.GDTowerHead1Objects2= [];
gdjs.GameSceneCode.GDBulletObjects1= [];
gdjs.GameSceneCode.GDBulletObjects2= [];
gdjs.GameSceneCode.GDZombieObjects1= [];
gdjs.GameSceneCode.GDZombieObjects2= [];
gdjs.GameSceneCode.GDPointObjects1= [];
gdjs.GameSceneCode.GDPointObjects2= [];
gdjs.GameSceneCode.GDSpawnPointObjects1= [];
gdjs.GameSceneCode.GDSpawnPointObjects2= [];
gdjs.GameSceneCode.GDNextWaveButtonObjects1= [];
gdjs.GameSceneCode.GDNextWaveButtonObjects2= [];
gdjs.GameSceneCode.GDTilemapObjects1= [];
gdjs.GameSceneCode.GDTilemapObjects2= [];
gdjs.GameSceneCode.GDSkullGameOverDialogObjects1= [];
gdjs.GameSceneCode.GDSkullGameOverDialogObjects2= [];
gdjs.GameSceneCode.GDNextLevelButtonObjects1= [];
gdjs.GameSceneCode.GDNextLevelButtonObjects2= [];
gdjs.GameSceneCode.GDBonusCoinObjects1= [];
gdjs.GameSceneCode.GDBonusCoinObjects2= [];
gdjs.GameSceneCode.GDUITextObjects1= [];
gdjs.GameSceneCode.GDUITextObjects2= [];
gdjs.GameSceneCode.GDBigTextObjects1= [];
gdjs.GameSceneCode.GDBigTextObjects2= [];
gdjs.GameSceneCode.GDGroundFXObjects1= [];
gdjs.GameSceneCode.GDGroundFXObjects2= [];
gdjs.GameSceneCode.GDWorldFXObjects1= [];
gdjs.GameSceneCode.GDWorldFXObjects2= [];
gdjs.GameSceneCode.GDUIPaintObjects1= [];
gdjs.GameSceneCode.GDUIPaintObjects2= [];
gdjs.GameSceneCode.GDUIOverObjects1= [];
gdjs.GameSceneCode.GDUIOverObjects2= [];
gdjs.GameSceneCode.GDGroundArtObjects1= [];
gdjs.GameSceneCode.GDGroundArtObjects2= [];
gdjs.GameSceneCode.GDHeartIconObjects1= [];
gdjs.GameSceneCode.GDHeartIconObjects2= [];
gdjs.GameSceneCode.GDBulletObjects1= [];
gdjs.GameSceneCode.GDBulletObjects2= [];


gdjs.GameSceneCode.mapOfGDgdjs_9546GameSceneCode_9546GDIndicatorObjects1Objects = Hashtable.newFrom({"Indicator": gdjs.GameSceneCode.GDIndicatorObjects1});
gdjs.GameSceneCode.mapOfGDgdjs_9546GameSceneCode_9546GDTilemapObjects1Objects = Hashtable.newFrom({"Tilemap": gdjs.GameSceneCode.GDTilemapObjects1});
gdjs.GameSceneCode.userFunc0x15af6f0 = function GDJSInlineCode(runtimeScene) {
"use strict";
// =====================================================================
//  EVEN MASK - ZOMBIE TOWER DEFENSE  |  main game engine
//  This same code runs in "GameScene" (Normal) and "HARD MODE".
//  Scene variable "Difficulty": 0 = Normal, 1 = Hard.
//  Want to tweak the game? Look at TOWERS, ZOMBIES, NORMAL_WAVES,
//  HARD_WAVES, MODES and SHOP near the top. Everything else uses them.
// =====================================================================
const S = runtimeScene;
if (!S.__evenMask) S.__evenMask = createEvenMaskGame(S);
S.__evenMask();

function createEvenMaskGame(S) {
  const HARD = S.getVariables().get('Difficulty').getAsNumber() === 1;
  const IN = gdjs.evtTools.input;
  const VW = 1280, VH = 720, TOP = 50, BAR_Y = 624;

  // ------------------------------------------------------------------
  //  GAME DATA
  // ------------------------------------------------------------------
  const TOWERS = [
    { key: 'gun', name: 'GUNNER', cost: 10, range: 190, dmg: 20, cd: 0.6, hp: 220, crit: 0.08,
      tint: '255;255;255', base: '255;255;255', color: '235;235;235', sx: 0.72, sy: 0.72,
      desc: 'Cheap and fast.\nLv5: BULLET STORM' },
    { key: 'sniper', name: 'SNIPER', cost: 25, range: 400, dmg: 80, cd: 1.8, hp: 160, crit: 0.25, pierce: 0.7, target: 'strong',
      tint: '120;175;255', base: '175;205;255', color: '120;175;255', sx: 0.95, sy: 0.58,
      desc: 'Huge range, big hits.\nPierces armor.\nLv5: HEADSHOT' },
    { key: 'frost', name: 'FROST', cost: 20, range: 165, dmg: 7, cd: 0.75, hp: 200, slow: 0.4,
      tint: '150;235;255', base: '200;245;255', color: '150;235;255', sx: 0.7, sy: 0.7,
      desc: 'Slows zombies down.\nCombo with others!\nLv5: DEEP FREEZE' },
    { key: 'cannon', name: 'CANNON', cost: 35, range: 230, dmg: 40, cd: 1.7, hp: 300, splash: 75,
      tint: '255;150;70', base: '255;205;165', color: '255;150;70', sx: 0.82, sy: 0.95,
      desc: 'Explosive shells.\nSplash damage.\nLv5: CLUSTER BOMB' },
    { key: 'tesla', name: 'TESLA', cost: 45, range: 175, dmg: 24, cd: 1.1, hp: 220, chain: 3,
      tint: '205;125;255', base: '222;185;255', color: '205;125;255', sx: 0.7, sy: 0.7,
      desc: 'Chain lightning.\nCan hit GHOSTS!\nLv3+: SHOCK  Lv5: STORM' },
    { key: 'mine', name: 'GOLD MINE', cost: 35, range: 0, dmg: 0, cd: 8, hp: 180, income: 2, max: 3,
      tint: '255;210;50', base: '255;232;150', color: '255;210;50', sx: 0.62, sy: 0.62,
      desc: 'Makes gold by itself.\nUPGRADE = more gold!\nLv3+: JACKPOTS. Max 3.\nLv5: GOLD RUSH' },
  ];

  const ZOMBIES = {
    walker:   { name: 'Walker',   hp: 80,   spd: 66,  rew: 3,  bite: 6,  leak: 1, tint: '255;255;255', scale: 1.0,  goo: '70;130;50' },
    runner:   { name: 'Runner',   hp: 42,   spd: 125, rew: 3,  bite: 3,  leak: 1, tint: '255;225;110', scale: 0.8,  goo: '70;130;50',
      tip: 'NEW: RUNNERS - fast but weak!' },
    brute:    { name: 'Brute',    hp: 330,  spd: 40,  rew: 10, bite: 18, leak: 2, tint: '215;95;95',   scale: 1.45, goo: '120;30;30',
      tip: 'NEW: BRUTES - slow tanks that smash towers!' },
    armored:  { name: 'Armored',  hp: 150,  spd: 56,  rew: 7,  bite: 8,  leak: 1, armor: 10, tint: '150;165;190', scale: 1.15, goo: '90;90;100',
      tip: 'NEW: ARMORED - weak hits do little. Use SNIPER or CANNON!' },
    healer:   { name: 'Healer',   hp: 110,  spd: 56,  rew: 8,  bite: 4,  leak: 1, heal: true, tint: '110;255;150', scale: 1.0, goo: '60;200;90',
      tip: 'NEW: HEALERS heal other zombies. Kill them first!' },
    spitter:  { name: 'Spitter',  hp: 95,   spd: 60,  rew: 6,  bite: 4,  leak: 1, spit: true, tint: '190;255;60', scale: 0.95, goo: '150;210;40',
      tip: 'NEW: SPITTERS shoot acid at your towers!' },
    boomer:   { name: 'Boomer',   hp: 120,  spd: 78,  rew: 6,  bite: 0,  leak: 2, boom: true, tint: '255;140;50', scale: 1.2, goo: '255;120;30',
      tip: 'NEW: BOOMERS explode near towers. Pop them inside a crowd!' },
    splitter: { name: 'Splitter', hp: 210,  spd: 46,  rew: 5,  bite: 8,  leak: 2, split: 3, tint: '185;115;255', scale: 1.3, goo: '140;70;200',
      tip: 'NEW: SPLITTERS burst into 3 mini zombies!' },
    leaper:   { name: 'Leaper',   hp: 105,  spd: 58,  rew: 6,  bite: 5,  leak: 1, leap: true, tint: '205;150;90', scale: 1.05, goo: '120;80;40',
      tip: 'NEW: LEAPERS jump forward! FROST stops them from jumping.' },
    guard:    { name: 'Guard',    hp: 180,  spd: 50,  rew: 8,  bite: 8,  leak: 1, guard: true, tint: '120;170;255', scale: 1.2, goo: '70;100;200',
      tip: 'NEW: GUARDS shield nearby zombies (-20% damage). Kill them first!' },
    thief:    { name: 'Thief',    hp: 60,   spd: 100, rew: 5,  bite: 0,  leak: 1, thief: true, tint: '120;230;90', scale: 0.85, goo: '70;160;50',
      tip: 'NEW: THIEVES steal GOLD if they get through - and sprint when hit!' },
    mini:     { name: 'Mini',     hp: 45,   spd: 115, rew: 1,  bite: 2,  leak: 1, tint: '215;165;255', scale: 0.6, goo: '140;70;200' },
    ghost:    { name: 'Ghost',    hp: 75,   spd: 86,  rew: 7,  bite: 5,  leak: 1, ghost: true, tint: '170;205;255', scale: 1.0, goo: '150;180;255',
      tip: 'NEW: GHOSTS turn invisible! Only TESLA can hit them then.' },
    miniboss: { name: 'BIG MASK', hp: 1100, spd: 33, rew: 60, bite: 30, leak: 4, boss: 1, tint: '200;110;70', scale: 1.85, goo: '120;30;30' },
    krampus:  { name: 'KRAMPUS', hp: 1900, spd: 34, rew: 90, bite: 35, leak: 4, boss: 3, tint: '120;80;60', scale: 2.1, goo: '60;20;10' },
    boss:     { name: 'THE MASK KING', hp: 3000, spd: 27, rew: 150, bite: 45, leak: 10, boss: 2, tint: '235;70;70', scale: 2.4, goo: '120;10;10' },
  };

  const NORMAL_WAVES = [
    [['walker', 8]],
    [['walker', 10], ['runner', 4]],
    [['walker', 10], ['runner', 4], ['brute', 2], ['thief', 2]],
    [['walker', 8], ['armored', 4], ['runner', 6], ['healer', 2]],
    [['walker', 8], ['brute', 3], ['leaper', 3], ['miniboss', 1]],
    [['walker', 10], ['runner', 6], ['splitter', 3], ['spitter', 2], ['guard', 2]],
    [['armored', 9], ['runner', 6], ['healer', 3], ['boomer', 3], ['leaper', 2], ['thief', 2]],
    [['walker', 12], ['brute', 5], ['splitter', 4], ['spitter', 3], ['guard', 2]],
    [['runner', 12], ['armored', 6], ['healer', 4], ['boomer', 4], ['brute', 4], ['leaper', 2], ['thief', 2]],
    [['walker', 18], ['brute', 6], ['armored', 6], ['healer', 4], ['guard', 2], ['boss', 1]],
  ];
  const HARD_WAVES = [
    [['walker', 10], ['runner', 4]],
    [['walker', 12], ['runner', 6], ['spitter', 2], ['thief', 2]],
    [['walker', 10], ['ghost', 4], ['brute', 3], ['boomer', 2]],
    [['runner', 8], ['armored', 4], ['leaper', 3], ['miniboss', 1]],
    [['walker', 10], ['armored', 6], ['healer', 4], ['spitter', 4], ['guard', 2]],
    [['ghost', 8], ['runner', 8], ['boomer', 4], ['splitter', 3], ['thief', 3]],
    [['walker', 12], ['brute', 6], ['healer', 4], ['spitter', 4], ['leaper', 4]],
    [['armored', 10], ['ghost', 6], ['guard', 2], ['krampus', 1]],
    [['runner', 16], ['boomer', 6], ['splitter', 5], ['healer', 4], ['thief', 3]],
    [['armored', 12], ['brute', 7], ['ghost', 6], ['spitter', 6], ['guard', 3]],
    [['walker', 22], ['runner', 10], ['boomer', 6], ['healer', 6], ['splitter', 4], ['leaper', 5]],
    [['walker', 16], ['armored', 8], ['ghost', 8], ['brute', 6], ['krampus', 1], ['boss', 1]],
  ];

  const MODES = {
    normal: { name: 'NORMAL', lives: 10, gold: 60, hp: 1.12, spd: 1.0, countMul: 1.0, hpGrow: [0.2, 0.015], bite: 1.0, waves: NORMAL_WAVES,
      countdown: false, shopPauses: true, interestCap: 10, rew: 0.9, downgrade: false, breakChance: 0, sellRate: 0.6,
      chances: [90, 70, 50, 35], rainWaves: [2, 4, 6, 8], whackWaves: [], dark: 0, bloodMoon: false, horde: false,
      gap: 1.0, accent: '90;210;120', maxTowers: 6 },
    hard: { name: 'HARD', lives: 5, gold: 85, hp: 1.5, spd: 1.12, countMul: 1.3, hpGrow: [0.24, 0.02], bite: 1.5, waves: HARD_WAVES,
      countdown: true, shopPauses: false, interestCap: 6, downgrade: true, breakChance: 4, sellRate: 0.5, rew: 1.15,
      chances: [85, 65, 45, 30], rainWaves: [3, 6, 9], whackWaves: [2, 5, 8, 11], dark: 0.28, bloodMoon: true, horde: true,
      gap: 0.85, accent: '230;45;45', maxTowers: 6 },
  };
  const MODE = HARD ? MODES.hard : MODES.normal;
  // CHRISTMAS THEME: snow, Santa hats, lights, a Christmas tree to protect, present rain. Set to false to turn it off.
  const XMAS = true;
  const XCOL = ['255;60;60', '80;220;100', '255;220;60', '90;170;255', '255;140;220'];

  const SHOP = [
    { id: 'airstrike', name: 'AIRSTRIKE', price: 25, inc: 0, desc: 'Drop a huge bomb\nwhere you click.\nKey: Q' },
    { id: 'freeze', name: 'ICE AGE', price: 20, inc: 0, desc: 'Freeze ALL\nzombies for 3s.\nKey: W' },
    { id: 'repair', name: 'REPAIR KIT', price: 15, inc: 0, desc: 'Fully repair\nevery tower.\nKey: E' },
    { id: 'heart', name: 'EXTRA HEART', price: 35, inc: 15, desc: 'Get +1 life.\nPrice goes up.' },
    { id: 'dmg', name: 'SHARP AMMO', price: 40, inc: 25, max: 5, desc: '+15% damage\nfor ALL towers.' },
    { id: 'rate', name: 'TURBO RELOAD', price: 40, inc: 25, max: 5, desc: '+10% attack speed\nfor ALL towers.' },
    { id: 'luck', name: 'LUCKY CHARM', price: 30, inc: 20, max: 3, desc: '+8% upgrade\nsuccess chance.' },
    { id: 'scroll', name: 'SHIELD SCROLL', price: 20, inc: 0, desc: 'Saves a tower when\nan upgrade fails.' },
    { id: 'slots', name: 'BIGGER BASE', price: 50, inc: 30, max: 4, desc: '+1 tower slot.' },
    { id: 'mystery', name: 'MYSTERY BOX', price: 15, inc: 0, desc: '50% GOOD\n50% BAD\nTry your luck!' },
  ];

  const TARGET_MODES = ['first', 'last', 'strong', 'close'];
  const UPGRADE_COST = [1.2, 2, 3, 4.5];
  // GOLD MINE levels: gold per payout, seconds between payouts. Lv3+ every 5th payout is a JACKPOT (x3).
  const MINE_INCOME = [2, 3, 4, 6, 8];
  const MINE_CD = [8, 8, 7.5, 7, 6.5];
  const MINE_JACKPOT_EVERY = 5, MINE_JACKPOT_LVL = 3;
  // ===== Lv5 POWERS: every tower gets one special move at max level =====
  const LV5 = { gun: 'BULLET STORM', sniper: 'HEADSHOT', frost: 'DEEP FREEZE', cannon: 'CLUSTER BOMB', tesla: 'STORM', mine: 'GOLD RUSH' };
  // ===== TOWER COMBOS: two towers close together (within COMBO_R) help each other =====
  // ===== ULTIMATES: a Lv5 tower charges during waves; when it glows gold, YOU fire it (tower panel or U) =====
  const ULT_CD = 30;
  const ULT = { gun: 'LEAD RAIN', sniper: 'RAILGUN', frost: 'ABSOLUTE ZERO', cannon: 'CARPET BOMB', tesla: 'THUNDERDOME', mine: 'GOLDEN HOUR' };
  // ===== SNOWBALLS: click a zombie to throw one (small damage + slow) =====
  const SNOW_CD = 0.2;   // click fast = throw fast (no ammo limit, small damage)
  // ===== GIFTS: zombies sometimes drop a present - click it before it disappears =====
  const GIFT_CHANCE = 0.04, GIFT_LIFE = 7;
  // ===== CHRISTMAS BELL: click the glowing tree -> all towers shoot 30% faster for 5s (charges 60s in waves) =====
  const BELL_CD = 60, BELL_TIME = 5;
  const COMBO_R = 150;
  const COMBOS = [
    { a: 'frost', b: 'tesla', name: 'SHATTER', col: '170;200;255', desc: 'Tesla +30% damage to slowed zombies' },
    { a: 'gun', b: 'sniper', name: 'SPOTTER', col: '220;230;255', desc: 'Gunner & Sniper +10% damage' },
    { a: 'cannon', b: 'frost', name: 'ICE BOMB', col: '190;240;255', desc: 'Cannon blasts slow zombies' },
  ];
  // ===== RANDOM CHRISTMAS EVENTS: sometimes a wave gets a twist (max 1 per wave) =====
  const EVENTS = [
    // good
    { id: 'blizzard', good: true, name: 'BLIZZARD', sub: 'Snowstorm! Zombies are 15% slower this wave.', col: '190;230;255' },
    { id: 'miracle', good: true, name: 'CHRISTMAS MIRACLE', sub: 'Zombies drop 30% more gold this wave!', col: '255;220;90' },
    { id: 'elves', good: true, name: 'ELF HELPERS', sub: 'The elves oil your towers: +15% fire rate this wave!', col: '120;255;150' },
    { id: 'cocoa', good: true, name: 'HOT COCOA', sub: 'Towers are repaired and hit 10% harder this wave!', col: '255;190;120' },
    // bad
    { id: 'naughty', good: false, name: 'NAUGHTY LIST', sub: '40% more zombies... but DOUBLE wave-clear bonus!', col: '255;120;120' },
    { id: 'fog', good: false, name: 'THICK FOG', sub: 'Towers see 15% less far this wave.', col: '200;200;215' },
    { id: 'icy', good: false, name: 'ICY ROAD', sub: 'Zombies slide 15% faster this wave!', col: '150;220;255' },
    { id: 'grinch', good: false, name: "GRINCH'S CURSE", sub: 'Zombies have 20% more HP this wave.', col: '150;255;90' },
  ];
  const EVENT_CHANCE = 0.3;

  // ------------------------------------------------------------------
  //  SMALL HELPERS
  // ------------------------------------------------------------------
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const dist = (ax, ay, bx, by) => Math.hypot(bx - ax, by - ay);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const easeOut = (u) => 1 - (1 - u) * (1 - u);
  const svar = (n) => S.getVariables().get(n);
  const firstObj = (n) => { const a = S.getObjects(n); return a && a.length ? a[0] : null; };
  const angDiff = (a, b) => { let d = (b - a) % 360; if (d > 180) d -= 360; if (d < -180) d += 360; return d; };
  const turn = (a, b, maxStep) => { const d = angDiff(a, b); return a + clamp(d, -maxStep, maxStep); };
  const fmt = (n) => String(Math.floor(n));
  function del(o) { if (o) { try { o.deleteFromScene(S); } catch (e) {} } }

  const sndLast = {};
  // SOUND BALANCE: SFX_MIX = how loud game sounds are compared to the music (0 to 1).
  const SFX_MIX = 0.45;
  function snd(name, vol, pitch, gap) {
    const now = G.real, g = Math.max(gap == null ? 0.04 : gap, name === SFX.hit || name === SFX.boom || name === SFX.click ? 0.07 : 0);
    if (sndLast[name] != null && now - sndLast[name] < g) return;
    sndLast[name] = now;
    try { gdjs.evtTools.sound.playSound(S, name, false, clamp(vol * SFX_MIX, 0, 100), pitch || 1); } catch (e) {}
  }
  const SFX = { hit: 'Hit 7.aac', boom: 'Explosion 4.aac', boomBig: 'Explosion 9.aac', boomLow: 'Explosion 7.aac',
    coin: 'Coins 1.aac', coins: 'Coins 8.aac', fanfare: 'Fanfare X.aac', ok: 'Confirm_04.aac', click: 'Click_01.aac' };

  // Background music playlist (files go in the assets folder). Songs play one after another, forever.
  // [file, length in seconds, name]
  const PLAYLIST = HARD ? [['music_hard.mp3', 83.5, 'Carol of the Bells'], ['music_hard2.mp3', 71.1, 'God Rest Ye Merry Gentlemen'], ['music_hard3.mp3', 86.4, 'Silent Night (dark)']]
    : [['music_normal.mp3', 80.0, 'Deck the Halls'], ['music_normal2.mp3', 62.1, 'Joy to the World'], ['music_normal3.mp3', 73.8, 'Jingle Bells (fast)']];
  const MUSIC_VOL = 85;
  function playSong(i) {
    G.song = ((i % PLAYLIST.length) + PLAYLIST.length) % PLAYLIST.length; G.songT = 0; G.musicOn = true; G.songHeard = false;
    const f = PLAYLIST[G.song][0];
    try {
      const so = gdjs.evtTools.sound;
      if (so.playMusicOnChannel) so.playMusicOnChannel(S, f, 1, false, MUSIC_VOL, 1);
      else if (so.playMusic) so.playMusic(S, f, false, MUSIC_VOL, 1);
    } catch (e) {}
  }
  function music(play) {
    if (play) { playSong(Math.floor(Math.random() * PLAYLIST.length)); return; }
    G.musicOn = false;
    try { const so = gdjs.evtTools.sound; if (so.stopMusicOnChannel) so.stopMusicOnChannel(S, 1); } catch (e) {}
  }
  function updateMusic(dt) {
    if (!G.musicOn) return;
    G.songT += dt;
    let playing = null;
    try { const so = gdjs.evtTools.sound; if (so.isMusicOnChannelPlaying) playing = so.isMusicOnChannelPlaying(S, 1); } catch (e) {}
    if (playing === true) G.songHeard = true;
    if (G.songT > PLAYLIST[G.song][1] + 1 || (G.songHeard && playing === false)) {
      playSong(G.song + 1);
      if (!G.msg || G.real - G.msg.t > G.msg.dur) msg('Music: ' + PLAYLIST[G.song][2], '200;220;255', 3);
    }
  }
  function setMute(m) {
    G.muted = m;
    try { gdjs.evtTools.sound.setGlobalVolume(S, m ? 0 : 100); } catch (e) {}
    msg(m ? 'Sound OFF (press M to turn it back on)' : 'Sound ON', '200;220;255', 2);
  }
  function loadNum(key, def) {
    try { const v = window.localStorage.getItem('EvenMaskTD_' + key); return v == null ? def : Number(v); } catch (e) { return def; }
  }
  function saveNum(key, v) { try { window.localStorage.setItem('EvenMaskTD_' + key, String(v)); } catch (e) {} }

  // ------------------------------------------------------------------
  //  STATE
  // ------------------------------------------------------------------
  const G = {
    t: 0, real: 0, speed: 1, paused: false,
    gold: MODE.gold, lives: MODE.lives, maxLives: MODE.lives, wave: 0, score: 0, kills: 0,
    state: 'prep', endState: 0, endT: 0,
    towers: [], zombies: [], projs: [], fx: [], parts: [], stains: [], floats: [], flyCoins: [], rainCoins: [], strikes: [],
    queue: [], spawnT: 0, hordeAt: 0, countdownOn: MODE.countdown, cd: 35, lastTick: 99,
    sel: null, build: -1, aim: null, shopOpen: false, hoverSlot: -1, hoverShop: -1,
    items: { airstrike: 0, freeze: 0, repair: 0, scroll: 0 }, perks: { dmg: 0, rate: 0, luck: 0, slots: 0 }, buys: {},
    combo: 0, comboT: -9, comboPop: 0, bestCombo: 0,
    boss: null, bloodMoon: false, shake: 0, hurtFlash: 0, darkFlash: 0, lightning: 0, goldPop: 0, heartShake: 0,
    banners: [], msg: null, seen: {}, nextId: 1, floatSlot: 0,
    hbT: 0, hb2: -1, hbPulse: 0, ambT: rnd(10, 18), lightT: rnd(18, 30),
    rainT: 0, rainSpawn: 0, rainCombo: 0,
    mDown: false, mPress: false, mRel: false, rDown: false, rPress: false, keyPrev: {}, kp: {},
    mx: 0, my: 0, wx: 0, wy: 0, uiRects: [], indPrev: null, pendingPlace: false,
    best: loadNum('best_' + MODE.name, 0), fadeIn: 1,
    event: null, endless: false, gifts: [], bell: 0, bellT: 0, bestEndless: loadNum('endless_' + MODE.name, 0), comboSeen: {},
  };

  // ------------------------------------------------------------------
  //  SCENE SETUP
  // ------------------------------------------------------------------
  function ensurePainter(name, layer, z) {
    let p = firstObj(name);
    if (!p) { p = S.createObject(name); if (p) { p.setLayer(layer); p.setZOrder(z); } }
    if (p) {
      p.setPosition(0, 0);
      if (p.setClearBetweenFrames) p.setClearBetweenFrames(true);
      if (p.setCoordinatesRelative) p.setCoordinatesRelative(false);
    }
    return p;
  }
  const GP = ensurePainter('GroundFX', '', 5);
  const FX = ensurePainter('WorldFX', '', 3000);
  const UP = ensurePainter('UIPaint', 'UI', 0);
  const UO = ensurePainter('UIOver', 'UI', 1000);
  // GroundArt: the winter map is painted ONCE on this painter (it is not cleared every frame)
  let GA = null;
  try { GA = firstObj('GroundArt') || S.createObject('GroundArt'); } catch (e) { GA = null; }
  if (GA) { GA.setLayer(''); GA.setZOrder(2); GA.setPosition(0, 0); if (GA.setClearBetweenFrames) GA.setClearBetweenFrames(false); if (GA.setCoordinatesRelative) GA.setCoordinatesRelative(false); }

  // Path from SpawnPoint + Point objects (PointNumber 1, 2, 3, ...)
  const P = { pts: [], segs: [], len: 0 };
  (function buildPath() {
    const sp = firstObj('SpawnPoint');
    const pts = (S.getObjects('Point') || []).map((o) => ({ n: o.getVariables().get('PointNumber').getAsNumber(), x: o.getX(), y: o.getY() }));
    pts.sort((a, b) => a.n - b.n);
    P.pts = [{ x: sp ? sp.getX() : 0, y: sp ? sp.getY() : 360 }].concat(pts);
    for (let i = 0; i < P.pts.length - 1; i++) {
      const a = P.pts[i], b = P.pts[i + 1], len = Math.max(1, dist(a.x, a.y, b.x, b.y));
      P.segs.push({ ax: a.x, ay: a.y, ux: (b.x - a.x) / len, uy: (b.y - a.y) / len, len, start: P.len, ang: Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI });
      P.len += len;
    }
    (S.getObjects('Point') || []).forEach((o) => o.hide(true));
    if (sp) sp.hide(true);
  })();
  function pathPos(d, off) {
    d = clamp(d, 0, P.len);
    for (let i = 0; i < P.segs.length; i++) {
      const s = P.segs[i];
      if (d <= s.start + s.len || i === P.segs.length - 1) {
        const k = d - s.start;
        return { x: s.ax + s.ux * k - s.uy * off, y: s.ay + s.uy * k + s.ux * off, a: s.ang };
      }
    }
    return { x: 0, y: 0, a: 0 };
  }
  function distToPath(x, y) {
    let best = 1e9;
    for (const s of P.segs) {
      const k = clamp((x - s.ax) * s.ux + (y - s.ay) * s.uy, 0, s.len);
      best = Math.min(best, dist(x, y, s.ax + s.ux * k, s.ay + s.uy * k));
    }
    return best;
  }

  const L0 = S.getLayer('');
  const CAM_X = L0.getCameraX(), CAM_Y = L0.getCameraY();
  const indicator = firstObj('Indicator');
  if (indicator) { indicator.hide(true); indicator.setScale(0.55); }
  const nextBtn = firstObj('NextWaveButton');

  // ------------------------------------------------------------------
  //  DRAWING HELPERS (shape painters)
  // ------------------------------------------------------------------
  function style(p, fc, fa, lc, la, lw) {
    p.setFillColor(fc); p.setFillOpacity(255 * clamp(fa, 0, 1));
    p.setOutlineColor(lc || fc); p.setOutlineOpacity(255 * clamp(la || 0, 0, 1)); p.setOutlineSize(lw || 0);
  }
  function rect(p, x, y, w, h, c, a) { if (a <= 0) return; style(p, c, a); p.drawRectangle(x, y, x + w, y + h); }
  function rrect(p, x, y, w, h, r, c, a, lc, la, lw) { style(p, c, a, lc, la, lw); p.drawRoundedRectangle(x, y, x + w, y + h, r); }
  function circle(p, x, y, r, c, a) { if (r <= 0.3 || a <= 0) return; style(p, c, a); p.drawCircle(x, y, r); }
  function ring(p, x, y, r, c, a, w) { if (r <= 0.3 || a <= 0) return; style(p, c, 0, c, a, w || 2); p.drawCircle(x, y, r); }
  function line(p, x1, y1, x2, y2, c, a, w) { if (a <= 0) return; style(p, c, 0, c, a, w); p.drawLineV2(x1, y1, x2, y2, w); }
  function ellipse(p, x, y, w, h, c, a) { if (a <= 0) return; style(p, c, a); p.drawEllipse(x, y, w, h); }
  function bar(p, x, y, w, h, v, col) {
    rect(p, x - 1, y - 1, w + 2, h + 2, '0;0;0', 0.75);
    rect(p, x, y, w * clamp(v, 0, 1), h, col, 1);
  }
  function hpColor(v) { return v > 0.6 ? '90;230;90' : v > 0.3 ? '240;210;60' : '240;70;60'; }

  // Text pool (UIText / BigText objects created on demand)
  const TX = {};
  function txt(id, str, x, y, o) {
    o = o || {};
    let t = TX[id];
    if (!t) {
      const ob = S.createObject(o.big ? 'BigText' : 'UIText');
      if (!ob) return null;
      ob.setLayer(o.layer != null ? o.layer : 'UI');
      t = TX[id] = { ob, s: null, size: -1, col: '', z: -999, sc: -1, vis: true };
    }
    const ob = t.ob;
    str = String(str);
    if (t.s !== str) { if (ob.setText) ob.setText(str); else ob.setString(str); t.s = str; }
    const size = o.size || 16; if (t.size !== size) { ob.setCharacterSize(size); t.size = size; }
    const col = o.color || '255;255;255'; if (t.col !== col) { ob.setColor(col); t.col = col; }
    const z = o.z || 100; if (t.z !== z) { ob.setZOrder(z); t.z = z; }
    const al = o.align || 'left'; if (t.al !== al) { if (ob.setTextAlignment) ob.setTextAlignment(al); t.al = al; }
    const sc = Math.round((o.scale || 1) * 100) / 100; if (t.sc !== sc) { ob.setScale(sc); t.sc = sc; }
    ob.setOpacity(255 * clamp(o.alpha == null ? 1 : o.alpha, 0, 1));
    let px = x, py = y;
    if (o.align === 'center') px -= ob.getWidth() / 2; else if (o.align === 'right') px -= ob.getWidth();
    if (o.mid) py -= ob.getHeight() / 2;
    ob.setPosition(Math.round(px), Math.round(py));
    if (!t.vis) { ob.hide(false); t.vis = true; }
    t.used = true;
    return ob;
  }
  // Sprite pool for icons (hearts, coins, build bar icons, ghost preview)
  const SP = {};
  function spr(id, name, x, y, o) {
    o = o || {};
    let t = SP[id];
    if (!t) {
      const ob = S.createObject(name);
      if (!ob) return null;
      ob.setLayer(o.layer != null ? o.layer : 'UI');
      t = SP[id] = { ob, nw: Math.max(1, ob.getWidth()), anim: '', tint: '', vis: true };
    }
    const ob = t.ob;
    if (o.anim && t.anim !== o.anim) { if (ob.setAnimationName) ob.setAnimationName(o.anim); t.anim = o.anim; }
    if (o.size) ob.setScale(o.size / t.nw);
    else { ob.setScaleX(o.sx || o.scale || 1); ob.setScaleY(o.sy || o.scale || 1); }
    const tint = o.tint || '255;255;255'; if (t.tint !== tint) { ob.setColor(tint); t.tint = tint; }
    ob.setAngle(o.angle || 0);
    ob.setOpacity(255 * clamp(o.alpha == null ? 1 : o.alpha, 0, 1));
    ob.setZOrder(o.z || 50);
    if (o.center) ob.setPosition(x - ob.getWidth() / 2, y - ob.getHeight() / 2); else ob.setPosition(x, y);
    if (!t.vis) { ob.hide(false); t.vis = true; }
    t.used = true;
    return ob;
  }

  // UI hit areas (so world clicks don't happen behind the UI)
  function uiArea(x, y, w, h) { G.uiRects.push([x, y, w, h]); }
  const inRect = (px, py, x, y, w, h) => px >= x && px <= x + w && py >= y && py <= y + h;
  function overUI() { for (const r of G.uiRects) if (inRect(G.mx, G.my, r[0], r[1], r[2], r[3])) return true; return false; }
  function button(id, x, y, w, h, label, o) {
    o = o || {};
    uiArea(x, y, w, h);
    const hover = inRect(G.mx, G.my, x, y, w, h) && !o.disabled;
    const down = hover && G.mDown;
    const base = o.color || '45;52;70';
    rrect(o.p || UP, x, y + (down ? 2 : 0), w, h, 8, o.disabled ? '40;40;45' : base, hover ? 1 : 0.92,
      hover ? '255;255;255' : (o.border || '0;0;0'), hover ? 0.9 : 0.6, 2);
    if (label) txt(id + '_l', label, x + w / 2, y + h / 2 + (down ? 2 : 0), { align: 'center', mid: true, size: o.size || 14,
      color: o.disabled ? '120;120;120' : (o.tcolor || '255;255;255'), z: o.z || 110 });
    if (hover && G.mRel) { G.mRel = false; return true; }
    return false;
  }

  // ------------------------------------------------------------------
  //  MESSAGES / FEEDBACK
  // ------------------------------------------------------------------
  function banner(title, sub, col, dur) { G.banners.push({ title, sub: sub || '', col: col || '255;255;255', dur: dur || 2.2, t: -1 }); }
  function setTip(text, col) { G.tipQ = G.tipQ || []; G.tipQ.push([text, col]); }
  function msg(text, col, dur) { G.msg = { text, col: col || '255;255;255', t: G.real, dur: dur || 3.5 }; }
  function floatText(x, y, str, col, size, life) {
    const slot = G.floatSlot++ % 40;
    G.floats = G.floats.filter((f) => f.slot !== slot);
    x = clamp(x, 44, VW - 44);   // never cut off at the screen edge
    G.floats.push({ slot, x, y, str: String(str), col: col || '255;255;255', size: size || 14, t: 0, life: life || 0.8 });
  }
  function shake(v) { G.shake = Math.min(1.2, Math.max(G.shake, v)); }
  // ---- extra effect types ----
  function fxStar(x, y, size, col, life) { if (G.fx.length < 220) G.fx.push({ k: 'star', x, y, size, col: col || '255;240;150', t: 0, life: life || 0.35 }); }
  function fxRing(x, y, r0, r1, col, w, life) { if (G.fx.length < 220) G.fx.push({ k: 'ring', x, y, r0, r1, col, w: w || 3, t: 0, life: life || 0.35 }); }
  function fxShards(x, y, n, col, len, life) { if (G.fx.length < 220) G.fx.push({ k: 'shards', x, y, col, len, t: 0, life: life || 0.3, a: Array.from({ length: n }, () => rnd(0, 6.28)) }); }
  function fxPuff(x, y, r, col, life) { if (G.fx.length < 220) G.fx.push({ k: 'puff', x, y, r, col: col || '160;160;160', t: 0, life: life || 0.8, vy: -rnd(10, 25) }); }
  function fxPlus(x, y, col) { if (G.fx.length < 220) G.fx.push({ k: 'plus', x, y, col, t: 0, life: 0.9 }); }
  // square particles (confetti, metal scraps)
  function burstSq(x, y, n, cols, spd, size, life, grav) {
    for (let i = 0; i < n && G.parts.length < 450; i++) {
      const a = rnd(0, Math.PI * 2), sp = rnd(0.3, 1) * spd;
      G.parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (grav ? spd * 0.5 : 0), t: 0, life: rnd(0.7, 1) * life, size: rnd(0.7, 1.2) * size,
        col: Array.isArray(cols) ? cols[i % cols.length] : cols, grav: grav || 0, sq: true, rot: rnd(0, 6.28) });
    }
  }

  function burst(x, y, n, col, spd, size, life, grav) {
    for (let i = 0; i < n && G.parts.length < 450; i++) {
      const a = rnd(0, Math.PI * 2), s = rnd(0.3, 1) * spd;
      G.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - (grav ? spd * 0.4 : 0), t: 0, life: rnd(0.6, 1) * life, size: rnd(0.6, 1.2) * size, col, grav: grav || 0 });
    }
  }
  function addGold(n, x, y) {
    n = Math.round(n);
    if (n <= 0) return;
    G.gold += n; G.goldPop = 1;
    if (x != null && G.flyCoins.length < 25) G.flyCoins.push({ x, y, sx: x, sy: y, t: 0, dur: rnd(0.45, 0.7), id: 'fc' + (G.nextId++ % 60) });
  }

  // ------------------------------------------------------------------
  //  TOWERS
  // ------------------------------------------------------------------
  function stats(t) {
    const d = t.def, L = t.lvl - 1;
    return {
      dmg: d.dmg * (1 + 0.55 * L) * (1 + 0.15 * G.perks.dmg) * (G.curseT > 0 ? 0.7 : 1) * (hasCombo(t, 'SPOTTER') ? 1.1 : 1) * (G.event === 'cocoa' ? 1.1 : 1),
      cd: d.key === 'mine' ? MINE_CD[L] / (t.goldenT > 0 ? 3 : 1) : d.cd * Math.pow(0.9, L) / (1 + 0.1 * G.perks.rate) / (G.event === 'elves' ? 1.15 : 1) / (t.rageT > 0 ? 4 : 1) / (G.bellT > 0 ? 1.3 : 1),
      range: d.range * (1 + 0.07 * L) * (G.event === 'fog' ? 0.85 : 1),
      maxHp: Math.round(d.hp * (1 + 0.35 * L)),
      chain: d.chain ? (d.key === 'tesla' ? d.chain + L : d.chain + Math.floor(L / 2)) : 0,
      jump: d.key === 'tesla' ? 140 + 15 * L : 140,
      falloff: d.key === 'tesla' ? 0.8 + 0.03 * L : 0.8,
      slow: d.slow ? Math.min(0.75, d.slow + 0.07 * L) : 0,
      splash: (d.splash || 0) * (1 + 0.08 * L),
      income: d.key === 'mine' ? MINE_INCOME[L] : 0,
    };
  }
  const maxTowers = () => MODE.maxTowers + G.perks.slots;
  const hasCombo = (t, name) => !!(t.combos && t.combos.includes(name));
  // work out which towers are in a combo (cheap: there are only a few towers)
  function updateCombos() {
    for (const t of G.towers) t.combos = [];
    G.links = [];
    for (const c of COMBOS) for (const a of G.towers) {
      if (a.def.key !== c.a) continue;
      for (const b of G.towers) {
        if (b.def.key !== c.b || dist(a.x, a.y, b.x, b.y) > COMBO_R) continue;
        if (!a.combos.includes(c.name)) a.combos.push(c.name);
        if (!b.combos.includes(c.name)) b.combos.push(c.name);
        G.links.push({ a, b, c });
        const key = c.name + ':' + Math.min(a.id, b.id) + ':' + Math.max(a.id, b.id);
        if (!G.comboSeen[key]) {
          G.comboSeen[key] = true;
          const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
          floatText(mx, my - 30, 'COMBO: ' + c.name + '!', c.col, 18, 1.6);
          fxRing(mx, my, 10, 60, c.col, 3, 0.5);
          if (!G.comboTip) { G.comboTip = true; msg('TOWER COMBO! ' + c.name + ': ' + c.desc, c.col, 5); }
          snd(SFX.ok, 60, 1.3, 0.2);
        }
      }
    }
  }
  const mineCount = () => G.towers.filter((t) => t.def.key === 'mine').length;
  function upgradeCost(t) { return Math.round(t.def.cost * UPGRADE_COST[t.lvl - 1]); }
  function upgradeChance(t) { return Math.min(100, MODE.chances[t.lvl - 1] + 8 * G.perks.luck); }
  function repairCost(t) { return t.hp >= t.maxHp ? 0 : Math.max(1, Math.ceil((t.maxHp - t.hp) / 30)); }
  function sellValue(t) { return Math.floor(t.spent * MODE.sellRate); }

  function canPlace(type, x, y) {
    const d = TOWERS[type];
    if (G.gold < d.cost) return 'Not enough gold';
    if (G.towers.length >= maxTowers()) return 'Tower limit! (buy BIGGER BASE)';
    if (d.key === 'mine' && G.wave === 0) return 'Gold Mine unlocks when wave 1 starts';
    if (d.max && mineCount() >= d.max) return 'Max ' + d.max + ' gold mines';
    if (x < 36 || x > VW - 36 || y < TOP + 26 || y > BAR_Y - 26) return 'Too close to the edge';
    if (distToPath(x, y) < 60) return 'Too close to the path';
    if (svar('CanPlaceTile').getAsNumber() === 0) return 'Can\'t build on the road';
    for (const t of G.towers) if (dist(x, y, t.x, t.y) < 70) return 'Too close to another tower';
    return '';
  }

  function placeTower(type, x, y) {
    const d = TOWERS[type];
    const base = S.createObject('TowerBase'), head = S.createObject('TowerHead1');
    if (!base || !head) return;
    base.setLayer(''); head.setLayer('');
    base.setScale(0.6); base.setColor(d.base);
    head.setColor(d.tint);
    const t = { type, def: d, x, y, lvl: 1, hp: d.hp, maxHp: d.hp, cdT: 0.3, ang: -90, base, head, kills: 0, spent: d.cost,
      target: d.target || 'first', recoil: 0, stunT: 0, mineT: 0, hitT: 0, pop: 1, lvlFx: 0, id: G.nextId++ };
    G.towers.push(t);
    G.gold -= d.cost;
    burst(x, y + 20, 14, '200;190;160', 120, 4, 0.5);
    G.fx.push({ k: 'ring', x, y, r0: 10, r1: 60, col: d.color, w: 4, t: 0, life: 0.4 });
    snd(SFX.ok, 80, 1);
    if (G.gold < d.cost) G.build = -1;
  }

  function removeTower(t) {
    del(t.base); del(t.head);
    G.towers = G.towers.filter((o) => o !== t);
    if (G.sel === t) G.sel = null;
  }

  function destroyTower(t) {
    G.fx.push({ k: 'boom', x: t.x, y: t.y, r: 70, t: 0, life: 0.5 });
    burst(t.x, t.y, 30, '255;170;60', 260, 5, 0.8);
    burst(t.x, t.y, 16, '80;80;80', 120, 7, 1.2, 1);
    shake(0.6);
    snd(SFX.boom, 90, 0.8, 0);
    msg('A ' + t.def.name + ' was destroyed!', '255;120;100');
    removeTower(t);
  }

  function damageTower(t, dmg) {
    if (!G.towers.includes(t)) return;
    t.hp -= dmg;
    if (!(t.hitT > 0)) { burstSq(t.x + rnd(-12, 12), t.y + rnd(-12, 12), 3, ['150;150;160', '110;110;120'], 110, 4, 0.5, 1); }
    t.hitT = 0.12;
    if (t.hp <= 0) destroyTower(t);
  }

  const ultReady = (t) => t.lvl >= 5 && (t.ult || 0) >= ULT_CD;
  function zombiesNear(x, y, r) { return G.zombies.filter((z) => z.alive && !z.phased && dist(x, y, z.x, z.y) < r + 10 * z.def.scale); }
  function useUlt(t) {
    if (!t || !ultReady(t) || G.state === 'won' || G.state === 'lost') return false;
    const st = stats(t), k = t.def.key, near = k === 'frost' ? G.zombies.filter((z) => z.alive && !z.phased) : zombiesNear(t.x, t.y, st.range * 1.6);
    if (k !== 'gun' && k !== 'mine' && !near.length) { msg('No zombies in range yet - wait for them!', '255;200;120', 2); return false; }
    t.ult = 0; t.ultTold = false; t.lvlFx = 1; t.pop = 1;
    G.ultCut = { name: ULT[k], tower: t.def.name, col: t.def.color, t: 0 }; G.slowmo = 0.45;   // announce it + tiny slow-motion
    fxRing(t.x, t.y, 20, 130, t.def.color, 5, 0.6); fxStar(t.x, t.y - 36, 26, '255;240;160', 0.5);
    shake(0.35); snd(SFX.boomBig, 70, 1.25, 0); snd(SFX.fanfare, 40, 1.5, 0);
    if (k === 'gun') t.rageT = 3;                                   // LEAD RAIN: 3s of 4x fire rate
    else if (k === 'sniper') {                                      // RAILGUN: one huge beam through the whole line
      const tg = near.sort((a, b) => b.hp - a.hp)[0], a = Math.atan2(tg.y - t.y, tg.x - t.x), ux = Math.cos(a), uy = Math.sin(a);
      G.fx.push({ k: 'beam', x1: t.x, y1: t.y, x2: t.x + ux * 1500, y2: t.y + uy * 1500, t: 0, life: 0.75 });
      for (let i = 1; i < 14; i++) burst(t.x + ux * i * 70 + rnd(-20, 20), t.y + uy * i * 70 + rnd(-20, 20), 2, '200;230;255', 70, 3, 0.5);   // sparks along the beam
      for (const z of G.zombies.slice()) {
        if (!z.alive) continue;
        const along = (z.x - t.x) * ux + (z.y - t.y) * uy, side = Math.abs((z.x - t.x) * uy - (z.y - t.y) * ux);
        if (along > 0 && side < 48 + 10 * z.def.scale) { hurtZombie(z, st.dmg * 6, { pierce: 1, src: t, crit: true }); burst(z.x, z.y, 8, '200;230;255', 160, 3, 0.4); }
      }
    } else if (k === 'frost') {                                     // ABSOLUTE ZERO: freeze EVERY zombie on the map
      for (const z of near) { z.freezeT = Math.max(z.freezeT, z.def.boss ? 1.2 : 2.5); fxShards(z.x, z.y, 6, '220;250;255', 12, 0.4); burst(z.x, z.y, 4, '190;240;255', 80, 3, 0.5); }
      fxRing(t.x, t.y, 30, 1500, '200;245;255', 8, 1.0); fxRing(t.x, t.y, 20, 900, '255;255;255', 4, 0.8); G.iceFlash = 0.6;
    } else if (k === 'cannon') {                                    // CARPET BOMB: 6 shells on the front zombies
      const tg = near.sort((a, b) => b.d - a.d);
      for (let i = 0; i < 6; i++) {
        const z = tg[i % tg.length], pp = pathPos(Math.min(P.len, z.d + 20 + i * 8), z.off);
        G.projs.push({ k: 'shell', spr: null, mini: true, x: t.x, y: t.y, sx: t.x, sy: t.y, tx: pp.x + rnd(-14, 14), ty: pp.y + rnd(-10, 10), t: -i * 0.12, dur: 0.5, dmg: st.dmg * 1.3, splash: st.splash * 1.1, src: t });
      }
    } else if (k === 'tesla') { t.thunderT = 3; t.thunderTick = 0; }   // THUNDERDOME: lightning from the sky for 3s
    else if (k === 'mine') t.goldenT = 10;                          // GOLDEN HOUR: 3x faster payouts for 10s
    return true;
  }
  function collectGift(g) {
    g.done = true;
    burstSq(g.x, g.y, 18, XCOL, 200, 5, 0.9, 1); fxRing(g.x, g.y, 6, 40, g.col, 3, 0.35);
    snd(SFX.coins, 60, 1.3, 0);
    if (Math.random() < 0.7) { const n = Math.round(rnd(8, 15) * MODE.rew); addGold(n, g.x, g.y); floatText(g.x, g.y - 34, '+' + n + ' GOLD', '255;220;60', 17, 1.2); }
    else { const it = pick(['airstrike', 'freeze', 'repair']); G.items[it]++; floatText(g.x, g.y - 34, '+1 ' + ({ airstrike: 'BOMB', freeze: 'ICE', repair: 'FIX' })[it], '170;230;255', 17, 1.2); }
  }
  const bellReady = () => G.bell >= BELL_CD;
  function ringBell() {
    if (!bellReady() || G.state === 'won' || G.state === 'lost') return false;
    G.bell = 0; G.bellT = BELL_TIME; G.bellTold = false; G.bellUsed = true;
    for (let i = 0; i < 3; i++) G.fx.push({ k: 'ring', x: TREE.x, y: TREE.y - 50, r0: 10, r1: 220 + i * 90, col: '255;220;90', w: 4, t: -i * 0.15, life: 0.8 });
    for (const t of G.towers) { fxStar(t.x, t.y - 40, 16, '255;235;140', 0.6); t.pop = 1; }
    floatText(Math.max(TREE.x, 230), TREE.y - 130, 'JINGLE BELLS! Towers +30% speed', '255;225;100', 18, 1.8);
    snd(SFX.fanfare, 70, 1.6, 0); snd(SFX.coins, 50, 2, 0);
    return true;
  }
  // SNOWBALL: drops onto the zombie from just above it, like you threw it - a small shadow shows where it lands
  function throwSnow(z) {
    if (G.snowCd > 0) return;
    G.snowCd = SNOW_CD; G.snowUsed = true;
    // the faster you click, the faster the snowballs fly
    const quick = G.real - (G.lastSnow || -9) < 0.45;
    G.snowStreak = quick ? Math.min(4, (G.snowStreak || 0) + 1) : 0; G.lastSnow = G.real;
    const dur = 0.3 - G.snowStreak * 0.035;
    const lead = dur * 0.9 * zombieSpeed(z), pp = pathPos(Math.min(P.len, z.d + lead), z.off);
    const sx = pp.x - 22, sy = pp.y - 120;   // from just above the zombie, like you threw it
    G.projs.push({ k: 'snow', drop: true, spr: null, x: sx, y: sy, sx, sy, tx: pp.x, ty: pp.y, gx: pp.x, gy: pp.y, t: 0, dur });
    snd(SFX.click, 50, 1.6, 0);
  }
  // light hints: Lv4 tells what Lv5 unlocks (once per tower type), Lv5 shows the power with a pop
  function levelHint(t, from) {
    const name = LV5[t.def.key];
    if (t.lvl >= 5 && from < 5) {
      floatText(t.x, t.y - 86, 'POWER UNLOCKED: ' + name + '!', '255;215;60', 18, 2); floatText(t.x, t.y - 108, '+ ULTIMATE: ' + ULT[t.def.key], '255;240;170', 14, 2.4); fxRing(t.x, t.y, 20, 90, '255;215;60', 4, 0.6); fxStar(t.x, t.y - 40, 26, '255;235;140', 0.6);
    } else if (t.lvl === 4 && from < 4) {
      G.lv5Hint = G.lv5Hint || {};
      if (!G.lv5Hint[t.def.key]) { G.lv5Hint[t.def.key] = true; floatText(t.x, t.y - 86, 'Lv5 = ' + name + '!', '255;225;120', 15, 2); }
    }
  }
  function setLevel(t, L, heal) {
    const ratio = t.hp / t.maxHp, from = t.lvl;
    t.lvl = clamp(L, 1, 5);
    t.maxHp = stats(t).maxHp;
    t.hp = heal ? t.maxHp : Math.max(1, t.maxHp * ratio);
    t.pop = 1; t.lvlFx = 1;
    levelHint(t, from);
  }

  function tryUpgrade(t) {
    if (t.lvl >= 5) { msg('Already MAX level!', '255;220;100'); return; }
    const cost = upgradeCost(t);
    if (G.gold < cost) { msg('Need ' + cost + ' gold to upgrade', '255;110;110'); snd(SFX.hit, 60, 0.5); return; }
    G.gold -= cost; t.spent += cost;
    const ch = upgradeChance(t), r = Math.random() * 100;
    if (r < 6 && t.lvl <= 3) {
      setLevel(t, t.lvl + 2, true);
      floatText(t.x, t.y - 60, 'GREAT SUCCESS!! +2', '255;230;60', 24, 1.6);
      burstSq(t.x, t.y, 36, XCOL, 280, 6, 1.4, 1); for (let i = 0; i < 4; i++) fxStar(t.x + rnd(-40, 40), t.y + rnd(-40, 30), rnd(16, 26), '255;235;120', rnd(0.4, 0.7));
      burst(t.x, t.y, 40, '255;230;80', 300, 5, 1);
      snd(SFX.fanfare, 70, 1.2, 0); shake(0.3);
    } else if (r < ch) {
      setLevel(t, t.lvl + 1, true);
      floatText(t.x, t.y - 60, 'SUCCESS! Lv' + t.lvl, '120;255;120', 20, 1.3);
      burst(t.x, t.y, 10, t.def.color, 70, 3, 1, -0.6); fxStar(t.x + 22, t.y - 26, 18, '255;255;200', 0.45); fxRing(t.x, t.y, 20, 60, t.def.color, 4, 0.5);
      burst(t.x, t.y, 22, '140;255;140', 200, 4, 0.8);
      snd(SFX.ok, 90, 1.2, 0);
    } else {
      const breaks = MODE.breakChance > 0 && t.lvl === 4 && r >= 100 - MODE.breakChance;
      const downs = MODE.downgrade && t.lvl >= 3;
      if ((breaks || downs) && G.items.scroll > 0) {
        G.items.scroll--;
        floatText(t.x, t.y - 60, 'FAILED... SCROLL SAVED IT!', '150;220;255', 18, 1.6);
        fxRing(t.x, t.y, 50, 30, '150;220;255', 5, 0.6);
        snd(SFX.hit, 80, 0.8, 0);
      } else if (breaks) {
        floatText(t.x, t.y - 60, 'DESTROYED!!!', '255;60;60', 28, 1.8);
        destroyTower(t); shake(0.8);
        return;
      } else if (downs) {
        setLevel(t, t.lvl - 1, false);
        floatText(t.x, t.y - 60, 'FAILED! DOWN TO Lv' + t.lvl, '255;90;90', 20, 1.6);
        fxShards(t.x, t.y, 8, '255;110;110', 14, 0.45); fxPuff(t.x, t.y, 20, '110;110;110', 1);
        burst(t.x, t.y, 16, '255;80;80', 160, 4, 0.7);
        snd(SFX.boomLow, 80, 1.4, 0); shake(0.25);
      } else {
        floatText(t.x, t.y - 60, 'FAILED...', '255;140;140', 18, 1.3);
        fxPuff(t.x, t.y - 10, 16, '120;120;120', 0.9);
        snd(SFX.hit, 80, 0.6, 0);
      }
    }
  }

  function findTarget(t, range) {
    let best = null, bv = -1e9;
    const tesla = t.def.key === 'tesla';
    for (const z of G.zombies) {
      if (!z.alive || (z.phased && !tesla)) continue;
      const d = dist(t.x, t.y, z.x, z.y);
      if (d > range + 12 * z.def.scale) continue;
      let v;
      if (t.target === 'first') v = z.d;
      else if (t.target === 'last') v = -z.d;
      else if (t.target === 'strong') v = z.hp + z.d * 0.01;
      else v = -d;
      if (v > bv) { bv = v; best = z; }
    }
    return best;
  }

  function fire(t, z, st) {
    const a = t.ang * Math.PI / 180;
    const mx = t.x + Math.cos(a) * 30 * t.def.sx, my = t.y + Math.sin(a) * 30 * t.def.sx;
    t.recoil = 1;
    G.fx.push({ k: 'muzzle', x: mx, y: my, col: t.def.key === 'frost' ? '180;240;255' : '255;230;140', t: 0, life: 0.08 });
    const crit = Math.random() < (t.def.crit || 0);
    const key = t.def.key;
    // level effects when firing (small, so they don't get too busy)
    if (t.lvl >= 3 && key === 'gun' && Math.random() < 0.5) burst(t.x, t.y, 1, '230;180;70', 90, 2.5, 0.35, 1);
    if (t.lvl >= 3 && key === 'cannon') burst(mx, my, 2 + (t.lvl - 3), '150;150;150', 40, 7, 0.7);
    if (t.lvl >= 3 && key === 'frost' && Math.random() < 0.5) burst(mx, my, 1, '220;250;255', 50, 3, 0.6);
    t.shots = (t.shots || 0) + 1;
    const lv5 = t.lvl >= 5;
    if (key === 'gun' && lv5 && t.shots % 5 === 0) {
      // BULLET STORM: every 5th shot also fires at up to 2 more zombies
      const extra = G.zombies.filter((o) => o.alive && o !== z && !o.phased && dist(t.x, t.y, o.x, o.y) < st.range).slice(0, 2);
      for (const o of extra) {
        const b2 = S.createObject('Bullet');
        if (b2) { b2.setLayer(''); b2.setScale(0.36); b2.setColor('255;220;120'); b2.setZOrder(2500); }
        G.projs.push({ k: 'bullet', spr: b2, x: mx, y: my, tgt: o, tx: o.x, ty: o.y, spd: 900, dmg: st.dmg, crit: false, src: t, life: 1.5 });
      }
      fxRing(mx, my, 4, 26, '255;220;120', 2, 0.2);
    }
    if (key === 'frost' && lv5 && t.shots % 6 === 0) {
      // DEEP FREEZE: every 6th shot freezes the target and zombies next to it
      for (const o of G.zombies) {
        if (!o.alive || dist(o.x, o.y, z.x, z.y) > 75) continue;
        if (o.def.boss) { o.slow = Math.max(o.slowT > 0 ? o.slow : 0, 0.5); o.slowT = Math.max(o.slowT, 1.5); }
        else o.freezeT = Math.max(o.freezeT, 1.2);
      }
      fxRing(z.x, z.y, 10, 80, '200;245;255', 4, 0.45); fxShards(z.x, z.y, 8, '220;250;255', 16, 0.4);
      floatText(z.x, z.y - 40, 'FREEZE!', '170;235;255', 17, 0.9);
      snd(SFX.click, 60, 2.2, 0.1);
    }
    if (key === 'gun' || key === 'frost') {
      const b = S.createObject('Bullet');
      if (b) { b.setLayer(''); b.setScale(key === 'frost' ? 0.42 : 0.36); b.setColor(key === 'frost' ? '150;235;255' : '255;240;170'); b.setZOrder(2500); }
      G.projs.push({ k: key === 'frost' ? 'shard' : 'bullet', spr: b, x: mx, y: my, tgt: z, tx: z.x, ty: z.y, spd: key === 'frost' ? 650 : 900,
        dmg: st.dmg * (crit ? 2 : 1), crit, slow: st.slow, src: t, life: 1.5 });
      if (key === 'frost') snd(SFX.click, 30, 1.8, 0.14); else snd(SFX.hit, 18, 1.7, 0.12);
    } else if (key === 'sniper') {
      G.fx.push({ k: 'tracer', x1: mx, y1: my, x2: z.x, y2: z.y, col: '170;210;255', t: 0, life: 0.18 });
      if (lv5 && Math.random() < 0.12) {
        // HEADSHOT: knocks out a normal zombie at once, triple damage on a boss
        floatText(z.x, z.y - 44, 'HEADSHOT!', '255;90;90', 19, 1);
        fxStar(z.x, z.y - 14, 24, '255;120;120', 0.45);
        hurtZombie(z, z.def.boss ? st.dmg * 3 : z.hp + 9999, { pierce: 1, src: t, quiet: !z.def.boss });
      } else
      hurtZombie(z, st.dmg * (crit ? 2.5 : 1), { pierce: t.def.pierce, crit, src: t });
      burst(z.x, z.y, 6, '255;255;255', 140, 3, 0.3);
      fxRing(z.x, z.y, 4, 30, '200;225;255', 3, 0.25);
      if (crit) fxStar(z.x, z.y - 12, 22, '255;225;60', 0.45);
      snd(SFX.boomLow, 35, 2.2, 0.12);
    } else if (key === 'cannon') {
      const lead = 0.6 * zombieSpeed(z);
      const p = pathPos(Math.min(P.len, z.d + lead), z.off);
      const b = S.createObject('Bullet');
      if (b) { b.setLayer(''); b.setScale(0.55); b.setColor('70;60;55'); b.setZOrder(2500); }
      G.projs.push({ k: 'shell', spr: b, x: mx, y: my, sx: mx, sy: my, tx: p.x, ty: p.y, t: 0, dur: 0.6, dmg: st.dmg * (crit ? 2 : 1), splash: st.splash, src: t,
        cluster: lv5 && t.shots % 4 === 0 });
      snd(SFX.boomLow, 40, 1.4, 0.12);
    } else if (key === 'tesla') {
      // TESLA levels: more chains, longer jumps, less damage loss. Lv3+: SHOCK (short slow). Lv5: every 4th shot is a STORM.
      const storm = lv5 && t.shots % 4 === 0;
      const maxChain = st.chain + (storm ? 3 : 0), jump = st.jump * (storm ? 1.3 : 1);
      const hit = [z];
      let cur = z;
      for (let i = 1; i < maxChain; i++) {
        let nb = null, nd = jump;
        for (const o of G.zombies) {
          if (!o.alive || hit.includes(o)) continue;
          const d = dist(cur.x, cur.y, o.x, o.y);
          if (d < nd) { nd = d; nb = o; }
        }
        if (!nb) break;
        hit.push(nb); cur = nb;
      }
      let px = mx, py = my;
      hit.forEach((o, i) => {
        G.fx.push({ k: 'bolt', pts: zigzag(px, py, o.x, o.y), t: 0, life: storm ? 0.3 : 0.18 });
        if (storm) G.fx.push({ k: 'bolt', pts: zigzag(px, py, o.x, o.y), t: 0, life: 0.24 });
        px = o.x; py = o.y;
        if (t.lvl >= 3 && o.alive && !o.def.boss) { o.slow = Math.max(o.slowT > 0 ? o.slow : 0, 0.35); o.slowT = Math.max(o.slowT, 0.5); }
        if (t.lvl >= 3) burst(o.x, o.y, storm ? 6 : 2, '230;200;255', 120, 2.5, 0.25);
        fxRing(o.x, o.y, 4, storm ? 34 : 20, '210;160;255', 2, 0.2);
        const shatter = hasCombo(t, 'SHATTER') && (o.slowT > 0 || o.freezeT > 0) ? 1.3 : 1;
        hurtZombie(o, st.dmg * Math.pow(st.falloff, i) * (storm ? 2 : 1) * shatter, { src: t });
      });
      if (storm) { floatText(t.x, t.y - 50, 'STORM!', '220;170;255', 20, 1); t.lvlFx = 0.6; shake(0.12); snd(SFX.boomLow, 45, 2, 0.1); }
      snd(SFX.hit, 35, 2.3, 0.14);
    }
  }
  // LEVEL LOOK: every tower shows its level with a soft glow in its own colour (Lv2+),
  // two little orbiting lights (Lv4+), plus one small effect that fits the tower. Kept gentle on purpose.
  function levelFx(t, T) {
    const L = t.lvl, c = t.def.color, k = t.def.key, ph = t.id * 1.7;
    if (ultReady(t) && G.state !== 'won') { const pu = 0.5 + 0.5 * Math.sin(T * 5); ring(FX, t.x, t.y, 42 + 4 * pu, '255;215;60', 0.5 + 0.4 * pu, 3); circle(GP, t.x, t.y, 46, '255;215;60', 0.08 + 0.06 * pu); }
    if (t.rageT > 0 || t.thunderT > 0 || t.goldenT > 0) ring(FX, t.x, t.y, 38 + 6 * Math.sin(T * 12), c, 0.7, 3);
    if (t.rageT > 0) {   // LEAD RAIN: hot orange glow + a fast spinning ring of sparks
      circle(GP, t.x, t.y, 58, '255;140;40', 0.14 + 0.06 * Math.sin(T * 20));
      for (let i = 0; i < 10; i++) { const a = T * 7 + i * 0.628; circle(FX, t.x + Math.cos(a) * 46, t.y + Math.sin(a) * 46, 3.2, i % 2 ? '255;220;120' : '255;150;50', 0.85); }
    }
    if (t.goldenT > 0) {   // GOLDEN HOUR: warm golden glow + slow turning sun rays
      const pu = 0.5 + 0.5 * Math.sin(T * 4);
      circle(GP, t.x, t.y, 62 + 6 * pu, '255;210;70', 0.12 + 0.06 * pu);
      for (let i = 0; i < 8; i++) { const a = T * 0.8 + i * 0.785; line(FX, t.x + Math.cos(a) * 34, t.y + Math.sin(a) * 34, t.x + Math.cos(a) * (64 + 8 * pu), t.y + Math.sin(a) * (64 + 8 * pu), '255;225;90', 0.22 + 0.15 * pu, 5); }
    }
    if (L >= 2) circle(GP, t.x, t.y, 34 + 2 * Math.sin(T * 2 + ph), c, 0.05 + 0.025 * L);
    if (L >= 4) for (let i = 0; i < L - 3; i++) {
      const a = T * 1.6 + ph + i * Math.PI;
      circle(FX, t.x + Math.cos(a) * 36, t.y + Math.sin(a) * 36, 2.5, c, 0.8);
    }
    if (L < 2) return;
    if (k === 'mine') {
      if (Math.random() < 0.006 * L) { const a = rnd(0, 6.28), r = rnd(16, 30); burst(t.x + Math.cos(a) * r, t.y + Math.sin(a) * r, 1, '255;240;150', 15, 2.5, 0.6); }
    } else if (k === 'tesla') {
      if (Math.random() < 0.05 + 0.03 * L) { const a = rnd(0, 6.28), r = 18 + 3 * L; line(FX, t.x + Math.cos(a) * 10, t.y + Math.sin(a) * 10, t.x + Math.cos(a + 0.4) * r, t.y + Math.sin(a + 0.4) * r, '230;200;255', 0.8, 1.5); }
    } else if (k === 'frost') {
      if (L >= 3 && Math.random() < 0.01 * L) burst(t.x + rnd(-24, 24), t.y + rnd(-24, 24), 1, '220;250;255', 10, 2.5, 0.9);
    } else if (k === 'sniper') {
      if (L >= 3) { const a = t.ang * Math.PI / 180, r0 = 34, r1 = 34 + 25 * L; line(FX, t.x + Math.cos(a) * r0, t.y + Math.sin(a) * r0, t.x + Math.cos(a) * r1, t.y + Math.sin(a) * r1, '255;80;80', 0.25, 1); }
    } else if (k === 'cannon') {
      if (L >= 3 && Math.random() < 0.01 * L) burst(t.x + rnd(-8, 8), t.y - 10, 1, '160;160;160', 12, 5, 1, 0);
    } else if (k === 'gun') {
      if (L >= 3 && Math.random() < 0.01 * L) burst(t.x + rnd(-20, 20), t.y + rnd(-20, 20), 1, '255;240;170', 12, 2, 0.5);
    }
  }

  function zigzag(x1, y1, x2, y2) {
    const n = Math.max(3, Math.floor(dist(x1, y1, x2, y2) / 18)), pts = [[x1, y1]];
    const nx = -(y2 - y1), ny = x2 - x1, l = Math.hypot(nx, ny) || 1;
    for (let i = 1; i < n; i++) { const u = i / n, j = rnd(-9, 9); pts.push([lerp(x1, x2, u) + nx / l * j, lerp(y1, y2, u) + ny / l * j]); }
    pts.push([x2, y2]);
    return pts;
  }

  function updateTowers(dt) {
    updateCombos();
    for (const t of G.towers.slice()) {
      if (!G.towers.includes(t)) continue;
      t.pop = Math.max(0, t.pop - dt * 3); t.recoil = Math.max(0, t.recoil - dt * 6); t.hitT -= dt; t.lvlFx = Math.max(0, t.lvlFx - dt);
      if (t.chainT > 0) t.chainT -= dt;
      if (t.stunT > 0) { t.stunT -= dt; continue; }
      if (t.lvl >= 5) {
        if (G.state === 'wave') t.ult = Math.min(ULT_CD, (t.ult || 0) + dt);
        if (ultReady(t) && !t.ultTold) {
          t.ultTold = true; floatText(t.x, t.y - 70, 'ULTIMATE READY!', '255;215;60', 16, 1.6); snd(SFX.ok, 50, 1.5, 0.3);
          if (!G.ultTip) { G.ultTip = true; msg('ULTIMATE READY! Click the glowing tower, then press ULTIMATE (or U).', '255;215;60', 6); }
        }
      }
      if (t.rageT > 0) { t.rageT -= dt; if (Math.random() < 0.6) burst(t.x + rnd(-6, 6), t.y - 6, 1, '230;180;70', 110, 3, 0.45, 1.4); }   // shell casings fly out
      if (t.goldenT > 0) { t.goldenT -= dt; if (Math.random() < 0.35) burst(t.x + rnd(-26, 26), t.y + rnd(-10, 20), 1, '255;225;90', 30, rnd(3, 4.5), 0.9, -0.7); if (Math.random() < 0.08) fxStar(t.x + rnd(-30, 30), t.y + rnd(-34, 10), 10, '255;245;190', 0.4); }   // gold sparkles rise
      if (t.thunderT > 0) {
        t.thunderT -= dt; t.thunderTick -= dt;
        if (t.thunderTick <= 0) {
          t.thunderTick = 0.35;
          const zs = zombiesNear(t.x, t.y, stats(t).range * 1.4);
          if (zs.length) {
            const z = pick(zs);
            G.fx.push({ k: 'bolt', pts: zigzag(z.x + rnd(-30, 30), z.y - 300, z.x, z.y), t: 0, life: 0.25 });
            fxRing(z.x, z.y, 6, 40, '220;170;255', 3, 0.3); G.lightning = Math.max(G.lightning, 0.12);
            for (const o of zombiesNear(z.x, z.y, 45)) hurtZombie(o, stats(t).dmg * 2.2, { src: t });
            snd(SFX.boomLow, 40, 2.2, 0.08);
          }
        }
      }
      const st = stats(t);
      if (t.def.key === 'mine') {
        t.mineT += dt; t.ang += dt * (60 + 25 * (t.lvl - 1));
        if (t.mineT >= st.cd) {
          t.mineT = 0; t.payouts = (t.payouts || 0) + 1;
          const jackpot = t.lvl >= MINE_JACKPOT_LVL && t.payouts % (t.lvl >= 5 ? 4 : MINE_JACKPOT_EVERY) === 0;  // Lv5 GOLD RUSH: every 4th
          if (jackpot) {
            addGold(st.income * 3, t.x, t.y);
            floatText(t.x, t.y - 50, 'JACKPOT! +' + st.income * 3 + 'g', '255;230;60', 22, 1.6);
            burst(t.x, t.y, 26, '255;215;60', 220, 5, 0.9);
            t.lvlFx = 1; snd(SFX.coins, 60, 1.2, 0);
          } else {
            addGold(st.income, t.x, t.y);
            floatText(t.x, t.y - 40, '+' + st.income + 'g', '255;220;60', 14 + t.lvl, 1);
            if (t.lvl >= 2) burst(t.x, t.y, t.lvl, '255;215;60', 70, 2.5, 0.45);
            snd(SFX.coin, 35, 1.3, 0.1);
          }
        }
        continue;
      }
      t.cdT -= dt;
      const z = findTarget(t, st.range);
      if (z) {
        const want = Math.atan2(z.y - t.y, z.x - t.x) * 180 / Math.PI;
        t.ang = turn(t.ang, want, 720 * dt);
        if (t.cdT <= 0 && Math.abs(angDiff(t.ang, want)) < 30) { fire(t, z, st); t.cdT = st.cd; }
      } else {
        t.ang += Math.sin(G.t * 0.7 + t.id) * 20 * dt;
        if (t.cdT < 0) t.cdT = 0;
      }
    }
  }

  // ------------------------------------------------------------------
  //  ZOMBIES
  // ------------------------------------------------------------------
  const waveHp = (w) => MODE.hp * (1 + MODE.hpGrow[0] * (w - 1) + MODE.hpGrow[1] * (w - 1) * (w - 1));
  function spawnZombie(type, d, o) {
    o = o || {};
    const def = ZOMBIES[type], w = Math.max(1, G.wave);
    const mul = def.boss ? MODE.hp * (1 + 0.12 * (w - 1)) : waveHp(w);
    const hp = Math.round(def.hp * mul * (G.bloodMoon ? 1.2 : 1) * (G.event === 'grinch' ? 1.2 : 1));
    const s = S.createObject('Zombie');
    if (!s) return null;
    s.setLayer(''); s.setScale(def.scale); s.setColor(def.tint);
    const z = { type, def, hp, maxHp: hp, d: d || 0, off: o.off != null ? o.off : rnd(-10, 10), x: 0, y: 0, ang: 0,
      spd: def.spd * MODE.spd * (1 + 0.015 * (w - 1)), armor: def.armor ? def.armor + w * 1.2 : 0,
      slowT: 0, slow: 0, freezeT: 0, flashT: 0, biteT: rnd(0, 0.5), spitT: rnd(1, 2.5), healT: rnd(1, 2.6),
      phaseT: rnd(0, 5), phased: false, summonT: 6, shockT: 8, enraged: false, spr: s, wob: rnd(0, 6.28), alive: true, id: G.nextId++ };
    // ZOMBIE UPGRADES: later waves bring ELITE (gold ring) and LEGEND (red ring) zombies
    if (!def.boss && !o.noElite) {
      const w2 = G.wave + (HARD ? 1 : 0);
      const legend = w2 >= 8 && Math.random() < Math.min(0.1, (w2 - 7) * 0.025);
      const elite = !legend && w2 >= 4 && Math.random() < Math.min(0.25, (w2 - 3) * 0.04);
      if (legend || elite) {
        z.elite = legend ? 2 : 1;
        z.hp = z.maxHp = Math.round(z.hp * (legend ? 2.6 : 1.7)); z.spd *= legend ? 1.12 : 1.08; if (legend) z.armor += 4;
        // every elite also gets ONE trait you can see: SHIELD bubble, REGEN sparkles or SWIFT trail
        z.trait = pick(['shield', 'regen', 'swift']);
        if (z.trait === 'shield') z.shield = 2; else if (z.trait === 'swift') z.spd *= 1.2;
        const TT = { shield: 'SHIELD - a bubble blocks 2 hits (snowballs pop it!)', regen: 'REGEN - it heals itself', swift: 'SWIFT - extra fast' };
        G.seenTrait = G.seenTrait || {};
        if (!G.seenTrait[z.trait] && G.seenElite) { G.seenTrait[z.trait] = true; setTip('ELITE TRAIT: ' + TT[z.trait], '255;215;60'); }
        if (!G.seenElite) { G.seenElite = true; setTip('ELITE ZOMBIES! Gold ring = stronger zombie... but more gold.', '255;215;60'); }
        if (legend && !G.seenLegend) { G.seenLegend = true; setTip('LEGEND ZOMBIE! Red ring = very strong, lots of gold.', '255;90;90'); }
      }
    }
    const p = pathPos(z.d, z.off);
    z.x = p.x; z.y = p.y; z.ang = p.a;
    G.zombies.push(z);
    if (def.tip && !G.seen[type]) { G.seen[type] = true; msg(def.tip, '255;230;140', 6); floatText(z.x, z.y - 40, 'NEW!', '255;230;80', 18, 2); }
    if (def.boss) {
      G.boss = z;
      banner(def.name, def.boss === 2 ? 'The final boss has arrived!' : def.boss === 3 ? 'He has come for the naughty ones...' : 'A big boss is coming!', '255;80;80', 2.6);
      shake(0.9); G.darkFlash = 1;
      snd(SFX.boomBig, 100, 0.5, 0); snd(SFX.boomLow, 90, 0.35, 0);
    }
    return z;
  }
  function zombieSpeed(z) {
    if (z.freezeT > 0) return 0;
    let s = z.spd;
    if (z.slowT > 0) s *= 1 - z.slow;
    if (G.bloodMoon) s *= 1.3;
    if (G.event === 'blizzard') s *= 0.85;
    if (G.event === 'icy') s *= 1.15;
    if (z.enraged) s *= 1.5;
    if (z.dashT > 0) s *= z.def.thief ? 1.6 : 2.3;
    return s;
  }
  function nearestTower(x, y, r) {
    let best = null, bd = r;
    for (const t of G.towers) { const d = dist(x, y, t.x, t.y); if (d < bd) { bd = d; best = t; } }
    return best;
  }

  function hurtZombie(z, dmg, o) {
    if (!z.alive) return;
    o = o || {};
    if (z.shield > 0 && dmg > 0) {
      z.shield--; z.flashT = 0.05;
      fxRing(z.x, z.y, 14 * z.def.scale, 30 * z.def.scale, '170;220;255', 3, 0.25);
      if (z.shield === 0) { fxShards(z.x, z.y, 8, '200;235;255', 14, 0.35); floatText(z.x, z.y - 34, 'SHIELD POP!', '170;220;255', 14, 0.8); snd(SFX.click, 40, 2.4, 0.05); }
      return;
    }
    let d = dmg * (z.guardT > 0 ? 0.8 : 1), blocked = false;
    if (z.armor > 0) {
      const a = z.armor * (1 - (o.pierce || 0));
      const nd = Math.max(dmg * 0.25, dmg - a);
      blocked = nd < dmg * 0.6;
      d = nd;
    }
    z.hp -= d; z.flashT = 0.07;
    if (!o.quiet) {
      const col = o.crit ? '255;225;60' : blocked ? '170;175;185' : '255;255;255';
      floatText(z.x + rnd(-10, 10), z.y - 26 * z.def.scale, (o.crit ? 'CRIT ' : '') + Math.max(1, Math.round(d)), col, o.crit ? 20 : 13, o.crit ? 0.9 : 0.6);
    }
    if (z.hp <= 0) killZombie(z, o.src);
  }

  function killZombie(z, src, noReward) {
    if (!z.alive) return;
    z.alive = false;
    const def = z.def;
    if (src) src.kills++;
    if (!noReward) {
      G.kills++;
      if (G.t - G.comboT < 1.4) G.combo++; else G.combo = 1;
      G.comboT = G.t; G.comboPop = 1; G.bestCombo = Math.max(G.bestCombo, G.combo);
      let reward = Math.max(1, Math.round(def.rew * MODE.rew * (G.bloodMoon ? 1.5 : 1) * (G.event === 'miracle' ? 1.3 : 1) * (z.elite === 2 ? 2.2 : z.elite ? 1.5 : 1)));
      if (G.combo >= 10) reward += G.combo >= 30 ? 2 : 1;
      addGold(reward, z.x, z.y);
      if (!def.boss && G.gifts.length < 3 && Math.random() < (z.elite ? 0.15 : GIFT_CHANCE)) {
        G.gifts.push({ x: z.x, y: z.y, t: 0, col: pick(XCOL), id: G.nextId++ });
        if (!G.giftTip) { G.giftTip = true; msg('A present dropped! Click it before it disappears.', '255;230;140', 5); floatText(z.x, z.y - 40, 'CLICK!', '255;255;255', 18, 2); }
      }
      G.score += def.rew * 10 + (G.combo >= 5 ? G.combo : 0);
      if ([10, 25, 50, 100].includes(G.combo) && !G.ultCut) { banner('COMBO x' + G.combo + '!', 'Bonus gold on every kill!', '255;200;60', 1.4); snd(SFX.fanfare, 55, 1.4, 0); }
    }
    burst(z.x, z.y, def.boss ? 60 : 12, def.goo, def.boss ? 320 : 160, def.boss ? 7 : 4, 0.7);
    if (XMAS) burst(z.x, z.y, def.boss ? 30 : 5, '255;255;255', 120, 3, 0.8);
    // a different death for each kind of zombie
    const zk = z.type;
    if (def.boss) { burstSq(z.x, z.y, 60, XCOL, 360, 7, 1.6, 1); fxRing(z.x, z.y, 20, 220, '255;230;120', 6, 0.7); for (let i = 0; i < 5; i++) fxStar(z.x + rnd(-60, 60), z.y + rnd(-60, 60), rnd(18, 30), '255;230;120', rnd(0.4, 0.8)); }
    else if (zk === 'brute') { fxRing(z.x, z.y, 10, 70, '200;170;130', 5, 0.45); fxPuff(z.x, z.y, 22, '170;150;120', 0.9); shake(0.15); }
    else if (zk === 'armored') { burstSq(z.x, z.y, 8, ['170;180;200', '120;130;150', '220;225;235'], 200, 5, 0.8, 1); fxShards(z.x, z.y, 6, '220;225;235', 12, 0.3); }
    else if (zk === 'ghost') { for (let i = 0; i < 5; i++) fxPuff(z.x + rnd(-14, 14), z.y + rnd(-10, 10), rnd(8, 13), '210;230;255', rnd(0.8, 1.2)); }
    else if (zk === 'healer') { for (let i = 0; i < 3; i++) fxPlus(z.x + rnd(-16, 16), z.y + rnd(-8, 8), '110;255;150'); }
    else if (zk === 'splitter') fxRing(z.x, z.y, 6, 50, '200;140;255', 4, 0.35);
    else if (zk === 'spitter') { burst(z.x, z.y, 10, '190;255;60', 180, 4, 0.6, 1); }
    else if (zk === 'runner' && Math.random() < 0.5) fxStar(z.x, z.y, 12, '255;230;120', 0.3);
    if (!def.boss && G.combo >= 10 && G.combo % 5 === 0) fxStar(z.x, z.y - 20, 20, '255;200;60', 0.5);
    if (G.stains.length > 70) G.stains.shift();
    G.stains.push({ x: z.x + rnd(-6, 6), y: z.y + 8, w: rnd(30, 46) * def.scale, h: rnd(14, 22) * def.scale, col: def.goo, life: 25 });
    snd(SFX.boom, 32, rnd(1.2, 1.5), 0.1);
    if (def.boss) {
      G.fx.push({ k: 'boom', x: z.x, y: z.y, r: 160, t: 0, life: 0.9 });
      shake(1.1); G.darkFlash = 0.6;
      banner('BOSS DEFEATED!', '+' + def.rew + ' gold', '255;220;80', 2.2);
      snd(SFX.boomBig, 100, 0.8, 0); snd(SFX.fanfare, 80, 1, 0);
      if (G.boss === z) G.boss = null;
    }
    if (def.boom) explode(z.x, z.y, 115, 85 * MODE.bite, 90, '255;150;50');
    if (def.split) for (let i = 0; i < def.split; i++) spawnZombie('mini', Math.max(0, z.d + rnd(-30, 10)), { off: rnd(-14, 14) });
    del(z.spr);
  }

  function explode(x, y, r, towerDmg, zDmg, col) {
    G.fx.push({ k: 'boom', x, y, r, t: 0, life: 0.55, col });
    burst(x, y, 26, col || '255;170;60', 280, 5, 0.7);
    burst(x, y, 10, '70;70;70', 90, 8, 1.1, 1);
    burst(x, y - 6, 12, '245;250;255', 220, 4, 0.8, 1.3);   // snow thrown up by the blast
    shake(0.45);
    snd(SFX.boom, 90, 0.75, 0.03);
    for (const t of G.towers.slice()) if (dist(x, y, t.x, t.y) < r) damageTower(t, towerDmg);
    for (const z of G.zombies) if (z.alive && dist(x, y, z.x, z.y) < r) hurtZombie(z, zDmg, { quiet: true });
  }

  function leak(z) {
    z.alive = false;
    del(z.spr);
    let lost = z.def.leak;
    if (z.def.boss === 2) lost = HARD ? G.lives : 5;
    G.lives = Math.max(0, G.lives - lost);
    G.hurtFlash = 1; G.heartShake = 1;
    if (z.def.thief) { const st = Math.min(G.gold, 15); G.gold -= st; if (st) floatText(TREE.x + 60, TREE.y - 60, '-' + st + ' GOLD STOLEN!', '255;120;90', 18, 1.6); }
    shake(0.7);
    snd(SFX.boomLow, 100, 0.7, 0);
    msg(XMAS ? z.def.name.toUpperCase() + ' stole ' + (lost > 1 ? lost + ' presents' : 'a present') + '! -' + lost + (lost > 1 ? ' lives' : ' life') : z.def.name.toUpperCase() + ' broke through! -' + lost + (lost > 1 ? ' lives' : ' life'), '255;90;90');
    if (G.boss === z) G.boss = null;
    if (G.lives <= 0) lose();
  }

  function updateZombies(dt) {
    for (const z of G.zombies) {
      if (!z.alive) continue;
      const def = z.def;
      z.flashT -= dt;
      if (z.slowT > 0) z.slowT -= dt;
      if (z.freezeT > 0) z.freezeT -= dt;
      if (def.ghost) { z.phaseT += dt; z.phased = z.phaseT % 5.5 > 3.5; }
      if (z.guardT > 0) z.guardT -= dt;
      if (z.snowHitT > 0) z.snowHitT -= dt;
      if (z.trait === 'regen' && z.hp < z.maxHp) { z.hp = Math.min(z.maxHp, z.hp + z.maxHp * 0.02 * dt); if (Math.random() < dt * 3) burst(z.x + rnd(-8, 8), z.y - 10, 1, '120;255;140', 20, 3, 0.6, -0.4); }
      if (def.guard) for (const o of G.zombies) if (o !== z && o.alive && dist(z.x, z.y, o.x, o.y) < 90) o.guardT = 0.2;
      // LEAPER: crouch, then jump forward along the road (frozen/slowed leapers can't jump)
      if (def.leap) {
        z.leapCd = (z.leapCd == null ? rnd(2, 4) : z.leapCd) - dt;
        if (z.leapT > 0) { z.leapT -= dt; z.d += 150 * dt; z.hopY = Math.sin((1 - z.leapT / 0.4) * Math.PI) * 26; if (z.leapT <= 0) { z.hopY = 0; burst(z.x, z.y + 6, 5, '220;210;190', 60, 3, 0.4); } }
        else if (z.leapCd <= 0 && z.freezeT <= 0 && !(z.slowT > 0)) { z.leapCd = 5; z.leapT = 0.4; snd(SFX.click, 20, 0.8, 0.3); }
      }
      // THIEF: sprints for a moment after it gets hit
      if (def.thief && z.hp < z.maxHp && !z.sprinted) { z.sprinted = true; z.dashT = 1.2; floatText(z.x, z.y - 30, '!', '255;255;120', 20, 0.6); }
      if (def.heal && z.freezeT <= 0) {
        z.healT -= dt;
        if (z.healT <= 0) {
          z.healT = 2.6;
          let n = 0;
          for (const o of G.zombies) {
            if (o === z || !o.alive || o.hp >= o.maxHp || dist(z.x, z.y, o.x, o.y) > 130) continue;
            o.hp = Math.min(o.maxHp, o.hp + o.maxHp * (o.def.boss ? 0.02 : 0.08)); n++;
            burst(o.x, o.y - 10, 3, '120;255;140', 50, 3, 0.6);
          }
          if (n) G.fx.push({ k: 'ring', x: z.x, y: z.y, r0: 10, r1: 130, col: '110;255;150', w: 3, t: 0, life: 0.5 });
        }
      }
      if (def.boss) {
        z.summonT -= dt; z.shockT -= dt;
        if (!z.enraged && z.hp < z.maxHp * 0.5) {
          z.enraged = true; shake(0.7); G.darkFlash = 0.7;
          msg(def.name + ' is ENRAGED!', '255;60;60', 3);
          snd(SFX.boomBig, 90, 0.4, 0);
        }
        if (def.boss === 2 && z.summonT <= 0) {
          z.summonT = z.enraged ? 5 : 7;
          for (let i = 0; i < 3; i++) spawnZombie(pick(['walker', 'runner', 'walker']), Math.max(0, z.d - rnd(30, 70)));
          G.fx.push({ k: 'ring', x: z.x, y: z.y, r0: 20, r1: 110, col: '200;80;255', w: 5, t: 0, life: 0.6 });
          msg('The Mask King summons minions!', '220;140;255', 2);
        }
        if (def.boss === 3) {
          // KRAMPUS: chains towers, charges, opens his sack
          z.chainT = (z.chainT == null ? 4 : z.chainT) - dt;
          z.dashCd = (z.dashCd == null ? 6 : z.dashCd) - dt;
          if (z.chainT <= 0) {
            z.chainT = z.enraged ? 4.5 : 6;
            const targets = G.towers.filter((t) => dist(z.x, z.y, t.x, t.y) < 260).sort((a, b) => dist(z.x, z.y, a.x, a.y) - dist(z.x, z.y, b.x, b.y)).slice(0, 2);
            targets.forEach((t) => { t.stunT = Math.max(t.stunT, 3); t.chainBy = z; t.chainT = 3; });
            if (targets.length) { msg('KRAMPUS CHAINED ' + targets.length + (targets.length > 1 ? ' towers!' : ' tower!'), '200;180;160', 2); snd(SFX.hit, 80, 0.5, 0); }
          }
          if (z.dashCd <= 0 && !z.dashWarn) { z.dashWarn = 0.8; msg('KRAMPUS is about to CHARGE!', '255;120;80', 1.5); snd(SFX.boomLow, 70, 0.7, 0); }
          if (z.dashWarn > 0) { z.dashWarn -= dt; if (z.dashWarn <= 0) { z.dashWarn = 0; z.dashT = 1.6; z.dashCd = z.enraged ? 6 : 8; shake(0.4); } }
          const hpPart = z.hp / z.maxHp;
          z.sacks = z.sacks || 0;
          if ((z.sacks === 0 && hpPart < 0.66) || (z.sacks === 1 && hpPart < 0.33)) {
            z.sacks++;
            for (let i = 0; i < 4; i++) spawnZombie('mini', Math.max(0, z.d - rnd(10, 60)), { off: rnd(-16, 16) });
            for (let i = 0; i < 2; i++) spawnZombie('runner', Math.max(0, z.d - rnd(10, 60)));
            G.fx.push({ k: 'ring', x: z.x, y: z.y, r0: 20, r1: 140, col: '160;100;60', w: 6, t: 0, life: 0.6 });
            banner('KRAMPUS OPENS HIS SACK!', 'Naughty zombies jump out!', '255;120;80', 1.6);
            snd(SFX.boomBig, 80, 0.6, 0); shake(0.5);
          }
        }
        if (def.boss !== 3 && z.shockT <= 0) {
          z.shockT = z.enraged ? 7 : 10;
          let n = 0;
          for (const t of G.towers) if (dist(z.x, z.y, t.x, t.y) < 220) { t.stunT = 2.2; n++; }
          G.fx.push({ k: 'ring', x: z.x, y: z.y, r0: 20, r1: 220, col: '120;200;255', w: 8, t: 0, life: 0.6 });
          shake(0.5);
          snd(SFX.boomLow, 90, 0.5, 0);
          if (n) msg('SHOCKWAVE! ' + n + ' towers stunned!', '140;210;255', 2);
        }
      }
      if (z.dashT > 0) z.dashT -= dt;
      const sp = zombieSpeed(z);
      z.d += sp * dt;
      if (z.d >= P.len) { leak(z); continue; }
      const p = pathPos(z.d, z.off);
      z.x = p.x; z.y = p.y; z.ang = turn(z.ang, p.a, 400 * dt);
      z.wob += dt * (5 + sp * 0.06);
      if (z.freezeT > 0) continue;
      if (def.bite > 0) {
        z.biteT -= dt;
        if (z.biteT <= 0) {
          const t = nearestTower(z.x, z.y, 92 + 14 * def.scale);
          if (t) {
            z.biteT = 0.5;
            damageTower(t, def.bite * 0.5 * MODE.bite);
            snd(SFX.hit, 18, 0.6, 0.3);
          } else z.biteT = 0.15;
        }
      }
      if (def.spit) {
        z.spitT -= dt;
        if (z.spitT <= 0) {
          const t = nearestTower(z.x, z.y, 240);
          if (t) {
            z.spitT = 2.4;
            G.projs.push({ k: 'spit', x: z.x, y: z.y - 8, tower: t, tx: t.x, ty: t.y, spd: 330, dmg: 16 * MODE.bite, life: 2 });
            snd(SFX.click, 30, 0.6, 0.2);
          } else z.spitT = 0.3;
        }
      }
      if (def.boom && nearestTower(z.x, z.y, 62)) killZombie(z, null, true);
    }
    G.zombies = G.zombies.filter((z) => z.alive);
  }

  // ------------------------------------------------------------------
  //  PROJECTILES, EFFECTS, PARTICLES
  // ------------------------------------------------------------------
  function updateProjs(dt) {
    for (const p of G.projs) {
      p.dead = false;
      if (p.k === 'snow') {
        p.t += dt;
        const u = Math.min(1, p.t / p.dur);
        p.gx = p.tx; p.gy = p.ty;   // the shadow waits where it will land
        (p.hist = p.hist || []).push([p.x, p.y]); if (p.hist.length > 5) p.hist.shift();
        const e = u * (0.35 + 0.65 * u); p.x = lerp(p.sx, p.tx, e); p.y = lerp(p.sy, p.ty, e);   // falls faster and faster
        if (Math.random() < 0.7) burst(p.x + rnd(-4, 4), p.y + rnd(-4, 4), 1, '240;248;255', 20, rnd(2, 3.5), 0.45, 0.5);   // snow dust falling off
        if (u >= 1) {
          p.dead = true;
          fxRing(p.tx, p.ty, 6, 34, '215;235;255', 3, 0.3);
          if (G.fx.length < 220) G.fx.push({ k: 'splat', x: p.tx, y: p.ty, t: 0, life: 0.5, a: Array.from({ length: 8 }, (_, i) => i * 0.785 + rnd(-0.3, 0.3)), r: Array.from({ length: 8 }, () => rnd(12, 22)) });
          burst(p.tx, p.ty - 8, 12, '255;255;255', 190, 4, 0.6, 1.2); fxPuff(p.tx, p.ty - 6, 12, '245;250;255', 0.5);
          if (G.stains.length > 70) G.stains.shift();
          G.stains.push({ x: p.tx, y: p.ty + 4, w: 30, h: 13, col: '240;248;255', life: 2.5 });
          snd(SFX.hit, 40, 1.9, 0.05);
          for (const z of zombiesNear(p.tx, p.ty, 26)) {
            z.slow = Math.max(z.slowT > 0 ? z.slow : 0, z.def.boss ? 0.05 : 0.12); z.slowT = Math.max(z.slowT, 0.5);
            if (!z.def.boss) z.d = Math.max(0, z.d - 2);   // tiny knock-back
            z.snowHitT = 0.12;
            hurtZombie(z, 1 + 0.4 * G.wave, {});
          }
        }
      } else if (p.k === 'shell') {
        p.t += dt;
        if (p.t < 0) { p.x = p.sx; p.y = p.sy; p.gx = p.sx; p.gy = p.sy; continue; }
        const u = Math.min(1, p.t / p.dur);
        p.gx = lerp(p.sx, p.tx, u); p.gy = lerp(p.sy, p.ty, u);
        p.x = p.gx; p.y = p.gy - Math.sin(u * Math.PI) * (p.mini ? 30 : 80);
        p.trailT = (p.trailT || 0) - dt; if (p.trailT <= 0) { p.trailT = 0.05; fxPuff(p.x, p.y, 5, '190;190;190', 0.5); }
        if (u >= 1) {
          p.dead = true;
          G.fx.push({ k: 'boom', x: p.tx, y: p.ty, r: p.splash, t: 0, life: 0.4 });
          fxRing(p.tx, p.ty, p.splash * 0.5, p.splash * 1.5, '255;220;160', 3, 0.35);
          fxPuff(p.tx, p.ty, p.splash * 0.4, '120;120;120', 0.9);
          if (G.stains.length > 70) G.stains.shift();
          G.stains.push({ x: p.tx, y: p.ty + 4, w: p.splash * 0.9, h: p.splash * 0.45, col: '45;35;30', life: 6 });
          burst(p.tx, p.ty, 14, '255;180;80', 200, 4, 0.5);
          burst(p.tx, p.ty - 6, p.mini ? 4 : 9, '245;250;255', 170, 4, 0.7, 1.3);   // snow thrown up by the blast
          burst(p.tx, p.ty, 6, '90;90;90', 70, 7, 0.9, 1);
          snd(SFX.boom, p.mini ? 25 : 45, p.mini ? 1.6 : 1.1, 0.12);
          if (!p.mini) shake(0.12);
          const iceBomb = p.src && hasCombo(p.src, 'ICE BOMB');
          if (iceBomb) fxRing(p.tx, p.ty, p.splash * 0.3, p.splash, '200;245;255', 3, 0.35);
          for (const z of G.zombies) {
            if (!z.alive || z.phased) continue;
            const d = dist(p.tx, p.ty, z.x, z.y);
            if (d < p.splash + 10 * z.def.scale) {
              if (iceBomb) { z.slow = Math.max(z.slowT > 0 ? z.slow : 0, z.def.boss ? 0.15 : 0.3); z.slowT = Math.max(z.slowT, 1.2); }
              hurtZombie(z, p.dmg * (1 - 0.5 * d / (p.splash + 20)), { src: p.src, crit: false });
            }
          }
          if (p.cluster) {
            // CLUSTER BOMB: the shell splits into 3 small bombs around it
            for (let i = 0; i < 3; i++) {
              const a = i * 2.094 + rnd(-0.3, 0.3), r = p.splash * 0.75;
              G.projs.push({ k: 'shell', spr: null, x: p.tx, y: p.ty, sx: p.tx, sy: p.ty, tx: p.tx + Math.cos(a) * r, ty: p.ty + Math.sin(a) * r * 0.8,
                t: 0, dur: 0.28, dmg: p.dmg * 0.45, splash: p.splash * 0.55, src: p.src, mini: true });
            }
            floatText(p.tx, p.ty - 40, 'CLUSTER!', '255;170;80', 16, 0.8);
          }
        }
      } else if (p.k === 'spit') {
        const dx = p.tx - p.x, dy = p.ty - p.y, d = Math.hypot(dx, dy), step = p.spd * dt;
        p.life -= dt;
        if (d <= step + 8) {
          p.dead = true;
          if (G.towers.includes(p.tower)) damageTower(p.tower, p.dmg);
          burst(p.tx, p.ty, 10, '170;255;60', 120, 4, 0.5);
        } else { p.x += dx / d * step; p.y += dy / d * step; }
        if (p.life <= 0) p.dead = true;
      } else {
        const z = p.tgt;
        if (z && z.alive && !z.phased) { p.tx = z.x; p.ty = z.y; } else p.tgt = null;
        const dx = p.tx - p.x, dy = p.ty - p.y, d = Math.hypot(dx, dy), step = p.spd * dt;
        p.ang = Math.atan2(dy, dx) * 180 / Math.PI;
        if (p.k === 'shard' && Math.random() < 0.25) burst(p.x, p.y, 1, '220;250;255', 20, 2, 0.4);
        p.life -= dt;
        if (d <= step + 6) {
          p.dead = true;
          if (p.tgt) {
            if (p.k === 'shard') {
              p.tgt.slow = Math.max(p.tgt.slowT > 0 ? p.tgt.slow : 0, p.slow * (p.tgt.def.boss ? 0.5 : 1)); p.tgt.slowT = 1.8;
              burst(p.tx, p.ty, 5, '170;240;255', 90, 3, 0.4);
            } else burst(p.tx, p.ty, 3, '255;240;180', 80, 2, 0.25);
            if (p.k === 'shard') fxShards(p.tx, p.ty, 5, '200;245;255', 10, 0.3);
            if (p.crit) { fxStar(p.tx, p.ty - 10, 16, '255;225;60', 0.4); }
            hurtZombie(p.tgt, p.dmg, { src: p.src, crit: p.crit });
          }
        } else { p.x += dx / d * step; p.y += dy / d * step; }
        if (p.life <= 0) p.dead = true;
      }
      if (p.dead) del(p.spr);
    }
    G.projs = G.projs.filter((p) => !p.dead);
  }

  function updateFx(dt) {
    for (const f of G.fx) f.t += dt;
    G.fx = G.fx.filter((f) => f.t < f.life);
    for (const p of G.parts) {
      p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt;
      p.vx *= 1 - 3 * dt; p.vy = p.vy * (1 - 3 * dt) + p.grav * 300 * dt;
    }
    G.parts = G.parts.filter((p) => p.t < p.life);
    for (const s of G.stains) s.life -= dt;
    G.stains = G.stains.filter((s) => s.life > 0);
    for (const f of G.floats) { f.t += dt; f.y -= 40 * dt * (1 - f.t / f.life); }
    G.floats = G.floats.filter((f) => f.t < f.life);
    // Airstrikes
    for (const s of G.strikes) {
      s.t -= dt;
      if (s.t <= 0) {
        s.done = true;
        const dmg = 260 * waveHp(Math.max(1, G.wave)) * 0.6;
        G.fx.push({ k: 'boom', x: s.x, y: s.y, r: 150, t: 0, life: 0.8, col: '255;120;40' });
        burst(s.x, s.y, 50, '255;160;60', 420, 6, 0.9);
        burst(s.x, s.y, 20, '60;60;60', 160, 10, 1.4, 1);
        shake(1); G.hurtFlash = Math.max(G.hurtFlash, 0.25);
        snd(SFX.boomBig, 100, 0.9, 0);
        for (const z of G.zombies) if (z.alive && dist(s.x, s.y, z.x, z.y) < 150 + 10 * z.def.scale) hurtZombie(z, dmg, {});
        G.stains.push({ x: s.x, y: s.y, w: 160, h: 70, col: '30;25;20', life: 30 });
      }
    }
    G.strikes = G.strikes.filter((s) => !s.done);
  }

  // ------------------------------------------------------------------
  //  WAVES
  // ------------------------------------------------------------------
  const totalWaves = MODE.waves.length;
  const maxW = () => (G.endless ? 9999 : totalWaves);
  // ENDLESS MODE waves: the last wave keeps growing, with a boss every 3rd wave
  function waveDef(w) {
    if (w <= totalWaves) return MODE.waves[w - 1];
    const k = w - totalWaves;
    const def = MODE.waves[totalWaves - 1].filter(([ty]) => !ZOMBIES[ty].boss).map(([ty, n]) => [ty, Math.round(n * (1 + 0.15 * k))]);
    if (k % 3 === 0) def.push([k % 6 === 0 ? (HARD ? 'krampus' : 'boss') : 'miniboss', 1]);
    return def;
  }
  function startWave(manual) {
    if (G.wave >= maxW() || G.state === 'won' || G.state === 'lost') return;
    if (manual) {
      let bonus = 0;
      if (MODE.countdown && G.countdownOn && G.wave > 0) bonus = Math.ceil(G.cd * 0.25);
      else if (!MODE.countdown && G.zombies.length > 0) bonus = 3;
      if (bonus > 0) { addGold(bonus); msg('EARLY CALL BONUS +' + bonus + ' gold!', '255;220;80'); }
    }
    G.wave++;
    G.countdownOn = false; G.lastTick = 99;
    const def = waveDef(G.wave);
    const list = [], bosses = [];
    def.forEach(([type, n0]) => { const n = ZOMBIES[type].boss ? n0 : Math.round(n0 * MODE.countMul); for (let i = 0; i < n; i++) (ZOMBIES[type].boss ? bosses : list).push(type); });
    // RANDOM CHRISTMAS EVENT (not on boss waves, not with a blood moon, never the final wave)
    G.event = null;
    const finalW = !G.endless && G.wave === totalWaves;
    if (!finalW && !bosses.length && G.wave >= (HARD ? 3 : 2) && Math.random() < EVENT_CHANCE) { const good = Math.random() < 0.5; G.event = pick(EVENTS.filter((e) => e.good === good)).id; }
    if (G.event === 'cocoa') for (const t of G.towers) { t.hp = t.maxHp; burst(t.x, t.y, 6, '255;200;140', 60, 3, 0.6, -0.5); }
    if (G.event === 'naughty') { const extra = Math.round(list.length * 0.4); for (let i = 0; i < extra; i++) list.push(pick(list)); }
    for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const tmp = list[i]; list[i] = list[j]; list[j] = tmp; }
    bosses.forEach((b, i) => list.splice(Math.floor(list.length * (0.35 + 0.25 * i)), 0, b));
    const gap = Math.max(0.32, 0.95 - G.wave * 0.045) * MODE.gap;
    list.forEach((type) => G.queue.push({ type, gap: ZOMBIES[type].boss ? 2.5 : gap * rnd(0.7, 1.3) }));
    G.spawnT = Math.min(G.spawnT, 0) + 1.2;
    G.state = 'wave';
    G.bloodMoon = !G.event && MODE.bloodMoon && G.wave >= 3 && Math.random() < 0.35;
    G.hordeAt = MODE.horde && G.wave >= 3 && Math.random() < 0.4 ? list.length * gap * rnd(0.4, 0.7) : 0;
    const last = !G.endless && G.wave === totalWaves;
    if (G.bloodMoon) {
      banner('BLOOD MOON', 'Wave ' + G.wave + ': zombies are faster and stronger... x1.5 gold!', '255;50;50', 2.8);
      snd(SFX.boomBig, 90, 0.45, 0); G.darkFlash = 1; shake(0.5);
    } else banner(last ? 'FINAL WAVE' : (G.endless ? 'ENDLESS WAVE ' : 'WAVE ') + G.wave, last ? 'Survive this and you win!' : (HARD ? 'They are coming...' : 'Here they come!'), last ? '255;90;90' : '255;255;255', 2);
    if (G.event) { const ev = EVENTS.find((e) => e.id === G.event); banner(ev.name, ev.sub, ev.col, 2.4); if (ev.good) snd(SFX.fanfare, 45, 1.25, 0); else { snd(SFX.boomLow, 70, 0.7, 0); shake(0.2); } }
    snd(SFX.click, 90, 1, 0);
  }
  // Pressing NEXT WAVE: give the early bonus now, then a loud 3-2-1 so everyone knows it's coming
  function callWave() {
    if (!canCallWave()) return;
    let bonus = 0;
    if (MODE.countdown && G.countdownOn && G.wave > 0) bonus = Math.ceil(Math.max(0, G.cd - 3) * 0.25);
    else if (!MODE.countdown && G.zombies.length > 0) bonus = 3;
    if (bonus > 0) { addGold(bonus); msg('EARLY CALL BONUS +' + bonus + ' gold!', '255;220;80'); }
    G.launch = 3; G.launchTick = 4; G.countdownOn = false;
    G.sel = null;
    snd(SFX.boomLow, 90, 0.6, 0); snd(SFX.fanfare, 60, 0.55, 0);
    shake(0.25); G.waveFlash = 1;
  }
  function horde() {
    const n = 6 + Math.floor(G.wave / 2);
    for (let i = 0; i < n; i++) G.queue.unshift({ type: 'runner', gap: 0.22 });
    G.spawnT = Math.min(G.spawnT, 0.4);
    banner('!! HORDE !!', 'A pack of runners is rushing in!', '255;120;40', 1.8);
    shake(0.4); snd(SFX.boomLow, 100, 0.55, 0);
  }
  function waveCleared() {
    G.state = 'prep';
    G.bloodMoon = false;
    const bonus = (8 + Math.round(G.wave * 1.5)) * (G.event === 'naughty' ? 2 : 1), interest = Math.min(MODE.interestCap, Math.floor(G.gold * 0.05));
    G.event = null;
    addGold(bonus + interest);
    G.score += 100 * G.wave;
    if (G.endless && G.wave > G.bestEndless) { G.bestEndless = G.wave; saveNum('endless_' + MODE.name, G.wave); }
    if (!G.endless && G.wave >= totalWaves) { win(); return; }
    banner('WAVE ' + G.wave + ' CLEAR!', '+' + bonus + ' gold   +' + interest + ' interest', '140;255;140', 2);
    snd(SFX.ok, 90, 1, 0);
    if (MODE.rainWaves.includes(G.wave)) startRain();
    else if (MODE.whackWaves.includes(G.wave)) startWhack();
    else if (!MODE.countdown) msg('Build, upgrade, shop... then press NEXT WAVE (Space)', '220;220;220', 5);
    if (MODE.countdown && !G.countdownOn) { G.countdownOn = true; G.cd = countdownLen(); }
  }
  // Hard mode time between waves (seconds). Bigger numbers = more time.
  const FIRST_WAVE_TIME = 90;
  const countdownLen = () => Math.max(45, 60 - G.wave * 1.5);
  function waveLogic(dt) {
    if (G.tipQ && G.tipQ.length && (!G.msg || G.real - G.msg.t > 3.5)) { const q = G.tipQ.shift(); msg(q[0], q[1], 5); }
    // snowball magazine: 5 snowballs, 1 comes back every 1.3s
    if (G.snowCd > 0) G.snowCd -= dt;
    if (G.bellT > 0) G.bellT -= dt;
    if (G.state === 'wave' && G.wave >= 1) G.bell = Math.min(BELL_CD, G.bell + dt);
    if (bellReady() && !G.bellTold) { G.bellTold = true; floatText(Math.max(TREE.x, 90), TREE.y - 120, 'RING ME!', '255;225;100', 18, 2.2);
      if (!G.bellTip) { G.bellTip = true; msg('The tree is glowing! Click the Christmas tree to ring the bell: towers shoot faster!', '255;225;100', 6); } }
    for (const g of G.gifts) { g.t += dt; if (g.t > GIFT_LIFE) { g.done = true; fxPuff(g.x, g.y, 12, '220;220;230', 0.6); } }
    G.gifts = G.gifts.filter((g) => !g.done);
    // one-time hint: point at a zombie so players discover snowballs
    if (G.state === 'wave' && !G.snowTip && !loadNum('tipSnow', 0)) {
      G.snowTipT = (G.snowTipT || 0) + dt;
      const z = G.zombies.find((o) => o.alive && !o.phased && o.d > 120);
      if (G.snowTipT > 4 && z) { G.snowTip = true; saveNum('tipSnow', 1); msg('TIP: click on a zombie to throw a SNOWBALL at it!', '220;240;255', 6); floatText(z.x, z.y - 46, 'CLICK ME!', '255;255;255', 18, 2.5); }
    }
    if (G.state !== 'prep' && G.state !== 'wave') return;
    if (G.queue.length) {
      G.spawnT -= dt;
      while (G.queue.length && G.spawnT <= 0) {
        const e = G.queue.shift();
        spawnZombie(e.type, 0);
        G.spawnT += e.gap;
      }
    }
    if (G.launch > 0) {
      G.launch -= dt;
      const sec = Math.ceil(G.launch);
      if (sec !== G.launchTick && sec > 0) { G.launchTick = sec; snd(SFX.click, 100, 1.2, 0); snd(SFX.hit, 60, 0.5, 0); }
      if (G.launch <= 0) { G.launch = 0; startWave(false); G.waveFlash = 1; shake(0.45); snd(SFX.boomBig, 80, 0.7, 0); }
    }
    if (G.hordeAt > 0 && G.state === 'wave') { G.hordeAt -= dt; if (G.hordeAt <= 0) { G.hordeAt = 0; horde(); } }
    if (MODE.countdown && !G.countdownOn && G.state === 'wave' && !G.queue.length && G.hordeAt <= 0 && G.wave < maxW()) {
      G.countdownOn = true; G.cd = countdownLen();
    }
    if (MODE.countdown && G.countdownOn && G.wave < maxW() && !(G.launch > 0)) {
      G.cd -= dt;
      const sec = Math.ceil(G.cd);
      if (sec <= 5 && sec !== G.lastTick && sec > 0) { G.lastTick = sec; snd(SFX.click, 70, 1.4, 0); }
      if (G.cd <= 0) startWave(false);
    }
    if (G.state === 'wave' && !G.queue.length && !G.zombies.length && G.hordeAt <= 0) waveCleared();
  }
  const canCallWave = () => !(G.launch > 0) && G.wave < maxW() && G.state === 'prep' && !G.queue.length;

  // Coin rain mini-game (your bonus coin idea, now with falling coins + combo)
  function startRain() {
    G.state = 'rain'; G.rainT = 8; G.rainSpawn = 0; G.rainCombo = 0; G.build = -1; G.aim = null;
    banner(XMAS ? 'LUCKY PRESENT RAIN!' : 'LUCKY COIN RAIN!', XMAS ? 'Click the falling presents - 8 seconds!' : 'Click the falling coins - 8 seconds!', '255;220;60', 1.8);
    msg(XMAS ? 'TIP: CLICK the falling presents! Big ones = more gold. Click many in a row for a bigger CHAIN bonus!' : 'TIP: CLICK the falling coins! Big coins = more gold. Click many in a row for a bigger CHAIN bonus!', '255;230;120', 6);
    snd(SFX.fanfare, 80, 1.1, 0);
  }
  function updateRain(dt) {
    if (G.state !== 'rain') return;
    G.rainT -= dt; G.rainSpawn -= dt;
    if (G.rainSpawn <= 0 && G.rainT > 0.6) {
      G.rainSpawn = 0.2;
      const big = Math.random() < 0.08;
      G.rainCoins.push({ id: 'rc' + (G.nextId++ % 80), x: rnd(110, VW - 110), y: TOP - 30, vy: rnd(150, 260) * (big ? 0.7 : 1), ph: rnd(0, 6), big,
        val: big ? 5 + Math.floor(G.wave / 2) : 1 + Math.floor(G.wave / 4) });
    }
    for (const c of G.rainCoins) { c.y += c.vy * dt; c.ph += dt * 3; c.x += Math.sin(c.ph) * 30 * dt; if (c.y > BAR_Y + 20) c.dead = true; }
    G.rainCoins = G.rainCoins.filter((c) => !c.dead);
    if (G.rainT <= 0) {
      G.rainCoins = [];
      G.state = 'prep';
      msg((XMAS ? 'Present rain over! Best chain: ' : 'Coin rain over! Best chain: ') + G.rainCombo + (MODE.countdown ? '' : '   Press NEXT WAVE when ready'), '255;220;100', 4);
      snd(SFX.ok, 80, 1, 0);
    }
  }
  function collectCoin(c) {
    c.dead = true; G.rainCombo++;
    const val = c.val + Math.floor(G.rainCombo / 15);
    addGold(val, c.x, c.y);
    floatText(c.x, c.y - 20, '+' + val, c.big ? '255;240;120' : '255;220;60', c.big ? 26 : 18, 0.8);
    burst(c.x, c.y, c.big ? 20 : 8, '255;220;80', 160, 3, 0.4);
    snd(SFX.coins, 80, 1 + Math.min(G.rainCombo, 20) * 0.03, 0.03);
  }

  // WHACK-A-ZOMBIE mini game (Hard mode): click zombies popping out of holes, NOT the bombs!
  function startWhack() {
    G.state = 'whack'; G.whackT = 11.5; G.whackSpawn = 1.6; G.whackHits = 0; G.whackCombo = 0; G.build = -1; G.aim = null; G.sel = null;
    G.holes = [];
    for (let tries = 0; tries < 400 && G.holes.length < 9; tries++) {
      const x = rnd(90, VW - 90), y = rnd(TOP + 80, BAR_Y - 60);
      if (distToPath(x, y) < 60) continue;
      if (G.towers.some((t) => dist(x, y, t.x, t.y) < 60)) continue;
      if (G.holes.some((h) => dist(x, y, h.x, h.y) < 120)) continue;
      G.holes.push({ x, y, pop: null });
    }
    banner('WHACK-A-ZOMBIE!', 'Click the zombies - NOT the bombs! 10 seconds!', '255;140;60', 1.5);
    msg('TIP: zombies = gold, GOLDEN zombies = lots of gold, BOMBS = you LOSE gold!', '255;200;140', 6);
    snd(SFX.fanfare, 80, 0.9, 0);
  }
  function updateWhack(dt) {
    if (G.state !== 'whack') return;
    G.whackT -= dt; G.whackSpawn -= dt;
    const speed = 1 + Math.max(0, 10 - G.whackT) * 0.06;
    if (G.whackSpawn <= 0 && G.whackT > 0.8) {
      G.whackSpawn = rnd(0.3, 0.55) / speed;
      const free = G.holes.filter((h) => !h.pop);
      if (free.length && G.holes.filter((h) => h.pop).length < 4) {
        const h = pick(free), r = Math.random();
        h.pop = { kind: r < 0.1 ? 'gold' : r < 0.32 ? 'bomb' : 'zombie', t: 0, life: rnd(0.9, 1.3) / speed, hit: false };
      }
    }
    for (const h of G.holes) if (h.pop) { h.pop.t += dt; if (h.pop.t > h.pop.life + (h.pop.hit ? 0.25 : 0)) h.pop = null; }
    if (G.whackT <= 0) {
      G.holes = []; G.state = 'prep';
      msg('Whack-a-Zombie over! You whacked ' + G.whackHits + ' zombies!', '255;200;140', 4);
      snd(SFX.ok, 80, 1, 0);
    }
  }
  function whackClick() {
    for (const h of G.holes) {
      const p = h.pop;
      if (!p || p.hit) continue;
      const up = Math.min(1, p.t / 0.15);
      if (dist(G.mx, G.my, h.x, h.y - 18 * up) > 38) continue;
      p.hit = true; p.t = Math.max(p.t, p.life - 0.05);
      G.fx.push({ k: 'ring', x: h.x, y: h.y - 18, r0: 10, r1: 60, col: p.kind === 'bomb' ? '255;80;40' : '255;230;120', w: 5, t: 0, life: 0.3 });
      if (p.kind === 'bomb') {
        const lose = Math.min(G.gold, 10 + G.wave);
        G.gold -= lose; G.whackCombo = 0;
        floatText(h.x, h.y - 50, 'BOOM! -' + lose + 'g', '255;80;60', 22, 1);
        burst(h.x, h.y, 24, '255;150;50', 260, 5, 0.6); burst(h.x, h.y, 10, '60;60;60', 120, 8, 0.9, 1);
        shake(0.5); G.hurtFlash = 0.5; snd(SFX.boom, 100, 0.9, 0);
      } else {
        G.whackHits++; G.whackCombo++;
        const val = (p.kind === 'gold' ? 6 + Math.floor(G.wave / 2) : 1 + Math.floor(G.wave / 4)) + Math.floor(G.whackCombo / 8);
        addGold(val, h.x, h.y - 20);
        floatText(h.x, h.y - 50, (p.kind === 'gold' ? 'GOLDEN! +' : 'WHACK! +') + val, p.kind === 'gold' ? '255;235;90' : '255;255;255', p.kind === 'gold' ? 24 : 18, 0.8);
        burst(h.x, h.y - 18, p.kind === 'gold' ? 24 : 10, p.kind === 'gold' ? '255;220;60' : '90;160;60', 180, 4, 0.5);
        snd(SFX.hit, 90, 1.2 + Math.min(G.whackCombo, 10) * 0.05, 0); if (p.kind === 'gold') snd(SFX.coins, 90, 1, 0);
      }
      return;
    }
  }
  function drawWhack() {
    if (G.state !== 'whack') return;
    rect(UP, 0, TOP, VW, BAR_Y - TOP, '40;10;0', 0.25);
    for (const h of G.holes) {
      ellipse(UP, h.x, h.y + 4, 84, 30, '30;20;10', 1);
      ellipse(UP, h.x, h.y, 76, 24, '0;0;0', 0.9);
      const p = h.pop;
      if (!p) continue;
      const up = p.hit ? Math.max(0, 1 - (p.t - p.life + 0.05) / 0.2) : Math.min(1, p.t / 0.15) * Math.min(1, (p.life - p.t) / 0.15 + 0.2);
      const y = h.y - 18 * up;
      if (p.kind === 'bomb') {
        circle(UP, h.x, y, 22 * up, '25;25;30', 1); circle(UP, h.x - 7 * up, y - 7 * up, 6 * up, '120;120;130', 0.8);
        line(UP, h.x + 10 * up, y - 18 * up, h.x + 18 * up, y - 30 * up, '160;120;80', 1, 3);
        circle(UP, h.x + 19 * up, y - 32 * up, (5 + 3 * Math.sin(G.real * 30)) * up, '255;200;60', 1);
      } else {
        spr('wh' + G.holes.indexOf(h), 'Zombie', h.x, y, { scale: 1.25 * Math.max(0.05, up), angle: -90 + Math.sin(G.real * 20) * 8,
          tint: p.hit ? '255;120;120' : p.kind === 'gold' ? '255;215;60' : '255;255;255', z: 66 });
        if (p.kind === 'gold') ring(UP, h.x, y, 34, '255;230;100', 0.6 + 0.4 * Math.sin(G.real * 12), 3);
      }
    }
    rrect(UP, 440, TOP + 50, 400, 30, 8, '60;20;0', 0.85, '255;140;60', 1, 2);
    rect(UP, 446, TOP + 72, 388 * clamp(G.whackT / 11.5, 0, 1), 4, '255;140;60', 1);
    txt('whT', 'WHACK-A-ZOMBIE  ' + Math.ceil(Math.max(0, G.whackT)) + 's   whacked ' + G.whackHits, 640, TOP + 61, { size: 14, align: 'center', mid: true, color: '255;210;160', z: 130 });
  }

  // ------------------------------------------------------------------
  //  WIN / LOSE
  // ------------------------------------------------------------------
  function finish() {
    if (G.score > G.best) { G.best = G.score; saveNum('best_' + MODE.name, G.best); G.newBest = true; }
    G.build = -1; G.aim = null; G.sel = null; G.shopOpen = false; G.endT = G.real;
    music(false);
  }
  function win() {
    G.score += G.lives * 300;
    G.state = 'won'; G.endState = 0;
    finish();
    saveNum('hardUnlocked', 1);
    snd(SFX.fanfare, 100, 1, 0);
    G.banners = []; G.msg = null;
    G.fw = []; G.fwT = 0.3; G.sleighGifts = []; G.groundGifts = []; G.hoT = 0; G.endMusic = false; G.tick = 0;
    const st = G.lives >= G.maxLives ? 3 : G.lives >= Math.ceil(G.maxLives / 2) ? 2 : 1;
    G.stars = st;
  }
  // ENDLESS MODE: keep the same towers and gold, and keep fighting bigger waves after the win
  function startEndless() {
    G.endless = true; G.state = 'prep'; G.endState = 0;
    G.banners = []; G.msg = null; G.fw = []; G.sleighGifts = []; G.groundGifts = []; G.boss = null; G.paused = false;
    snd(SFX.click, 90, 1, 0); snd(SFX.boomLow, 80, 0.6, 0);
    music(true);
    banner('ENDLESS MODE', 'How long can you survive?' + (G.bestEndless ? '  Best: wave ' + G.bestEndless : ''), '200;140;255', 2.8);
    if (MODE.countdown) { G.countdownOn = true; G.cd = countdownLen(); }
    else msg('Build, upgrade, shop... then press NEXT WAVE (Space)', '220;220;220', 5);
  }
  function lose() {
    if (G.state === 'lost') return;
    try { gdjs.__emSkipIntro = true; } catch (e) {}
    G.state = 'lost'; G.endState = 1;
    finish();
    banner(XMAS ? 'THE ZOMBIES STOLE CHRISTMAS...' : 'THE ZOMBIES GOT IN...', 'You reached wave ' + G.wave, '255;70;70', 1.6);
    snd(SFX.boomBig, 100, 0.6, 0); shake(1.2); G.darkFlash = 1;
  }

  // ------------------------------------------------------------------
  //  SHOP & ABILITIES
  // ------------------------------------------------------------------
  const price = (it) => it.price + (it.inc || 0) * (G.buys[it.id] || 0);
  function shopLevel(it) {
    if (it.id in G.perks) return G.perks[it.id];
    if (it.id in G.items) return G.items[it.id];
    return G.buys[it.id] || 0;
  }
  function isMaxed(it) {
    if (it.max && G.perks[it.id] >= it.max) return true;
    if (it.id === 'heart' && G.lives >= MODE.lives + 3) return true;
    return false;
  }
  function buy(it) {
    if (isMaxed(it)) { msg('Already maxed!', '255;220;100'); return; }
    const pr = price(it);
    if (G.gold < pr) { msg('Not enough gold! Need ' + pr, '255;110;110'); snd(SFX.hit, 60, 0.5, 0); return; }
    G.gold -= pr;
    G.buys[it.id] = (G.buys[it.id] || 0) + 1;
    if (it.id in G.items) G.items[it.id]++;
    else if (it.id in G.perks) G.perks[it.id]++;
    else if (it.id === 'heart') { G.lives++; G.maxLives = Math.max(G.maxLives, G.lives); }
    if (it.id === 'mystery') { mystery(); return; }
    if (it.id === 'slots' || it.id === 'dmg' || it.id === 'rate') G.towers.forEach((t) => { t.pop = 1; });
    msg('Bought ' + it.name + '!', '140;255;140', 2);
    snd(SFX.coin, 90, 1.1, 0);
  }
  function mystery() {
    // 50% GOOD, 50% BAD. Good prizes are mostly ITEMS, and gold prizes are usually smaller
    // than the price - so buying boxes again and again can't make infinite gold.
    const r = Math.random() * 100;
    G.shopFlash = 1;
    const good = (t, sub, col) => { banner(t, sub, col || '255;220;60', 1.6); snd(SFX.ok, 90, 1.2, 0); };
    const bad = (t, sub) => { banner(t, sub, '255;80;80', 1.8); snd(SFX.boomLow, 100, 0.6, 0); shake(0.35); };
    // ---- GOOD (50%) ----
    if (r < 20) { const g = Math.round(rnd(5, 14)); addGold(g); good('GOOD! MYSTERY BOX', '+' + g + ' gold'); }                       // 20%
    else if (r < 27) { G.items.airstrike++; good('GOOD! MYSTERY BOX', 'Free AIRSTRIKE!', '255;140;90'); }                            // 7%
    else if (r < 34) { G.items.freeze++; good('GOOD! MYSTERY BOX', 'Free ICE AGE!', '150;220;255'); }                                // 7%
    else if (r < 41) { G.items.repair++; good('GOOD! MYSTERY BOX', 'Free REPAIR KIT!', '140;255;140'); }                             // 7%
    else if (r < 44) { G.lives++; G.maxLives = Math.max(G.maxLives, G.lives); good('GOOD! MYSTERY BOX', '+1 HEART!', '255;100;120'); } // 3%
    else if (r < 47) { addGold(40); banner('JACKPOT!!!', '+40 gold!!!', '255;235;80', 2.2); snd(SFX.fanfare, 100, 1.2, 0); burst(640, 360, 60, '255;220;60', 400, 5, 1); } // 3%
    else if (r < 50) {                                                                                                               // 3%
      const opts = ['dmg', 'rate', 'luck'].filter((k) => G.perks[k] < SHOP.find((s2) => s2.id === k).max);
      if (opts.length) { const k = pick(opts); G.perks[k]++; good('BLESSING!', 'Free ' + SHOP.find((s2) => s2.id === k).name + '!', '200;160;255'); }
      else { G.items.airstrike++; good('GOOD! MYSTERY BOX', 'Free AIRSTRIKE!', '255;140;90'); }
    }
    // ---- BAD (50%) ----
    else if (r < 70) {                                                                                                               // 20%
      const n = 3 + Math.floor(G.wave / 2);
      for (let i = 0; i < n; i++) G.queue.unshift({ type: 'runner', gap: 0.3 });
      G.spawnT = Math.min(G.spawnT, 0.5);
      bad("BAD! IT'S A TRAP!", n + ' runners jumped out of the box!');
    } else if (r < 80) {                                                                                                             // 10%
      const lost = Math.min(G.gold, Math.max(5, Math.min(25, Math.floor(G.gold * 0.15))));
      G.gold -= lost;
      bad('BAD! THIEF!', 'A zombie thief stole ' + lost + ' gold!');
    } else if (r < 88) {                                                                                                             // 8%
      G.queue.unshift({ type: 'brute', gap: 0.8 });
      G.spawnT = Math.min(G.spawnT, 0.5);
      bad('BAD! BRUTE AMBUSH!', 'A brute came out of the box!');
    } else if (r < 94) {                                                                                                             // 6%
      for (let i = 0; i < 2; i++) G.queue.unshift({ type: 'ghost', gap: 0.5 });
      G.spawnT = Math.min(G.spawnT, 0.5);
      bad('BAD! SPOOKY!', '2 ghosts flew out of the box!');
    } else {                                                                                                                         // 6%
      G.curseT = 12;
      bad('BAD! CURSED BOX!', 'Your towers are 30% weaker for 12 seconds!');
    }
  }
  function useAbility(id) {
    if (G.state === 'won' || G.state === 'lost' || G.state === 'rain' || G.state === 'whack') return;
    if (G.items[id] <= 0) { msg('You have none! Buy it in the SHOP (B)', '255;180;120'); snd(SFX.hit, 50, 0.5, 0); return; }
    if (id === 'airstrike') { G.aim = G.aim === 'airstrike' ? null : 'airstrike'; G.build = -1; G.sel = null; if (G.aim) msg('Click on the map to drop the bomb! (Right-click to cancel)', '255;160;120', 3); return; }
    G.items[id]--;
    if (id === 'freeze') {
      for (const z of G.zombies) { z.freezeT = z.def.boss ? 1.5 : 3.2; burst(z.x, z.y, 5, '190;240;255', 90, 3, 0.6); }
      G.iceFlash = 1;
      banner('ICE AGE!', 'All zombies are frozen!', '160;230;255', 1.2);
      snd(SFX.ok, 100, 0.5, 0); snd(SFX.boomLow, 60, 1.8, 0);
    } else if (id === 'repair') {
      for (const t of G.towers) { t.hp = t.maxHp; t.stunT = 0; burst(t.x, t.y, 10, '120;255;140', 120, 3, 0.6); }
      msg('All towers repaired!', '140;255;140');
      snd(SFX.ok, 100, 1.3, 0);
    }
  }


  // ------------------------------------------------------------------
  //  HOW TO PLAY menu (H key or ? button)
  // ------------------------------------------------------------------
  const HELP = [
    { title: 'THE GOAL', art: 'goal', body:
      'Zombies walk along the road to steal the CHRISTMAS PRESENTS!\n' +
      'Every zombie that reaches the Christmas tree steals a present\n(= one of your HEARTS).\n' +
      'Lose all hearts = GAME OVER.\n\n' +
      'Build towers next to the road to stop them.\n' +
      'Survive every wave to win!\n\n' +
      'NORMAL: ' + MODES.normal.waves.length + ' waves, ' + MODES.normal.lives + ' hearts.\n' +
      'HARD: ' + MODES.hard.waves.length + ' waves, ' + MODES.hard.lives + ' hearts. (unlocked by winning Normal)' },
    { title: 'BUILDING TOWERS', art: 'build', body:
      '1. Click a tower at the bottom (or press keys 1-6).\n' +
      '2. Click on the grass to build it. GREEN = OK, RED = not OK.\n' +
      '   (You can\'t build on the road or too close to other towers.)\n' +
      '3. Right-click or ESC to stop building.\n\n' +
      'Click a tower you built to open its panel:\n' +
      '   UPGRADE (U)  -  make it stronger (see "Risky upgrades")\n' +
      '   REPAIR (R)   -  zombies bite towers! Fix them with gold\n' +
      '   SELL (X)     -  get some gold back\n' +
      '   TARGET (T)   -  who to shoot: FIRST, LAST, STRONG, CLOSE\n\n' +
      'You can have 6 towers (buy BIGGER BASE in the shop for more).' },
    { title: 'THE 6 TOWERS', art: 'towers', body:
      'GUNNER (10g) - cheap and fast. Good everywhere.\n\n' +
      'SNIPER (25g) - shoots very far, big damage.\n      Goes through ARMOR. Shoots the strongest zombie.\n\n' +
      'FROST (20g) - weak, but SLOWS zombies down.\n\n' +
      'CANNON (35g) - explosion hits a whole group.\n\n' +
      'TESLA (45g) - lightning jumps between zombies. Upgrades = more jumps.\n      Lv3+: SHOCK slows. Lv5: every 4th shot is a STORM!\n      The ONLY tower that can hit invisible GHOSTS!\n\n' +
      'GOLD MINE (35g) - doesn\'t shoot. Makes gold by itself.\n      UPGRADE it: 2g -> 8g, and faster. Lv3+: JACKPOT x3!\n      Max 3. LOCKED until wave 1 starts.' },
    { title: 'THE ZOMBIES', art: 'zombies', body:
      'WALKER - normal zombie.\n' +
      'RUNNER - fast but weak.\n' +
      'BRUTE - slow, very strong, smashes towers.\n' +
      'ARMORED - small hits do almost nothing. Use SNIPER/CANNON.\n' +
      'HEALER - heals zombies near it. KILL IT FIRST!\n' +
      'SPITTER - shoots acid at your towers from far away.\n' +
      'BOOMER - explodes near towers. Kill it inside a crowd!\n' +
      'SPLITTER - breaks into 3 mini zombies when it dies.\n' +
      'GHOST - turns invisible. Only TESLA can hit it then.\n' +
      'LEAPER - jumps forward! Frozen or slowed leapers can\'t jump.\n' +
      'GUARD - blue circle: zombies inside take 20% less damage.\n' +
      'THIEF - sprints when hit, steals GOLD if it gets through.\n\n' +
      'BOSSES: BIG MASK, THE MASK KING, and in HARD: KRAMPUS!\n' +
      'They stun towers, call zombies, get ANGRY at half health.' },
    { title: 'RISKY UPGRADES', art: 'upgrade', body:
      'Towers go from Lv1 to Lv5. Each upgrade has a CHANCE.\n' +
      'The % is shown on the UPGRADE button.\n\n' +
      'SUCCESS - the tower goes up 1 level and is fully repaired.\n' +
      'GREAT SUCCESS (rare!) - up 2 levels at once!\n' +
      'FAILED - you lose the gold, the level stays the same.\n\n' +
      'HARD MODE is scarier: a failed upgrade at Lv3+ goes DOWN 1 level,\n' +
      'and Lv4 to Lv5 can even BREAK the tower!\n\n' +
      'SHIELD SCROLL (shop) saves your tower from a bad fail.\n' +
      'LUCKY CHARM (shop) gives +8% chance.' },
    { title: 'Lv5 POWERS & COMBOS', art: 'towers', body:
      'Every tower gets a special POWER at Lv5:\n' +
      '  GUNNER - BULLET STORM: every 5th shot hits 2 more zombies.\n' +
      '  SNIPER - HEADSHOT: sometimes knocks a zombie out at once (boss = x3).\n' +
      '  FROST - DEEP FREEZE: every 6th shot freezes a group.\n' +
      '  CANNON - CLUSTER BOMB: every 4th shell splits into 3 bombs.\n' +
      '  TESLA - STORM: every 4th shot is a huge lightning storm.\n' +
      '  GOLD MINE - GOLD RUSH: a jackpot every 4th payout.\n\n' +
      'TOWER COMBOS - build these close together (a line joins them):\n' +
      '  FROST + TESLA = SHATTER (Tesla +30% on slowed zombies)\n' +
      '  GUNNER + SNIPER = SPOTTER (both +10% damage)\n' +
      '  CANNON + FROST = ICE BOMB (blasts slow zombies)' },
    { title: 'YOUR MOVES & ULTIMATES', art: 'towers', body:
      'SNOWBALL - click a zombie! Click FAST = throw FAST. Small damage,\n' +
      '   but it adds up - and it pops elite SHIELDS!\n' +
      'PRESENTS - zombies sometimes drop a gift. Click it fast: gold or an item!\n' +
      'CHRISTMAS BELL - when the TREE glows gold, click it:\n' +
      '   all towers shoot 30% faster for 5s. (Charges up during waves.)\n\n' +
      'ULTIMATE - a Lv5 tower glows gold when charged. Click it + ULTIMATE (U):\n' +
      '  GUNNER LEAD RAIN   SNIPER RAILGUN   FROST ABSOLUTE ZERO\n' +
      '  CANNON CARPET BOMB   TESLA THUNDERDOME   MINE GOLDEN HOUR\n\n' +
      'ZOMBIES UPGRADE TOO! ELITE (gold ring) and LEGEND (red ring) zombies\n' +
      'get one trait: SHIELD bubble, REGEN sparkles or SWIFT trail.' },
    { title: 'EVENTS & ENDLESS', art: 'gold', body:
      'Sometimes a wave gets a CHRISTMAS EVENT (look top-left).\n' +
      'Half are GOOD, half are BAD:\n' +
      '  GOOD: BLIZZARD (zombies slower)  CHRISTMAS MIRACLE (+30% gold)\n' +
      '        ELF HELPERS (faster towers)  HOT COCOA (repair + harder hits)\n' +
      '  BAD:  NAUGHTY LIST (more zombies, 2x bonus)  THICK FOG (less range)\n' +
      '        ICY ROAD (faster zombies)  GRINCH\'S CURSE (+20% zombie HP)\n' +
      'No events on boss waves or the final wave.\n\n' +
      'ENDLESS MODE - after you win, press ENDLESS MODE.\n' +
      'Keep your towers and fight bigger and bigger waves,\n' +
      'with a boss every 3 waves. How far can you go?' },
    { title: 'GETTING GOLD', art: 'gold', body:
      'KILLS - every zombie gives gold.\n\n' +
      'COMBO - kill zombies quickly one after another.\n' +
      '   At COMBO x10 and more, every kill gives bonus gold!\n\n' +
      'WAVE CLEAR - bonus gold + 5% INTEREST on the gold you saved.\n' +
      '   (saving gold is sometimes smart!)\n\n' +
      'EARLY CALL (Hard) - press NEXT WAVE before the countdown\n' +
      '   ends for bonus gold.\n\n' +
      'GOLD MINE - makes gold by itself every 8 seconds.' },
    { title: 'LUCKY PRESENT RAIN', art: 'rain', body:
      'After some waves, the LUCKY PRESENT RAIN starts!\n\n' +
      'For 8 seconds, presents fall from the sky.\n' +
      'CLICK them as fast as you can to collect gold.\n\n' +
      'Big presents are worth MUCH more.\n' +
      'The more coins you click in a row (your CHAIN),\n' +
      'the more each coin is worth.\n\n' +
      'You can\'t build during the present rain - just click presents!' },
    { title: 'SHOP & ABILITIES', art: 'shop', body:
      'Press B (or the SHOP button) to open the shop.\n' +
      'NORMAL: the game PAUSES while you shop.\n' +
      'HARD: the zombies DON\'T wait!\n\n' +
      'ABILITIES (bottom bar) - buy them, then use them:\n' +
      '   Q  AIRSTRIKE - click the map, a huge bomb falls there\n' +
      '   W  ICE AGE   - freezes ALL zombies for 3 seconds\n' +
      '   E  REPAIR    - fully repairs every tower\n\n' +
      'UPGRADES for all towers: SHARP AMMO (damage), TURBO RELOAD (speed),\n' +
      'LUCKY CHARM, BIGGER BASE (+1 tower), EXTRA HEART.\n' +
      'MYSTERY BOX (15g) - 50% GOOD prize, 50% BAD surprise!' },
    { title: 'HARD MODE', art: 'hard', body:
      'Win NORMAL mode to unlock HARD MODE. It is a scary night:\n\n' +
      '- It is DARK, with lightning and a heartbeat when you are in danger.\n' +
      '- Waves start BY THEMSELVES after a countdown. Be fast!\n' +
      '- BLOOD MOON: zombies get faster and stronger (but x1.5 gold).\n' +
      '- HORDE: a surprise pack of runners in the middle of a wave.\n' +
      '- Only 5 hearts. If THE MASK KING gets through, you lose!\n' +
      '- The shop does NOT pause the game.\n' +
      '- Failed upgrades can go down a level or break.\n' +
      '- MINI GAME: WHACK-A-ZOMBIE! Click zombies for gold, NOT bombs!\n\n' +
      'Good luck... you will need it.' },
    { title: 'ALL CONTROLS', art: 'keys', body:
      'MOUSE: click buttons, click grass to build, click towers to select.\n' +
      '       click a ZOMBIE = snowball, a PRESENT = collect, the glowing TREE = bell.\n' +
      'RIGHT-CLICK / ESC: cancel.\n\n' +
      '1 - 6      choose a tower to build\n' +
      'SPACE      start the next wave (3, 2, 1... GO!)\n' +
      'U R X T    upgrade (Lv5: ULTIMATE) / repair / sell / target\n' +
      'Q W E      airstrike / ice age / repair kit\n' +
      'B          shop\n' +
      'F          game speed x1 / x2 / x3\n' +
      'P          pause\n' +
      'M          music & sound on/off\n' +
      'H          this HOW TO PLAY menu' },
  ];
  function openHelp(page) { G.helpOpen = true; G.helpPage = page || 0; G.shopOpen = false; G.build = -1; G.aim = null; snd(SFX.click, 80, 1.1, 0); }
  function closeHelp() { G.helpOpen = false; if (G.wave === 0) msg(MODE.countdown ? 'The first wave starts soon... build fast!' : 'Build towers, then press NEXT WAVE (or Space) to start.', '220;255;220', 5); }
  function drawHelp() {
    const x = 120, y = 66, w = 1040, h = 548, pg = HELP[G.helpPage];
    rect(UP, 0, TOP, VW, VH - TOP, '0;0;0', 0.6);
    uiArea(0, TOP, VW, VH - TOP);
    rrect(UP, x, y, w, h, 14, '18;22;32', 0.97, '120;200;255', 1, 3);
    txt('hpTop', 'HOW TO PLAY', x + 24, y + 14, { size: 13, color: '120;200;255' });
    txt('hpT', pg.title, x + 24, y + 32, { big: true, size: 34, color: '255;220;100' });
    txt('hpB', pg.body, x + 28, y + 92, { size: 15, color: '235;235;245' });
    if (button('hpX', x + w - 56, y + 12, 42, 36, 'X', { color: '120;40;40', size: 18 })) { closeHelp(); return; }
    // illustration on the right
    const ax = x + w - 190, ay = y + 110, T = G.real;
    rrect(UP, ax - 120, ay - 20, 300, 380, 12, '28;34;48', 1);
    if (pg.art === 'goal') {
      rect(UP, ax - 100, ay + 160, 260, 40, '150;120;80', 1);
      const zx = ax - 90 + ((T * 50) % 220);
      spr('hpZ0', 'Zombie', zx, ay + 178, { scale: 0.9, z: 60 });
      for (let i = 0; i < 5; i++) spr('hpH' + i, 'HeartIcon', ax - 60 + i * 30, ay + 60, { center: true, size: 26, anim: i < 3 ? 'Full' : 'Empty', z: 60 });
      spr('hpTb', 'TowerBase', ax + 30, ay + 270, { scale: 0.5, z: 59 }); spr('hpTh', 'TowerHead1', ax + 30, ay + 270, { scale: 0.65, z: 60, angle: -90 });
    } else if (pg.art === 'build' || pg.art === 'towers') {
      TOWERS.forEach((d, i) => {
        const cx = ax - 50 + (i % 2) * 140, cy = ay + 30 + Math.floor(i / 2) * 115;
        spr('hpTB' + i, 'TowerBase', cx, cy, { scale: 0.45, tint: d.base, z: 59 });
        spr('hpTH' + i, 'TowerHead1', cx, cy, { sx: d.sx * 0.7, sy: d.sy * 0.7, tint: d.tint, z: 60, angle: d.key === 'mine' ? T * 60 : -45 + Math.sin(T * 2 + i) * 30 });
        txt('hpTN' + i, (i + 1) + ' ' + d.name, cx, cy + 44, { size: 12, align: 'center', mid: true, color: d.color, z: 110 });
      });
    } else if (pg.art === 'zombies') {
      ['walker', 'runner', 'brute', 'armored', 'healer', 'spitter', 'boomer', 'splitter', 'ghost', 'boss'].forEach((k, i) => {
        const d = ZOMBIES[k], cx = ax - 50 + (i % 2) * 140, cy = ay + 10 + Math.floor(i / 2) * 72;
        spr('hpZ' + i, 'Zombie', cx, cy, { scale: Math.min(1.2, d.scale) * 0.8, tint: d.tint, z: 60, alpha: d.ghost ? 0.5 + 0.4 * Math.sin(T * 3) : 1, angle: Math.sin(T * 6 + i) * 8 });
        txt('hpZN' + i, d.name.toUpperCase(), cx, cy + 30, { size: 11, align: 'center', mid: true, color: '220;220;230', z: 110 });
      });
    } else if (pg.art === 'upgrade') {
      for (let i = 0; i < 5; i++) circle(UP, ax - 50 + i * 30, ay + 40, 10, i < 1 + Math.floor(T % 5) ? '255;215;60' : '70;70;80', 1);
      spr('hpUb', 'TowerBase', ax + 10, ay + 150, { scale: 0.6, z: 59 }); spr('hpUh', 'TowerHead1', ax + 10, ay + 150, { scale: 0.8, z: 60, angle: -90 });
      txt('hpU1', 'SUCCESS!', ax + 10, ay + 240, { size: 18, align: 'center', mid: true, color: '120;255;120', z: 110, alpha: Math.sin(T * 2) > 0 ? 1 : 0.2 });
      txt('hpU2', 'FAILED...', ax + 10, ay + 270, { size: 18, align: 'center', mid: true, color: '255;110;110', z: 110, alpha: Math.sin(T * 2) > 0 ? 0.2 : 1 });
    } else if (pg.art === 'gold' || pg.art === 'rain') {
      for (let i = 0; i < 7; i++) {
        const cx = ax - 70 + i * 40, cy = ay + ((T * (70 + i * 13) + i * 60) % 330);
        spr('hpC' + i, 'BonusCoin', cx, cy, { center: true, size: i === 3 ? 50 : 32, z: 60 });
      }
      txt('hpCx', pg.art === 'rain' ? 'CLICK THEM!' : 'COMBO x7!', ax + 10, ay + 330, { big: true, size: 22, align: 'center', mid: true, color: '255;220;60', z: 110 });
    } else if (pg.art === 'shop') {
      ['airstrike', 'freeze', 'repair', 'dmg', 'luck', 'mystery'].forEach((id, i) => drawIcon(id, ax - 40 + (i % 2) * 110, ay + 40 + Math.floor(i / 2) * 110, 34));
    } else if (pg.art === 'hard') {
      circle(UP, ax + 10, ay + 120, 90, '120;0;0', 0.4); circle(UP, ax + 10, ay + 120, 70, '230;60;50', 1);
      spr('hpBoss', 'Zombie', ax + 10, ay + 270, { scale: 1.6, tint: ZOMBIES.boss.tint, z: 60, angle: Math.sin(T * 4) * 6 });
    } else if (pg.art === 'keys') {
      ['1-6', 'SPACE', 'U R X T', 'Q W E', 'B', 'F', 'P', 'M', 'H'].forEach((k, i) => {
        rrect(UP, ax - 70, ay + 2 + i * 38, 160, 30, 6, '60;66;90', 1, '150;150;180', 1, 2);
        txt('hpK' + i, k, ax + 10, ay + 17 + i * 38, { size: 14, align: 'center', mid: true, z: 110 });
      });
    }
    // page dots + buttons
    for (let i = 0; i < HELP.length; i++) circle(UP, 640 - (HELP.length - 1) * 9 + i * 18, y + h - 30, 5, i === G.helpPage ? '255;220;100' : '80;80;100', 1);
    if (G.helpPage > 0 && button('hpPrev', x + 20, y + h - 52, 140, 40, '< BACK', { color: '45;60;90', size: 15 })) { G.helpPage--; snd(SFX.click, 60, 1, 0); }
    const last = G.helpPage === HELP.length - 1;
    if (button('hpNext', x + w - 160, y + h - 52, 140, 40, last ? "LET'S PLAY!" : 'NEXT >', { color: last ? '40;110;60' : '45;60;90', size: 15 })) {
      if (last) closeHelp(); else G.helpPage++;
      snd(SFX.click, 60, 1.2, 0);
    }
  }

  // ------------------------------------------------------------------
  //  INPUT
  // ------------------------------------------------------------------
  const KEYS = ['Num1', 'Num2', 'Num3', 'Num4', 'Num5', 'Num6', 'Numpad1', 'Numpad2', 'Numpad3', 'Numpad4', 'Numpad5', 'Numpad6',
    'q', 'w', 'e', 'b', 'u', 'r', 'x', 't', 'f', 'p', 'h', 'm', 'Space', 'Escape', 'Left', 'Right'];
  function readInput() {
    const d = IN.isMouseButtonPressed(S, 'Left');
    G.mPress = d && !G.mDown; G.mRel = !d && G.mDown; G.mDown = d;
    const rd = IN.isMouseButtonPressed(S, 'Right');
    G.rPress = rd && !G.rDown; G.rDown = rd;
    for (const k of KEYS) { const p = IN.isKeyPressed(S, k); G.kp[k] = p && !G.keyPrev[k]; G.keyPrev[k] = p; }
    G.mx = IN.getCursorX(S, 'UI', 0); G.my = IN.getCursorY(S, 'UI', 0);
    G.wx = IN.getCursorX(S, '', 0); G.wy = IN.getCursorY(S, '', 0);
    G.uiRects = [];
  }
  function hotkeys() {
    const k = G.kp;
    if (G.state === 'won' || G.state === 'lost') { G.helpOpen = false; return; }
    if (G.helpOpen) {
      if (k.Escape || k.h || G.rPress) closeHelp();
      else if (k.Right && G.helpPage < HELP.length - 1) G.helpPage++;
      else if (k.Left && G.helpPage > 0) G.helpPage--;
      return;
    }
    if (k.h) { openHelp(0); return; }
    if (k.m) setMute(!G.muted);
    if (k.p) { G.paused = !G.paused; snd(SFX.click, 70, 1, 0); }
    if (G.paused) return;
    if (k.f) { G.speed = G.speed >= 3 ? 1 : G.speed + 1; snd(SFX.click, 70, 1 + G.speed * 0.1, 0); }
    if (k.b) toggleShop();
    if (k.Escape || G.rPress) {
      if (G.shopOpen) G.shopOpen = false;
      else if (G.aim) G.aim = null;
      else if (G.build >= 0) G.build = -1;
      else G.sel = null;
    }
    if (G.shopOpen || G.state === 'rain' || G.state === 'whack') return;
    for (let i = 0; i < 6; i++) if (k['Num' + (i + 1)] || k['Numpad' + (i + 1)]) {
      if (TOWERS[i].key === 'mine' && G.wave === 0) msg('GOLD MINE unlocks when wave 1 starts!', '255;200;100', 2.5); else selectBuild(i);
    }
    if (k.q) useAbility('airstrike');
    if (k.w) useAbility('freeze');
    if (k.e) useAbility('repair');
    if (k.Space && canCallWave()) callWave();
    if (G.sel) {
      if (k.u) { if (G.sel.lvl >= 5) useUlt(G.sel); else tryUpgrade(G.sel); }
      else if (k.r) doRepair(G.sel);
      else if (k.x) doSell(G.sel);
      else if (k.t) cycleTarget(G.sel);
    }
  }
  function toggleShop() {
    if (G.state === 'won' || G.state === 'lost') return;
    G.shopOpen = !G.shopOpen; G.build = -1; G.aim = null;
    snd(SFX.click, 80, G.shopOpen ? 1.2 : 0.9, 0);
  }
  function comboTipFor(i) {
    if (G.comboTipBuild) return;
    const k = TOWERS[i].key;
    for (const c of COMBOS) {
      const want = c.a === k ? c.b : c.b === k ? c.a : null;
      if (want && G.towers.some((o) => o.def.key === want)) {
        G.comboTipBuild = true;
        msg('TIP: build inside the glowing circle for a ' + c.name + ' combo!', c.col, 5);
        return;
      }
    }
  }
  function selectBuild(i) {
    G.build = G.build === i ? -1 : i; G.sel = null; G.aim = null;
    if (G.build >= 0) comboTipFor(i);
    snd(SFX.click, 60, 1.2, 0);
  }
  function doRepair(t) {
    const c = repairCost(t);
    if (c === 0) { msg('This tower is already at full HP', '200;200;200', 2); return; }
    if (G.gold < c) { msg('Need ' + c + ' gold to repair', '255;110;110'); return; }
    G.gold -= c; t.hp = t.maxHp; t.pop = 0.6;
    burst(t.x, t.y, 10, '120;255;140', 120, 3, 0.6);
    snd(SFX.ok, 90, 1.3, 0);
  }
  function doSell(t) {
    const v = sellValue(t);
    addGold(v, t.x, t.y);
    floatText(t.x, t.y - 40, '+' + v + 'g', '255;220;60', 18, 1);
    burst(t.x, t.y, 16, '200;190;160', 140, 4, 0.6);
    snd(SFX.coin, 90, 1, 0);
    removeTower(t);
  }
  function cycleTarget(t) {
    if (t.def.key === 'mine') return;
    t.target = TARGET_MODES[(TARGET_MODES.indexOf(t.target) + 1) % TARGET_MODES.length];
    snd(SFX.click, 60, 1.3, 0);
  }

  function worldInput() {
    if (G.state === 'won' || G.state === 'lost' || G.paused || G.helpOpen) return;
    const over = overUI();
    if (G.state === 'whack') { if (G.mPress && !over) whackClick(); return; }
    if (G.state === 'rain') {
      if (G.mPress && !over) {
        let best = null, bd = 1e9;
        for (const c of G.rainCoins) {
          const r = c.big ? 42 : 30, d = dist(G.mx, G.my, c.x, c.y);
          if (d < r && d < bd) { bd = d; best = c; }
        }
        if (best) collectCoin(best);
      }
      G.rainCoins = G.rainCoins.filter((c) => !c.dead);
      return;
    }
    if (G.shopOpen) return;
    if (G.aim === 'airstrike') {
      if (G.mRel && !over && G.wy > TOP && G.wy < BAR_Y) {
        G.items.airstrike--; G.aim = null;
        G.strikes.push({ x: G.wx, y: G.wy, t: 0.9 });
        snd(SFX.click, 90, 0.5, 0);
      }
      return;
    }
    if (G.build >= 0) {
      const gx = Math.round(G.wx / 32) * 32, gy = Math.round(G.wy / 32) * 32;
      G.ghost = { x: gx, y: gy, why: canPlace(G.build, gx, gy), over };
      if (indicator) indicator.setPosition(gx, gy);
      const stable = G.indPrev && G.indPrev[0] === gx && G.indPrev[1] === gy;
      G.indPrev = [gx, gy];
      let doPlace = false;
      if (G.pendingPlace) { G.pendingPlace = false; doPlace = !over; }
      if (G.mRel && !over) { if (stable) doPlace = true; else G.pendingPlace = true; }
      if (doPlace) {
        if (G.ghost.why === '') placeTower(G.build, gx, gy);
        else { msg(G.ghost.why, '255;120;120', 2); snd(SFX.hit, 60, 0.5, 0); }
      }
      return;
    }
    G.ghost = null;
    if (G.mRel && !over) {
      const gift = G.gifts.find((g) => dist(G.wx, G.wy, g.x, g.y) < 30);
      if (gift) { collectGift(gift); return; }
      if (bellReady() && dist(G.wx, G.wy, TREE.x, TREE.y - 40) < 70) { ringBell(); return; }
      let best = null, bd = 40;
      for (const t of G.towers) { const d = dist(G.wx, G.wy, t.x, t.y); if (d < bd) { bd = d; best = t; } }
      if (!best && G.state === 'wave') {
        let zz = null, zd = 38;
        for (const z of G.zombies) { if (!z.alive || z.phased) continue; const d = dist(G.wx, G.wy, z.x, z.y); if (d < zd) { zd = d; zz = z; } }
        if (zz) { throwSnow(zz); return; }
      }
      if (best !== G.sel) snd(SFX.click, 50, 1.4, 0);
      G.sel = best;
    }
  }

  // ------------------------------------------------------------------
  //  UI DRAWING (UI layer)
  // ------------------------------------------------------------------
  function drawIcon(id, cx, cy, r) {
    const P2 = UP;
    if (id === 'airstrike') {
      circle(P2, cx, cy, r, '200;60;40', 1); ring(P2, cx, cy, r * 0.62, '255;230;200', 1, 3);
      line(P2, cx - r * 0.9, cy, cx + r * 0.9, cy, '255;230;200', 1, 3); line(P2, cx, cy - r * 0.9, cx, cy + r * 0.9, '255;230;200', 1, 3);
    } else if (id === 'freeze') {
      circle(P2, cx, cy, r, '40;120;190', 1);
      for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; line(P2, cx - Math.cos(a) * r * 0.75, cy - Math.sin(a) * r * 0.75, cx + Math.cos(a) * r * 0.75, cy + Math.sin(a) * r * 0.75, '220;250;255', 1, 3); }
    } else if (id === 'repair') {
      circle(P2, cx, cy, r, '40;150;70', 1);
      rect(P2, cx - r * 0.55, cy - r * 0.16, r * 1.1, r * 0.32, '230;255;230', 1); rect(P2, cx - r * 0.16, cy - r * 0.55, r * 0.32, r * 1.1, '230;255;230', 1);
    } else if (id === 'heart') {
      circle(P2, cx, cy, r, '160;30;50', 1);
      circle(P2, cx - r * 0.28, cy - r * 0.12, r * 0.32, '255;110;130', 1); circle(P2, cx + r * 0.28, cy - r * 0.12, r * 0.32, '255;110;130', 1);
      line(P2, cx - r * 0.52, cy, cx, cy + r * 0.5, '255;110;130', 1, r * 0.3); line(P2, cx + r * 0.52, cy, cx, cy + r * 0.5, '255;110;130', 1, r * 0.3);
    } else if (id === 'dmg') {
      circle(P2, cx, cy, r, '150;40;40', 1);
      line(P2, cx - r * 0.5, cy + r * 0.5, cx + r * 0.45, cy - r * 0.45, '255;220;200', 1, 5);
      circle(P2, cx + r * 0.45, cy - r * 0.45, r * 0.18, '255;240;220', 1);
    } else if (id === 'rate') {
      circle(P2, cx, cy, r, '170;120;20', 1);
      for (let i = 0; i < 2; i++) { const ox = (i - 0.5) * r * 0.55; line(P2, cx + ox - r * 0.25, cy - r * 0.45, cx + ox + r * 0.2, cy, '255;245;200', 1, 4); line(P2, cx + ox + r * 0.2, cy, cx + ox - r * 0.25, cy + r * 0.45, '255;245;200', 1, 4); }
    } else if (id === 'luck') {
      circle(P2, cx, cy, r, '30;110;50', 1);
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; circle(P2, cx + Math.cos(a) * r * 0.32, cy + Math.sin(a) * r * 0.32, r * 0.3, '120;240;120', 1); }
    } else if (id === 'scroll') {
      circle(P2, cx, cy, r, '60;80;140', 1);
      rrect(P2, cx - r * 0.45, cy - r * 0.55, r * 0.9, r * 1.1, 4, '240;225;180', 1);
      for (let i = 0; i < 3; i++) line(P2, cx - r * 0.3, cy - r * 0.25 + i * r * 0.25, cx + r * 0.3, cy - r * 0.25 + i * r * 0.25, '120;100;70', 1, 2);
    } else if (id === 'slots') {
      circle(P2, cx, cy, r, '80;80;100', 1);
      for (let i = 0; i < 4; i++) rect(P2, cx - r * 0.5 + (i % 2) * r * 0.55, cy - r * 0.5 + Math.floor(i / 2) * r * 0.55, r * 0.45, r * 0.45, i === 3 ? '120;255;140' : '210;210;230', 1);
    } else if (id === 'mystery') {
      circle(P2, cx, cy, r, '110;50;150', 1);
      rrect(P2, cx - r * 0.55, cy - r * 0.45, r * 1.1, r * 0.95, 4, '230;180;60', 1);
      rect(P2, cx - r * 0.08, cy - r * 0.45, r * 0.16, r * 0.95, '200;60;60', 1);
    }
  }

  // --- Christmas decorations ---
  const SNOW = [], PATCHES = [];
  if (XMAS) {
    for (let i = 0; i < 140; i++) SNOW.push({ x: rnd(0, VW), y: rnd(0, VH), r: rnd(1, 3.2), s: rnd(25, 70), p: rnd(0, 6) });
    for (let i = 0; i < 400 && PATCHES.length < 45; i++) {
      const x = rnd(30, VW - 30), y = rnd(TOP + 20, BAR_Y - 20);
      if (distToPath(x, y) > 55) PATCHES.push({ x, y, w: rnd(40, 110), h: rnd(16, 34) });
    }
  }
  const pEnd = P.pts[P.pts.length - 1] || { x: 40, y: 200 };
  const TREE = { x: clamp(pEnd.x + 50, 60, VW - 60), y: clamp(pEnd.y + 150, TOP + 120, BAR_Y - 10) };
  // ===== WINTER MAP: snow field, a dirt road with snow banks, pines, rocks, lamps and snowmen =====
  const ROAD_W = 100;
  const GROUND = { drifts: [], banks: [], pebbles: [], pines: [], rocks: [], lamps: [], snowmen: [], sparkles: [], bumpsTop: [], bumpsBar: [] };
  (function buildGround() {
    const freeSpot = (x, y, gap) => distToPath(x, y) > ROAD_W / 2 + gap && dist(x, y, TREE.x, TREE.y - 40) > 130 && y > TOP + 34 && y < BAR_Y - 14 && x > 14 && x < VW - 14;
    for (let i = 0; i < 800 && GROUND.drifts.length < 30; i++) { const x = rnd(0, VW), y = rnd(TOP, BAR_Y); if (distToPath(x, y) > ROAD_W / 2 + 34) GROUND.drifts.push({ x, y, w: rnd(100, 230), h: rnd(26, 50) }); }
    for (let d = -60; d < P.len + 60; d += rnd(18, 30)) for (const side of [-1, 1]) {
      const q = pathPos(d, side * (ROAD_W / 2 + rnd(3, 10)));
      if (q.y > TOP - 10 && q.y < BAR_Y + 14 && Math.random() < 0.8) GROUND.banks.push({ x: q.x, y: q.y, r: rnd(5, 10) });
    }
    for (let d = 10; d < P.len; d += rnd(36, 80)) { const q = pathPos(d, rnd(-36, 36)); GROUND.pebbles.push({ x: q.x, y: q.y, r: rnd(2, 4.5), snow: Math.random() < 0.6 }); }
    for (let i = 0; i < 1500 && GROUND.pines.length < 11; i++) {   // pines mostly near the edges, so the middle stays free for towers
      const e = i % 4, x = e === 0 ? rnd(16, 80) : e === 1 ? rnd(VW - 80, VW - 16) : rnd(40, VW - 40), y = e < 2 ? rnd(TOP + 50, BAR_Y - 16) : e === 2 ? rnd(TOP + 46, TOP + 90) : rnd(BAR_Y - 70, BAR_Y - 16);
      if (freeSpot(x, y, 46) && GROUND.pines.every((p) => dist(p.x, p.y, x, y) > 80)) GROUND.pines.push({ x, y, s: rnd(0.8, 1.15) });
    }
    for (let i = 0; i < 600 && GROUND.rocks.length < 6; i++) { const x = rnd(30, VW - 30), y = rnd(TOP + 40, BAR_Y - 20); if (freeSpot(x, y, 26) && GROUND.pines.every((p) => dist(p.x, p.y, x, y) > 60)) GROUND.rocks.push({ x, y, w: rnd(22, 36) }); }
    const bx0 = Math.min(...P.pts.map((q) => q.x)), bx1 = Math.max(...P.pts.map((q) => q.x)), by0 = Math.min(...P.pts.map((q) => q.y)), by1 = Math.max(...P.pts.map((q) => q.y));
    const outside = (x, y) => x < bx0 - 30 || x > bx1 + 30 || y < by0 - 30 || y > by1 + 30;   // not in the building field between the roads
    for (let d = 170; d < P.len - 60; d += 380) for (const side of [1, -1]) {
      const q = pathPos(d, side * (ROAD_W / 2 + 24));
      if (outside(q.x, q.y) && q.y > TOP + 60 && q.y < BAR_Y - 8 && q.x > 20 && q.x < VW - 20 && distToPath(q.x, q.y) > ROAD_W / 2 + 10) { GROUND.lamps.push({ x: q.x, y: q.y }); break; }
    }
    for (const [dx, dy] of [[78, 30], [70, 70], [-50, 70], [90, -10]]) { const x = TREE.x + dx, y = TREE.y + dy; if (x > 20 && x < VW - 20 && y < BAR_Y - 14 && distToPath(x, y) > ROAD_W / 2 + 26) { GROUND.snowmen.push({ x, y }); break; } }
    for (let i = 0; i < 900 && GROUND.snowmen.length < 2; i++) { const x = rnd(60, VW - 60), y = rnd(TOP + 70, BAR_Y - 20); if (outside(x, y) && freeSpot(x, y, 40) && [...GROUND.pines, ...GROUND.rocks, ...GROUND.lamps].every((p) => dist(p.x, p.y, x, y) > 70)) GROUND.snowmen.push({ x, y }); }
    for (let i = 0; i < 36; i++) GROUND.sparkles.push({ x: rnd(0, VW), y: rnd(TOP + 10, BAR_Y - 6), p: rnd(0, 6.28), s: rnd(0.6, 1.6) });
    for (let x = -6; x < VW + 10; x += rnd(14, 26)) { GROUND.bumpsTop.push({ x, r: rnd(4, 8) }); }
    for (let x = -6; x < VW + 10; x += rnd(14, 26)) { GROUND.bumpsBar.push({ x, r: rnd(4, 9) }); }
  })();
  function pine(p, x, y, s) {
    ellipse(p, x + 8 * s, y + 3 * s, 50 * s, 15 * s, '90;110;145', 0.22);
    rect(p, x - 3 * s, y - 10 * s, 6 * s, 12 * s, '96;62;40', 1);
    [[0, 44, 24], [17, 34, 22], [32, 24, 20]].forEach(([dy, w, h]) => {
      for (let k = 0; k < 3; k++) { const ww = (w - k * w / 3.2) * s; rect(p, x - ww / 2, y - (10 + dy + k * h / 3) * s - h / 3 * s, ww, h / 3 * s + 1, k === 1 ? '36;104;76' : '28;88;64', 1); }
      ellipse(p, x - 1 * s, y - (10 + dy + h * 0.74) * s, w * 0.52 * s, 7 * s, '246;250;255', 0.96);
    });
  }
  function rock(p, x, y, w) {
    ellipse(p, x + 4, y + 4, w * 1.2, w * 0.42, '90;110;145', 0.22);
    ellipse(p, x, y, w, w * 0.62, '104;112;128', 1); ellipse(p, x - w * 0.12, y - w * 0.1, w * 0.72, w * 0.38, '140;148;164', 1);
    ellipse(p, x - w * 0.1, y - w * 0.24, w * 0.66, w * 0.24, '246;250;255', 0.96);
  }
  function lampPost(p, x, y) {
    ellipse(p, x, y + 2, 92, 34, '255;226;160', 0.16);
    ellipse(p, x + 5, y + 3, 18, 6, '60;80;110', 0.3);
    rect(p, x - 2.5, y - 50, 5, 50, '48;54;66', 1); rect(p, x - 8, y - 60, 16, 11, '48;54;66', 1);
    circle(p, x, y - 54, 5, '255;226;150', 1); circle(p, x, y - 54, 15, '255;214;130', 0.22);
    ellipse(p, x, y - 61, 14, 5, '246;250;255', 0.96);
  }
  function snowman(p, x, y) {
    ellipse(p, x + 8, y + 4, 46, 14, '90;110;145', 0.22);
    circle(p, x, y - 12, 15, '232;240;250', 1); circle(p, x - 3, y - 15, 11, '250;252;255', 1);
    circle(p, x, y - 34, 11, '232;240;250', 1); circle(p, x - 2, y - 36, 8, '250;252;255', 1);
    rect(p, x - 10, y - 28, 20, 4, '200;40;50', 1); rect(p, x + 4, y - 28, 4, 10, '200;40;50', 1);
    circle(p, x - 3, y - 37, 1.6, '30;30;40', 1); circle(p, x + 3, y - 37, 1.6, '30;30;40', 1); rect(p, x, y - 35, 6, 2, '255;140;40', 1);
    rect(p, x - 8, y - 46, 16, 3, '30;30;40', 1); rect(p, x - 5, y - 56, 10, 10, '30;30;40', 1);
    line(p, x - 12, y - 18, x - 22, y - 26, '96;62;40', 1, 2); line(p, x + 12, y - 18, x + 22, y - 27, '96;62;40', 1, 2);
  }
  // painted once: everything that never moves
  function paintGround(p) {
    rect(p, -40, TOP - 10, VW + 80, BAR_Y - TOP + 30, '226;235;245', 1);
    for (const d of GROUND.drifts) { ellipse(p, d.x + 8, d.y + 7, d.w, d.h, '198;214;233', 0.55); ellipse(p, d.x - 4, d.y - 3, d.w * 0.82, d.h * 0.6, '247;250;255', 0.9); }
    const pts = P.pts.slice(), n = pts.length;
    if (n >= 2) {   // stretch the road past the screen edges at both ends
      const a = pts[0], b = pts[1], la = Math.max(1, dist(a.x, a.y, b.x, b.y)), c = pts[n - 1], d0 = pts[n - 2], lc = Math.max(1, dist(c.x, c.y, d0.x, d0.y));
      pts[0] = { x: a.x - (b.x - a.x) / la * 90, y: a.y - (b.y - a.y) / la * 90 }; pts[n - 1] = { x: c.x + (c.x - d0.x) / lc * 90, y: c.y + (c.y - d0.y) / lc * 90 };
    }
    const road = (w, c, al) => { for (let i = 0; i < n - 1; i++) line(p, pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y, c, al, w); for (let i = 1; i < n - 1; i++) circle(p, pts[i].x, pts[i].y, w / 2, c, al); };
    road(ROAD_W + 30, '182;199;222', 1);   // blue shadow of the snow banks
    road(ROAD_W + 14, '244;248;255', 1);   // the snow bank itself
    road(ROAD_W - 4, '118;92;74', 1);       // dirt road
    road(ROAD_W - 40, '134;106;84', 0.8);   // worn middle
    for (let i = 0; i < n - 1; i++) {      // wheel ruts
      const a = pts[i], b = pts[i + 1], L = Math.max(1, dist(a.x, a.y, b.x, b.y)), ux = (b.x - a.x) / L, uy = (b.y - a.y) / L;
      for (const off of [-22, 22]) line(p, a.x + ux * 28 - uy * off, a.y + uy * 28 + ux * off, b.x - ux * 28 - uy * off, b.y - uy * 28 + ux * off, '98;75;60', 0.55, 5);
    }
    for (const q of GROUND.pebbles) { if (q.snow) ellipse(p, q.x, q.y, q.r * 3, q.r * 1.6, '240;245;252', 0.75); else circle(p, q.x, q.y, q.r, '92;84;80', 0.8); }
    for (const b of GROUND.banks) { circle(p, b.x + 1.5, b.y + 2.5, b.r, '206;220;238', 1); circle(p, b.x, b.y, b.r, '248;251;255', 1); }
    for (const r of GROUND.rocks) rock(p, r.x, r.y, r.w);
    for (const l of GROUND.lamps) lampPost(p, l.x, l.y);
    for (const s of GROUND.snowmen) snowman(p, s.x, s.y);
    for (const t of GROUND.pines) pine(p, t.x, t.y, t.s);
  }
  function xmasTree(p, x, y, s, t) {
    rect(p, x - 7 * s, y - 16 * s, 14 * s, 16 * s, '90;50;25', 1);
    const tiers = [[0, 70, 34], [30, 54, 30], [56, 38, 26]];
    tiers.forEach(([dy, w, h]) => {
      for (let k = 0; k < 4; k++) { const ww = (w - k * w / 4.5) * s; rect(p, x - ww / 2, y - (16 + dy + k * h / 4) * s - h / 4 * s, ww, h / 4 * s + 1, k % 2 ? '30;130;60' : '25;110;50', 1); }
    });
    for (let i = 0; i < 14; i++) {
      const u = i / 14, ly = y - (22 + u * 78) * s, lx = x + Math.sin(i * 2.4) * (34 - u * 26) * s;
      circle(p, lx, ly, 3 * s, XCOL[i % 5], 0.5 + 0.5 * Math.sin(t * 4 + i));
    }
    circle(p, x, y - 108 * s, 9 * s, '255;220;60', 0.35 + 0.2 * Math.sin(t * 3)); circle(p, x, y - 108 * s, 5 * s, '255;240;150', 1);
  }
  function present(p, x, y, w, h, col) {
    rect(p, x - w / 2, y - h, w, h, col, 1);
    rect(p, x - w / 10, y - h, w / 5, h, '255;255;255', 0.85); rect(p, x - w / 2, y - h * 0.6, w, h / 6, '255;255;255', 0.85);
    circle(p, x - w / 7, y - h - 3, w / 7, '255;255;255', 0.9); circle(p, x + w / 7, y - h - 3, w / 7, '255;255;255', 0.9);
  }
  function lights(p, y, t) {
    line(p, 0, y, VW, y, '30;30;30', 1, 2);
    for (let i = 0; i < 33; i++) {
      const x = 10 + i * 40, on = Math.sin(t * 3 + i * 1.7) > -0.3;
      rect(p, x - 2, y, 4, 4, '60;60;60', 1);
      circle(p, x, y + 9, 5, XCOL[i % 5], on ? 1 : 0.3);
      if (on) circle(p, x, y + 9, 10, XCOL[i % 5], 0.18);
    }
  }
  function drawSnow(dt) {
    for (const f of SNOW) {
      f.y += f.s * dt; f.x += Math.sin(G.real + f.p) * 12 * dt;
      if (f.y > VH) { f.y = -5; f.x = rnd(0, VW); }
      circle(UP, f.x, f.y, f.r, '255;255;255', 0.75);
    }
  }
  function santaHat(p, z) {
    const s = z.def.scale, a = z.ang * Math.PI / 180;
    const hx = z.x, hy = z.y;
    circle(p, hx, hy, 12 * s, '255;255;255', 0.95);
    circle(p, hx, hy, 9.5 * s, '220;30;40', 1);
    circle(p, hx - Math.cos(a) * 6 * s, hy - Math.sin(a) * 6 * s, 6 * s, '190;20;30', 1);
    circle(p, hx - Math.cos(a) * 14 * s, hy - Math.sin(a) * 14 * s, 4.5 * s, '255;255;255', 1);
  }

  function drawOverlays() {
    const pulse = 0.5 + 0.5 * Math.sin(G.real * 2);
    const dawn = G.state === 'won' ? clamp((G.real - G.endT) / 3, 0, 1) : 0;
    if (MODE.dark <= 0) vignette('40;60;110', 0.12);
    if (MODE.dark > 0) {
      rect(UP, 0, 0, VW, VH, '6;14;40', (MODE.dark + 0.04 * pulse - G.lightning * 0.4) * (1 - dawn));   // moonlit blue night
      vignette('0;0;10', 0.5 * (1 - dawn));
      // warm lights shine through the dark: street lamps and the Christmas tree
      const night = (1 - dawn) * Math.min(1, MODE.dark * 2);
      for (const l of GROUND.lamps) { ellipse(UP, l.x, l.y + 2, 110, 40, '255;214;140', 0.13 * night); circle(UP, l.x, l.y - 54, 22, '255;214;140', 0.2 * night); circle(UP, l.x, l.y - 54, 6, '255;236;180', 0.7 * night); }
      circle(UP, TREE.x, TREE.y - 50, 80, '255;220;140', (0.08 + 0.03 * pulse) * night);
    }
    if (dawn > 0 && HARD) for (let i = 0; i < 8; i++) rect(UP, 0, i * 45, VW, 46, i < 3 ? '255;150;90' : '255;210;150', dawn * 0.22 * (1 - i / 8));
    if (G.state === 'won') rect(UP, 0, 0, VW, VH, '10;10;30', 0.35 * clamp((G.real - G.endT - 3.5) / 0.6, 0, 1));
    if (G.bloodMoon) { rect(UP, 0, 0, VW, VH, '150;0;0', 0.12 + 0.05 * pulse); vignette('120;0;0', 0.45); }
    if (G.hbPulse > 0) vignette('200;0;0', 0.55 * G.hbPulse);
    if (G.state === 'rain') rect(UP, 0, 0, VW, VH, '255;200;60', 0.06 + 0.03 * pulse);
  }
  function vignette(col, a) {
    for (let i = 0; i < 10; i++) {
      const k = 1 - i / 10, inset = i * 14 + 7;
      style(UP, col, 0, col, a * k * k, 14);
      UP.drawRectangle(inset, inset, VW - inset, VH - inset);
    }
  }

  // snow resting on a bar edge: a white strip + soft lumps
  function snowEdge(y, bumps) { rect(UP, 0, y - 2, VW, 5, '246;250;255', 0.95); for (const b of bumps) { circle(UP, b.x + 1, y + 1.5, b.r, '196;212;232', 0.9); circle(UP, b.x, y, b.r, '248;251;255', 1); } }
  function drawTopBar() {
    rect(UP, 0, 0, VW, TOP, '16;24;44', 0.94);
    rect(UP, 0, 0, VW, TOP * 0.45, '40;56;92', 0.35);   // soft light on the top half
    rect(UP, 0, TOP - 3, VW, 3, MODE.accent, 0.9);
    snowEdge(0, GROUND.bumpsTop);
    if (XMAS) lights(UP, TOP - 2, G.real);
    uiArea(0, 0, VW, TOP);
    // hearts
    const n = Math.max(G.maxLives, G.lives), low = G.lives <= Math.max(1, Math.ceil(MODE.lives * 0.3));
    for (let i = 0; i < n; i++) {
      const full = i < G.lives;
      const jx = G.heartShake > 0 ? rnd(-3, 3) * G.heartShake : 0;
      const beat = full && low ? 1 + 0.18 * G.hbPulse : 1;
      spr('heart' + i, 'HeartIcon', 22 + i * 24 + jx, 25, { center: true, size: 21 * beat, anim: full ? 'Full' : 'Empty', z: 60, alpha: full ? 1 : 0.6 });
    }
    // gold
    const gx = 348;
    spr('goldIcon', 'BonusCoin', gx, 25, { center: true, size: 24 * (1 + 0.25 * G.goldPop), z: 60 });
    txt('gold', fmt(G.gold), gx + 18, 25, { size: 22, color: '255;215;60', mid: true, scale: 1 + 0.15 * G.goldPop });
    txt('towers', 'TOWERS ' + G.towers.length + '/' + maxTowers(), 470, 25, { size: 14, color: '200;210;230', mid: true });
    // wave
    txt('wave', G.wave === 0 ? 'GET READY' : 'WAVE ' + G.wave + (G.endless ? '  ENDLESS' : ' / ' + totalWaves), 640, 17, { size: 20, align: 'center', mid: true, color: G.bloodMoon ? '255;90;90' : '255;255;255' });
    const cdOn = MODE.countdown && G.countdownOn && G.wave < maxW() && G.state !== 'rain' && G.state !== 'whack' && G.state !== 'won' && G.state !== 'lost';
    if (cdOn) {
      const sec = Math.ceil(Math.max(0, G.cd)), urgent = sec <= 5;
      txt('mode', (G.wave === 0 ? 'FIRST WAVE IN ' : 'NEXT WAVE IN ') + sec + 's', 640, 38, { size: urgent ? 13 : 11, align: 'center', mid: true, color: urgent ? '255;70;70' : '255;200;200' });
      if (urgent && sec > 0 && !(G.launch > 0)) {
        const f = G.cd - Math.floor(G.cd);
        txt('cdBig', String(sec), 640, 330, { big: true, size: 150, align: 'center', mid: true, color: '255;40;40', alpha: 0.45 * f, scale: 1 + 0.4 * (1 - f), z: 90 });
      }
    } else txt('mode', G.curseT > 0 ? 'CURSED! towers -30% (' + Math.ceil(G.curseT) + 's)' : MODE.name + ' MODE' + (G.bloodMoon ? '  -  BLOOD MOON' : ''), 640, 38, { size: 11, align: 'center', mid: true, color: MODE.accent });
    txt('score', 'SCORE ' + G.score, 752, 16, { size: 15, mid: true, color: '230;230;255' });
    txt('best', 'BEST ' + G.best, 752, 36, { size: 11, mid: true, color: '150;150;180' });
    // buttons
    if (button('shopBtn', 880, 8, 100, 34, G.shopOpen ? 'CLOSE [B]' : 'SHOP [B]', { color: '120;80;20', border: '255;200;80', size: 14 })) { G.helpOpen = false; toggleShop(); }
    if (button('spdBtn', 986, 8, 86, 34, 'SPEED x' + G.speed, { color: G.speed > 1 ? '40;100;60' : '45;52;70', size: 13 })) { G.speed = G.speed >= 3 ? 1 : G.speed + 1; snd(SFX.click, 70, 1, 0); }
    if (button('pauseBtn', 1078, 8, 96, 34, G.paused ? 'RESUME' : 'PAUSE [P]', { size: 13 })) { G.paused = !G.paused; snd(SFX.click, 70, 1, 0); }
    if (button('helpBtn', 1180, 8, 92, 34, G.helpOpen ? 'CLOSE' : '? HELP', { color: '30;80;130', border: '120;200;255', size: 14 })) { if (G.helpOpen) closeHelp(); else openHelp(0); }
  }

  function drawBossBar() {
    const z = G.boss;
    if (!z || !z.alive) return;
    const w = 520, x = 640 - w / 2, y = TOP + 8;
    rrect(UP, x - 8, y - 4, w + 16, 34, 6, '20;0;0', 0.8, z.enraged ? '255;60;60' : '120;40;40', 1, 2);
    bar(UP, x, y + 16, w, 10, z.hp / z.maxHp, z.enraged ? (Math.sin(G.real * 12) > 0 ? '255;40;40' : '200;20;20') : '220;50;50');
    txt('bossName', z.def.name + (z.enraged ? '  -  ENRAGED' : ''), 640, y + 7, { size: 13, align: 'center', mid: true, color: '255;180;180' });
  }

  function drawBuildBar() {
    rect(UP, 0, BAR_Y, VW, VH - BAR_Y, '16;24;44', 0.95);
    rect(UP, 0, BAR_Y + 4, VW, 2, MODE.accent, 0.9);
    snowEdge(BAR_Y, GROUND.bumpsBar);
    uiArea(0, BAR_Y, VW, VH - BAR_Y);
    G.hoverSlot = -1;
    for (let i = 0; i < TOWERS.length; i++) {
      const d = TOWERS[i], x = 10 + i * 86, y = BAR_Y + 9, w = 80, h = 82;
      const hover = inRect(G.mx, G.my, x, y, w, h);
      const seld = G.build === i, afford = G.gold >= d.cost;
      const capped = d.max && mineCount() >= d.max;
      if (hover) G.hoverSlot = i;
      const locked = d.key === 'mine' && G.wave === 0;
      rrect(UP, x, y, w, h, 8, seld ? '52;88;72' : hover ? '52;70;104' : '30;42;68', 1, seld ? MODE.accent : d.color, seld ? 1 : 0.45, seld ? 3 : 2);
      rrect(UP, x + 3, y + 3, w - 6, 18, 6, '255;255;255', hover ? 0.08 : 0.05);   // glossy top
      spr('bbB' + i, 'TowerBase', x + w / 2, y + 36, { scale: 0.34, tint: d.base, z: 55, alpha: locked ? 0.15 : afford ? 1 : 0.45 });
      spr('bbH' + i, 'TowerHead1', x + w / 2, y + 36, { sx: d.sx * 0.55, sy: d.sy * 0.55, tint: d.tint, z: 56, angle: d.key === 'mine' ? G.real * 60 : -45, alpha: locked ? 0.15 : afford ? 1 : 0.45 });
      txt('bbK' + i, String(i + 1), x + 6, y + 4, { size: 12, color: '170;170;190' });
      if (locked) { rrect(UP, x, y, w, h, 8, '0;0;0', 0.6); rrect(UP, x + w / 2 - 11, y + 30, 22, 17, 3, '200;170;90', 1); ring(UP, x + w / 2, y + 30, 7, '200;170;90', 1, 3); }
      txt('bbP' + i, locked ? 'LOCKED' : capped ? 'MAX' : d.cost + 'g', x + w / 2, y + h - 12, { size: locked ? 12 : 14, align: 'center', mid: true, color: locked ? '200;170;90' : capped ? '150;150;150' : afford ? '255;215;60' : '255;90;90', z: 115 });
      if (hover && G.mRel) { G.mRel = false; if (locked) { msg('GOLD MINE unlocks when wave 1 starts!', '255;200;100', 2.5); snd(SFX.hit, 60, 0.5, 0); } else selectBuild(i); }
    }
    // abilities
    const ab = [['airstrike', 'Q', 'BOMB'], ['freeze', 'W', 'ICE'], ['repair', 'E', 'FIX']];
    ab.forEach(([id, key, label], j) => {
      const x = 538 + j * 76, y = BAR_Y + 9, w = 70, h = 82, cnt = G.items[id];
      const hover = inRect(G.mx, G.my, x, y, w, h), active = G.aim === id;
      rrect(UP, x, y, w, h, 8, active ? '110;50;40' : hover ? '52;70;104' : '30;42;68', 1, active ? '255;140;90' : '110;130;170', 0.6, 2);
      rrect(UP, x + 3, y + 3, w - 6, 18, 6, '255;255;255', hover ? 0.08 : 0.05);
      drawIcon(id, x + w / 2, y + 32, 20);
      if (cnt <= 0) circle(UP, x + w / 2, y + 32, 21, '0;0;0', 0.55);
      txt('abK' + j, key, x + 5, y + 3, { size: 12, color: '170;170;190' });
      txt('abC' + j, 'x' + cnt, x + w - 6, y + 3, { size: 13, align: 'right', color: cnt > 0 ? '255;255;255' : '120;120;130' });
      txt('abL' + j, label, x + w / 2, y + h - 12, { size: 12, align: 'center', mid: true, color: '200;200;220' });
      if (hover && G.mRel) { G.mRel = false; useAbility(id); }
    });
    // shield scrolls + next wave preview
    txt('scrolls', 'SHIELD SCROLLS: ' + G.items.scroll, 772, BAR_Y + 14, { size: 11, color: '150;200;255' });
    // current Christmas event (small label, top-left of the map)
    const ev = G.event && G.state === 'wave' ? EVENTS.find((e) => e.id === G.event) : null;
    if (ev) { rrect(UP, 10, TOP + 26, 250, 26, 8, '16;18;28', 0.85, ev.col, 0.9, 2); }
    txt('evL', ev ? 'EVENT: ' + ev.name : '', 20, TOP + 39, { size: 13, mid: true, color: ev ? ev.col : '255;255;255' });
    if (G.wave < maxW()) {
      const counts = {};
      waveDef(G.wave + 1).forEach(([t, n]) => { counts[t] = (counts[t] || 0) + (ZOMBIES[t].boss ? n : Math.round(n * MODE.countMul)); });
      const parts = Object.keys(counts).map((t) => ZOMBIES[t].name + ' x' + counts[t]);
      const lines = [];
      for (let i = 0; i < parts.length; i += 2) lines.push(parts.slice(i, i + 2).join('   '));
      txt('nextT', 'NEXT: WAVE ' + (G.wave + 1), 772, BAR_Y + 32, { size: 13, color: '255;255;255' });
      txt('nextL', lines.join('\n'), 772, BAR_Y + 50, { size: 11, color: '200;200;210' });
    } else txt('nextT', 'LAST WAVE!', 772, BAR_Y + 40, { size: 15, color: '255;120;120' });
    // tooltip for hovered tower slot
    if (G.hoverSlot >= 0) {
      // box grows with the number of description lines, so text never overlaps
      const d = TOWERS[G.hoverSlot], nl = d.desc.split('\n').length, sy = 30 + nl * 16 + 6;
      const x = 10 + G.hoverSlot * 86, w = 240, h = sy + 44, y = BAR_Y - h - 8;
      rrect(UP, x, y, w, h, 8, '18;20;30', 0.95, d.color, 0.8, 2);
      txt('tipN', d.name + '  -  ' + d.cost + 'g', x + 10, y + 8, { size: 15, color: d.color });
      txt('tipD', d.desc, x + 10, y + 30, { size: 12, color: '220;220;230' });
      txt('tipS', d.key === 'mine' ? '+' + MINE_INCOME[0] + 'g / ' + MINE_CD[0] + 's  (Lv5: +' + MINE_INCOME[4] + 'g / ' + MINE_CD[4] + 's)' : 'DMG ' + d.dmg + '  RANGE ' + d.range + '  RATE ' + d.cd + 's', x + 10, y + sy, { size: 12, color: '255;230;150' });
      txt('tipK', d.key === 'mine' && G.wave === 0 ? 'LOCKED until wave 1 starts!' : 'Key ' + (G.hoverSlot + 1) + ' to select', x + 10, y + sy + 19, { size: 11, color: '150;150;170' });
    }
  }

  function drawTowerPanel() {
    const t = G.sel;
    if (!t || !G.towers.includes(t)) { G.sel = null; return; }
    const st = stats(t), w = 262, h = 204;
    let x = t.x + 52, y = t.y - h / 2;
    if (x + w > VW - 8) x = t.x - 52 - w;
    y = clamp(y, TOP + 8, BAR_Y - h - 8);
    uiArea(x, y, w, h);
    rrect(UP, x, y, w, h, 10, '16;18;28', 0.95, t.def.color, 0.9, 2);
    txt('tpN', t.def.name, x + 12, y + 9, { size: 17, color: t.def.color });
    for (let i = 0; i < 5; i++) circle(UP, x + w - 70 + i * 13, y + 19, 5, i < t.lvl ? '255;215;60' : '60;60;70', 1);
    bar(UP, x + 12, y + 38, w - 24, 9, t.hp / t.maxHp, hpColor(t.hp / t.maxHp));
    txt('tpHP', 'HP ' + Math.ceil(t.hp) + '/' + t.maxHp + (t.stunT > 0 ? '   STUNNED!' : ''), x + 12, y + 51, { size: 11, color: t.stunT > 0 ? '140;210;255' : '200;200;210' });
    let line1, line2;
    if (t.def.key === 'mine') {
      line1 = 'INCOME +' + st.income + 'g / ' + st.cd + 's' + (t.lvl >= MINE_JACKPOT_LVL ? '   JACKPOT x3 every ' + (t.lvl >= 5 ? 4 : MINE_JACKPOT_EVERY) + 'th' : '');
      line2 = t.lvl < 5 ? 'NEXT Lv' + (t.lvl + 1) + ': +' + MINE_INCOME[t.lvl] + 'g / ' + MINE_CD[t.lvl] + 's' + (t.lvl + 1 === MINE_JACKPOT_LVL ? ' + JACKPOTS!' : '') : 'MAX LEVEL GOLDEN MINE!';
    }
    else {
      line1 = 'DMG ' + Math.round(st.dmg) + '   RATE ' + st.cd.toFixed(2) + 's   RANGE ' + Math.round(st.range);
      line2 = 'KILLS ' + t.kills + (st.slow ? '   SLOW ' + Math.round(st.slow * 100) + '%' : '') + (st.chain ? '   CHAIN ' + st.chain : '') + (st.splash ? '   SPLASH ' + Math.round(st.splash) : '');
    }
    txt('tpS1', line1, x + 12, y + 68, { size: 11, color: '255;230;150' });
    txt('tpS2', line2, x + 12, y + 84, { size: 11, color: '200;200;220' });
    const pw = 'Lv5 ' + LV5[t.def.key] + (t.lvl >= 5 ? ' ON' : ''), cb = t.combos && t.combos.length ? '   COMBO: ' + t.combos.join(', ') : '';
    txt('tpS3', pw + cb, x + 12, y + 100, { size: 11, color: t.lvl >= 5 ? '255;215;60' : cb ? '160;230;255' : '120;120;140' });
    const bw = (w - 30) / 2;
    if (t.lvl < 5) {
      const ch = upgradeChance(t), cost = upgradeCost(t);
      const risk = (MODE.downgrade && t.lvl >= 3 ? '  fail=-1Lv' : '') + (MODE.breakChance && t.lvl === 4 ? '/break' : '');
      const col = ch >= 60 ? '120;255;120' : ch >= 40 ? '255;220;90' : '255;110;100';
      if (button('tpUp', x + 10, y + 120, bw, 36, '', { color: G.gold >= cost ? '40;90;50' : '60;40;40' })) tryUpgrade(t);
      txt('tpUpA', 'UPGRADE ' + cost + 'g [U]', x + 10 + bw / 2, y + 131, { size: 12, align: 'center', mid: true, z: 110 });
      txt('tpUpB', ch + '% chance' + risk, x + 10 + bw / 2, y + 147, { size: 10, align: 'center', mid: true, color: col, z: 110 });
    } else {
      const rdy = ultReady(t);
      if (button('tpUp', x + 10, y + 120, bw, 36, rdy ? 'ULTIMATE [U]' : 'ULT in ' + Math.ceil(ULT_CD - (t.ult || 0)) + 's', { disabled: !rdy, color: rdy ? '150;100;20' : '50;50;60', border: rdy ? '255;215;60' : undefined, size: 12 })) useUlt(t);
    }
    const rc = repairCost(t);
    if (button('tpRep', x + 20 + bw, y + 120, bw, 36, rc ? 'REPAIR ' + rc + 'g [R]' : 'FULL HP', { color: '40;70;100', size: 12, disabled: !rc })) doRepair(t);
    if (button('tpSell', x + 10, y + 160, bw, 32, 'SELL +' + sellValue(t) + 'g [X]', { color: '100;70;30', size: 12 })) doSell(t);
    if (button('tpTgt', x + 20 + bw, y + 160, bw, 32, t.def.key === 'mine' ? 'GOLD MINE' : 'TARGET: ' + t.target.toUpperCase() + ' [T]',
      { color: '60;50;90', size: 11, disabled: t.def.key === 'mine' })) cycleTarget(t);
  }

  function drawShop() {
    const x = 200, y = 72, w = 880, h = 520;
    rect(UP, 0, TOP, VW, VH - TOP, '0;0;0', 0.55);
    uiArea(0, TOP, VW, VH - TOP);
    rrect(UP, x, y, w, h, 14, '20;18;30', 0.97, '255;200;80', 1, 3);
    txt('shT', XMAS ? "SANTA'S SHOP" : 'ZOMBIE SHOP', x + 24, y + 16, { size: 30, big: true, color: '255;215;80' });
    txt('shS', MODE.shopPauses ? 'The game is paused while you shop.' : 'HARD MODE: the zombies do NOT wait while you shop!', x + 26, y + 56,
      { size: 13, color: MODE.shopPauses ? '180;180;200' : '255;110;110' });
    if (button('shX', x + w - 58, y + 14, 42, 36, 'X', { color: '120;40;40', size: 18 })) toggleShop();
    G.hoverShop = -1;
    const cw = 160, ch = 196, gap = 12, ox = x + 16, oy = y + 86;
    SHOP.forEach((it, i) => {
      const cx = ox + (i % 5) * (cw + gap), cy = oy + Math.floor(i / 5) * (ch + gap);
      const pr = price(it), maxed = isMaxed(it), afford = G.gold >= pr;
      const hover = inRect(G.mx, G.my, cx, cy, cw, ch);
      if (hover) G.hoverShop = i;
      rrect(UP, cx, cy + (hover && G.mDown ? 2 : 0), cw, ch, 10, hover ? '50;46;70' : '34;32;48', 1, hover ? '255;220;120' : '80;76;100', 1, 2);
      drawIcon(it.id, cx + cw / 2, cy + 44, 28);
      txt('siN' + i, it.name, cx + cw / 2, cy + 86, { size: 14, align: 'center', mid: true, color: '255;255;255' });
      if (it.id === 'mystery') {
        txt('siDg', '50% GOOD', cx + cw / 2, cy + 102, { size: 14, align: 'center', color: '110;255;120' });
        txt('siDb', '50% BAD', cx + cw / 2, cy + 120, { size: 14, align: 'center', color: '255;90;90' });
        txt('siD' + i, 'Try your luck!', cx + cw / 2, cy + 140, { size: 11, align: 'center', color: '190;190;210' });
      } else txt('siD' + i, it.desc, cx + cw / 2, cy + 102, { size: 11, align: 'center', color: '190;190;210' });
      const lvl = shopLevel(it);
      if (it.max) txt('siO' + i, lvl + '/' + it.max, cx + cw - 8, cy + 8, { size: 12, align: 'right', color: '200;200;255' });
      else if (it.id in G.items) txt('siO' + i, 'have ' + lvl, cx + cw - 8, cy + 8, { size: 12, align: 'right', color: '200;200;255' });
      rrect(UP, cx + 14, cy + ch - 36, cw - 28, 26, 6, maxed ? '50;50;55' : afford ? '120;90;20' : '70;30;30', 1);
      txt('siP' + i, maxed ? 'MAXED' : pr + ' gold', cx + cw / 2, cy + ch - 23, { size: 14, align: 'center', mid: true, color: maxed ? '150;150;150' : afford ? '255;225;90' : '255;120;120' });
      if (hover && G.mRel) { G.mRel = false; buy(it); }
    });
    txt('shK', 'Press B or ESC to close', x + w / 2, y + h - 18, { size: 12, align: 'center', mid: true, color: '150;150;170' });
  }

  function drawBannerAndText() {
    // status message
    if (G.msg && G.real - G.msg.t < G.msg.dur && !G.helpOpen && !G.shopOpen) {
      const a = clamp((G.msg.dur - (G.real - G.msg.t)) / 0.5, 0, 1);
      const yy = G.boss && G.boss.alive ? TOP + 56 : TOP + 18;
      const ob = txt('msg', G.msg.text, 640, yy, { size: 16, align: 'center', mid: true, color: G.msg.col, alpha: a, z: 130 });
      if (ob) rrect(UP, 640 - ob.getWidth() / 2 - 12, yy - 14, ob.getWidth() + 24, 28, 8, '0;0;0', 0.55 * a);
    }
    // banner
    const b = G.banners[0];
    if (b) {
      if (b.t < 0) b.t = G.real;
      const e = G.real - b.t;
      if (e > b.dur) G.banners.shift();
      else {
        const inA = clamp(e / 0.25, 0, 1), outA = clamp((b.dur - e) / 0.4, 0, 1), a = Math.min(inA, outA);
        const sc = 1 + 0.6 * (1 - easeOut(inA));
        rect(UP, 0, 268, VW, 124, '0;0;0', 0.5 * a);
        rect(UP, 0, 268, VW, 3, b.col, 0.8 * a); rect(UP, 0, 389, VW, 3, b.col, 0.8 * a);
        txt('banT', b.title, 640, 316, { big: true, size: 58, align: 'center', mid: true, color: b.col, alpha: a, scale: sc, z: 140 });
        txt('banS', b.sub, 640, 364, { size: 20, align: 'center', mid: true, color: '230;230;230', alpha: a, z: 140 });
      }
    }
    // 3-2-1 launch after pressing NEXT WAVE
    if (G.launch > 0) {
      const sec = Math.ceil(G.launch), f = G.launch - Math.floor(G.launch);
      rect(UP, 0, 250, VW, 160, '60;0;0', 0.45);
      rect(UP, 0, 250, VW, 4, '255;60;60', 0.9); rect(UP, 0, 406, VW, 4, '255;60;60', 0.9);
      txt('lnT', (!G.endless && G.wave + 1 === totalWaves ? 'FINAL WAVE' : 'WAVE ' + (G.wave + 1)) + ' IS COMING!', 640, 276, { big: true, size: 40, align: 'center', mid: true, color: '255;90;90', z: 140 });
      txt('lnN', String(sec), 640, 362, { big: true, size: 80, align: 'center', mid: true, color: '255;255;255', scale: 1 + 0.25 * f, z: 140 });
    }
    // combo
    if (G.combo >= 3 && G.t - G.comboT < 1.4 && !G.shopOpen) {
      const col = G.combo >= 25 ? '255;80;80' : G.combo >= 10 ? '255;160;60' : '255;230;100';
      txt('combo', 'COMBO x' + G.combo, VW - 20, TOP + 22, { big: true, size: 26, align: 'right', mid: true, color: col, scale: 1 + 0.35 * G.comboPop, z: 130 });
      rect(UP, VW - 150, TOP + 42, 130 * (1 - (G.t - G.comboT) / 1.4), 4, col, 0.9);
      if (G.combo >= 10) txt('comboB', 'bonus gold!', VW - 20, TOP + 56, { size: 11, align: 'right', mid: true, color: col, z: 130 });
    }
    // coin rain timer
    if (G.state === 'rain') {
      rrect(UP, 440, TOP + 50, 400, 30, 8, '60;40;0', 0.85, '255;210;60', 1, 2);
      rect(UP, 446, TOP + 72, 388 * clamp(G.rainT / 8, 0, 1), 4, '255;220;60', 1);
      txt('rainT', (XMAS ? 'PRESENT RAIN  ' : 'COIN RAIN  ') + Math.ceil(Math.max(0, G.rainT)) + 's   chain ' + G.rainCombo, 640, TOP + 61, { size: 14, align: 'center', mid: true, color: '255;230;120', z: 130 });
    }
    // start hint
    if (G.wave === 0 && G.state === 'prep' && !G.shopOpen && !G.helpOpen && !G.towers.length) {
      txt('hint', 'Pick a tower below (keys 1-6) and click on the grass to build it!', 640, BAR_Y - 30, { size: 15, align: 'center', mid: true, color: '255;255;200', alpha: 0.7 + 0.3 * Math.sin(G.real * 4), z: 130 });
    }
  }

  function drawOver(rawDt) {
    // ULTIMATE cut-in: a thin strip slides in under the top bar, shows the name, slides out (never covers the road)
    if (G.ultCut) {
      const c = G.ultCut, u = c.t, ease = (v) => 1 - Math.pow(1 - clamp(v, 0, 1), 3), OUT = 1.95;
      const x = u < 0.18 ? -VW + VW * ease(u / 0.18) : u > OUT ? VW * ease((u - OUT) / 0.25) : 0;
      const y = TOP + 8, h = 58, cx = x + VW / 2;
      if (u < 0.5) rect(UO, 0, TOP, VW, BAR_Y - TOP, '0;0;0', 0.18 * (1 - u / 0.5));
      rect(UO, x, y - 6, VW, h + 12, c.col, 0.16);                                   // soft colored glow
      rect(UO, x, y, VW, h, '10;10;20', 0.95);
      for (let j = 0; j < 4; j++) { const w = 560 - j * 120; rect(UO, cx - w / 2, y + 3, w, h - 6, c.col, 0.09); }   // glow behind the name
      rect(UO, x, y, VW, 3, c.col, 1); rect(UO, x, y + h - 3, VW, 3, c.col, 1);
      for (let k = 0; k < 5; k++) { rect(UO, x + 8 + k * 9, y + 6, 4, h - 12, c.col, 0.5 - k * 0.09); rect(UO, x + VW - 12 - k * 9, y + 6, 4, h - 12, c.col, 0.5 - k * 0.09); }
      for (let i = 0; i < 9; i++) { const lx = ((u * 900 + i * 170) % (VW + 200)) - 100 + x; rect(UO, lx, y + 9 + (i % 4) * 12, 80, 2, '255;255;255', 0.3); }
      if (u > 0.2 && u < 0.8) { const sx = cx - 320 + (u - 0.2) / 0.6 * 640; rect(UO, sx, y + 3, 28, h - 6, '255;255;255', 0.2); rect(UO, sx + 36, y + 3, 8, h - 6, '255;255;255', 0.14); }   // shine sweep
      if (u < 0.15) rect(UO, x, y, VW, h, '255;255;255', 0.55 * (1 - u / 0.15));   // entry flash
      const sc = 1 + 0.22 * Math.max(0, 1 - u / 0.3) + 0.025 * Math.sin(u * 10);
      txt('ultCutA', c.tower + '  ULTIMATE', x + 60, y + h / 2, { size: 15, mid: true, color: '230;230;240', z: 1200 });
      txt('ultCutS', c.name + '!', cx + 3, y + h / 2 + 3, { big: true, size: 36, align: 'center', mid: true, color: c.col, z: 1199, scale: sc });
      txt('ultCutB', c.name + '!', cx, y + h / 2, { big: true, size: 36, align: 'center', mid: true, color: '255;220;70', z: 1200, scale: sc });
    } else { txt('ultCutA', '', 0, 0, { z: 1200 }); txt('ultCutS', '', 0, 0, { z: 1199 }); txt('ultCutB', '', 0, 0, { z: 1200 }); }
    if (G.event === 'blizzard' && G.state === 'wave') rect(UP, 0, TOP, VW, BAR_Y - TOP, '225;240;255', 0.1);
    if (G.event === 'fog' && G.state === 'wave') rect(UP, 0, TOP, VW, BAR_Y - TOP, '200;205;215', 0.16);
    if (G.fadeIn > 0) rect(UO, 0, 0, VW, VH, '0;0;0', G.fadeIn);
    if (G.hurtFlash > 0) rect(UO, 0, 0, VW, VH, '255;0;0', 0.35 * G.hurtFlash);
    if (G.waveFlash > 0) { style(UO, '255;40;40', 0, '255;40;40', 0.8 * G.waveFlash, 24); UO.drawRectangle(12, 12, VW - 12, VH - 12); }
    if (G.darkFlash > 0) rect(UO, 0, 0, VW, VH, '0;0;0', 0.5 * G.darkFlash);
    if (G.iceFlash > 0) rect(UO, 0, 0, VW, VH, '170;230;255', 0.45 * G.iceFlash);
    if (G.lightning > 0) rect(UO, 0, 0, VW, VH, '230;235;255', 0.5 * G.lightning);
    if (G.paused && G.state !== 'won' && G.state !== 'lost') {
      rect(UO, 0, 0, VW, VH, '0;0;0', 0.6);
      txt('pauseT', 'PAUSED', 640, 320, { big: true, size: 64, align: 'center', mid: true, z: 1100 });
      txt('pauseS', 'Press P to continue', 640, 380, { size: 18, align: 'center', mid: true, z: 1100, color: '200;200;200' });
    }
    drawEnding();
    drawIntro();
    if (G.state === 'lost' && G.real - G.endT > 1.2) {
      const a = clamp((G.real - G.endT - 1.2) / 0.6, 0, 1);
      rect(UO, 0, 0, VW, VH, '0;0;0', 0.55 * a);
      const lines = 'Waves: ' + G.wave + (G.endless ? ' (ENDLESS - best ' + G.bestEndless + ')' : '/' + totalWaves) + '    Kills: ' + G.kills + '    Best combo: ' + G.bestCombo + '    Score: ' + G.score + (G.newBest ? '   NEW BEST!' : '');
      if (G.endState === 3) {
        rrect(UO, 340, 150, 600, 380, 16, '16;24;18', 0.95 * a, '120;255;140', a, 3);
        txt('endT', XMAS ? 'MERRY CHRISTMAS!' : 'VICTORY!', 640, 205, { big: true, size: 60, align: 'center', mid: true, z: 1100, color: '140;255;140', alpha: a });
        txt('endS', lines, 640, 262, { size: 14, align: 'center', mid: true, z: 1100, alpha: a });
        txt('endH', (XMAS ? 'You saved Christmas!\n' : '') + 'HARD MODE is waiting for you...\nDarkness, blood moons, hordes and the MASK KING.\nDo you dare?', 640, 318, { size: 16, align: 'center', mid: false, z: 1100, color: '255;150;150', alpha: a });
      } else {
        txt('endS', lines, 640, 222, { size: 16, align: 'center', mid: true, z: 1300, alpha: a, color: G.endState === 1 ? '255;180;180' : '255;240;160' });
      }
    }
  }


  // ------------------------------------------------------------------
  //  THE ENDING (victory celebration)
  // ------------------------------------------------------------------
  const END_CARD = 4.0, END_BTN = 9.5;
  function endTime() { return G.real - G.endT; }
  function updateEnding(dt) {
    if (G.state !== 'won') return;
    const t = endTime();
    if (G.mPress && t < END_BTN - 0.3) { G.endT -= (END_BTN - t); G.mPress = false; G.mRel = false; }
    if (!G.endMusic && t > 1.6) {
      G.endMusic = true;
      try { const so = gdjs.evtTools.sound; if (so.playMusicOnChannel) so.playMusicOnChannel(S, 'music_title.mp3', 1, true, 60, 1); } catch (e) {}
    }
    // fireworks
    G.fwT -= dt;
    if (G.fwT <= 0 && G.fw.length < 12) {
      G.fwT = rnd(0.25, 0.6);
      G.fw.push({ x: rnd(120, VW - 120), y: VH, ty: rnd(90, 330), vy: -rnd(520, 700), col: pick(XCOL.concat(['255;255;255', '255;160;60'])), sparks: null, t: 0 });
      snd(SFX.click, 30, 0.6, 0.15);
    }
    for (const f of G.fw) {
      f.t += dt;
      if (!f.sparks) {
        f.y += f.vy * dt;
        if (f.y <= f.ty) {
          f.sparks = [];
          const n = 46, sp = rnd(160, 260);
          for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; f.sparks.push({ x: f.x, y: f.y, vx: Math.cos(a) * sp * rnd(0.7, 1), vy: Math.sin(a) * sp * rnd(0.7, 1), t: 0 }); }
          f.t = 0;
          snd(SFX.boom, 45, rnd(1.3, 1.8), 0.08); snd(SFX.hit, 25, 2.5, 0.1);
        }
      } else {
        for (const s2 of f.sparks) { s2.t += dt; s2.x += s2.vx * dt; s2.y += s2.vy * dt; s2.vy += 120 * dt; s2.vx *= 0.985; s2.vy *= 0.985; }
        if (f.t > 1.6) f.done = true;
      }
    }
    G.fw = G.fw.filter((f) => !f.done);
    // Santa's sleigh drops presents
    const sx = -320 + (t - 0.8) * 260, sy = 138 + Math.sin(t * 2) * 14;
    G.sleighX = sx; G.sleighY = sy;
    if (t > 0.8 && sx > 60 && sx < VW - 60 && Math.random() < dt * 2.2) {
      G.sleighGifts.push({ x: sx - 40, y: sy + 20, vy: 40, ty: rnd(TOP + 120, BAR_Y - 40), col: pick(XCOL), w: rnd(22, 32) });
    }
    if (t > 0.8 && sx > 100 && sx < VW && t - G.hoT > 1.3) { G.hoT = t; floatText(sx + 40, sy - 36, 'HO HO HO!', '255;255;255', 22, 1.2); snd(SFX.ok, 40, 0.7, 0); }
    for (const g of G.sleighGifts) {
      g.vy += 500 * dt; g.y += g.vy * dt;
      if (g.y >= g.ty) { g.done = true; if (G.groundGifts.length < 30) G.groundGifts.push(g); burst(g.x, g.y, 8, '255;255;255', 100, 3, 0.4); }
    }
    G.sleighGifts = G.sleighGifts.filter((g) => !g.done);
    // score card ticks
    const shown = Math.floor(clamp((t - END_CARD - 0.4) / 0.55, 0, 7));
    if (shown > G.tick) { G.tick = shown; snd(shown >= 5 ? SFX.coins : SFX.click, 80, 1 + shown * 0.08, 0); }
  }
  function drawSleigh(p, x, y, t) {
    // reindeer (Rudolph in front)
    for (let i = 3; i >= 0; i--) {
      const rx = x + 120 + i * 62, ry = y + Math.sin(t * 8 + i) * 4;
      line(p, x + 60, y + 4, rx - 18, ry + 2, '120;80;40', 0.9, 2);
      ellipse(p, rx, ry, 44, 20, '140;90;50', 1);
      circle(p, rx + 24, ry - 10, 9, '150;100;55', 1);
      line(p, rx + 24, ry - 18, rx + 18, ry - 32, '90;60;30', 1, 3); line(p, rx + 28, ry - 18, rx + 34, ry - 32, '90;60;30', 1, 3);
      const leg = Math.sin(t * 14 + i) * 6;
      line(p, rx - 12, ry + 8, rx - 14 + leg, ry + 22, '110;70;40', 1, 3); line(p, rx + 12, ry + 8, rx + 14 - leg, ry + 22, '110;70;40', 1, 3);
      if (i === 3) { circle(p, rx + 33, ry - 9, 9 + 2 * Math.sin(t * 10), '255;40;40', 0.35); circle(p, rx + 33, ry - 9, 4.5, '255;50;50', 1); }
    }
    // sleigh + Santa
    circle(p, x + 8, y - 22, 16, '150;100;50', 1);                // sack
    circle(p, x + 30, y - 20, 16, '220;30;40', 1);                // Santa body
    circle(p, x + 32, y - 42, 10, '255;210;180', 1);              // face
    ellipse(p, x + 34, y - 34, 18, 12, '255;255;255', 1);         // beard
    rect(p, x + 22, y - 54, 20, 7, '220;30;40', 1); circle(p, x + 44, y - 56, 4, '255;255;255', 1);
    rrect(p, x - 20, y - 14, 90, 26, 10, '200;30;40', 1, '255;210;80', 1, 3);
    line(p, x - 24, y + 18, x + 80, y + 18, '255;210;80', 1, 4); line(p, x + 80, y + 18, x + 90, y + 8, '255;210;80', 1, 4);
    for (let i = 0; i < 6; i++) circle(p, x - 30 - i * 16, y + Math.sin(t * 6 + i) * 6, 3 - i * 0.4, '255;240;160', 0.8 - i * 0.12);  // sparkle trail
  }
  function drawEnding() {
    if (G.state !== 'won') return;
    const t = endTime(), T = G.real;
    // fireworks
    for (const f of G.fw) {
      if (!f.sparks) { circle(UO, f.x, f.y, 3, '255;240;200', 1); line(UO, f.x, f.y, f.x, f.y + 24, '255;200;120', 0.5, 2); }
      else for (const s2 of f.sparks) { const a = clamp(1 - f.t / 1.6, 0, 1); circle(UO, s2.x, s2.y, 3.4, f.col, a); circle(UO, s2.x, s2.y, 9, f.col, a * 0.25); }
    }
    if (t > 0.8 && G.sleighX < VW + 400) drawSleigh(UO, G.sleighX, G.sleighY, T);
    for (const g of G.sleighGifts) present(UO, g.x, g.y, g.w, g.w * 0.85, g.col);
    // title
    if (t > 2.2) {
      const a = clamp((t - 2.2) / 0.5, 0, 1), sc = 1 + 0.5 * (1 - easeOut(a));
      txt('enT', HARD ? 'YOU SURVIVED THE NIGHT!' : (XMAS ? 'YOU SAVED CHRISTMAS!' : 'VICTORY!'), 640, 196, { big: true, size: 54, align: 'center', mid: true, color: '255;225;90', alpha: a, scale: sc, z: 1150 });
      txt('enS', HARD ? (XMAS ? '...the sun rises, and Christmas is saved!' : '...the sun rises. You made it!') : (XMAS ? (G.lives >= G.maxLives ? 'Every present is safe! Merry Christmas!' : 'You saved ' + G.lives + (G.lives > 1 ? ' presents' : ' present') + '! Merry Christmas!') : 'The zombies are gone!'), 640, 244,
        { size: 18, align: 'center', mid: true, color: '255;255;255', alpha: a, z: 1150 });
    }
    // score card
    if (t > END_CARD) {
      const a = clamp((t - END_CARD) / 0.4, 0, 1), x = 400, y = 276, w = 480, h = 300;
      rrect(UO, x, y + (1 - a) * 30, w, h, 16, '14;18;30', 0.92 * a, '255;215;90', a, 3);
      const rows = [
        ['Waves cleared', G.wave + ' / ' + totalWaves],
        ['Zombies defeated', String(G.kills)],
        ['Best combo', 'x' + G.bestCombo],
        [XMAS ? 'Presents saved' : 'Lives left', G.lives + '  (+' + G.lives * 300 + ')'],
      ];
      const shown = Math.floor(clamp((t - END_CARD - 0.4) / 0.55, 0, 7));
      rows.forEach((r, i) => {
        if (i >= shown) return;
        txt('enR' + i, r[0], x + 30, y + 22 + i * 32, { size: 17, color: '210;210;230', z: 1150 });
        txt('enV' + i, r[1], x + w - 30, y + 22 + i * 32, { size: 17, align: 'right', color: '255;255;255', z: 1150 });
      });
      if (shown >= 5) {
        const k = clamp((t - END_CARD - 0.4 - 4 * 0.55) / 1.2, 0, 1);
        line(UO, x + 30, y + 156, x + w - 30, y + 156, '255;215;90', 0.6, 2);
        txt('enSc', 'SCORE  ' + Math.round(G.score * easeOut(k)), 640, y + 182, { big: true, size: 34, align: 'center', mid: true, color: '255;225;90', z: 1150 });
      }
      if (shown >= 6) {
        for (let i = 0; i < 3; i++) {
          const on = i < G.stars, sx = 640 + (i - 1) * 64, sy = y + 238;
          const pop = clamp((t - END_CARD - 0.4 - 5 * 0.55 - i * 0.25) / 0.25, 0, 1);
          const r = 24 * (on ? 1 + 0.3 * Math.sin(pop * Math.PI) : 1) * (pop > 0 ? 1 : 0.0001);
          if (UO.drawStar) { style(UO, on ? '255;215;60' : '60;60;70', 1, on ? '255;250;200' : '90;90;100', 1, 2); UO.drawStar(sx, sy, 5, r, r * 0.45, -90); }
          else circle(UO, sx, sy, r * 0.8, on ? '255;215;60' : '60;60;70', 1);
        }
      }
      if (shown >= 7 && G.newBest) txt('enNB', 'NEW BEST!', x + w - 10, y - 26, { big: true, size: 22, align: 'right', color: '255;90;90', z: 1160, scale: 1 + 0.12 * Math.sin(T * 8) });
    }
    // buttons + credits
    if (t > END_BTN) {
      const bw = 200, by = 596;
      if (t < END_BTN + 0.4) G.mRel = false;
      const btns = [['ENDLESS MODE', 4, '110;50;160']].concat(HARD ? [['PLAY AGAIN', 1, '40;110;60'], ['MENU', 2, '60;60;90']] : [['PLAY HARD MODE', 3, '140;30;30'], ['PLAY AGAIN', 1, '40;110;60'], ['MENU', 2, '60;60;90']]);
      const total = btns.length * bw + (btns.length - 1) * 20;
      btns.forEach(([label, go, col], i) => {
        if (button('enB' + i, 640 - total / 2 + i * (bw + 20), by, bw, 48, label, { p: UO, color: col, size: 17, z: 1150, border: '255;255;255' })) {
          if (go === 4) { startEndless(); return; }
          try { gdjs.__emSkipIntro = go === 1; } catch (e) {}
          svar('GotoScene').setNumber(go); snd(SFX.click, 90, 1, 0);
        }
      });
      txt('enC', 'Thank you for playing Zombie Defense Tower!' + (XMAS ? '   Merry Christmas!' : ''), 640, 670, { size: 14, align: 'center', mid: true, color: '230;230;255', z: 1150, alpha: 0.7 + 0.3 * Math.sin(T * 2) });
    } else if (t > 1) txt('enSkip', 'click to skip', VW - 20, VH - 20, { size: 12, align: 'right', mid: true, color: '200;200;220', alpha: 0.6, z: 1150 });
  }


  // ------------------------------------------------------------------
  //  INTRO MOVIE (plays when the game starts; click / SPACE to skip)
  // ------------------------------------------------------------------
  const INTRO_SHOTS = HARD ? [
    { d: 4.0, text: 'Christmas Eve...\nthe darkest night of the year.', scene: 'village' },
    { d: 4.0, text: 'THE MASK KING is ANGRY.\nThe blood moon rises...', scene: 'graves' },
    { d: 4.0, text: 'Only 5 presents are left.\nNo mistakes this time.', scene: 'tree' },
    { d: 4.0, text: 'Build fast...\nthey will NOT wait for you!', scene: 'towers' },
    { d: 3.6, text: '', scene: 'go', big: 'SURVIVE THE NIGHT!' },
  ] : [
    { d: 4.0, text: 'December 24th...\nChristmas Eve.', scene: 'village' },
    { d: 4.0, text: 'But THE MASK KING\nwoke up the zombies...', scene: 'graves' },
    { d: 4.0, text: 'They want to steal ALL\nthe Christmas presents!', scene: 'tree' },
    { d: 4.0, text: 'Build towers\nand protect the tree!', scene: 'towers' },
    { d: 3.6, text: '', scene: 'go', big: 'SAVE CHRISTMAS!' },
  ];
  const INTRO_LEN = INTRO_SHOTS.reduce((a, b) => a + b.d, 0);
  let skipIntro = false;
  try { skipIntro = !!gdjs.__emSkipIntro; gdjs.__emSkipIntro = false; } catch (e) {}
  G.intro = skipIntro ? null : { t: 0, shot: -1 };
  function endIntro() {
    G.intro = null; G.fadeIn = 1;
    if (G.helpPending) { G.helpOpen = true; G.helpPending = false; }
    else if (MODE.countdown) msg('The first wave comes soon... build fast!', '255;140;140', 5);
    else msg(XMAS ? 'Protect the Christmas tree! Build towers, then press NEXT WAVE.' : 'Build towers, then press NEXT WAVE.', '220;255;220', 5);
  }
  function updateIntro(dt) {
    const I = G.intro;
    if (!I) return;
    if (G.mRel || G.kp.Space || G.kp.Escape) { G.mRel = false; if (I.t < INTRO_LEN - 3.6) I.t = INTRO_LEN - 3.6; else { endIntro(); return; } }
    I.t += dt;
    if (I.t >= INTRO_LEN) { endIntro(); return; }
    let acc = 0, idx = 0;
    for (; idx < INTRO_SHOTS.length; idx++) { if (I.t < acc + INTRO_SHOTS[idx].d) break; acc += INTRO_SHOTS[idx].d; }
    I.local = I.t - acc; I.idx = idx;
    if (idx !== I.shot) {
      I.shot = idx;
      const sc = INTRO_SHOTS[idx].scene;
      if (sc === 'graves') { snd(SFX.boomLow, 90, 0.35, 0); shake(0.5); }
      if (sc === 'towers') snd(SFX.ok, 70, 0.9, 0);
      if (sc === 'go') { snd(SFX.fanfare, 100, 1, 0); snd(SFX.boomBig, 60, 0.8, 0); }
    }
    const txtLen = INTRO_SHOTS[idx].text.length, shown = Math.floor(I.local * 28);
    if (shown < txtLen && shown !== I.lastChar) { I.lastChar = shown; snd(SFX.click, 18, 2.2, 0.05); }
  }
  function drawIntro() {
    const I = G.intro;
    if (!I || I.idx == null) return;
    const sh = INTRO_SHOTS[I.idx], u = I.local, T = G.real, P2 = UO;
    // sky
    const red = HARD && sh.scene !== 'village';
    const top = red ? [25, 4, 12] : [6, 8, 30], bot = red ? [85, 15, 25] : [40, 50, 105];
    for (let i = 0; i < 12; i++) { const k = i / 11; rect(P2, 0, i * 50, VW, 51, top.map((v, j) => Math.round(v + (bot[j] - v) * k)).join(';'), 1); }
    for (let i = 0; i < 70; i++) circle(P2, (i * 197) % VW, (i * 89) % 380 + 20, 1 + (i % 3) * 0.6, '255;255;240', 0.4 + 0.5 * Math.abs(Math.sin(T * 1.5 + i)));
    const mc = red ? '220;50;40' : '250;245;225';
    circle(P2, 1060, 140, 95, red ? '200;30;30' : '200;220;255', 0.12); circle(P2, 1060, 140, 62, mc, 1);
    // ground
    rect(P2, 0, 540, VW, 180, sh.scene === 'graves' && HARD ? '60;40;45' : '225;232;250', 1);
    for (let i = 0; i < 26; i++) ellipse(P2, i * 52 + 20, 542, 46, 12, sh.scene === 'graves' && HARD ? '60;40;45' : '225;232;250', 1);
    if (sh.scene === 'village') {
      [[160, 120], [330, 150], [520, 110], [700, 140], [880, 125]].forEach(([x, h], i) => {
        rect(P2, x - 60, 540 - h, 120, h, '25;20;40', 1);
        line(P2, x - 70, 540 - h, x, 540 - h - 60, '40;25;40', 1, 14); line(P2, x + 70, 540 - h, x, 540 - h - 60, '40;25;40', 1, 14);
        line(P2, x - 70, 540 - h - 4, x, 540 - h - 64, '255;255;255', 0.9, 4); line(P2, x + 70, 540 - h - 4, x, 540 - h - 64, '255;255;255', 0.9, 4);
        const lit = 0.75 + 0.25 * Math.sin(T * 3 + i);
        rect(P2, x - 40, 540 - h + 25, 24, 24, '255;210;120', lit); rect(P2, x + 16, 540 - h + 25, 24, 24, '255;210;120', lit);
      });
      xmasTree(P2, 1150, 545, 1.2, T);
    } else if (sh.scene === 'graves') {
      [[250, 540], [430, 540], [640, 540], [850, 540], [1040, 540]].forEach(([x, y], i) => {
        rrect(P2, x - 26, y - 70, 52, 70, 20, '70;65;90', 1);
        const rise = clamp((u - 0.3 - i * 0.25) / 1.2, 0, 1);
        if (rise > 0) {
          spr('inZ' + i, 'Zombie', x, y - 10 - rise * 60, { scale: 1.3, angle: -90 + Math.sin(T * 8 + i) * 10, z: 1050, tint: HARD ? '255;150;150' : '255;255;255' });
          circle(P2, x, y - 4, 40 * rise, '0;0;0', 0.6);
          circle(P2, x - 8, y - 30 - rise * 60, 3, '255;30;30', rise); circle(P2, x + 8, y - 30 - rise * 60, 3, '255;30;30', rise);
        }
      });
      if (HARD) rect(P2, 0, 0, VW, VH, '255;0;0', 0.08 + 0.06 * Math.sin(T * 6));
    } else if (sh.scene === 'tree') {
      xmasTree(P2, 1000, 545, 1.8, T);
      const n = HARD ? 5 : 9;
      for (let i = 0; i < n; i++) present(P2, 900 + (i % 5) * 50, 555 - Math.floor(i / 5) * 22, 34, 26, XCOL[i % 5]);
      for (let i = 0; i < 5; i++) {
        const x = -80 + u * 170 + i * 110 - (i % 2) * 30;
        spr('inZ' + i, 'Zombie', x, 515 + (i % 2) * 32, { scale: 1.2 + (i === 2 ? 0.4 : 0), angle: Math.sin(T * 7 + i) * 8, z: 1050, tint: ['255;255;255', '255;225;110', '215;95;95', '110;255;150', '185;115;255'][i] });
      }
    } else if (sh.scene === 'towers') {
      for (let i = 0; i < 3; i++) {
        const x = 360 + i * 280, drop = clamp((u - i * 0.35) / 0.35, 0, 1), y = 500 - (1 - easeOut(drop)) * 500;
        if (drop <= 0) continue;
        if (drop >= 1 && !I['td' + i]) { I['td' + i] = 1; snd(SFX.boom, 60, 1.2, 0); shake(0.25); burst(x, 530, 10, '255;255;255', 150, 4, 0.5); }
        const d = TOWERS[[0, 1, 4][i]];
        spr('inTB' + i, 'TowerBase', x, y, { scale: 0.8, tint: d.base, z: 1050 });
        spr('inTH' + i, 'TowerHead1', x, y, { sx: d.sx * 1.2, sy: d.sy * 1.2, tint: d.tint, z: 1051, angle: drop >= 1 ? 180 + Math.sin(T * 3 + i) * 20 : -90 });
      }
      for (const p of G.parts) circle(P2, p.x, p.y, p.size, p.col, 1 - p.t / p.life);
    } else if (sh.scene === 'go') {
      const k = clamp(u / 0.35, 0, 1);
      rect(P2, 0, 0, VW, VH, '255;255;255', 0.35 * (1 - k));
      xmasTree(P2, 640, 600, 1.6, T);
      txt('inBig', sh.big, 640, 250, { big: true, size: 72, align: 'center', mid: true, color: HARD ? '255;80;80' : '255;225;90', scale: 1 + 0.5 * (1 - easeOut(k)), z: 1100 });
      if (u > 0.9) txt('inGo', "LET'S GO!", 640, 350, { big: true, size: 44, align: 'center', mid: true, color: '255;255;255', scale: 1 + 0.08 * Math.sin(T * 10), z: 1100 });
    }
    for (const f of SNOW) circle(P2, f.x, f.y, f.r, '255;255;255', 0.8);
    // cinema bars + subtitle (typewriter)
    rect(P2, 0, 0, VW, 54, '0;0;0', 1); rect(P2, 0, VH - 120, VW, 120, '0;0;0', 0.85);
    if (sh.text) txt('inTxt', sh.text.slice(0, Math.floor(u * 28)), 640, VH - 62, { size: 26, align: 'center', mid: true, color: '255;255;255', z: 1100 });
    // fades between shots
    const fade = Math.max(clamp(1 - u / 0.3, 0, 1), clamp(1 - (sh.d - u) / 0.3, 0, 1) * (I.idx < INTRO_SHOTS.length - 1 ? 1 : 0));
    rect(P2, 0, 0, VW, VH, '0;0;0', fade);
    txt('inSkip', 'click or SPACE to skip', VW - 16, 27, { size: 12, align: 'right', mid: true, color: '170;170;190', z: 1100 });
  }

  // ------------------------------------------------------------------
  //  WORLD DRAWING (main layer)
  // ------------------------------------------------------------------
  function drawWorld() {
    const T = G.real;
    if (GA && !G.groundPainted) { G.groundPainted = true; if (GA.clear) GA.clear(); paintGround(GA); }
    if (GA) for (const k of GROUND.sparkles) { const v = Math.sin(T * 2.2 * k.s + k.p); if (v > 0.86) { const r = 3.5 * (v - 0.86) / 0.14; line(GP, k.x - r, k.y, k.x + r, k.y, '255;255;255', 0.9, 1.5); line(GP, k.x, k.y - r, k.x, k.y + r, '255;255;255', 0.9, 1.5); } }
    if (XMAS) {
      if (!GA) for (const p of PATCHES) { ellipse(GP, p.x, p.y, p.w, p.h, '255;255;255', 0.45); ellipse(GP, p.x - p.w * 0.15, p.y - 2, p.w * 0.55, p.h * 0.6, '255;255;255', 0.5); }
      ellipse(GP, TREE.x, TREE.y + 4, 150, 34, '255;255;255', 0.7);
      if (G.state === 'won') { circle(GP, TREE.x, TREE.y - 60, 110 + 10 * Math.sin(T * 3), '255;230;120', 0.18); circle(GP, TREE.x, TREE.y - 60, 70, '255;240;170', 0.15); }
      xmasTree(GP, TREE.x, TREE.y, 1.1, T);
      const n = Math.min(G.lives, 12);
      for (let i = 0; i < n; i++) present(GP, TREE.x - 60 + (i % 6) * 24 - (i >= 6 ? 0 : 0), TREE.y + 8 - (i >= 6 ? 14 : 0), 18, 14, XCOL[i % 5]);
    }
    for (const s of G.stains) ellipse(GP, s.x, s.y, s.w, s.h, s.col, 0.5 * clamp(s.life / 8, 0, 1));
    if (G.groundGifts) for (const g of G.groundGifts) present(GP, g.x, g.y, g.w, g.w * 0.85, g.col);
    // spawn warning
    const warn = G.launch > 0 || (MODE.countdown && G.countdownOn && G.cd < 5 && G.wave < maxW()) || (G.queue.length && G.state === 'wave' && G.spawnT > 0.5 && G.queue.length > 3);
    if (warn && P.segs.length) {
      const s = P.segs[0], pul = 0.5 + 0.5 * Math.sin(T * 10);
      circle(GP, s.ax, s.ay, 34 + 8 * pul, '255;30;30', 0.25 + 0.2 * pul);
      for (let i = 0; i < 4; i++) {
        const k = ((T * 120 + i * 50) % 200) + 30, cx = s.ax + s.ux * k, cy = s.ay + s.uy * k;
        const a = s.ang * Math.PI / 180, lx = Math.cos(a + 2.5) * 14, ly = Math.sin(a + 2.5) * 14, rx = Math.cos(a - 2.5) * 14, ry = Math.sin(a - 2.5) * 14;
        line(GP, cx, cy, cx + lx, cy + ly, '255;60;60', 0.8, 4); line(GP, cx, cy, cx + rx, cy + ry, '255;60;60', 0.8, 4);
      }
    }
    for (const t of G.towers) {
      ellipse(GP, t.x + 6, t.y + 24, 84, 26, '60;80;115', 0.26);       // soft shadow on the snow
      circle(GP, t.x, t.y + 6, 41, '74;82;100', 1);                       // stone platform side
      circle(GP, t.x, t.y, 40, '120;130;150', 1);                         // platform top
      ring(GP, t.x, t.y, 39, t.def.color, 0.75, 3);                       // tower colour trim
      ellipse(GP, t.x - 18, t.y - 32, 30, 9, '247;250;255', 0.95); ellipse(GP, t.x + 20, t.y - 29, 20, 7, '247;250;255', 0.9);   // snow on the rim
      if (t.def.key === 'frost') ring(GP, t.x, t.y, stats(t).range, '150;235;255', 0.1 + 0.05 * Math.sin(T * 3 + t.id), 2);
    }
    for (const z of G.zombies) {
      ellipse(GP, z.x + 3, z.y + 16 * z.def.scale, 36 * z.def.scale, 12 * z.def.scale, '40;30;30', z.phased ? 0.08 : 0.3);
      if (!z.phased && !G.paused && G.state === 'wave' && !(z.freezeT > 0) && Math.random() < 0.025 * G.speed) burst(z.x + rnd(-8, 8), z.y + 14 * z.def.scale, 1, '240;245;252', 22, rnd(2, 3.5), 0.45, 0.4);
    }
    for (const p of G.projs) if ((p.k === 'shell' || p.k === 'snow') && !(p.t < 0)) {
      if (p.k === 'snow') { const u = Math.min(1, p.t / p.dur); ellipse(GP, p.gx, p.gy + 4, 6 + 8 * u, 3 + 3 * u, '0;0;0', 0.12 + 0.25 * u); }
      else ellipse(GP, p.gx, p.gy, p.mini ? 8 : 14, p.mini ? 4 : 6, '0;0;0', 0.35);
    }
    // new zombie looks: guard aura, shield bubble, swift trail, leaper shadow
    for (const z of G.zombies) {
      if (z.phased) continue;
      const sc = z.def.scale;
      if (z.def.guard) { circle(GP, z.x, z.y, 90, '120;170;255', 0.07); ring(GP, z.x, z.y, 88 + 3 * Math.sin(T * 3), '120;170;255', 0.35, 2); }
      if (z.guardT > 0 && !z.def.guard) ring(FX, z.x, z.y, 17 * sc, '140;190;255', 0.55, 2);
      if (z.shield > 0) { circle(FX, z.x, z.y - (z.hopY || 0), 24 * sc, '170;220;255', 0.16); ring(FX, z.x, z.y - (z.hopY || 0), 24 * sc + Math.sin(T * 6) , '200;235;255', 0.7, 2); }
      if (z.trait === 'swift' && Math.random() < 0.35) burst(z.x, z.y, 1, '255;255;255', 10, 2, 0.3);
      if (z.hopY > 0) ellipse(GP, z.x, z.y + 6, 20 * sc, 7 * sc, '0;0;0', 0.3);
      if (z.def.leap && !(z.leapT > 0) && z.leapCd < 0.5 && z.freezeT <= 0 && !(z.slowT > 0)) ring(FX, z.x, z.y, 18 * sc, '255;230;160', 0.6, 2);
    }
    // elite rings under upgraded zombies
    for (const z of G.zombies) if (z.elite && !z.phased) { const c = z.elite === 2 ? '255;60;50' : '255;210;60', r = 19 * z.def.scale + 2 * Math.sin(T * 5 + z.id);
      circle(GP, z.x, z.y + 3, r, c, 0.18); ring(GP, z.x, z.y + 3, r, c, 0.85, 3); }
    // combo links: a soft line between towers that help each other
    if (G.links && G.state !== 'won') for (const k of G.links) {
      line(GP, k.a.x, k.a.y, k.b.x, k.b.y, k.c.col, 0.22 + 0.08 * Math.sin(T * 3), 4);
      const u = (T * 0.6) % 1; circle(GP, lerp(k.a.x, k.b.x, u), lerp(k.a.y, k.b.y, u), 3, k.c.col, 0.7);
    }
    // range of selected tower
    if (G.sel) {
      const r = stats(G.sel).range;
      if (r) { circle(GP, G.sel.x, G.sel.y, r, G.sel.def.color, 0.08); ring(GP, G.sel.x, G.sel.y, r, G.sel.def.color, 0.7, 2); }
    }
    // build ghost
    if (G.build >= 0 && G.ghost && !G.ghost.over) {
      const g = G.ghost, d = TOWERS[G.build], ok = g.why === '';
      const r = d.range || 40, col = ok ? '120;255;140' : '255;70;70';
      circle(GP, g.x, g.y, r, col, 0.1); ring(GP, g.x, g.y, r, col, 0.7, 2);
      spr('ghB', 'TowerBase', g.x, g.y, { layer: '', scale: 0.6, tint: ok ? d.base : '255;90;90', alpha: 0.6, z: 2900 });
      spr('ghH', 'TowerHead1', g.x, g.y, { layer: '', sx: d.sx, sy: d.sy, tint: ok ? d.tint : '255;90;90', alpha: 0.6, z: 2901, angle: -90 });
      if (!ok && g.why !== '...') txt('ghW', g.why, g.x, g.y - 62, { layer: '', size: 13, align: 'center', mid: true, color: '255;130;130', z: 3600 });
      // COMBO HINT: partners glow with a soft circle; inside it, a live link shows the combo you would get
      let hint = '';
      for (const c of COMBOS) {
        const want = c.a === d.key ? c.b : c.b === d.key ? c.a : null;
        if (!want) continue;
        for (const o of G.towers) {
          if (o.def.key !== want) continue;
          const pul = 0.5 + 0.5 * Math.sin(T * 3 + o.id);
          circle(GP, o.x, o.y, COMBO_R, c.col, 0.05 + 0.04 * pul); ring(GP, o.x, o.y, COMBO_R, c.col, 0.25 + 0.2 * pul, 2);
          if (ok && dist(g.x, g.y, o.x, o.y) <= COMBO_R) {
            line(GP, g.x, g.y, o.x, o.y, c.col, 0.45 + 0.35 * pul, 4);
            const u = (T * 1.2) % 1; circle(GP, lerp(g.x, o.x, u), lerp(g.y, o.y, u), 4, c.col, 0.9);
            if (!hint) hint = 'COMBO: ' + c.name + '!';
          }
        }
      }
      txt('ghC', hint, g.x, g.y - 62, { layer: '', size: 15, align: 'center', mid: true, color: '170;230;255', z: 3600, scale: 1 + 0.06 * Math.sin(T * 6) });
    } else txt('ghC', '', 0, 0, { layer: '' });
    // gifts: drop in with a bounce, wobble, sparkle, blink before they vanish
    for (const g of G.gifts) {
      const bounce = g.t < 0.5 ? Math.abs(Math.cos(g.t * 9)) * 26 * (1 - g.t / 0.5) : 0;
      const blink = g.t > GIFT_LIFE - 2 && Math.sin(g.t * 20) > 0;
      if (blink) continue;
      const wob = Math.sin(g.t * 6 + g.id) * 2, y = g.y - bounce;
      ellipse(GP, g.x, g.y + 12, 24, 6, '0;0;0', 0.25);
      present(FX, g.x + wob, y, 28, 22, g.col);
      if (Math.sin(g.t * 3 + g.id) > 0.97) fxStar(g.x + 10, y - 18, 10, '255;255;220', 0.3);
      if (dist(G.wx, G.wy, g.x, g.y) < 30) ring(FX, g.x, y, 24, '255;255;255', 0.8, 2);
    }
    if (G.state === 'wave' || G.state === 'prep') {
    }
    if (bellReady() && G.state !== 'won' && G.state !== 'lost') {
      const pu = 0.5 + 0.5 * Math.sin(T * 4);
      circle(GP, TREE.x, TREE.y - 50, 70 + 6 * pu, '255;220;90', 0.12 + 0.08 * pu); ring(GP, TREE.x, TREE.y - 50, 70 + 6 * pu, '255;220;90', 0.6, 3);
      if (dist(G.wx, G.wy, TREE.x, TREE.y - 40) < 70) ring(FX, TREE.x, TREE.y - 50, 80, '255;255;255', 0.8, 2);
    }
    if (G.bellT > 0) for (const t of G.towers) if (Math.random() < 0.05) burst(t.x + rnd(-15, 15), t.y - 20, 1, '255;225;100', 20, 3, 0.6, -0.4);
    // snowball hover: a small ring on the zombie under the mouse
    if (G.state === 'wave' && G.build < 0 && !G.aim && !overUI()) {
      let hz = null, hd = 38; for (const z of G.zombies) { if (!z.alive || z.phased) continue; const d = dist(G.wx, G.wy, z.x, z.y); if (d < hd) { hd = d; hz = z; } }
      if (hz && !G.towers.some((t) => dist(G.wx, G.wy, t.x, t.y) < 40)) ring(FX, hz.x, hz.y, 22 * hz.def.scale, '255;255;255', G.snowCd > 0 ? 0.25 : 0.8, 2);
    }
    // airstrike aim
    if (G.aim === 'airstrike' && !overUI()) {
      const pul = 0.5 + 0.5 * Math.sin(T * 8);
      circle(FX, G.wx, G.wy, 150, '255;40;40', 0.08 + 0.05 * pul); ring(FX, G.wx, G.wy, 150, '255;60;60', 0.9, 3);
      line(FX, G.wx - 24, G.wy, G.wx + 24, G.wy, '255;80;80', 1, 2); line(FX, G.wx, G.wy - 24, G.wx, G.wy + 24, '255;80;80', 1, 2);
      txt('aimT', 'CLICK TO BOMB', G.wx, G.wy - 170, { layer: '', size: 14, align: 'center', mid: true, color: '255;120;120', z: 3600 });
    }
    for (const s of G.strikes) {
      const u = 1 - s.t / 0.9;
      circle(GP, s.x, s.y, 150 * (1 - u * 0.6), '255;0;0', 0.12 + 0.2 * u); ring(GP, s.x, s.y, 150, '255;50;50', 0.8, 3);
      circle(FX, s.x + 60 * (1 - u), s.y - 500 * (1 - u), 10, '40;40;40', 1);
    }
    // projectiles
    for (const p of G.projs) {
      if (p.k === 'spit') { circle(FX, p.x, p.y, 8, '120;200;30', 0.6); circle(FX, p.x, p.y, 5, '200;255;80', 1); }
      else if (p.mini && !(p.t < 0)) { circle(FX, p.x, p.y, 6, '40;35;30', 1); circle(FX, p.x - 1.5, p.y - 1.5, 2, '255;190;90', 0.9); }
      else if (p.k === 'snow') {
        const u = Math.min(1, p.t / p.dur), r = 8 - 1.5 * u;   // small round snowball, shaded like a ball
        (p.hist || []).forEach((h, i) => circle(FX, h[0], h[1], r * (0.3 + 0.08 * i), '235;245;255', 0.08 + 0.06 * i));
        circle(FX, p.x + 0.8, p.y + 1.2, r + 0.6, '95;120;165', 0.9);                 // dark edge (shadow side)
        const L = [[1, '165;188;220'], [0.82, '200;218;240'], [0.62, '228;238;250'], [0.42, '246;250;255']];
        for (const [k, col] of L) circle(FX, p.x - r * (1 - k) * 0.45, p.y - r * (1 - k) * 0.5, r * k, col, 1);   // light comes from the top-left
        circle(FX, p.x - r * 0.38, p.y - r * 0.42, r * 0.2, '255;255;255', 1);         // shiny spot
      }
      else if (p.k === 'shard') { circle(FX, p.x, p.y, 7, '150;235;255', 0.35); const a = (p.ang || 0) * Math.PI / 180; line(FX, p.x, p.y, p.x - Math.cos(a) * 22, p.y - Math.sin(a) * 22, '200;245;255', 0.45, 3); }
      else if (p.k === 'bullet') { const a = (p.ang || 0) * Math.PI / 180; line(FX, p.x, p.y, p.x - Math.cos(a) * 18, p.y - Math.sin(a) * 18, '255;220;120', 0.5, 2.5); }
    }
    // effects
    for (const f of G.fx) {
      if (f.t < 0) continue;   // delayed effect, not started yet
      const u = clamp(f.t / f.life, 0, 1), a = 1 - u;
      if (f.k === 'boom') {
        circle(FX, f.x, f.y, f.r * (0.35 + 0.65 * easeOut(u)), f.col || '255;190;80', 0.55 * a);
        circle(FX, f.x, f.y, f.r * 0.45 * a, '255;250;220', 0.8 * a);
        ring(FX, f.x, f.y, f.r * easeOut(u), '255;120;40', a, 4);
      } else if (f.k === 'ring') ring(FX, f.x, f.y, lerp(f.r0, f.r1, easeOut(u)), f.col, a, f.w);
      else if (f.k === 'splat') {
        const e = easeOut(Math.min(1, u * 3));
        ellipse(FX, f.x, f.y, 14 + 30 * e, 8 + 12 * e, '255;255;255', 0.92 * a);
        for (let i = 0; i < f.a.length; i++) { const d = f.r[i] * e; circle(FX, f.x + Math.cos(f.a[i]) * d, f.y + Math.sin(f.a[i]) * d * 0.6, 4.5 * a + 1.5, '250;252;255', a); }
      }
      else if (f.k === 'tracer') { line(FX, f.x1, f.y1, f.x2, f.y2, f.col, a, 5 * a + 1); line(FX, f.x1, f.y1, f.x2, f.y2, '255;255;255', a, 1.5); }
      else if (f.k === 'bolt') {
        for (let i = 0; i < f.pts.length - 1; i++) {
          const p1 = f.pts[i], p2 = f.pts[i + 1];
          line(FX, p1[0], p1[1], p2[0], p2[1], '190;110;255', 0.5 * a, 7);
          line(FX, p1[0], p1[1], p2[0], p2[1], '245;230;255', a, 2.5);
        }
      } else if (f.k === 'muzzle') circle(FX, f.x, f.y, 9 * a + 3, f.col, a);
      else if (f.k === 'star') {           // twinkle: a 4-point star that pops and fades
        const sz = f.size * (u < 0.25 ? u / 0.25 : 1 - (u - 0.25) * 0.6);
        line(FX, f.x - sz, f.y, f.x + sz, f.y, f.col, a, 3); line(FX, f.x, f.y - sz, f.x, f.y + sz, f.col, a, 3);
        line(FX, f.x - sz * 0.45, f.y - sz * 0.45, f.x + sz * 0.45, f.y + sz * 0.45, '255;255;255', a, 2);
        line(FX, f.x - sz * 0.45, f.y + sz * 0.45, f.x + sz * 0.45, f.y - sz * 0.45, '255;255;255', a, 2);
        circle(FX, f.x, f.y, sz * 0.25, '255;255;255', a);
      } else if (f.k === 'shards') {       // ice / glass shatter lines
        for (const an of f.a) { const r0 = 6 + 20 * easeOut(u), r1 = r0 + f.len * a; line(FX, f.x + Math.cos(an) * r0, f.y + Math.sin(an) * r0, f.x + Math.cos(an) * r1, f.y + Math.sin(an) * r1, f.col, a, 2.5); }
      } else if (f.k === 'puff') circle(FX, f.x, f.y + f.vy * f.t, f.r * (0.6 + 0.8 * easeOut(u)), f.col, 0.45 * a);
      else if (f.k === 'beam') {   // wide soft beam: grows fast, then thins out
        const g = u < 0.15 ? easeOut(u / 0.15) : 1 - easeOut((u - 0.15) / 0.85) * 0.9;
        line(FX, f.x1, f.y1, f.x2, f.y2, '120;180;255', 0.12 * g, 110 * g + 6);
        line(FX, f.x1, f.y1, f.x2, f.y2, '150;205;255', 0.22 * g, 70 * g + 4);
        line(FX, f.x1, f.y1, f.x2, f.y2, '200;230;255', 0.5 * g, 36 * g + 3);
        line(FX, f.x1, f.y1, f.x2, f.y2, '255;255;255', Math.min(1, g * 1.2), 12 * g + 2);
      }
      else if (f.k === 'plus') { const y = f.y - 34 * u, sz = 6; line(FX, f.x - sz, y, f.x + sz, y, f.col, a, 3.5); line(FX, f.x, y - sz, f.x, y + sz, f.col, a, 3.5); }
    }
    for (const p of G.parts) {
      const pa = 1 - p.t / p.life;
      if (p.sq) { const sz = p.size * (0.6 + 0.4 * Math.abs(Math.sin(p.rot + p.t * 9))); rect(FX, p.x - sz / 2, p.y - p.size / 2, sz, p.size, p.col, pa); }
      else circle(FX, p.x, p.y, p.size * (1 - 0.5 * p.t / p.life), p.col, pa);
    }
    // zombie bars & status
    for (const z of G.zombies) {
      const s = z.def.scale;
      if (z.def.boss === 3) {
        const a = z.ang * Math.PI / 180, px = -Math.sin(a), py = Math.cos(a), sc = z.def.scale;
        for (const side of [-1, 1]) {
          const bx = z.x + px * side * 10 * sc, by = z.y + py * side * 10 * sc;
          const mx = bx + px * side * 12 * sc - Math.cos(a) * 6 * sc, my = by + py * side * 12 * sc - Math.sin(a) * 6 * sc;
          line(FX, bx, by, mx, my, '40;25;20', 1, 6 * sc); line(FX, mx, my, mx - Math.cos(a) * 14 * sc + px * side * 4, my - Math.sin(a) * 14 * sc + py * side * 4, '30;20;15', 1, 3.5 * sc);
          circle(FX, z.x + Math.cos(a) * 9 * sc + px * side * 5 * sc, z.y + Math.sin(a) * 9 * sc + py * side * 5 * sc, 3 * sc, '255;40;20', 0.7 + 0.3 * Math.sin(T * 10));
        }
        if (z.dashWarn > 0 || z.dashT > 0) ring(FX, z.x, z.y, 40 * sc + 6 * Math.sin(T * 20), '255;100;40', 0.8, 4);
      } else if (XMAS && !z.phased) santaHat(FX, z);
      if (z.elite && !z.phased) for (let i = 0; i < z.elite; i++) circle(FX, z.x - (z.elite - 1) * 4 + i * 8, z.y - 30 * s - 16, 3, z.elite === 2 ? '255;70;60' : '255;215;60', 1);
      if (z.hp < z.maxHp || z.def.boss) {
        const w = z.def.boss ? 70 : 34 * s;
        bar(FX, z.x - w / 2, z.y - 30 * s - 8, w, z.def.boss ? 6 : 4, z.hp / z.maxHp, z.def.boss ? '230;50;50' : hpColor(z.hp / z.maxHp));
      }
      if (z.armor > 0) ring(FX, z.x, z.y, 22 * s, '200;210;230', 0.35, 2);
      if (z.freezeT > 0) circle(FX, z.x, z.y, 24 * s, '170;230;255', 0.45);
      else if (z.slowT > 0) ring(FX, z.x, z.y, 20 * s, '150;235;255', 0.6, 2);
      if (z.def.heal) ring(FX, z.x, z.y, 26 + 4 * Math.sin(T * 5), '110;255;150', 0.35, 2);
      if (z.def.boom) circle(FX, z.x, z.y, 10 * s, '255;120;30', 0.25 + 0.25 * Math.sin(T * 12 + z.id));
      if (z.enraged) ring(FX, z.x, z.y, 50 + 6 * Math.sin(T * 14), '255;40;40', 0.6, 4);
    }
    // tower bars & status
    for (const t of G.towers) {
      if (t.hp < t.maxHp) bar(FX, t.x - 26, t.y - 46, 52, 5, t.hp / t.maxHp, hpColor(t.hp / t.maxHp));
      for (let i = 0; i < t.lvl; i++) circle(FX, t.x - (t.lvl - 1) * 6 + i * 12, t.y + 36, 4, '255;215;60', 1);
      if (t.lvl >= 5) ring(FX, t.x, t.y, 44 + 3 * Math.sin(T * 4), '255;215;60', 0.5, 2);
      if (t.lvlFx > 0) ring(FX, t.x, t.y, 40 + 40 * (1 - t.lvlFx), '255;240;140', t.lvlFx, 4);
      if (t.chainT > 0 && t.chainBy && t.chainBy.alive) {
        const z = t.chainBy, n = 10;
        for (let i = 0; i < n; i++) { const u = i / n; circle(FX, lerp(t.x, z.x, u), lerp(t.y, z.y, u) + Math.sin(u * 9 + T * 6) * 3, 4, '170;170;180', 0.9); }
        ring(FX, t.x, t.y, 30, '170;170;180', 0.9, 4);
      }
      if (t.stunT > 0) for (let i = 0; i < 3; i++) { const a = T * 6 + i * 2.1; line(FX, t.x + Math.cos(a) * 30, t.y + Math.sin(a) * 30 - 10, t.x + Math.cos(a + 0.5) * 22, t.y + Math.sin(a + 0.5) * 22 - 18, '140;210;255', 1, 2); }
      if (t.def.key === 'mine') bar(FX, t.x - 20, t.y + 44, 40, 3, t.mineT / stats(t).cd, '255;215;60');
      levelFx(t, T);
      if (G.sel === t) ring(FX, t.x, t.y, 40, '255;255;255', 0.6 + 0.3 * Math.sin(T * 6), 2);
    }
    // floating texts
    for (const f of G.floats) {
      const u = f.t / f.life;
      txt('fl' + f.slot, f.str, f.x, f.y, { layer: '', size: f.size, align: 'center', mid: true, color: f.col, alpha: u > 0.6 ? (1 - u) / 0.4 : 1, scale: u < 0.1 ? 1.4 - 4 * u : 1, z: 3500 });
    }
  }

  function syncSprites() {
    for (const z of G.zombies) {
      const s = z.spr, sc = z.def.scale * (z.enraged ? 1.08 : 1);
      s.setPosition(z.x, z.y - (z.hopY || 0));
      s.setAngle(z.ang + Math.sin(z.wob) * (z.freezeT > 0 ? 0 : 7));
      s.setScale(sc * (1 + 0.04 * Math.sin(z.wob * 2)));
      s.setZOrder(100 + Math.floor(z.y));
      s.setOpacity(z.phased ? 55 : 255);
      s.setColor(z.flashT > 0 ? '255;120;120' : z.snowHitT > 0 ? '235;245;255' : z.freezeT > 0 ? '150;210;255' : z.slowT > 0 ? '190;230;255' : (z.enraged && Math.sin(G.real * 14) > 0) ? '255;60;60' : z.def.tint);
    }
    for (const t of G.towers) {
      const pop = 1 + 0.35 * Math.sin(t.pop * Math.PI) * t.pop;
      t.base.setPosition(t.x, t.y); t.base.setZOrder(99 + Math.floor(t.y)); t.base.setScale(0.6 * pop);
      t.head.setPosition(t.x, t.y); t.head.setZOrder(100 + Math.floor(t.y) + 1);
      t.head.setAngle(G.state === 'won' ? t.ang + (G.real - G.endT) * 360 : t.ang);
      const k = (1 - 0.12 * t.recoil) * pop;
      t.head.setScaleX(t.def.sx * k); t.head.setScaleY(t.def.sy * pop);
      t.head.setColor(t.hitT > 0 ? '255;120;120' : t.stunT > 0 ? '140;180;255' : t.def.tint);
    }
    for (const p of G.projs) if (p.spr) { p.spr.setPosition(p.x, p.y); if (p.ang != null) p.spr.setAngle(p.ang); }
    // flying reward coins (UI layer, go to the gold counter)
    for (const c of G.flyCoins) {
      c.t += G.rawDt;
      const u = clamp(c.t / c.dur, 0, 1), e = u * u;
      const x = lerp(c.sx, 348, e), y = lerp(c.sy, 25, e) - Math.sin(u * Math.PI) * 60;
      spr(c.id, 'BonusCoin', x, y, { center: true, size: 18, z: 70 });
      if (u >= 1) { c.done = true; G.goldPop = 1; }
    }
    G.flyCoins = G.flyCoins.filter((c) => !c.done);
    if (G.state !== 'rain') G.rainCoins = [];
    for (const c of G.rainCoins) {
      if (XMAS) { const w = c.big ? 54 : 34; present(UP, c.x, c.y + w / 2, w, w * 0.85, c.col || (c.col = XCOL[Math.floor(Math.random() * 5)])); if (c.big) ring(UP, c.x, c.y, 40, '255;230;100', 0.6 + 0.4 * Math.sin(G.real * 8), 3); }
      else spr(c.id, 'BonusCoin', c.x, c.y, { center: true, size: c.big ? 64 : 40, z: 65, angle: Math.sin(c.ph) * 15 });
    }
  }

  function endFrame() {
    for (const k in TX) { const t = TX[k]; if (!t.used && t.vis) { t.ob.hide(true); t.vis = false; } t.used = false; }
    for (const k in SP) { const t = SP[k]; if (!t.used && t.vis) { t.ob.hide(true); t.vis = false; } t.used = false; }
  }

  function atmosphere(dt) {
    const danger = G.state !== 'won' && G.state !== 'lost' && (G.lives <= Math.max(1, Math.ceil(MODE.lives * 0.3)) || (HARD && G.boss && G.boss.alive));
    G.hbPulse = Math.max(0, G.hbPulse - dt * 2.5);
    if (danger) {
      G.hbT -= dt;
      if (G.hbT <= 0) { G.hbT = G.lives <= 1 ? 0.62 : 0.9; snd(SFX.hit, 75, 0.42, 0); G.hb2 = 0.17; G.hbPulse = 1; }
      if (G.hb2 > 0) { G.hb2 -= dt; if (G.hb2 <= 0) { snd(SFX.hit, 55, 0.38, 0); G.hbPulse = Math.max(G.hbPulse, 0.7); } }
    }
    if (HARD && G.state !== 'won' && G.state !== 'lost') {
      G.ambT -= dt;
      if (G.ambT <= 0) { G.ambT = rnd(12, 22); snd(SFX.boomLow, 22, 0.3, 0); }
      G.lightT -= dt;
      if (G.lightT <= 0) { G.lightT = rnd(20, 40); G.lightning = 1; G.thunder = 0.4; }
      if (G.thunder > 0) { G.thunder -= dt; if (G.thunder <= 0) { snd(SFX.boomBig, 45, 0.35, 0); shake(0.25); } }
    }
  }

  // ------------------------------------------------------------------
  //  MAIN UPDATE (called every frame)
  // ------------------------------------------------------------------
  music(true);

  // First time playing? Show HOW TO PLAY automatically.
  if (!HARD && !loadNum('tutSeen', 0)) { saveNum('tutSeen', 1); saveNum('tutV19', 1); G.helpPending = true; G.helpPage = 0; }
  // players who already played: show the NEW features page once
  if (!G.helpPending && !loadNum('tutV19', 0)) { saveNum('tutV19', 1); if (loadNum('tutSeen', 0)) { G.helpPending = true; G.helpPage = Math.max(0, HELP.findIndex((h) => h.title === 'Lv5 POWERS & COMBOS')); } }
  if (HARD && !loadNum('tutHard', 0)) { saveNum('tutHard', 1); G.helpPending = true; G.helpPage = Math.max(0, HELP.findIndex((h) => h.title === 'HARD MODE')); }
  if (!G.intro && G.helpPending) { G.helpOpen = true; G.helpPending = false; }

  // debug hook (used by test tools; harmless in the game)
  S.__evenMaskDebug = { G, TOWERS, SHOP, ZOMBIES, MODE, placeTower, tryUpgrade, buy, startWave, canPlace, useAbility, spawnZombie, stats, distToPath, P, startEndless, waveDef, setLevel, EVENTS, updateCombos, useUlt, throwSnow, ultReady, ringBell, collectGift, bellReady };

  if (MODE.countdown) { G.cd = FIRST_WAVE_TIME; msg('HARD MODE: the night is dark... waves start on their own!', '255;120;120', 6); }
  else msg(XMAS ? 'Merry Christmas! Protect the Christmas tree! Build towers, then press NEXT WAVE.' : 'Welcome! Build towers, then press NEXT WAVE (or Space) to start.', '220;255;220', 6);

  return function update() {
    const rawDt = Math.min(0.05, S.getElapsedTime() / 1000);
    G.rawDt = rawDt;
    G.real += rawDt;
    readInput();

    // Next Wave button (normal events set NextWaveClicked = 1 when it is clicked)
    const nwClicked = svar('NextWaveClicked').getAsNumber() === 1;
    svar('NextWaveClicked').setNumber(0);
    const canCall = canCallWave() && !G.shopOpen && !G.paused && !G.helpOpen && !G.intro;
    if (nextBtn) {
      nextBtn.hide(!canCall);
      if (canCall) uiArea(nextBtn.getX(), nextBtn.getY(), nextBtn.getWidth(), nextBtn.getHeight());
    }
    if (nwClicked && canCall && G.state !== 'rain' && G.state !== 'whack') callWave();

    if (G.intro) { updateIntro(rawDt); for (const f of SNOW) { f.y += f.s * rawDt; if (f.y > VH) { f.y = -5; f.x = rnd(0, VW); } } updateFx(rawDt); }
    else hotkeys();

    // simulation (fixed small steps so fast speed stays accurate)
    let simDt = 0;
    if (!G.paused && !G.helpOpen && !G.intro && !(G.shopOpen && MODE.shopPauses)) simDt = rawDt * G.speed;
    if (G.slowmo > 0) { G.slowmo -= rawDt; simDt *= 0.35; }
    if (G.ultCut) { G.ultCut.t += rawDt; if (G.ultCut.t > 2.2) G.ultCut = null; }
    if (G.state === 'lost') simDt = rawDt * Math.max(0, 0.3 - (G.real - G.endT) * 0.15);
    const steps = Math.max(1, Math.ceil(simDt / (1 / 55)));
    for (let i = 0; i < steps && simDt > 0; i++) {
      const dt = simDt / steps;
      G.t += dt;
      if (G.curseT > 0) G.curseT -= dt;
      waveLogic(dt);
      updateZombies(dt);
      updateTowers(dt);
      updateProjs(dt);
      updateFx(dt);
      updateRain(dt);
      updateWhack(dt);
    }
    if (!G.paused) atmosphere(rawDt);
    updateEnding(rawDt);
    updateMusic(rawDt);

    // timers for UI effects (real time)
    G.shake = Math.max(0, G.shake - rawDt * 2.2);
    G.hurtFlash = Math.max(0, G.hurtFlash - rawDt * 2.5);
    G.darkFlash = Math.max(0, G.darkFlash - rawDt * 1.5);
    G.iceFlash = Math.max(0, (G.iceFlash || 0) - rawDt * 2);
    G.lightning = Math.max(0, G.lightning - rawDt * 4);
    G.goldPop = Math.max(0, G.goldPop - rawDt * 4);
    G.comboPop = Math.max(0, G.comboPop - rawDt * 5);
    G.heartShake = Math.max(0, G.heartShake - rawDt * 2);
    G.fadeIn = Math.max(0, G.fadeIn - rawDt * 1.8);
    G.waveFlash = Math.max(0, (G.waveFlash || 0) - rawDt * 1.5);

    // UI first (so clicks on buttons don't also hit the map)
    drawOverlays();
    if (XMAS) drawSnow(rawDt);
    drawTopBar();
    drawBossBar();
    if (G.state !== 'won' && G.state !== 'lost') {
      if (G.helpOpen) drawHelp();
      else if (G.shopOpen) drawShop();
      else { drawBuildBar(); drawTowerPanel(); }
    }
    drawWhack();
    drawBannerAndText();
    drawOver(rawDt);
    if (!G.intro) worldInput();
    drawWorld();
    syncSprites();
    endFrame();

    // camera shake
    const sh = G.shake * G.shake * 12;
    L0.setCameraX(CAM_X + rnd(-1, 1) * sh);
    L0.setCameraY(CAM_Y + rnd(-1, 1) * sh);

    svar('Score').setNumber(G.score);
    svar('EndState').setNumber(G.endState && G.real - G.endT > 1.6 ? G.endState : 0);
  };
}

};
gdjs.GameSceneCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NextLevelButton"), gdjs.GameSceneCode.GDNextLevelButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("SkullGameOverDialog"), gdjs.GameSceneCode.GDSkullGameOverDialogObjects1);
{for(var i = 0, len = gdjs.GameSceneCode.GDSkullGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameSceneCode.GDSkullGameOverDialogObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameSceneCode.GDNextLevelButtonObjects1.length ;i < len;++i) {
    gdjs.GameSceneCode.GDNextLevelButtonObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Indicator"), gdjs.GameSceneCode.GDIndicatorObjects1);
gdjs.copyArray(runtimeScene.getObjects("Tilemap"), gdjs.GameSceneCode.GDTilemapObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameSceneCode.mapOfGDgdjs_9546GameSceneCode_9546GDIndicatorObjects1Objects, gdjs.GameSceneCode.mapOfGDgdjs_9546GameSceneCode_9546GDTilemapObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NextWaveButton"), gdjs.GameSceneCode.GDNextWaveButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameSceneCode.GDNextWaveButtonObjects1.length;i<l;++i) {
    if ( gdjs.GameSceneCode.GDNextWaveButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameSceneCode.GDNextWaveButtonObjects1[k] = gdjs.GameSceneCode.GDNextWaveButtonObjects1[i];
        ++k;
    }
}
gdjs.GameSceneCode.GDNextWaveButtonObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(1);
}
}

}


{


gdjs.GameSceneCode.userFunc0x15af6f0(runtimeScene);

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20569076);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SkullGameOverDialog"), gdjs.GameSceneCode.GDSkullGameOverDialogObjects1);
{for(var i = 0, len = gdjs.GameSceneCode.GDSkullGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameSceneCode.GDSkullGameOverDialogObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameSceneCode.GDSkullGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameSceneCode.GDSkullGameOverDialogObjects1[i].SetTitle("They stole Christmas!", null);
}
}
{for(var i = 0, len = gdjs.GameSceneCode.GDSkullGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameSceneCode.GDSkullGameOverDialogObjects1[i].SetScore(runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber(), null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20571252);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SkullGameOverDialog"), gdjs.GameSceneCode.GDSkullGameOverDialogObjects1);
{for(var i = 0, len = gdjs.GameSceneCode.GDSkullGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameSceneCode.GDSkullGameOverDialogObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameSceneCode.GDSkullGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameSceneCode.GDSkullGameOverDialogObjects1[i].SetTitle("YOU SAVED CHRISTMAS!", null);
}
}
{for(var i = 0, len = gdjs.GameSceneCode.GDSkullGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameSceneCode.GDSkullGameOverDialogObjects1[i].SetScore(runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber(), null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("SkullGameOverDialog"), gdjs.GameSceneCode.GDSkullGameOverDialogObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() > 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameSceneCode.GDSkullGameOverDialogObjects1.length;i<l;++i) {
    if ( gdjs.GameSceneCode.GDSkullGameOverDialogObjects1[i].IsRestartClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameSceneCode.GDSkullGameOverDialogObjects1[k] = gdjs.GameSceneCode.GDSkullGameOverDialogObjects1[i];
        ++k;
    }
}
gdjs.GameSceneCode.GDSkullGameOverDialogObjects1.length = k;
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "GameScene", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "GameScene", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() == 2);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "opening", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() == 3);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "HARD MODE", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20579900);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NextLevelButton"), gdjs.GameSceneCode.GDNextLevelButtonObjects1);
{for(var i = 0, len = gdjs.GameSceneCode.GDNextLevelButtonObjects1.length ;i < len;++i) {
    gdjs.GameSceneCode.GDNextLevelButtonObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NextLevelButton"), gdjs.GameSceneCode.GDNextLevelButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameSceneCode.GDNextLevelButtonObjects1.length;i<l;++i) {
    if ( gdjs.GameSceneCode.GDNextLevelButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameSceneCode.GDNextLevelButtonObjects1[k] = gdjs.GameSceneCode.GDNextLevelButtonObjects1[i];
        ++k;
    }
}
gdjs.GameSceneCode.GDNextLevelButtonObjects1.length = k;
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "HARD MODE", false);
}
}

}


};

gdjs.GameSceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.GameSceneCode.GDIndicatorObjects1.length = 0;
gdjs.GameSceneCode.GDIndicatorObjects2.length = 0;
gdjs.GameSceneCode.GDTowerBaseObjects1.length = 0;
gdjs.GameSceneCode.GDTowerBaseObjects2.length = 0;
gdjs.GameSceneCode.GDTowerHead1Objects1.length = 0;
gdjs.GameSceneCode.GDTowerHead1Objects2.length = 0;
gdjs.GameSceneCode.GDBulletObjects1.length = 0;
gdjs.GameSceneCode.GDBulletObjects2.length = 0;
gdjs.GameSceneCode.GDZombieObjects1.length = 0;
gdjs.GameSceneCode.GDZombieObjects2.length = 0;
gdjs.GameSceneCode.GDPointObjects1.length = 0;
gdjs.GameSceneCode.GDPointObjects2.length = 0;
gdjs.GameSceneCode.GDSpawnPointObjects1.length = 0;
gdjs.GameSceneCode.GDSpawnPointObjects2.length = 0;
gdjs.GameSceneCode.GDNextWaveButtonObjects1.length = 0;
gdjs.GameSceneCode.GDNextWaveButtonObjects2.length = 0;
gdjs.GameSceneCode.GDTilemapObjects1.length = 0;
gdjs.GameSceneCode.GDTilemapObjects2.length = 0;
gdjs.GameSceneCode.GDSkullGameOverDialogObjects1.length = 0;
gdjs.GameSceneCode.GDSkullGameOverDialogObjects2.length = 0;
gdjs.GameSceneCode.GDNextLevelButtonObjects1.length = 0;
gdjs.GameSceneCode.GDNextLevelButtonObjects2.length = 0;
gdjs.GameSceneCode.GDBonusCoinObjects1.length = 0;
gdjs.GameSceneCode.GDBonusCoinObjects2.length = 0;
gdjs.GameSceneCode.GDUITextObjects1.length = 0;
gdjs.GameSceneCode.GDUITextObjects2.length = 0;
gdjs.GameSceneCode.GDBigTextObjects1.length = 0;
gdjs.GameSceneCode.GDBigTextObjects2.length = 0;
gdjs.GameSceneCode.GDGroundFXObjects1.length = 0;
gdjs.GameSceneCode.GDGroundFXObjects2.length = 0;
gdjs.GameSceneCode.GDWorldFXObjects1.length = 0;
gdjs.GameSceneCode.GDWorldFXObjects2.length = 0;
gdjs.GameSceneCode.GDUIPaintObjects1.length = 0;
gdjs.GameSceneCode.GDUIPaintObjects2.length = 0;
gdjs.GameSceneCode.GDUIOverObjects1.length = 0;
gdjs.GameSceneCode.GDUIOverObjects2.length = 0;
gdjs.GameSceneCode.GDGroundArtObjects1.length = 0;
gdjs.GameSceneCode.GDGroundArtObjects2.length = 0;
gdjs.GameSceneCode.GDHeartIconObjects1.length = 0;
gdjs.GameSceneCode.GDHeartIconObjects2.length = 0;
gdjs.GameSceneCode.GDBulletObjects1.length = 0;
gdjs.GameSceneCode.GDBulletObjects2.length = 0;

gdjs.GameSceneCode.eventsList0(runtimeScene);
gdjs.GameSceneCode.GDIndicatorObjects1.length = 0;
gdjs.GameSceneCode.GDIndicatorObjects2.length = 0;
gdjs.GameSceneCode.GDTowerBaseObjects1.length = 0;
gdjs.GameSceneCode.GDTowerBaseObjects2.length = 0;
gdjs.GameSceneCode.GDTowerHead1Objects1.length = 0;
gdjs.GameSceneCode.GDTowerHead1Objects2.length = 0;
gdjs.GameSceneCode.GDBulletObjects1.length = 0;
gdjs.GameSceneCode.GDBulletObjects2.length = 0;
gdjs.GameSceneCode.GDZombieObjects1.length = 0;
gdjs.GameSceneCode.GDZombieObjects2.length = 0;
gdjs.GameSceneCode.GDPointObjects1.length = 0;
gdjs.GameSceneCode.GDPointObjects2.length = 0;
gdjs.GameSceneCode.GDSpawnPointObjects1.length = 0;
gdjs.GameSceneCode.GDSpawnPointObjects2.length = 0;
gdjs.GameSceneCode.GDNextWaveButtonObjects1.length = 0;
gdjs.GameSceneCode.GDNextWaveButtonObjects2.length = 0;
gdjs.GameSceneCode.GDTilemapObjects1.length = 0;
gdjs.GameSceneCode.GDTilemapObjects2.length = 0;
gdjs.GameSceneCode.GDSkullGameOverDialogObjects1.length = 0;
gdjs.GameSceneCode.GDSkullGameOverDialogObjects2.length = 0;
gdjs.GameSceneCode.GDNextLevelButtonObjects1.length = 0;
gdjs.GameSceneCode.GDNextLevelButtonObjects2.length = 0;
gdjs.GameSceneCode.GDBonusCoinObjects1.length = 0;
gdjs.GameSceneCode.GDBonusCoinObjects2.length = 0;
gdjs.GameSceneCode.GDUITextObjects1.length = 0;
gdjs.GameSceneCode.GDUITextObjects2.length = 0;
gdjs.GameSceneCode.GDBigTextObjects1.length = 0;
gdjs.GameSceneCode.GDBigTextObjects2.length = 0;
gdjs.GameSceneCode.GDGroundFXObjects1.length = 0;
gdjs.GameSceneCode.GDGroundFXObjects2.length = 0;
gdjs.GameSceneCode.GDWorldFXObjects1.length = 0;
gdjs.GameSceneCode.GDWorldFXObjects2.length = 0;
gdjs.GameSceneCode.GDUIPaintObjects1.length = 0;
gdjs.GameSceneCode.GDUIPaintObjects2.length = 0;
gdjs.GameSceneCode.GDUIOverObjects1.length = 0;
gdjs.GameSceneCode.GDUIOverObjects2.length = 0;
gdjs.GameSceneCode.GDGroundArtObjects1.length = 0;
gdjs.GameSceneCode.GDGroundArtObjects2.length = 0;
gdjs.GameSceneCode.GDHeartIconObjects1.length = 0;
gdjs.GameSceneCode.GDHeartIconObjects2.length = 0;
gdjs.GameSceneCode.GDBulletObjects1.length = 0;
gdjs.GameSceneCode.GDBulletObjects2.length = 0;


return;

}

gdjs['GameSceneCode'] = gdjs.GameSceneCode;
