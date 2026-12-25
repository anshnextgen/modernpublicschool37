import * as THREE from 'three'

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] | null {
  if (typeof document === 'undefined') return null
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  return [canvas, ctx]
}

export interface CampusTextureSet {
  stuccoMap: THREE.CanvasTexture | null
  stuccoBump: THREE.CanvasTexture | null
  grassMap: THREE.CanvasTexture | null
  paverMap: THREE.CanvasTexture | null
  signboardMap: THREE.CanvasTexture | null
  dispose: () => void
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(repeatX, repeatY)
  tex.anisotropy = 2
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace
  tex.needsUpdate = true
  return tex
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function createCampusTextures(): CampusTextureSet {
  const created: THREE.CanvasTexture[] = []

  // Lightweight 256×256 procedural textures — generates in <10ms on startup
  let stuccoMap: THREE.CanvasTexture | null = null
  let stuccoBump: THREE.CanvasTexture | null = null
  const st = makeCanvas(256, 256)
  if (st) {
    const [c, ctx] = st
    const rand = mulberry32(1974)
    ctx.fillStyle = '#EFE6D5'
    ctx.fillRect(0, 0, 256, 256)
    for (let i = 0; i < 1200; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,252,244,0.22)' : 'rgba(182,162,130,0.16)'
      ctx.fillRect(rand() * 256, rand() * 256, 2, 2)
    }
    ctx.strokeStyle = 'rgba(155,134,104,0.18)'
    ctx.lineWidth = 1
    for (let y = 0; y <= 256; y += 32) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(256, y)
      ctx.stroke()
    }
    for (let row = 0; row < 8; row++) {
      const offset = row % 2 === 0 ? 0 : 32
      for (let x = offset; x <= 256; x += 64) {
        ctx.beginPath()
        ctx.moveTo(x, row * 32)
        ctx.lineTo(x, (row + 1) * 32)
        ctx.stroke()
      }
    }
    stuccoMap = finalizeTexture(c, 3, 2, true)
    created.push(stuccoMap)
  }

  const sb = makeCanvas(128, 128)
  if (sb) {
    const [c, ctx] = sb
    const rand = mulberry32(530780)
    ctx.fillStyle = '#808080'
    ctx.fillRect(0, 0, 128, 128)
    for (let i = 0; i < 700; i++) {
      const v = Math.floor(112 + rand() * 32)
      ctx.fillStyle = `rgb(${v},${v},${v})`
      ctx.fillRect(rand() * 128, rand() * 128, 2, 2)
    }
    stuccoBump = finalizeTexture(c, 3, 2, false)
    created.push(stuccoBump)
  }

  let grassMap: THREE.CanvasTexture | null = null
  const gr = makeCanvas(256, 256)
  if (gr) {
    const [c, ctx] = gr
    const rand = mulberry32(40753)
    for (let s = 0; s < 8; s++) {
      ctx.fillStyle = s % 2 === 0 ? '#2D6042' : '#346C4B'
      ctx.fillRect(s * 32, 0, 32, 256)
    }
    for (let i = 0; i < 1600; i++) {
      ctx.fillStyle = rand() > 0.45 ? 'rgba(104,162,118,0.18)' : 'rgba(20,52,32,0.2)'
      ctx.fillRect(rand() * 256, rand() * 256, 2, 3)
    }
    grassMap = finalizeTexture(c, 4, 3, true)
    created.push(grassMap)
  }

  let paverMap: THREE.CanvasTexture | null = null
  const pv = makeCanvas(256, 256)
  if (pv) {
    const [c, ctx] = pv
    const rand = mulberry32(2026)
    ctx.fillStyle = '#BFB3A0'
    ctx.fillRect(0, 0, 256, 256)
    const bw = 32
    const bh = 16
    for (let r = 0; r < 16; r++) {
      const ox = r % 2 === 0 ? 0 : bw / 2
      for (let col = -1; col < 9; col++) {
        const tone = Math.floor(rand() * 16) - 8
        ctx.fillStyle = `rgb(${212 + tone},${201 + tone},${183 + tone})`
        ctx.fillRect(col * bw + ox + 1, r * bh + 1, bw - 2, bh - 2)
      }
    }
    paverMap = finalizeTexture(c, 3, 2.5, true)
    created.push(paverMap)
  }

  let signboardMap: THREE.CanvasTexture | null = null
  const sg = makeCanvas(512, 128)
  if (sg) {
    const [c, ctx] = sg
    const grad = ctx.createLinearGradient(0, 0, 0, 128)
    grad.addColorStop(0, '#621D22')
    grad.addColorStop(0.5, '#76262C')
    grad.addColorStop(1, '#50161A')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 512, 128)
    ctx.strokeStyle = '#DFB95E'
    ctx.lineWidth = 3
    ctx.strokeRect(7, 7, 498, 114)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#FAF3DF'
    ctx.font = '700 33px Georgia, "Times New Roman", serif'
    ctx.fillText('MODERN PUBLIC SCHOOL', 256, 54)
    ctx.fillStyle = '#EED48F'
    ctx.font = '600 16px Arial, Helvetica, sans-serif'
    ctx.fillText('AFFILIATED TO CBSE  ·  ESTD. 1974  ·  SEC-37', 256, 89)
    signboardMap = new THREE.CanvasTexture(c)
    signboardMap.colorSpace = THREE.SRGBColorSpace
    signboardMap.anisotropy = 2
    signboardMap.needsUpdate = true
    created.push(signboardMap)
  }

  return {
    stuccoMap,
    stuccoBump,
    grassMap,
    paverMap,
    signboardMap,
    dispose: () => {
      created.forEach((t) => t.dispose())
    },
  }
}
