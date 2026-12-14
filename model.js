import { PerspectiveCamera, TorusKnotGeometry, Vector3, Matrix4 } from 'three'

// Project a twisting mesh onto canvas so the model also works without WebGL.
export function init(container, position, reduced) {
  const canvas = document.createElement('canvas')
  container.append(canvas)
  const ctx = canvas.getContext('2d')
  const camera = new PerspectiveCamera(40, 1, 0.1, 100)
  camera.position.z = 6
  camera.updateMatrixWorld()
  const mesh = new TorusKnotGeometry(0.94, 0.36, 300, 36, 2, 3)
  const points = mesh.attributes.position
  const v = new Vector3(),
    matrix = new Matrix4()
  let frame,
    visible = false,
    last = 0
  function draw(time) {
    frame = 0
    if (!visible) return
    if (!reduced.matches) frame = requestAnimationFrame(draw)
    if (time - last < 32 && !reduced.matches) return
    last = time
    const size = Math.min(container.clientWidth, container.clientHeight)
    const scale = Math.min(2, devicePixelRatio)
    if (canvas.width !== Math.round(size * scale)) {
      canvas.width = canvas.height = Math.round(size * scale)
      canvas.style.cssText =
        'width:' +
        size +
        'px;height:' +
        size +
        'px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)'
    }
    const s = canvas.width / 2
    ctx.clearRect(0, 0, s * 2, s * 2)
    const t = reduced.matches ? 0 : time * 0.0002 + (position() - 3) * 3
    matrix
      .makeRotationY(t)
      .multiply(new Matrix4().makeRotationX(0.45 + t * 0.65))
    for (let i = 0; i < points.count; i++) {
      v.fromBufferAttribute(points, i).applyMatrix4(matrix)
      const depth = (v.z + 2) / 4
      v.project(camera)
      ctx.fillStyle =
        i % 37 < 5 ? '#ffab70' : i % 37 < 18 ? '#70d6ff' : '#d1fff8'
      ctx.globalAlpha = 0.12 + depth * 0.88
      const r = scale * (0.46 + depth * 1.27)
      ctx.fillRect((1 + v.x) * s, (1 - v.y) * s, r, r)
    }
  }
  function refresh() {
    cancelAnimationFrame(frame)
    visible = position() > 2 && position() < 4
    if (visible) frame = requestAnimationFrame(draw)
  }
  addEventListener('scroll', () => {
    if (visible !== (position() > 2 && position() < 4)) refresh()
  })
  new ResizeObserver(refresh).observe(container)
  reduced.addEventListener('change', refresh)
  refresh()
}
