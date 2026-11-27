import { useState, useRef, useEffect } from 'react'
import Seo from '../components/Seo.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import LocalLink from '../components/LocalLink.jsx'
import Icon from '../components/Icon.jsx'
import { useI18n } from '../i18n/index.jsx'
import { CONTACT } from '../config/site.js'
import { breadcrumbSchema } from '../utils/schema.js'
import { submitForm } from '../utils/submitForm.js'

export default function Contact() {
  const { t, tArr, lang } = useI18n()
  const c = (k) => t(`contact.form.${k}`)
  const topics = tArr('contact.topics')
  const [data, setData] = useState({ name: '', email: '', topic: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'error'
  const successRef = useRef(null)

  useEffect(() => {
    if (sent) successRef.current?.focus()
  }, [sent])

  function update(e) {
    const { name, value } = e.target
    setData((d) => ({ ...d, [name]: value }))
  }
  async function onSubmit(e) {
    e.preventDefault()
    if (status === 'sending') return // ignore double submits
    setStatus('sending')
    try {
      await submitForm('contact', data)
      setStatus('idle')
      setSent(true)
    } catch {
      // Keep everything the visitor typed so they can simply try again.
      setStatus('error')
    }
  }

  const channels = [
    { key: 'general', email: CONTACT.general },
    { key: 'artists', email: CONTACT.artists },
    { key: 'labels', email: CONTACT.labels },
    { key: 'rights', email: CONTACT.rights },
    { key: 'press', email: CONTACT.press },
  ]

  return (
    <>
      <Seo
        slug="contact"
        title={t('seo.contact.title')}
        description={t('seo.contact.description')}
        jsonLd={breadcrumbSchema([{ name: t('nav.contact'), slug: 'contact' }], lang, t('common.breadcrumbHome'))}
      />

      <section className="page-hero bg-grid">
        <div className="container page-hero__inner">
          <Breadcrumb items={[{ label: t('nav.contact') }]} />
          <span className="eyebrow">{t('contact.hero.eyebrow')}</span>
          <h1>{t('contact.hero.title')}</h1>
          <p>{t('contact.hero.subtitle')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split" style={{ alignItems: 'start' }}>
            <div>
              {sent ? (
                <div className="form-success" ref={successRef} tabIndex={-1} role="status">
                  <span className="card__icon" style={{ margin: '0 auto 14px' }}><Icon name="check" size={22} /></span>
                  <h3>{t('apply.success.title')}</h3>
                  <p className="muted mb-0">{t('contact.success')}</p>
                </div>
              ) : (
                <form className="form" onSubmit={onSubmit}>
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="name">{c('name')} <span className="req">*</span></label>
                      <input className="input" id="name" name="name" value={data.name} onChange={update} required autoComplete="name" />
                    </div>
                    <div className="field">
                      <label htmlFor="email">{c('email')} <span className="req">*</span></label>
                      <input className="input" type="email" id="email" name="email" value={data.email} onChange={update} required autoComplete="email" />
                    </div>
                    <div className="field">
                      <label htmlFor="topic">{c('topic')}</label>
                      <select className="select" id="topic" name="topic" value={data.topic} onChange={update}>
                        <option value="">—</option>
                        {topics.map((tp) => <option key={tp} value={tp}>{tp}</option>)}
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="subject">{c('subject')}</label>
                      <input className="input" id="subject" name="subject" value={data.subject} onChange={update} />
                    </div>
                    <div className="field field--full">
                      <label htmlFor="message">{c('message')} <span className="req">*</span></label>
                      <textarea className="textarea" id="message" name="message" value={data.message} onChange={update} placeholder={c('placeholderMessage')} required />
                    </div>
                  </div>
                  {status === 'error' && <p className="form__error" role="alert">{t('common.formError')}</p>}
                  <button type="submit" className="btn btn--primary" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                    {status === 'sending' ? t('common.sending') : c('submit')} <Icon name="arrow" size={18} />
                  </button>
                </form>
              )}
            </div>

            <aside className="grid" style={{ gap: 16 }}>
              <div className="card">
                <h3 style={{ fontSize: '1.1rem' }}>{t('contact.channels.title')}</h3>
                <div className="grid" style={{ gap: 10, marginTop: 8 }}>
                  {channels.map((ch) => (
                    <a key={ch.key} href={`mailto:${ch.email}`} className="flex gap-12" style={{ alignItems: 'center', color: 'var(--muted)' }}>
                      <Icon name="mail" size={18} />
                      <span>
                        <b style={{ color: 'var(--white)', display: 'block', fontSize: '0.9rem' }}>{t(`contact.channels.${ch.key}`)}</b>
                        <span style={{ fontSize: '0.85rem' }}>{ch.email}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
              <div className="card">
                <p className="muted" style={{ fontSize: '0.92rem' }}>{t('contact.applyNote')}</p>
                <LocalLink to="apply" className="btn btn--ghost btn--small">{t('cta.submitMusic')}</LocalLink>
              </div>
              <div className="card">
                <p className="muted" style={{ fontSize: '0.92rem' }}>{t('contact.faqNote')}</p>
                <LocalLink to="faq" className="btn btn--ghost btn--small">{t('nav.faq')}</LocalLink>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
