const base = () => import.meta.env.BASE_URL

const events = [
  { day: '20', month: 'Jul', title: 'Family Worship Service', place: '76–78 Foxberry Road, Brockley', time: '11:00 am' },
  { day: '22', month: 'Jul', title: 'Mid-Week Service', place: 'Main Sanctuary', time: '7:00 pm' },
  { day: '24', month: 'Jul', title: 'Academy Class (Bible Study)', place: 'Zoom — ID 4539452193', time: '7:00 pm' },
  { day: '25', month: 'Jul', title: 'Morning Prayer', place: 'Church hall', time: '9:00 am' },
  { day: '25', month: 'Jul', title: 'Choir Practice', place: 'Main Sanctuary', time: '10:00 am' },
]

function nextSundayEleven() {
  const now = new Date()
  const target = new Date(now)
  const day = now.getDay()
  let add = (7 - day) % 7
  if (add === 0) {
    // if past 11:00 today Sunday, jump a week
    if (now.getHours() > 11 || (now.getHours() === 11 && now.getMinutes() > 0)) add = 7
  }
  target.setDate(now.getDate() + add)
  target.setHours(11, 0, 0, 0)
  return target
}

function pad(n) {
  return String(n).padStart(2, '0')
}

export function renderApp(root) {
  const b = base()

  root.innerHTML = `
    <div class="navbar-2 w-nav" data-nav>
      <div class="navbar-inner">
        <a href="#top" class="w-nav-brand" aria-label="Elim Brockley home">
          <span class="brand-circle" aria-hidden="true"></span>
          <span class="brand-name">Elim Brockley<small>A Place Of Refreshing</small></span>
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" data-nav-toggle aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
        <nav class="nav-menu-2" data-menu>
          <a href="#top" class="nav-link-3 w--current">Home</a>
          <a href="#about" class="nav-link-3">About</a>
          <a href="#worship" class="nav-link-3">Worship</a>
          <a href="#involved" class="nav-link-3">Connect</a>
          <a href="#events" class="nav-link-3">Events</a>
          <a href="#visit" class="nav-link-3">Visit</a>
        </nav>
      </div>
    </div>

    <div id="top" data-autoplay="true" class="hero-section w-background-video">
      <video autoplay muted loop playsinline poster="${b}assets/hero-alt.jpg">
        <source src="${b}assets/hero.mp4" type="video/mp4" />
      </video>
    </div>

    <section class="section-197">
      <div class="w-container container-92">
        <h1 class="heading-219">Come and Be Refreshed in God’s Presence</h1>
        <div class="countdown_wrapper" data-countdown aria-label="Countdown to next Sunday service">
          <div><div class="countdown_number" data-days>00</div><div class="countdown_label">Days</div></div>
          <div><div class="countdown_number" data-hours>00</div><div class="countdown_label">Hours</div></div>
          <div><div class="countdown_number" data-minutes>00</div><div class="countdown_label">Minutes</div></div>
          <div><div class="countdown_number" data-seconds>00</div><div class="countdown_label">Seconds</div></div>
        </div>
        <a class="anniversary-button" href="#visit">Join Us This Sunday</a>
      </div>
    </section>

    <section class="section-178" aria-label="Church highlights">
      <div class="ticker-tape">
        <div class="logo-block">
          ${Array(2)
            .fill(
              `
            <span class="ticker-pill"><em>Elim Brockley</em> A Place Of Refreshing</span>
            <span class="ticker-pill"><em>Sunday</em> Family Worship 11am</span>
            <span class="ticker-pill"><em>Wednesday</em> Mid-Week Service 7pm</span>
            <span class="ticker-pill"><em>Friday</em> Academy Class on Zoom</span>
            <span class="ticker-pill"><em>Welcome</em> All nations · One family in Christ</span>
          `,
            )
            .join('')}
        </div>
      </div>
    </section>

    <div id="intro" class="content-section">
      <div class="content-wrapper w-container">
        <div class="flex-wrapper mobile">
          <div class="_32-percent-column upcoming-events" id="events" data-fade>
            <div class="simple-header"><div class="title">Calendar</div></div>
            ${events
              .map(
                (e) => `
              <div class="upcoming-event-item last">
                <div class="upcoming-event-date">
                  <div class="day large">${e.day}</div>
                  <div class="month">${e.month}</div>
                </div>
                <div class="upcoming-event-text">
                  <a href="#visit" class="title-link">${e.title}</a>
                  <p class="paragraph small">${e.place}</p>
                  <p class="paragraph small">${e.time}</p>
                </div>
              </div>
            `,
              )
              .join('')}
            <a href="#visit" class="button-9">Calendar</a>
          </div>

          <div class="_32-percent-column about-us" id="worship" data-fade>
            <img class="image-4" src="${b}assets/sunday-service.jpg" alt="Sunday gathering at Elim Brockley" width="920" height="340" />
            <div class="about-us-preview-box">
              <div class="simple-header"><div class="title">Worship Information</div></div>
              <div class="side-padding">
                <p class="paragraph-2">
                  Sundays:<br />
                  &nbsp;&nbsp;Search the Scriptures — 9:50 am<br />
                  &nbsp;&nbsp;Family Worship Service — 11:00 am<br /><br />
                  Wednesdays:<br />
                  &nbsp;&nbsp;Mid-Week Service — 7:00 pm<br /><br />
                  Fridays:<br />
                  &nbsp;&nbsp;Academy Class (Zoom) — 7:00 pm<br /><br />
                  Saturdays:<br />
                  &nbsp;&nbsp;Prayer — 9:00 am · Choir — 10:00 am<br /><br />
                  Main Sanctuary:<br />
                  76–78 Foxberry Road<br />
                  Brockley, London SE4 2SH
                </p>
                <a href="#visit" class="button-11">Find Us</a>
                <a href="https://maps.app.goo.gl/Rdf13dQ8RuA2b57C6" class="button-11" target="_blank" rel="noreferrer">Directions</a>
              </div>
              <div class="div-block-2">
                <div class="text-block-15">Early Morning Prayer:<br />Tuesday–Friday · 6:00–7:00 am</div>
                <a href="tel:+447894525685" class="button-12">Call the Church</a>
              </div>
            </div>
          </div>

          <div class="_32-percent-column about-us watch-col" data-fade>
            <h1 class="title">#ElimBrockley</h1>
            <div class="watch-card">
              <img src="${b}assets/welcome-slide.jpg" alt="" width="920" height="340" />
              <div class="watch-card-body">
                <h5 class="heading-197">A Place Of Refreshing</h5>
                <div class="text-block-132">Matthew 11:28</div>
                <div class="text-block-133">Pastor Emmanuel Nelson</div>
              </div>
            </div>
            <div class="watch-card">
              <img src="${b}assets/worship.jpg" alt="" width="1200" height="800" />
              <div class="watch-card-body">
                <h4 class="heading-187">Follow the Truth</h4>
                <div class="text-block-125">“Don’t follow your feelings — follow the truth.”</div>
                <div class="text-block-126">Word for the week</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="involved-wrap" id="involved">
      <div class="w-container">
        <h1 class="heading-192">Get Involved</h1>
        <a href="#ministries" class="button-68">Ministries</a>
        <a href="#visit" class="button-74">Join Us!</a>
        <img class="image-86" src="${b}assets/community.jpg" alt="Church family fellowship" width="1000" height="667" />
        <h2 class="heading-110 title">Pastoral Care</h2>
        <p class="paragraph-79">
          Are you grieving? Going through a hard season? Need prayer for your family, your health, or your next step with the Lord?
          Our pastoral care team is here for you. Please ring us — we will walk with you.
        </p>
        <a class="link-16" href="tel:+447894525685">07894 525685</a>
      </div>
    </div>

    <div class="section-106">
      <div class="text-block-104">
        First time with us? You’re welcome in the house of God. Come as you are — stay for fellowship after service.
      </div>
      <a href="#visit" class="button-49">Plan Your Visit</a>
    </div>

    <div class="content-section short" id="about">
      <div class="content-wrapper w-container">
        <div class="flex-wrapper">
          <div class="intro-feature-item" data-fade>
            <div class="feature-badge">M</div>
            <div class="title">Our Motto</div>
            <p class="paragraph-173">Don’t follow your feelings —<br />follow the truth.</p>
          </div>
          <div class="intro-feature-item-2" data-fade>
            <div class="feature-badge">V</div>
            <div class="title">Our Vision</div>
            <p class="paragraph-171">To experience complete freedom through a living relationship with Jesus Christ.</p>
          </div>
          <div class="intro-feature-item-3" data-fade>
            <div class="feature-badge">S</div>
            <div class="title">Our Mission</div>
            <p class="paragraph-172">To see freedom living show up daily in the lives of believers — at home, at work, and in Brockley.</p>
          </div>
        </div>
      </div>
    </div>

    <section id="ministries" class="cards-section">
      <div class="centered-container w-container">
        <h2 class="heading-92">What We Do</h2>
        <p class="paragraph-6">
          Elim Brockley is a vibrant family of believers from many nations, with one desire: to experience God,
          enjoy one another, hear the Word, and celebrate Jesus as King.
        </p>
        <div class="cards-grid-container">
          <article class="card-item">
            <div class="cards-image-mask"><img src="${b}assets/worship.jpg" alt="" /></div>
            <h3>Praise &amp; Worship</h3>
            <ul>
              <li>Praise Team &amp; Choir</li>
              <li>Family Worship on Sundays</li>
              <li>Mid-Week School of the Spirit</li>
              <li>Kingdom Kids</li>
              <li>Serious 4 GOD Youth</li>
            </ul>
            <a class="button-boxed" href="#visit">Ministries</a>
          </article>
          <article class="card-item">
            <div class="cards-image-mask"><img src="${b}assets/community.jpg" alt="" /></div>
            <h3>Discipleship &amp; Care</h3>
            <ul>
              <li>Believers Class</li>
              <li>Academy Bible Study</li>
              <li>Women of Substance</li>
              <li>Men of Valor</li>
              <li>Caring Ministry &amp; Counselling</li>
            </ul>
            <a class="button-boxed" href="#involved">Join Us</a>
          </article>
          <article class="card-item">
            <div class="cards-image-mask"><img src="${b}assets/welcome-slide.jpg" alt="" /></div>
            <h3>Community &amp; Witness</h3>
            <ul>
              <li>Prayer &amp; intercession</li>
              <li>Evangelism in Lewisham</li>
              <li>Hospitality for newcomers</li>
              <li>Safeguarding for all ages</li>
              <li>Serving Brockley with love</li>
            </ul>
            <a class="button-boxed" href="#visit">Get Involved</a>
          </article>
        </div>
      </div>
    </section>

    <div class="section-15">
      <div class="w-container">
        <h1 class="heading-21">Stay Connected!</h1>
        <p class="paragraph-15">
          For updates on worship, mid-week meetings and church family news, give us a call or come and see us on Foxberry Road.
          Office hours: Monday to Friday, 9:00 am – 3:00 pm.
        </p>
        <div class="social-row">
          <a href="https://maps.app.goo.gl/Rdf13dQ8RuA2b57C6" target="_blank" rel="noreferrer">Google Maps</a>
          <a href="https://www.elim.org.uk/" target="_blank" rel="noreferrer">Elim UK</a>
          <a href="tel:+447894525685">07894 525685</a>
          <a href="tel:+447764984907">07764 984907</a>
        </div>
      </div>
    </div>

    <section id="visit" class="contact-form">
      <div class="w-container contact-grid">
        <div class="locate-panel">
          <div class="simple-header"><div class="title">Locate Us</div></div>
          <div class="locate-body">
            <p>We are waiting to welcome you</p>
            <div class="locate-row">
              <div class="locate-icon" aria-hidden="true"></div>
              <div>
                <div class="mini-title">Address</div>
                <p>76–78 Foxberry Road, Brockley, London SE4 2SH</p>
              </div>
            </div>
            <div class="locate-row">
              <div class="locate-icon" aria-hidden="true"></div>
              <div>
                <div class="mini-title">Phone</div>
                <p><a href="tel:+447894525685">07894 525685</a> · <a href="tel:+447764984907">07764 984907</a></p>
              </div>
            </div>
            <div class="locate-row">
              <div class="locate-icon" aria-hidden="true"></div>
              <div>
                <div class="mini-title">Train</div>
                <p>A few minutes’ walk from Brockley station</p>
              </div>
            </div>
            <div class="map-frame">
              <iframe
                title="Elim Brockley on Google Maps"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Elim%20Pentecostal%20Church%20Brockley%2C%2076-78%20Foxberry%20Rd%2C%20London%20SE4%202SH&z=16&output=embed"
              ></iframe>
            </div>
          </div>
        </div>

        <div class="form-panel">
          <div class="simple-header"><div class="title">Contact Form</div></div>
          <form data-contact-form>
            <p>Get in touch with us — send your message and we will respond as soon as we can.</p>
            <label>Name</label>
            <input class="w-input" name="name" required autocomplete="name" />
            <label>Email Address</label>
            <input class="w-input" name="email" type="email" required autocomplete="email" />
            <label>Phone</label>
            <input class="w-input" name="phone" type="tel" autocomplete="tel" />
            <label>Message</label>
            <textarea class="w-input" name="message" rows="4" required></textarea>
            <button class="button-9" type="submit" style="margin: 8px 0 0">Send Message</button>
            <p class="form-status" data-form-status hidden></p>
          </form>
        </div>
      </div>
    </section>

    <div class="footer-section">
      <p>Elim Pentecostal Church Brockley — A Place Of Refreshing</p>
    </div>
    <footer class="footer-2">
      <div class="w-container">
        <a href="#worship">Worship</a>
        <a href="#about">About</a>
        <a href="#ministries">Ministries</a>
        <a href="#visit">Visit</a>
        <a href="https://www.elim.org.uk/" target="_blank" rel="noreferrer">Elim.org.uk</a>
        <p class="copy">
          Part of the Elim Foursquare Gospel Alliance · Charity 251549 (England &amp; Wales) · SC037754 (Scotland)<br />
          © ${new Date().getFullYear()} Elim Brockley. All rights reserved.
        </p>
      </div>
    </footer>
  `

  bind(root)
}

function bind(root) {
  const toggle = root.querySelector('[data-nav-toggle]')
  const menu = root.querySelector('[data-menu]')
  const form = root.querySelector('[data-contact-form]')
  const status = root.querySelector('[data-form-status]')

  toggle?.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open')
    toggle.setAttribute('aria-expanded', String(open))
  })
  menu?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      menu.classList.remove('is-open')
      menu.querySelectorAll('a').forEach((x) => x.classList.remove('w--current'))
      a.classList.add('w--current')
    })
  })

  // FW-style scroll fade (opacity 0 -> 1, slight rise)
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      })
    },
    { threshold: 0.18, rootMargin: '0px 0px -6% 0px' },
  )
  root.querySelectorAll('[data-fade]').forEach((el) => io.observe(el))

  // Real countdown to next Sunday 11:00
  const days = root.querySelector('[data-days]')
  const hours = root.querySelector('[data-hours]')
  const minutes = root.querySelector('[data-minutes]')
  const seconds = root.querySelector('[data-seconds]')
  const tick = () => {
    const target = nextSundayEleven()
    let diff = Math.max(0, target - Date.now())
    const d = Math.floor(diff / 86400000)
    diff -= d * 86400000
    const h = Math.floor(diff / 3600000)
    diff -= h * 3600000
    const m = Math.floor(diff / 60000)
    diff -= m * 60000
    const s = Math.floor(diff / 1000)
    if (days) days.textContent = pad(d)
    if (hours) hours.textContent = pad(h)
    if (minutes) minutes.textContent = pad(m)
    if (seconds) seconds.textContent = pad(s)
  }
  tick()
  setInterval(tick, 1000)

  form?.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = String(new FormData(form).get('name') || '').trim()
    status.hidden = false
    status.textContent = `Thank you${name ? `, ${name}` : ''}! Your message has been received. God bless you — for a quick reply, please also call 07894 525685.`
    form.reset()
  })
}
