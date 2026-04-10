import { useState } from 'react'
import { Share2, Linkedin, Twitter, MessageSquare, Link2, CheckCheck } from 'lucide-react'

interface SocialShareProps {
  title: string
  url?: string
}

export default function SocialShare({ title, url }: SocialShareProps) {
  const [copied, setCopied] = useState(false)
  const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '')

  const copy = async () => {
    await navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const encoded = encodeURIComponent(shareUrl)
  const text    = encodeURIComponent(`${title} | CITAACC AI Insights`)

  const links = [
    {
      label: 'Share on LinkedIn',
      href:  `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`,
      icon:  Linkedin,
      color: '#0a66c2',
    },
    {
      label: 'Share on Twitter',
      href:  `https://twitter.com/intent/tweet?url=${encoded}&text=${text}`,
      icon:  Twitter,
      color: '#1d9bf0',
    },
    {
      label: 'Share on WhatsApp',
      href:  `https://wa.me/?text=${text}%20${encoded}`,
      icon:  MessageSquare,
      color: '#25d366',
    },
  ]

  return (
    <div className="flex items-center gap-3 flex-wrap" aria-label="Share article">
      <div className="flex items-center gap-1.5 text-steel-500 dark:text-steel-400">
        <Share2 className="w-4 h-4" />
        <span className="text-sm font-medium">Share</span>
      </div>
      {links.map(l => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={l.label}
          className="w-9 h-9 rounded-full flex items-center justify-center border border-steel-200 dark:border-white/12 text-steel-500 dark:text-steel-400 hover:text-white hover:border-transparent transition-all"
          style={{ ['--hover-bg' as string]: l.color }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = l.color)}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = '')}
        >
          <l.icon className="w-4 h-4" />
        </a>
      ))}
      <button
        id="share-copy-link-btn"
        onClick={copy}
        aria-label="Copy link"
        className="w-9 h-9 rounded-full flex items-center justify-center border border-steel-200 dark:border-white/12 text-steel-500 dark:text-steel-400 hover:border-gold-500 hover:text-gold-500 transition-all"
      >
        {copied ? <CheckCheck className="w-4 h-4 text-teal-500" /> : <Link2 className="w-4 h-4" />}
      </button>
    </div>
  )
}
