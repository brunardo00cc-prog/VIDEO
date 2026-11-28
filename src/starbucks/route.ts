// Ruta sobre el "mapa" (coordenadas del plano)
export const PLANE_W = 1800;
export const PLANE_H = 4500;

type P = [number, number];
const CTRL: P[] = [
  [900, 3450], // finca
  [620, 3180],
  [720, 2860],
  [470, 2560], // tostadero (idx 3)
  [720, 2300],
  [1220, 2120],
  [1120, 1760], // ciudad (idx 6)
  [800, 1460],
  [1020, 1080],
  [900, 720], // local (idx 9)
];
export const STOP_IDX = { farm: 0, roast: 3, city: 6, store: 9 };

const SEG = 40;
const catmull = (p0: P, p1: P, p2: P, p3: P, t: number): P => {
  const t2 = t * t;
  const t3 = t2 * t;
  const f = (a: number, b: number, c: number, d: number) =>
    0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
  return [f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])];
};

export const PTS: P[] = [];
for (let i = 0; i < CTRL.length - 1; i++) {
  const p0 = CTRL[Math.max(0, i - 1)];
  const p3 = CTRL[Math.min(CTRL.length - 1, i + 2)];
  for (let s = 0; s < SEG; s++) PTS.push(catmull(p0, CTRL[i], CTRL[i + 1], p3, s / SEG));
}
PTS.push(CTRL[CTRL.length - 1]);

export const CUM: number[] = [0];
for (let i = 1; i < PTS.length; i++) {
  CUM.push(CUM[i - 1] + Math.hypot(PTS[i][0] - PTS[i - 1][0], PTS[i][1] - PTS[i - 1][1]));
}
export const LEN = CUM[CUM.length - 1];
export const PATH_D = "M" + PTS.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L");

export const stopFrac = (idx: number) => CUM[idx * SEG] / LEN;
export const STOPS = {
  farm: 0,
  roast: stopFrac(STOP_IDX.roast),
  city: stopFrac(STOP_IDX.city),
  store: 1,
};
export const CTRL_PTS = CTRL;

export const pointAt = (frac: number): { x: number; y: number; angle: number } => {
  const d = Math.max(0, Math.min(1, frac)) * LEN;
  let i = 1;
  while (i < CUM.length - 1 && CUM[i] < d) i++;
  const a = PTS[i - 1];
  const b = PTS[i];
  const seg = CUM[i] - CUM[i - 1] || 1;
  const t = (d - CUM[i - 1]) / seg;
  return {
    x: a[0] + (b[0] - a[0]) * t,
    y: a[1] + (b[1] - a[1]) * t,
    angle: Math.atan2(b[1] - a[1], b[0] - a[0]),
  };
};
