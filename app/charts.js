// Canvas chart helpers — no libraries, no network. Every chart is drawn
// with the 2D canvas API and scales to its container with devicePixelRatio.

const INK = '#1f2937';
const MUTED = '#6b7280';
const GRID = '#e5e7eb';
const RED = '#b91c1c';
const TEAL = '#0f766e';
const AMBER = '#b45309';
const BLUE = '#1d4ed8';
const GREEN = '#15803d';

function setup(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.font = '12px system-ui, -apple-system, sans-serif';
  ctx.textBaseline = 'middle';
  return { ctx, w, h: height };
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

function fmt(v) {
  if (Math.abs(v) >= 1000) return v.toLocaleString('en-US');
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(2).replace(/\.?0+$/, '');
}

function axes(ctx, w, h, pad, ymin, ymax, labels, yLabel) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.lineWidth = 1;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const v = ymin + ((ymax - ymin) * i) / steps;
    const y = pad.t + ((pad.b - pad.t) * (1 - i / steps));
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.fillText(fmt(v), pad.l - 8, y);
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  labels.forEach((lab, i) => {
    const x = pad.l + ((w - pad.l - pad.r) * (labels.length === 1 ? 0.5 : i / (labels.length - 1)));
    ctx.fillText(String(lab), x, h - pad.b + 8);
  });
  if (yLabel) {
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(yLabel, pad.l, 12);
  }
}

export function lineChart(canvas, { labels, values, color = TEAL, yLabel = '', height = 260, format = fmt }) {
  const { ctx, w, h } = setup(canvas, height);
  const pad = { t: 26, r: 16, b: 26, l: 56 };
  let ymin = Math.min(0, ...values);
  let ymax = Math.max(...values);
  if (ymin === ymax) { ymax = ymin + 1; }
  const top = niceMax(ymax);
  const bottom = ymin < 0 ? -niceMax(-ymin) : 0;
  axes(ctx, w, h, pad, bottom, top, labels, yLabel);
  const x = (i) => pad.l + ((w - pad.l - pad.r) * (values.length === 1 ? 0.5 : i / (values.length - 1)));
  const y = (v) => pad.t + ((pad.b - pad.t) * (1 - (v - bottom) / (top - bottom)));
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  values.forEach((v, i) => (i ? ctx.lineTo(x(i), y(v)) : ctx.moveTo(x(i), y(v))));
  ctx.stroke();
  values.forEach((v, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x(i), y(v), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(format(v), x(i), y(v) - 8);
  });
}

export function barChart(canvas, { labels, values, color = RED, yLabel = '', height = 260, format = fmt }) {
  const { ctx, w, h } = setup(canvas, height);
  const pad = { t: 26, r: 16, b: 26, l: 56 };
  let ymin = Math.min(0, ...values);
  const top = niceMax(Math.max(...values));
  const bottom = ymin < 0 ? -niceMax(-ymin) : 0;
  axes(ctx, w, h, pad, bottom, top, labels, yLabel);
  const slot = (w - pad.l - pad.r) / values.length;
  const bw = Math.min(52, slot * 0.62);
  const y = (v) => pad.t + ((pad.b - pad.t) * (1 - (v - bottom) / (top - bottom)));
  const zeroY = y(0);
  values.forEach((v, i) => {
    const cx = pad.l + slot * i + slot / 2;
    ctx.fillStyle = v < 0 ? AMBER : color;
    const topY = y(Math.max(v, 0));
    const botY = v < 0 ? zeroY : y(v);
    ctx.fillRect(cx - bw / 2, Math.min(topY, botY), bw, Math.abs(botY - topY) || 1);
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.textBaseline = v < 0 ? 'top' : 'bottom';
    ctx.fillText(format(v), cx, v < 0 ? zeroY + 6 : y(v) - 6);
  });
}

export function groupedBars(canvas, { labels, series, yLabel = '', height = 280, format = fmt }) {
  const { ctx, w, h } = setup(canvas, height);
  const pad = { t: 26, r: 16, b: 26, l: 56 };
  const all = series.flatMap((s) => s.values);
  const top = niceMax(Math.max(...all));
  axes(ctx, w, h, pad, 0, top, labels, yLabel);
  const slot = (w - pad.l - pad.r) / labels.length;
  const bw = Math.min(34, (slot * 0.7) / series.length);
  const y = (v) => pad.t + ((pad.b - pad.t) * (1 - v / top));
  labels.forEach((_, i) => {
    series.forEach((s, j) => {
      const cx = pad.l + slot * i + slot / 2 + (j - (series.length - 1) / 2) * bw;
      ctx.fillStyle = s.color;
      ctx.fillRect(cx - bw / 2, y(s.values[i]), bw, (h - pad.b) - y(s.values[i]));
      ctx.fillStyle = INK;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.font = '11px system-ui, -apple-system, sans-serif';
      ctx.fillText(format(s.values[i]), cx, y(s.values[i]) - 4);
      ctx.font = '12px system-ui, -apple-system, sans-serif';
    });
  });
  // Legend
  let lx = pad.l;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  series.forEach((s) => {
    ctx.fillStyle = s.color;
    ctx.fillRect(lx, 6, 12, 12);
    ctx.fillStyle = INK;
    ctx.fillText(s.name, lx + 17, 12);
    lx += 17 + ctx.measureText(s.name).width + 22;
  });
}

export function hbarChart(canvas, { labels, values, color = TEAL, height = 300, format = fmt }) {
  const { ctx, w, h } = setup(canvas, height);
  const pad = { t: 8, r: 64, b: 8, l: 190 };
  const top = niceMax(Math.max(...values));
  const slot = (h - pad.t - pad.b) / values.length;
  const bh = Math.min(26, slot * 0.62);
  values.forEach((v, i) => {
    const cy = pad.t + slot * i + slot / 2;
    ctx.fillStyle = INK;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(labels[i], pad.l - 8, cy);
    ctx.fillStyle = color;
    const bw = ((w - pad.l - pad.r) * v) / top;
    ctx.fillRect(pad.l, cy - bh / 2, Math.max(bw, 1), bh);
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.fillText(format(v), pad.l + bw + 6, cy);
  });
}

export function pyramid(canvas, { groups, height = 340 }) {
  const { ctx, w, h } = setup(canvas, height);
  ctx.textBaseline = 'middle';
  const pad = { t: 8, r: 48, b: 24, l: 48 };
  const max = Math.max(...groups.map((g) => g.share));
  const slot = (h - pad.t - pad.b) / groups.length;
  const bh = Math.min(18, slot * 0.72);
  const mid = (w - pad.l - pad.r) / 2 + pad.l;
  ctx.textAlign = 'center';
  ctx.fillStyle = MUTED;
  ctx.fillText('Share of population (%)', mid, h - 8);
  groups.forEach((g, i) => {
    const cy = pad.t + slot * i + slot / 2;
    const bw = ((w - pad.l - pad.r) / 2) * (g.share / max);
    ctx.fillStyle = TEAL;
    ctx.fillRect(mid - bw, cy - bh / 2, bw, bh);
    ctx.fillStyle = BLUE;
    ctx.fillRect(mid, cy - bh / 2, bw, bh);
    ctx.fillStyle = INK;
    ctx.textAlign = 'right';
    ctx.fillText(g.group, pad.l - 8, cy);
    ctx.textAlign = 'left';
    ctx.fillText(g.share.toFixed(1) + '%', mid + bw + 6, cy);
  });
}

export { RED, TEAL, AMBER, BLUE, GREEN };
