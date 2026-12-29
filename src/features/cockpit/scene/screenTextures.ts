import type { CockpitTelemetry } from '../../../types';

/**
 * Dynamic HTML5 Canvas renderers feeding the 3D A380 cockpit's glass LCDs.
 * Every display mimics Airbus color conventions (green normal, cyan selected/nav,
 * magenta managed, amber caution, white crisp readouts) at sharp contrast.
 */

function bg(ctx: CanvasRenderingContext2D, w: number, h: number, color = '#04080f') {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, w, h);
}

export function drawPFD(canvas: HTMLCanvasElement, t: CockpitTelemetry) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  bg(ctx, w, h, '#050911');

  // Top FMA (Flight Mode Annunciator)
  ctx.fillStyle = '#09111d';
  ctx.fillRect(0, 0, w, 54);
  ctx.strokeStyle = '#334b6e';
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo((w / 4) * i, 4);
    ctx.lineTo((w / 4) * i, 50);
    ctx.stroke();
  }
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = t.autothrustOn ? '#34d399' : '#f59e0b';
  ctx.fillText(t.autothrustOn ? 'SPEED' : 'MAN', w * 0.125, 30);
  ctx.fillStyle = '#34d399';
  ctx.fillText(t.phase === 'approach' ? 'G/S' : 'ALT', w * 0.375, 30);
  ctx.fillStyle = '#34d399';
  ctx.fillText(t.phase === 'approach' ? 'LOC' : 'NAV', w * 0.625, 30);
  ctx.fillStyle = t.autopilotOn ? '#e8eef7' : '#f59e0b';
  ctx.fillText(t.autopilotOn ? 'AP1+2' : 'MANUAL', w * 0.875, 25);
  ctx.fillStyle = t.flightDirectorOn ? '#38bdf8' : '#64748b';
  ctx.font = 'bold 13px "JetBrains Mono", monospace';
  ctx.fillText(t.flightDirectorOn ? 'FD' : 'FD OFF', w * 0.875, 44);

  // Attitude Indicator Center
  const cx = w * 0.48;
  const cy = h * 0.51;
  const box = 210;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(cx - box / 2, cy - box / 2, box, box, 26);
  ctx.clip();

  ctx.translate(cx, cy);
  ctx.rotate((-t.bankDeg * Math.PI) / 180);
  ctx.translate(0, t.pitchDeg * 5.2);

  // Sky
  ctx.fillStyle = '#1b649c';
  ctx.fillRect(-280, -300, 560, 300);
  // Earth
  ctx.fillStyle = '#734824';
  ctx.fillRect(-280, 0, 560, 300);
  // Horizon line
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-280, 0);
  ctx.lineTo(280, 0);
  ctx.stroke();

  // Pitch ladder
  ctx.font = 'bold 12px "JetBrains Mono", monospace';
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'left';
  for (const deg of [-10, -5, 5, 10]) {
    const yy = -deg * 5.2;
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-34, yy);
    ctx.lineTo(34, yy);
    ctx.stroke();
    ctx.fillText(`${Math.abs(deg)}`, 40, yy + 4);
  }
  ctx.restore();

  // Aircraft Symbol
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx - 56, cy);
  ctx.lineTo(cx - 18, cy);
  ctx.lineTo(cx - 18, cy + 10);
  ctx.moveTo(cx + 56, cy);
  ctx.lineTo(cx + 18, cy);
  ctx.lineTo(cx + 18, cy + 10);
  ctx.stroke();
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(cx - 4, cy - 4, 8, 8);

  // Flight Director bars
  if (t.flightDirectorOn) {
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 38, cy - 6);
    ctx.lineTo(cx + 38, cy - 6);
    ctx.moveTo(cx + 2, cy - 42);
    ctx.lineTo(cx + 2, cy + 32);
    ctx.stroke();
  }

  // Left Airspeed Tape
  const sx = 18;
  const sw = 68;
  const sy = 96;
  const sh = 270;
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(sx, sy, sw, sh);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(sx, sy, sw, sh);
  ctx.fillStyle = '#e8eef7';
  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  const baseSpd = Math.round(t.iasKts / 10) * 10;
  for (let d = -40; d <= 40; d += 10) {
    const val = baseSpd + d;
    if (val < 0) continue;
    const yy = cy - (val - t.iasKts) * 3.1;
    if (yy > sy + 12 && yy < sy + sh - 12) {
      ctx.fillText(`${val}`, sx + sw - 12, yy + 5);
    }
  }
  // Speed readout box
  ctx.fillStyle = '#04080f';
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2;
  ctx.fillRect(sx - 2, cy - 17, sw + 10, 34);
  ctx.strokeRect(sx - 2, cy - 17, sw + 10, 34);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 20px "JetBrains Mono", monospace';
  ctx.fillText(`${Math.round(t.iasKts)}`, sx + sw + 2, cy + 7);
  ctx.fillStyle = '#34d399';
  ctx.font = 'bold 15px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`M ${t.mach.toFixed(2)}`, sx, sy + sh + 26);

  // Right Altitude Tape
  const ax = w - 128;
  const aw = 82;
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(ax, sy, aw, sh);
  ctx.strokeStyle = '#64748b';
  ctx.strokeRect(ax, sy, aw, sh);
  ctx.fillStyle = '#e8eef7';
  ctx.font = 'bold 13px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  const baseAlt = Math.round(t.altitudeFt / 200) * 200;
  for (let d = -600; d <= 600; d += 200) {
    const val = baseAlt + d;
    if (val < 0) continue;
    const yy = cy - (val - t.altitudeFt) * 0.21;
    if (yy > sy + 14 && yy < sy + sh - 14) {
      ctx.fillText(`${Math.round(val)}`, ax + 10, yy + 5);
    }
  }
  ctx.fillStyle = '#04080f';
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 2;
  ctx.fillRect(ax - 8, cy - 17, aw + 12, 34);
  ctx.strokeRect(ax - 8, cy - 17, aw + 12, 34);
  ctx.fillStyle = '#34d399';
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  ctx.fillText(`${Math.round(t.altitudeFt)}`, ax - 2, cy + 6);

  // QNH readout
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  ctx.fillText(`QNH ${t.qnhHpa}`, ax - 8, sy + sh + 26);

  // VS Bar
  ctx.fillStyle = '#182436';
  ctx.fillRect(w - 36, sy + 20, 20, sh - 40);
  const vsClamp = Math.max(-2000, Math.min(2000, t.vsFpm));
  const vsY = cy - (vsClamp / 2000) * 95;
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(w - 16, cy);
  ctx.lineTo(w - 34, vsY);
  ctx.stroke();

  // Bottom Heading Tape
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(cx - 120, h - 58, 240, 42);
  ctx.strokeStyle = '#64748b';
  ctx.strokeRect(cx - 120, h - 58, 240, 42);
  ctx.fillStyle = '#e8eef7';
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  const hdgRounded = Math.round(t.headingDeg);
  ctx.fillText(`${String(hdgRounded).padStart(3, '0')}°`, cx, h - 30);
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.moveTo(cx, h - 62);
  ctx.lineTo(cx - 7, h - 72);
  ctx.lineTo(cx + 7, h - 72);
  ctx.closePath();
  ctx.fill();
}

export function drawND(canvas: HTMLCanvasElement, t: CockpitTelemetry) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  bg(ctx, w, h, '#040911');

  // Top telemetry bar
  ctx.font = 'bold 16px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#34d399';
  ctx.fillText(`GS ${Math.round(t.iasKts + 12)}  TAS ${Math.round(t.iasKts + 18)}`, 16, 28);
  ctx.fillStyle = '#38bdf8';
  ctx.fillText(`${String(t.windDirDeg).padStart(3, '0')}°/${t.windKts}kt`, 16, 52);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#34d399';
  ctx.fillText(`HDG ${String(Math.round(t.headingDeg)).padStart(3, '0')}°`, w - 16, 28);
  ctx.fillStyle = '#e879f9';
  ctx.fillText('NEXT: BAYSH 14 NM', w - 16, 52);

  // Arc compass center near bottom
  const cx = w * 0.5;
  const cy = h * 0.86;
  const rad = 260;

  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.5;
  for (const r of [rad * 0.35, rad * 0.68, rad]) {
    ctx.setLineDash(r < rad ? [5, 7] : []);
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Weather radar blob (subtle)
  const g = ctx.createRadialGradient(cx + 85, cy - 175, 10, cx + 85, cy - 175, 75);
  g.addColorStop(0, 'rgba(245, 158, 11, 0.45)');
  g.addColorStop(0.55, 'rgba(52, 211, 153, 0.32)');
  g.addColorStop(1, 'rgba(52, 211, 153, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx + 85, cy - 175, 75, 0, Math.PI * 2);
  ctx.fill();

  // Route line (Airbus green active route)
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx - 28, cy - 115);
  ctx.lineTo(cx + 12, cy - 220);
  ctx.lineTo(cx + 5, cy - 300);
  ctx.stroke();

  // Waypoint diamonds
  const wps = [
    { x: cx - 28, y: cy - 115, label: 'KILO' },
    { x: cx + 12, y: cy - 220, label: 'BAYSH' },
    { x: cx + 5, y: cy - 300, label: 'RW27L' },
  ];
  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  for (const wp of wps) {
    ctx.strokeStyle = '#e879f9';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(wp.x, wp.y - 7);
    ctx.lineTo(wp.x + 7, wp.y);
    ctx.lineTo(wp.x, wp.y + 7);
    ctx.lineTo(wp.x - 7, wp.y);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = '#e8eef7';
    ctx.fillText(wp.label, wp.x + 12, wp.y + 5);
  }

  // Aircraft triangle
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy - 16);
  ctx.lineTo(cx, cy + 16);
  ctx.moveTo(cx - 18, cy - 2);
  ctx.lineTo(cx + 18, cy - 2);
  ctx.moveTo(cx - 7, cy + 11);
  ctx.lineTo(cx + 7, cy + 11);
  ctx.stroke();

  // Range labels
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('RANGE 40 NM', cx, h - 14);
}

export function drawEWD(canvas: HTMLCanvasElement, t: CockpitTelemetry) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  bg(ctx, w, h, '#050911');

  ctx.font = 'bold 16px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('EWD · FOUR-ENGINE MONITOR (EDU)', w / 2, 28);

  // 4 engine arcs
  const cols = [0.15, 0.38, 0.62, 0.85];
  cols.forEach((frac, i) => {
    const cx = w * frac;
    const cy = 112;
    const r = 38;
    const n1 = t.n1Percent[i];
    const angleStart = Math.PI * 0.78;
    const angleEnd = angleStart + (Math.min(100, n1) / 100) * Math.PI * 1.44;

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(cx, cy, r, angleStart, Math.PI * 2.22);
    ctx.stroke();

    ctx.strokeStyle = n1 > 92 ? '#f59e0b' : '#34d399';
    ctx.beginPath();
    ctx.arc(cx, cy, r, angleStart, angleEnd);
    ctx.stroke();

    ctx.fillStyle = '#e8eef7';
    ctx.font = 'bold 16px "JetBrains Mono", monospace';
    ctx.fillText(`${n1.toFixed(1)}`, cx, cy + 6);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 12px "JetBrains Mono", monospace';
    ctx.fillText(`ENG ${i + 1}`, cx, cy + 54);
    ctx.fillStyle = '#34d399';
    ctx.fillText(`${t.egtC[i]}°C`, cx, cy + 74);
  });

  // Separator
  ctx.strokeStyle = '#293e5c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(18, 210);
  ctx.lineTo(w - 18, 210);
  ctx.stroke();

  // Fuel & Flaps strip
  ctx.textAlign = 'left';
  ctx.font = 'bold 16px "JetBrains Mono", monospace';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('FOB', 26, 240);
  ctx.fillStyle = '#34d399';
  ctx.fillText(`${Math.round(t.fuelKg).toLocaleString()} KG`, 78, 240);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('FLAPS', w - 98, 240);
  ctx.fillStyle = '#38bdf8';
  ctx.fillText(`CONF ${t.flapsSetting}`, w - 24, 240);

  // Memo / Warning messages
  ctx.textAlign = 'left';
  ctx.font = 'bold 15px "JetBrains Mono", monospace';
  const lines: { text: string; color: string }[] = [];
  if (t.masterWarning) lines.push({ text: 'MASTER WARN TEST ACTIVE (SIM)', color: '#f87171' });
  if (t.masterCaution) lines.push({ text: 'MASTER CAUTION TEST ACTIVE (SIM)', color: '#fbbf24' });
  if (!t.batteriesOn) lines.push({ text: 'ELEC BAT OFF (SIM)', color: '#fbbf24' });
  if (!t.fuelPumpsOn) lines.push({ text: 'FUEL PUMPS OFF (SIM)', color: '#fbbf24' });
  if (!t.hydAuto) lines.push({ text: 'HYD ISOLATED (SIM)', color: '#fbbf24' });
  if (!t.packsOn) lines.push({ text: 'AIR PACKS 1+2 OFF', color: '#fbbf24' });
  if (t.antiIceOn) lines.push({ text: 'ENG / WING ANTI-ICE ON', color: '#34d399' });
  if (t.apuMaster) lines.push({ text: 'APU AVAIL', color: '#34d399' });
  if (t.gearDown) lines.push({ text: 'LDG GEAR DN — 3 GREEN', color: '#34d399' });
  if (t.speedbrakeArmed) lines.push({ text: 'GND SPLRS ARMED', color: '#34d399' });
  if (t.parkingBrake) lines.push({ text: 'PARK BRK ON', color: '#34d399' });
  if (t.seatbeltSign) lines.push({ text: 'SEAT BELTS', color: '#34d399' });

  lines.slice(0, 5).forEach((ln, idx) => {
    ctx.fillStyle = ln.color;
    ctx.fillText(ln.text, 26, 286 + idx * 28);
  });
}

export function drawSD(canvas: HTMLCanvasElement, t: CockpitTelemetry) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  bg(ctx, w, h, '#050911');

  ctx.font = 'bold 17px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#38bdf8';
  ctx.fillText('SYSTEM DISPLAY · ELEC / HYD / FUEL', w / 2, 30);

  // Simple A380 wing-tank schematic
  const cx = w / 2;
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 3;
  // Left & right wing outlines
  ctx.beginPath();
  ctx.moveTo(cx - 190, 140);
  ctx.lineTo(cx - 28, 95);
  ctx.lineTo(cx + 28, 95);
  ctx.lineTo(cx + 190, 140);
  ctx.lineTo(cx + 175, 178);
  ctx.lineTo(cx + 28, 152);
  ctx.lineTo(cx - 28, 152);
  ctx.lineTo(cx - 175, 178);
  ctx.closePath();
  ctx.stroke();

  // Fuel pump indicators
  const pumpColor = t.fuelPumpsOn ? '#34d399' : '#f59e0b';
  [-120, -65, 65, 120].forEach((ox) => {
    ctx.fillStyle = pumpColor;
    ctx.beginPath();
    ctx.arc(cx + ox, 138, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#050911';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx + ox, 128);
    ctx.lineTo(cx + ox, 148);
    ctx.stroke();
  });

  // Electrical / Hydraulic boxes
  const items = [
    { x: 26, y: 215, title: 'BAT/GEN', status: t.batteriesOn && t.genAuto ? 'NORM' : 'WARN', ok: t.batteriesOn && t.genAuto },
    { x: 186, y: 215, title: 'HYD 5K', status: t.hydAuto ? 'PRESS' : 'ISOL', ok: t.hydAuto },
    { x: 346, y: 215, title: 'PACKS', status: t.packsOn ? 'FLOW' : 'OFF', ok: t.packsOn },
  ];
  items.forEach((it) => {
    ctx.fillStyle = '#0e1726';
    ctx.strokeStyle = it.ok ? '#34d399' : '#f59e0b';
    ctx.lineWidth = 2;
    ctx.fillRect(it.x, it.y, 138, 72);
    ctx.strokeRect(it.x, it.y, 138, 72);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 14px "JetBrains Mono", monospace';
    ctx.fillText(it.title, it.x + 69, it.y + 28);
    ctx.fillStyle = it.ok ? '#34d399' : '#f59e0b';
    ctx.font = 'bold 18px "JetBrains Mono", monospace';
    ctx.fillText(it.status, it.x + 69, it.y + 56);
  });

  // Bottom bar
  ctx.fillStyle = '#e8eef7';
  ctx.font = 'bold 15px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`OAT ${t.oatC}°C`, 26, h - 22);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#34d399';
  ctx.fillText(`PHASE: ${t.phase.toUpperCase()}`, w - 26, h - 22);
}

export function drawISIS(canvas: HTMLCanvasElement, t: CockpitTelemetry) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  bg(ctx, w, h, '#050911');
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate((-t.bankDeg * Math.PI) / 180);
  ctx.fillStyle = '#1b649c';
  ctx.fillRect(-200, -200, 400, 200);
  ctx.fillStyle = '#6f4520';
  ctx.fillRect(-200, 0, 400, 200);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-180, 0);
  ctx.lineTo(180, 0);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#04080f';
  ctx.fillRect(0, 0, w, 34);
  ctx.fillRect(0, h - 38, w, 38);
  ctx.font = 'bold 18px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f59e0b';
  ctx.fillText(`${Math.round(t.iasKts)} KT  ·  ${Math.round(t.altitudeFt)} FT`, w / 2, 23);
  ctx.fillStyle = '#38bdf8';
  ctx.fillText(`QNH ${t.qnhHpa}`, w / 2, h - 12);
}

export function drawFCU(canvas: HTMLCanvasElement, t: CockpitTelemetry) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  bg(ctx, w, h, '#101826');
  ctx.strokeStyle = '#334866';
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, w - 8, h - 8);

  const items = [
    { label: 'SPD/MACH', val: t.phase === 'cruise' ? `M ${t.mach.toFixed(2)}` : `${Math.round(t.iasKts)}•` },
    { label: 'HDG/TRK', val: `${String(Math.round(t.targetHdgDeg)).padStart(3, '0')}°` },
    { label: 'ALT', val: `${String(t.targetAltFt).padStart(5, '0')}` },
    { label: 'V/S', val: t.vsFpm >= 0 ? `+${t.vsFpm}` : `${t.vsFpm}` },
  ];
  const step = w / items.length;
  items.forEach((it, i) => {
    const cx = step * i + step / 2;
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 13px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(it.label, cx, 26);
    ctx.fillStyle = '#070b12';
    ctx.fillRect(step * i + 12, 34, step - 24, 42);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 26px "JetBrains Mono", monospace';
    ctx.fillText(it.val, cx, 64);
  });
}

export function drawMFD(canvas: HTMLCanvasElement, t: CockpitTelemetry) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  bg(ctx, w, h, '#070d18');
  ctx.fillStyle = '#142238';
  ctx.fillRect(0, 0, w, 34);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 15px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('FMS · ACTIVE F-PLN', 14, 22);
  ctx.fillStyle = '#34d399';
  const rows = [
    ['FROM', 'KBAY / RW27L'],
    ['DEST', 'OMVT / RW30'],
    ['CRZ FL', t.phase === 'cruise' ? 'FL390' : 'FL370'],
    ['FOB', `${(t.fuelKg / 1000).toFixed(1)} T`],
    ['WIND', `${t.windDirDeg}° / ${t.windKts} KT`],
    ['MODE', t.autopilotOn ? 'MANAGED NAV' : 'MANUAL'],
  ];
  rows.forEach(([k, v], i) => {
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 14px "JetBrains Mono", monospace';
    ctx.fillText(k, 16, 68 + i * 32);
    ctx.fillStyle = '#e8eef7';
    ctx.fillText(v, 110, 68 + i * 32);
  });
}

export function drawOANS(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  bg(ctx, w, h, '#0a1424');
  ctx.fillStyle = '#16253b';
  ctx.fillRect(0, 0, w, 34);
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('OANS · AIRPORT MAP', 12, 22);

  // Stylized runway & taxiway diagram
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(24, 155);
  ctx.lineTo(w - 24, 105);
  ctx.stroke();

  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 4;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.moveTo(30, 154);
  ctx.lineTo(w - 30, 106);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(65, 220);
  ctx.lineTo(130, 142);
  ctx.lineTo(210, 210);
  ctx.stroke();

  ctx.fillStyle = '#e8eef7';
  ctx.font = 'bold 13px "JetBrains Mono", monospace';
  ctx.fillText('RWY 27L', 190, 92);
  ctx.fillStyle = '#34d399';
  ctx.fillText('GATE A12', 42, 246);
}
