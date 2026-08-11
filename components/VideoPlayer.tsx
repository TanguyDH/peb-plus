'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Stream } from '@cloudflare/stream-react'
import {
  Play, Pause, CheckCircle2, Clock, Volume2, VolumeX,
  Maximize, SkipForward, SkipBack,
} from 'lucide-react'

export type VideoItem = {
  id: string
  title: string
  duration_seconds: number | null
  url: string
}

function formatTime(seconds: number): string {
  if (isNaN(seconds) || !isFinite(seconds)) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

function formatDuration(seconds: number | null): string {
  if (!seconds) return ''
  return formatTime(seconds)
}

function CustomVideoPlayer({
  url,
  initialTime = 0,
  onEnded,
  onTimeUpdate,
  onPause,
}: {
  url: string
  initialTime?: number
  onEnded: () => void
  onTimeUpdate?: (t: number) => void
  onPause?: (t: number) => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [muted, setMuted] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const [buffered, setBuffered] = useState(0)

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  const scheduleHide = useCallback(() => {
    if (hideTimer.current) clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => {
      if (videoRef.current && !videoRef.current.paused) setShowControls(false)
    }, 3000)
  }, [])

  const showAndScheduleHide = useCallback(() => {
    setShowControls(true)
    scheduleHide()
  }, [scheduleHide])

  useEffect(() => {
    return () => { if (hideTimer.current) clearTimeout(hideTimer.current) }
  }, [])

  // Restore position when video/initialTime changes
  useEffect(() => {
    setPlaying(false)
    setCurrentTime(0)
    setDuration(0)
    setBuffered(0)
    setShowControls(true)

    const v = videoRef.current
    if (!v || initialTime <= 0) return

    const seekToInitial = () => {
      // Only seek if we're not already near the target (avoids double-seek on canplay)
      if (Math.abs(v.currentTime - initialTime) > 1) {
        v.currentTime = initialTime
      }
    }

    // If metadata already available (cached video), seek immediately
    if (v.readyState >= HTMLVideoElement.HAVE_METADATA) {
      seekToInitial()
      return
    }

    v.addEventListener('loadedmetadata', seekToInitial, { once: true })
    return () => v.removeEventListener('loadedmetadata', seekToInitial)
  }, [url, initialTime])

  function togglePlay() {
    const v = videoRef.current
    if (!v) return
    if (v.paused) { v.play(); setPlaying(true) }
    else { v.pause(); setPlaying(false); setShowControls(true) }
  }

  function toggleMute() {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  function handleVolumeChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = videoRef.current
    if (!v) return
    const val = parseFloat(e.target.value)
    v.volume = val
    setVolume(val)
    setMuted(val === 0)
  }

  function handleProgressClick(e: React.MouseEvent<HTMLDivElement>) {
    const v = videoRef.current
    const bar = progressRef.current
    if (!v || !bar || !duration || !isFinite(duration)) return
    const rect = bar.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    v.currentTime = ratio * duration
    setCurrentTime(ratio * duration)
  }

  function handleFullscreen() {
    const el = containerRef.current
    if (!el) return
    if (document.fullscreenElement) document.exitFullscreen()
    else el.requestFullscreen()
  }

  function skip(seconds: number) {
    const v = videoRef.current
    if (!v) return
    v.currentTime = Math.max(0, Math.min(duration, v.currentTime + seconds))
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full group"
      style={{ background: '#000', cursor: showControls ? 'default' : 'none' }}
      onMouseMove={showAndScheduleHide}
      onMouseLeave={() => { if (playing) setShowControls(false) }}
      onClick={togglePlay}
    >
      <video
        ref={videoRef}
        key={url}
        src={url}
        className="w-full h-full"
        style={{ display: 'block' }}
        onTimeUpdate={e => {
          const t = e.currentTarget.currentTime
          setCurrentTime(t)
          onTimeUpdate?.(t)
        }}
        onDurationChange={e => {
          const d = e.currentTarget.duration
          if (isFinite(d)) setDuration(d)
        }}
        onPlay={() => { setPlaying(true); scheduleHide() }}
        onPause={e => {
          setPlaying(false)
          setShowControls(true)
          onPause?.(e.currentTarget.currentTime)
        }}
        onEnded={() => { setPlaying(false); setShowControls(true); onEnded() }}
        onProgress={e => {
          const v = e.currentTarget
          if (v.buffered.length > 0 && v.duration && isFinite(v.duration)) {
            setBuffered((v.buffered.end(v.buffered.length - 1) / v.duration) * 100)
          }
        }}
      />

      {/* Overlay gradient quand contrôles visibles */}
      <div
        className="absolute inset-0 transition-opacity duration-300 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 35%)',
          opacity: showControls ? 1 : 0,
        }}
      />

      {/* Bouton play central (si en pause) */}
      {!playing && (
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ opacity: showControls ? 1 : 0, transition: 'opacity 0.2s' }}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(201,151,42,0.9)', backdropFilter: 'blur(8px)' }}
          >
            <Play size={32} fill="white" style={{ color: 'white', marginLeft: 4 }} />
          </div>
        </div>
      )}

      {/* Barre de contrôles */}
      <div
        className="absolute bottom-0 left-0 right-0 transition-all duration-300"
        style={{
          opacity: showControls ? 1 : 0,
          transform: showControls ? 'translateY(0)' : 'translateY(8px)',
          padding: '0 20px 16px',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Barre de progression */}
        <div
          ref={progressRef}
          className="relative w-full mb-3 cursor-pointer"
          style={{ height: 4, paddingTop: 4, paddingBottom: 4, marginTop: -4, marginBottom: 8, boxSizing: 'content-box' }}
          onClick={handleProgressClick}
        >
          <div className="absolute inset-x-0 rounded-full" style={{ top: 4, height: 4, background: 'rgba(255,255,255,0.2)' }} />
          <div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{ top: 4, height: 4, width: `${buffered}%`, background: 'rgba(255,255,255,0.3)', transition: 'width 0.3s' }}
          />
          <div
            className="absolute left-0 rounded-full"
            style={{ top: 4, height: 4, width: `${progress}%`, background: 'var(--gold)', transition: 'width 0.1s' }}
          />
          <div
            className="absolute"
            style={{
              top: 2,
              height: 8,
              width: 8,
              borderRadius: '50%',
              left: `calc(${progress}% - 4px)`,
              background: 'var(--gold)',
              boxShadow: '0 0 6px rgba(201,151,42,0.6)',
              transition: 'left 0.1s',
            }}
          />
        </div>

        {/* Contrôles */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => skip(-10)}
            className="transition-opacity hover:opacity-100"
            style={{ color: 'rgba(255,255,255,0.7)', opacity: 0.8 }}
            title="−10s"
          >
            <SkipBack size={18} />
          </button>

          <button
            onClick={togglePlay}
            className="transition-opacity hover:opacity-100"
            style={{ color: 'white' }}
          >
            {playing
              ? <Pause size={22} fill="white" />
              : <Play size={22} fill="white" style={{ marginLeft: 2 }} />
            }
          </button>

          <button
            onClick={() => skip(10)}
            className="transition-opacity hover:opacity-100"
            style={{ color: 'rgba(255,255,255,0.7)', opacity: 0.8 }}
            title="+10s"
          >
            <SkipForward size={18} />
          </button>

          <span
            className="text-xs tabular-nums select-none"
            style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'var(--font-body)' }}
          >
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>

          <div className="flex-1" />

          <div className="flex items-center gap-2">
            <button onClick={toggleMute} style={{ color: 'rgba(255,255,255,0.8)' }}>
              {muted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={muted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-20"
              style={{ accentColor: 'var(--gold)' }}
            />
          </div>

          <button
            onClick={handleFullscreen}
            style={{ color: 'rgba(255,255,255,0.8)' }}
            title="Plein écran"
          >
            <Maximize size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export type VideoProgress = Record<string, { currentTime: number; completed: boolean }>

export function VideoPlayer({
  videos,
  initialProgress = {},
  formationId,
}: {
  videos: VideoItem[]
  initialProgress?: VideoProgress
  formationId?: string
}) {
  // Last in-progress video (not completed, watched more than 1 second)
  const initialIndex = (() => {
    for (let i = videos.length - 1; i >= 0; i--) {
      const p = initialProgress[videos[i].id]
      if (p && !p.completed && p.currentTime > 1) return i
    }
    return 0
  })()

  const [activeIndex, setActiveIndex] = useState(initialIndex)
  const [watched, setWatched] = useState<Set<number>>(() => {
    const set = new Set<number>()
    videos.forEach((v, i) => {
      if (initialProgress[v.id]?.completed) set.add(i)
    })
    return set
  })

  // Refs for reliable access in async handlers (visibilitychange, beforeunload)
  const activeIndexRef = useRef(activeIndex)
  const currentTimeRef = useRef(0)
  const lastSaveTimeRef = useRef(0)
  const videosRef = useRef(videos)

  useEffect(() => { activeIndexRef.current = activeIndex }, [activeIndex])
  useEffect(() => { videosRef.current = videos }, [videos])

  function saveProgress(videoId: string, time: number, completed: boolean) {
    fetch('/api/videos/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ formation_video_id: videoId, current_time_seconds: Math.floor(time), completed }),
    }).catch(() => {})
  }

  // Save every 5s of real time (not debounced — debounce resets on every timeupdate and never fires)
  function scheduleSave(videoId: string, time: number, completed: boolean) {
    currentTimeRef.current = time
    const now = Date.now()
    if (now - lastSaveTimeRef.current >= 5_000) {
      lastSaveTimeRef.current = now
      saveProgress(videoId, time, completed)
    }
  }

  function flushSave(videoId: string, time: number, completed: boolean) {
    lastSaveTimeRef.current = Date.now()
    saveProgress(videoId, time, completed)
  }

  // Save current position when tab is hidden or page is closed
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        const video = videosRef.current[activeIndexRef.current]
        if (video && currentTimeRef.current > 0) {
          saveProgress(video.id, currentTimeRef.current, false)
        }
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  const current = videos[activeIndex]

  function handleEnded() {
    if (!current) return
    flushSave(current.id, current.duration_seconds ?? 0, true)
    setWatched(prev => new Set(prev).add(activeIndex))
    if (activeIndex < videos.length - 1) {
      currentTimeRef.current = 0
      setActiveIndex(activeIndex + 1)
    }
  }

  // Save current position before switching video
  function switchVideo(newIndex: number) {
    if (current && currentTimeRef.current > 0) {
      flushSave(current.id, currentTimeRef.current, false)
    }
    currentTimeRef.current = 0
    setActiveIndex(newIndex)
  }

  if (!current) return null

  return (
    <div className="flex flex-col lg:flex-row gap-0 h-full">

      {/* Sidebar */}
      <aside
        className="lg:w-72 lg:shrink-0 flex flex-col overflow-y-auto order-2 lg:order-1"
        style={{
          background: '#111',
          borderRight: '1px solid rgba(255,255,255,0.05)',
          maxHeight: 'calc(100vh - 160px)',
        }}
      >
        <div
          className="px-5 py-4 sticky top-0 z-10"
          style={{
            background: '#111',
            borderBottom: '1px solid rgba(255,255,255,0.05)',
          }}
        >
          <p
            className="text-xs uppercase tracking-widest font-semibold"
            style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'var(--font-body)' }}
          >
            {videos.length} vidéo{videos.length > 1 ? 's' : ''}
          </p>
        </div>

        <ul className="flex-1">
          {videos.map((video, index) => {
            const isActive = index === activeIndex
            const isWatched = watched.has(index)

            return (
              <li key={video.id}>
                <button
                  onClick={() => switchVideo(index)}
                  className="w-full text-left px-4 py-3.5 flex items-start gap-3 transition-colors duration-150"
                  style={{
                    background: isActive ? 'rgba(201,151,42,0.1)' : 'transparent',
                    borderLeft: isActive ? '2px solid var(--gold)' : '2px solid transparent',
                  }}
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{
                      background: isActive
                        ? 'var(--gold)'
                        : isWatched
                        ? 'rgba(82,183,136,0.2)'
                        : 'rgba(255,255,255,0.07)',
                    }}
                  >
                    {isWatched && !isActive ? (
                      <CheckCircle2 size={12} style={{ color: 'var(--green-light)' }} />
                    ) : isActive ? (
                      <Play size={10} fill="white" style={{ color: 'white', marginLeft: 1 }} />
                    ) : (
                      <span
                        className="text-xs font-semibold"
                        style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-body)', fontSize: 10 }}
                      >
                        {index + 1}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm leading-snug mb-1"
                      style={{
                        fontFamily: 'var(--font-body)',
                        color: isActive ? 'var(--gold-light)' : 'rgba(255,255,255,0.65)',
                        fontWeight: isActive ? 500 : 400,
                        fontSize: 13,
                      }}
                    >
                      {video.title}
                    </p>
                    {video.duration_seconds && (
                      <div
                        className="flex items-center gap-1"
                        style={{ color: 'rgba(255,255,255,0.25)', fontSize: 11 }}
                      >
                        <Clock size={10} />
                        {formatDuration(video.duration_seconds)}
                      </div>
                    )}
                  </div>
                </button>
              </li>
            )
          })}
        </ul>

        {/* Progression globale */}
        <div
          className="px-5 py-4 shrink-0"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div className="flex items-center justify-between mb-2">
            <span style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-body)', fontSize: 11 }}>
              Progression
            </span>
            <span style={{ color: 'var(--gold-light)', fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600 }}>
              {watched.size}/{videos.length}
            </span>
          </div>
          <div className="w-full rounded-full overflow-hidden" style={{ height: 3, background: 'rgba(255,255,255,0.08)' }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${videos.length > 0 ? (watched.size / videos.length) * 100 : 0}%`, background: 'var(--gold)' }}
            />
          </div>
        </div>
      </aside>

      {/* Zone lecteur */}
      <div className="flex-1 flex flex-col order-1 lg:order-2 min-h-0" style={{ background: '#0a0a0a' }}>

        {/* Titre */}
        <div
          className="px-6 py-3 flex items-center gap-3 shrink-0"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
          <span
            className="text-xs px-2 py-0.5 rounded-sm shrink-0"
            style={{
              background: 'rgba(201,151,42,0.15)',
              color: 'var(--gold-light)',
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              border: '1px solid rgba(201,151,42,0.25)',
            }}
          >
            {activeIndex + 1}/{videos.length}
          </span>
          <h2
            className="text-sm font-medium truncate"
            style={{ color: 'rgba(255,255,255,0.85)', fontFamily: 'var(--font-body)' }}
          >
            {current.title}
          </h2>
        </div>

        {/* Player */}
        <div className="flex-1 min-h-0 flex items-center justify-center" style={{ background: '#000' }}>
          <div className="w-full h-full" style={{ aspectRatio: '16/9', maxHeight: '100%', maxWidth: '100%' }}>
            {current.url.startsWith('http') ? (
              <CustomVideoPlayer
                key={current.id}
                url={current.url}
                initialTime={initialProgress[current.id]?.currentTime ?? 0}
                onEnded={handleEnded}
                onTimeUpdate={t => scheduleSave(current.id, t, false)}
                onPause={t => flushSave(current.id, t, false)}
              />
            ) : (
              <Stream
                src={current.url}
                controls
                responsive
                onEnded={handleEnded}
                className="w-full h-full"
              />
            )}
          </div>
        </div>

        {/* Navigation */}
        <div
          className="px-6 py-3 flex items-center justify-between shrink-0"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <button
            onClick={() => switchVideo(Math.max(0, activeIndex - 1))}
            disabled={activeIndex === 0}
            className="text-xs px-4 py-2 rounded-sm transition-all"
            style={{
              background: 'rgba(255,255,255,0.06)',
              color: 'rgba(255,255,255,0.6)',
              fontFamily: 'var(--font-body)',
              opacity: activeIndex === 0 ? 0.3 : 1,
              cursor: activeIndex === 0 ? 'not-allowed' : 'pointer',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            ← Précédente
          </button>

          <button
            onClick={() => switchVideo(Math.min(videos.length - 1, activeIndex + 1))}
            disabled={activeIndex === videos.length - 1}
            className="text-xs px-4 py-2 rounded-sm transition-all"
            style={{
              background: activeIndex === videos.length - 1 ? 'rgba(255,255,255,0.06)' : 'rgba(201,151,42,0.15)',
              color: activeIndex === videos.length - 1 ? 'rgba(255,255,255,0.3)' : 'var(--gold-light)',
              fontFamily: 'var(--font-body)',
              opacity: activeIndex === videos.length - 1 ? 0.3 : 1,
              cursor: activeIndex === videos.length - 1 ? 'not-allowed' : 'pointer',
              border: activeIndex === videos.length - 1 ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(201,151,42,0.3)',
            }}
          >
            Suivante →
          </button>
        </div>
      </div>
    </div>
  )
}
