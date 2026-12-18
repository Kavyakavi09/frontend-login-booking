import { useEffect, useRef, useState } from 'react'
import { useEscapeKey } from '../hooks/useEscapeKey'
import { Button } from './ui'
import Icon from './Icon'
import iconImageSm from '../assets/icon-image-sm.svg'
import iconImageLg from '../assets/icon-image-lg.svg'

const BOX = 376 // crop preview size
const RING = 280 // crop circle diameter
const RING_OFFSET = (BOX - RING) / 2
const MIN_ZOOM = 1
const MAX_ZOOM = 3

/** "Crop your photo" dialog (3f — Crop Photo After Upload). Drag to pan, slider to zoom. */
export default function CropPhotoModal({ src, failed: failedProp = false, onCancel, onSave, onRetry }) {
  const [natural, setNatural] = useState(null)
  const [loadFailed, setLoadFailed] = useState(false)
  const failed = failedProp || loadFailed
  const [zoom, setZoom] = useState(1.54) // knob starts ~27% along the track, as in Figma
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const drag = useRef(null)

  useEscapeKey(onCancel)

  useEffect(() => {
    if (!src) return
    let active = true // ignore a load that finishes after src changed or the modal closed
    const img = new Image()
    img.onload = () => active && setNatural({ w: img.naturalWidth, h: img.naturalHeight })
    img.onerror = () => active && setLoadFailed(true)
    img.src = src
    return () => {
      active = false
    }
  }, [src])

  // Base scale = "cover" the crop circle; zoom multiplies on top.
  const base = natural ? RING / Math.min(natural.w, natural.h) : 1
  const scale = base * zoom
  const w = natural ? natural.w * scale : BOX
  const h = natural ? natural.h * scale : BOX

  const clamp = (o) => {
    const maxX = Math.max(0, (w - RING) / 2)
    const maxY = Math.max(0, (h - RING) / 2)
    return { x: Math.min(maxX, Math.max(-maxX, o.x)), y: Math.min(maxY, Math.max(-maxY, o.y)) }
  }
  const pos = clamp(offset)

  function onPointerDown(e) {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, y: e.clientY, start: pos }
  }
  function onPointerMove(e) {
    if (!drag.current) return
    const d = drag.current
    setOffset(clamp({ x: d.start.x + e.clientX - d.x, y: d.start.y + e.clientY - d.y }))
  }

  function save() {
    if (!natural) return
    const out = 400
    const canvas = document.createElement('canvas')
    canvas.width = out
    canvas.height = out
    const ctx = canvas.getContext('2d')
    const img = new Image()
    img.onload = () => {
      // Top-left of the crop circle in image pixels.
      const sx = (w / 2 - pos.x - RING / 2) / scale
      const sy = (h / 2 - pos.y - RING / 2) / scale
      const size = RING / scale
      ctx.drawImage(img, sx, sy, size, size, 0, 0, out, out)
      onSave(canvas.toDataURL('image/jpeg', 0.92))
    }
    img.src = src
  }

  const pct = (zoom - MIN_ZOOM) / (MAX_ZOOM - MIN_ZOOM)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-scrim-white p-4" role="dialog" aria-modal="true" aria-labelledby="crop-title">
      <div className="flex w-[440px] max-w-full flex-col items-center gap-5 overflow-clip rounded-[20px] bg-surface-raised p-8 shadow-modal">
        <h2 id="crop-title" className="font-inter text-[22px] leading-normal font-bold whitespace-nowrap text-text-primary">
          {failed ? 'Upload failed' : 'Crop your photo'}
        </h2>
        <p className="w-[376px] max-w-full text-center font-inter text-[13px] leading-normal font-normal text-text-secondary">
          {failed ? 'Check your connection and try again.' : 'For best results, use a PNG or JPG image at least 300 × 300px.'}
        </p>

        {failed && (
          <div className="flex size-[376px] shrink-0 flex-col items-center justify-center gap-3 rounded-[12px] bg-surface-base">
            <span className="flex size-14 items-center justify-center rounded-full bg-white">
              <Icon name="Warning" size={28} className="text-text-primary" />
            </span>
            <span className="font-inter text-sm leading-normal font-medium text-text-primary">Upload failed</span>
          </div>
        )}

        {!failed && (<>
        <div
          className="relative size-[376px] shrink-0 cursor-grab touch-none overflow-clip rounded-[12px] bg-surface-base active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={() => (drag.current = null)}
          onWheel={(e) => setZoom((z) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z - e.deltaY * 0.002)))}
        >
          <img
            src={src}
            alt=""
            draggable={false}
            className="pointer-events-none absolute max-w-none select-none"
            style={{ width: w, height: h, left: BOX / 2 - w / 2 + pos.x, top: BOX / 2 - h / 2 + pos.y }}
          />
          {/* Crop ring: 2px white stroke, everything outside dimmed 30% black */}
          <div
            className="pointer-events-none absolute rounded-full border-2 border-white"
            style={{
              left: RING_OFFSET,
              top: RING_OFFSET,
              width: RING,
              height: RING,
              boxShadow: '0 0 0 2000px rgba(0,0,0,0.3)',
            }}
          />
        </div>

        <div className="relative h-5 w-full shrink-0 bg-white">
          <img src={iconImageSm} alt="" className="absolute top-0.5 left-0 size-4" />
          <div className="absolute top-2 left-[30px] h-1 w-[312px] rounded-[2px] bg-border-default" />
          <span
            className="pointer-events-none absolute top-px size-[18px] rounded-full bg-placeholder"
            style={{ left: 30 + pct * 312 - 9 }}
          />
          <input
            type="range"
            aria-label="Zoom"
            min={MIN_ZOOM}
            max={MAX_ZOOM}
            step={0.01}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            className="absolute top-0 left-[21px] h-5 w-[330px] cursor-pointer opacity-0"
          />
          <img src={iconImageLg} alt="" className="absolute top-0 left-[356px] size-5" />
        </div>
        </>)}

        <div className="flex w-full items-center gap-3 bg-white">
          <button
            type="button"
            onClick={onCancel}
            className="flex min-w-0 flex-1 cursor-pointer items-center justify-center bg-white py-3.5 font-inter text-sm leading-normal font-medium whitespace-nowrap text-text-secondary"
          >
            Cancel
          </button>
          <Button type="button" font="inter" className="min-w-0 flex-1" onClick={failed ? onRetry : save}>
            {failed ? 'Try Again' : 'Save Photo'}
          </Button>
        </div>
      </div>
    </div>
  )
}
