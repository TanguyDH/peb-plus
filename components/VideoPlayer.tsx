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
  if (isNaN(seconds)) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

function formatDuration(seconds: number | null): string {
  if (!seconds) return ''
  return formatTime(seconds)
}

// Lecteur vidéo custom avec contrôles aux couleurs PEB+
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
      if (playing) setShowControls(false)
    }, 3000)
  }, [playing])

  const showAndScheduleHide = useCallback(() => {
    setShowControls(true)
    scheduleHide()
  }, [scheduleHide])

  useEffect(() => {
    return () => { if (hideTimer.current) clearTimeout(hideTimer.current) }
  }, [])

  useEffect(() => {
    setPlaying(false)
    setCurrentTime(0)
    setDuration(0)
    setBuffered(0)
    setShowControls(true)
    // Restaure la position après chargement des métadonnées
    const v = videoRef.current
    if (!v || !initialTime) return
    const onLoaded = () => { v.currentTime = initialTime }
    v.addEventListener('loadedmetadata', onLoaded, { once: true })
    return () => v.removeEventListener('loadedmetadata', onLoaded)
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
    if (!v || !bar || !duration) return
    const rect = bar.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    v.currentTime = ratio * duration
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
        onDurationChange={e => setDuration(e.currentTarget.duration)}
        onPlay={() => { setPlaying(true); scheduleHide() }}
        onPause={e => {
          setPlaying(false)
          setShowControls(true)
          onPause?.(e.currentTarget.currentTime)
        }}
        onEnded={() => { setPlaying(false); setShowControls(true); onEnded() }}
        onProgress={e => {
          const v = e.currentTarget
          if (v.buffered.length > 0 && v.duration) {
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
          style={{ height: 4 }}
          onClick={handleProgressClick}
          onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.height = '6px' }}
          onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.height = '4px' }}
        >
          {/* Fond */}
          <div className="absolute inset-0 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }} />
          {/* Buffer */}
          <div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{ width: `${buffered}%`, background: 'rgba(255,255,255,0.3)', transition: 'width 0.3s' }}
          />
          {/* Progress doré */}
          <div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{ width: `${progress}%`, background: 'var(--gold)', transition: 'width 0.1s' }}
          />
          {/* Curseur */}
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
            style={{
              left: `calc(${progress}% - 6px)`,
              background: 'var(--gold)',
              boxShadow: '0 0 6px rgba(201,151,42,0.6)',
              transition: 'left 0.1s',
            }}
          />
        </div>

        {/* Contrôles */}
        <div className="flex items-center gap-4">
          {/* Skip -10s */}
          <button
            onClick={() => skip(-10)}
            className="transition-opacity hover:opacity-100"
            style={{ color: 'rgba(255,255,255,0.7)', opacity: 0.8 }}
            title="−10s"
          >
            <SkipBack size={18} />
          </button>

          {/* Play / Pause */}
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

          {/* Skip +10s */}
          <button
            onClick={() => skip(10)}
            className="transition-opacity hover:opacity-100"
            style={{ color: 'rgba(255,255,255,0.7)', opacity: 0.8 }}
            title="+10s"
          >
            <SkipForward size={18} />
          </button>

          {/* Temps */}
          <span
            className="text-xs tabular-nums select-none"
            style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'var(--font-body)' }}
          >
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>

          <div className="flex-1" />

          {/* Volume */}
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
              className="w-20 accent-amber-400"
              style={{ accentColor: 'var(--gold)' }}
            />
          </div>

          {/* Fullscreen */}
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
  // Restaure la dernière vidéo en cours (non terminée avec du temps > 5s)
  const initialIndex = (() => {
    for (let i = videos.length - 1; i >= 0; i--) {
      const p = initialProgress[videos[i].id]
      if (p && !p.completed && p.currentTime > 5) return i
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

  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  function saveProgress(videoId: string, currentTime: number, completed: boolean) {
    fetch('/api/videos/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ formation_video_id: videoId, current_time_seconds: currentTime, completed }),
    }).catch(() => {})
  }

  function scheduleSave(videoId: string, currentTime: number, completed: boolean) {
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => saveProgress(videoId, currentTime, completed), 10_000)
  }

  function flushSave(videoId: string, currentTime: number, completed: boolean) {
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveProgress(videoId, currentTime, completed)
  }

  const current = videos[activeIndex]

  function handleEnded() {
    flushSave(current.id, current.duration_seconds ?? 0, true)
    setWatched(prev => new Set(prev).add(activeIndex))
    if (activeIndex < videos.length - 1) {
      setActiveIndex(activeIndex + 1)
    }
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
                  onClick={() => setActiveIndex(index)}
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
            onClick={() => setActiveIndex(i => Math.max(0, i - 1))}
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
            onClick={() => setActiveIndex(i => Math.min(videos.length - 1, i + 1))}
            disabled={activeIndex === videos.length - 1}
            className="text-xs px-4 py-2 rounded-sm transition-all"
            style={{
              background: activeIndex === videos.length - 1 ? 'rgba(255,255,255,0.06)' : 'rgba(201,151,42,0.15)',
              color: activeIndex === videos.length - 1 ? 'rgba(255,255,255,0.3)' : 'var(--gold-light)',
              fontFamily: 'var(--font-body)',
              cursor: activeIndex === videos.length - 1 ? 'not-allowed' : 'pointer',
              border: `1px solid ${activeIndex === videos.length - 1 ? 'rgba(255,255,255,0.08)' : 'rgba(201,151,42,0.25)'}`,
            }}
          >
            Suivante →
          </button>
        </div>
      </div>
    </div>
  )
}
