const worshipTimes = [
  { day: 'Sunday', items: ['Search the Scriptures — 9:50am', 'Family Worship Service — 11:00am'] },
  { day: 'Wednesday', items: ['Mid-week Service — 7:00pm'] },
  { day: 'Friday', items: ['Academy Class on Zoom — 7:00pm'] },
  { day: 'Saturday', items: ['Prayer — 9:00am', 'Choir Practice — 10:00am'] },
]

const ministries = [
  {
    title: 'Worship & Arts',
    body: 'Join praise, choir, and creative teams that lead Sunday family worship and mid-week gatherings.',
  },
  {
    title: 'Youth & Children',
    body: 'Safe, joyful spaces for the next generation to grow in faith, friendship, and purpose.',
  },
  {
    title: 'Women’s Ministry',
    body: 'Encouragement, prayer, and fellowship for women building lives rooted in Christ.',
  },
  {
    title: 'Prayer Community',
    body: 'Saturday morning prayer and weekday early gatherings — standing together for Brockley and beyond.',
  },
  {
    title: 'Bible Academy',
    body: 'Friday Zoom classes for deeper study — searching the Scriptures and living the truth.',
  },
  {
    title: 'Pastoral Care',
    body: 'Walk with our pastoral team through seasons of joy, grief, decision, and new beginnings.',
  },
]

const team = [
  { name: 'Pastor Emmanuel Nelson', role: 'Senior Pastor' },
  { name: 'Raphael', role: 'Worship Leader' },
  { name: 'Vernon', role: 'Youth Leader' },
  { name: 'Charlotte Mensah Peterson', role: 'Women’s Leader' },
  { name: 'Burnard', role: 'Prayer Leader' },
  { name: 'Janice Knox-Goba', role: 'Safeguarding Lead (DSO)' },
  { name: 'David', role: 'Technical Team Leader' },
  { name: 'Dora', role: 'Finance' },
  { name: 'Douglas', role: 'Head of Maintenance' },
]

const events = [
  {
    date: 'Sun',
    title: 'Family Worship Service',
    meta: 'Every Sunday · 11:00am · Sanctuary',
  },
  {
    date: 'Wed',
    title: 'Mid-Week Service',
    meta: 'Every Wednesday · 7:00pm · Foxberry Road',
  },
  {
    date: 'Fri',
    title: 'Bible Study / Academy',
    meta: 'Fridays · 7:00pm · Zoom',
  },
  {
    date: 'Sat',
    title: 'Morning Prayer',
    meta: 'Saturdays · 9:00am · Church',
  },
]

export function renderApp(root) {
  root.innerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>

    <header class="site-header" data-header>
      <div class="shell header-inner">
        <a class="brand" href="#top" aria-label="Elim Brockley home">
          <span class="brand-mark" aria-hidden="true"></span>
          <span class="brand-text">
            <strong>Elim Brockley</strong>
            <em>Pentecostal Church</em>
          </span>
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" data-nav-toggle>
          <span></span><span></span>
        </button>
        <nav class="site-nav" id="site-nav" data-nav>
          <a href="#worship">Worship</a>
          <a href="#mission">Mission</a>
          <a href="#involved">Get Involved</a>
          <a href="#team">Team</a>
          <a href="#events">Events</a>
          <a href="#visit" class="nav-cta">Visit Us</a>
        </nav>
      </div>
    </header>

    <main id="main">
      <section class="hero" id="top">
        <div class="hero-media" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1438232992690-dda0d282c1a4?auto=format&fit=crop&w=2000&q=80"
            alt=""
            width="2000"
            height="1333"
          />
          <div class="hero-scrim"></div>
        </div>
        <div class="shell hero-content">
          <p class="hero-brand reveal">Elim Brockley</p>
          <h1 class="reveal reveal-delay-1">Connecting people to Jesus and one another.</h1>
          <p class="hero-lead reveal reveal-delay-2">
            A welcoming Elim Pentecostal church in Brockley, London — experiencing freedom through a living relationship with Christ.
          </p>
          <div class="hero-actions reveal reveal-delay-3">
            <a class="btn btn-primary" href="#visit">Plan Your Visit</a>
            <a class="btn btn-ghost" href="#worship">Service Times</a>
          </div>
        </div>
      </section>

      <section class="section worship" id="worship">
        <div class="shell">
          <div class="section-intro reveal">
            <p class="eyebrow">Worship Information</p>
            <h2>Come as you are. Leave strengthened.</h2>
            <p>Join us through the week for Scripture, worship, prayer, and community on Foxberry Road.</p>
          </div>
          <div class="schedule-grid">
            ${worshipTimes
              .map(
                (block) => `
              <article class="schedule-block reveal">
                <h3>${block.day}</h3>
                <ul>
                  ${block.items.map((item) => `<li>${item}</li>`).join('')}
                </ul>
              </article>
            `,
              )
              .join('')}
          </div>
          <aside class="worship-note reveal">
            <p><strong>Main gathering:</strong> Family Worship Service · Sundays 11:00am</p>
            <p>76–78 Foxberry Road, London SE4 2SH</p>
          </aside>
        </div>
      </section>

      <section class="section mission" id="mission">
        <div class="shell mission-layout">
          <div class="mission-copy reveal">
            <p class="eyebrow">Who We Are</p>
            <h2>Freedom that shapes everyday life.</h2>
            <p>
              Welcome to Elim Pentecostal Church Brockley. We exist to help people experience complete freedom
              through a relationship with Jesus Christ — and to make that freedom visible in daily Christian living.
            </p>
          </div>
          <div class="pillar-stack">
            <article class="pillar reveal">
              <h3>Our Motto</h3>
              <p>“Don’t follow your feelings — follow the truth.”</p>
              <span>— Pastor Emmanuel Nelson</span>
            </article>
            <article class="pillar reveal">
              <h3>Our Vision</h3>
              <p>To experience complete freedom through building a relationship with Jesus Christ.</p>
            </article>
            <article class="pillar reveal">
              <h3>Our Mission</h3>
              <p>To enable freedom living to be apparent in the life of Christian believers daily.</p>
            </article>
          </div>
        </div>
      </section>

      <section class="section involved" id="involved">
        <div class="shell">
          <div class="section-intro reveal">
            <p class="eyebrow">Get Involved</p>
            <h2>Find your place in the family.</h2>
            <p>From worship teams to youth, prayer, and pastoral care — there is room to grow and serve.</p>
          </div>
          <div class="ministry-list">
            ${ministries
              .map(
                (m) => `
              <article class="ministry reveal">
                <h3>${m.title}</h3>
                <p>${m.body}</p>
              </article>
            `,
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="section team" id="team">
        <div class="shell">
          <div class="section-intro reveal">
            <p class="eyebrow">Leadership</p>
            <h2>People who walk with you.</h2>
            <p>Meet the team serving Elim Brockley across worship, youth, care, and operations.</p>
          </div>
          <div class="pastor-feature reveal">
            <div class="pastor-copy">
              <p class="eyebrow">Senior Pastor</p>
              <h3>Pastor Emmanuel Nelson</h3>
              <p>
                Pastor Emmanuel Nelson leads Elim Brockley with a clear call: follow truth, pursue freedom in Christ,
                and stay connected — to Jesus and to one another.
              </p>
            </div>
          </div>
          <div class="team-grid">
            ${team
              .slice(1)
              .map(
                (member) => `
              <article class="team-member reveal">
                <h4>${member.name}</h4>
                <p>${member.role}</p>
              </article>
            `,
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="section events" id="events">
        <div class="shell events-layout">
          <div class="section-intro reveal">
            <p class="eyebrow">Calendar</p>
            <h2>This week at Elim.</h2>
            <p>Mark your calendars for gatherings that keep our community rooted and ready.</p>
          </div>
          <div class="event-list">
            ${events
              .map(
                (event) => `
              <article class="event-row reveal">
                <span class="event-date">${event.date}</span>
                <div>
                  <h3>${event.title}</h3>
                  <p>${event.meta}</p>
                </div>
              </article>
            `,
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="section connect" id="connect">
        <div class="shell connect-panel reveal">
          <div>
            <p class="eyebrow">Stay Connected</p>
            <h2>#ElimBrockley</h2>
            <p>
              Follow updates on worship experiences, mid-week meetings, and community moments.
              Office hours: Monday–Friday, 9:00am–3:00pm.
            </p>
          </div>
          <div class="connect-actions">
            <a class="btn btn-primary" href="https://maps.app.goo.gl/Rdf13dQ8RuA2b57C6" target="_blank" rel="noreferrer">Open in Maps</a>
            <a class="btn btn-ghost-dark" href="tel:+447894525685">Call the Church</a>
          </div>
        </div>
      </section>

      <section class="section visit" id="visit">
        <div class="shell visit-layout">
          <div class="visit-copy reveal">
            <p class="eyebrow">Locate Us</p>
            <h2>We are waiting to welcome you.</h2>
            <address>
              <strong>Elim Pentecostal Church Brockley</strong><br />
              76–78 Foxberry Road<br />
              London SE4 2SH<br />
              United Kingdom
            </address>
            <ul class="contact-list">
              <li><span>Phone</span> <a href="tel:+447894525685">07894 525685</a></li>
              <li><span>Alt</span> <a href="tel:+447764984907">07764 984907</a></li>
              <li><span>Map</span> <a href="https://maps.app.goo.gl/Rdf13dQ8RuA2b57C6" target="_blank" rel="noreferrer">Google Maps</a></li>
            </ul>
            <div class="map-frame">
              <iframe
                title="Elim Pentecostal Church Brockley on Google Maps"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Elim%20Pentecostal%20Church%20Brockley%2C%2076-78%20Foxberry%20Rd%2C%20London%20SE4%202SH&z=16&output=embed"
              ></iframe>
            </div>
          </div>

          <form class="contact-form reveal" data-contact-form>
            <h3>Contact form</h3>
            <p>Get in touch — send us your message and we will respond as soon as we can.</p>
            <label>
              Name
              <input name="name" type="text" autocomplete="name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autocomplete="email" required />
            </label>
            <label>
              Phone
              <input name="phone" type="tel" autocomplete="tel" />
            </label>
            <label>
              Message
              <textarea name="message" rows="4" required></textarea>
            </label>
            <button class="btn btn-primary" type="submit">Send Message</button>
            <p class="form-status" data-form-status hidden></p>
          </form>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="shell footer-inner">
        <div>
          <strong>Elim Brockley</strong>
          <p>Part of the Elim Pentecostal Church family across the UK and beyond.</p>
        </div>
        <p class="footer-meta">© ${new Date().getFullYear()} Elim Pentecostal Church Brockley. All rights reserved.</p>
      </div>
    </footer>
  `

  bindInteractions(root)
}

function bindInteractions(root) {
  const header = root.querySelector('[data-header]')
  const toggle = root.querySelector('[data-nav-toggle]')
  const nav = root.querySelector('[data-nav]')
  const form = root.querySelector('[data-contact-form]')
  const status = root.querySelector('[data-form-status]')

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24)
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open')
    toggle.setAttribute('aria-expanded', String(open))
  })

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open')
      toggle?.setAttribute('aria-expanded', 'false')
    })
  })

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
  )

  root.querySelectorAll('.reveal').forEach((el) => observer.observe(el))

  form?.addEventListener('submit', (event) => {
    event.preventDefault()
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    status.hidden = false
    status.textContent = `Thank you${name ? `, ${name}` : ''}! Your message has been noted. Please also call or visit us on Foxberry Road if you need a prompt reply.`
    form.reset()
  })
}
