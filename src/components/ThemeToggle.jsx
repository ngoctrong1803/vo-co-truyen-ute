import { useEffect, useState } from 'react'

const storageKey = 'vct-ute-theme'

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

  useEffect(() => {
    function syncTheme(event) {
      if (event.key !== storageKey) return
      const nextTheme = event.newValue === 'light' ? 'light' : 'dark'
      document.documentElement.dataset.theme = nextTheme
      setTheme(nextTheme)
    }

    window.addEventListener('storage', syncTheme)
    return () => window.removeEventListener('storage', syncTheme)
  }, [])

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = nextTheme
    setTheme(nextTheme)

    try {
      window.localStorage.setItem(storageKey, nextTheme)
    } catch {
      // The chosen theme still applies to this page when browser storage is unavailable.
    }
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggleTheme}
      aria-label="Chế độ sáng"
      aria-pressed={theme === 'light'}
      title={theme === 'dark' ? 'Bật chế độ sáng' : 'Bật chế độ tối'}
    >
      {theme === 'dark' ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.3 15.7A8.5 8.5 0 0 1 8.3 3.7 8.5 8.5 0 1 0 20.3 15.7Z" />
        </svg>
      )}
      <span>{theme === 'dark' ? 'Sáng' : 'Tối'}</span>
    </button>
  )
}
