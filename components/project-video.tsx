'use client'

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { Play, Pause, Maximize, Minimize, LoaderCircle } from 'lucide-react'
import type { ProjectVideoAsset } from '@/lib/projects'

// Only one demo plays at a time across the page.
let activeVideo: HTMLVideoElement | null = null

const fmt = (s: number) => {
  if (!Number.isFinite(s) || s < 0) s = 0
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${sec.toString().padStart(2, '0')}`
}

type WebkitVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void }

export function ProjectVideo({
  video,
  title,
  urlLabel,
  accent,
}: {
  video: ProjectVideoAsset
  title: string
  urlLabel: string
  accent: string
}) {
  const frameRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const [failed, setFailed] = useState(false)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(video.duration)
  const [fullscreen, setFullscreen] = useState(false)

  const play = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    setStarted(true)
    const p = v.play()
    if (p) p.catch(() => setPlaying(false))
  }, [])

  const toggle = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (v.paused || v.ended) play()
    else v.pause()
  }, [play])

  const toggleFullscreen = useCallback(() => {
    const frame = frameRef.current
    const v = videoRef.current as WebkitVideo | null
    if (!frame || !v) return
    if (document.fullscreenElement) {
      document.exitFullscreen?.()
    } else if (frame.requestFullscreen) {
      frame.requestFullscreen().catch(() => v.webkitEnterFullscreen?.())
    } else {
      // iOS Safari only supports fullscreen on the <video> element itself.
      v.webkitEnterFullscreen?.()
    }
  }, [])

  // Media element events
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onPlay = () => {
      if (activeVideo && activeVideo !== v) activeVideo.pause()
      activeVideo = v
      setPlaying(true)
    }
    const onPause = () => setPlaying(false)
    const onTime = () => setCurrent(v.currentTime)
    const onMeta = () => {
      if (Number.isFinite(v.duration) && v.duration > 0) setDuration(v.duration)
    }
    const onWaiting = () => setWaiting(true)
    const onReady = () => setWaiting(false)
    v.addEventListener('play', onPlay)
    v.addEventListener('pause', onPause)
    v.addEventListener('timeupdate', onTime)
    v.addEventListener('loadedmetadata', onMeta)
    v.addEventListener('durationchange', onMeta)
    v.addEventListener('waiting', onWaiting)
    v.addEventListener('playing', onReady)
    v.addEventListener('canplay', onReady)
    return () => {
      v.removeEventListener('play', onPlay)
      v.removeEventListener('pause', onPause)
      v.removeEventListener('timeupdate', onTime)
      v.removeEventListener('loadedmetadata', onMeta)
      v.removeEventListener('durationchange', onMeta)
      v.removeEventListener('waiting', onWaiting)
      v.removeEventListener('playing', onReady)
      v.removeEventListener('canplay', onReady)
      if (activeVideo === v) activeVideo = null
    }
  }, [])

  // Pause when the demo scrolls out of view.
  useEffect(() => {
    const frame = frameRef.current
    const v = videoRef.current
    if (!frame || !v || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !v.paused && !document.fullscreenElement) v.pause()
      },
      { threshold: 0.2 },
    )
    io.observe(frame)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onFs = () => setFullscreen(document.fullscreenElement === frameRef.current)
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const v = videoRef.current
    if (!v) return
    const target = e.target as HTMLElement
    if (target.tagName === 'INPUT' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) return
    if (e.key === ' ' || e.key === 'k') {
      if (target.tagName === 'BUTTON' && e.key === ' ') return
      e.preventDefault()
      toggle()
    } else if (e.key === 'ArrowRight' && started) {
      e.preventDefault()
      v.currentTime = Math.min(v.currentTime + 5, duration)
    } else if (e.key === 'ArrowLeft' && started) {
      e.preventDefault()
      v.currentTime = Math.max(v.currentTime - 5, 0)
    } else if (e.key === 'f') {
      toggleFullscreen()
    }
  }

  const progress = duration > 0 ? Math.min(current / duration, 1) : 0

  return (
    <div
      ref={frameRef}
      className={`pv-frame ${started ? 'is-started' : ''} ${playing ? 'is-playing' : 'is-paused'} ${fullscreen ? 'is-fullscreen' : ''}`}
      style={{ '--pv-accent': accent } as CSSProperties}
      onKeyDown={onKeyDown}
    >
      <div className="pv-chrome" aria-hidden="true">
        <span className="pv-chrome-dot" />
        <span className="pv-chrome-url">{urlLabel}</span>
        <span className="pv-chrome-meta">DEMO · {fmt(video.duration)}</span>
      </div>

      <div className="pv-stage" style={{ aspectRatio: `${video.width} / ${video.height}` }}>
        <video
          ref={videoRef}
          className="pv-video"
          poster={video.poster}
          preload="none"
          muted
          playsInline
          loop
          disablePictureInPicture
          width={video.width}
          height={video.height}
          onClick={toggle}
          aria-label={`${title} product demo`}
        >
          <source src={video.src} type="video/mp4" />
          <source
            src={video.fallback.src}
            {...(video.fallback.type ? { type: video.fallback.type } : {})}
            onError={() => setFailed(true)}
          />
        </video>

        {!started && (
          <button type="button" className="pv-cover" onClick={play} aria-label={`Play ${title} demo`}>
            <span className="pv-play-ring">
              <Play className="pv-play-icon" strokeWidth={1.75} />
            </span>
            <span className="pv-cover-label">
              Watch the walkthrough <span className="pv-cover-time">{fmt(video.duration)}</span>
            </span>
          </button>
        )}

        {started && waiting && !failed && (
          <div className="pv-loading" aria-hidden="true">
            <LoaderCircle className="pv-spin" />
          </div>
        )}

        {failed && (
          <div className="pv-error" role="status">
            The demo video couldn’t load. Try the live app instead.
          </div>
        )}

        {started && (
          <div className="pv-controls">
            <button type="button" className="pv-btn" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <span className="pv-time">{fmt(current)}</span>
            <div className="pv-track" style={{ '--pv-progress': progress } as CSSProperties}>
              <input
                type="range"
                min={0}
                max={1000}
                step={1}
                value={Math.round(progress * 1000)}
                aria-label="Seek"
                aria-valuetext={`${fmt(current)} of ${fmt(duration)}`}
                onChange={(e) => {
                  const v = videoRef.current
                  if (!v || !duration) return
                  const t = (Number(e.target.value) / 1000) * duration
                  v.currentTime = t
                  setCurrent(t)
                }}
              />
            </div>
            <span className="pv-time pv-time-total">{fmt(duration)}</span>
            <button
              type="button"
              className="pv-btn"
              onClick={toggleFullscreen}
              aria-label={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            >
              {fullscreen ? <Minimize size={15} /> : <Maximize size={15} />}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
