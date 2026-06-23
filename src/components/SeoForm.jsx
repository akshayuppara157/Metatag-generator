import React from 'react'
import InputField from './InputField'
import './Form.css'

export default function SeoForm({ data, onChange }) {
  return (
    <div className="form-panel fade-in-up" role="tabpanel" id="panel-seo" aria-labelledby="tab-seo">
      <div className="form-section">
        <div className="form-section__title">
          <span className="form-section__icon">📄</span>
          Basic Page Info
        </div>
        <div className="form-grid">
          <InputField
            id="title"
            label="Page Title"
            value={data.title}
            onChange={onChange}
            placeholder="My Awesome Page — Brand Name"
            hint="Recommended: 50–60 characters. Appears in browser tab and Google results."
            required
          />
          <InputField
            id="description"
            label="Meta Description"
            type="textarea"
            value={data.description}
            onChange={onChange}
            placeholder="A compelling description of your page content that entices users to click..."
            hint="Recommended: 120–160 characters. Shown in Google search snippets."
            required
          />
          <InputField
            id="keywords"
            label="Keywords"
            value={data.keywords}
            onChange={onChange}
            placeholder="react, seo, web development, meta tags"
            hint="Comma-separated. Largely ignored by modern search engines but can still be useful."
          />
          <InputField
            id="author"
            label="Author"
            value={data.author}
            onChange={onChange}
            placeholder="Your Name or Company"
          />
        </div>
      </div>

      <div className="form-section">
        <div className="form-section__title">
          <span className="form-section__icon">⚙️</span>
          Technical SEO
        </div>
        <div className="form-grid">
          <InputField
            id="canonical"
            label="Canonical URL"
            type="url"
            value={data.canonical}
            onChange={onChange}
            placeholder="https://example.com/your-page"
            hint="Prevents duplicate content issues. Set this to the preferred URL of the page."
          />
          <div className="form-select-group">
            <label htmlFor="robots" className="form-select-label">Robots Directive</label>
            <select
              id="robots"
              className="form-select"
              value={data.robots}
              onChange={(e) => onChange('robots', e.target.value)}
            >
              <option value="index, follow">index, follow (default)</option>
              <option value="noindex, follow">noindex, follow</option>
              <option value="index, nofollow">index, nofollow</option>
              <option value="noindex, nofollow">noindex, nofollow</option>
            </select>
          </div>
          <div className="form-select-group">
            <label htmlFor="language" className="form-select-label">Content Language</label>
            <select
              id="language"
              className="form-select"
              value={data.language}
              onChange={(e) => onChange('language', e.target.value)}
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
              <option value="pt">Portuguese</option>
              <option value="ja">Japanese</option>
              <option value="zh">Chinese</option>
              <option value="ar">Arabic</option>
              <option value="hi">Hindi</option>
            </select>
          </div>
          <InputField
            id="theme-color"
            label="Theme Color"
            type="color"
            value={data['theme-color']}
            onChange={onChange}
            hint="Browser UI accent color (mobile browsers, PWAs)."
          />
        </div>
      </div>
    </div>
  )
}
