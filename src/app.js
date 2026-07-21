import Swiper from 'swiper'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

gsap.registerPlugin(ScrollTrigger)

const base = () => import.meta.env.BASE_URL
const MAPS_URL = 'https://maps.app.goo.gl/aV3dmxdsHf6BjVR3A?g_st=ic'
const MAPS_EMBED =
  'https://maps.google.com/maps?q=Elim%20Pentecostal%20Church%20Brockley%2C%2076-78%20Foxberry%20Rd%2C%20London%20SE4%202SH&z=16&output=embed'

const heroSlides = [
  'gmaps-hero.jpg',
  'gmaps-3.jpg',
  'gmaps-2.jpg',
  'gmaps-1.jpg',
  'gmaps-6.jpg',
]

const serviceCards = [
  {
    title: 'Sunday Family Worship',
    body: 'Join us at 11:00 am for praise, the Word, and warm fellowship in the house of God.',
    img: 'gmaps-3.jpg',
    href: '#visit',
  },
  {
    title: 'Search the Scriptures',
    body: 'Sundays 9:50 am. Come early, open the Word, and prepare your heart for worship.',
    img: 'gmaps-2.jpg',
    href: '#visit',
  },
  {
    title: 'Mid-Week Service',
    body: 'Wednesdays 7:00 pm. School of the Spirit. Come hungry for more of God.',
    img: 'gmaps-1.jpg',
    href: '#visit',
  },
  {
    title: 'Academy Bible Study',
    body: 'Fridays 7:00 pm on Zoom. Grow in the Word with the church family.',
    img: 'gmaps-6.jpg',
    href: '#visit',
  },
  {
    title: 'Prayer and Choir',
    body: 'Saturdays: prayer at 9:00 am, choir at 10:00 am. Let us seek the Lord together.',
    img: 'gmaps-hero.jpg',
    href: '#visit',
  },
]

const events = [
  {
    id: 'family-worship',
    title: 'Family Worship Service',
    body: 'Every Sunday · 11:00 am · Foxberry Road',
    img: 'gmaps-3.jpg',
    when: 'Every Sunday, 11:00 am (about 90 minutes)',
    where: '76 to 78 Foxberry Road, Brockley, London SE4 2SH',
    details:
      'Our main Sunday gathering with praise, the Word of God, and warm fellowship. Kingdom Kids serve during the service, and first-time guests are always welcome.',
    expect: 'Come as you are. Parking is street-based nearby, and Brockley station is a few minutes’ walk.',
  },
  {
    id: 'midweek',
    title: 'Mid-Week Service',
    body: 'Wednesdays · 7:00 pm · Main Sanctuary',
    img: 'gmaps-2.jpg',
    when: 'Every Wednesday, 7:00 pm to 9:00 pm',
    where: 'Main Sanctuary, Elim Brockley',
    details:
      'School of the Spirit mid-week meeting. Come hungry for teaching, prayer, and refreshing in God’s presence.',
    expect: 'A focused evening of worship and the Word. Ideal if you want to grow mid-week with the church family.',
  },
  {
    id: 'academy',
    title: 'Academy Class (Zoom)',
    body: 'Fridays · 7:00 pm · Meeting ID 4539452193',
    img: 'gmaps-1.jpg',
    when: 'Every Friday, 7:00 pm',
    where: 'Online via Zoom',
    details:
      'Academy Bible Study for digging deeper into Scripture with the church family. Meeting ID 4539452193, passcode 24517.',
    expect: 'Join from home with a Bible ready. Great for those who cannot attend in person that evening.',
  },
  {
    id: 'morning-prayer',
    title: 'Morning Prayer',
    body: 'Saturdays · 9:00 am · Come and pray with us',
    img: 'gmaps-6.jpg',
    when: 'Every Saturday, 9:00 am',
    where: 'Elim Brockley, Foxberry Road',
    details:
      'Start the weekend seeking God together. A quiet, faith-filled time of prayer for the church, community, and personal needs.',
    expect: 'Open to all. Stay afterwards if you can for fellowship before choir at 10:00 am.',
  },
  {
    id: 'early-prayer',
    title: 'Early Morning Prayer',
    body: 'Tue to Fri · 6:00 to 7:00 am · Start the day with God',
    img: 'gmaps-hero.jpg',
    when: 'Tuesday to Friday, 6:00 am to 7:00 am',
    where: 'Elim Brockley, Foxberry Road',
    details:
      'Begin the day with God before work and school. A short, strong prayer meeting for anyone who wants to seek the Lord early.',
    expect: 'Arrive a few minutes early. The meeting finishes by 7:00 am so you can continue your day.',
  },
]

const resources = [
  { label: 'prayer', href: 'tel:+447894525685' },
  { label: 'directions', href: MAPS_URL },
  { label: 'elim uk', href: 'https://www.elim.org.uk/' },
  { label: 'call us', href: 'tel:+447764984907' },
]

function eventCardSlide(item, b) {
  return `
    <div class="swiper-slide">
      <article class="card">
        <img src="${b}assets/${item.img}" alt="" loading="lazy" />
        <div class="card-body">
          <h3>${item.title}</h3>
          <p>${item.body}</p>
          <button class="card-link" type="button" data-event-open="${item.id}">learn more</button>
        </div>
      </article>
    </div>
  `
}

function cardSlide(item, b) {
  return `
    <div class="swiper-slide">
      <article class="card">
        <img src="${b}assets/${item.img}" alt="" loading="lazy" />
        <div class="card-body">
          <h3>${item.title}</h3>
          <p>${item.body}</p>
          <a class="card-link" href="${item.href}">learn more</a>
        </div>
      </article>
    </div>
  `
}

export function renderApp(root) {
  const b = base()

  root.innerHTML = `
    <div class="site-top">
      <a class="live-bar" href="#plan">
        <strong class="live-bar-title">Join us this Sunday</strong>
        <span class="live-bar-sub">Family Worship · 11:00 am · Foxberry Road</span>
      </a>

      <header class="site-header">
      <div class="wrap header-inner">
        <a class="brand" href="#top">
          <img class="brand-logo" src="${b}assets/logo-elim.png" alt="Elim Brockley" width="157" height="43" />
          <span>
            <strong>Elim Brockley</strong>
            <em>A Place Of Refreshing</em>
          </span>
        </a>
        <button class="nav-toggle" type="button" aria-label="Menu" data-nav-toggle>
          <span></span><span></span><span></span>
        </button>
        <nav class="nav" data-nav>
          <a href="#top">Home</a>
          <a href="#about">About</a>
          <a href="#plan">I’m New</a>
          <a href="#events">Events</a>
          <a href="#start">Ministries</a>
          <a class="nav-cta" href="#plan">Plan a visit</a>
        </nav>
      </div>
    </header>
    </div>

    <main id="top">
      <section class="hero">
        <div class="wrap hero-grid">
          <div class="hero-copy reveal">
            <h1>A place of refreshing.<br /><span>Jesus changes everything.</span></h1>
            <p>
              Welcome to Elim Pentecostal Church Brockley, a family from many nations, gathered to praise God,
              hear the Word, and walk together in the love of Christ.
            </p>
            <div class="hero-actions">
              <a class="btn btn-solid btn-lg" href="#plan">plan your visit</a>
              <a class="btn btn-lg" href="#events">events</a>
            </div>
            <p class="hero-meta">Sundays 11:00 am · 76 to 78 Foxberry Road, Brockley SE4 2SH</p>
          </div>
          <div class="hero-slider reveal">
            <div class="swiper" data-hero-swiper>
              <div class="swiper-wrapper">
                ${heroSlides
                  .map(
                    (src) => `
                  <div class="swiper-slide">
                    <img src="${b}assets/${src}" alt="Elim Brockley on Google Maps" />
                  </div>
                `,
                  )
                  .join('')}
              </div>
              <div class="swiper-pagination"></div>
              <div class="swiper-button-prev"></div>
              <div class="swiper-button-next"></div>
            </div>
            <p class="photo-credit">
              Photos:
              <a href="${MAPS_URL}" target="_blank" rel="noreferrer">Google Maps</a>
            </p>
          </div>
        </div>
      </section>

      <section class="events-section events-section--home" id="events">
        <div class="wrap">
          <div class="events-head reveal">
            <div>
              <h2 class="section-title">Events</h2>
              <p class="section-lead">
                Upcoming gatherings at Elim Brockley. Tap learn more for times, place, and what to expect.
              </p>
            </div>
            <div class="events-actions">
              <div class="carousel-nav is-light">
                <button type="button" data-event-prev aria-label="Previous">‹</button>
                <button type="button" data-event-next aria-label="Next">›</button>
              </div>
              <a class="btn" href="#visit">get directions</a>
            </div>
          </div>
          <div class="card-carousel">
            <div class="swiper" data-event-swiper>
              <div class="swiper-wrapper">
                ${events.map((c) => eventCardSlide(c, b)).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="intro-strip" id="about">
        <div class="wrap reveal">
          <h2>We are Elim Brockley</h2>
          <p>
            A vibrant community with one common desire: to experience God, enjoy people, communicate His Word,
            equip His people, learn together, and celebrate the King and His kingdom.
          </p>
        </div>
      </section>

      <section class="marquee-section" aria-hidden="true">
        <div class="marquee-track">
          <div class="marquee-group">
            <span>You belong here</span>
            <span>Believe</span>
            <span>Belong</span>
            <span>Become</span>
            <span>A place of refreshing</span>
            <span>Jesus changes everything</span>
          </div>
          <div class="marquee-group" aria-hidden="true">
            <span>You belong here</span>
            <span>Believe</span>
            <span>Belong</span>
            <span>Become</span>
            <span>A place of refreshing</span>
            <span>Jesus changes everything</span>
          </div>
        </div>
      </section>

      <section class="times-section" id="times">
        <div class="wrap">
          <div class="times-head reveal">
            <h2>When we meet</h2>
            <p>Clear times so you can plan your first Sunday with confidence.</p>
          </div>
          <div class="times-strip">
            <div class="time-chip reveal"><strong>Sunday</strong><span>Search the Scriptures 9:50 am</span></div>
            <div class="time-chip reveal d1"><strong>Sunday</strong><span>Family Worship 11:00 am</span></div>
            <div class="time-chip reveal d2"><strong>Wednesday</strong><span>Mid-Week Service 7:00 pm</span></div>
            <div class="time-chip reveal d3"><strong>Friday</strong><span>Academy Class (Zoom) 7:00 pm</span></div>
          </div>
        </div>
      </section>

      <section class="plan-section" id="plan">
        <div class="wrap plan-grid">
          <div class="plan-copy reveal">
            <h2>Plan your visit</h2>
            <p>
              Come as you are. Services last about 90 minutes, with lively praise, the Word of God, and warm fellowship.
              Kingdom Kids serve during the main service, and there is always someone ready to welcome you at the door.
            </p>
            <ul class="plan-ways">
              <li><strong>What to wear:</strong> come comfortable; we are a family church.</li>
              <li><strong>Parking and train:</strong> a few minutes’ walk from Brockley station.</li>
              <li><strong>Kids:</strong> Kingdom Kids during Family Worship.</li>
              <li><strong>First time?</strong> Tell an usher; we would love to meet you.</li>
            </ul>
            <div class="hero-actions">
              <a class="btn btn-solid" href="${MAPS_URL}" target="_blank" rel="noreferrer">open in Google Maps</a>
              <a class="btn" href="#visit">let us know you’re coming</a>
            </div>
          </div>
          <div class="plan-photo reveal d1">
            <img src="${b}assets/gmaps-3.jpg" alt="Elim Brockley from Google Maps" loading="lazy" />
          </div>
        </div>
      </section>

      <div class="wave-top" aria-hidden="true">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none">
          <path fill="#007fa7" d="M0,40 C240,70 480,0 720,30 C960,60 1200,10 1440,35 L1440,70 L0,70 Z"></path>
        </svg>
      </div>

      <section class="service-section">
        <div class="wrap">
          <div class="service-head reveal">
            <div>
              <h2>Life at Elim Brockley</h2>
              <p>
                You are welcome in the house of God. Come as you are. There is a seat for you, and a family ready to greet you.
              </p>
            </div>
            <div class="carousel-nav">
              <button type="button" data-service-prev aria-label="Previous">‹</button>
              <button type="button" data-service-next aria-label="Next">›</button>
            </div>
          </div>
          <div class="card-carousel reveal">
            <div class="swiper" data-service-swiper>
              <div class="swiper-wrapper">
                ${serviceCards.map((c) => cardSlide(c, b)).join('')}
              </div>
            </div>
          </div>
          <div style="margin-top:1.5rem">
            <a class="btn btn-light" href="#plan">plan your visit</a>
          </div>
        </div>
      </section>

      <div class="wave-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none">
          <path fill="#00b5ef" d="M0,20 C320,60 640,0 960,25 C1120,40 1280,55 1440,20 L1440,0 L0,0 Z"></path>
        </svg>
      </div>

      <section class="start-section" id="ministries">
        <div class="wrap">
          <h2 class="section-title reveal">Start here</h2>
          <p class="section-lead reveal">New to Elim Brockley? These are simple next steps to grow with us.</p>
          <div class="pill-row reveal" id="start">
            <a class="pill" href="#ministries">kids</a>
            <a class="pill" href="#ministries">youth</a>
            <a class="pill" href="#ministries">worship</a>
            <a class="pill" href="#visit">start here</a>
          </div>
          <div class="start-grid">
            <article class="start-card reveal">
              <h3>connect</h3>
              <p>Come to Family Worship, stay for fellowship, and let us know you are visiting. We would love to meet you.</p>
              <a class="btn" href="#visit">plan your visit</a>
            </article>
            <article class="start-card reveal">
              <h3>join a ministry</h3>
              <p>Praise Team, Kingdom Kids, Serious 4 GOD Youth, Women of Substance, Men of Valor, Caring Ministry and more.</p>
              <a class="btn" href="#visit">get involved</a>
            </article>
            <article class="start-card reveal">
              <h3>grow in the word</h3>
              <p>Search the Scriptures on Sundays, Academy Class on Fridays, and mid-week teaching to build a strong faith.</p>
              <a class="btn" href="#events">see events</a>
            </article>
          </div>
        </div>
      </section>

      <section class="faith-section">
        <div class="bg" aria-hidden="true">
          <img src="${b}assets/gmaps-2.jpg" alt="" />
        </div>
        <div class="wrap faith-inner reveal">
          <h2>Since 2001 · Still refreshing souls</h2>
          <p>
            Founded under Pastor Emmanuel and Christine Nelson, Elim Brockley began in a small upper room in Forest Hill
            and, by God’s grace, was planted on Foxberry Road, a place of refreshing for Brockley and beyond.
            Don’t follow your feelings. Follow the truth.
          </p>
          <div style="margin-top:1.25rem">
            <a class="btn btn-light" href="#visit">come and see</a>
          </div>
        </div>
      </section>

      <section class="resources">
        <div class="wrap">
          <h2 class="section-title reveal">Resources for you</h2>
          <div class="resource-grid reveal">
            ${resources
              .map(
                (r) => `
              <a class="resource-item" href="${r.href}" ${r.href.startsWith('http') ? 'target="_blank" rel="noreferrer"' : ''}>
                <span>${r.label}</span>
              </a>
            `,
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="visit-section" id="visit">
        <div class="wrap visit-grid">
          <div class="panel reveal">
            <div class="panel-head">Locate us</div>
            <div class="panel-body">
              <p>We are waiting to welcome you.</p>
              <div class="meta-row"><strong>Address</strong><span>76 to 78 Foxberry Road, Brockley, London SE4 2SH</span></div>
              <div class="meta-row"><strong>Phone</strong><span><a href="tel:+447894525685">07894 525685</a> · <a href="tel:+447764984907">07764 984907</a></span></div>
              <div class="meta-row"><strong>Train</strong><span>A few minutes’ walk from Brockley station</span></div>
              <div class="meta-row"><strong>Office</strong><span>Monday to Friday, 9:00 am to 3:00 pm</span></div>
              <div class="meta-row"><strong>Photos</strong><span><a href="${MAPS_URL}" target="_blank" rel="noreferrer">View place photos on Google Maps</a></span></div>
              <div class="map-frame">
                <iframe
                  title="Elim Brockley map"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  src="${MAPS_EMBED}"
                ></iframe>
              </div>
            </div>
          </div>

          <div class="panel reveal">
            <div class="panel-head">Send a message</div>
            <div class="panel-body">
              <form data-contact-form>
                <label>Name</label>
                <input name="name" required autocomplete="name" />
                <label>Email</label>
                <input name="email" type="email" required autocomplete="email" />
                <label>Phone</label>
                <input name="phone" type="tel" autocomplete="tel" />
                <label>Message</label>
                <textarea name="message" rows="4" required></textarea>
                <button class="btn btn-solid" type="submit" style="margin-top:1rem">send message</button>
                <p class="form-status" data-form-status hidden></p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="wrap footer-grid">
        <div>
          <div class="footer-brand">Elim Brockley</div>
          <p>A Place Of Refreshing · Elim Pentecostal Church<br />76 to 78 Foxberry Road, London SE4 2SH</p>
        </div>
        <div>
          <h4>About</h4>
          <a href="#plan">Plan a visit</a>
          <a href="#ministries">Ministries</a>
          <a href="#events">Events</a>
        </div>
        <div>
          <h4>Connect</h4>
          <a href="tel:+447894525685">07894 525685</a>
          <a href="${MAPS_URL}" target="_blank" rel="noreferrer">Google Maps</a>
          <a href="https://www.elim.org.uk/" target="_blank" rel="noreferrer">Elim UK</a>
        </div>
        <div>
          <h4>Worship</h4>
          <a href="#visit">Sundays 11:00 am</a>
          <a href="#visit">Wednesdays 7:00 pm</a>
          <a href="#visit">Fridays 7:00 pm Zoom</a>
        </div>
      </div>
      <div class="wrap footer-copy">
        Part of the Elim Foursquare Gospel Alliance · Charity 251549 (England and Wales) · SC037754 (Scotland)<br />
        © ${new Date().getFullYear()} Elim Pentecostal Church Brockley.<br />
        <span class="credits">
          Photos shown on this site are from the church’s Google Maps place listing.
          Source:
          <a href="${MAPS_URL}" target="_blank" rel="noreferrer">Google Maps · Elim Pentecostal Church Brockley</a>.
          Map embed also provided by Google Maps.
        </span>
      </div>
    </footer>

    <div class="event-modal" data-event-modal hidden>
      <div class="event-modal-backdrop" data-event-close></div>
      <div class="event-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="event-modal-title">
        <button class="event-modal-close" type="button" data-event-close aria-label="Close">×</button>
        <div class="event-modal-media">
          <img data-event-img alt="" />
        </div>
        <div class="event-modal-body">
          <h3 id="event-modal-title" data-event-title></h3>
          <p class="event-modal-summary" data-event-summary></p>
          <div class="event-modal-meta">
            <div><strong>When</strong><span data-event-when></span></div>
            <div><strong>Where</strong><span data-event-where></span></div>
          </div>
          <p data-event-details></p>
          <p data-event-expect></p>
          <div class="event-modal-actions">
            <a class="btn btn-solid" href="#visit">plan your visit</a>
            <button class="btn" type="button" data-event-close>close</button>
          </div>
        </div>
      </div>
    </div>
  `

  bind(root)
}

function bind(root) {
  const toggle = root.querySelector('[data-nav-toggle]')
  const nav = root.querySelector('[data-nav]')
  const header = root.querySelector('.site-top') || root.querySelector('.site-header')
  toggle?.addEventListener('click', () => {
    nav.classList.toggle('open')
  })
  nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')))

  const onScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 12)
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  const heroSwiper = new Swiper(root.querySelector('[data-hero-swiper]'), {
    modules: [Navigation, Pagination, Autoplay],
    loop: true,
    speed: 550,
    autoplay: { delay: 3500, disableOnInteraction: false },
    pagination: { el: root.querySelector('[data-hero-swiper] .swiper-pagination'), clickable: true },
    navigation: {
      nextEl: root.querySelector('[data-hero-swiper] .swiper-button-next'),
      prevEl: root.querySelector('[data-hero-swiper] .swiper-button-prev'),
    },
  })

  const serviceSwiper = new Swiper(root.querySelector('[data-service-swiper]'), {
    modules: [Navigation],
    loop: false,
    speed: 400,
    spaceBetween: 16,
    slidesPerView: 1.15,
    watchOverflow: true,
    breakpoints: {
      640: { slidesPerView: 2.1 },
      980: { slidesPerView: 3.2 },
      1200: { slidesPerView: 4 },
    },
  })
  root.querySelector('[data-service-prev]')?.addEventListener('click', () => serviceSwiper.slidePrev())
  root.querySelector('[data-service-next]')?.addEventListener('click', () => serviceSwiper.slideNext())

  const eventSwiper = new Swiper(root.querySelector('[data-event-swiper]'), {
    modules: [Navigation],
    loop: false,
    speed: 400,
    spaceBetween: 16,
    slidesPerView: 1.15,
    watchOverflow: true,
    observer: true,
    observeParents: true,
    breakpoints: {
      640: { slidesPerView: 2.1 },
      980: { slidesPerView: 3.2 },
      1200: { slidesPerView: 4 },
    },
  })
  root.querySelector('[data-event-prev]')?.addEventListener('click', () => eventSwiper.slidePrev())
  root.querySelector('[data-event-next]')?.addEventListener('click', () => eventSwiper.slideNext())

  const modal = root.querySelector('[data-event-modal]')
  const openEventModal = (id) => {
    const event = events.find((e) => e.id === id)
    if (!event || !modal) return
    modal.querySelector('[data-event-title]').textContent = event.title
    modal.querySelector('[data-event-summary]').textContent = event.body
    modal.querySelector('[data-event-when]').textContent = event.when
    modal.querySelector('[data-event-where]').textContent = event.where
    modal.querySelector('[data-event-details]').textContent = event.details
    modal.querySelector('[data-event-expect]').textContent = event.expect
    const img = modal.querySelector('[data-event-img]')
    img.src = `${base()}assets/${event.img}`
    img.alt = event.title
    modal.hidden = false
    document.body.classList.add('modal-open')
  }
  const closeEventModal = () => {
    if (!modal) return
    modal.hidden = true
    document.body.classList.remove('modal-open')
  }
  // Event delegation so Swiper slides always keep learn more working
  root.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-event-open]')
    if (openBtn) {
      e.preventDefault()
      openEventModal(openBtn.getAttribute('data-event-open'))
      return
    }
    if (e.target.closest('[data-event-close]')) closeEventModal()
  })
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeEventModal()
  })

  void heroSwiper

  // Keep cards/slides visible: avoid opacity:0 on Swiper cards (was hiding Events)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!reduceMotion) {
    const heroCopy = root.querySelector('.hero-copy')
    const heroSlider = root.querySelector('.hero-slider')
    if (heroCopy) {
      gsap.from(heroCopy.children, {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'all',
      })
    }
    if (heroSlider) {
      gsap.from(heroSlider, {
        y: 36,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.1,
        clearProps: 'all',
      })
    }

    root.querySelectorAll('.reveal').forEach((el) => {
      // Skip carousels/cards so event slides never stay invisible
      if (el.closest('.card-carousel') || el.classList.contains('card-carousel')) return
      if (el.closest('.hero')) return
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
        y: 40,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'all',
      })
    })

    root.querySelectorAll('.plan-photo img, .faith-section .bg img').forEach((img) => {
      const trigger = img.closest('section') || img.parentElement
      gsap.fromTo(
        img,
        { scale: 1.08 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        },
      )
    })

    const marquee = root.querySelector('.marquee-track')
    if (marquee) {
      gsap.to(marquee, {
        xPercent: -50,
        ease: 'none',
        duration: 28,
        repeat: -1,
      })
    }

    requestAnimationFrame(() => {
      eventSwiper.update()
      serviceSwiper.update()
      ScrollTrigger.refresh()
    })
  } else {
    eventSwiper.update()
    serviceSwiper.update()
  }

  // Hard guarantee: event/service cards stay visible
  root.querySelectorAll('.card-carousel .card, .card-carousel .swiper-slide').forEach((el) => {
    el.style.opacity = '1'
    el.style.visibility = 'visible'
    el.style.transform = 'none'
    el.style.filter = 'none'
  })

  const form = root.querySelector('[data-contact-form]')
  const status = root.querySelector('[data-form-status]')
  form?.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = String(new FormData(form).get('name') || '').trim()
    status.hidden = false
    status.textContent = `God bless you${name ? `, ${name}` : ''}! Your message has been received. For a quick reply, please call 07894 525685.`
    form.reset()
  })
}
