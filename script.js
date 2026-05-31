const toggle = document.querySelector("[data-mobile-nav-toggle]");
const nav = document.querySelector("#primary-navigation");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });
}

const collectiveCarousel = document.querySelector("[data-collective-carousel]");
const collectiveDots = document.querySelector("[data-collective-dots]");
const collectiveRows = collectiveCarousel ? Array.from(collectiveCarousel.querySelectorAll(".collective-row")) : [];
let collectiveShellsWrapped = false;
let collectiveSwiper = null;
let collectiveSwiperEl = null;

const ensureCollectiveShells = () => {
  if (!collectiveCarousel || collectiveShellsWrapped) return;
  const cards = Array.from(collectiveCarousel.querySelectorAll("[data-collective-card]"));
  cards.forEach((card) => {
    if (card.parentElement?.classList.contains("collective-card-shell")) return;
    const shell = document.createElement("div");
    shell.className = "collective-card-shell";
    card.parentNode.insertBefore(shell, card);
    shell.appendChild(card);
  });
  collectiveShellsWrapped = true;
};

const buildSwiperMarkup = () => {
  if (!collectiveCarousel) return null;

  const existing = collectiveCarousel.querySelector(".collective-mobile-swiper");
  if (existing) return existing;

  const swiperEl = document.createElement("div");
  swiperEl.className = "swiper collective-mobile-swiper";

  const wrapper = document.createElement("div");
  wrapper.className = "swiper-wrapper";

  const shells = Array.from(collectiveCarousel.querySelectorAll(".collective-card-shell"));
  shells.forEach((shell) => {
    const slide = document.createElement("div");
    slide.className = "swiper-slide";
    slide.appendChild(shell.cloneNode(true));
    wrapper.appendChild(slide);
  });

  swiperEl.appendChild(wrapper);
  swiperEl.appendChild(collectiveDots);
  collectiveCarousel.prepend(swiperEl);
  return swiperEl;
};

const destroySwiperMarkup = () => {
  if (!collectiveSwiperEl) return;
  collectiveSwiperEl.remove();
  collectiveSwiperEl = null;
};

const updateCollectiveMode = () => {
  const mobile = window.matchMedia("(max-width: 767px)").matches;

  if (mobile) {
    ensureCollectiveShells();
    collectiveRows.forEach((row) => {
      row.hidden = true;
    });
    collectiveSwiperEl = buildSwiperMarkup();
    if (collectiveDots) {
      collectiveDots.hidden = false;
    }
    if (window.Swiper && collectiveSwiperEl && !collectiveSwiper) {
      collectiveSwiper = new Swiper(collectiveSwiperEl, {
        slidesPerView: 1,
        centeredSlides: false,
        spaceBetween: 16,
        loop: false,
        autoHeight: true,
        pagination: {
          el: collectiveDots,
          clickable: true,
        },
        on: {
          init() {
            this.slideTo(0, 0);
          },
        },
      });
    }
  } else {
    collectiveRows.forEach((row) => {
      row.hidden = false;
    });
    if (collectiveSwiper) {
      collectiveSwiper.destroy(true, true);
      collectiveSwiper = null;
    }
    destroySwiperMarkup();
    if (collectiveDots) {
      collectiveDots.hidden = true;
    }
  }
};

if (collectiveCarousel && collectiveDots) {
  updateCollectiveMode();
  window.addEventListener("resize", () => {
    updateCollectiveMode();
  });
}
