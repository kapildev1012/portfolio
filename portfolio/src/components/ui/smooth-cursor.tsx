import { FC, useEffect, useRef, useState } from "react"
import { motion, useSpring } from "motion/react"

interface Position {
  x: number
  y: number
}

export interface SmoothCursorProps {
  cursor?: React.ReactNode
  springConfig?: {
    damping: number
    stiffness: number
    mass: number
    restDelta: number
  }
}

const DefaultInvertCursor: FC = () => {
  return (
    <div style={{ width: '24px', height: '24px', backgroundColor: 'white', borderRadius: '50%' }} />
  )
}

export function SmoothCursor({
  cursor = <DefaultInvertCursor />,
  springConfig = {
    damping: 70,
    stiffness: 900,
    mass: 0.5,
    restDelta: 0.001,
  },
}: SmoothCursorProps) {
  const [visible, setVisible] = useState(false)
  const hoveringRef = useRef(false)
  const lastMousePos = useRef<Position>({ x: 0, y: 0 })
  const velocity = useRef<Position>({ x: 0, y: 0 })
  const lastUpdateTime = useRef(Date.now())
  const previousAngle = useRef(0)
  const accumulatedRotation = useRef(0)

  const cursorX = useSpring(0, springConfig)
  const cursorY = useSpring(0, springConfig)
  const rotation = useSpring(0, {
    ...springConfig,
    damping: 80,
    stiffness: 600,
  })
  const scale = useSpring(1, {
    ...springConfig,
    stiffness: 800,
    damping: 50,
  })

  useEffect(() => {
    const updateVelocity = (currentPos: Position) => {
      const currentTime = Date.now()
      const deltaTime = currentTime - lastUpdateTime.current

      if (deltaTime > 0) {
        velocity.current = {
          x: (currentPos.x - lastMousePos.current.x) / deltaTime,
          y: (currentPos.y - lastMousePos.current.y) / deltaTime,
        }
      }

      lastUpdateTime.current = currentTime
      lastMousePos.current = currentPos
    }

    let moveTimeout: ReturnType<typeof setTimeout>

    // Direct mousemove — NO requestAnimationFrame throttle gate
    // The old code skipped frames when RAF was pending; now every event is processed
    let shown = false
    const onMouseMove = (e: MouseEvent) => {
      const currentPos = { x: e.clientX, y: e.clientY }
      if (!shown) {
        // jump straight to the pointer on first move instead of flying in from (0,0)
        cursorX.jump(currentPos.x)
        cursorY.jump(currentPos.y)
        lastMousePos.current = currentPos
        shown = true
        setVisible(true)
      }
      updateVelocity(currentPos)

      const speed = Math.sqrt(
        Math.pow(velocity.current.x, 2) + Math.pow(velocity.current.y, 2)
      )

      cursorX.set(currentPos.x)
      cursorY.set(currentPos.y)

      if (speed > 0.1) {
        const currentAngle =
          Math.atan2(velocity.current.y, velocity.current.x) * (180 / Math.PI) +
          90

        let angleDiff = currentAngle - previousAngle.current
        if (angleDiff > 180) angleDiff -= 360
        if (angleDiff < -180) angleDiff += 360
        accumulatedRotation.current += angleDiff
        rotation.set(accumulatedRotation.current)
        previousAngle.current = currentAngle

        if (!hoveringRef.current) scale.set(0.6)

        clearTimeout(moveTimeout)
        moveTimeout = setTimeout(() => {
          scale.set(hoveringRef.current ? 1.6 : 1)
        }, 150)
      }
    }

    // Grow over interactive elements so links/buttons still feel clickable
    const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label'
    const onOver = (e: MouseEvent) => {
      const hit = !!(e.target as Element | null)?.closest?.(INTERACTIVE)
      if (hit !== hoveringRef.current) {
        hoveringRef.current = hit
        scale.set(hit ? 1.6 : 1)
      }
    }
    const onLeave = () => setVisible(false)
    const onEnter = () => { if (shown) setVisible(true) }

    window.addEventListener("mousemove", onMouseMove, { passive: true })
    document.addEventListener("mouseover", onOver, { passive: true })
    document.documentElement.addEventListener("mouseleave", onLeave)
    document.documentElement.addEventListener("mouseenter", onEnter)

    return () => {
      window.removeEventListener("mousemove", onMouseMove)
      document.removeEventListener("mouseover", onOver)
      document.documentElement.removeEventListener("mouseleave", onLeave)
      document.documentElement.removeEventListener("mouseenter", onEnter)
      clearTimeout(moveTimeout)
    }
  }, [cursorX, cursorY, rotation, scale])

  return (
    <motion.div
      style={{
        position: "fixed",
        left: -12,
        top: -12,
        x: cursorX,
        y: cursorY,
        rotate: rotation,
        scale: scale,
        opacity: visible ? 1 : 0,
        transition: "opacity 0.2s",
        zIndex: 10001,
        pointerEvents: "none",
        willChange: "transform",
        // invert against whatever is underneath so it shows on light and dark sections
        mixBlendMode: "difference",
      }}
      aria-hidden="true"
    >
      {cursor}
    </motion.div>
  )
}
