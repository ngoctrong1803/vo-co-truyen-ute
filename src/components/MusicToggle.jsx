import { useEffect, useRef, useState } from 'react'
import { backgroundMusic } from '../content/backgroundMusic.js'

const storageKey = 'vct-ute-background-music'

function readPreference() {
  try {
    return window.localStorage.getItem(storageKey) !== 'off'
  } catch {
    return true
  }
}

function savePreference(enabled) {
  try {
    window.localStorage.setItem(storageKey, enabled ? 'on' : 'off')
  } catch {
    // Music still works for the current page if storage is unavailable.
  }
}

export default function MusicToggle() {
  const audioRef = useRef(null)
  const enabledRef = useRef(readPreference())
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = new Audio(`${import.meta.env.BASE_URL}audio/${backgroundMusic.file}`)
    audio.loop = true
    audio.volume = backgroundMusic.volume
    audio.preload = 'none'
    audioRef.current = audio

    const syncPlaying = () => setPlaying(!audio.paused)
    const startMusic = () => {
      if (enabledRef.current && audio.paused) void audio.play().catch(() => {})
    }
    const onInteraction = (event) => {
      if (event.target instanceof Element && event.target.closest('[data-music-toggle]')) return
      startMusic()
    }
    const onKeyDown = (event) => {
      if (event.key === 'Enter' || event.key === ' ') onInteraction(event)
    }
    const onStorage = (event) => {
      if (event.key !== storageKey) return
      enabledRef.current = event.newValue !== 'off'
      if (enabledRef.current) startMusic()
      else audio.pause()
    }

    audio.addEventListener('play', syncPlaying)
    audio.addEventListener('pause', syncPlaying)
    document.addEventListener('click', onInteraction, true)
    document.addEventListener('keydown', onKeyDown, true)
    window.addEventListener('storage', onStorage)
    startMusic()

    return () => {
      audio.pause()
      audio.removeEventListener('play', syncPlaying)
      audio.removeEventListener('pause', syncPlaying)
      document.removeEventListener('click', onInteraction, true)
      document.removeEventListener('keydown', onKeyDown, true)
      window.removeEventListener('storage', onStorage)
      audioRef.current = null
    }
  }, [])

  function toggleMusic() {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      enabledRef.current = true
      savePreference(true)
      void audio.play().catch(() => {})
    } else {
      enabledRef.current = false
      savePreference(false)
      audio.pause()
    }
  }

  return (
    <button
      className="music-toggle"
      data-music-toggle
      type="button"
      onClick={toggleMusic}
      aria-label={playing ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
      aria-pressed={playing}
      title={playing ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 9v8.2a2.4 2.4 0 1 1-1.8-2.3V5.8L18 3v11.2a2.4 2.4 0 1 1-1.8-2.3V5.3L9 7.2" />
        {!playing && <path d="M3 3 21 21" />}
      </svg>
      <span>{playing ? 'Tắt nhạc' : 'Bật nhạc'}</span>
    </button>
  )
}
