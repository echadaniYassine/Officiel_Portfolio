/* The assistant's 3D logo: stars build it, it lives in the button, and it opens the panel.
   One unit is one CSS pixel, so the logo lines up with the HTML around it. */
import * as THREE from 'three'

const LENS = 30
const STARS = window.innerWidth < 768 ? 700 : 1500
const PALETTES = {
  dark: { face: '#ffffff', side: '#6a4dff', ring: '#c9beff', stars: ['#fff1c9', '#ffb46b', '#ff5fb8', '#b3a6ff', '#ffffff'] },
  light: { face: '#3a1a06', side: '#f0590f', ring: '#d9480f', stars: ['#d9480f', '#ff8a1f', '#c2410c', '#8f5400', '#ffb400'] },
}
const clamp = (x) => Math.min(1, Math.max(0, x))
const part = (t, from, to) => clamp((t - from) / (to - from))
const smooth = (x) => x * x * (3 - 2 * x)
const inOut = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2)
const out = (x) => 1 - (1 - x) ** 3
const overshoot = (x) => 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2
const mix = (a, b, t) => a + (b - a) * t
/** Moves and scales between two places. Scale is mixed as a ratio, so growth looks even. */
const travel = (a, b, t) => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), s: a.s * (b.s / a.s) ** t })

const THICK = 2.5
const SLANT = 0.245

function solid(shape, materials) {
  const body = new THREE.ExtrudeGeometry(shape, { depth: 5, bevelSize: 0.5, bevelThickness: 0.6, bevelSegments: 3, curveSegments: 14 })
  body.translate(0, 0, -2.5)
  return new THREE.Mesh(body, materials)
}

/** The slash, upright. */
function bar(length, materials) {
  const shape = new THREE.Shape()
  shape.absarc(0, length / 2, THICK, 0, Math.PI)
  shape.absarc(0, -length / 2, THICK, Math.PI, Math.PI * 2)
  return solid(shape, materials)
}

/** One bracket as a single piece, with round ends and a round corner. `turn` is 1 for ">" and -1 for "<". */
function bracket(turn, materials) {
  const [x0, x1, y] = [8, 17, 10]
  const slope = Math.atan2(y, x1 - x0)
  const quarter = Math.PI / 2
  const shape = new THREE.Shape()
  shape.absarc(x1, 0, THICK, slope - quarter, quarter - slope)
  shape.absarc(x0, y, THICK, quarter - slope, quarter - slope + Math.PI)
  shape.lineTo(x1 - THICK / Math.sin(slope), 0)
  shape.absarc(x0, -y, THICK, slope + quarter, slope + quarter + Math.PI)
  const mesh = solid(shape, materials)
  if (turn < 0) mesh.rotation.z = Math.PI
  return mesh
}

function glowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const g = canvas.getContext('2d')
  const fill = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  for (const [at, a] of [[0, 1], [0.3, 0.7], [0.65, 0.14], [1, 0]]) fill.addColorStop(at, `rgba(255,255,255,${a})`)
  g.fillStyle = fill
  g.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(canvas)
}

export function createLogoScene(canvas) {
  const map = glowTexture()
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(LENS, 1, 10, 9000)
  const face = new THREE.MeshStandardMaterial({ roughness: 0.38, metalness: 0.05 })
  const side = new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.25 })

  const key = new THREE.DirectionalLight('#ffffff', 2.4)
  key.position.set(-0.5, 0.9, 1)
  scene.add(new THREE.HemisphereLight('#ffffff', '#7a5cff', 1.5), key)

  // The three parts of the logo, each able to move on its own.
  const logo = new THREE.Group()
  const left = new THREE.Group()
  const right = new THREE.Group()
  const slash = new THREE.Group()
  const skin = [face, side]
  left.add(bracket(-1, skin))
  right.add(bracket(1, skin))
  slash.add(bar(24.7, skin))
  slash.rotation.z = -SLANT
  const ringSkin = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false })
  const ring = new THREE.Mesh(new THREE.TorusGeometry(27, 0.85, 10, 120), ringSkin)
  const orbit = new THREE.Group()
  orbit.rotation.set(-1.2, 0.22, 0, 'ZXY')
  orbit.rotation.z = 0.35
  const moon = new THREE.Group()
  const ball = new THREE.Mesh(new THREE.SphereGeometry(3.7, 24, 24), new THREE.MeshStandardMaterial({ color: '#ffb400', emissive: '#ff9a00', emissiveIntensity: 0.75, roughness: 0.4 }))
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map, color: '#ffb400', transparent: true, opacity: 0.55, depthWrite: false }))
  halo.scale.setScalar(20)
  const lamp = new THREE.PointLight('#ffb400', 1, 0, 0)
  moon.add(ball, halo, lamp)
  orbit.add(ring, moon)
  logo.add(left, right, slash, orbit)
  scene.add(logo)

  // Where each star lands: random spots on the bars.
  const spots = []
  for (const group of [left, right, slash]) {
    for (const mesh of group.children) {
      mesh.rotation.z += group.rotation.z
      mesh.updateMatrix()
      mesh.userData.spot = mesh.matrix.clone()
      mesh.rotation.z -= group.rotation.z
      const { position } = mesh.geometry.attributes
      spots.push({ mesh, position })
    }
  }
  const stars = Array.from({ length: STARS }, () => {
    const { mesh, position } = spots[Math.floor(Math.random() * spots.length)]
    const a = new THREE.Vector3().fromBufferAttribute(position, Math.floor(Math.random() * position.count))
    const b = new THREE.Vector3().fromBufferAttribute(position, Math.floor(Math.random() * position.count))
    return { to: a.lerp(b, Math.random()).applyMatrix4(mesh.userData.spot), wait: Math.random() ** 1.4, turn: Math.random() * 6.283, far: 20 + Math.random() ** 2 * 190, bend: Math.random() - 0.5 }
  })
  const flock = new THREE.BufferGeometry()
  const spot = new THREE.BufferAttribute(new Float32Array(STARS * 3), 3)
  const tint = new THREE.BufferAttribute(new Float32Array(STARS * 3), 3)
  flock.setAttribute('position', spot)
  flock.setAttribute('color', tint)
  const starSkin = new THREE.PointsMaterial({ map, size: 5, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, depthTest: false })
  const swarm = new THREE.Points(flock, starSkin)
  swarm.frustumCulled = false
  scene.add(swarm)

  let box = ''
  const lean = { x: 0, y: 0 }

  /** Draws only the part of the window that is needed: all of it in flight, a small square at rest. */
  function frame(x, y, w, h) {
    const next = [x, y, w, h, window.innerWidth, window.innerHeight, window.devicePixelRatio].join()
    if (next === box) return
    box = next
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, w > 200 && window.innerWidth < 768 ? 1.5 : 2))
    renderer.setSize(w, h)
    canvas.style.transform = `translate(${x}px,${y}px)`
    camera.aspect = window.innerWidth / window.innerHeight
    camera.position.z = window.innerHeight / 2 / Math.tan((LENS * Math.PI) / 360)
    camera.setViewOffset(window.innerWidth, window.innerHeight, x, y, w, h)
  }

  function place({ x, y, s }) {
    logo.position.set(x - window.innerWidth / 2, window.innerHeight / 2 - y, 0)
    logo.scale.setScalar(s)
  }

  function idle(time, pointer) {
    lean.x += (pointer.x * 0.25 - lean.x) * 0.08
    lean.y += (pointer.y * 0.25 - lean.y) * 0.08
    logo.rotation.set(lean.y, Math.sin(time * 1.1) * 0.3 + lean.x, 0)
    const a = -time * 1.9
    moon.position.set(Math.cos(a) * 27, Math.sin(a) * 27, 0)
    lamp.intensity = 2.2
  }

  function spread(gap, slashSize) {
    slash.rotation.z = -SLANT
    left.position.x = -gap
    right.position.x = gap
    slash.scale.set(slashSize, slashSize, slashSize)
    slash.visible = slashSize > 0.01
  }

  return {
    theme(name) {
      const colors = PALETTES[name]
      face.color.set(colors.face)
      side.color.set(colors.side)
      ringSkin.color.set(colors.ring)
      starSkin.blending = name === 'dark' ? THREE.AdditiveBlending : THREE.NormalBlending
      const color = new THREE.Color()
      stars.forEach((_, i) => tint.setXYZ(i, ...color.set(colors.stars[i % colors.stars.length]).toArray()))
      tint.needsUpdate = true
    },

    /** t from 0 to 1: stars leave the galaxy, circle in, and become the logo. */
    arrive(t, time, from, seat) {
      frame(0, 0, window.innerWidth, window.innerHeight)
      place(seat)
      const solid = part(t, 0.7, 0.9)
      idle(time, { x: 0, y: 0 })
      logo.rotation.y += (1 - out(part(t, 0.66, 1))) * -5
      logo.scale.setScalar(seat.s * Math.max(0.001, overshoot(solid)))
      logo.visible = solid > 0
      spread(0, 1)
      orbit.scale.setScalar(Math.max(0.001, overshoot(part(t, 0.8, 1))))
      ringSkin.opacity = part(t, 0.8, 0.95) * 0.9

      const x0 = from.x - window.innerWidth / 2
      const y0 = window.innerHeight / 2 - from.y
      const x1 = seat.x - window.innerWidth / 2
      const y1 = window.innerHeight / 2 - seat.y
      swarm.visible = t < 0.96
      starSkin.size = mix(5.5, 2.6, part(t, 0.35, 0.65))
      starSkin.opacity = Math.min(part(t, 0, 0.06), 1 - part(t, 0.8, 0.95))
      stars.forEach((star, i) => {
        const p = smooth(part(t, star.wait * 0.32, 0.5 + star.wait * 0.28))
        // A ring of stars turns around the core, stretches into an arm, and winds into the logo.
        const wind = star.turn + t * 4 + p * 5
        const wide = star.far * (1 - p) ** 1.3 + Math.sin(p * Math.PI) * 46
        const arc = Math.sin(p * Math.PI) * (window.innerHeight * 0.2 + star.bend * 130)
        spot.setXYZ(
          i,
          mix(x0, x1 + star.to.x * seat.s, p) + Math.cos(wind) * wide * (1 - p * 0.9),
          mix(y0, y1 + star.to.y * seat.s, p) + Math.sin(wind) * wide * 0.5 * (1 - p * 0.9) + arc,
          Math.sin(wind) * wide + Math.sin(p * Math.PI) * 260,
        )
      })
      spot.needsUpdate = true
      renderer.render(scene, camera)
    },

    /**
     * t from 0 (launcher) to 1 (open). Returns how much of the panel shows, from its middle.
     * Closing plays the same thing backwards.
     */
    open(t, time, seat, panel, home, pointer) {
      frame(0, 0, window.innerWidth, window.innerHeight)
      swarm.visible = false
      logo.visible = true
      const phone = window.innerWidth < 640
      const big = { x: panel.x + panel.w / 2, y: panel.y + panel.h / 2, s: phone ? 6.4 : 8.6 }
      const lift = inOut(part(t, 0, 0.42))
      const land = inOut(part(t, 0.7, 1))
      const at = land > 0 ? travel(big, home, land) : travel(seat, big, lift)
      place(at)
      logo.position.y += Math.sin(lift * Math.PI) * 60
      idle(time, pointer)
      const calm = 1 - Math.max(part(t, 0.1, 0.4) - part(t, 0.86, 1), 0)
      logo.rotation.x *= calm
      logo.rotation.y = logo.rotation.y * calm + lift * Math.PI * 2 + land * Math.PI * 2

      const apart = inOut(part(t, 0.38, 0.7))
      const edge = Math.max(0, panel.w / 2 / big.s - 13)
      spread(edge * apart * (1 - land), t < 0.42 ? 1 : smooth(part(t, 0.74, 0.94)))
      // The slash straightens into the slit that the panel comes out of.
      const slit = smooth(part(t, 0.3, 0.42))
      if (slit > 0 && t < 0.5) {
        slash.visible = true
        slash.rotation.z = -SLANT * (1 - slit)
        const thin = Math.max(0.001, 1 - 0.85 * slit - 0.15 * part(t, 0.42, 0.5))
        slash.scale.set(thin, mix(1, panel.h / (29.7 * big.s), slit), thin)
      }
      left.rotation.y = Math.sin(apart * Math.PI) * 0.7
      right.rotation.y = -left.rotation.y

      // The ring becomes a wave when the logo takes off, and comes back when it lands.
      const wave = part(t, 0.12, 0.44)
      const back = smooth(part(t, 0.88, 1))
      orbit.scale.setScalar(Math.max(0.001, t < 0.6 ? 1 + out(wave) * 1.5 : back))
      ringSkin.opacity = t < 0.6 ? 0.9 * (1 - wave) : back * 0.9
      moon.visible = t < 0.3 || t > 0.88
      renderer.render(scene, camera)
      return apart
    },

    /** The logo at rest, in the launcher or in the header of the panel. */
    rest(time, seat, hover, pointer) {
      const half = Math.round(seat.s * 40)
      frame(Math.round(seat.x) - half, Math.round(seat.y) - half, half * 2, half * 2)
      swarm.visible = false
      logo.visible = moon.visible = true
      place(seat)
      idle(time, pointer)
      left.rotation.y = right.rotation.y = 0
      spread(hover * 3.4, 1)
      orbit.scale.setScalar(1)
      ringSkin.opacity = 0.9
      renderer.render(scene, camera)
    },

    dispose() {
      scene.traverse(({ geometry, material }) => {
        geometry?.dispose()
        for (const one of [material].flat()) one?.dispose()
      })
      map.dispose()
      renderer.dispose()
    },
  }
}
