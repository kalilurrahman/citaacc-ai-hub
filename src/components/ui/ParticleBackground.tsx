import { useEffect, useRef } from 'react'

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    const nodes: { x: number; y: number; vx: number; vy: number; r: number; pulse: number }[] = []

    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Create nodes
    const n = Math.min(60, Math.floor((canvas.width * canvas.height) / 14000))
    for (let i = 0; i < n; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2.5 + 1.5,
        pulse: Math.random() * Math.PI * 2,
      })
    }

    const CONNECT_DIST = 130
    const NODE_COLOR     = 'rgba(245,158,11,'
    const LINE_COLOR     = 'rgba(85,104,245,'

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy
        n.pulse += 0.02
        if (n.x < 0 || n.x > canvas.width)  n.vx *= -1
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1
      }

      // Connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < CONNECT_DIST) {
            const alpha = (1 - dist / CONNECT_DIST) * 0.5
            ctx.beginPath()
            ctx.strokeStyle = LINE_COLOR + alpha + ')'
            ctx.lineWidth = 0.8
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.stroke()
          }
        }
      }

      // Nodes
      for (const node of nodes) {
        const glow = (Math.sin(node.pulse) + 1) / 2
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.r * (1 + glow * 0.3), 0, Math.PI * 2)
        ctx.fillStyle = NODE_COLOR + (0.4 + glow * 0.5) + ')'
        ctx.fill()
      }

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  )
}
