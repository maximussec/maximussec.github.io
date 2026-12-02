"use client";

import React, { useEffect, useRef } from "react";

interface MeshNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

interface MouseState {
  x: number;
  y: number;
  active: boolean;
}

const NODE_LINK_DIST = 145;
const MOUSE_LINK_DIST = 195;
const MOUSE_PUSH_RADIUS = 160;

function computeNodeCount(width: number, height: number): number {
  const area = width * height;
  const densityCount = Math.round(area / 26000);
  return Math.max(28, Math.min(64, densityCount));
}

function createNodes(width: number, height: number): MeshNode[] {
  const count = computeNodeCount(width, height);
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.42,
    vy: (Math.random() - 0.5) * 0.42,
    size: 1.6 + Math.random() * 1.4,
  }));
}

function applyMouseReaction(node: MeshNode, mouse: MouseState): void {
  if (!mouse.active) return;
  const dx = node.x - mouse.x;
  const dy = node.y - mouse.y;
  const distSq = dx * dx + dy * dy;
  if (distSq === 0 || distSq > MOUSE_PUSH_RADIUS * MOUSE_PUSH_RADIUS) return;

  const dist = Math.sqrt(distSq);
  const strength = (1 - dist / MOUSE_PUSH_RADIUS) * 0.35;
  node.x += (dx / dist) * strength;
  node.y += (dy / dist) * strength;
}

function bounceHorizontal(node: MeshNode, width: number): void {
  if (node.x < 0 || node.x > width) {
    node.vx = -node.vx;
    node.x = Math.max(0, Math.min(width, node.x));
  }
}

function wrapVertical(node: MeshNode, height: number): void {
  if (node.y < 0) node.y += height;
  if (node.y > height) node.y -= height;
}

function stepNodes(
  nodes: MeshNode[],
  width: number,
  height: number,
  mouse: MouseState,
  scrollDelta: number
): void {
  const parallaxShift = scrollDelta * -0.14;
  for (const node of nodes) {
    node.x += node.vx;
    node.y += node.vy + parallaxShift;
    applyMouseReaction(node, mouse);
    bounceHorizontal(node, width);
    wrapVertical(node, height);
  }
}

function strokeEdge(
  ctx: CanvasRenderingContext2D,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  alpha: number,
  lineWidth: number
): void {
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(bx, by);
  ctx.strokeStyle = `rgba(15, 23, 42, ${alpha.toFixed(3)})`;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
}

function drawPairEdge(
  ctx: CanvasRenderingContext2D,
  a: MeshNode,
  b: MeshNode,
  mouse: MouseState
): void {
  const dist = Math.hypot(a.x - b.x, a.y - b.y);
  if (dist > NODE_LINK_DIST) return;

  const baseRatio = 1 - dist / NODE_LINK_DIST;
  const midDist = mouse.active
    ? Math.hypot((a.x + b.x) / 2 - mouse.x, (a.y + b.y) / 2 - mouse.y)
    : MOUSE_LINK_DIST + 1;
  const boost =
    midDist < MOUSE_LINK_DIST ? (1 - midDist / MOUSE_LINK_DIST) * 0.16 : 0;

  strokeEdge(ctx, a.x, a.y, b.x, b.y, baseRatio * 0.11 + boost, 1);
}

function drawMouseEdge(
  ctx: CanvasRenderingContext2D,
  node: MeshNode,
  mouse: MouseState
): void {
  if (!mouse.active) return;
  const dist = Math.hypot(node.x - mouse.x, node.y - mouse.y);
  if (dist > MOUSE_LINK_DIST) return;

  const alpha = (1 - dist / MOUSE_LINK_DIST) * 0.22;
  strokeEdge(ctx, node.x, node.y, mouse.x, mouse.y, alpha, 1.1);
}

function drawVertex(ctx: CanvasRenderingContext2D, node: MeshNode): void {
  const s = node.size;
  ctx.beginPath();
  ctx.moveTo(node.x, node.y - s);
  ctx.lineTo(node.x + s, node.y);
  ctx.lineTo(node.x, node.y + s);
  ctx.lineTo(node.x - s, node.y);
  ctx.closePath();
  ctx.fillStyle = "rgba(15, 23, 42, 0.22)";
  ctx.fill();
}

function renderFrame(
  ctx: CanvasRenderingContext2D,
  nodes: MeshNode[],
  width: number,
  height: number,
  mouse: MouseState
): void {
  ctx.clearRect(0, 0, width, height);

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      drawPairEdge(ctx, nodes[i], nodes[j], mouse);
    }
    drawMouseEdge(ctx, nodes[i], mouse);
    drawVertex(ctx, nodes[i]);
  }
}

export const GeometricBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let nodes = createNodes(width, height);
    const mouse: MouseState = { x: 0, y: 0, active: false };
    let rafId = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = createNodes(width, height);
    };

    const handlePointerMove = (event: PointerEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.active = true;
    };

    const handlePointerLeave = () => {
      mouse.active = false;
    };

    resize();
    renderFrame(ctx, nodes, width, height, mouse);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("pointerleave", handlePointerLeave);

    if (!prefersReducedMotion) {
      let lastScrollY = window.scrollY;
      const tick = () => {
        const currentScrollY = window.scrollY;
        const scrollDelta = currentScrollY - lastScrollY;
        lastScrollY = currentScrollY;
        stepNodes(nodes, width, height, mouse, scrollDelta);
        renderFrame(ctx, nodes, width, height, mouse);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
};
