import { useI18n } from '../i18n/index.jsx'
import { SOCIAL, SITE_NAME } from '../config/site.js'
import LocalLink from './LocalLink.jsx'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import { RevealGroup, Item, fadeUp } from './Motion.jsx'
import { workWith } from '../data/whoWeWorkWith.js'
import { legalBySlug } from '../data/legal.js'

// Policies surfaced in the footer bar (the full list lives on /legal).
const FOOTER_LEGAL = ['privacy-policy', 'terms-of-service'].map(legalBySlug).filter(Boolean)

export default function Footer() {
  const { t, tArr } = useI18n()
  const year = new Date().getFullYear()
  const roster = tArr('home.workWith.items')

  return (
    <footer className="footer">
      <div className="container container-wide">
        <RevealGroup className="footer__top" amount={0.2}>
          <Item variants={fadeUp} className="footer__brandcol">
            <LocalLink to="" className="brand" aria-label={`${SITE_NAME} — home`}>
              <Logo light className="footer__logo" />
            </LocalLink>
            <p>{t('footer.tagline')}</p>
          </Item>

          <Item variants={fadeUp} className="footer__cols">
            <div className="footer__col">
              <h4>{t('footer.company')}</h4>
              <LocalLink to="about">{t('home.whoweare.eyebrow')}</LocalLink>
              <LocalLink to="services">{t('home.what.eyebrow')}</LocalLink>
              <LocalLink to="partners">{t('footer.brandsCol')}</LocalLink>
              <LocalLink to="about">{t('footer.newsroomCol')}</LocalLink>
            </div>

            <div className="footer__col">
              <h4>{t('footer.servicesCol')}</h4>
              <LocalLink to="services/music-distribution">{t('svc.music-distribution.name')}</LocalLink>
              <LocalLink to="services/artist-development">{t('svc.artist-development.name')}</LocalLink>
              <LocalLink to="services/rights-management">{t('svc.rights-management.name')}</LocalLink>
              <LocalLink to="services/label-services">{t('svc.label-services.name')}</LocalLink>
            </div>

            <div className="footer__col">
              <h4>{t('footer.rosterCol')}</h4>
              <LocalLink to="artists">{t('nav.artists')}</LocalLink>
              <LocalLink to="releases">{t('nav.releases')}</LocalLink>
              {roster.map((w, i) => (
                <LocalLink key={i} to={workWith[i]?.to || 'artists'}>{w.label}</LocalLink>
              ))}
            </div>

            <div className="footer__col">
              <h4>{t('footer.connectCol')}</h4>
              <LocalLink to="contact">{t('nav.contact')}</LocalLink>
              <a href={SOCIAL.instagram} target="_blank" rel="noreferrer">Instagram</a>
              <a href={SOCIAL.youtube} target="_blank" rel="noreferrer">YouTube</a>
              <a href={SOCIAL.spotify} target="_blank" rel="noreferrer">Spotify</a>
            </div>
          </Item>
        </RevealGroup>

        <div className="footer__bottom">
          <span>© {year} {SITE_NAME}. {t('footer.rights')}</span>
          <nav className="footer__legal" aria-label={t('footer.legalCol')}>
            <LocalLink to="legal">{t('footer.legalCol')}</LocalLink>
            {FOOTER_LEGAL.map((d) => (
              <LocalLink key={d.slug} to={`legal/${d.slug}`}>{d.title}</LocalLink>
            ))}
            <LocalLink to="faq">{t('nav.faq')}</LocalLink>
          </nav>
          <div className="footer__social">
            <a href={SOCIAL.instagram} aria-label="Instagram" target="_blank" rel="noreferrer"><Icon name="instagram" size={17} /></a>
            <a href={SOCIAL.youtube} aria-label="YouTube" target="_blank" rel="noreferrer"><Icon name="youtube" size={17} /></a>
            <a href={SOCIAL.spotify} aria-label="Spotify" target="_blank" rel="noreferrer"><Icon name="spotify" size={17} /></a>
            <a href={SOCIAL.tiktok} aria-label="TikTok" target="_blank" rel="noreferrer"><Icon name="tiktok" size={17} /></a>
            <a href={SOCIAL.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Icon name="linkedin" size={17} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
