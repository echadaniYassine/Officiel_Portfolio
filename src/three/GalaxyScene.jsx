import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Stars, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "../context/ThemeContext.jsx";
import { galaxyView } from "../lib/galaxyView.js";
import { warp } from "../lib/warp.js";
import { markSceneReady } from "../lib/sceneReady.js";

/* ---------- Camera path: one shot per section ---------- */
const IDS = ["top", "work", "skills", "experience", "about", "contact"];
// hero (wide) · work (drift left) · skills (dive in) · experience (orbit) · about (top-down) · contact (pull back)
const POS = [
  [0, 5, 30],
  [-15, 6, 16],
  [0, 1.6, 5.5],
  [9, 3, 10],
  [0, 20, 5],
  [0, 9, 34],
  [0, 12, 46],
];
const LOOK = [
  [-7, 0, 0],
  [-4, 0, 0],
  [3, 0, -3],
  [0, 0, 0],
  [0, 0, 0],
  [0, 0, 0],
  [0, 0, 0],
];

const ORIGIN = new THREE.Vector3(0, 0, 0);

// Phones and tablets: a lighter scene so scrolling stays smooth
const LITE =
  typeof window !== "undefined" &&
  (window.matchMedia("(pointer: coarse)").matches ||
    window.innerWidth < 768 ||
    (navigator.hardwareConcurrency ?? 8) <= 4 ||
    (navigator.deviceMemory ?? 8) <= 4);
/* Tells the page loader that the 3D scene has drawn its first frames */
function Ready() {
  const frames = useRef(0);
  useFrame(() => {
    if (++frames.current === 4) markSceneReady();
  });
  return null;
}

/* The v1 rig: it measures every frame, which gave the smooth scroll you liked */
function Rig() {
  const { camera, size } = useThree();
  const posCurve = useMemo(
    () => new THREE.CatmullRomCurve3(POS.map((p) => new THREE.Vector3(...p))),
    [],
  );
  const lookCurve = useMemo(
    () => new THREE.CatmullRomCurve3(LOOK.map((p) => new THREE.Vector3(...p))),
    [],
  );
  const pos = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const u = useRef(0);
  const mouse = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const startsRef = useRef([0, 1, 2, 3, 4, 5, 6]);
  const lastRef = useRef(-1000);

  useEffect(() => {
    const move = (e) => {
      mouse.current.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    galaxyView.camera = camera;
    return () => {
      galaxyView.camera = null;
    };
  }, [camera]);

  useFrame((_, dt) => {
    const y = window.scrollY;
    const now = performance.now();
    if (now - lastRef.current > 250) {
      lastRef.current = now;
      const vh = window.innerHeight;
      const end = document.documentElement.scrollHeight - vh;
      const s = IDS.map((id) => {
        const el = document.getElementById(id);
        return el
          ? Math.max(0, el.getBoundingClientRect().top + y - vh * 0.5)
          : 0;
      });
      s.push(Math.max(end, s[IDS.length - 1] + 1));
      startsRef.current = s;
    }
    const b = startsRef.current;

    let i = 0;
    for (let k = 0; k < IDS.length; k++) if (y >= b[k]) i = k;
    const f = THREE.MathUtils.clamp((y - b[i]) / (b[i + 1] - b[i] || 1), 0, 1);

    u.current = THREE.MathUtils.damp(u.current, (i + f) / IDS.length, 3.2, dt);
    posCurve.getPoint(u.current, pos);
    lookCurve.getPoint(u.current, look);

    // Gentle mouse parallax
    const m = mouse.current;
    m.x = THREE.MathUtils.damp(m.x, m.tx, 3, dt);
    m.y = THREE.MathUtils.damp(m.y, m.ty, 3, dt);
    pos.x += m.x * 1.6;
    pos.y += m.y * 1.0;
    const aspect = size.width / size.height;
    if (aspect < 1) {
      // Phones: pull the camera back further during the Skills shot so the sun doesn't cover the text
      const idx = u.current * IDS.length;
      const near = Math.max(0, 1 - Math.abs(idx - 2.5) / 1.3);
      pos.multiplyScalar(1 + (1 - aspect) * 0.35 + near * (1 - aspect) * 1.2);
    }

    if (size.width < 768) look.x *= 0.25; // keep the galaxy centered on phones

    // Theme-switch dive: fly toward the centre and widen the lens, then ease back
    const w = warp.v;
    if (w > 0.001) pos.lerp(ORIGIN, w * 0.72);
    const fov = 55 + w * 32;
    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }

    camera.position.copy(pos);
    camera.lookAt(look);
  });

  return null;
}

/* ---------- Textures (drawn once) ---------- */
// A small round dot: this is what removes the square pixels
let dotTex;
function getDot() {
  if (!dotTex) {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d");
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, "rgba(255,255,255,1)");
    grd.addColorStop(0.3, "rgba(255,255,255,0.85)");
    grd.addColorStop(0.65, "rgba(255,255,255,0.18)");
    grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    dotTex = new THREE.CanvasTexture(c);
    dotTex.colorSpace = THREE.SRGBColorSpace;
  }
  return dotTex;
}

// A big soft glow, for the core and the nebula clouds
let glowTex;
function getGlow() {
  if (!glowTex) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, "rgba(255,255,255,1)");
    grd.addColorStop(0.25, "rgba(255,255,255,0.45)");
    grd.addColorStop(0.6, "rgba(255,255,255,0.08)");
    grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    glowTex = new THREE.CanvasTexture(c);
    glowTex.colorSpace = THREE.SRGBColorSpace;
  }
  return glowTex;
}

/* ---------- Dark mode: the Galaxy ---------- */
function buildGalaxy(count) {
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);

  const R = 12,
    BRANCHES = 3,
    SPIN = 0.95,
    SPREAD = 0.32;
  const stops = ["#fff1c9", "#ffb46b", "#ff5fb8", "#8f7bff"].map(
    (h) => new THREE.Color(h),
  );
  const white = new THREE.Color("#ffffff");
  const pink = new THREE.Color("#ff7ac8");
  const tmp = new THREE.Color();
  const jit = () => Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? -1 : 1);

  for (let i = 0; i < count; i++) {
    let x, y, z, k;

    if (i < count * 0.1) {
      // glowing bulge in the middle
      const r = Math.pow(Math.random(), 2.2) * 3;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      x = r * Math.sin(ph) * Math.cos(th);
      y = r * Math.cos(ph) * 0.55;
      z = r * Math.sin(ph) * Math.sin(th);
      k = r / R;
    } else {
      // spiral arms
      const r = 0.8 + Math.pow(Math.random(), 1.35) * (R - 0.8);
      const ang = ((i % BRANCHES) / BRANCHES) * Math.PI * 2 + r * SPIN;
      k = r / R;
      x = Math.cos(ang) * r + jit() * SPREAD * r;
      z = Math.sin(ang) * r + jit() * SPREAD * r;
      y = jit() * SPREAD * r * 0.45 * (1.2 - k);
    }

    // colour: hot white-gold in the centre, orange, pink, violet at the edge
    const t = Math.min(k, 0.999) * 3;
    const s = Math.floor(t);
    tmp.copy(stops[s]).lerp(stops[s + 1], t - s);
    const roll = Math.random();
    if (roll < 0.08) tmp.copy(white);
    else if (roll < 0.14) tmp.copy(pink);

    pos.set([x, y, z], i * 3);
    col.set([tmp.r, tmp.g, tmp.b], i * 3);
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return g;
}

/* A glow sprite that fades out when the camera flies close, so text stays readable */
function Glow({
  position = [0, 0, 0],
  size,
  color,
  opacity,
  near = 7,
  far = 22,
}) {
  const mat = useRef();
  useFrame(({ camera }) => {
    if (!mat.current) return;
    const d = Math.hypot(
      camera.position.x - position[0],
      camera.position.y - position[1],
      camera.position.z - position[2],
    );
    mat.current.opacity = opacity * THREE.MathUtils.smoothstep(d, near, far);
  });
  return (
    <sprite position={position} scale={[size, size, 1]}>
      <spriteMaterial
        ref={mat}
        map={getGlow()}
        color={color}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </sprite>
  );
}

// x, y, z, size, colour, opacity
const CLOUDS = [
  [7, 0.2, -3, 11, "#c04bff", 0.1],
  [-6, 0, 5, 10, "#ff6ba8", 0.08],
];

function Nebula() {
  const ref = useRef();
  useFrame((_, dt) => {
    ref.current.rotation.y += dt * 0.03;
  });
  return (
    <group ref={ref}>
      {CLOUDS.map(([x, y, z, size, color, opacity], i) => (
        <Glow
          key={i}
          position={[x, y, z]}
          size={size}
          color={color}
          opacity={opacity}
        />
      ))}
    </group>
  );
}

function Galaxy({ count }) {
  const main = useMemo(() => buildGalaxy(count), [count]);
  const bright = useMemo(() => buildGalaxy(Math.round(count * 0.06)), [count]);
  const spin = useRef();
  const twinkle = useRef();

  useEffect(
    () => () => {
      main.dispose();
      bright.dispose();
    },
    [main, bright],
  );

  useFrame((state, dt) => {
    spin.current.rotation.y += dt * 0.04; // keeps turning when you stop scrolling
    twinkle.current.opacity =
      0.7 + 0.3 * Math.sin(state.clock.elapsedTime * 1.6);
  });

  return (
    <group rotation={[0.35, 0, -0.12]}>
      <group ref={spin}>
        {/* the dust: lots of small round stars */}
        <points geometry={main}>
          <pointsMaterial
            map={getDot()}
            size={LITE ? 0.12 : 0.085}
            sizeAttenuation
            vertexColors
            transparent
            opacity={0.9}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
        {/* a few bigger bright stars that twinkle */}
        <points geometry={bright}>
          <pointsMaterial
            ref={twinkle}
            map={getDot()}
            size={0.24}
            sizeAttenuation
            vertexColors
            transparent
            opacity={0.9}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>
      {!LITE && <Nebula />}{" "}
    </group>
  );
}

/* ---------- Glowing core ---------- */
function Core() {
  return (
    <group>
      <Glow size={9} color="#ffb85c" opacity={0.5} near={3.5} far={12} />
      <Glow size={3.6} color="#fff1c9" opacity={0.95} near={3.5} far={12} />
    </group>
  );
}

/* ---------- Meteors: thin lines ---------- */
let tailTex;
function getTail() {
  if (!tailTex) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 32;
    const g = c.getContext("2d");
    const h = g.createLinearGradient(0, 0, 256, 0);
    h.addColorStop(0, "rgba(255,255,255,0)");
    h.addColorStop(0.75, "rgba(255,255,255,0.55)");
    h.addColorStop(1, "rgba(255,255,255,1)");
    g.fillStyle = h;
    g.fillRect(0, 0, 256, 32);
    g.globalCompositeOperation = "destination-in";
    const v = g.createLinearGradient(0, 0, 0, 32);
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(0.5, "rgba(0,0,0,1)");
    v.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = v;
    g.fillRect(0, 0, 256, 32);
    tailTex = new THREE.CanvasTexture(c);
    tailTex.colorSpace = THREE.SRGBColorSpace;
  }
  return tailTex;
}

const METEOR_COLORS = ["#ffffff", "#fff1c9", "#ffd9a8", "#ffb4de", "#d3b8ff"];
const METEORS = 3; // how many can exist at once

function Meteors() {
  const rig = useRef();
  const refs = useRef([]);
  const { camera, size } = useThree();
  const st = useMemo(
    () =>
      Array.from({ length: METEORS }, () => ({
        wait: Math.random() * 3,
        p: 1,
        dur: 1,
        x: 0,
        y: 0,
        dx: 0,
        dy: 0,
        dist: 0,
      })),
    [],
  );

  useFrame((_, dt) => {
    // Stay glued to the camera so meteors show in every shot
    rig.current.position.copy(camera.position);
    rig.current.quaternion.copy(camera.quaternion);

    st.forEach((s, i) => {
      const g = refs.current[i];
      if (!g) return;

      if (s.p >= 1) {
        s.wait -= dt;
        if (s.wait > 0) {
          g.visible = false;
          return;
        }

        const depth = 30 + Math.random() * 30;
        const hh = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * depth;
        const hw = hh * (size.width / size.height);
        const px = (2 * hh) / size.height; // world units per screen pixel at this depth

        const ang = Math.PI * (1.1 + Math.random() * 0.25); // down and to the left
        s.dx = Math.cos(ang);
        s.dy = Math.sin(ang);
        s.x = (Math.random() * 1.5 - 0.2) * hw;
        s.y = (0.1 + Math.random() * 0.95) * hh;
        s.dist = hw * (1.1 + Math.random() * 0.8);
        s.dur = 0.45 + Math.random() * 0.7; // seconds to cross
        s.p = 0;
        s.wait = 0.4 + Math.random() * 3.2; // pause before the next one

        const len = px * (110 + Math.random() * 220); // 110-330 px long
        const thick = px * (3 + Math.random() * 2.5); // thin line
        const color = METEOR_COLORS[(Math.random() * METEOR_COLORS.length) | 0];
        const [tail, head] = g.children;
        tail.scale.set(len, thick, 1);
        tail.position.x = -len / 2; // the head sits at the group's origin
        tail.material.color.set(color);
        head.scale.setScalar(px * (6 + Math.random() * 4)); // tiny dot
        head.material.color.set(color);
        g.position.z = -depth;
        g.rotation.z = Math.atan2(s.dy, s.dx);
        g.visible = true;
      }

      s.p += dt / s.dur;
      const p = Math.min(s.p, 1);
      g.position.x = s.x + s.dx * s.dist * p;
      g.position.y = s.y + s.dy * s.dist * p;
      const a = Math.pow(Math.sin(p * Math.PI), 0.7) * 0.9;
      g.children[0].material.opacity = a;
      g.children[1].material.opacity = a;
      if (s.p >= 1) g.visible = false;
    });
  });

  return (
    <group ref={rig}>
      {Array.from({ length: METEORS }, (_, i) => (
        <group key={i} ref={(el) => (refs.current[i] = el)} visible={false}>
          <mesh>
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial
              map={getTail()}
              transparent
              opacity={0}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <sprite>
            <spriteMaterial
              map={getGlow()}
              transparent
              opacity={0}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </sprite>
        </group>
      ))}
    </group>
  );
}

/* ---------- Floating wireframe shapes ---------- */
function Shapes() {
  const { theme } = useTheme();
  const line = theme === "dark" ? "#ecebff" : "#2b1405";
  return (
    <>
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
        <mesh position={[-9, 4, 12]}>
          <icosahedronGeometry args={[1.3, 0]} />
          <meshBasicMaterial
            wireframe
            color={line}
            transparent
            opacity={0.55}
          />
        </mesh>
      </Float>
      <Float speed={1.6} rotationIntensity={1.2} floatIntensity={2}>
        <mesh position={[8, -3, 10]}>
          <tetrahedronGeometry args={[1.1, 0]} />
          <meshBasicMaterial
            wireframe
            color="#ffb400"
            transparent
            opacity={0.8}
          />
        </mesh>
      </Float>
    </>
  );
}

/* ---------- Scene ---------- */
export default function GalaxyScene() {
  const { theme } = useTheme();
  const [count] = useState(() => (LITE ? 9000 : 40000));
  const [dpr, setDpr] = useState(LITE ? 1 : 1.5);

  return (
    <Canvas
      dpr={dpr}
      resize={{ scroll: false, debounce: { scroll: 0, resize: 250 } }}
      camera={{ fov: 55, near: 0.1, far: 300, position: [0, 5, 30] }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
    >
      <PerformanceMonitor
        onDecline={() => setDpr(1)}
        onIncline={() => setDpr(LITE ? 1 : 1.5)}
      />
      <Rig />
      <Ready />
      {theme === "dark" ? (
        <Reveal key="galaxy">
          <Galaxy count={count} />
          <Core />
        </Reveal>
      ) : (
        <Reveal key="sun">
          <Sun />
          <Embers count={Math.round(count * 0.14)} />
          <Planets />
        </Reveal>
      )}
      <Shapes />
      {theme === "dark" && (
        <>
          <Stars
            radius={100}
            depth={50}
            count={LITE ? 800 : 2500}
            factor={5}
            fade
            speed={0.8}
          />
          {!LITE && <Meteors />}
        </>
      )}
    </Canvas>
  );
}

/* ---------- Light mode: the Sun ---------- */
const SUN_VERT = `
  varying vec3 vN; varying vec3 vP;
  void main() {
    vN = normalize(normalMatrix * normal);
    vP = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

const SUN_FRAG = `
  uniform float uTime; varying vec3 vN; varying vec3 vP;
  float f(vec3 p) {
    float s = 0.0, a = 0.5;
    for (int i = 0; i < ${LITE ? 2 : 4}; i++) {
      s += a * (sin(p.x * 2.0 + uTime * 0.4) * sin(p.y * 2.3 - uTime * 0.3) * sin(p.z * 2.1 + uTime * 0.2));
      p = p * 2.03 + vec3(1.7, 9.2, 3.1);
      a *= 0.5;
    }
    return s * 0.5 + 0.5;
  }
  void main() {
    float t = f(vP * 1.2);
    vec3 c = mix(vec3(1.0, 0.35, 0.05), vec3(1.0, 0.8, 0.2), t);
    c = mix(c, vec3(1.0, 0.95, 0.7), pow(t, 3.0));
    float rim = pow(1.0 - max(dot(normalize(vN), vec3(0.0, 0.0, 1.0)), 0.0), 2.0);
    c += vec3(1.0, 0.5, 0.1) * rim * 0.6;
    gl_FragColor = vec4(c, 1.0);
  }`;

function Sun() {
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  useFrame((_, dt) => {
    uniforms.uTime.value += dt;
  });
  return (
    <group>
      <mesh>
        <sphereGeometry args={[2.4, LITE ? 32 : 64, LITE ? 32 : 64]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={SUN_VERT}
          fragmentShader={SUN_FRAG}
        />
      </mesh>
      {[
        [3.0, 0.22],
        [4.2, 0.1],
      ].map(([r, o]) => (
        <mesh key={r}>
          <sphereGeometry args={[r, 32, 32]} />
          <meshBasicMaterial
            color="#ffb400"
            transparent
            opacity={o}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function Embers({ count }) {
  const ref = useRef();
  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = ["#ff6b3d", "#ffb400", "#ffd36b", "#ff4d6d"].map(
      (h) => new THREE.Color(h),
    );
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.pow(Math.random(), 1.6) * 10;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos.set(
        [
          r * Math.sin(ph) * Math.cos(th),
          r * Math.cos(ph) * 0.6,
          r * Math.sin(ph) * Math.sin(th),
        ],
        i * 3,
      );
      const c = palette[(Math.random() * palette.length) | 0];
      col.set([c.r, c.g, c.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame((_, dt) => {
    ref.current.rotation.y += dt * 0.03;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.09}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
      />
    </points>
  );
}

const ORBITS = [
  { r: 6.5, size: 0.28, color: "#5a3cff", speed: 0.25, tilt: 0.2 },
  { r: 9.5, size: 0.42, color: "#17143a", speed: 0.15, tilt: -0.15 },
  { r: 13.5, size: 0.34, color: "#ff6b3d", speed: 0.1, tilt: 0.3 },
];

function Planets() {
  const refs = useRef([]);
  useFrame((_, dt) =>
    refs.current.forEach((g, i) => {
      g.rotation.y += dt * ORBITS[i].speed;
    }),
  );
  return ORBITS.map((o, i) => (
    <group key={i} rotation={[o.tilt, 0, 0]}>
      <mesh rotation-x={Math.PI / 2}>
        <torusGeometry args={[o.r, 0.012, 8, 160]} />
        <meshBasicMaterial color="#17143a" transparent opacity={0.22} />
      </mesh>
      <group ref={(el) => (refs.current[i] = el)}>
        <mesh position={[o.r, 0, 0]}>
          <sphereGeometry args={[o.size, 24, 24]} />
          <meshBasicMaterial color={o.color} />
        </mesh>
      </group>
    </group>
  ));
}

/* Grows the new scene in when the theme flips */
function Reveal({ children }) {
  const g = useRef();
  useFrame((_, dt) =>
    g.current.scale.setScalar(
      THREE.MathUtils.damp(g.current.scale.x, 1, 4, dt),
    ),
  );
  return (
    <group ref={g} scale={0.001}>
      {children}
    </group>
  );
}
