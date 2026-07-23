'use client'

import { useState } from 'react'
import { Stream } from '@cloudflare/stream-react'
import { Play, CheckCircle2, Clock } from 'lucide-react'

export type VideoItem = {
  id: string
  title: string
  duration_seconds: number | null
  url: string // token signé Cloudflare Stream
}

function formatDuration(seconds: number | null): string {
  if (!seconds) return ''
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function VideoPlayer({ videos }: { videos: VideoItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [watched, setWatched] = useState<Set<number>>(new Set())

  const current = videos[activeIndex]

  function handleEnded() {
    setWatched(prev => new Set(prev).add(activeIndex))
    if (activeIndex < videos.length - 1) {
      setActiveIndex(activeIndex + 1)
    }
  }

  if (!current) return null

  return (
    <div className="flex flex-col lg:flex-row gap-0 min-h-[500px]">

      {/* Sidebar — liste des vidéos */}
      <aside
        className="lg:w-80 lg:shrink-0 flex flex-col overflow-y-auto order-2 lg:order-1"
        style={{
          background: 'var(--white)',
          borderRight: '1px solid rgba(26,60,46,0.08)',
          maxHeight: 'calc(100vh - 160px)',
        }}
      >
        <div
          className="px-5 py-4 sticky top-0 z-10"
          style={{
            background: 'var(--white)',
            borderBottom: '1px solid rgba(26,60,46,0.06)',
          }}
        >
          <p
            className="text-xs uppercase tracking-widest font-semibold"
            style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}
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
                  className="w-full text-left px-5 py-4 flex items-start gap-3 transition-colors duration-150"
                  style={{
                    background: isActive ? 'var(--green-pale)' : 'transparent',
                    borderLeft: isActive ? '3px solid var(--green-mid)' : '3px solid transparent',
                  }}
                >
                  {/* Icône état */}
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{
                      background: isActive
                        ? 'var(--green-mid)'
                        : isWatched
                        ? 'var(--green-pale)'
                        : 'var(--cream-dark)',
                    }}
                  >
                    {isWatched && !isActive ? (
                      <CheckCircle2 size={14} style={{ color: 'var(--green-mid)' }} />
                    ) : isActive ? (
                      <Play size={12} fill="white" style={{ color: 'white' }} />
                    ) : (
                      <span
                        className="text-xs font-semibold"
                        style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}
                      >
                        {index + 1}
                      </span>
                    )}
                  </div>

                  {/* Titre + durée */}
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm leading-snug mb-1"
                      style={{
                        fontFamily: 'var(--font-body)',
                        color: isActive ? 'var(--green-deep)' : 'var(--charcoal)',
                        fontWeight: isActive ? 600 : 400,
                      }}
                    >
                      {video.title}
                    </p>
                    {video.duration_seconds && (
                      <div
                        className="flex items-center gap-1 text-xs"
                        style={{ color: 'var(--gray-warm)' }}
                      >
                        <Clock size={11} />
                        {formatDuration(video.duration_seconds)}
                      </div>
                    )}
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      </aside>

      {/* Zone lecteur */}
      <div className="flex-1 flex flex-col order-1 lg:order-2" style={{ background: '#0a0a0a' }}>

        {/* Titre de la vidéo active */}
        <div
          className="px-6 py-4 flex items-center gap-3"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        >
          <span
            className="text-xs px-2 py-0.5 rounded-sm"
            style={{
              background: 'var(--green-mid)',
              color: 'white',
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
            }}
          >
            {activeIndex + 1}/{videos.length}
          </span>
          <h2
            className="text-sm font-medium truncate"
            style={{ color: 'rgba(255,255,255,0.9)', fontFamily: 'var(--font-body)' }}
          >
            {current.title}
          </h2>
        </div>

        {/* Player Cloudflare Stream */}
        <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
          <Stream
            src={current.url}
            controls
            responsive
            onEnded={handleEnded}
            className="w-full h-full"
          />
        </div>

        {/* Navigation entre vidéos */}
        <div
          className="px-6 py-4 flex items-center justify-between"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <button
            onClick={() => setActiveIndex(i => Math.max(0, i - 1))}
            disabled={activeIndex === 0}
            className="text-xs px-4 py-2 rounded-sm transition-opacity"
            style={{
              background: 'rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.7)',
              fontFamily: 'var(--font-body)',
              opacity: activeIndex === 0 ? 0.3 : 1,
              cursor: activeIndex === 0 ? 'not-allowed' : 'pointer',
            }}
          >
            ← Précédente
          </button>

          <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-body)' }}>
            {watched.size}/{videos.length} regardée{watched.size > 1 ? 's' : ''}
          </span>

          <button
            onClick={() => setActiveIndex(i => Math.min(videos.length - 1, i + 1))}
            disabled={activeIndex === videos.length - 1}
            className="text-xs px-4 py-2 rounded-sm transition-opacity"
            style={{
              background: 'rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.7)',
              fontFamily: 'var(--font-body)',
              opacity: activeIndex === videos.length - 1 ? 0.3 : 1,
              cursor: activeIndex === videos.length - 1 ? 'not-allowed' : 'pointer',
            }}
          >
            Suivante →
          </button>
        </div>
      </div>
    </div>
  )
}
