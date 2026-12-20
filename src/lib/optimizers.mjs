/**
 * Five optimizers chasing the visitor's pointer.
 *
 * The loss is 0.5 * |p - target|^2 on a 1000 by 460 canvas, so the gradient is p - target
 * and the pointer is the minimum. These are toy versions with step sizes picked to look
 * right at this scale, not tuned implementations.
 */
export const NAMES = ['SGD', 'Momentum', 'Adam', 'AdamW', 'Muon'];
export const ORIGIN = [500, 250];      // where AdamW's weight decay pulls
const TRAIL = 26;

export function createRunners() {
  return NAMES.map((name, i) => ({ name, p: [430 + i * 80, 80 + i * 60], v: [0, 0], m: [0, 0], s: [0, 0], k: 0, trail: [] }));
}

/** One step of every optimizer towards `target`. `noise` returns a number in [-0.5, 0.5). */
export function advance(runners, target, noise = () => Math.random() - 0.5) {
  for (const r of runners) {
    const g = [r.p[0] - target[0], r.p[1] - target[1]];
    if (r.name === 'SGD') {               // small steps along a noisy gradient
      r.p = [r.p[0] - 0.07 * g[0] + noise() * 9, r.p[1] - 0.07 * g[1] + noise() * 9];
    } else if (r.name === 'Momentum') {   // builds speed, overshoots, swings back
      r.v = [0.9 * r.v[0] - 0.014 * g[0], 0.9 * r.v[1] - 0.014 * g[1]];
      r.p = [r.p[0] + r.v[0], r.p[1] + r.v[1]];
    } else if (r.name === 'Adam' || r.name === 'AdamW') { // each coordinate scaled by its own gradient history
      r.k += 1;
      for (let c = 0; c < 2; c += 1) {
        r.m[c] = 0.9 * r.m[c] + 0.1 * g[c];
        r.s[c] = 0.95 * r.s[c] + 0.05 * g[c] * g[c];
        const mHat = r.m[c] / (1 - 0.9 ** r.k), sHat = r.s[c] / (1 - 0.95 ** r.k);
        r.p[c] -= 10 * mHat / (Math.sqrt(sHat) + 0.5);
        if (r.name === 'AdamW') r.p[c] -= 10 * 0.0035 * (r.p[c] - ORIGIN[c]); // decoupled weight decay
      }
    } else {                              // Muon: momentum, then the update is orthogonalized; for a vector
      r.v = [0.9 * r.v[0] + g[0], 0.9 * r.v[1] + g[1]]; // that means unit length, so every step has the same size
      const u = [g[0] + 0.9 * r.v[0], g[1] + 0.9 * r.v[1]];
      const len = Math.hypot(u[0], u[1]) || 1, step = Math.min(11, Math.hypot(g[0], g[1]));
      r.p = [r.p[0] - (step * u[0]) / len, r.p[1] - (step * u[1]) / len];
    }
    r.trail.push(`${r.p[0].toFixed(0)},${r.p[1].toFixed(0)}`);
    if (r.trail.length > TRAIL) r.trail.shift();
  }
  return runners;
}
