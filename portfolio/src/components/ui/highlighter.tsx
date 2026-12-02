import { useEffect, useRef } from "react"
import type React from "react"
import { useInView } from "motion/react"
import { annotate } from "rough-notation"
import { type RoughAnnotation } from "rough-notation/lib/model"

type AnnotationAction =
  | "highlight"
  | "underline"
  | "box"
  | "circle"
  | "strike-through"
  | "crossed-off"
  | "bracket"

interface HighlighterProps {
  children: React.ReactNode
  action?: AnnotationAction
  color?: string
  strokeWidth?: number
  animationDuration?: number
  iterations?: number
  padding?: number
  multiline?: boolean
  isView?: boolean
}

export function Highlighter({
  children,
  action = "highlight",
  color = "#ffd1dc",
  strokeWidth = 1.5,
  animationDuration = 900,
  iterations = 2,
  padding = 2,
  multiline = true,
  isView = true,
}: HighlighterProps) {
  const elementRef = useRef<HTMLSpanElement>(null)
  const annotationRef = useRef<RoughAnnotation | null>(null)

  const isInView = useInView(elementRef, {
    once: true,
    margin: "-10%",
  })

  // If isView is false, always show. If isView is true, wait for inView
  const shouldShow = !isView || isInView

  useEffect(() => {
    if (!shouldShow) return

    const element = elementRef.current
    if (!element) return

    const annotationConfig = {
      type: action,
      color,
      strokeWidth,
      animationDuration,
      iterations,
      padding,
      multiline,
    }

    const annotation = annotate(element, annotationConfig)
    annotationRef.current = annotation
    annotation.show()

    // Redraw (without replaying the animation) only when the text itself
    // changes size. The old version also watched document.body, so every
    // lazy-loaded section restarted a 10-second animation.
    let lastW = element.offsetWidth
    let lastH = element.offsetHeight
    const resizeObserver = new ResizeObserver(() => {
      if (element.offsetWidth === lastW && element.offsetHeight === lastH) return
      lastW = element.offsetWidth
      lastH = element.offsetHeight
      annotation.animate = false
      annotation.hide()
      annotation.show()
    })
    resizeObserver.observe(element)

    return () => {
      resizeObserver.disconnect()
      // remove *this* annotation (the old code created a new one and removed that)
      annotation.remove()
      annotationRef.current = null
    }
  }, [
    shouldShow,
    action,
    color,
    strokeWidth,
    animationDuration,
    iterations,
    padding,
    multiline,
  ])

  return (
    <span ref={elementRef} className="relative inline-block bg-transparent">
      {children}
    </span>
  )
}
