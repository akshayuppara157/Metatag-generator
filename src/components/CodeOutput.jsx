import React, { useState } from 'react'
import './CodeOutput.css'

function buildMetaTags(data) {
  const lines = []

  const add = (tag) => lines.push(tag)

  // Charset & viewport (always included)
  add(`<meta charset="UTF-8" />`)
  add(`<meta name="viewport" content="width=device-width, initial-scale=1.0" />`)

  // Basic SEO
  if (data.title)        add(`<title>${data.title}</title>`)
  if (data.description)  add(`<meta name="description" content="${data.description}" />`)
  if (data.keywords)     add(`<meta name="keywords" content="${data.keywords}" />`)
  if (data.author)       add(`<meta name="author" content="${data.author}" />`)
  if (data.robots)       add(`<meta name="robots" content="${data.robots}" />`)
  if (data.language)     add(`<meta name="language" content="${data.language}" />`)
  if (data.canonical)    add(`<link rel="canonical" href="${data.canonical}" />`)
  if (data['theme-color']) add(`<meta name="theme-color" content="${data['theme-color']}" />`)

  // Blank line separator
  const hasSeoContent = data.title || data.description || data.keywords
  const hasOgContent = data['og:title'] || data['og:description'] || data['og:url']
  if (hasSeoContent && hasOgContent) add(``)

  // Open Graph
  if (data['og:title'])       add(`<meta property="og:title" content="${data['og:title']}" />`)
  if (data['og:description']) add(`<meta property="og:description" content="${data['og:description']}" />`)
  if (data['og:url'])         add(`<meta property="og:url" content="${data['og:url']}" />`)
  if (data['og:image'])       add(`<meta property="og:image" content="${data['og:image']}" />`)
  if (data['og:type'])        add(`<meta property="og:type" content="${data['og:type']}" />`)
  if (data['og:site_name'])   add(`<meta property="og:site_name" content="${data['og:site_name']}" />`)
  if (data['og:locale'])      add(`<meta property="og:locale" content="${data['og:locale']}" />`)

  // Blank line separator
  const hasTwitterContent = data['twitter:title'] || data['twitter:card']
  if (hasOgContent && hasTwitterContent) add(``)

  // Twitter
  if (data['twitter:card'])        add(`<meta name="twitter:card" content="${data['twitter:card']}" />`)
  if (data['twitter:title'])       add(`<meta name="twitter:title" content="${data['twitter:title']}" />`)
  if (data['twitter:description']) add(`<meta name="twitter:description" content="${data['twitter:description']}" />`)
  if (data['twitter:image'])       add(`<meta name="twitter:image" content="${data['twitter:image']}" />`)
  if (data['twitter:site'])        add(`<meta name="twitter:site" content="${data['twitter:site']}" />`)
  if (data['twitter:creator'])     add(`<meta name="twitter:creator" content="${data['twitter:creator']}" />`)

  return lines.join('\n')
}

export default function CodeOutput({ data }) {
  const [copied, setCopied] = useState(false)
  const code = buildMetaTags(data)
  const lineCount = code.split('\n').filter(Boolean).length

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback
      const el = document.createElement('textarea')
      el.value = code
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="code-output">
      <div className="code-output__header">
        <div className="code-output__meta">
          <span className="code-output__title">Generated Tags</span>
          <span className="code-output__count">{lineCount} tag{lineCount !== 1 ? 's' : ''}</span>
        </div>
        <button
          id="copy-tags-btn"
          className={`copy-btn ${copied ? 'copy-btn--success' : ''}`}
          onClick={handleCopy}
          aria-label="Copy meta tags to clipboard"
        >
          {copied ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="code-output__pre">
        <code className="code-output__code">{code || '<!-- Fill in the form fields to generate tags -->'}</code>
      </pre>
    </div>
  )
}
