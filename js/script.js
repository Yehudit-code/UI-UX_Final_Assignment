// Read More button on About page
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("readMoreBtn");
  const extra = document.getElementById("extraInfo");
  if (btn) {
    btn.addEventListener("click", () => {
      extra.style.display = extra.style.display === "none" ? "block" : "none";
    });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-question").forEach(q => {
    q.addEventListener("click", () => {
      const answer = q.nextElementSibling;
      answer.style.display = answer.style.display === "none" ? "block" : "none";
    });
  });
});

// Contact form validation
function validateForm() {
  const email = document.getElementById("email").value;
  if (!email.includes("@") || !email.includes(".")) {
    alert("Please enter a valid email");
    return false;
  }
  return true;
}

const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

document.getElementById("year").textContent = new Date().getFullYear();

