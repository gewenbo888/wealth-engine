"use client";

import { useEffect, useRef } from "react";

/**
 * Hero background — a living capital network. Glowing hubs are linked by edges;
 * value packets flow along the edges and spiral into a bright accumulation core
 * (wealth concentrating), while motes drift over a faint ledger grid. The visual
 * thesis of the whole site: wealth is connectivity, energy and trust in motion,
 * never at rest — and it tends to pool at the hubs.
 */
export default function WealthField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;
    let w = 0, h = 0, dpr = 1;
    let core = { x: 0, y: 0 };

    // gold, jade, cyan as rgb triples
    const COLORS = ["226,173,68", "37,192,138", "44,193,230"];

    type Node = { x: number; y: number; r: number; c: number; ph: number };
    type Edge = { a: number; b: number };
    type Packet = { e: number; t: number; sp: number; c: number };
    type Mote = { x: number; y: number; vx: number; vy: number; r: number; c: number; ph: number };

    let nodes: Node[] = [];
    let edges: Edge[] = [];
    let packets: Packet[] = [];
    let motes: Mote[] = [];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      core = { x: w * 0.76, y: h * 0.34 };

      // network hubs scattered across the field
      const n = Math.min(34, Math.max(14, Math.floor((w * h) / 42000)));
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.4 + Math.random() * 2.6,
        c: Math.floor(Math.random() * 3),
        ph: Math.random() * Math.PI * 2,
      }));

      // connect each node to its 2 nearest neighbours → a sparse trade graph
      edges = [];
      for (let i = 0; i < nodes.length; i++) {
        const d = nodes
          .map((p, j) => ({ j, dist: Math.hypot(p.x - nodes[i].x, p.y - nodes[i].y) }))
          .filter((x) => x.j !== i)
          .sort((a, b) => a.dist - b.dist);
        for (let k = 0; k < 2 && k < d.length; k++) {
          const b = d[k].j;
          if (!edges.some((e) => (e.a === i && e.b === b) || (e.a === b && e.b === i))) {
            edges.push({ a: i, b });
          }
        }
      }

      // value packets flowing along edges
      packets = Array.from({ length: Math.min(60, edges.length * 2) }, () => ({
        e: Math.floor(Math.random() * edges.length),
        t: Math.random(),
        sp: 0.0016 + Math.random() * 0.0034,
        c: Math.floor(Math.random() * 3),
      }));

      // drifting background motes
      const mn = Math.min(120, Math.floor((w * h) / 9000));
      motes = Array.from({ length: mn }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.16, vy: (Math.random() - 0.5) * 0.16,
        r: Math.random() * 1.1 + 0.2, c: Math.floor(Math.random() * 3), ph: Math.random() * Math.PI * 2,
      }));
    }

    let t = 0;
    function frame() {
      t += 0.006;
      ctx.clearRect(0, 0, w, h);

      // drifting motes
      for (const m of motes) {
        m.x += m.vx; m.y += m.vy;
        if (m.x < -10) m.x = w + 10; if (m.x > w + 10) m.x = -10;
        if (m.y < -10) m.y = h + 10; if (m.y > h + 10) m.y = -10;
        const a = 0.10 + 0.20 * (0.5 + 0.5 * Math.sin(t * 1.3 + m.ph));
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${COLORS[m.c]},${a})`;
        ctx.fill();
      }

      // network edges
      for (const e of edges) {
        const a = nodes[e.a], b = nodes[e.b];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(255,226,160,${0.05 + 0.03 * Math.sin(t + e.a)})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      // value packets travelling the edges
      for (const p of packets) {
        p.t += p.sp;
        if (p.t > 1) { p.t = 0; p.e = Math.floor(Math.random() * edges.length); }
        const e = edges[p.e];
        if (!e) continue;
        const a = nodes[e.a], b = nodes[e.b];
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        const col = COLORS[p.c];
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${col},0.85)`;
        ctx.fill();
        // faint trail
        ctx.beginPath();
        ctx.arc(x, y, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${col},0.10)`;
        ctx.fill();
      }

      // nodes
      for (const nd of nodes) {
        nd.ph += 0.04;
        const tw = 0.55 + 0.45 * Math.sin(nd.ph);
        const col = COLORS[nd.c];
        ctx.beginPath();
        ctx.arc(nd.x, nd.y, nd.r + 2.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${col},${0.06 + 0.06 * tw})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(nd.x, nd.y, nd.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${col},${0.45 + 0.4 * tw})`;
        ctx.fill();
      }

      // the accumulation core — wealth pooling, gold furnace glow
      const pulse = 0.6 + 0.4 * Math.sin(t * 1.6);
      const g = ctx.createRadialGradient(core.x, core.y, 0, core.x, core.y, 210);
      g.addColorStop(0, `rgba(255,226,160,${0.5 * pulse})`);
      g.addColorStop(0.22, `rgba(226,173,68,${0.20 * pulse})`);
      g.addColorStop(0.6, "rgba(191,143,48,0.06)");
      g.addColorStop(1, "rgba(191,143,48,0)");
      ctx.fillStyle = g;
      ctx.fillRect(core.x - 220, core.y - 220, 440, 440);

      // packets spiralling into the core
      for (let i = 0; i < 5; i++) {
        const ang = t * 0.6 + (i * Math.PI * 2) / 5;
        const rad = 70 + 30 * Math.sin(t * 1.2 + i);
        const x = core.x + Math.cos(ang) * rad;
        const y = core.y + Math.sin(ang) * rad * 0.7;
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,226,160,0.8)";
        ctx.fill();
      }

      // core itself
      ctx.beginPath();
      ctx.arc(core.x, core.y, 7 + pulse * 3, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,240,210,0.95)";
      ctx.fill();

      raf = requestAnimationFrame(frame);
    }

    resize();
    frame();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} className="h-full w-full" />;
}
