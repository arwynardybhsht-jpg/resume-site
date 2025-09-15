// اسکرول نرم برای منو
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// افکت اسکرول با Intersection Observer
const elements = document.querySelectorAll('.fade-in, .slide-in');
const options = { threshold: 0.2 };

const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      obs.unobserve(entry.target);
    }
  });
}, options);

elements.forEach(el => observer.observe(el));
