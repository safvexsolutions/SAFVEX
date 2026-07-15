"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * The Safvex signature: a light-mode "automation field".
 * A lattice of nodes drifts in slow orbital motion — the network your
 * business runs on — and leans toward the visitor’s cursor. Rendered in
 * brand cobalt/iris on ivory, deliberately against the dark-3D-hero cliché.
 *
 * Performance: one instanced point cloud + one line segment pass,
 * DPR capped at 1.5, additive-free blending, ~420 nodes.
 */

const NODE_COUNT = 420;
const FIELD = { x: 11, y: 6.5, z: 3.5 };
const LINK_DIST = 1.35;

function Field() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const mouse = useRef(new THREE.Vector3(0, 0, 0));
  const { viewport, pointer } = useThree();

  const { positions, seeds, colors } = useMemo(() => {
    const positions = new Float32Array(NODE_COUNT * 3);
    const seeds = new Float32Array(NODE_COUNT * 3);
    const colors = new Float32Array(NODE_COUNT * 3);
    const cobalt = new THREE.Color("#2742F5");
    const iris = new THREE.Color("#7C5CFF");
    const c = new THREE.Color();
    for (let i = 0; i < NODE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * FIELD.x;
      positions[i * 3 + 1] = (Math.random() - 0.5) * FIELD.y;
      positions[i * 3 + 2] = (Math.random() - 0.5) * FIELD.z;
      seeds[i * 3] = Math.random() * Math.PI * 2;
      seeds[i * 3 + 1] = 0.15 + Math.random() * 0.35; // orbit radius
      seeds[i * 3 + 2] = 0.2 + Math.random() * 0.5; // speed
      c.lerpColors(cobalt, iris, Math.random());
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, seeds, colors };
  }, []);

  // Pre-allocated buffers for the connecting lines
  const maxLinks = NODE_COUNT * 4;
  const linePositions = useMemo(() => new Float32Array(maxLinks * 6), [maxLinks]);
  const base = useMemo(() => positions.slice(), [positions]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pts = pointsRef.current;
    const lines = linesRef.current;
    if (!pts || !lines) return;

    // Smoothly track the pointer in world space
    mouse.current.lerp(
      new THREE.Vector3(
        (pointer.x * viewport.width) / 2,
        (pointer.y * viewport.height) / 2,
        0
      ),
      0.06
    );

    const posAttr = pts.geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < NODE_COUNT; i++) {
      const ix = i * 3;
      const phase = seeds[ix];
      const radius = seeds[ix + 1];
      const speed = seeds[ix + 2];

      let x = base[ix] + Math.cos(t * speed + phase) * radius;
      let y = base[ix + 1] + Math.sin(t * speed * 0.8 + phase) * radius * 0.7;
      const z = base[ix + 2] + Math.sin(t * speed * 0.5 + phase) * 0.25;

      // Lean toward the cursor within a falloff radius
      const dx = mouse.current.x - x;
      const dy = mouse.current.y - y;
      const d2 = dx * dx + dy * dy;
      if (d2 < 6.25) {
        const f = (1 - Math.sqrt(d2) / 2.5) * 0.55;
        x += dx * f;
        y += dy * f;
      }

      arr[ix] = x;
      arr[ix + 1] = y;
      arr[ix + 2] = z;
    }
    posAttr.needsUpdate = true;

    // Rebuild short-range links (spatially naive but cheap at this count
    // thanks to early exit on squared distance)
    let li = 0;
    const maxD2 = LINK_DIST * LINK_DIST;
    for (let i = 0; i < NODE_COUNT && li < maxLinks; i++) {
      for (let j = i + 1; j < NODE_COUNT && li < maxLinks; j++) {
        const ax = arr[i * 3] - arr[j * 3];
        if (ax > LINK_DIST || ax < -LINK_DIST) continue;
        const ay = arr[i * 3 + 1] - arr[j * 3 + 1];
        if (ay > LINK_DIST || ay < -LINK_DIST) continue;
        const az = arr[i * 3 + 2] - arr[j * 3 + 2];
        if (ax * ax + ay * ay + az * az > maxD2) continue;
        linePositions.set(
          [arr[i * 3], arr[i * 3 + 1], arr[i * 3 + 2], arr[j * 3], arr[j * 3 + 1], arr[j * 3 + 2]],
          li * 6
        );
        li++;
      }
    }
    const lattr = lines.geometry.getAttribute("position") as THREE.BufferAttribute;
    lattr.needsUpdate = true;
    lines.geometry.setDrawRange(0, li * 2);
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.055}
          vertexColors
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#2742F5"
          transparent
          opacity={0.10}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
      aria-hidden
    >
      <Field />
    </Canvas>
  );
}
