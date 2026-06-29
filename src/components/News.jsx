import CoverArt from './CoverArt.jsx'
import Icon from './Icon.jsx'
import LocalLink from './LocalLink.jsx'
import Magnetic from './Magnetic.jsx'
import { useI18n } from '../i18n/index.jsx'
import { news } from '../data/news.js'
import { Reveal, RevealGroup, Item, fadeUp } from './Motion.jsx'

export default function News() {
  const { t, tArr } = useI18n()
  const items = tArr('home.news.items')

  return (
    <section className="section news" id="news">
      <div className="container container-wide">
        <Reveal className="news__head">
          <div>
            <span className="eyebrow">{t('home.news.eyebrow')}</span>
            <h2>{t('home.news.title')}</h2>
          </div>
          <Magnetic><LocalLink to="about" className="btn btn--accent">{t('home.news.seeAll')}</LocalLink></Magnetic>
        </Reveal>

        <RevealGroup className="news__grid" amount={0.15}>
          {news.map((n, idx) => {
            const copy = items[idx] || {}
            return (
              <Item variants={fadeUp} key={n.slug}>
                <LocalLink to="about" className="news__card">
                  <div className="news__media">
                    <div className="cover">
                      <CoverArt src={n.image} seed={n.seed} title={copy.title} artist={copy.category} alt={copy.title || n.slug} />
                    </div>
                  </div>
                  <div className="news__body">
                    <div className="news__meta">
                      <span className="news__pill">{copy.category}</span>
                      <span className="news__date">{copy.date} · {copy.readingTime}</span>
                    </div>
                    <h3 className="news__title">{copy.title}</h3>
                    <p className="news__excerpt">{copy.excerpt}</p>
                    <span className="news__arrow"><Icon name="arrow" size={24} /></span>
                  </div>
                </LocalLink>
              </Item>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}
