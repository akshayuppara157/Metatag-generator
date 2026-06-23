import React, { useState } from 'react'
import Header from './components/Header'
import TabBar from './components/TabBar'
import SeoForm from './components/SeoForm'
import OpenGraphForm from './components/OpenGraphForm'
import TwitterForm from './components/TwitterForm'
import CodeOutput from './components/CodeOutput'
import SocialPreview from './components/SocialPreview'
import './App.css'

const DEFAULT_DATA = {
  // SEO
  title: '',
  description: '',
  keywords: '',
  author: '',
  robots: 'index, follow',
  canonical: '',
  language: 'en',
  'theme-color': '#7c3aed',

  // Open Graph
  'og:title': '',
  'og:description': '',
  'og:url': '',
  'og:image': '',
  'og:type': 'website',
  'og:site_name': '',
  'og:locale': 'en_US',

  // Twitter
  'twitter:card': 'summary_large_image',
  'twitter:title': '',
  'twitter:description': '',
  'twitter:image': '',
  'twitter:site': '',
  'twitter:creator': '',
}

export default function App() {
  const [activeTab, setActiveTab] = useState('seo')
  const [data, setData] = useState(DEFAULT_DATA)

  const handleChange = (field, value) => {
    setData(prev => ({ ...prev, [field]: value }))
  }

  const handleReset = () => {
    if (window.confirm('Reset all fields to defaults?')) {
      setData(DEFAULT_DATA)
    }
  }

  return (
    <div className="app">
      <Header />

      <main className="app-main">
        {/* Left column — Forms */}
        <section className="app-left">
          <div className="app-left__controls">
            <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
            <button id="reset-btn" className="btn-ghost" onClick={handleReset} title="Reset all fields">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="1 4 1 10 7 10" />
                <path d="M3.51 15a9 9 0 1 0 .49-4.95" />
              </svg>
              Reset
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'seo'     && <SeoForm data={data} onChange={handleChange} />}
            {activeTab === 'og'      && <OpenGraphForm data={data} onChange={handleChange} />}
            {activeTab === 'twitter' && <TwitterForm data={data} onChange={handleChange} />}
            {activeTab === 'preview' && <SocialPreview data={data} />}
          </div>
        </section>

        {/* Right column — Code output (always visible) */}
        <aside className="app-right">
          <div className="app-right__sticky">
            <CodeOutput data={data} />
            <div className="app-tips glass-card">
              <div className="app-tips__title">
                <span>💡</span> Quick Tips
              </div>
              <ul className="app-tips__list">
                <li>Keep your <strong>title</strong> under 60 chars for Google</li>
                <li>Meta <strong>descriptions</strong> should be 120–160 chars</li>
                <li>Use a <strong>1200×630px</strong> image for OG/Twitter</li>
                <li>Set <strong>canonical URL</strong> to avoid duplicate content</li>
                <li>Twitter tags override OG tags on X (Twitter)</li>
              </ul>
            </div>
          </div>
        </aside>
      </main>

      <footer className="app-footer">
        <p>Built with <span style={{color:'#ef4444'}}>♥</span> using React + Vite &mdash; MetaForge &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}
