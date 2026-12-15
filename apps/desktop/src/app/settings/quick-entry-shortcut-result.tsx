import { useEffect, useState } from 'react'
import { Link } from 'react-router'

import { readQuickEntrySettings } from '@/store/quick-entry'

import { SETTINGS_ROUTE } from '../routes'

import { SettingsCard } from './settings-card'
import { manifestView, SETTING_IDS } from './settings-manifest'
import { settingsSearchTargetQuery } from './settings-search'

/** Discover the configured shortcut without registering or editing it here. */
export function QuickEntryShortcutResult({ label }: { label: string }) {
  const [shortcut, setShortcut] = useState<string>()

  useEffect(() => {
    let current = true

    void readQuickEntrySettings().then(settings => {
      if (current) {
        setShortcut(settings?.shortcut)
      }
    })

    return () => {
      current = false
    }
  }, [])

  const query = settingsSearchTargetQuery({
    setting: SETTING_IDS.advanced.quickEntryShortcut,
    subpage: 'desktop',
    view: manifestView('advanced')
  })

  return (
    <SettingsCard>
      <Link
        className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-sm hover:bg-accent/50"
        to={`${SETTINGS_ROUTE}?${query}`}
      >
        <span>{label}</span>
        {shortcut && <kbd className="text-xs text-muted-foreground">{shortcut}</kbd>}
      </Link>
    </SettingsCard>
  )
}
