import { useEffect, useRef } from 'react';

const ROWS = 65;
const COLS = 97;
const TOTAL = ROWS * COLS;
const VIEW_W = 660;
const VIEW_H = 460;

// Precompute static base topology in 660x460 view coordinates.
function baseTerrainPoint(u: number, v: number): readonly [number, number] {
  const hill = (x: number, z: number, width: number, depth: number) =>
    Math.exp(-(((u - x) / width) ** 2 + ((v - z) / depth) ** 2));
  const height =
    185 * hill(0.58, 0.41, 0.155, 0.24) +
    80 * hill(0.24, 0.28, 0.15, 0.19) +
    108 * hill(0.85, 0.64, 0.14, 0.21) +
    76 * hill(0.34, 0.76, 0.19, 0.18) +
    13 * Math.sin(u * 16 + v * 7) * Math.cos(v * 11 - u * 4) +
    5 * Math.sin(u * 34 - v * 12);
  return [
    330 + (u - 0.5) * (535 + 185 * v) + 48 * (v - 0.5),
    166 + 247 * v - (u - 0.5) * 48 - height,
  ] as const;
}

const BASE_X = new Float32Array(TOTAL);
const BASE_Y = new Float32Array(TOTAL);
const GRID_U = new Float32Array(TOTAL);
const GRID_V = new Float32Array(TOTAL);

for (let r = 0; r < ROWS; r++) {
  const v = r / (ROWS - 1);
  for (let c = 0; c < COLS; c++) {
    const u = c / (COLS - 1);
    const idx = r * COLS + c;
    const [x, y] = baseTerrainPoint(u, v);
    BASE_X[idx] = x;
    BASE_Y[idx] = y;
    GRID_U[idx] = u;
    GRID_V[idx] = v;
  }
}

const PEAKS: ReadonlyArray<readonly [number, number, number, number]> = [
  [0.24, 0.28, 51],
  [0.58, 0.41, 62],
  [0.85, 0.64, 76],
  [0.34, 0.76, 46],
].map(([u, v, stem]) => {
  const col = Math.round(u * (COLS - 1));
  const row = Math.round(v * (ROWS - 1));
  return [u, v, stem, row * COLS + col] as const;
});

function parseHexOrRgb(raw: string, fallback: [number, number, number]): [number, number, number] {
  const s = raw.trim();
  if (s.startsWith('#')) {
    const hex = s.slice(1);
    if (hex.length === 3) {
      return [
        parseInt(hex[0] + hex[0], 16),
        parseInt(hex[1] + hex[1], 16),
        parseInt(hex[2] + hex[2], 16),
      ];
    }
    if (hex.length >= 6) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
      ];
    }
  }
  const m = s.match(/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (m) return [Number(m[1]), Number(m[2]), Number(m[3])];
  return fallback;
}

interface InteractiveTerrainProps {
  isDark: boolean;
}

export default function InteractiveTerrain({ isDark }: InteractiveTerrainProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Elastic membrane state (height offset + velocity per vertex)
    const disp = new Float32Array(TOTAL);
    const nextDisp = new Float32Array(TOTAL);
    const vel = new Float32Array(TOTAL);
    const curX = new Float32Array(TOTAL);
    const curY = new Float32Array(TOTAL);
    const curStrain = new Float32Array(TOTAL);

    // Offscreen static backdrop (radial masked dot matrix + guide lines)
    let backdropCanvas: HTMLCanvasElement | null = null;
    let backdropThemeKey = '';

    const pointer = {
      active: false,
      down: false,
      invert: false,
      tx: VIEW_W * 0.55,
      ty: VIEW_H * 0.48,
      sx: VIEW_W * 0.55,
      sy: VIEW_H * 0.48,
      vx: 0,
      vy: 0,
      strength: 0,
    };

    let width = VIEW_W;
    let height = VIEW_H;
    let dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    let visible = true;
    let rafId = 0;
    let lastTime = performance.now();

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = reducedMotionQuery.matches;
    const onMotionChange = () => {
      reducedMotion = reducedMotionQuery.matches;
    };
    reducedMotionQuery.addEventListener('change', onMotionChange);

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      width = rect.width;
      height = (rect.width * VIEW_H) / VIEW_W;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      backdropCanvas = null; // rebuild at crisp DPR
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    const toViewCoords = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return [
        ((clientX - rect.left) / Math.max(rect.width, 1)) * VIEW_W,
        ((clientY - rect.top) / Math.max(rect.height, 1)) * VIEW_H,
      ] as const;
    };

    const injectPulse = (px: number, py: number, impulse: number, radius: number) => {
      const inv2Sigma2 = 1 / (2 * radius * radius);
      for (let i = 0; i < TOTAL; i++) {
        const dx = BASE_X[i] - px;
        const dy = BASE_Y[i] - disp[i] * 0.65 - py;
        const d2 = dx * dx + dy * dy;
        if (d2 < radius * radius * 5) {
          vel[i] += impulse * Math.exp(-d2 * inv2Sigma2);
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const [px, py] = toViewCoords(e.clientX, e.clientY);
      const inside = px >= -30 && px <= VIEW_W + 30 && py >= -30 && py <= VIEW_H + 30;
      if (!inside && !pointer.down) {
        pointer.active = false;
        return;
      }
      if (!pointer.active) {
        pointer.sx = px;
        pointer.sy = py;
      }
      pointer.vx = px - pointer.tx;
      pointer.vy = py - pointer.ty;
      pointer.tx = px;
      pointer.ty = py;
      pointer.invert = (e.buttons & 2) === 2 || e.shiftKey;
      pointer.active = true;
    };

    const onPointerDown = (e: PointerEvent) => {
      const [px, py] = toViewCoords(e.clientX, e.clientY);
      pointer.tx = px;
      pointer.ty = py;
      if (!pointer.active) {
        pointer.sx = px;
        pointer.sy = py;
      }
      pointer.invert = e.button === 2 || e.shiftKey;
      pointer.active = true;
      pointer.down = true;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture errors on synthetic events
      }
      if (!reducedMotion) {
        const sign = e.button === 2 || e.shiftKey ? -1 : 1;
        injectPulse(px, py, sign * 9.5, 48);
      }
    };

    const endPointer = (e: PointerEvent) => {
      if (pointer.down && !reducedMotion) {
        // Gentle release ripple as the molded surface relaxes
        injectPulse(pointer.sx, pointer.sy, -3.2, 54);
      }
      pointer.down = false;
      if (e.pointerType === 'touch') {
        pointer.active = false;
      }
      try {
        if (canvas.hasPointerCapture(e.pointerId)) {
          canvas.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore
      }
    };

    const onPointerLeave = () => {
      if (!pointer.down) {
        pointer.active = false;
      }
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointerup', endPointer);
    canvas.addEventListener('pointercancel', endPointer);
    canvas.addEventListener('pointerleave', onPointerLeave);

    const buildBackdrop = (accentRgb: [number, number, number]) => {
      const off = document.createElement('canvas');
      off.width = Math.max(1, Math.round(VIEW_W * dpr));
      off.height = Math.max(1, Math.round(VIEW_H * dpr));
      const octx = off.getContext('2d');
      if (!octx) return off;

      octx.scale(dpr, dpr);
      const [ar, ag, ab] = accentRgb;

      // Dot-field grid with elliptical radial fade
      for (let y = 1; y < VIEW_H; y += 18) {
        const ny = (y - 230) / 249;
        for (let x = 1; x < VIEW_W; x += 18) {
          const nx = (x - 330) / 365;
          const r = Math.hypot(nx, ny);
          if (r >= 1) continue;
          const fade = r <= 0.49 ? 1 : 1 - (r - 0.49) / 0.51;
          octx.fillStyle = `rgba(${ar},${ag},${ab},${(0.27 * fade).toFixed(3)})`;
          octx.beginPath();
          octx.arc(x, y, 0.95, 0, Math.PI * 2);
          octx.fill();
        }
      }

      // Dashed reference axes masked smoothly
      octx.save();
      octx.strokeStyle = `rgba(${ar},${ag},${ab},0.13)`;
      octx.lineWidth = 1;
      octx.setLineDash([2, 6]);
      octx.beginPath();
      for (const y of [115, 230, 345]) {
        octx.moveTo(40, y);
        octx.lineTo(VIEW_W - 40, y);
      }
      for (const x of [165, 330, 495]) {
        octx.moveTo(x, 20);
        octx.lineTo(x, VIEW_H - 20);
      }
      octx.stroke();
      octx.restore();

      // Four corner registration crosshairs (+)
      octx.strokeStyle = `rgba(${ar},${ag},${ab},0.55)`;
      octx.lineWidth = 1;
      octx.beginPath();
      for (const [cx, cy] of [
        [56, 66],
        [603, 66],
        [56, 391],
        [603, 391],
      ]) {
        octx.moveTo(cx - 6, cy);
        octx.lineTo(cx + 6, cy);
        octx.moveTo(cx, cy - 6);
        octx.lineTo(cx, cy + 6);
      }
      octx.stroke();

      return off;
    };

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      if (!visible || document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 16.6667, 2.2);
      lastTime = now;
      const timeSec = now * 0.001;

      // Read live CSS theme tokens
      const styles = getComputedStyle(container);
      const bgRaw = styles.getPropertyValue('--bg').trim() || (isDark ? '#09090b' : '#fafafa');
      const inkRaw = styles.getPropertyValue('--ink').trim() || (isDark ? '#f4f5f5' : '#111517');
      const accentRaw = styles.getPropertyValue('--accent').trim() || (isDark ? '#80e9c2' : '#00664e');
      const accentRgb = parseHexOrRgb(accentRaw, isDark ? [128, 233, 194] : [0, 102, 78]);
      const inkRgb = parseHexOrRgb(inkRaw, isDark ? [244, 245, 245] : [17, 21, 23]);
      const [ar, ag, ab] = accentRgb;
      const [ir, ig, ib] = inkRgb;

      const themeKey = `${accentRaw}|${dpr}`;
      if (!backdropCanvas || backdropThemeKey !== themeKey) {
        backdropCanvas = buildBackdrop(accentRgb);
        backdropThemeKey = themeKey;
      }

      // Smooth pointer tracking (spring-interpolated locus)
      const follow = 1 - Math.pow(0.72, dt);
      pointer.sx += (pointer.tx - pointer.sx) * follow;
      pointer.sy += (pointer.ty - pointer.sy) * follow;
      const targetStrength = pointer.active ? (pointer.down ? 1.85 : 1.0) : 0;
      pointer.strength += (targetStrength - pointer.strength) * (1 - Math.pow(0.84, dt));
      pointer.vx *= Math.pow(0.82, dt);
      pointer.vy *= Math.pow(0.82, dt);

      const speed = Math.hypot(pointer.vx, pointer.vy);
      const moldRadius = pointer.down ? 88 : 76;
      const inv2MoldR2 = 1 / (2 * moldRadius * moldRadius);

      // Step 1: Elastic 2D wave-membrane physics across the 65x97 mesh
      if (!reducedMotion) {
        const c2 = 0.175; // 2D wave coupling (< 0.25 CFL bound)
        const springK = 0.026; // Restoring force back to base terrain
        const damp = Math.pow(0.935, dt);

        for (let r = 0; r < ROWS; r++) {
          const rowOff = r * COLS;
          const upOff = r > 0 ? (r - 1) * COLS : rowOff;
          const dnOff = r < ROWS - 1 ? (r + 1) * COLS : rowOff;

          for (let c = 0; c < COLS; c++) {
            const idx = rowOff + c;
            const center = disp[idx];
            const left = c > 0 ? disp[idx - 1] : center;
            const right = c < COLS - 1 ? disp[idx + 1] : center;
            const up = disp[upOff + c];
            const down = disp[dnOff + c];

            const laplacian = left + right + up + down - 4 * center;
            let force = c2 * laplacian - springK * center;

            // Continuous tactile sculpting while hovering or dragging
            if (pointer.strength > 0.01) {
              const dx = BASE_X[idx] - pointer.sx;
              const dy = BASE_Y[idx] - center * 0.65 - pointer.sy;
              const d2 = dx * dx + dy * dy;
              if (d2 < moldRadius * moldRadius * 4.5) {
                const influence = Math.exp(-d2 * inv2MoldR2);
                const dragBoost = Math.min(speed * 0.16, 1.4);
                const dir = pointer.invert ? -1 : 1;
                const targetLift = dir * (pointer.down ? 36 : 20) * (1 + dragBoost * 0.45);
                force += (targetLift * influence * pointer.strength - center * 0.09 * influence) * 0.09;
              }
            }

            const vNext = (vel[idx] + force * dt) * damp;
            vel[idx] = vNext;
            nextDisp[idx] = Math.max(-68, Math.min(78, center + vNext * dt));
          }
        }
        disp.set(nextDisp);
      } else {
        disp.fill(0);
      }

      // Step 2: Project vertices with ambient field breathing + antigravity tangential warp
      for (let i = 0; i < TOTAL; i++) {
        const u = GRID_U[i];
        const v = GRID_V[i];
        const ambient = reducedMotion
          ? 0
          : Math.sin(u * 9.5 - timeSec * 1.15 + v * 4.2) * 3.2 +
            Math.cos(v * 8.0 + timeSec * 0.85 - u * 3.5) * 2.1;

        let x = BASE_X[i];
        let y = BASE_Y[i] - disp[i] - ambient;
        let strain = Math.min(1, Math.abs(disp[i]) / 26);

        // Antigravity / Astra spacetime tangential curve toward active cursor
        if (pointer.strength > 0.01) {
          const dx = x - pointer.sx;
          const dy = y - pointer.sy;
          const d2 = dx * dx + dy * dy;
          const lensR = 115;
          if (d2 < lensR * lensR * 3) {
            const w = Math.exp(-d2 / (2 * lensR * lensR)) * pointer.strength;
            const dir = pointer.invert ? -1 : 1;
            const pull = w * (reducedMotion ? 0.06 : 0.14) * dir;
            x -= dx * pull;
            y -= dy * pull * 0.55 + dir * w * (reducedMotion ? 8 : 11);
            strain = Math.min(1, strain + w * 0.75);
          }
        }

        curX[i] = x;
        curY[i] = y;
        curStrain[i] = strain;
      }

      // Step 3: Render crisp back-to-front hidden-line wireframe mesh
      const scaleX = (width * dpr) / VIEW_W;
      const scaleY = (height * dpr) / VIEW_H;
      ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
      ctx.clearRect(0, 0, VIEW_W, VIEW_H);

      if (backdropCanvas) {
        ctx.drawImage(backdropCanvas, 0, 0, VIEW_W, VIEW_H);
      }

      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      for (let r = 1; r < ROWS; r++) {
        const backOff = (r - 1) * COLS;
        const frontOff = r * COLS;

        // Occlusion fill polygon between back row and front row
        ctx.beginPath();
        ctx.moveTo(curX[backOff], curY[backOff]);
        for (let c = 1; c < COLS; c++) {
          ctx.lineTo(curX[backOff + c], curY[backOff + c]);
        }
        for (let c = COLS - 1; c >= 0; c--) {
          ctx.lineTo(curX[frontOff + c], curY[frontOff + c]);
        }
        ctx.closePath();
        ctx.fillStyle = bgRaw;
        ctx.fill();

        // Measure peak local strain along this ridge row to brighten molded regions
        let rowStrain = 0;
        for (let c = 0; c < COLS; c += 3) {
          if (curStrain[frontOff + c] > rowStrain) rowStrain = curStrain[frontOff + c];
        }

        const baseAlpha = 0.27 + Math.sin((r / (ROWS - 1)) * Math.PI) * 0.47;
        const alpha = Math.min(0.98, baseAlpha + rowStrain * 0.28);

        // Blend subtly toward --ink at high strain for a tactile specular highlight
        const mix = rowStrain * 0.35;
        const rr = Math.round(ar + (ir - ar) * mix);
        const rg = Math.round(ag + (ig - ag) * mix);
        const rb = Math.round(ab + (ib - ab) * mix);

        ctx.strokeStyle = `rgba(${rr},${rg},${rb},${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.8 + rowStrain * 0.32;

        ctx.beginPath();
        ctx.moveTo(curX[frontOff], curY[frontOff]);
        for (let c = 1; c < COLS; c++) {
          ctx.lineTo(curX[frontOff + c], curY[frontOff + c]);
        }
        for (let c = 0; c < COLS; c += 2) {
          ctx.moveTo(curX[backOff + c], curY[backOff + c]);
          ctx.lineTo(curX[frontOff + c], curY[frontOff + c]);
        }
        ctx.stroke();
      }

      // Soft interactive aura on the surface under pointer
      if (pointer.strength > 0.02) {
        const aura = ctx.createRadialGradient(
          pointer.sx,
          pointer.sy,
          2,
          pointer.sx,
          pointer.sy,
          pointer.down ? 74 : 56
        );
        aura.addColorStop(0, `rgba(${ar},${ag},${ab},${(0.24 * pointer.strength).toFixed(3)})`);
        aura.addColorStop(1, `rgba(${ar},${ag},${ab},0)`);
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pointer.sx, pointer.sy, pointer.down ? 74 : 56, 0, Math.PI * 2);
        ctx.fill();
      }

      // Step 4: Telemetry peak beacons riding dynamically on the molded surface
      for (const [, , stem, vIdx] of PEAKS) {
        const px = curX[vIdx];
        const py = curY[vIdx];

        const glow = ctx.createRadialGradient(px, py, 0, px, py, 31);
        glow.addColorStop(0, `rgba(${ar},${ag},${ab},0.48)`);
        glow.addColorStop(1, `rgba(${ar},${ag},${ab},0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(px, py, 31, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.strokeStyle = `rgba(${ar},${ag},${ab},0.85)`;
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 3]);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px, py - stem);
        ctx.stroke();
        ctx.restore();

        ctx.strokeStyle = `rgba(${ar},${ag},${ab},0.58)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(px, py, 9, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = inkRaw;
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = accentRaw;
        ctx.fillRect(px - 3, py - stem - 3, 6, 6);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      reducedMotionQuery.removeEventListener('change', onMotionChange);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', endPointer);
      canvas.removeEventListener('pointercancel', endPointer);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [isDark]);

  return (
    <div ref={containerRef} className="terrain" aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="terrain-canvas"
        onContextMenu={(e) => e.preventDefault()}
      />
    </div>
  );
}
