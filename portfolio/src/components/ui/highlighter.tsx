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

    // Wait for the heading's own reveal animation to settle before measuring,
    // otherwise the line is drawn where the text *was* mid-slide.
    const showTimer = window.setTimeout(() => annotation.show(), 650)

    // The annotation is positioned in page coordinates, so redraw it (without
    // replaying the animation) whenever the text or anything above it moves —
    // e.g. lazy sections loading, fonts swapping, window resizes.
    let lastRect = ""
    let raf = 0
    const redraw = () => {
      raf = 0
      const r = element.getBoundingClientRect()
      const key = `${Math.round(r.left + window.scrollX)}:${Math.round(r.top + window.scrollY)}:${Math.round(r.width)}:${Math.round(r.height)}`
      if (key === lastRect) return
      const first = lastRect === ""
      lastRect = key
      if (first || !annotation.isShowing()) return
      annotation.animate = false
      annotation.hide()
      annotation.show()
    }
    const schedule = () => { if (!raf) raf = requestAnimationFrame(redraw) }
    redraw()
    const resizeObserver = new ResizeObserver(schedule)
    resizeObserver.observe(element)
    resizeObserver.observe(document.body)
    window.addEventListener("resize", schedule)

    return () => {
      window.clearTimeout(showTimer)
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", schedule)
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

  // rough-notation appends its <svg> to the element's *parent* and positions
  // it from that parent's top-left, so the parent must be a positioned box
  // that hugs the text — otherwise the line lands somewhere up the page.
  return (
    <span className="relative inline-block">
      <span ref={elementRef} className="relative inline-block bg-transparent">
        {children}
      </span>
    </span>
  )
}
