import React from 'react'
import './SocialPreview.css'

function GooglePreview({ title, description, url }) {
  const displayUrl = url || 'https://example.com/your-page'
  const displayTitle = title || 'Your Page Title'
  const displayDesc = description || 'Your meta description will appear here. Make it compelling and informative to encourage clicks from search results.'

  return (
    <div className="preview-card">
      <div className="preview-card__badge preview-card__badge--google">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="#4285F4"/>
          <path d="M17.6 12.2c0-.4 0-.7-.1-1H12v1.9h3.1c-.1.7-.5 1.3-1.1 1.7v1.4h1.8c1.1-.9 1.8-2.4 1.8-4z" fill="#fff"/>
          <path d="M12 18c1.6 0 2.9-.5 3.8-1.4l-1.8-1.4c-.5.4-1.2.6-2 .6-1.5 0-2.8-1-3.3-2.4H6.8v1.5C7.7 16.9 9.7 18 12 18z" fill="#fff"/>
          <path d="M8.7 13.4c-.1-.4-.2-.7-.2-1.1s.1-.8.2-1.1V9.7H6.8C6.3 10.6 6 11.8 6 13s.3 2.4.8 3.3l1.9-1.9z" fill="#fff"/>
          <path d="M12 8.2c.9 0 1.7.3 2.3.9l1.7-1.7C14.9 6.4 13.6 6 12 6 9.7 6 7.7 7.1 6.8 8.8l1.9 1.9C9.2 9.2 10.5 8.2 12 8.2z" fill="#fff"/>
        </svg>
        Google Search Preview
      </div>
      <div className="preview-card__body preview-card__body--google">
        <div className="google-url">{displayUrl}</div>
        <div className="google-title">{displayTitle}</div>
        <div className="google-desc">{displayDesc}</div>
      </div>
    </div>
  )
}

function FacebookPreview({ title, description, image, siteName, url }) {
  const displayTitle = title || 'Your Open Graph Title'
  const displayDesc = description || 'Your Open Graph description will appear here.'
  const displaySite = siteName || (url ? new URL(url.startsWith('http') ? url : `https://${url}`).hostname : 'example.com')

  return (
    <div className="preview-card">
      <div className="preview-card__badge preview-card__badge--facebook">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#1877F2">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
        Facebook / LinkedIn Preview
      </div>
      <div className="preview-card__body preview-card__body--facebook">
        {image ? (
          <div className="facebook-image">
            <img src={image} alt="OG preview" onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='flex' }} />
            <div className="facebook-image-placeholder" style={{display:'none'}}>
              <span>🖼️</span>
              <p>Image preview</p>
            </div>
          </div>
        ) : (
          <div className="facebook-image facebook-image--empty">
            <span>🖼️</span>
            <p>Add an og:image URL to see preview</p>
          </div>
        )}
        <div className="facebook-meta">
          <div className="facebook-site">{displaySite.toUpperCase()}</div>
          <div className="facebook-title">{displayTitle}</div>
          <div className="facebook-desc">{displayDesc}</div>
        </div>
      </div>
    </div>
  )
}

function TwitterPreview({ title, description, image, card, site }) {
  const displayTitle = title || 'Your Twitter Card Title'
  const displayDesc = description || 'Your Twitter card description appears here.'
  const isLarge = card === 'summary_large_image'

  return (
    <div className="preview-card">
      <div className="preview-card__badge preview-card__badge--twitter">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#1DA1F2">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
        X (Twitter) Card Preview
      </div>
      <div className={`preview-card__body preview-card__body--twitter ${isLarge ? 'preview-card__body--twitter-large' : ''}`}>
        {isLarge ? (
          <>
            {image ? (
              <div className="twitter-image twitter-image--large">
                <img src={image} alt="Twitter preview" onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='flex' }} />
                <div className="twitter-image-placeholder" style={{display:'none'}}><span>🖼️</span></div>
              </div>
            ) : (
              <div className="twitter-image twitter-image--large twitter-image--empty"><span>🖼️</span><p>Add twitter:image URL</p></div>
            )}
            <div className="twitter-meta twitter-meta--large">
              <div className="twitter-title">{displayTitle}</div>
              <div className="twitter-desc">{displayDesc}</div>
              {site && <div className="twitter-site">{site}</div>}
            </div>
          </>
        ) : (
          <div className="twitter-summary">
            {image ? (
              <div className="twitter-image twitter-image--small">
                <img src={image} alt="Twitter preview" onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='flex' }} />
                <div style={{display:'none'}}><span>🖼️</span></div>
              </div>
            ) : (
              <div className="twitter-image twitter-image--small twitter-image--empty"><span>🖼️</span></div>
            )}
            <div className="twitter-meta">
              <div className="twitter-title">{displayTitle}</div>
              <div className="twitter-desc">{displayDesc}</div>
              {site && <div className="twitter-site">{site}</div>}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function SocialPreview({ data }) {
  return (
    <div className="social-preview fade-in-up" role="tabpanel" id="panel-preview" aria-labelledby="tab-preview">
      <div className="social-preview__intro">
        <span className="social-preview__intro-icon">👁️</span>
        <div>
          <div className="social-preview__intro-title">Live Social Previews</div>
          <div className="social-preview__intro-sub">See exactly how your page will appear when shared across platforms.</div>
        </div>
      </div>
      <div className="preview-grid">
        <GooglePreview
          title={data.title}
          description={data.description}
          url={data.canonical}
        />
        <FacebookPreview
          title={data['og:title'] || data.title}
          description={data['og:description'] || data.description}
          image={data['og:image']}
          siteName={data['og:site_name']}
          url={data['og:url'] || data.canonical}
        />
        <TwitterPreview
          title={data['twitter:title'] || data['og:title'] || data.title}
          description={data['twitter:description'] || data['og:description'] || data.description}
          image={data['twitter:image'] || data['og:image']}
          card={data['twitter:card']}
          site={data['twitter:site']}
        />
      </div>
    </div>
  )
}
