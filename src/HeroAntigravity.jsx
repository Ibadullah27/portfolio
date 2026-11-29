import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

// Optional lookup: the site still builds if the component file has not been added yet.
const modules = import.meta.glob('./components/Antigravity.jsx', { eager: true });
const Antigravity = Object.values(modules)[0]?.default;

const isLightTheme = () => document.documentElement.getAttribute('data-theme') === 'light';

const PHONE = '(max-width: 768px)';
// Softer, smaller particles on phones so the hero text stays readable.
const phoneSettings = { count: 900, magnetRadius: 5, ringRadius: 4, particleSize: 0.45, opacity: 0.45 };

export default function HeroAntigravity() {
  const [hero, setHero] = useState(null);
  const [light, setLight] = useState(isLightTheme);
  const [phone, setPhone] = useState(() => window.matchMedia(PHONE).matches);

  useEffect(() => {
    const query = window.matchMedia(PHONE);
    const update = () => setPhone(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    setHero(document.getElementById('hero'));
    setLight(isLightTheme());
    const observer = new MutationObserver(() => setLight(isLightTheme()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  if (!Antigravity || !hero) return null;

  return createPortal(
    <div className="hero-antigravity" aria-hidden="true">
      <Antigravity
        colors={['#06b6d4', '#10b981', '#6366f1']}
        count={1500}
        magnetRadius={9}
        ringRadius={7}
        particleSize={0.9}
        autoAnimate={true}
        lightMode={light}
        {...(phone ? phoneSettings : {})}
      />
    </div>,
    hero
  );
}
