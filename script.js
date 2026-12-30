// Small progressive enhancement: reveal sections as they enter the viewport.
const revealTargets = document.querySelectorAll(
  ".statement, .chapter, .work-card, .next-grid > div, .closing"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}
