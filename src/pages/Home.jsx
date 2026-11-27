import Seo from '../components/Seo.jsx'
import Hero from '../components/Hero.jsx'
import Roster from '../components/Roster.jsx'
import FeatureSplit from '../components/FeatureSplit.jsx'
import WhoWeWorkWith from '../components/WhoWeWorkWith.jsx'
import RecordWall from '../components/RecordWall.jsx'
import News from '../components/News.jsx'
import SectionBoundary from '../components/SectionBoundary.jsx'
import { useEffect, lazy, Suspense } from 'react'

// Heavy (three.js / R3F) — split into its own chunk so it never weighs down
// the initial bundle or any non-home route.
const InternationalPresence = lazy(() => import('../components/InternationalPresence.jsx'))
import { useI18n } from '../i18n/index.jsx'
import { useNearViewport } from '../utils/useNearViewport.js'
import { artists } from '../data/artists.js'
import { organizationSchema, websiteSchema } from '../utils/schema.js'

// Stand-in for the globe section with the same box (classes) as the real one,
// so swapping it in causes no layout shift and the scene stack stays intact.
function GlobePlaceholder({ innerRef }) {
  return (
    <section className="section intl global-offices" ref={innerRef} aria-hidden="true">
      <div className="container container-wide go__inner">
        <div className="go__layout">
          <div className="go__stage" />
          <div className="go__cardslot" />
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const { t } = useI18n()
  const heroSlides = artists.slice(0, 4)
  // three.js is ~850 kB: only fetch it once the visitor is a screen away.
  const [globeRef, globeNear] = useNearViewport('100% 0px')

  // Enable full-screen scroll-snap scenes on the home page (desktop only — see CSS).
  useEffect(() => {
    document.documentElement.classList.add('is-fullpage')
    return () => document.documentElement.classList.remove('is-fullpage')
  }, [])

  return (
    <>
      <Seo
        slug=""
        title={t('seo.home.title')}
        description={t('seo.home.description')}
        jsonLd={[organizationSchema(), websiteSchema()]}
      />

      {/* 1. HERO — full-bleed photo slider */}
      <Hero slides={heroSlides} />

      {/* 2. OUR ROSTER — editorial grid + custom cursor */}
      <Roster />

      {/* 3. WHO WE WORK WITH — interactive accordion */}
      <WhoWeWorkWith />

      {/* 5. DISCOGRAPHY — THE RECORD WALL (interactive, dark) */}
      <RecordWall />

      {/* 6. WHO WE ARE — image / black panel (reversed) */}
      <FeatureSplit
        reverse
        id="who-we-are"
        eyebrow={t('home.whoweare.eyebrow')}
        title={t('home.whoweare.title')}
        paragraphs={[t('home.whoweare.text1'), t('home.whoweare.text2')]}
        media={artists[0]}
        caption={artists[0]?.name}
        linkTo="about"
        linkLabel={t('cta.learnMore')}
      />

      {/* 6. OUR INTERNATIONAL PRESENCE — interactive R3F globe (lazy + isolated) */}
      {globeNear ? (
        <SectionBoundary fallback={<section className="section" style={{ minHeight: '40vh' }} aria-hidden="true" />}>
          <Suspense fallback={<GlobePlaceholder />}>
            <InternationalPresence />
          </Suspense>
        </SectionBoundary>
      ) : (
        <GlobePlaceholder innerRef={globeRef} />
      )}

      {/* 7. OUR LATEST NEWS */}
      <News />
    </>
  )
}
