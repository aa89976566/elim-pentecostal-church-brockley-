const events = [
  { day: '20', month: 'Jul', title: 'Family Worship Service', meta: '76–78 Foxberry Road · 11:00am' },
  { day: '22', month: 'Jul', title: 'Mid-Week Service', meta: 'Sanctuary · 7:00pm' },
  { day: '24', month: 'Jul', title: 'Academy / Bible Study', meta: 'Zoom · 7:00pm · ID 4539452193' },
  { day: '25', month: 'Jul', title: 'Morning Prayer & Choir', meta: 'Prayer 9:00am · Choir 10:00am' },
  { day: '27', month: 'Jul', title: 'Search the Scriptures', meta: 'Sunday Believers Class · 9:50am' },
]

const messages = [
  {
    title: 'A Place of Refreshing',
    verse: 'Matthew 11:28',
    author: 'Pastor Emmanuel Nelson',
    image: `${import.meta.env.BASE_URL}assets/welcome-slide.jpg`,
  },
  {
    title: 'Follow the Truth',
    verse: 'John 8:32',
    author: 'Pastor Emmanuel Nelson',
    image: `${import.meta.env.BASE_URL}assets/sunday-service.jpg`,
  },
  {
    title: 'Freedom Living',
    verse: 'Galatians 5:1',
    author: 'Elim Brockley',
    image: `${import.meta.env.BASE_URL}assets/worship.jpg`,
  },
]

const ministriesConnect = [
  'Praise Team',
  'Kingdom Kids',
  'Serious 4 GOD (Youth)',
  'Women of Substance',
  'Men of Valor',
  'Caring Ministry',
  'Counselling',
  'Be Encouraged',
]

const ministriesServe = [
  'Community outreach',
  'Prayer & intercession',
  'Evangelism days',
  'Lewisham community events',
  'Pastoral care & visitation',
  'Safeguarding & wellbeing',
]

const ministriesBelong = [
  'Believers Class',
  'Academy Bible Study',
  'Family Worship',
  'Mid-week School of the Spirit',
  'Saturday prayer breakfast',
  'Welcome for newcomers',
]

const team = [
  { name: 'Raphael', role: 'Worship Leader' },
  { name: 'Vernon', role: 'Youth Leader' },
  { name: 'Charlotte Mensah Peterson', role: 'Women’s Leader' },
  { name: 'Burnard', role: 'Prayer Leader' },
  { name: 'Janice Knox-Goba', role: 'Safeguarding Lead (DSO)' },
  { name: 'David', role: 'Technical Team Leader' },
  { name: 'Dora', role: 'Finance' },
  { name: 'Douglas', role: 'Head of Maintenance' },
]

function yearsSinceFounding() {
  const founded = new Date('2001-01-01T00:00:00')
  const now = new Date()
  let years = now.getFullYear() - founded.getFullYear()
  const m = now.getMonth() - founded.getMonth()
  if (m < 0 || (m === 0 && now.getDate() < founded.getDate())) years -= 1
  return Math.max(years, 0)
}

export function renderApp(root) {
  const base = import.meta.env.BASE_URL
  const years = yearsSinceFounding()

  root.innerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>

    <header class="navbar" data-nav>
      <div class="navbar-inner">
        <a class="brand" href="#top" aria-label="Elim Brockley home">
          <span class="brand-mark" aria-hidden="true"></span>
          <span class="brand-text">
            <strong>Elim Brockley</strong>
            <span>A Place Of Refreshing</span>
          </span>
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" data-nav-toggle>
          <span></span><span></span><span></span>
        </button>
        <nav class="nav-menu" id="nav-menu" data-menu>
          <a href="#top" class="is-active">Home</a>
          <a href="#worship">Worship</a>
          <a href="#about">About</a>
          <a href="#involved">Connect</a>
          <a href="#events">Events</a>
          <a href="#team">Team</a>
          <a href="#visit">Visit</a>
        </nav>
      </div>
    </header>

    <main id="main">
      <section class="hero-section" id="top">
        <div class="hero-media" aria-hidden="true">
          <img src="${base}assets/hero-alt.jpg" alt="" width="1600" height="1067" />
          <div class="hero-overlay"></div>
        </div>
        <div class="hero-content reveal">
          <div class="hero-kicker">Elim Pentecostal Church · Brockley</div>
          <h1 class="heading-1 hero">Connecting people to Jesus and one another.</h1>
          <p class="hero-lead">
            A vibrant community with one desire: to experience God, enjoy people, communicate His Word,
            equip His people, and celebrate the King and His kingdom.
          </p>
          <div class="hero-actions">
            <a class="button" href="#visit">Plan Your Visit</a>
            <a class="button button-ghost" href="#worship">Service Times</a>
          </div>
        </div>
      </section>

      <section class="countdown-band">
        <div class="shell">
          <div class="title">Elim Brockley Since 2001</div>
          <div class="countdown_wrapper" aria-label="Years of ministry">
            <div>
              <div class="countdown_number" data-count="${years}">0</div>
              <div class="countdown_label">Years</div>
            </div>
            <div>
              <div class="countdown_number">100+</div>
              <div class="countdown_label">Family</div>
            </div>
            <div>
              <div class="countdown_number">7</div>
              <div class="countdown_label">Weekly</div>
            </div>
            <div>
              <div class="countdown_number">SE4</div>
              <div class="countdown_label">Brockley</div>
            </div>
          </div>
          <div style="text-align:center">
            <a class="button button-gold" href="#about">Our History</a>
          </div>
        </div>
      </section>

      <div class="ticker-wrap" aria-hidden="true">
        <div class="ticker-tape">
          ${Array(2)
            .fill(
              [
                '<div class="ticker-item"><span>#ElimBrockley</span> A Place Of Refreshing</div>',
                '<div class="ticker-item"><span>Sunday</span> Family Worship 11:00am</div>',
                '<div class="ticker-item"><span>Wednesday</span> Mid-week Service 7:00pm</div>',
                '<div class="ticker-item"><span>Friday</span> Academy Class on Zoom</div>',
                '<div class="ticker-item"><span>Motto</span> Don’t follow your feelings — follow the truth</div>',
              ].join(''),
            )
            .join('')}
        </div>
      </div>

      <section class="split-section" id="events">
        <div class="shell">
          <div class="flex-wrapper">
            <aside class="upcoming-events reveal">
              <div class="simple-header"><div class="title">Calendar</div></div>
              ${events
                .map(
                  (e) => `
                <div class="upcoming-event-item">
                  <div class="upcoming-event-date">
                    <div class="day large">${e.day}</div>
                    <div class="month">${e.month}</div>
                  </div>
                  <div class="upcoming-event-text">
                    <a class="title-link" href="#visit">${e.title}</a>
                    <p class="paragraph small">${e.meta}</p>
                  </div>
                </div>
              `,
                )
                .join('')}
            </aside>

            <div class="about-us-preview reveal" id="worship">
              <img src="${base}assets/sunday-service.jpg" alt="Elim Brockley Sunday gathering" width="920" height="340" />
              <div class="about-us-preview-box">
                <div class="simple-header"><div class="title">Worship Information</div></div>
                <div class="side-padding">
                  <p class="paragraph-2">
                    <strong>Sundays:</strong><br />
                    &nbsp;&nbsp;Search the Scriptures — 9:50am<br />
                    &nbsp;&nbsp;Family Worship Service — 11:00am<br /><br />
                    <strong>Wednesdays:</strong><br />
                    &nbsp;&nbsp;Mid-week Service — 7:00pm<br /><br />
                    <strong>Fridays:</strong><br />
                    &nbsp;&nbsp;Academy Class (Zoom) — 7:00pm<br /><br />
                    <strong>Saturdays:</strong><br />
                    &nbsp;&nbsp;Prayer — 9:00am · Choir — 10:00am<br /><br />
                    <strong>Main Sanctuary:</strong><br />
                    76–78 Foxberry Road<br />
                    London SE4 2SH
                  </p>
                  <div class="preview-actions">
                    <a class="button" href="#visit">Locate Us</a>
                    <a class="button button-boxed" href="https://maps.app.goo.gl/Rdf13dQ8RuA2b57C6" target="_blank" rel="noreferrer">Open Maps</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="watch-section">
        <div class="shell">
          <h2 class="heading-21">#ElimBrockley</h2>
          <p style="text-align:center;max-width:38rem;margin:0 auto">
            Latest themes from the pulpit and community life — come ready to worship, learn, and be refreshed.
          </p>
          <div class="watch-grid">
            ${messages
              .map(
                (m) => `
              <article class="blog-previews reveal">
                <img class="blog-preview-image" src="${m.image}" alt="" width="920" height="340" />
                <div class="blog-preview-text">
                  <div class="serie-title-box">${m.title}</div>
                  <div class="author-details">${m.verse}</div>
                  <div class="author-details">${m.author}</div>
                </div>
              </article>
            `,
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="involved-section" id="involved">
        <div class="involved-bg" aria-hidden="true">
          <img src="${base}assets/community.jpg" alt="" width="1000" height="667" />
        </div>
        <div class="shell">
          <h2 class="heading-192">GET INVOLVED</h2>
          <p>
            From praise and youth to caring ministry and prayer — there is a place for you to grow,
            serve, and belong in the Elim Brockley family.
          </p>
          <div class="involved-actions">
            <a class="button" href="#ministries">Ministries</a>
            <a class="button button-gold" href="#visit">Join Us!</a>
          </div>
        </div>
      </section>

      <section class="intro-features">
        <div class="shell">
          <div class="intro-feature-row">
            <div class="intro-feature-item" data-feature>
              <div class="feature-icon">M</div>
              <div class="title">Our Motto</div>
              <p>“Don’t follow your feelings — follow the truth.”<br />— Pastor Emmanuel Nelson</p>
            </div>
            <div class="intro-feature-item" data-feature>
              <div class="feature-icon">V</div>
              <div class="title">Our Vision</div>
              <p>To experience complete freedom through building a relationship with Jesus Christ.</p>
            </div>
            <div class="intro-feature-item" data-feature>
              <div class="feature-icon">S</div>
              <div class="title">Our Mission</div>
              <p>To enable freedom living to be apparent in the life of Christian believers daily.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="cards-section" id="ministries">
        <div class="shell">
          <h2 class="heading-92">What We Do</h2>
          <p style="text-align:center;max-width:40rem;margin:0 auto">
            Elim Brockley welcomes people from all walks of life. We are committed to a relationship with God
            through faith in Jesus Christ — expressed in worship, witness, and a Christian lifestyle.
          </p>
          <div class="cards-grid">
            <article class="card-block reveal">
              <h3>Connecting People to Jesus</h3>
              <ul>${ministriesConnect.map((i) => `<li>${i}</li>`).join('')}</ul>
            </article>
            <article class="card-block reveal">
              <h3>Serving the Community</h3>
              <ul>${ministriesServe.map((i) => `<li>${i}</li>`).join('')}</ul>
            </article>
            <article class="card-block reveal">
              <h3>Creating Belonging</h3>
              <ul>${ministriesBelong.map((i) => `<li>${i}</li>`).join('')}</ul>
            </article>
          </div>
        </div>
      </section>

      <section class="history-section" id="about">
        <div class="shell history-layout">
          <div class="history-copy reveal">
            <div class="title">Our History</div>
            <p>
              Elim Brockley is a member of the Elim Pentecostal Churches. Founded in <strong>2001</strong>
              through the initiative and apostolic oversight of Pastor Sam Larbie, the church began under the
              leadership of <strong>Reverend Emmanuel Nelson</strong> and his wife <strong>Christine</strong>,
              with the support of five other leaders.
            </p>
            <p>
              Our inaugural service was held in a small upper-room venue on Havelock Lane in Forest Hill.
              The church grew from under 10 members to about 40 in the first three years. With the help of our
              mother church in Camberwell — and after a season with our sister church Elim Catford — God led us
              to purchase our building on Foxberry Road, Brockley.
            </p>
            <p>
              The brick sanctuary at 76–78 Foxberry Road was originally built in 1893 as St George’s Anglican Church
              and was acquired by Elim around 2003 — a lasting “place of refreshing” for South East London.
            </p>
          </div>
          <img class="reveal" src="${base}assets/welcome-slide.jpg" alt="Welcome to Elim Brockley archive banner" width="920" height="340" />
        </div>
      </section>

      <section class="team-section" id="team">
        <div class="shell">
          <h2 class="heading-21">Our Team</h2>
          <div class="pastor-box reveal">
            <div class="role">Senior Pastor</div>
            <h3>Pastor Emmanuel Nelson</h3>
            <p>
              Pastor Emmanuel Nelson leads Elim Brockley with his wife Christine. Together they have shepherded
              this congregation since its founding — calling people to truth, freedom in Christ, and warm family worship.
            </p>
          </div>
          <div class="team-grid">
            ${team
              .map(
                (m) => `
              <article class="team-member reveal">
                <h4>${m.name}</h4>
                <p>${m.role}</p>
              </article>
            `,
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="section-15">
        <div class="shell">
          <h2 class="heading-21">Stay Connected!</h2>
          <p>
            For updates on worship experiences, mid-week meetings, and community moments, visit us on Foxberry Road
            or call the church office (Mon–Fri, 9:00am–3:00pm).
          </p>
          <div class="social-row">
            <a class="social-chip" href="https://maps.app.goo.gl/Rdf13dQ8RuA2b57C6" target="_blank" rel="noreferrer">Google Maps</a>
            <a class="social-chip" href="https://www.elim.org.uk/" target="_blank" rel="noreferrer">Elim UK</a>
            <a class="social-chip" href="tel:+447894525685">Call 07894 525685</a>
            <a class="social-chip" href="#visit">Contact Form</a>
          </div>
        </div>
      </section>

      <section class="locate-section" id="visit">
        <div class="shell locate-layout">
          <div class="bottom-box reveal">
            <div class="title-box"><div class="title">Locate Us</div></div>
            <div class="locate-body">
              <p>We are waiting to welcome you</p>
              <div class="locate-us-item">
                <div class="locate-icon" aria-hidden="true"></div>
                <div>
                  <div class="mini-title">Address</div>
                  <p>76–78 Foxberry Road, London SE4 2SH, United Kingdom</p>
                </div>
              </div>
              <div class="locate-us-item">
                <div class="locate-icon" aria-hidden="true"></div>
                <div>
                  <div class="mini-title">Phone</div>
                  <p><a href="tel:+447894525685">07894 525685</a> · <a href="tel:+447764984907">07764 984907</a></p>
                </div>
              </div>
              <div class="locate-us-item">
                <div class="locate-icon" aria-hidden="true"></div>
                <div>
                  <div class="mini-title">Nearest Station</div>
                  <p>Brockley station — a few minutes’ walk</p>
                </div>
              </div>
              <div class="map-frame">
                <iframe
                  title="Elim Pentecostal Church Brockley map"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  src="https://maps.google.com/maps?q=Elim%20Pentecostal%20Church%20Brockley%2C%2076-78%20Foxberry%20Rd%2C%20London%20SE4%202SH&z=16&output=embed"
                ></iframe>
              </div>
            </div>
          </div>

          <div class="contact-form-box reveal">
            <div class="title-box"><div class="title">Contact Form</div></div>
            <form data-contact-form>
              <p>Get in touch with us, send us your message.</p>
              <label>Name<input class="w-input" name="name" type="text" autocomplete="name" required /></label>
              <label>Email Address<input class="w-input" name="email" type="email" autocomplete="email" required /></label>
              <label>Phone<input class="w-input" name="phone" type="tel" autocomplete="tel" /></label>
              <label>Message<textarea class="w-input" name="message" rows="4" required></textarea></label>
              <button class="button" type="submit">Send Message</button>
              <p class="form-status" data-form-status hidden></p>
            </form>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="shell footer-inner">
        <div>
          <strong>Elim Pentecostal Church Brockley</strong>
          <p>Part of the Elim Foursquare Gospel Alliance · Charity 251549 (England &amp; Wales) · SC037754 (Scotland)</p>
          <a class="footer-link" href="#worship">Worship</a>
          <a class="footer-link" href="#about">History</a>
          <a class="footer-link" href="#ministries">Ministries</a>
          <a class="footer-link" href="#visit">Visit</a>
          <a class="footer-link" href="https://www.elim.org.uk/" target="_blank" rel="noreferrer">Elim.org.uk</a>
        </div>
        <p class="footer-meta">© ${new Date().getFullYear()} Elim Brockley. A Place Of Refreshing.</p>
      </div>
    </footer>
  `

  bindInteractions(root)
}

function bindInteractions(root) {
  const toggle = root.querySelector('[data-nav-toggle]')
  const menu = root.querySelector('[data-menu]')
  const form = root.querySelector('[data-contact-form]')
  const status = root.querySelector('[data-form-status]')
  const counter = root.querySelector('[data-count]')

  toggle?.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open')
    toggle.setAttribute('aria-expanded', String(open))
  })

  menu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('is-open')
      toggle?.setAttribute('aria-expanded', 'false')
      menu.querySelectorAll('a').forEach((a) => a.classList.remove('is-active'))
      link.classList.add('is-active')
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
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
  )

  root.querySelectorAll('.reveal, [data-feature]').forEach((el) => observer.observe(el))

  if (counter) {
    const target = Number(counter.getAttribute('data-count') || '0')
    let current = 0
    const step = Math.max(1, Math.ceil(target / 40))
    const tick = () => {
      current = Math.min(target, current + step)
      counter.textContent = String(current)
      if (current < target) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }

  form?.addEventListener('submit', (event) => {
    event.preventDefault()
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    status.hidden = false
    status.textContent = `Thank you${name ? `, ${name}` : ''}! Your submission has been received. For a prompt reply, please also call 07894 525685.`
    form.reset()
  })
}
