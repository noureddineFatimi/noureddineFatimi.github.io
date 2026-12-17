'use client'

import { useEffect, useState } from 'react'
import { Menu } from '@base-ui/react/menu'
import { Check, ChevronDown, Monitor, Moon, Sun } from 'lucide-react'
import { THEME_KEY } from '@/lib/theme'

const themes = {
  auto: { label: 'Auto', icon: Monitor },
  light: { label: 'Light', icon: Sun },
  dark: { label: 'Dark', icon: Moon },
}
type Theme = keyof typeof themes

export function ThemeSelector() {
  const [theme, setTheme] = useState<Theme>('auto')
  const { label, icon: Icon } = themes[theme]

  function applyTheme(value: string | null) {
    const next = value === 'light' || value === 'dark' ? value : 'auto'
    const root = document.documentElement
    root.classList.toggle('light', next === 'light')
    root.classList.toggle('dark', next === 'dark')
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((tag) => {
      const dark = next === 'auto' ? tag.media.includes('dark') : next === 'dark'
      tag.content = dark ? 'black' : 'white'
    })
    setTheme(next)
  }

  useEffect(() => {
    try {
      applyTheme(localStorage.getItem(THEME_KEY))
    } catch {
      // The browser can block access to storage.
    }
    function syncTheme(event: StorageEvent) {
      if (event.key === THEME_KEY || event.key === null) applyTheme(event.newValue)
    }
    window.addEventListener('storage', syncTheme)
    return () => window.removeEventListener('storage', syncTheme)
  }, [])

  function selectTheme(value: Theme) {
    applyTheme(value)
    try {
      if (value === 'auto') localStorage.removeItem(THEME_KEY)
      else localStorage.setItem(THEME_KEY, value)
    } catch {
      // Keep the selection for this page even when it can't be saved.
    }
  }

  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={`Change theme, current theme: ${label}`}
        title="Change theme"
        className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-border px-3 text-sm font-medium transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring aria-expanded:bg-secondary lg:w-28"
      >
        <Icon className="size-4" aria-hidden="true" />
        <span className="hidden lg:inline">{label}</span>
        <ChevronDown className="size-3.5 text-foreground/60" aria-hidden="true" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={8} className="z-[80]">
          <Menu.Popup className="w-40 rounded-xl border border-border bg-popover p-1 text-sm text-popover-foreground shadow-lg outline-none">
            <Menu.RadioGroup value={theme} onValueChange={selectTheme} aria-label="Theme">
              {Object.entries(themes).map(([value, option]) => (
                <Menu.RadioItem
                  key={value}
                  value={value}
                  closeOnClick
                  className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 outline-none select-none data-checked:font-medium data-checked:text-primary data-highlighted:bg-secondary"
                >
                  <option.icon className="size-4" aria-hidden="true" />
                  {option.label}
                  <Menu.RadioItemIndicator className="ml-auto">
                    <Check className="size-4" aria-hidden="true" />
                  </Menu.RadioItemIndicator>
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
