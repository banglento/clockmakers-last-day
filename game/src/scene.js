// The painted workshop: every pixel of the scene is drawn with canvas
// primitives — sunset through the arched window, the workbench, the shelf,
// Bram, Mister Whiskers, Mira, and the grandfather clock itself.
// Coordinates are the canvas's 1280x720 space; `t` is seconds for motion.

import { HOTSPOTS } from './hotspots.js';
import { stageOf } from './state.js';

const W = 1280;
const H = 720;
const FLOOR_Y = 560;

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
}

function drawWall(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  g.addColorStop(0, '#4a2f1d');
  g.addColorStop(0.7, '#5d3d24');
  g.addColorStop(1, '#6b4527');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, FLOOR_Y);
  // wainscot line and vertical planks
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, FLOOR_Y - 46);
  ctx.lineTo(W, FLOOR_Y - 46);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.lineWidth = 1;
  for (let x = 40; x < W; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, FLOOR_Y - 46);
    ctx.stroke();
  }
  // framed blueprint of a clock movement, between shelf and clock
  ctx.fillStyle = '#2c1c10';
  ctx.fillRect(700, 250, 120, 92);
  ctx.fillStyle = '#e8d9b0';
  ctx.fillRect(706, 256, 108, 80);
  ctx.strokeStyle = '#7a5a34';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(760, 296, 26, 0, Math.PI * 2);
  ctx.moveTo(760, 296);
  ctx.lineTo(760, 276);
  ctx.moveTo(760, 296);
  ctx.lineTo(776, 302);
  ctx.stroke();
  ctx.fillStyle = '#7a5a34';
  ctx.font = '10px Georgia';
  ctx.fillText('No. 7 MOVEMENT', 712, 330);
}

function drawFloor(ctx) {
  const g = ctx.createLinearGradient(0, FLOOR_Y, 0, H);
  g.addColorStop(0, '#7a5230');
  g.addColorStop(1, '#4c3018');
  ctx.fillStyle = g;
  ctx.fillRect(0, FLOOR_Y, W, H - FLOOR_Y);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    const y = FLOOR_Y + 18 + i * 30;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  // braided rug
  ctx.fillStyle = '#8e2f26';
  ellipse(ctx, 640, 682, 260, 26);
  ctx.fillStyle = '#c9a86a';
  ellipse(ctx, 640, 682, 210, 20);
  ctx.fillStyle = '#8e2f26';
  ellipse(ctx, 640, 682, 150, 14);
  // warm lamplight pool on the floor
  const glow = ctx.createRadialGradient(700, 620, 10, 700, 620, 260);
  glow.addColorStop(0, 'rgba(255,205,120,0.20)');
  glow.addColorStop(1, 'rgba(255,205,120,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(420, 480, 560, 240);
}

function drawWindow(ctx, t) {
  // arched window, sunset sky, rooftops and the distant tower clock
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(56, 400);
  ctx.lineTo(56, 140);
  ctx.quadraticCurveTo(56, 48, 188, 48);
  ctx.quadraticCurveTo(320, 48, 320, 140);
  ctx.lineTo(320, 400);
  ctx.closePath();
  ctx.clip();
  const sky = ctx.createLinearGradient(0, 48, 0, 400);
  sky.addColorStop(0, '#2c1e4e');
  sky.addColorStop(0.45, '#8e3b5e');
  sky.addColorStop(0.75, '#e8734a');
  sky.addColorStop(1, '#f7b267');
  ctx.fillStyle = sky;
  ctx.fillRect(56, 48, 264, 352);
  // low sun, breathing gently
  const sunX = 238;
  const sunY = 330 + Math.sin(t * 0.4) * 2;
  const sg = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 90);
  sg.addColorStop(0, 'rgba(255,236,180,0.95)');
  sg.addColorStop(0.35, 'rgba(255,190,110,0.55)');
  sg.addColorStop(1, 'rgba(255,190,110,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(120, 210, 240, 240);
  ctx.fillStyle = '#ffe9b0';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 26, 0, Math.PI * 2);
  ctx.fill();
  // distant rooftops + the town's tower clock, silhouetted
  ctx.fillStyle = '#3a2140';
  ctx.beginPath();
  ctx.moveTo(56, 400);
  ctx.lineTo(56, 340);
  ctx.lineTo(110, 318);
  ctx.lineTo(150, 344);
  ctx.lineTo(205, 322);
  ctx.lineTo(260, 352);
  ctx.lineTo(320, 330);
  ctx.lineTo(320, 400);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2c1830';
  ctx.fillRect(96, 268, 26, 80);
  ctx.beginPath();
  ctx.moveTo(92, 268);
  ctx.lineTo(109, 248);
  ctx.lineTo(126, 268);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffe9b0';
  ctx.beginPath();
  ctx.arc(109, 288, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2c1830';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(109, 288);
  ctx.lineTo(109, 282);
  ctx.moveTo(109, 288);
  ctx.lineTo(114, 290);
  ctx.stroke();
  ctx.restore();
  // window frame + sill
  ctx.strokeStyle = '#2c1a0e';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(56, 400);
  ctx.lineTo(56, 140);
  ctx.quadraticCurveTo(56, 48, 188, 48);
  ctx.quadraticCurveTo(320, 48, 320, 140);
  ctx.lineTo(320, 400);
  ctx.stroke();
  ctx.strokeStyle = '#2c1a0e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(188, 52);
  ctx.lineTo(188, 400);
  ctx.moveTo(56, 224);
  ctx.lineTo(320, 224);
  ctx.stroke();
  ctx.fillStyle = '#6b4527';
  ctx.fillRect(44, 398, 288, 16);
  ctx.fillStyle = '#8a6a45';
  ctx.fillRect(44, 398, 288, 5);
  // sunset light spilling across the floor
  const spill = ctx.createLinearGradient(320, 420, 560, 660);
  spill.addColorStop(0, 'rgba(247,178,103,0.16)');
  spill.addColorStop(1, 'rgba(247,178,103,0)');
  ctx.fillStyle = spill;
  ctx.beginPath();
  ctx.moveTo(320, 414);
  ctx.lineTo(560, 660);
  ctx.lineTo(400, 660);
  ctx.lineTo(320, 414);
  ctx.closePath();
  ctx.fill();
}

function drawShelf(ctx, state) {
  // two boards on the wall with jars; the oil can sits on the lower one
  ctx.fillStyle = '#3a2412';
  ctx.fillRect(348, 118, 192, 10);
  ctx.fillRect(348, 200, 192, 10);
  // jars
  const jars = [
    { x: 360, y: 84, w: 26, h: 34, c: '#7fa3b8' },
    { x: 394, y: 78, w: 22, h: 40, c: '#b8a37f' },
    { x: 424, y: 86, w: 24, h: 32, c: '#9db87f' },
    { x: 366, y: 166, w: 24, h: 34, c: '#c98f7f' },
    { x: 398, y: 162, w: 26, h: 38, c: '#8f7fb8' },
  ];
  for (const j of jars) {
    ctx.fillStyle = j.c;
    rr(ctx, j.x, j.y, j.w, j.h, 4);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.fillRect(j.x + 4, j.y + 4, 4, j.h - 8);
  }
  if (!state.hasOil) drawOilCan(ctx, 462, 148);
  // small clock hands pinned to the board, decoration
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(516, 182, 12, 0, Math.PI * 2);
  ctx.stroke();
}

function drawOilCan(ctx, x, y) {
  // brass oil can with a long spout
  ctx.fillStyle = '#c9962e';
  rr(ctx, x, y + 14, 34, 30, 6);
  ctx.fill();
  ctx.fillStyle = '#e8b93e';
  ctx.beginPath();
  ctx.moveTo(x + 30, y + 18);
  ctx.lineTo(x + 52, y + 2);
  ctx.lineTo(x + 56, y + 8);
  ctx.lineTo(x + 34, y + 26);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a6d1f';
  ctx.fillRect(x + 10, y + 6, 14, 10);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fillRect(x + 5, y + 18, 5, 22);
}

function drawWorkbench(ctx, state) {
  // bench top, legs, drawer (open when the key was taken), tools
  ctx.fillStyle = '#5d3a1e';
  ctx.fillRect(60, 500, 460, 18);
  ctx.fillStyle = '#4a2c14';
  ctx.fillRect(76, 518, 16, 142);
  ctx.fillRect(488, 518, 16, 142);
  ctx.fillStyle = '#6b4527';
  ctx.fillRect(60, 560, 460, 12);
  // drawer front
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(108, 522, 176, 72);
  ctx.strokeStyle = '#3a2412';
  ctx.lineWidth = 3;
  ctx.strokeRect(108, 522, 176, 72);
  ctx.fillStyle = '#c9a86a';
  ctx.beginPath();
  ctx.arc(196, 558, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2412';
  ctx.beginPath();
  ctx.arc(196, 558, 3, 0, Math.PI * 2);
  ctx.fill();
  if (state.drawerOpen) {
    ctx.fillStyle = '#2c1a0e';
    ctx.fillRect(112, 526, 168, 20);
    ctx.fillStyle = '#8a6a45';
    ctx.font = 'italic 11px Georgia';
    ctx.fillText('sawdust & a bent nail', 122, 542);
  }
  // tools on the bench: hammer, screwdriver, gears, lamp
  ctx.strokeStyle = '#8a6d3b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(330, 496);
  ctx.lineTo(360, 470);
  ctx.stroke();
  ctx.fillStyle = '#c9c9c9';
  ctx.fillRect(356, 460, 26, 14);
  ctx.fillStyle = '#b8b8b8';
  ctx.fillRect(420, 482, 6, 18);
  ctx.fillStyle = '#8e2f26';
  ctx.fillRect(416, 476, 14, 8);
  ctx.strokeStyle = '#c9962e';
  ctx.lineWidth = 2;
  for (const [gx, gy, gr] of [[300, 488, 12], [452, 490, 10]]) {
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(gx + Math.cos(a) * gr, gy + Math.sin(a) * gr);
      ctx.lineTo(gx + Math.cos(a) * (gr + 5), gy + Math.sin(a) * (gr + 5));
      ctx.stroke();
    }
  }
  // green banker's lamp
  ctx.fillStyle = '#2e5d3a';
  ctx.beginPath();
  ctx.moveTo(120, 500);
  ctx.lineTo(170, 500);
  ctx.lineTo(160, 478);
  ctx.lineTo(130, 478);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3a2412';
  ctx.fillRect(142, 470, 6, 10);
  const lampGlow = ctx.createRadialGradient(145, 490, 4, 145, 490, 60);
  lampGlow.addColorStop(0, 'rgba(190,255,170,0.20)');
  lampGlow.addColorStop(1, 'rgba(190,255,170,0)');
  ctx.fillStyle = lampGlow;
  ctx.fillRect(80, 430, 130, 120);
}

function drawClock(ctx, state, t) {
  // the grandfather clock: tall case, round face, pendulum, brass trim
  const x = 872;
  const y = 84;
  const w = 216;
  const h = 556;
  ctx.fillStyle = '#3a2412';
  rr(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.fillStyle = '#5d3a1e';
  rr(ctx, x + 10, y + 10, w - 20, h - 20, 8);
  ctx.fill();
  // arched top with a small moon dial
  ctx.fillStyle = '#c9962e';
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 52, 30, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#f7e6b0';
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 52, 22, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#e8734a';
  ctx.beginPath();
  ctx.arc(x + w / 2 + 8, y + 46, 10, 0, Math.PI * 2);
  ctx.fill();
  // face
  const cx = x + w / 2;
  const cy = y + 150;
  ctx.fillStyle = '#f3e6cf';
  ctx.beginPath();
  ctx.arc(cx, cy, 78, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9962e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, 78, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#2c1a0e';
  ctx.font = 'bold 13px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText('XII', cx, cy - 58);
  ctx.fillText('VI', cx, cy + 68);
  ctx.fillText('III', cx + 62, cy + 5);
  ctx.fillText('IX', cx - 62, cy + 5);
  // hands: frozen at dusk (5:47) until wound, then settled at six o'clock
  let hourA;
  let minA;
  if (state.wound) {
    hourA = Math.PI / 2; // 6:00, hour hand straight down
    minA = -Math.PI / 2; // minute hand straight up
  } else if (state.oiled) {
    const wob = Math.sin(t * 6) * 0.02;
    hourA = (5.78 / 12) * Math.PI * 2 - Math.PI / 2 + wob;
    minA = (47 / 60) * Math.PI * 2 - Math.PI / 2 + wob;
  } else {
    hourA = (5.78 / 12) * Math.PI * 2 - Math.PI / 2;
    minA = (47 / 60) * Math.PI * 2 - Math.PI / 2;
  }
  ctx.strokeStyle = '#2c1a0e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(hourA) * 42, cy + Math.sin(hourA) * 42);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(minA) * 62, cy + Math.sin(minA) * 62);
  ctx.stroke();
  ctx.fillStyle = '#c9962e';
  ctx.beginPath();
  ctx.arc(cx, cy, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.textAlign = 'left';
  // rust blooms across the face rim until oiled
  if (!state.oiled) {
    ctx.fillStyle = 'rgba(160,82,30,0.75)';
    for (const [rx, ry, rr2] of [[cx - 66, cy - 30, 12], [cx + 64, cy + 34, 14], [cx - 20, cy + 66, 10], [cx + 40, cy - 62, 9]]) {
      ctx.beginPath();
      ctx.arc(rx, ry, rr2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // pendulum cabinet with glass
  ctx.fillStyle = '#2c1a0e';
  rr(ctx, x + 34, y + 260, w - 68, h - 290, 6);
  ctx.fill();
  ctx.fillStyle = 'rgba(120,170,200,0.25)';
  rr(ctx, x + 40, y + 266, w - 80, h - 302, 4);
  ctx.fill();
  const swing = state.oiled ? Math.sin(t * 2.2) * 0.35 : 0;
  const px = cx;
  const py = y + 300;
  const bobX = px + Math.sin(swing) * 46;
  const bobY = py + Math.cos(swing) * 120;
  ctx.strokeStyle = '#c9962e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(px, py);
  ctx.lineTo(bobX, bobY);
  ctx.stroke();
  ctx.fillStyle = state.oiled ? '#e8b93e' : '#8a6d3b';
  ctx.beginPath();
  ctx.arc(bobX, bobY, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#5d3a1e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(bobX, bobY, 20, 0, Math.PI * 2);
  ctx.stroke();
  // keyhole + brass feet
  ctx.fillStyle = '#1c0f06';
  ctx.beginPath();
  ctx.arc(cx, y + 250, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c9962e';
  ctx.fillRect(x + 8, y + h - 12, 24, 10);
  ctx.fillRect(x + w - 32, y + h - 12, 24, 10);
  // a soft glow once the clock lives
  if (state.wound) {
    const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, 190);
    g.addColorStop(0, 'rgba(255,220,140,0.28)');
    g.addColorStop(1, 'rgba(255,220,140,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - 80, y - 60, w + 160, h + 120);
  }
}

function drawBram(ctx, t) {
  // Bram, the old clockmaker, seated on his stool by the bench
  const bx = 600;
  const by = 640; // feet
  // stool
  ctx.fillStyle = '#3a2412';
  ctx.fillRect(bx - 34, by - 118, 68, 10);
  ctx.fillRect(bx - 28, by - 108, 8, 108);
  ctx.fillRect(bx + 20, by - 108, 8, 108);
  // body: brown coat, seated
  ctx.fillStyle = '#4a3423';
  rr(ctx, bx - 42, by - 216, 84, 108, 18);
  ctx.fill();
  // legs
  ctx.fillStyle = '#2e2015';
  ctx.fillRect(bx - 40, by - 116, 30, 116);
  ctx.fillRect(bx + 10, by - 116, 30, 116);
  // head + white beard + cap
  ctx.fillStyle = '#e8b98f';
  ctx.beginPath();
  ctx.arc(bx, by - 238, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f0f0ea';
  ctx.beginPath();
  ctx.moveTo(bx - 26, by - 228);
  ctx.quadraticCurveTo(bx - 30, by - 178, bx - 8, by - 196);
  ctx.quadraticCurveTo(bx, by - 184, bx + 8, by - 196);
  ctx.quadraticCurveTo(bx + 30, by - 178, bx + 26, by - 228);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5d3a1e';
  ctx.beginPath();
  ctx.arc(bx, by - 252, 30, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(bx - 30, by - 256, 60, 8);
  // round spectacles, glinting
  ctx.strokeStyle = '#2c1a0e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(bx - 11, by - 240, 9, 0, Math.PI * 2);
  ctx.arc(bx + 11, by - 240, 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - 2, by - 240);
  ctx.lineTo(bx + 2, by - 240);
  ctx.stroke();
  // pocket watch chain, swaying as he talks
  const sway = Math.sin(t * 1.4) * 4;
  ctx.strokeStyle = '#c9962e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(bx - 18, by - 200);
  ctx.quadraticCurveTo(bx - 10 + sway, by - 170, bx - 22 + sway, by - 158);
  ctx.stroke();
  ctx.fillStyle = '#c9962e';
  ctx.beginPath();
  ctx.arc(bx - 22 + sway, by - 156, 6, 0, Math.PI * 2);
  ctx.fill();
}

function drawCat(ctx, t) {
  // Mister Whiskers on the windowsill, tail swaying
  const cx = 268;
  const cy = 398; // sill top
  // tail
  ctx.strokeStyle = '#c96a2e';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  const wag = Math.sin(t * 1.8) * 10;
  ctx.beginPath();
  ctx.moveTo(cx + 26, cy - 8);
  ctx.quadraticCurveTo(cx + 52, cy - 26 + wag, cx + 44, cy - 48 + wag);
  ctx.stroke();
  // body
  ctx.fillStyle = '#c96a2e';
  ellipse(ctx, cx, cy - 18, 26, 20);
  // head + ears
  ctx.beginPath();
  ctx.arc(cx - 16, cy - 44, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx - 28, cy - 54);
  ctx.lineTo(cx - 24, cy - 66);
  ctx.lineTo(cx - 16, cy - 56);
  ctx.closePath();
  ctx.moveTo(cx - 8, cy - 56);
  ctx.lineTo(cx - 4, cy - 66);
  ctx.lineTo(cx + 0, cy - 54);
  ctx.closePath();
  ctx.fill();
  // stripes + face
  ctx.strokeStyle = '#8a4a1e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 24, cy - 30);
  ctx.lineTo(cx - 8, cy - 30);
  ctx.moveTo(cx - 22, cy - 22);
  ctx.lineTo(cx - 10, cy - 22);
  ctx.stroke();
  ctx.fillStyle = '#1c0f06';
  ctx.beginPath();
  ctx.arc(cx - 20, cy - 46, 2, 0, Math.PI * 2);
  ctx.arc(cx - 12, cy - 46, 2, 0, Math.PI * 2);
  ctx.fill();
  // paws on the sill
  ctx.fillStyle = '#e8a55e';
  ellipse(ctx, cx - 18, cy - 2, 8, 4);
  ellipse(ctx, cx + 8, cy - 2, 8, 4);
}

function drawMira(ctx, state, t) {
  // Mira, the apprentice: teal dress, apron, hair bun — readable by silhouette
  const x = state.miraX;
  const feetY = 656;
  const bob = state.miraWalking ? Math.abs(Math.sin(t * 9)) * 4 : Math.sin(t * 1.2) * 1.5;
  const y = feetY - bob;
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ellipse(ctx, x, feetY + 4, 34, 7);
  // dress
  ctx.fillStyle = '#2e6b6b';
  ctx.beginPath();
  ctx.moveTo(x - 14, y - 96);
  ctx.quadraticCurveTo(x - 34, y - 20, x - 30, y);
  ctx.lineTo(x + 30, y);
  ctx.quadraticCurveTo(x + 34, y - 20, x + 14, y - 96);
  ctx.closePath();
  ctx.fill();
  // apron
  ctx.fillStyle = '#f3e6cf';
  ctx.beginPath();
  ctx.moveTo(x - 10, y - 92);
  ctx.lineTo(x + 10, y - 92);
  ctx.lineTo(x + 16, y - 34);
  ctx.lineTo(x - 16, y - 34);
  ctx.closePath();
  ctx.fill();
  // arms
  ctx.strokeStyle = '#e8b98f';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  const swing = state.miraWalking ? Math.sin(t * 9) * 10 : 0;
  ctx.beginPath();
  ctx.moveTo(x - 12, y - 88);
  ctx.lineTo(x - 24, y - 52 + swing);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 12, y - 88);
  ctx.lineTo(x + 24, y - 52 - swing);
  ctx.stroke();
  // head + hair bun
  ctx.fillStyle = '#e8b98f';
  ctx.beginPath();
  ctx.arc(x, y - 112, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2412';
  ctx.beginPath();
  ctx.arc(x, y - 116, 15, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y - 130, 8, 0, Math.PI * 2);
  ctx.fill();
  // hair ribbon
  ctx.fillStyle = '#c96a2e';
  ctx.fillRect(x - 8, y - 132, 16, 4);
  // boots
  ctx.fillStyle = '#3a2412';
  ctx.fillRect(x - 22, y - 8, 16, 8);
  ctx.fillRect(x + 6, y - 8, 16, 8);
}

function drawLamp(ctx, t) {
  // hanging lamp over the rug, swaying almost imperceptibly
  const sway = Math.sin(t * 0.5) * 3;
  const lx = 700 + sway;
  ctx.strokeStyle = '#2c1a0e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(lx, 0);
  ctx.lineTo(lx, 52);
  ctx.stroke();
  ctx.fillStyle = '#c9962e';
  ctx.beginPath();
  ctx.moveTo(lx - 26, 78);
  ctx.lineTo(lx + 26, 78);
  ctx.lineTo(lx + 14, 52);
  ctx.lineTo(lx - 14, 52);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffe9b0';
  ctx.beginPath();
  ctx.arc(lx, 82, 7, 0, Math.PI * 2);
  ctx.fill();
  const glow = ctx.createRadialGradient(lx, 82, 4, lx, 82, 150);
  glow.addColorStop(0, 'rgba(255,220,140,0.30)');
  glow.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(lx - 150, 0, 300, 300);
}

function drawDust(ctx, t) {
  // slow dust motes in the lamplight — positions are pure functions of
  // the mote index and time, so every render is stable
  ctx.fillStyle = 'rgba(255,230,180,0.5)';
  for (let i = 0; i < 24; i++) {
    const px = 480 + ((i * 137) % 560) + Math.sin(t * 0.3 + i * 1.7) * 8;
    const py = 120 + ((i * 89) % 380) + Math.cos(t * 0.22 + i) * 6;
    const r = 1 + ((i * 7) % 3) * 0.5;
    ctx.globalAlpha = 0.25 + ((i * 13) % 10) / 28;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawHotspotOverlays(ctx, state, t) {
  for (const h of HOTSPOTS) {
    const active = state.hoverId === h.id || state.labelsAlways;
    if (!active) continue;
    const pulse = state.labelsAlways ? 0.55 + Math.sin(t * 2 + h.x) * 0.12 : 0.8;
    ctx.save();
    ctx.globalAlpha = pulse;
    ctx.strokeStyle = '#ffd97a';
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 5]);
    rr(ctx, h.x, h.y, h.w, h.h, 10);
    ctx.stroke();
    ctx.setLineDash([]);
    // label pill above the hotspot
    ctx.font = 'bold 13px Georgia';
    const tw = ctx.measureText(h.label).width;
    const lx = Math.max(8, Math.min(W - tw - 28, h.x + h.w / 2 - tw / 2 - 10));
    const ly = Math.max(34, h.y - 30);
    ctx.fillStyle = 'rgba(20,12,6,0.92)';
    rr(ctx, lx, ly, tw + 20, 22, 11);
    ctx.fill();
    ctx.strokeStyle = '#c9a86a';
    ctx.lineWidth = 1;
    rr(ctx, lx, ly, tw + 20, 22, 11);
    ctx.stroke();
    ctx.fillStyle = '#ffe9b8';
    ctx.fillText(h.label, lx + 10, ly + 15);
    ctx.restore();
  }
}

export function drawScene(ctx, state, t) {
  ctx.clearRect(0, 0, W, H);
  drawWall(ctx);
  drawFloor(ctx);
  drawWindow(ctx, t);
  drawShelf(ctx, state);
  drawWorkbench(ctx, state);
  drawClock(ctx, state, t);
  drawBram(ctx, t);
  drawCat(ctx, t);
  drawLamp(ctx, t);
  drawMira(ctx, state, t);
  drawDust(ctx, t);
  drawHotspotOverlays(ctx, state, t);
  if (state.ended) {
    // golden bell-light washing the room at the ending
    const g = ctx.createRadialGradient(980, 220, 20, 980, 220, 420);
    g.addColorStop(0, 'rgba(255,220,140,0.25)');
    g.addColorStop(1, 'rgba(255,220,140,0)');
    ctx.fillStyle = g;
    ctx.fillRect(640, 0, 640, 720);
  }
  void stageOf;
}
