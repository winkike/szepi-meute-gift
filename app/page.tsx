'use client';

import { useEffect, useState, type CSSProperties } from 'react';

const eventDate = new Date('2027-07-16T21:00:00+02:00');

export default function Home() {
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  function revealGift() {
    setOpen(true);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const whisper = new SpeechSynthesisUtterance('Just an ordinary day... I heard you say...');
      whisper.lang = 'en-US';
      whisper.rate = 0.78;
      whisper.pitch = 0.62;
      whisper.volume = 0.42;
      window.speechSynthesis.speak(whisper);
    }
  }

  const remaining = Math.max(0, eventDate.getTime() - now);
  const units = [
    ['NAP', Math.floor(remaining / 86400000)],
    ['ÓRA', Math.floor(remaining / 3600000) % 24],
    ['PERC', Math.floor(remaining / 60000) % 60],
    ['MP', Math.floor(remaining / 1000) % 60],
  ] as const;

  return (
    <main>
      <header>
        <span>HOLIDAY DROP / 2026</span>
        <span>● PRIVATE TRANSMISSION</span>
      </header>

      <section className="hero">
        <p>A SPECIAL DELIVERY FOR SZEPI</p>
        <h1>
          SZЕPI<span>.</span>
          <em>FEEL THE<br />BEAT.</em>
        </h1>
        <p className="intro">
          Van, amit nem lehet becsomagolni.<br />
          Csak átélni. <b>Hangosra fel.</b>
        </p>
        <button onClick={revealGift}>
          {open ? 'TRANSMISSION UNLOCKED' : '✳ NYISD KI AZ AJÁNDÉKOD'}
        </button>
        <div className="equalizer">
          {Array.from({ length: 31 }, (_, i) => (
            <i key={i} style={{ '--i': i } as CSSProperties} />
          ))}
        </div>
      </section>

      {open && (
        <section className="gift">
          <p>THE GIFT / 001</p>
          <h2>MEUTE<span>.</span></h2>
          <h3>TECHNO. BUT MAKE IT BRASS.</h3>

          <div className="meute-visual">
            <img
              src="https://img.youtube.com/vi/NYtjttnp1Rs/maxresdefault.jpg"
              alt="MEUTE élő koncerten"
            />
            <div className="visual-caption">THE SOUND OF MEUTE / LIVE ENERGY</div>
          </div>

          <div className="music-player">
            <div>
              <small>PRESS PLAY / TURN IT UP</small>
              <h3>A KIVÁLASZTOTT RÉSZ / LOOP</h3>
              <p>YouTube-részlet · 1:12-től ismételve</p>
            </div>
            <div className="video-frame">
              <iframe
                src="https://www.youtube-nocookie.com/embed/NYtjttnp1Rs?start=75&end=90&autoplay=1&loop=1&playlist=NYtjttnp1Rs&rel=0"
                title="MEUTE - Simplon (official video)"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>

          <article>
            <small>LIVE / VESZPRÉM</small>
            <h2>MEUTE</h2>
            <div className="details">
              <p><small>DÁTUM</small><br /><b>2027. JÚLIUS 16.</b></p>
              <p><small>KEZDÉS</small><br /><b>21:00</b></p>
              <p><small>HELYSZÍN</small><br /><b>HISTÓRIA KERT</b></p>
              <p><small>VÁROS</small><br /><b>VESZPRÉM</b></p>
            </div>
            <p><small>BELÉPŐ</small><br /><b>ÁLLÓHELY</b></p>
          </article>

          <p className="message">
            Szepi, ez most nem egy tárgy.<br />
            Ez egy este, amit majd együtt emlegetünk.<br />
            <b>Boldog karácsonyt!</b>
          </p>

          <p className="count">
            {units.map(([name, value]) => (
              <span key={name}>
                <b>{String(value).padStart(2, '0')}</b>
                <small>{name}</small>
              </span>
            ))}
          </p>

          <p className="note">
            A jegyet külön kapod meg — ez az oldal csak a meglepetés.
          </p>
        </section>
      )}

      <footer>
        TURN IT UP. FEEL IT ALL. — MADE FOR SZEPI · CHRISTMAS 2026
      </footer>
      <aside>Személyes ajándékoldal · Nem hivatalos MEUTE-weboldal.</aside>
    </main>
  );
}
