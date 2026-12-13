// Planta baixa da etapa 1, desenhada num canvas: paredes, portas, janela, móveis e nomes dos cômodos
import * as THREE from 'three'
import { DOORS, OUTLINES, ROOMS, WALLS, WINDOWS } from './layout.js'

export const PLAN_SIZE = [10.4, 7.4]
const S = 160 // pixels por unidade

export function drawPlan(canvas, portrait) {
  canvas.width = PLAN_SIZE[0] * S
  canvas.height = PLAN_SIZE[1] * S
  const c = canvas.getContext('2d')
  const X = (x) => (x + PLAN_SIZE[0] / 2) * S
  const Z = (z) => (z + PLAN_SIZE[1] / 2) * S

  c.fillStyle = '#fbf7ee'
  c.fillRect(0, 0, canvas.width, canvas.height)

  c.strokeStyle = 'rgba(49,53,31,0.42)'
  c.lineWidth = 5
  for (const [x, z, w, d] of OUTLINES) c.strokeRect(X(x - w / 2), Z(z - d / 2), w * S, d * S)

  c.fillStyle = '#2b2a1c'
  for (const [x, z, w, d] of WALLS) c.fillRect(X(x - w / 2), Z(z - d / 2), w * S, d * S)

  c.strokeStyle = '#2b2a1c'
  c.lineWidth = 6
  for (const [x1, z1, x2] of WINDOWS) {
    for (const off of [-0.07, 0, 0.07]) {
      c.beginPath()
      c.moveTo(X(x1), Z(z1 + off))
      c.lineTo(X(x2), Z(z1 + off))
      c.stroke()
    }
  }
  for (const { x, z, r, from, to } of DOORS) {
    c.beginPath()
    c.moveTo(X(x), Z(z))
    c.lineTo(X(x + r * Math.cos(to)), Z(z + r * Math.sin(to)))
    c.stroke()
    c.save()
    c.setLineDash([14, 12])
    c.lineWidth = 4
    c.beginPath()
    c.arc(X(x), Z(z), r * S, Math.min(from, to), Math.max(from, to))
    c.stroke()
    c.restore()
  }

  c.fillStyle = '#3d2f17'
  c.font = "600 62px 'Schibsted Grotesk Variable', system-ui, sans-serif"
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  for (const [name, x, z] of ROOMS) {
    c.save()
    c.translate(X(x), Z(z))
    if (portrait) c.rotate(-Math.PI / 2) // no celular a planta fica em pé
    const w = c.measureText(name).width + 36
    c.fillStyle = 'rgba(251,247,238,0.92)'
    c.fillRect(-w / 2, -44, w, 88)
    c.fillStyle = '#3d2f17'
    c.fillText(name, 0, 4)
    c.restore()
  }
}

export function createPlanTexture() {
  const texture = new THREE.CanvasTexture(document.createElement('canvas'))
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}
