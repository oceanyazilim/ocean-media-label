import LocalLink from './LocalLink.jsx'
import Icon from './Icon.jsx'
import Magnetic from './Magnetic.jsx'
import { useI18n } from '../i18n/index.jsx'
import { services } from '../data/services.js'
import { Reveal, RevealGroup, Item, fadeUp } from './Motion.jsx'

// Services overview — left intro (label, heading, text, CTA) + right 2-column
// service grid. Premium, editorial, fully translated.
export default function Services() {
  const { t } = useI18n()

  return (
    <section className="section svc-ov" id="services">
      <div className="container container-wide">
        <div className="svc-ov__grid">
          <Reveal className="svc-ov__intro">
            <span className="eyebrow">{t('home.servicesOverview.eyebrow')}</span>
            <h2 className="svc-ov__title">{t('home.servicesOverview.title')}</h2>
            <p className="svc-ov__text">{t('home.servicesOverview.text')}</p>
            <Magnetic>
              <LocalLink to="services" className="link-arrow">{t('home.servicesOverview.cta')}</LocalLink>
            </Magnetic>
          </Reveal>

          <RevealGroup className="svc-ov__list" amount={0.1}>
            {services.slice(0, 8).map((s) => (
              <Item variants={fadeUp} key={s.slug}>
                <LocalLink to={`services/${s.slug}`} className="svc-ov__item">
                  <span className="svc-ov__item-arrow"><Icon name="arrow" size={18} /></span>
                  <h3 className="svc-ov__item-title">{t(`svc.${s.slug}.name`)}</h3>
                  <p className="svc-ov__item-desc">{t(`svc.${s.slug}.short`)}</p>
                </LocalLink>
              </Item>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}
