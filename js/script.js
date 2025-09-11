// Run after DOM loaded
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
    q.addEventListener("click", () => {
      const answer = q.nextElementSibling;
      if (answer) {
        answer.style.display = answer.style.display === "none" ? "block" : "none";
      }
    });
  });

  // ================================
  // Contact form validation
  // ================================
  const emailField = document.getElementById("email");
  function validateForm() {
    if (emailField && (!emailField.value.includes("@") || !emailField.value.includes("."))) {
      alert("Please enter a valid email");
      return false;
    }
    return true;
  }

  const contactForm = document.querySelector(".contact-form");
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
  // const burger = document.querySelector('.burger');
  // const navLinks = document.querySelector('.nav-links');
  // if (burger && navLinks) {
  //   burger.addEventListener('click', () => {
  //     navLinks.classList.toggle('active');
  //   });
  // }

  const burgerBtn = document.getElementById("burgerBtn");
  const nav = document.getElementById("mainNav");

  burgerBtn.addEventListener("click", () => {
    nav.classList.toggle("show");
  });


  // ================================
  // Footer current year
  // ================================
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // ================================
  // Gallery + Lightbox functionality
  // Supports images and YouTube videos
  // ================================
  const lightbox = document.getElementById("lightbox");
  const items = document.querySelectorAll(".gallery-item");
  let currentIndex = 0;

  // Function to open a gallery item in the Lightbox
  function showItem(index) {
    // Wrap around index
    if (index < 0) index = items.length - 1;
    if (index >= items.length) index = 0;
    currentIndex = index;

    const item = items[currentIndex];
    const videoUrl = item.dataset.video;

    // Clear previous content
    lightbox.innerHTML = '';

    // Create close button
    const close = document.createElement('span');
    close.className = 'close';
    close.innerHTML = '&times;';
    lightbox.appendChild(close);

    // Add image or video depending on type
    if (videoUrl) {
      // Video: YouTube iframe
      const iframe = document.createElement('iframe');
      iframe.src = videoUrl + "?autoplay=1";
      iframe.frameBorder = "0";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.className = "lightbox-video";
      lightbox.appendChild(iframe);
    } else {
      // Image
      const img = document.createElement('img');
      img.src = item.querySelector('img').src;
      img.alt = item.querySelector('img').alt;
      img.className = 'lightbox-content';
      lightbox.appendChild(img);
    }

    // Add Prev / Next buttons if multiple items exist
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

    // Close Lightbox on close button or background click
    close.addEventListener('click', () => lightbox.style.display = 'none');
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.style.display = 'none';
    });
  }

  // Add click event to each gallery item
  items.forEach((item, i) => {
    item.addEventListener('click', () => showItem(i));
  });

});

// English comments only: JS for FAQ interactions (accordion, search, deep-link)
document.addEventListener('DOMContentLoaded', function () {
  const faqList = document.getElementById('faq-list');
  const searchInput = document.getElementById('faq-search');

  // initialize all question buttons
  faqList.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-question');
    const ans = item.querySelector('.faq-answer');

    // ensure accessible attributes
    const ansId = ans.id || ('ans-' + Math.random().toString(36).slice(2, 8));
    ans.id = ansId;
    btn.setAttribute('aria-controls', ansId);
    btn.setAttribute('aria-expanded', 'false');

    // click toggles answer
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      // close other open items (optional: keep this line to have only one open at a time)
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
      ans.hidden = expanded; // if previously open -> hide, else show
      const icon = btn.querySelector('.faq-icon');
      if (icon) icon.textContent = expanded ? '+' : '−';

      // update URL hash for deep-link
      const parent = item.id;
      if (!expanded && parent) {
        history.replaceState(null, '', '#' + parent);
      } else {
        history.replaceState(null, '', ' ');
      }
    });
  });

  // Search/filter functionality (simple keyword match)
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      document.querySelectorAll('.faq-item').forEach(item => {
        const text = (item.innerText || '').toLowerCase();
        if (!q || text.indexOf(q) !== -1) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }

  // Deep-link handling: open item if URL contains hash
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

});

// ================================
// ABOUT PAGE - Read More toggle
// ================================
// Toggle "READ MORE" text for each card
const buttons = document.querySelectorAll('.btn-readmore');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.card');
    const moreText = card.querySelector('.more-text');

    if (moreText.hasAttribute('hidden')) {
      moreText.removeAttribute('hidden');
      button.textContent = "SHOW LESS";
    } else {
      moreText.setAttribute('hidden', '');
      button.textContent = "READ MORE";
    }
  });
});

