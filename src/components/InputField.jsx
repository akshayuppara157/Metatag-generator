import React from 'react'
import './InputField.css'

const CHAR_LIMITS = {
  title:          60,
  description:    160,
  keywords:       200,
  'og:title':     60,
  'og:description': 200,
  'twitter:title': 70,
  'twitter:description': 200,
}

export default function InputField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  hint,
  required = false,
  rows = 3,
}) {
  const limit = CHAR_LIMITS[id]
  const length = value?.length ?? 0
  const ratio = limit ? length / limit : null
  const statusClass = ratio === null ? '' : ratio > 1 ? 'over' : ratio > 0.85 ? 'warn' : ratio > 0 ? 'good' : ''

  return (
    <div className="input-field">
      <div className="input-field__header">
        <label htmlFor={id} className="input-field__label">
          {label}
          {required && <span className="input-field__required">*</span>}
        </label>
        {limit && (
          <span className={`char-counter char-counter--${statusClass}`}>
            {length}/{limit}
          </span>
        )}
      </div>

      {type === 'textarea' ? (
        <textarea
          id={id}
          className={`input-field__control input-field__textarea ${statusClass === 'over' ? 'input-field__control--error' : ''}`}
          value={value}
          onChange={(e) => onChange(id, e.target.value)}
          placeholder={placeholder}
          rows={rows}
          aria-describedby={hint ? `${id}-hint` : undefined}
        />
      ) : (
        <input
          id={id}
          type={type}
          className={`input-field__control ${statusClass === 'over' ? 'input-field__control--error' : ''}`}
          value={value}
          onChange={(e) => onChange(id, e.target.value)}
          placeholder={placeholder}
          aria-describedby={hint ? `${id}-hint` : undefined}
        />
      )}

      {hint && (
        <p id={`${id}-hint`} className="input-field__hint">{hint}</p>
      )}
    </div>
  )
}
