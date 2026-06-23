import React from 'react'
import InputField from './InputField'
import './Form.css'

const OG_TYPES = ['website', 'article', 'book', 'profile', 'music.song', 'video.movie']

export default function OpenGraphForm({ data, onChange }) {
  return (
    <div className="form-panel fade-in-up" role="tabpanel" id="panel-og" aria-labelledby="tab-og">
      <div className="form-section">
        <div className="form-section__title">
          <span className="form-section__icon">🌐</span>
          Open Graph Tags
        </div>
        <div className="form-hint-banner">
          Open Graph tags control how your page appears when shared on <strong>Facebook</strong>, <strong>LinkedIn</strong>, <strong>WhatsApp</strong>, and other social platforms.
        </div>
        <div className="form-grid">
          <InputField
            id="og:title"
            label="OG Title"
            value={data['og:title']}
            onChange={onChange}
            placeholder="Your compelling page title for social sharing"
            hint="Recommended: under 60 characters. Defaults to page title if empty."
          />
          <InputField
            id="og:description"
            label="OG Description"
            type="textarea"
            value={data['og:description']}
            onChange={onChange}
            placeholder="A description that encourages people to click your shared link..."
            hint="Recommended: 100–200 characters."
          />
          <InputField
            id="og:url"
            label="OG URL"
            type="url"
            value={data['og:url']}
            onChange={onChange}
            placeholder="https://example.com/your-page"
          />
          <InputField
            id="og:image"
            label="OG Image URL"
            type="url"
            value={data['og:image']}
            onChange={onChange}
            placeholder="https://example.com/social-preview.png"
            hint="Recommended size: 1200×630px (1.91:1 ratio). Min 600×315px."
          />
          <InputField
            id="og:site_name"
            label="Site Name"
            value={data['og:site_name']}
            onChange={onChange}
            placeholder="My Brand Name"
          />
          <div className="form-select-group">
            <label htmlFor="og:type" className="form-select-label">Content Type</label>
            <select
              id="og:type"
              className="form-select"
              value={data['og:type']}
              onChange={(e) => onChange('og:type', e.target.value)}
            >
              {OG_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <InputField
            id="og:locale"
            label="Locale"
            value={data['og:locale']}
            onChange={onChange}
            placeholder="en_US"
            hint="Format: language_TERRITORY (e.g., en_US, fr_FR)"
          />
        </div>
      </div>
    </div>
  )
}
