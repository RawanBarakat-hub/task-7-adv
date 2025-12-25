"use client"

import { useRef, useEffect, useState } from "react"

interface SliderControls {
  next: () => void
  prev: () => void
  canPrev: boolean
  canNext: boolean
}

interface SliderProps {
  children: React.ReactNode
  onReady?: (controls: SliderControls) => void
}

const Slider = ({ children, onReady }: SliderProps) => {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const getStep = () => {
    if (!trackRef.current) return 0

    const container = trackRef.current.firstElementChild as HTMLElement | null
    if (!container) return 0

    const firstItem = container.firstElementChild as HTMLElement | null
    if (!firstItem) return 0

    const itemWidth = firstItem.offsetWidth
    const styles = window.getComputedStyle(container)
    const gap = parseFloat(styles.columnGap || styles.gap || "0")

    return itemWidth + gap
  }

  const updateState = () => {
    const el = trackRef.current
    if (!el) return

    setCanPrev(el.scrollLeft > 0)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
  }

  const next = () => {
    if (!trackRef.current) return
    trackRef.current.scrollBy({
      left: getStep(),
      behavior: "smooth",
    })
  }

  const prev = () => {
    if (!trackRef.current) return
    trackRef.current.scrollBy({
      left: -getStep(),
      behavior: "smooth",
    })
  }

  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    updateState()
    el.addEventListener("scroll", updateState)
    window.addEventListener("resize", updateState)

    return () => {
      el.removeEventListener("scroll", updateState)
      window.removeEventListener("resize", updateState)
    }
  }, [])

  useEffect(() => {
    if (!onReady) return
    onReady({ next, prev, canPrev, canNext })
  }, [onReady, canPrev, canNext])

  return (
    <div
      ref={trackRef}
      className="overflow-x-hidden"
    >
      {children}
    </div>
  )
}

export default Slider
