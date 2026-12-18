import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

const PARTY_COLORS = [
  '#6366F1',
  '#10B981',
  '#F59E0B',
  '#EC4899',
  '#38BDF8',
  '#A855F7',
  '#FACC15',
];

const SHAPES = ['sprinkle', 'ribbon', 'circle', 'star'];

function drawStar(ctx, cx, cy, spikes, outerR, innerR) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i += 1) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.lineTo(cx, cy - outerR);
  ctx.closePath();
  ctx.fill();
}

function createBurstParticles(mode, width, height) {
  const list = [];

  const spawnOrigin = (count, x, y, angleMin, angleMax, speedMin, speedMax, maxLife) => {
    for (let i = 0; i < count; i += 1) {
      const angle = angleMin + Math.random() * (angleMax - angleMin);
      const speed = speedMin + Math.random() * (speedMax - speedMin);
      const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
      list.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: PARTY_COLORS[Math.floor(Math.random() * PARTY_COLORS.length)],
        shape,
        w: shape === 'sprinkle' ? 14 + Math.random() * 8 : 8 + Math.random() * 6,
        h: shape === 'sprinkle' ? 4 + Math.random() * 2 : 6 + Math.random() * 5,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.24,
        tiltAngle: Math.random() * Math.PI * 2,
        vTilt: 0.08 + Math.random() * 0.14,
        gravity: mode === 'mega' ? 0.21 : 0.24,
        drag: 0.986,
        life: 0,
        maxLife,
      });
    }
  };

  if (mode === 'mega') {
    // 165 particles across bottom-left, bottom-right & top-center cannons (~3s)
    spawnOrigin(55, width * 0.1, height * 0.92, -Math.PI * 0.44, -Math.PI * 0.18, 12, 22, 175);
    spawnOrigin(55, width * 0.9, height * 0.92, -Math.PI * 0.82, -Math.PI * 0.56, 12, 22, 175);
    spawnOrigin(55, width * 0.5, height * 0.08, Math.PI * 0.18, Math.PI * 0.82, 5, 13, 175);
  } else {
    // 54 colorful sprinkles burst cleanly (~1.8s)
    spawnOrigin(54, width * 0.5, height * 0.58, -Math.PI * 0.88, -Math.PI * 0.12, 7, 15, 108);
  }

  return list;
}

const ConfettiBurst = forwardRef(function ConfettiBurst(_props, ref) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);

  const runLoop = () => {
    const canvas = canvasRef.current;
    if (!canvas) {
      rafRef.current = null;
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      rafRef.current = null;
      return;
    }

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const targetW = Math.floor(window.innerWidth * dpr);
    const targetH = Math.floor(window.innerHeight * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const alive = [];
    for (let i = 0; i < particlesRef.current.length; i += 1) {
      const p = particlesRef.current[i];
      p.life += 1;
      if (p.life >= p.maxLife) continue;

      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vRot;
      p.tiltAngle += p.vTilt;

      const fadeProgress = p.life / p.maxLife;
      const alpha = fadeProgress > 0.68 ? Math.max(0, 1 - (fadeProgress - 0.68) / 0.32) : 1;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.scale(1, Math.max(0.25, Math.abs(Math.cos(p.tiltAngle))));
      ctx.fillStyle = p.color;

      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.h * 0.65, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === 'star') {
        drawStar(ctx, 0, 0, 5, p.h * 0.9, p.h * 0.42);
      } else if (p.shape === 'sprinkle') {
        const r = p.h / 2;
        ctx.beginPath();
        ctx.roundRect(-p.w / 2, -p.h / 2, p.w, p.h, r);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }

      ctx.restore();
      alive.push(p);
    }

    ctx.restore();
    particlesRef.current = alive;

    if (alive.length > 0) {
      rafRef.current = window.requestAnimationFrame(runLoop);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      rafRef.current = null;
    }
  };

  useImperativeHandle(ref, () => ({
    fire(mode = 'mini') {
      const next = createBurstParticles(mode, window.innerWidth, window.innerHeight);
      particlesRef.current.push(...next);
      if (!rafRef.current) {
        rafRef.current = window.requestAnimationFrame(runLoop);
      }
    },
  }));

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen pointer-events-none z-[150]"
    />
  );
});

export default ConfettiBurst;
