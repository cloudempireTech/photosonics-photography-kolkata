document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  // Mobile Drawer
  const hb = document.querySelector('.hamburger-btn');
  const drawer = document.querySelector('.nav-links-drawer');
  if (hb && drawer) {
    hb.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      hb.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      drawer.classList.remove('open');
      hb.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }));
  }

  // Mandatory Scroll Glide Observer
  const glideEls = document.querySelectorAll('.glide-in');
  if (glideEls.length) {
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          o.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    glideEls.forEach(el => obs.observe(el));
  }

  // Animated Stat Counters
  document.querySelectorAll('.stat-counter').forEach(el => {
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const target = parseFloat(el.dataset.target || el.textContent);
        const isDecimal = target % 1 !== 0;
        const t0 = performance.now();
        const dur = 1400;
        function step(now) {
          const p = Math.min((now - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = target * eased;
          el.textContent = isDecimal ? val.toFixed(1) : Math.floor(val).toLocaleString();
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
        }
        requestAnimationFrame(step);
        o.unobserve(el);
      });
    }, { threshold: 0.2 });
    obs.observe(el);
  });

  // Dynamic Typewriter
  const tw = document.querySelector('.dynamic-typewriter');
  if (tw) {
    const phrases = [
      'Bengali Wedding Stories.',
      'Candid Emotions & Pre-Weddings.',
      'Milestone & Event Coverage.',
      'Timeless Portraits in Kolkata.'
    ];
    let pi = 0, ci = 0, del = false;
    function tick() {
      const cur = phrases[pi];
      tw.textContent = del ? cur.slice(0, --ci) : cur.slice(0, ++ci);
      let wait = del ? 35 : 65;
      if (!del && ci === cur.length) { del = true; wait = 1800; }
      else if (del && ci === 0) { del = false; pi = (pi + 1) % phrases.length; wait = 350; }
      setTimeout(tick, wait);
    }
    tick();
  }

  // Filter Rail (Services & Gallery)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterItems = document.querySelectorAll('[data-category]');
  if (filterBtns.length && filterItems.length) {
    filterBtns.forEach(btn => btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      const f = btn.dataset.filter;
      filterItems.forEach(item => {
        const show = f === 'all' || item.dataset.category === f;
        item.style.display = show ? 'flex' : 'none';
        if (show) item.classList.add('in-view');
      });
    }));
  }

  // Video Control
  const vid = document.querySelector('.hero-video');
  const vBtn = document.querySelector('.video-control-btn');
  if (vid && vBtn) {
    vBtn.addEventListener('click', () => {
      if (vid.paused) {
        vid.play();
        vBtn.innerHTML = '<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';
      } else {
        vid.pause();
        vBtn.innerHTML = '<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
      }
    });
  }

  // WhatsApp Inquiry Form Handler
  document.querySelectorAll('.wa-enquiry-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = (form.querySelector('[name="name"]')?.value || '').trim();
      const eventType = (form.querySelector('[name="purpose"]')?.value || 'Wedding Photography').trim();
      const eventDate = (form.querySelector('[name="date"]')?.value || '').trim();
      const venue = (form.querySelector('[name="venue"]')?.value || '').trim();
      const msg = (form.querySelector('[name="message"]')?.value || '').trim();
      const lines = [
        `Namaste Shubho Da (Photosonics Photography)!`,
        `Name: ${name || 'Guest'}`,
        `Coverage Type: ${eventType}`,
        eventDate ? `Event Date: ${eventDate}` : '',
        venue ? `Venue / Locality: ${venue}` : '',
        msg ? `Notes: ${msg}` : ''
      ].filter(Boolean).join('\n');
      window.open(`https://wa.me/917980344631?text=${encodeURIComponent(lines)}`, '_blank', 'noopener');
    });
  });
});
