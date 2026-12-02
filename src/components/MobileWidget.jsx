import { useRef, useState } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'

export function MobileWidget({ item, featured = false, priority = false, className = '' }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(true)
  const [muted, setMuted] = useState(true)

  const hasMedia = Boolean(item?.src)
  const isVideo = hasMedia && item.type === 'video'

  const togglePlay = () => {
    const el = videoRef.current
    if (!el) return
    if (el.paused) {
      el.play()
      setPlaying(true)
    } else {
      el.pause()
      setPlaying(false)
    }
  }

  const toggleMute = () => {
    const el = videoRef.current
    if (!el) return
    el.muted = !el.muted
    setMuted(el.muted)
  }

  return (
    <div
      className={`mobile-widget-shell relative flex flex-col bg-black ${
        featured ? 'mobile-widget-featured' : ''
      } ${className}`}
    >
      <div className="mobile-widget-screen relative flex-1 flex flex-col justify-between overflow-hidden bg-black">
        {/* Top status & Dynamic Island */}
        <div className="relative z-20 flex items-center justify-between px-5 pt-3.5 pb-2 pointer-events-none">
          <span className="font-mono-tech text-[10px] text-white/50">9:41</span>
          <div className="w-[72px] h-[18px] rounded-full bg-black border border-white/12" aria-hidden="true" />
          <span className="font-mono-tech text-[10px] text-white/45">{item.slot}</span>
        </div>

        {/* User app video or screenshot */}
        {hasMedia ? (
          isVideo ? (
            <video
              ref={videoRef}
              src={item.src}
              poster={item.poster || undefined}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <img
              src={item.src}
              alt={item.alt || item.title || 'Mobile app screen preview'}
              width="360"
              height="760"
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : undefined}
              decoding={priority ? 'sync' : 'async'}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )
        ) : (
          /* Clean client-facing mobile widget state (no internal file paths visible) */
          <div className="relative z-10 flex-1 flex flex-col justify-between px-5 py-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-12 h-40 rounded-full opacity-45"
              style={{
                background: featured
                  ? 'radial-gradient(circle, rgba(253, 64, 18,0.22) 0%, rgba(255,107,0,0.08) 50%, transparent 75%)'
                  : 'radial-gradient(circle, rgba(253, 64, 18,0.12) 0%, transparent 70%)',
                filter: 'blur(24px)'
              }}
            />

            <div className="relative flex items-center justify-between pt-2">
              <span className="font-mono-tech text-[11px] text-accent">{item.slot}</span>
              <span className="font-mono-tech text-[10px] text-white/40">{item.duration}</span>
            </div>

            <div className="relative mt-6 mb-auto flex flex-col items-center text-center py-5 px-3.5 rounded-2xl border border-white/10 bg-white/[0.02]">
              <div
                className={`w-11 h-11 rounded-full border flex items-center justify-center mb-3.5 ${
                  featured
                    ? 'border-accent/55 bg-accent/12 text-accent'
                    : 'border-white/16 bg-white/[0.03] text-white/75'
                }`}
                aria-hidden="true"
              >
                <Play size={15} fill="currentColor" className="translate-x-[1px]" />
              </div>
              <p className="text-sm font-medium text-white tracking-tight">{item.title}</p>
              <p className="text-xs text-white/50 mt-1">{item.subtitle}</p>

              <div className="w-full mt-4 space-y-1.5">
                <div className="h-[3px] w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent to-accent-deep"
                    style={{ width: featured ? '62%' : '38%' }}
                  />
                </div>
                <div className="flex items-center justify-between font-mono-tech text-[10px] text-white/35">
                  <span>00:00</span>
                  <span>{item.duration}</span>
                </div>
              </div>
            </div>

            <div className="relative pt-2 font-mono-tech text-[10px] text-white/35 flex items-center justify-between">
              <span>iOS · Android</span>
              <span>60fps</span>
            </div>
          </div>
        )}

        {/* Playback controls for user video */}
        {isVideo && (
          <div className="relative z-20 mt-auto flex items-center justify-end gap-2 p-3">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? 'Pause app video' : 'Play app video'}
              className="w-8 h-8 rounded-full bg-black/80 border border-white/20 flex items-center justify-center text-white hover:border-accent"
            >
              {playing ? <Pause size={13} /> : <Play size={13} />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute app video' : 'Mute app video'}
              className="w-8 h-8 rounded-full bg-black/80 border border-white/20 flex items-center justify-center text-white hover:border-accent"
            >
              {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
            </button>
          </div>
        )}

        <div className="relative z-20 pb-2.5 pt-1 flex justify-center pointer-events-none" aria-hidden="true">
          <div className="w-20 h-1 rounded-full bg-white/22" />
        </div>
      </div>
    </div>
  )
}
