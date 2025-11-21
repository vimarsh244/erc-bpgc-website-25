"use client"

import { useEffect, useRef } from "react"

interface Node {
  x: number
  y: number
  connections: number[]
  pulsePhase: number
  pulseSpeed: number
}

interface CircuitLine {
  from: number
  to: number
  signalPhase: number
  signalSpeed: number
  active: boolean
}

export default function CircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()

    // create circuit nodes in a grid-like pattern with some randomness
    const nodes: Node[] = []
    const gridSpacing = 120
    const cols = Math.ceil(canvas.width / gridSpacing) + 2
    const rows = Math.ceil(canvas.height / gridSpacing) + 2

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const baseX = col * gridSpacing
        const baseY = row * gridSpacing
        nodes.push({
          x: baseX + (Math.random() - 0.5) * 40,
          y: baseY + (Math.random() - 0.5) * 40,
          connections: [],
          pulsePhase: Math.random() * Math.PI * 2,
          pulseSpeed: 0.01 + Math.random() * 0.02,
        })
      }
    }

    // connect nearby nodes to form circuit traces
    const lines: CircuitLine[] = []
    const maxConnectionDistance = 150

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x
        const dy = nodes[i].y - nodes[j].y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < maxConnectionDistance && Math.random() > 0.7) {
          nodes[i].connections.push(j)
          nodes[j].connections.push(i)
          lines.push({
            from: i,
            to: j,
            signalPhase: Math.random() * Math.PI * 2,
            signalSpeed: 0.02 + Math.random() * 0.03,
            active: Math.random() > 0.5,
          })
        }
      }
    }

    let animationFrame: number
    let time = 0

    const animate = () => {
      time += 0.016 // ~60fps
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // get theme color (cyan/blue for electronics theme)
      const isDark = document.documentElement.classList.contains("dark")
      const lineColor = isDark ? "rgba(0, 217, 255" : "rgba(0, 150, 200"
      const nodeColor = isDark ? "rgba(0, 255, 255" : "rgba(0, 180, 255"
      const signalColor = isDark ? "rgba(100, 255, 255" : "rgba(50, 200, 255"

      // draw circuit traces (PCB-like lines)
      lines.forEach((line) => {
        const node1 = nodes[line.from]
        const node2 = nodes[line.to]

        // draw main trace
        ctx.strokeStyle = `${lineColor}, 0.15)`
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(node1.x, node1.y)
        ctx.lineTo(node2.x, node2.y)
        ctx.stroke()

        // draw signal pulse along the line
        if (line.active) {
          line.signalPhase += line.signalSpeed
          if (line.signalPhase > Math.PI * 2) {
            line.signalPhase = 0
          }

          const progress = (Math.sin(line.signalPhase) + 1) / 2
          const signalX = node1.x + (node2.x - node1.x) * progress
          const signalY = node1.y + (node2.y - node1.y) * progress

          // draw signal dot
          ctx.fillStyle = `${signalColor}, ${0.6 + Math.sin(line.signalPhase) * 0.4})`
          ctx.beginPath()
          ctx.arc(signalX, signalY, 3, 0, Math.PI * 2)
          ctx.fill()

          // draw signal glow
          ctx.fillStyle = `${signalColor}, ${0.2 + Math.sin(line.signalPhase) * 0.2})`
          ctx.beginPath()
          ctx.arc(signalX, signalY, 8, 0, Math.PI * 2)
          ctx.fill()
        }
      })

      // draw nodes (circuit components)
      nodes.forEach((node) => {
        node.pulsePhase += node.pulseSpeed

        // draw node connection point
        const pulseOpacity = 0.3 + Math.sin(node.pulsePhase) * 0.2
        ctx.fillStyle = `${nodeColor}, ${pulseOpacity})`
        ctx.beginPath()
        ctx.arc(node.x, node.y, 4, 0, Math.PI * 2)
        ctx.fill()

        // draw node outer ring
        ctx.strokeStyle = `${nodeColor}, ${pulseOpacity * 0.5})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(node.x, node.y, 6, 0, Math.PI * 2)
        ctx.stroke()

        // draw component label (small square like an IC)
        if (node.connections.length > 2) {
          ctx.fillStyle = `${nodeColor}, ${pulseOpacity * 0.3})`
          ctx.fillRect(node.x - 3, node.y - 3, 6, 6)
        }
      })

      // draw mechanical grid overlay (subtle)
      ctx.strokeStyle = isDark ? "rgba(0, 217, 255, 0.03)" : "rgba(0, 150, 200, 0.05)"
      ctx.lineWidth = 1
      const gridSize = 60

      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }

      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }

      animationFrame = requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      resizeCanvas()
      // regenerate nodes on resize
      nodes.length = 0
      lines.length = 0
      const newCols = Math.ceil(canvas.width / gridSpacing) + 2
      const newRows = Math.ceil(canvas.height / gridSpacing) + 2

      for (let row = 0; row < newRows; row++) {
        for (let col = 0; col < newCols; col++) {
          const baseX = col * gridSpacing
          const baseY = row * gridSpacing
          nodes.push({
            x: baseX + (Math.random() - 0.5) * 40,
            y: baseY + (Math.random() - 0.5) * 40,
            connections: [],
            pulsePhase: Math.random() * Math.PI * 2,
            pulseSpeed: 0.01 + Math.random() * 0.02,
          })
        }
      }

      // reconnect nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < maxConnectionDistance && Math.random() > 0.7) {
            nodes[i].connections.push(j)
            nodes[j].connections.push(i)
            lines.push({
              from: i,
              to: j,
              signalPhase: Math.random() * Math.PI * 2,
              signalSpeed: 0.02 + Math.random() * 0.03,
              active: Math.random() > 0.5,
            })
          }
        }
      }
    }

    window.addEventListener("resize", handleResize)

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.4 }}
    />
  )
}
