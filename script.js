/* ── Hamburger menu ── */
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('navLinks');
    hamburger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open);
    });
    // Close nav when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', false);
      });
    });

    /* ── Scroll-to-top ── */
    const scrollTopBtn = document.getElementById('scrollTop');
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
    });
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    /* ── Intersection Observer — service cards ── */
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 100);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.service-card').forEach(c => observer.observe(c));

    /* ── Form submission ── */
    const form       = document.getElementById('quoteForm');
    const successMsg = document.getElementById('successMsg');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const btn = form.querySelector('.form-submit');
      btn.textContent = 'Sending…';
      btn.disabled = true;
      // Simulate async submission
      setTimeout(() => {
        successMsg.style.display = 'block';
        form.reset();
        btn.textContent = 'Get My Free Quote →';
        btn.disabled = false;
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 1200);
    });

    /* ── Set minimum date to today ── */
    const dateInput = document.getElementById('moveDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);