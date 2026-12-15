const year = document.getElementById("year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const menuBtn = document.querySelector(".menu-btn");
const mobileNav = document.getElementById("mobile-nav");

menuBtn?.addEventListener("click", () => {
  const open = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", String(!open));
  mobileNav.hidden = open;
});

mobileNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    menuBtn?.setAttribute("aria-expanded", "false");
  });
});

const toTop = document.querySelector(".to-top");
const toggleToTop = () => {
  toTop?.classList.toggle("is-visible", window.scrollY > 280);
};
toggleToTop();
window.addEventListener("scroll", toggleToTop, { passive: true });

requestAnimationFrame(() => {
  document.body.classList.add("is-ready");
});
