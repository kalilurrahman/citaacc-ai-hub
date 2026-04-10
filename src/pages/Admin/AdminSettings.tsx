import { useState } from 'react'
import SEO from '../../components/SEO'
import { Save, CheckCircle, Key, Github, RefreshCw, Globe } from 'lucide-react'

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    siteName: 'CITAACC AI Insights',
    heroTagline: 'Where CIT Engineers Explore Artificial Intelligence',
    maysonApiKey: '',
    githubToken: '',
    githubRepo: 'citaacc/ai-insights',
    unsplashKey: '',
  })
  const [saved, setSaved] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <>
      <SEO title="Settings — Admin" />
      <div className="p-8 max-w-2xl">
        <div className="mb-8">
          <h1 className="font-bold text-navy-900 dark:text-white text-2xl">Settings</h1>
          <p className="text-steel-500 text-sm mt-1">Site configuration, API keys, and integrations.</p>
        </div>

        <form onSubmit={handleSave} className="space-y-6" id="admin-settings-form">
          {/* Site */}
          <div className="card p-6 bg-white dark:bg-navy-900">
            <div className="flex items-center gap-2 mb-5">
              <Globe className="w-4 h-4 text-gold-500" />
              <h2 className="font-bold text-navy-900 dark:text-white">Site Identity</h2>
            </div>
            <div className="space-y-4">
              <SettingField
                label="Site Name"
                id="setting-site-name"
                value={settings.siteName}
                onChange={v => setSettings(s => ({ ...s, siteName: v }))}
              />
              <SettingField
                label="Hero Tagline"
                id="setting-hero-tagline"
                value={settings.heroTagline}
                onChange={v => setSettings(s => ({ ...s, heroTagline: v }))}
              />
            </div>
          </div>

          {/* Mayson */}
          <div className="card p-6 bg-white dark:bg-navy-900">
            <div className="flex items-center gap-2 mb-5">
              <Key className="w-4 h-4 text-teal-500" />
              <h2 className="font-bold text-navy-900 dark:text-white">Mayson.dev Integration</h2>
            </div>
            <SettingField
              label="Mayson API Key"
              id="setting-mayson-key"
              value={settings.maysonApiKey}
              placeholder="ma_live_xxxxxxxxxx"
              type="password"
              onChange={v => setSettings(s => ({ ...s, maysonApiKey: v }))}
            />
            <p className="text-xs text-steel-400 mt-2">Used for article import/sync with Mayson.dev CMS. Leave empty to disable.</p>
          </div>

          {/* GitHub */}
          <div className="card p-6 bg-white dark:bg-navy-900">
            <div className="flex items-center gap-2 mb-5">
              <Github className="w-4 h-4 text-steel-600 dark:text-steel-300" />
              <h2 className="font-bold text-navy-900 dark:text-white">GitHub Sync</h2>
            </div>
            <div className="space-y-4">
              <SettingField
                label="Repository (org/repo)"
                id="setting-github-repo"
                value={settings.githubRepo}
                onChange={v => setSettings(s => ({ ...s, githubRepo: v }))}
              />
              <SettingField
                label="GitHub Personal Access Token"
                id="setting-github-token"
                value={settings.githubToken}
                placeholder="ghp_xxxxxxxxxx"
                type="password"
                onChange={v => setSettings(s => ({ ...s, githubToken: v }))}
              />
            </div>
            <div className="mt-4">
              <button type="button" id="admin-github-sync-btn" className="btn btn-secondary text-sm px-4 py-2">
                <RefreshCw className="w-3.5 h-3.5" /> Sync Now
              </button>
            </div>
          </div>

          {/* Unsplash */}
          <div className="card p-6 bg-white dark:bg-navy-900">
            <div className="flex items-center gap-2 mb-5">
              <Key className="w-4 h-4 text-navy-500" />
              <h2 className="font-bold text-navy-900 dark:text-white">Unsplash API</h2>
            </div>
            <SettingField
              label="Unsplash Access Key"
              id="setting-unsplash-key"
              value={settings.unsplashKey}
              placeholder="xxxxxxxxxxxxxxxxxxxxxxxx"
              type="password"
              onChange={v => setSettings(s => ({ ...s, unsplashKey: v }))}
            />
            <p className="text-xs text-steel-400 mt-2">Powers the hero image auto-suggest in the article editor.</p>
          </div>

          <button type="submit" id="admin-settings-save" className="btn btn-primary px-6 py-3 rounded-xl">
            {saved ? (
              <span className="flex items-center gap-2 text-green-900"><CheckCircle className="w-4 h-4" /> Saved!</span>
            ) : (
              <span className="flex items-center gap-2"><Save className="w-4 h-4" /> Save Settings</span>
            )}
          </button>
        </form>
      </div>
    </>
  )
}

function SettingField({ label, id, value, onChange, placeholder, type = 'text' }: {
  label: string; id: string; value: string; onChange: (v: string) => void
  placeholder?: string; type?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-steel-600 dark:text-steel-300 mb-1.5">{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 rounded-xl border border-steel-200 dark:border-white/12 bg-steel-50 dark:bg-white/04 text-sm text-navy-900 dark:text-white placeholder-steel-400 focus:outline-none focus:border-gold-500 transition-colors"
      />
    </div>
  )
}
