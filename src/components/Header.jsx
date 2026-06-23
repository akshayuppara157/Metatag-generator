import React from 'react'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="brand-icon">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="28" height="28" rx="8" fill="url(#grad)" />
              <text x="5" y="20" fontSize="16" fill="white">&lt;/&gt;</text>
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#7c3aed"/>
                  <stop offset="1" stopColor="#06b6d4"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div>
            <h1 className="brand-name">MetaForge</h1>
            <p className="brand-tagline">SEO & Social Meta Tag Generator</p>
          </div>
        </div>
        <div className="header-badges">
          <span className="badge badge-seo">SEO</span>
          <span className="badge badge-og">Open Graph</span>
          <span className="badge badge-twitter">Twitter Cards</span>
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="badge badge-heroes"
            id="digital-heroes-btn"
          >
            ⚡ Built for Digital Heroes
          </a>
        </div>
      </div>
    </header>
  )
}
