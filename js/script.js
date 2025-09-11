document.addEventListener("DOMContentLoaded", () => {

  // ================================
  // "Read More" button on About page
  // ================================
  const btn = document.getElementById("readMoreBtn");
  const extra = document.getElementById("extraInfo");
  if (btn && extra) {
    btn.addEventListener("click", () => {
      extra.style.display = extra.style.display === "none" ? "block" : "none";
    });
  }

  // ================================
  // FAQ accordion functionality
  // ================================
  document.querySelectorAll(".faq-question").forEach(q => {
    const answer = q.nextElementSibling;
    if (answer) {
      q.addEventListener("click", () => {
        answer.style.display = answer.style.display === "none" ? "block" : "none";
      });
    }
  });

  // ================================
  // Contact form validation
  // ================================
  const emailField = document.getElementById("email");
  const contactForm = document.querySelector(".contact-form");

  function validateForm() {
    if (emailField && (!emailField.value.includes("@") || !emailField.value.includes("."))) {
      alert("Please enter a valid email");
      return false;
    }
    return true;
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      if (!validateForm()) {
        e.preventDefault();
      }
    });
  }

  // ================================
  // Burger menu (mobile navigation)
  // ================================
  const burgerBtn = document.getElementById("burgerBtn");
  const nav = document.getElementById("mainNav");

  if (burgerBtn && nav) {
    burgerBtn.addEventListener("click", () => {
      nav.classList.toggle("show");
    });
  }

  // ================================
  // Footer current year
  // ================================
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // ================================
  // Gallery + Lightbox functionality
  // ================================
  const lightbox = document.getElementById("lightbox");
  const items = document.querySelectorAll(".gallery-item");
  let currentIndex = 0;

  function showItem(index) {
    if (!lightbox || items.length === 0) return;

    if (index < 0) index = items.length - 1;
    if (index >= items.length) index = 0;
    currentIndex = index;

    const item = items[currentIndex];
    const videoUrl = item.dataset.video;

    // Clear previous content
    lightbox.innerHTML = '';

    // Close button
    const close = document.createElement('span');
    close.className = 'close';
    close.innerHTML = '&times;';
    lightbox.appendChild(close);

    // Add image or video
    if (videoUrl) {
      const iframe = document.createElement('iframe');
      iframe.src = videoUrl + "?autoplay=1";
      iframe.frameBorder = "0";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.className = "lightbox-video";
      lightbox.appendChild(iframe);
    } else {
      const imgEl = item.querySelector('img');
      if (imgEl) {
        const img = document.createElement('img');
        img.src = imgEl.src;
        img.alt = imgEl.alt || '';
        img.className = 'lightbox-content';
        lightbox.appendChild(img);
      }
    }

    // Prev/Next buttons
    if (items.length > 1) {
      const prev = document.createElement('a');
      prev.className = 'prev';
      prev.innerHTML = '&#10094;';
      lightbox.appendChild(prev);
      prev.addEventListener('click', (e) => {
        e.stopPropagation();
        showItem(currentIndex - 1);
      });

      const next = document.createElement('a');
      next.className = 'next';
      next.innerHTML = '&#10095;';
      lightbox.appendChild(next);
      next.addEventListener('click', (e) => {
        e.stopPropagation();
        showItem(currentIndex + 1);
      });
    }

    // Show Lightbox
    lightbox.style.display = 'flex';

    close.addEventListener('click', () => lightbox.style.display = 'none');
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.style.display = 'none';
    });
  }

  items.forEach((item, i) => {
    item.addEventListener('click', () => showItem(i));
  });

  // ================================
  // FAQ interactions (accordion + search + deep-link)
  // ================================
  const faqList = document.getElementById('faq-list');
  const searchInput = document.getElementById('faq-search');

  if (faqList) {
    faqList.querySelectorAll('.faq-item').forEach(item => {
      const btn = item.querySelector('.faq-question');
      const ans = item.querySelector('.faq-answer');

      if (!btn || !ans) return;

      const ansId = ans.id || ('ans-' + Math.random().toString(36).slice(2, 8));
      ans.id = ansId;
      btn.setAttribute('aria-controls', ansId);
      btn.setAttribute('aria-expanded', 'false');

      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        faqList.querySelectorAll('.faq-question').forEach(b => {
          if (b !== btn) {
            b.setAttribute('aria-expanded', 'false');
            const otherAns = document.getElementById(b.getAttribute('aria-controls'));
            if (otherAns) otherAns.hidden = true;
            const icon = b.querySelector('.faq-icon');
            if (icon) icon.textContent = '+';
          }
        });

        btn.setAttribute('aria-expanded', String(!expanded));
        ans.hidden = expanded;
        const icon = btn.querySelector('.faq-icon');
        if (icon) icon.textContent = expanded ? '+' : '−';

        const parent = item.id;
        if (!expanded && parent) {
          history.replaceState(null, '', '#' + parent);
        } else {
          history.replaceState(null, '', ' ');
        }
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        const q = searchInput.value.trim().toLowerCase();
        faqList.querySelectorAll('.faq-item').forEach(item => {
          const text = (item.innerText || '').toLowerCase();
          item.style.display = (!q || text.indexOf(q) !== -1) ? '' : 'none';
        });
      });
    }

    // Deep-link handling
    (function openFromHash() {
      const hash = location.hash.replace('#', '');
      if (!hash) return;
      const target = document.getElementById(hash);
      if (target) {
        const btn = target.querySelector('.faq-question');
        const ans = target.querySelector('.faq-answer');
        if (btn && ans) {
          btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
          btn.setAttribute('aria-expanded', 'true');
          ans.hidden = false;
          const icon = btn.querySelector('.faq-icon');
          if (icon) icon.textContent = '−';
        }
      }
    })();
  }

  // ================================
  // ABOUT PAGE - Read More toggle (cards)
  // ================================
  document.querySelectorAll('.btn-readmore').forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('.card');
      if (!card) return;
      const moreText = card.querySelector('.more-text');
      if (!moreText) return;

      if (moreText.hasAttribute('hidden')) {
        moreText.removeAttribute('hidden');
        button.textContent = "SHOW LESS";
      } else {
        moreText.setAttribute('hidden', '');
        button.textContent = "READ MORE";
      }
    });
  });

});
