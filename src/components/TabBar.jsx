import React from 'react'
import './TabBar.css'

const TABS = [
  { id: 'seo',     label: 'SEO',         icon: '🔍' },
  { id: 'og',      label: 'Open Graph',  icon: '🌐' },
  { id: 'twitter', label: 'Twitter Card',icon: '🐦' },
  { id: 'preview', label: 'Preview',     icon: '👁️' },
]

export default function TabBar({ activeTab, onTabChange }) {
  return (
    <div className="tabbar" role="tablist" aria-label="Tag categories">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          id={`tab-${tab.id}`}
          aria-selected={activeTab === tab.id}
          aria-controls={`panel-${tab.id}`}
          className={`tab-btn ${activeTab === tab.id ? 'tab-btn--active' : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          <span className="tab-icon">{tab.icon}</span>
          <span className="tab-label">{tab.label}</span>
          {activeTab === tab.id && <span className="tab-indicator" />}
        </button>
      ))}
    </div>
  )
}
