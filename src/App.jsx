import React, { useState } from 'react';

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
  return <img className="brand-logo" src="/images/logo.png" alt="The Football Salad" />;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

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
              <a className="button button-lime" href="#register">Apply to play <Arrow /></a>
              <a className="hero-secondary" href="#game">See how the game works <span>↓</span></a>
            </div>
          </div>
          <div className="hero-bottom page-wrap"><span>Open to players aged 16+</span><span>3 contestants / episode</span><span className="hero-scroll">Scroll to explore ↓</span></div>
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
            <a className="host-social" href="https://www.instagram.com/sarthak_bose_/" target="_blank" rel="noreferrer">Meet Sarthak on Instagram <Arrow diagonal /></a>
          </div>
        </section>

        <section id="questions" className="faq-section section-pad">
          <div className="page-wrap faq-grid">
            <div className="faq-heading"><p className="eyebrow"><span className="eyebrow-index">04</span> Before you apply</p><h2>Good to<br /><span>know.</span></h2><p>Have a question that isn’t here? Send us a message on Instagram.</p><a className="host-social" href="https://www.instagram.com/sarthak_bose_/" target="_blank" rel="noreferrer">Message the team <Arrow diagonal /></a></div>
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
              <p className="eyebrow"><span className="eyebrow-index">05</span> Player registration</p>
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

      <footer className="site-footer">
        <a className="footer-brand" href="#home"><Logo /><span>Football Salad / Season 01</span></a>
        <a href="#register">Apply to play <Arrow /></a>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;
