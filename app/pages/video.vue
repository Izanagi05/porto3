<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from "vue"

const audio = ref(null)
const currentTime = ref(0)
const introVisible = ref(true)
const outroActive = ref(false)
const impactFlashActive = ref(false)

let raf = 0
let introTimer = 0
let flashTimer = 0
let lastActiveId = null

/*
|--------------------------------------------------------------------------
| SCENES — scene terbaru kamu (enter / main / exit phases + keyframes)
|--------------------------------------------------------------------------
| - enter/main/exit: masing-masing punya { enabled, duration?, effects }
| - keyframes: track per-properti (x, y, scale, rotate, opacity, blur) yang
|   kalau diisi, OVERRIDE layout statis untuk properti itu (persis After Effects)
| - impactFlash: true → trigger flash putih sekilas saat scene ini masuk aktif
|   (ini yang bikin "double clap" punch-nya kerasa, dipasangkan ke scene yang
|   sudah punya efek `flash` di enter/main-nya biar nyambung)
|--------------------------------------------------------------------------
*/
const scenes = [ 
  {
    id: 1,
    time: 0,
    duration: 2.43,
    image: "/vidimg/1.png",
    layout: { x: 0, y: 0, scale: 1 },
    enter: {
      enabled: true,
      duration: 0.3,
      effects: { blurIn: { from: 8, to: 0 }, zoomIn: { from: 1, to: 2 }, softShake: { amp: 4, speed: 70, rotate: 0.6 } },
    },
    main: {
      enabled: true,
      effects: { softShake: { amp: 4, speed: 70, rotate: 0.6 } },
    },
    exit: {
      enabled: true,
      duration: 4,
      effects: { blurIn: { from: 0, to: 8 }, zoomOut: { from: 1.3, to: 1, start: 0, end: 0.85 }, slideFlow: { direction: "top", distance: 960, start: 0.65, end: 1 }, softShake: { amp: 4, speed: 70, rotate: 0.6 } },
    },
  },
  {
    id: 2,
    time: 2.43,
    duration: 2.452,
    image: "/vidimg/2.png",
    layout: { x: 0, y: 0, scale: 1 },
    enter: {
      enabled: true,
      duration: 0.2,
      effects: { slideFlow: { direction: "bottom", distance: 960, opacity: true, start: 0.65, end: 0.82 }, blurIn: { from: 8, to: 0 }, zoomIn: { from: 1.08, to: 1 }, softShake: { amp: 4, speed: 70, rotate: 0.6 } },
    },
    main: {
      enabled: true,
      effects: { softShake: { amp: 4, speed: 70, rotate: 0.6 } },
    },
    exit: {
      enabled: true,
      duration: 0.35,
      effects: { blurIn: { from: 0, to: 8 }, zoomOut: { from: 0.4, to: 1, punch: false }, softShake: { amp: 8, speed: 70, rotate: 0.6 } },
    },
  },
  {
    id: 3,
    time: 4.882,
    duration: 1.625,
    image: "/vidimg/5.png",
    layout: { x: 0, y: 0, scale: 1 },
    keyframes: {
      scale: [{ t: 0, v: 0.4, ease: "bezier", bezier: [0.42, 0, 0.58, 1] }, { t: 0.267, v: 0.981, ease: "easeOut" }]
    },
    enter: { enabled: false },
    main: {
      enabled: true,
      effects: { softShake: { amp: 4, speed: 70, rotate: 0.7 } },
    },
    exit: {
      enabled: true,
      duration: 0.5,
      effects: {},
    },
  },
  {
    id: 4,
    time: 6.507,
    duration: 0.268,
    image: "/vidimg/2.png",
    layout: { x: 0, y: 0, scale: 1 },
    enter: {
      enabled: true,
      duration: 0.12,
      effects: {},
    },
    main: {
      enabled: true,
      effects: { blurIn: { from: 20, to: 0 } },
    },
    exit: {
      enabled: true,
      duration: 0.05,
      effects: {},
    },
  },
  {
    id: 5,
    time: 6.775,
    duration: 2.711,
    image: "/vidimg/4.png",
    layout: { x: 0, y: 0, scale: 1 },
    enter: {
      enabled: true,
      duration: 3.98,
      effects: { blurIn: { from: 12, to: 0, end: 0.5, start: 0 }, softShake: { amp: 8, speed: 30, rotate: 0.2 }, zoomIn: { from: 0.8, to: 1, punch: true, end: 0.5 } },
    },
    main: {
      enabled: true,
      effects: { zoomOut: { from: 1, to: 0.8, punch: true, start: 0.5 }, softShake: { amp: 8, speed: 20, rotate: 0.2 } },
    },
    exit: {
      enabled: true,
      duration: 0.47,
      effects: { softShake: { amp: 8, speed: 40, rotate: 0.9 } },
    },
  },
  {
    id: 6,
    time: 9.486,
    duration: 2.43,
    image: "/vidimg/1.png",
    layout: { x: 0, y: 0, scale: 1 },
    enter: {
      enabled: true,
      duration: 0.3,
      effects: { blurIn: { from: 8, to: 0 }, zoomIn: { from: 1, to: 2 }, softShake: { amp: 4, speed: 70, rotate: 0.6 } },
    },
    main: {
      enabled: true,
      effects: { softShake: { amp: 4, speed: 70, rotate: 0.6 } },
    },
    exit: {
      enabled: true,
      duration: 4,
      effects: { blurIn: { from: 0, to: 8 }, zoomOut: { from: 1.3, to: 1, start: 0, end: 0.85 }, slideFlow: { direction: "top", distance: 960, start: 0.65, end: 1 }, softShake: { amp: 4, speed: 70, rotate: 0.6 } },
    },
  },
  {
    id: 7,
    time: 11.916,
    duration: 2.452,
    image: "/vidimg/2.png",
    layout: { x: 0, y: 0, scale: 1 },
    enter: {
      enabled: true,
      duration: 0.2,
      effects: { slideFlow: { direction: "bottom", distance: 960, opacity: true, start: 0.65, end: 0.82 }, blurIn: { from: 8, to: 0 }, zoomIn: { from: 1.08, to: 1 }, softShake: { amp: 4, speed: 70, rotate: 0.6 } },
    },
    main: {
      enabled: true,
      effects: { softShake: { amp: 4, speed: 70, rotate: 0.6 } },
    },
    exit: {
      enabled: true,
      duration: 0.35,
      effects: { blurIn: { from: 0, to: 8 }, zoomOut: { from: 0.4, to: 1, punch: false }, softShake: { amp: 8, speed: 70, rotate: 0.6 } },
    },
  },
  {
    id: 8,
    time: 14.368,
    duration: 1.42,
    image: "/vidimg/5.png",
    layout: { x: 0, y: 0, scale: 1 },
    keyframes: {
      scale: [{ t: 0, v: 0.4, ease: "bezier", bezier: [0.42, 0, 0.58, 1] }, { t: 0.267, v: 0.981, ease: "easeOut" }]
    },
    enter: { enabled: false },
    main: {
      enabled: true,
      effects: { softShake: { amp: 4, speed: 70, rotate: 0.7 } },
    },
    exit: {
      enabled: true,
      duration: 0.01,
      effects: {},
    },
  },
  {
    id: 13,
    time: 15.788,
    duration: 0.262,
    image: "/vidimg/2.png",
    layout: { x: 0, y: 0, scale: 1 },
    enter: {
      enabled: true,
      duration: 0.3,
      effects: { tilt: { from: -4, to: 0 } },
    },
    main: {
      enabled: true,
      effects: { pulse: { amount: 0.03, speed: 8 } },
    },
    exit: { enabled: false },
  },
  {
    id: 14,
    time: 16.05,
    duration: 0.276,
    image: "/vidimg/4.png",
    layout: { x: 0, y: 0, scale: 1 },
    enter: {
      enabled: true,
      duration: 0.3,
      effects: { zoomOut: { from: 1, to: 1.15 }, flash: { brightFrom: 2.8, brightTo: 1 } },
    },
    main: {
      enabled: true,
      effects: { softShake: { amp: 12, speed: 11, rotate: 0.35 } },
    },
    exit: { enabled: false },
  },
  {
    id: 15,
    time: 16.326,
    duration: 0.333,
    image: "/vidimg/3.png",
    layout: { x: 0, y: 0, scale: 1 },
    enter: {
      enabled: true,
      duration: 0.35,
      effects: { fade: { from: 0, to: 1 } },
    },
    main: {
      enabled: true,
      effects: { softShake: { amp: 8, speed: 60, rotate: 0.2 } },
    },
    exit: { enabled: false },
  },
  {
    id: 16,
    time: 16.659,
    duration: 0.336,
    image: "/vidimg/1.png",
    layout: { x: 0, y: 0, scale: 1 },
    enter: {
      enabled: true,
      duration: 0.3,
      effects: { panRight: { from: 70, to: 0 }, blurIn: { from: 14, to: 0 } },
    },
    main: {
      enabled: true,
      effects: { pulse: { amount: 0.03, speed: 8 } },
    },
    exit: { enabled: false },
  },
  {
    id: 17,
    time: 16.995,
    duration: 0.337,
    image: "/vidimg/5.png",
    layout: { x: 0, y: 0, scale: 1 },
    enter: {
      enabled: true,
      duration: 0.3,
      effects: { flash: { brightFrom: 3, brightTo: 1 }, tilt: { from: -5, to: 0 } },
    },
    main: {
      enabled: true,
      effects: { softShake: { amp: 14, speed: 130, rotate: 0.35 } },
    },
    exit: { enabled: false },
  },
  {
    id: 18,
    time: 17.332,
    duration: 6.494,
    image: "/vidimg/2.png",
    layout: { x: 0, y: 0, scale: 1 },
    enter: {
      enabled: true,
      duration: 0.35,
      effects: { zoomIn: { from: 1.75, to: 1 }, blurIn: { from: 18, to: 0 } },
    },
    main: {
      enabled: true,
      effects: {},
    },
    exit: { enabled: false },
  },
  {
    id: 19,
    time: 23.826,
    duration: 1.14,
    image: "/vidimg/4.png",
    layout: { x: 0, y: 0, scale: 1 },
    enter: {
      enabled: true,
      duration: 0.3,
      effects: { panLeft: { from: -60, to: 0 } },
    },
    main: {
      enabled: true,
      effects: { pulse: { amount: 0.04, speed: 10 } },
    },
    exit: { enabled: false },
  },
  {
    id: 20,
    time: 24.966,
    duration: 1.353,
    image: "/vidimg/3.png",
    layout: { x: 0, y: 0, scale: 1 },
    enter: {
      enabled: true,
      duration: 0.3,
      effects: { flash: { brightFrom: 3.5, brightTo: 1 }, zoomOut: { from: 1, to: 1.18 } },
    },
    main: {
      enabled: true,
      effects: { softShake: { amp: 16, speed: 150, rotate: 0.4 } },
    },
    exit: { enabled: false },
  },
  {
    id: 21,
    time: 26.319,
    duration: 1.27,
    image: "/vidimg/1.png",
    layout: { x: 0, y: 0, scale: 1 },
    enter: {
      enabled: true,
      duration: 0.35,
      effects: { zoomIn: { from: 1.6, to: 1 }, tilt: { from: -4, to: 0 }, fade: { from: 0, to: 1 } },
    },
    main: {
      enabled: true,
      effects: {},
    },
    exit: { enabled: false },
  },
  {
    id: 22,
    time: 27.589,
    duration: 1.437,
    image: "/vidimg/5.png",
    layout: { x: 0, y: 0, scale: 1 },
    enter: {
      enabled: true,
      duration: 0.2,
      effects: { flash: { brightFrom: 4, brightTo: 1 } },
    },
    main: {
      enabled: true,
      effects: { pulse: { amount: 0.06, speed: 12 }, softShake: { amp: 18, speed: 170, rotate: 0.45 } },
    },
    exit: { enabled: false },
  },
  {
    id: 23,
    time: 29.026,
    duration: 1,
    image: "/vidimg/2.png",
    layout: { x: 0, y: 0, scale: 1 },
    enter: {
      enabled: true,
      duration: 0.3,
      effects: { zoomOut: { from: 1, to: 1.14 }, blurIn: { from: 14, to: 0 }, fade: { from: 0, to: 1 } },
    },
    main: {
      enabled: true,
      effects: {},
    },
    exit: { enabled: false },
  }

]
const lastIndex = scenes.length - 1

/*
|--------------------------------------------------------------------------
| CORE MATH HELPERS
|--------------------------------------------------------------------------
*/
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}
function lerp(a, b, t) {
  return a + (b - a) * t
}
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}
function easeOutBack(t) {
  const c1 = 1.70158
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}
function remapProgress(p, start, end) {
  const span = Math.max(0.001, end - start)
  return clamp((p - start) / span, 0, 1)
}
// Solve cubic-bezier(x1,y1,x2,y2) untuk t (0..1), standar CSS timing-function
function bezierEase(x1, y1, x2, y2, t) {
  function bx(u) {
    const mu = 1 - u
    return 3 * mu * mu * u * x1 + 3 * mu * u * u * x2 + u * u * u
  }
  function by(u) {
    const mu = 1 - u
    return 3 * mu * mu * u * y1 + 3 * mu * u * u * y2 + u * u * u
  }
  let u = clamp(t, 0, 1)
  for (let i = 0; i < 8; i++) {
    const dx = bx(u) - t
    const deriv = 3 * (1 - u) * (1 - u) * x1 + 6 * (1 - u) * u * (x2 - x1) + 3 * u * u * (1 - x2)
    if (Math.abs(deriv) < 1e-6) break
    u = clamp(u - dx / deriv, 0, 1)
  }
  return by(u)
}
// Evaluasi track keyframe (x/y/scale/rotate/opacity/blur) di waktu lokal scene (detik)
function evalKeyframeTrack(track, tLocal) {
  if (!track || !track.length) return undefined
  const sorted = [...track].sort((a, b) => a.t - b.t)
  if (sorted.length === 1) return sorted[0].v
  if (tLocal <= sorted[0].t) return sorted[0].v
  if (tLocal >= sorted[sorted.length - 1].t) return sorted[sorted.length - 1].v
  let i = 0
  for (; i < sorted.length - 1; i++) if (tLocal < sorted[i + 1].t) break
  const kA = sorted[i]
  const kB = sorted[i + 1]
  const span = Math.max(0.0001, kB.t - kA.t)
  let p = clamp((tLocal - kA.t) / span, 0, 1)
  const ease = kB.ease || "linear"
  if (ease === "hold") p = 0
  else if (ease === "easeIn") p = p * p
  else if (ease === "easeOut") p = 1 - (1 - p) * (1 - p)
  else if (ease === "easeInOut") p = easeInOutCubic(p)
  else if (ease === "bezier") {
    const b = kB.bezier || [0.42, 0, 0.58, 1]
    p = bezierEase(b[0], b[1], b[2], b[3], p)
  }
  return lerp(kA.v, kB.v, p)
}

/*
|--------------------------------------------------------------------------
| STATE / STYLE
|--------------------------------------------------------------------------
*/
function createState() {
  return { x: 0, y: 0, scale: 1, rotate: 0, blur: 0, brightness: 1, contrast: 1, saturate: 1, opacity: 1 }
}
function stateToStyle(state) {
  return {
    transform: `
      translate3d(${state.x}px, ${state.y}px, 0)
      scale(${state.scale})
      rotate(${state.rotate}deg)
    `,
    filter: `
      blur(${state.blur}px)
      brightness(${state.brightness})
      contrast(${state.contrast})
      saturate(${state.saturate})
    `,
    opacity: state.opacity,
  }
}

/*
|--------------------------------------------------------------------------
| EFFECT ENGINE
|--------------------------------------------------------------------------
| zoomIn/zoomOut/zoom pakai easeOutBack ("punch") secara default; kasih
| { punch: false } di config kalau mau linear biasa (dipakai di beberapa
| scene di atas biar transisinya halus, bukan mantul).
|--------------------------------------------------------------------------
*/
function applyEffect(state, scene, p, role, effectName, config, timeNow) {
  config = config || {}
  const intensity = scene.intensity ?? 1
  const shakeAmount = scene.shake ?? 8
  const incoming = role === "next"
  const fade = incoming ? p : 1 - p
  switch (effectName) {
    case "fade": {
      const from = config.from ?? 0
      const to = config.to ?? 1
      state.opacity *= incoming ? lerp(from, to, p) : lerp(to, from, p)
      break
    }
    case "zoomIn": {
      const from = config.from ?? 1.4
      const to = config.to ?? 1
      const eased = config.punch === false ? p : easeOutBack(p)
      state.scale *= incoming ? lerp(from, to, eased) : lerp(to, from, eased)
      break
    }
    case "zoomOut": {
      const from = config.from ?? 1
      const to = config.to ?? 1.12
      const eased = config.punch === false ? p : easeOutBack(p)
      state.scale *= incoming ? lerp(from, to, eased) : lerp(to, from, eased)
      break
    }
    case "zoom": {
      const from = config.from ?? 1.12
      const to = config.to ?? 1.05
      const eased = config.punch === false ? p : easeOutBack(p)
      state.scale *= incoming ? lerp(from, to, eased) : lerp(to, from, eased)
      break
    }
    case "panLeft": {
      const from = config.from ?? -80
      const to = config.to ?? 0
      state.x += incoming ? lerp(from, to, p) : lerp(to, from, p)
      break
    }
    case "panRight": {
      const from = config.from ?? 80
      const to = config.to ?? 0
      state.x += incoming ? lerp(from, to, p) : lerp(to, from, p)
      break
    }
    case "blurIn": {
      const from = config.from ?? 20
      const to = config.to ?? 0
      state.blur = incoming ? lerp(from, to, p) : lerp(to, from, p)
      break
    }
    case "flash": {
      const bf = config.brightFrom ?? 2
      const bt = config.brightTo ?? 1
      const cf = config.contrastFrom ?? 1.35
      const ct = config.contrastTo ?? 1
      state.brightness *= incoming ? lerp(bf, bt, p) : lerp(bt, bf, p)
      state.contrast *= incoming ? lerp(cf, ct, p) : lerp(ct, cf, p)
      break
    }
    case "tilt": {
      const from = config.from ?? -4
      const to = config.to ?? 0
      state.rotate += incoming ? lerp(from, to, p) : lerp(to, from, p)
      break
    }
    case "softShake": {
      const amp = config.amp ?? shakeAmount
      const speed = config.speed ?? 60
      const rotate = config.rotate ?? 0.2
      const t = timeNow * speed + scene.time * 10
      state.x += Math.sin(t) * amp * intensity * fade
      state.y += Math.cos(t * 0.8) * amp * 0.35 * intensity * fade
      state.rotate += Math.sin(t * 0.2) * rotate * intensity * fade
      break
    }
    case "pulse": {
      const amount = config.amount ?? 0.03
      const speed = config.speed ?? 8
      state.scale += Math.sin(p * Math.PI * 2 * speed * 0.12) * amount * intensity * fade
      break
    }
    case "slideFlow": {
      const distance = config.distance ?? 1200
      const direction = (config.direction || "left").toLowerCase()
      const opacity = config.opacity ?? false
      const baseX = scene.layout?.x ?? 0
      const baseY = scene.layout?.y ?? 0
      const fromX = direction === "left" ? baseX + distance : direction === "right" ? baseX - distance : baseX
      const fromY = direction === "top" ? baseY + distance : direction === "bottom" ? baseY - distance : baseY
      if (role === "current") {
        if (direction === "top" || direction === "bottom") {
          state.y = lerp(baseY, fromY, p)
          state.x = baseX
        } else {
          state.x = lerp(baseX, fromX, p)
          state.y = baseY
        }
        state.scale *= lerp(config.scale ?? 1, config.scale ?? 1.12, p)
        if (opacity) state.opacity = 1 - p
      }
      if (role === "next") {
        if (direction === "top" || direction === "bottom") {
          state.y = lerp(fromY, baseY, p)
          state.x = baseX
        } else {
          state.x = lerp(fromX, baseX, p)
          state.y = baseY
        }
        state.scale *= lerp(config.scale ?? 1.12, 1, p)
        if (opacity) state.opacity = p
      }
      break
    }
  }
}

// Bagi progress 0..1 dalam sebuah scene jadi phase enter/main/exit
function getScenePhase(scene, rawP) {
  const totalDuration = Math.max(0.001, scene.duration ?? 1)
  const enterSec = scene.enter?.enabled ? (scene.enter?.duration ?? 0.16) : 0
  const exitSec = scene.exit?.enabled ? (scene.exit?.duration ?? 0.18) : 0
  const enterP = clamp(enterSec / totalDuration, 0, 0.45)
  const exitP = clamp(exitSec / totalDuration, 0, 0.45)
  const mainStart = enterP
  const mainEnd = 1 - exitP
  if (rawP <= mainStart) return { phase: "enter", p: enterP === 0 ? 1 : clamp(rawP / Math.max(0.001, enterP), 0, 1) }
  if (rawP >= mainEnd) return { phase: "exit", p: exitP === 0 ? 1 : clamp((rawP - mainEnd) / Math.max(0.001, exitP), 0, 1) }
  const mainSpan = Math.max(0.001, mainEnd - mainStart)
  return { phase: "main", p: clamp((rawP - mainStart) / mainSpan, 0, 1) }
}
function getEffectsForPhase(scene, phase) {
  if (phase === "enter") return scene.enter?.enabled === false ? {} : scene.enter?.effects || {}
  if (phase === "exit") return scene.exit?.enabled === false ? {} : scene.exit?.effects || {}
  if (phase === "main") return scene.main?.enabled === false ? {} : scene.main?.effects || {}
  return {}
}
function getEffectProgress(phaseInfo, config) {
  const start = config?.start ?? 0
  const end = config?.end ?? 1
  if (start === 0 && end === 1) return phaseInfo.p
  return remapProgress(phaseInfo.p, start, end)
}
// localTime = waktu lokal (detik) dari awal scene, dipakai buat evaluasi keyframe track
function buildLayerState(scene, p, role, timeNow, localTime) {
  const state = createState()
  const layout = scene.layout || {}
  const kf = scene.keyframes || {}
  const lt = localTime ?? 0
  state.x = kf.x && kf.x.length ? evalKeyframeTrack(kf.x, lt) : layout.x ?? 0
  state.y = kf.y && kf.y.length ? evalKeyframeTrack(kf.y, lt) : layout.y ?? 0
  state.scale = kf.scale && kf.scale.length ? evalKeyframeTrack(kf.scale, lt) : layout.scale ?? 1
  state.rotate = kf.rotate && kf.rotate.length ? evalKeyframeTrack(kf.rotate, lt) : layout.rotate ?? 0
  const phaseInfo = role === "next" ? { phase: "enter", p: clamp(p, 0, 1) } : getScenePhase(scene, p)
  const effects = getEffectsForPhase(scene, phaseInfo.phase)
  if (Object.keys(effects).length === 0) {
    if (role === "current") {
      if (phaseInfo.phase === "enter") state.opacity = phaseInfo.p
      else if (phaseInfo.phase === "exit") state.opacity = 1 - phaseInfo.p
      else state.opacity = 1
    } else state.opacity = phaseInfo.p
  }
  for (const [name, cfg] of Object.entries(effects)) {
    const effectP = getEffectProgress(phaseInfo, cfg)
    applyEffect(state, scene, effectP, role, name, cfg, timeNow)
  }
  // keyframe opacity/blur override, dievaluasi terakhir supaya bebas dari phase effects
  if (kf.opacity && kf.opacity.length) state.opacity = evalKeyframeTrack(kf.opacity, lt)
  if (kf.blur && kf.blur.length) state.blur = evalKeyframeTrack(kf.blur, lt)
  return state
}
function buildLayerStyle(scene, p, role, timeNow, localTime) {
  return stateToStyle(buildLayerState(scene, p, role, timeNow, localTime))
}

/*
|--------------------------------------------------------------------------
| TIMELINE / PLAYBACK COMPUTEDS
|--------------------------------------------------------------------------
*/
function findActiveIndex(t) {
  let index = 0
  for (let i = 0; i < scenes.length; i++) {
    if (t >= scenes[i].time) index = i
    else break
  }
  return index
}
const activeIndex = computed(() => findActiveIndex(currentTime.value))
const currentScene = computed(() => scenes[activeIndex.value] || scenes[0])
const nextScene = computed(() => scenes[Math.min(activeIndex.value + 1, lastIndex)] || scenes[0])

const segStart = computed(() => currentScene.value.time)
const segEnd = computed(() => currentScene.value.time + currentScene.value.duration)
const exitDur = computed(() => (currentScene.value.exit?.enabled ? currentScene.value.exit.duration ?? 0.35 : 0))
const exitStart = computed(() => Math.max(segStart.value, segEnd.value - exitDur.value))

const rawProgress = computed(() => clamp((currentTime.value - segStart.value) / Math.max(0.001, segEnd.value - segStart.value), 0, 1))
const progress = computed(() => easeInOutCubic(rawProgress.value))
const localTimeCurrent = computed(() => clamp(currentTime.value - segStart.value, 0, currentScene.value.duration))

const showNextLayer = computed(() => nextScene.value.id !== currentScene.value.id && currentTime.value >= exitStart.value)
const transProgress = computed(() => {
  const transDur = Math.max(0.001, segEnd.value - exitStart.value)
  return clamp((currentTime.value - exitStart.value) / transDur, 0, 1)
})

const currentStyle = computed(() => buildLayerStyle(currentScene.value, progress.value, "current", currentTime.value, localTimeCurrent.value))
const nextStyle = computed(() => buildLayerStyle(nextScene.value, transProgress.value, "next", currentTime.value, 0))

const totalDuration = computed(() => {
  const last = scenes[lastIndex]
  return last.time + last.duration
})

// Impact flash — trigger tiap kali scene aktif berganti ke scene ber-flag impactFlash
watch(currentScene, (scene) => {
  if (!scene || scene.id === lastActiveId) return
  lastActiveId = scene.id
  if (scene.impactFlash) triggerImpactFlash()
})
function triggerImpactFlash() {
  impactFlashActive.value = false
  clearTimeout(flashTimer)
  requestAnimationFrame(() => {
    impactFlashActive.value = true
    flashTimer = window.setTimeout(() => {
      impactFlashActive.value = false
    }, 160)
  })
}

function preloadImages() {
  return Promise.all(
    scenes.map((scene) => {
      return new Promise((resolve) => {
        const img = new Image()
        img.src = scene.image
        img.onload = resolve
        img.onerror = resolve
      })
    })
  )
}
function updateTimeline() {
  if (!audio.value) return
  currentTime.value = audio.value.currentTime
  /*
  OUTRO FLICKER — nyala begitu masuk scene terakhir
  */
  if (currentTime.value >= scenes[lastIndex].time) {
    outroActive.value = true
  }
  raf = requestAnimationFrame(updateTimeline)
}
onMounted(async () => {
  await preloadImages()
  introTimer = window.setTimeout(() => {
    introVisible.value = false
  }, 100)
  audio.value = new Audio("/aud/au1.mp3")
  audio.value.volume = 0.7
  try {
    await audio.value.play()
    updateTimeline()
  } catch (err) {
    console.log(err)
  }
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  clearTimeout(introTimer)
  clearTimeout(flashTimer)
  if (audio.value) {
    audio.value.pause()
    audio.value = null
  }
})
</script>

<template>
  <div class="wrapper">
    <div class="stage">
      <transition name="intro">
        <div v-if="introVisible" class="intro-text">HALO SEMUA</div>
      </transition>

      <div class="scene-shell slideflow-open">
        <div class="scene-frame slideflow-open">
          <img
            v-if="currentScene"
            :src="currentScene.image"
            class="scene-image slideflowx-open"
            :style="currentStyle"
            draggable="false"
            alt="current scene"
          />
          <img
            v-if="showNextLayer"
            :src="nextScene.image"
            class="scene-image slideflow-open"
            :style="nextStyle"
            draggable="false"
            alt="next scene"
          />
        </div>
      </div>

      <div class="impact-flash" :class="{ active: impactFlashActive }"></div>
      <div class="vignette"></div>
      <div class="grain"></div>
      <div class="light-sweep" :class="{ active: outroActive }"></div>
      <div class="outro-overlay" :class="{ active: outroActive }"></div>
    </div>
  </div>
</template>

<style scoped>
.impact-flash {
  position: absolute;
  inset: 0;
  background: #fff;
  opacity: 0;
  pointer-events: none;
  z-index: 45;
}
.impact-flash.active {
  animation: impactFlashPulse 0.16s ease-out;
}
@keyframes impactFlashPulse {
  0% {
    opacity: 0.85;
  }
  100% {
    opacity: 0;
  }
}
.light-sweep {
  position: absolute;
  width: 120%;
  height: 120%;
  left: 50%;
  top: 50%;
  translate: -50% -50%;
  pointer-events: none;
  opacity: 0;
  z-index: 50;
  mix-blend-mode: screen;
  background: radial-gradient(
      circle at center,
      rgba(255, 255, 255, 0.34) 0%,
      rgba(255, 255, 255, 0.18) 10%,
      rgba(255, 255, 255, 0.08) 22%,
      rgba(255, 255, 255, 0.02) 40%,
      rgba(255, 255, 255, 0) 58%
    ),
    conic-gradient(
      from 0deg,
      rgba(255, 255, 255, 0) 0deg,
      rgba(255, 255, 255, 0.04) 60deg,
      rgba(255, 255, 255, 0.14) 110deg,
      rgba(255, 255, 255, 0.32) 160deg,
      rgba(255, 255, 255, 0.12) 220deg,
      rgba(255, 255, 255, 0.03) 280deg,
      rgba(255, 255, 255, 0) 360deg
    );
  filter: blur(70px) brightness(1.12);
  transform: rotate(0deg) scale(1);
  transition: opacity 1.4s ease;
}
.light-sweep.active {
  opacity: 0.55;
  animation: sweepRotate 22s linear infinite, sweepPulse 8s ease-in-out infinite;
}
@keyframes sweepRotate {
  from {
    transform: rotate(0deg) scale(1);
  }
  to {
    transform: rotate(360deg) scale(1);
  }
}
@keyframes sweepPulse {
  0% {
    opacity: 0.32;
  }
  50% {
    opacity: 0.55;
  }
  100% {
    opacity: 0.32;
  }
}
.outro-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  z-index: 999;
  background: #000;
}
.outro-overlay.active {
  animation: outroFlicker 0.9s forwards;
}
@keyframes outroFlicker {
  0% {
    opacity: 0;
    background: rgba(255, 255, 255, 0);
  }
  10% {
    opacity: 0.18;
    background: rgba(220, 220, 220, 0.18);
  }
  18% {
    opacity: 0.05;
    background: rgba(0, 0, 0, 0.12);
  }
  26% {
    opacity: 0.22;
    background: rgba(255, 255, 255, 0.15);
  }
  34% {
    opacity: 0.08;
    background: rgba(0, 0, 0, 0.25);
  }
  45% {
    opacity: 0.16;
    background: rgba(180, 180, 180, 0.12);
  }
  60% {
    opacity: 0.35;
    background: rgba(0, 0, 0, 0.45);
  }
  100% {
    opacity: 1;
    background: #000;
  }
}
.scene-shell.slideflow-open {
  overflow: visible;
  mask-image: none;
  -webkit-mask-image: none;
}
.scene-frame.slideflow-open {
  overflow: visible;
}
.scene-image.slideflow-open {
  clip-path: none;
  object-fit: contain;
}
.wrapper {
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: #000;
}
.stage {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
}
.scene-frame {
  position: relative;
  width: 500px;
  height: 500px;
  overflow: visible;
  background: #000;
  border-radius: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  isolation: isolate;
  box-shadow: 0 20px 70px rgba(0, 0, 0, 0.45);
  transform: translateZ(0);
}
.scene-image {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center center;
  user-select: none;
  pointer-events: none;
  will-change: transform, opacity, filter;
  backface-visibility: hidden;
  transform-origin: center center;
  transition: transform 0.03s linear, opacity 0.03s linear, filter 0.03s linear;
  border-radius: inherit;
  clip-path: inset(0 round 24px);
  contain: paint;
}
.scene-shell {
  width: 500px;
  height: 500px;
  overflow: hidden;
  border-radius: 24px;
  position: relative;
  mask-image: radial-gradient(circle at center, black 72%, transparent 100%);
  -webkit-mask-image: radial-gradient(circle at center, black 72%, transparent 100%);
}
.intro-text {
  position: absolute;
  z-index: 30;
  color: white;
  font-size: 58px;
  font-weight: 800;
  letter-spacing: 6px;
  text-transform: uppercase;
  user-select: none;
  pointer-events: none;
}
.intro-enter-active,
.intro-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.intro-enter-from,
.intro-leave-to {
  opacity: 0;
  transform: scale(1.08);
}
.vignette {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(circle at center, rgba(0, 0, 0, 0.05) 0%, rgba(0, 0, 0, 0.22) 60%, rgba(0, 0, 0, 0.72) 100%);
}
.grain {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.05;
  background-image: linear-gradient(rgba(255, 255, 255, 0.25) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.18) 1px, transparent 1px);
  background-size: 3px 3px;
  mix-blend-mode: overlay;
}
</style>