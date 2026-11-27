import { useState, useRef, useEffect } from 'react'
import Seo from '../components/Seo.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import Icon from '../components/Icon.jsx'
import { useI18n } from '../i18n/index.jsx'
import { LANGUAGES } from '../config/site.js'
import { releaseGenres } from '../data/releases.js'
import { breadcrumbSchema } from '../utils/schema.js'
import { submitForm } from '../utils/submitForm.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const EMPTY = {
  artistName: '', legalName: '', email: '', country: '', language: '', role: '',
  genre: '', catalogSize: '', monthlyListeners: '', currentDistributor: '', transferring: 'no',
  spotify: '', appleMusic: '', youtube: '', soundcloud: '', social: '', message: '', consent: false,
}

export default function Apply() {
  const { t, tArr, lang } = useI18n()
  const f = (k) => t(`apply.form.${k}`)
  const [data, setData] = useState(EMPTY)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'error'
  const formRef = useRef(null)
  const successRef = useRef(null)

  const roles = tArr('apply.roles')

  function update(e) {
    const { name, value, type, checked } = e.target
    setData((d) => ({ ...d, [name]: type === 'checkbox' ? checked : value }))
    // Clear a field's error as soon as the visitor starts fixing it.
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev))
  }

  function validate() {
    const next = {}
    if (!data.artistName.trim()) next.artistName = f('required')
    if (!data.email.trim()) next.email = f('required')
    else if (!EMAIL_RE.test(data.email.trim())) next.email = f('invalidEmail')
    if (!data.consent) next.consent = f('required')
    return next
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (status === 'sending') return // ignore double submits
    const next = validate()
    setErrors(next)
    const firstInvalid = Object.keys(next)[0]
    if (firstInvalid) {
      formRef.current?.elements[firstInvalid]?.focus()
      return
    }
    setStatus('sending')
    try {
      await submitForm('apply', data)
      setStatus('idle')
      setSubmitted(true)
    } catch {
      // Keep everything the visitor typed so they can simply try again.
      setStatus('error')
    }
  }

  // Move focus (and the viewport) to the confirmation once it replaces the form.
  useEffect(() => {
    if (submitted) successRef.current?.focus()
  }, [submitted])

  return (
    <>
      <Seo
        slug="apply"
        title={t('seo.apply.title')}
        description={t('seo.apply.description')}
        jsonLd={breadcrumbSchema([{ name: t('nav.apply'), slug: 'apply' }], lang, t('common.breadcrumbHome'))}
      />

      <section className="page-hero bg-grid">
        <div className="container page-hero__inner">
          <Breadcrumb items={[{ label: t('nav.apply') }]} />
          <span className="eyebrow">{t('apply.hero.eyebrow')}</span>
          <h1>{t('apply.hero.title')}</h1>
          <p>{t('apply.hero.subtitle')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 880 }}>
          {submitted ? (
            <div className="form-success" ref={successRef} tabIndex={-1} role="status">
              <span className="card__icon" style={{ margin: '0 auto 14px' }}><Icon name="check" size={22} /></span>
              <h3>{t('apply.success.title')}</h3>
              <p className="muted">{t('apply.success.text')}</p>
              <button type="button" className="btn btn--ghost" onClick={() => { setSubmitted(false); setData(EMPTY) }}>{t('apply.success.again')}</button>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit} noValidate ref={formRef}>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="artistName">{f('artistName')} <span className="req">*</span></label>
                  <input className="input" id="artistName" name="artistName" value={data.artistName} onChange={update} required autoComplete="organization" aria-invalid={!!errors.artistName} aria-describedby={errors.artistName ? 'artistName-error' : undefined} />
                  {errors.artistName && <span className="field__error" id="artistName-error">{errors.artistName}</span>}
                </div>
                <div className="field">
                  <label htmlFor="legalName">{f('legalName')} <span className="opt">{f('optional')}</span></label>
                  <input className="input" id="legalName" name="legalName" value={data.legalName} onChange={update} />
                </div>
                <div className="field">
                  <label htmlFor="email">{f('email')} <span className="req">*</span></label>
                  <input className="input" type="email" id="email" name="email" value={data.email} onChange={update} required autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />
                  {errors.email && <span className="field__error" id="email-error">{errors.email}</span>}
                </div>
                <div className="field">
                  <label htmlFor="country">{f('country')}</label>
                  <input className="input" id="country" name="country" value={data.country} onChange={update} />
                </div>
                <div className="field">
                  <label htmlFor="language">{f('language')}</label>
                  <select className="select" id="language" name="language" value={data.language} onChange={update}>
                    <option value="">—</option>
                    {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.native}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="role">{f('role')}</label>
                  <select className="select" id="role" name="role" value={data.role} onChange={update}>
                    <option value="">{f('selectRole')}</option>
                    {roles.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="genre">{f('genre')}</label>
                  <select className="select" id="genre" name="genre" value={data.genre} onChange={update}>
                    <option value="">{f('selectGenre')}</option>
                    {releaseGenres.map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="catalogSize">{f('catalogSize')}</label>
                  <input className="input" id="catalogSize" name="catalogSize" value={data.catalogSize} onChange={update} placeholder="e.g. 25 releases" />
                </div>
                <div className="field">
                  <label htmlFor="monthlyListeners">{f('monthlyListeners')}</label>
                  <input className="input" id="monthlyListeners" name="monthlyListeners" value={data.monthlyListeners} onChange={update} />
                </div>
                <div className="field">
                  <label htmlFor="currentDistributor">{f('currentDistributor')}</label>
                  <input className="input" id="currentDistributor" name="currentDistributor" value={data.currentDistributor} onChange={update} />
                </div>
                <div className="field field--full" role="radiogroup" aria-labelledby="transferring-label">
                  <span className="field__label" id="transferring-label">{f('transferring')}</span>
                  <div className="flex gap-16">
                    <label className="checkbox" style={{ alignItems: 'center' }}>
                      <input type="radio" name="transferring" value="yes" checked={data.transferring === 'yes'} onChange={update} /> {f('yes')}
                    </label>
                    <label className="checkbox" style={{ alignItems: 'center' }}>
                      <input type="radio" name="transferring" value="no" checked={data.transferring === 'no'} onChange={update} /> {f('no')}
                    </label>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="spotify">{f('spotify')}</label>
                  <input className="input" id="spotify" name="spotify" value={data.spotify} onChange={update} placeholder="https://" />
                </div>
                <div className="field">
                  <label htmlFor="appleMusic">{f('appleMusic')}</label>
                  <input className="input" id="appleMusic" name="appleMusic" value={data.appleMusic} onChange={update} placeholder="https://" />
                </div>
                <div className="field">
                  <label htmlFor="youtube">{f('youtube')}</label>
                  <input className="input" id="youtube" name="youtube" value={data.youtube} onChange={update} placeholder="https://" />
                </div>
                <div className="field">
                  <label htmlFor="soundcloud">{f('soundcloud')}</label>
                  <input className="input" id="soundcloud" name="soundcloud" value={data.soundcloud} onChange={update} placeholder="https://" />
                </div>
                <div className="field field--full">
                  <label htmlFor="social">{f('social')}</label>
                  <input className="input" id="social" name="social" value={data.social} onChange={update} placeholder="https://" />
                </div>
                <div className="field field--full">
                  <label htmlFor="message">{f('message')}</label>
                  <textarea className="textarea" id="message" name="message" value={data.message} onChange={update} placeholder={f('placeholderMessage')} />
                </div>
              </div>

              <div className="form__consent">
                <label className="checkbox">
                  <input type="checkbox" name="consent" checked={data.consent} onChange={update} required aria-invalid={!!errors.consent} aria-describedby={errors.consent ? 'consent-error' : undefined} />
                  <span>{f('consent')} <span className="req">*</span></span>
                </label>
                {errors.consent && <span className="field__error" id="consent-error">{errors.consent}</span>}
              </div>

              {status === 'error' && <p className="form__error" role="alert">{t('common.formError')}</p>}

              <button type="submit" className="btn btn--primary" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                {status === 'sending' ? t('common.sending') : f('submit')} <Icon name="arrow" size={18} />
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
