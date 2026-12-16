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

const timelineWrap = document.querySelector(".timeline-wrap");
const timelineTrack = document.querySelector(".timeline-track");
const timelineRoute = document.querySelector(".timeline-route");
const timelineStops = [...document.querySelectorAll(".timeline > li")];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const pinOffset = 14;
const stopDelay = 340;
let revealQueue = 0;

const sizeTrack = () => {
  const lastStop = timelineStops.at(-1);
  if (!timelineTrack || !lastStop) {
    return;
  }
  timelineTrack.style.height = `${lastStop.offsetTop + pinOffset}px`;
  timelineTrack.style.bottom = "auto";
};

const paintRoute = () => {
  if (!timelineRoute || !timelineStops.length) {
    return;
  }

  sizeTrack();
  timelineStops.forEach((stop) => stop.classList.remove("is-current"));
  const lastIn = [...timelineStops].reverse().find((stop) => stop.classList.contains("is-in"));
  if (!lastIn) {
    timelineRoute.style.height = "0px";
    return;
  }

  lastIn.classList.add("is-current");
  const index = timelineStops.indexOf(lastIn);
  const pin = lastIn.offsetTop + pinOffset;
  const next = timelineStops[index + 1];
  if (!next) {
    timelineRoute.style.height = `${pin}px`;
    return;
  }

  const rect = lastIn.getBoundingClientRect();
  const progress = Math.min(
    1,
    Math.max(0.18, (window.innerHeight * 0.82 - rect.top) / Math.max(rect.height, 1))
  );
  timelineRoute.style.height = `${pin + progress * (next.offsetTop + pinOffset - pin)}px`;
};

const revealRoute = () => {
  if (!timelineWrap || !timelineStops.length) {
    return;
  }

  if (reduceMotion) {
    timelineStops.forEach((stop) => stop.classList.add("is-in"));
    timelineStops.at(-1)?.classList.add("is-current");
    timelineRoute.style.height = `${Math.max(0, timelineWrap.offsetHeight - 26)}px`;
    return;
  }

  const trigger = window.innerHeight * 0.74;
  timelineStops.forEach((stop) => {
    if (stop.classList.contains("is-in") || stop.classList.contains("is-queued")) {
      return;
    }
    if (stop.getBoundingClientRect().top < trigger) {
      stop.classList.add("is-queued");
      const delay = revealQueue * stopDelay;
      revealQueue += 1;
      window.setTimeout(() => {
        stop.classList.add("is-in");
        paintRoute();
      }, delay);
    }
  });
  paintRoute();
};

revealRoute();
window.addEventListener("scroll", revealRoute, { passive: true });
window.addEventListener("resize", revealRoute);
