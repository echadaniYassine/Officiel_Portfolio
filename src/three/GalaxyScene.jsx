import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "../context/ThemeContext.jsx";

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

  useEffect(() => {
    const move = (e) => {
      mouse.current.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useFrame((_, dt) => {
    const vh = window.innerHeight;
    const y = window.scrollY;
    const end = document.documentElement.scrollHeight - vh;

    // Scroll position where each section "starts"
    const starts = IDS.map((id) => {
      const el = document.getElementById(id);
      return el
        ? Math.max(0, el.getBoundingClientRect().top + y - vh * 0.5)
        : 0;
    });
    starts.push(Math.max(end, starts[IDS.length - 1] + 1));

    let i = 0;
    for (let k = 0; k < IDS.length; k++) if (y >= starts[k]) i = k;
    const f = THREE.MathUtils.clamp(
      (y - starts[i]) / (starts[i + 1] - starts[i] || 1),
      0,
      1,
    );

    u.current = THREE.MathUtils.damp(u.current, (i + f) / IDS.length, 3.2, dt);
    posCurve.getPoint(u.current, pos);
    lookCurve.getPoint(u.current, look);

    // Gentle mouse parallax
    const m = mouse.current;
    m.x = THREE.MathUtils.damp(m.x, m.tx, 3, dt);
    m.y = THREE.MathUtils.damp(m.y, m.ty, 3, dt);
    pos.x += m.x * 1.6;
    pos.y += m.y * 1.0;

    if (size.width < 768) look.x *= 0.25; // keep the galaxy centered on phones

    camera.position.copy(pos);
    camera.lookAt(look);
  });

  return null;
}

/* ---------- Galaxy particles ---------- */
const PALETTE = {
  dark: ["#ffd36b", "#c04bff", "#6c4dff"],
  light: ["#e08a00", "#9b2fff", "#3a1fd1"],
};

function Galaxy({ count }) {
  const { theme } = useTheme();
  const points = useRef();

  const geometry = useMemo(() => {
    const [a, b, c] = PALETTE[theme].map((h) => new THREE.Color(h));
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const R = 11,
      branches = 3,
      spin = 1.1,
      spread = 0.38;
    const tmp = new THREE.Color();
    const jitter = () =>
      Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1);

    for (let i = 0; i < count; i++) {
      const r = Math.pow(Math.random(), 1.4) * R;
      const angle = ((i % branches) / branches) * Math.PI * 2 + r * spin;
      positions[i * 3] = Math.cos(angle) * r + jitter() * spread * r;
      positions[i * 3 + 1] = jitter() * spread * r * 0.5;
      positions[i * 3 + 2] = Math.sin(angle) * r + jitter() * spread * r;

      const k = r / R;
      if (k < 0.5) tmp.copy(a).lerp(b, k * 2);
      else tmp.copy(b).lerp(c, (k - 0.5) * 2);
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }, [count, theme]);

  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame((_, dt) => {
    points.current.rotation.y += dt * 0.04;
  });

  const dark = theme === "dark";
  return (
    <group rotation={[0.35, 0, -0.12]}>
      <points ref={points} geometry={geometry}>
        <pointsMaterial
          size={dark ? 0.055 : 0.07}
          sizeAttenuation
          vertexColors
          transparent
          opacity={dark ? 0.95 : 0.85}
          depthWrite={false}
          blending={dark ? THREE.AdditiveBlending : THREE.NormalBlending}
        />
      </points>
    </group>
  );
}

/* ---------- Glowing core ---------- */
function Core() {
  const { theme } = useTheme();
  const color = theme === "dark" ? "#ffd36b" : "#ff9f1a";
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.4, 32, 32]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.16}
          depthWrite={false}
        />
      </mesh>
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
  const [count] = useState(() => (window.innerWidth < 768 ? 22000 : 50000));

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ fov: 55, near: 0.1, far: 300, position: [0, 5, 30] }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
    >
      <Rig />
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
        <Stars
          radius={90}
          depth={40}
          count={2500}
          factor={4}
          fade
          speed={0.6}
        />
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
    for (int i = 0; i < 4; i++) {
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
        <sphereGeometry args={[2.4, 64, 64]} />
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
