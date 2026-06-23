import React from 'react'
import InputField from './InputField'
import './Form.css'

export default function TwitterForm({ data, onChange }) {
  return (
    <div className="form-panel fade-in-up" role="tabpanel" id="panel-twitter" aria-labelledby="tab-twitter">
      <div className="form-section">
        <div className="form-section__title">
          <span className="form-section__icon">🐦</span>
          Twitter Card Tags
        </div>
        <div className="form-hint-banner">
          Twitter Card tags control how your page looks when shared on <strong>X (Twitter)</strong>. These override Open Graph tags on Twitter.
        </div>
        <div className="form-grid">
          <div className="form-select-group">
            <label htmlFor="twitter:card" className="form-select-label">Card Type</label>
            <select
              id="twitter:card"
              className="form-select"
              value={data['twitter:card']}
              onChange={(e) => onChange('twitter:card', e.target.value)}
            >
              <option value="summary">Summary — small thumbnail</option>
              <option value="summary_large_image">Summary Large Image — full-width image</option>
              <option value="app">App — for mobile apps</option>
              <option value="player">Player — for video/audio</option>
            </select>
          </div>
          <InputField
            id="twitter:title"
            label="Twitter Title"
            value={data['twitter:title']}
            onChange={onChange}
            placeholder="Your page title for Twitter"
            hint="Max 70 characters."
          />
          <InputField
            id="twitter:description"
            label="Twitter Description"
            type="textarea"
            value={data['twitter:description']}
            onChange={onChange}
            placeholder="Description shown on the Twitter card..."
            hint="Recommended: 100–200 characters."
          />
          <InputField
            id="twitter:image"
            label="Twitter Image URL"
            type="url"
            value={data['twitter:image']}
            onChange={onChange}
            placeholder="https://example.com/twitter-card.png"
            hint="Recommended: 1200×628px for large image; 144×144px for summary."
          />
          <InputField
            id="twitter:site"
            label="Twitter Site Handle"
            value={data['twitter:site']}
            onChange={onChange}
            placeholder="@yourbrand"
            hint="The @username of the website's Twitter account."
          />
          <InputField
            id="twitter:creator"
            label="Content Creator Handle"
            value={data['twitter:creator']}
            onChange={onChange}
            placeholder="@authorhandle"
            hint="The @username of the content creator."
          />
        </div>
      </div>
    </div>
  )
}
