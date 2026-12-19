import React, { useEffect, useId, useRef, useState } from 'react';

const showMedia = [
  { src: '/images/host-action.png', alt: 'Sarthak Bose holding a football', title: 'Meet the host', caption: 'Sarthak Bose brings the energy to The Football Salad.' },
  { src: '/images/host.png', alt: 'Sarthak Bose beside a football goal', title: 'On the pitch', caption: 'Football, personality and a challenge worth taking on.' },
  { src: '/images/football.png', alt: 'A NIVIA football on the pitch', title: 'The challenge awaits', caption: 'Three contestants. Three rounds. Your turn to play.' },
];

const rounds = [
  {
    number: '01',
    name: 'Juggle & answer',
    detail: 'Keep the ball in the air while taking on quick football trivia.',
    icon: '↗',
  },
  {
    number: '02',
    name: 'Spin & play',
    detail: 'Let the wheel choose your next challenge, from penalties to one-on-ones.',
    icon: '⟳',
  },
  {
    number: '03',
    name: 'Pick & challenge',
    detail: 'Pick a judge and bring your best to a surprise final task.',
    icon: '✳',
  },
];

function Arrow({ diagonal = false }) {
  return (
    <svg className="arrow-icon" aria-hidden="true" viewBox="0 0 20 20">
      {diagonal ? <path d="M5 15 15 5M6 5h9v9" /> : <path d="M3 10h13m-5-5 5 5-5 5" />}
    </svg>
  );
}

function Logo() {
  return <img className="brand-logo" src="/images/football-salad-logo-wbg.png" alt="The Football Salad" />;
}

function InstagramIcon() {
  const gradientId = useId();
  return (
    <svg className="instagram-icon" aria-hidden="true" viewBox="0 0 24 24">
      <defs>
        <linearGradient id={gradientId} x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFB13D" />
          <stop offset=".48" stopColor="#F04B75" />
          <stop offset="1" stopColor="#8B49C8" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="22" height="22" rx="6" fill={`url(#${gradientId})`} />
      <rect x="6" y="6" width="12" height="12" rx="4" fill="none" stroke="white" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3" fill="none" stroke="white" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.7" r="1.1" fill="white" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg className="youtube-icon" aria-hidden="true" viewBox="0 0 24 24">
      <rect x="1.5" y="4.5" width="21" height="15" rx="4" fill="#FF0033" />
      <path d="m10 8.5 6 3.5-6 3.5v-7Z" fill="white" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg className="location-icon" aria-hidden="true" viewBox="0 0 24 24">
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [viewer, setViewer] = useState(null);
  const [showMobileApply, setShowMobileApply] = useState(false);
  const viewerRef = useRef(null);

  useEffect(() => {
    const dialog = viewerRef.current;
    if (viewer && dialog && !dialog.open) dialog.showModal();
  }, [viewer]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setShowMobileApply(true);
      return;
    }
    const targets = ['hero-register', 'register', 'site-footer'].map((id) => document.getElementById(id)).filter(Boolean);
    const visible = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target));
      setShowMobileApply(visible.size === 0);
    });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const openViewer = (index) => setViewer({ index });
  const moveViewer = (direction) => setViewer((current) => current && ({
    ...current, index: (current.index + direction + showMedia.length) % showMedia.length,
  }));

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="logo-link" href="#home" aria-label="The Football Salad home" onClick={closeMenu}><Logo /></a>
        <button
          className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <nav id="main-navigation" className={menuOpen ? 'nav-open' : ''} aria-label="Main navigation">
          <a href="#game" onClick={closeMenu}>The game</a>
          <a href="#how-to-join" onClick={closeMenu}>How to join</a>
          <a href="#venue" onClick={closeMenu}>Location</a>
          <a href="#questions" onClick={closeMenu}>FAQs</a>
          <a className="nav-cta" href="#register" onClick={closeMenu}>Register to play <Arrow diagonal /></a>
        </nav>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-image"><img src="/images/host-action.png" alt="A footballer steps onto the pitch" /></div>
          <div className="hero-shade" />
          <div className="hero-content page-wrap">
            <p className="eyebrow hero-eyebrow"><span className="live-dot" /> Season 01 <span className="eyebrow-separator" /> Kolkata</p>
            <h1>Football is<br />better when<br /><span>you’re in it.</span></h1>
            <p className="hero-copy">Bring your skills, your personality and a little bit of luck. The Football Salad is a live football challenge built for players who love to play.</p>
            <div className="hero-actions">
              <a id="hero-register" className="button button-lime" href="#register">Register to play <Arrow /></a>
            </div>
            <a className="hero-social" href="https://www.instagram.com/thefootball_saladshow" target="_blank" rel="noopener noreferrer"><InstagramIcon /> @thefootball_saladshow <Arrow diagonal /></a>
          </div>
          <div className="hero-bottom page-wrap"><span>Open to players aged 16+</span><span>3 contestants / episode</span><span className="hero-scroll">Scroll to explore ↓</span></div>
        </section>

        <section className="event-strip" aria-label="Event details">
          <div className="page-wrap event-grid">
            <div><span>Venue</span><a href="#venue">Cloud Turf &amp; Cafe, Kolkata <Arrow diagonal /></a></div>
            <div><span>Event date</span><strong>To be announced</strong></div>
            <div><span>Registration deadline</span><strong>To be announced</strong></div>
          </div>
        </section>

        <section id="game" className="game-section section-pad">
          <div className="page-wrap">
            <div className="section-topline"><p className="eyebrow"><span className="eyebrow-index">01</span> What you’re signing up for</p><span className="topline-note">A football challenge show</span></div>
            <div className="game-intro">
              <h2>Not a trial.<br /><span>A game with a twist.</span></h2>
              <p>Three contestants. Three rounds. Four judges keeping score. Each episode mixes football skill, playful challenges and the kind of moments you can’t plan.</p>
            </div>
            <div className="round-grid">
              {rounds.map((round) => (
                <article className="round-card" key={round.number}>
                  <div className="round-top"><span>{round.number}</span><i aria-hidden="true">{round.icon}</i></div>
                  <h3>{round.name}</h3>
                  <p>{round.detail}</p>
                  <span className="round-arrow"><Arrow /></span>
                </article>
              ))}
            </div>
            <div className="winner-note">
              <div className="winner-copy"><span className="eyebrow">The winner</span><h3>Play for the top spot.</h3><p>A football hamper is planned for the winner. Final prize details will be confirmed before the episode.</p></div>
              <img src="/images/football.png" alt="A football resting on the pitch" />
            </div>
          </div>
        </section>

        <section id="how-to-join" className="join-section section-pad">
          <div className="page-wrap">
            <div className="section-topline"><p className="eyebrow"><span className="eyebrow-index">02</span> Your way onto the pitch</p><span className="topline-note">Applications by video entry</span></div>
            <div className="join-grid">
              <div className="join-lead">
                <h2>Show us<br /><span>your game.</span></h2>
                <p>Tell us who you are and share a short video. The producers will review entries and select three contestants for each episode.</p>
                <a className="button button-dark" href="#register">Start your entry <Arrow /></a>
              </div>
              <div className="join-steps">
                <article><span>01</span><div><h3>Tell us about you</h3><p>Share your name, city and the best way to reach you.</p></div></article>
                <article><span>02</span><div><h3>Share a video link</h3><p>Send a short clip that shows your football skills or personality. YouTube, Instagram and Drive links work.</p></div></article>
                <article><span>03</span><div><h3>We’ll be in touch</h3><p>If you’re selected, the team will contact you with episode and event details.</p></div></article>
              </div>
            </div>
            <div className="eligibility-bar"><span className="eligibility-symbol">16+</span><p><strong>Players aged 16 and up can apply.</strong><br />Applicants aged 16–17 need a parent or guardian’s details and consent.</p><a href="#register">Check eligibility <Arrow /></a></div>
          </div>
        </section>

        <section className="host-section">
          <div className="host-photo"><img src="/images/host.png" alt="Sarthak Bose holding a football at the stadium" /></div>
          <div className="host-copy">
            <p className="eyebrow"><span className="eyebrow-index">03</span> Your host</p>
            <h2>Sarthak<br /><span>Bose.</span></h2>
            <p className="host-role">Footballer. Creator. Show host.</p>
            <p className="host-bio">A Kolkata-based creator with a love for the game and a knack for bringing people together on the pitch.</p>
            <div className="host-social-links">
              <a className="host-social" href="https://www.instagram.com/sarthak_bose_/" target="_blank" rel="noreferrer"><InstagramIcon /> Meet Sarthak on Instagram <Arrow diagonal /></a>
              <a className="host-social" href="https://www.youtube.com/@SarthakBose" target="_blank" rel="noopener noreferrer"><YouTubeIcon /> Watch Sarthak on YouTube <Arrow diagonal /></a>
            </div>
          </div>
        </section>

        <section id="gallery" className="gallery-section section-pad">
          <div className="page-wrap">
            <div className="section-topline"><p className="eyebrow"><span className="eyebrow-index">04</span> Show gallery</p><span className="topline-note">Promotional photos</span></div>
            <div className="gallery-heading"><h2>Inside the<br /><span>show.</span></h2><p>Explore the host and the football behind The Football Salad.</p></div>
            <div className="gallery-grid">
              {showMedia.map((item, index) => (
                <button className="gallery-card" type="button" key={item.src} onClick={() => openViewer(index)}>
                  <img src={item.src} alt="" loading="lazy" />
                  <span><strong>{item.title}</strong><Arrow diagonal /></span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="venue" className="venue-section section-pad">
          <div className="page-wrap venue-grid">
            <div className="venue-partners" role="group" aria-label="Show partners">
              <div className="partner-mark">
                <span>Powered by</span>
                <img className="nivia-logo" src="/images/nivia-logo.png" alt="NIVIA" />
              </div>
              <div className="partner-mark">
                <span>Location partner</span>
                <img className="venue-logo" src="/images/cloud-turf-logo.png" alt="Cloud Turf & Cafe logo" />
              </div>
            </div>
            <div className="venue-content">
              <p className="eyebrow"><span className="eyebrow-index">05</span> Find the venue</p>
              <h2>Cloud Turf<br /><span>&amp; Cafe.</span></h2>
              <div className="venue-details">
                <a className="venue-address" href="https://maps.google.com/?q=17th+Floor,+SLS+Tower,+GP+Block,+Sector+V,+Salt+Lake+(Bidhannagar),+Kolkata+700091" target="_blank" rel="noopener noreferrer">
                  <LocationIcon />
                  <span><small>Venue address</small>17th Floor, SLS Tower, GP Block, Sector V, Salt Lake (Bidhannagar), Kolkata – 700091</span>
                  <Arrow diagonal />
                </a>
                <a className="venue-social" href="https://www.instagram.com/cloudturfandcafekolkata/" target="_blank" rel="noopener noreferrer">
                  <InstagramIcon />
                  <span><small>Follow the venue on Instagram</small><strong>@cloudturfandcafekolkata</strong></span>
                  <Arrow diagonal />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="questions" className="faq-section section-pad">
          <div className="page-wrap faq-grid">
            <div className="faq-heading"><p className="eyebrow"><span className="eyebrow-index">06</span> Before you apply</p><h2>Good to<br /><span>know.</span></h2><p>Have a question that isn’t here? Send us a message on Instagram.</p><a className="host-social" href="https://www.instagram.com/thefootball_saladshow" target="_blank" rel="noopener noreferrer">Message the team <Arrow diagonal /></a></div>
            <div className="faq-list">
              <details><summary>Who can apply?<span>+</span></summary><p>Players aged 16 and above can apply. For applicants aged 16–17, a parent or guardian must provide their details and consent.</p></details>
              <details><summary>What should my video show?<span>+</span></summary><p>Share a short video that gives the team a feel for your football skills or personality. Add a link from YouTube, Instagram or Google Drive.</p></details>
              <details><summary>How are contestants selected?<span>+</span></summary><p>The producers review video entries and select three contestants for each episode. The team will contact selected players directly.</p></details>
              <details><summary>When and where will it happen?<span>+</span></summary><p>Episode and event details will be shared with selected contestants.</p></details>
              <details><summary>Does applying guarantee a place?<span>+</span></summary><p>Applying is an entry for consideration. The producers select contestants for each episode after reviewing applications.</p></details>
            </div>
          </div>
        </section>

        <section id="register" className="register-section section-pad">
          <div className="page-wrap register-grid">
            <div className="register-intro">
              <p className="eyebrow"><span className="eyebrow-index">07</span> Player registration</p>
              <h2>Your spot<br />starts <span>here.</span></h2>
              <p>Complete the entry form and send us your video link. Selected players will be contacted directly by the team.</p>
              <div className="register-points"><span><b>✓</b> Takes about 2 minutes</span><span><b>✓</b> Open to players 16+</span><span><b>✓</b> Video link required</span></div>
              <div className="register-stamp"><span>SEASON</span><strong>01</strong><span>KOLKATA</span></div>
            </div>
            <div className="form-panel registration-link-panel">
              <div className="form-heading"><span>PLAYER ENTRY / SEASON 01</span><span>Official registration</span></div>
              <div className="form-link-content">
                <span className="form-icon" aria-hidden="true">↗</span>
                <p className="eyebrow">Ready when you are</p>
                <h3>Make your<br />first move.</h3>
                <p>Open the official registration form to share your details and video entry. Selected players will be contacted directly by the team.</p>
                <a className="button button-lime" href="https://forms.gle/jaLmppkN4cArmfzW9" target="_blank" rel="noreferrer">Open registration form <Arrow diagonal /></a>
                <p className="form-privacy">The form opens in a new tab. Applicants aged 16–17 should complete it with a parent or guardian.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <dialog
        ref={viewerRef}
        className="media-dialog"
        aria-labelledby="viewer-title"
        onClose={() => setViewer(null)}
        onClick={(event) => { if (event.target === event.currentTarget) viewerRef.current?.close(); }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            moveViewer(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}
      >
        {viewer && (
          <div className="viewer-panel">
            <div className="viewer-header">
              <span>Show gallery</span>
              <button type="button" className="viewer-close" onClick={() => viewerRef.current?.close()} aria-label="Close viewer">×</button>
            </div>
            <div className="viewer-stage">
              <img key={showMedia[viewer.index].src} src={showMedia[viewer.index].src} alt={showMedia[viewer.index].alt} />
            </div>
            <div className="viewer-caption" aria-live="polite">
              <p className="eyebrow">{String(viewer.index + 1).padStart(2, '0')} / {String(showMedia.length).padStart(2, '0')}</p>
              <h2 id="viewer-title">{showMedia[viewer.index].title}</h2>
              <p>{showMedia[viewer.index].caption}</p>
            </div>
            <div className="viewer-controls">
              <button type="button" onClick={() => moveViewer(-1)} aria-label="Previous image">← Previous</button>
              <button type="button" onClick={() => moveViewer(1)} aria-label="Next image">Next →</button>
            </div>
          </div>
        )}
      </dialog>

      {showMobileApply && <a className="mobile-apply button button-lime" href="#register">Register to play <Arrow /></a>}

      <footer id="site-footer" className="site-footer">
        <a className="footer-brand" href="#home"><Logo /><span>Football Salad / Season 01</span></a>
        <div className="footer-socials" role="group" aria-label="Football Salad social media">
          <span>Follow Football Salad</span>
          <a href="https://www.instagram.com/thefootball_saladshow" target="_blank" rel="noopener noreferrer"><InstagramIcon /><span>@thefootball_saladshow</span></a>
          <a href="https://www.youtube.com/@SarthakBose" target="_blank" rel="noopener noreferrer" aria-label="Sarthak Bose on YouTube"><YouTubeIcon /><span>Sarthak on YouTube</span></a>
        </div>
        <a href="#register">Apply to play <Arrow /></a>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;
