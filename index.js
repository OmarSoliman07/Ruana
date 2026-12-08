let burger = document.getElementById("burger");
let sideNav = document.getElementById("side-nav");
let sideLinks = document.querySelectorAll(".sideLink");
let closebtn = document.getElementById("close-btn");
let topBanner = document.querySelector(".topBanner");
const accountBtn = document.querySelector(".topBar-account");
const accountMenu = document.getElementById("account-menu");
const notifBtn = document.getElementById("notification-btn");
const notifMenu = document.getElementById("notification-menu");
let quickActionsSwiper = null;
let quickLinksSwiper = null;
const modalButtons = document.querySelectorAll('[data-bs-target="#systemInfoModal"]');

burger?.addEventListener("click", function () {
    if (!sideNav) return;
    if (window.innerWidth < 768) {
        const isHidden = sideNav.classList.contains("d-none");
        sideNav.classList.toggle("d-none", !isHidden);
        sideNav.classList.toggle("d-flex", isHidden);
    } else {
        sideNav.classList.toggle("d-md-none");
    }
});

sideLinks.forEach(function (Link) {
    Link.addEventListener("click", function () {
        sideLinks.forEach(function (item) {
            item.classList.remove("active");
        });
        Link.classList.add("active");
    });
});

closebtn?.addEventListener("click", function () {
    topBanner?.classList.add("d-none");
});

const mainSlider = new Swiper(".main-slider", {
    loop: true,
    slidesPerView: 1,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
});

let cardsSwiper = null;
const mobileQuery = window.matchMedia("(max-width: 767.98px)");

function toggleCardsSwiper(e) {
    if (e.matches && !cardsSwiper && document.querySelector(".cards-swiper")) {
        cardsSwiper = new Swiper(".cards-swiper", {
            slidesPerView: 2,
            spaceBetween: 12,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".cards-swiper .swiper-pagination",
                clickable: true,
            },
        });
    } else if (!e.matches && cardsSwiper) {
        cardsSwiper.destroy(true, true);
        cardsSwiper = null;
    }
}

toggleCardsSwiper(mobileQuery);
mobileQuery.addEventListener("change", toggleCardsSwiper);

function toggleQuickActionsSwiper(e) {
    if (e.matches) {
        if (!quickActionsSwiper && document.querySelector(".quick-actions-swiper")) {
            quickActionsSwiper = new Swiper(".quick-actions-swiper", {
                slidesPerView: 2,
                spaceBetween: 12,
                autoplay: {
                    delay: 3000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: ".quick-actions-pagination",
                    clickable: true,
                },
            });
        }

        if (!quickLinksSwiper && document.querySelector(".quick-links-swiper")) {
            quickLinksSwiper = new Swiper(".quick-links-swiper", {
                slidesPerView: 2,
                spaceBetween: 12,
                autoplay: {
                    delay: 3000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: ".quick-links-pagination",
                    clickable: true,
                },
            });
        }
    } else {
        if (quickActionsSwiper) {
            quickActionsSwiper.destroy(true, true);
            quickActionsSwiper = null;
        }
        if (quickLinksSwiper) {
            quickLinksSwiper.destroy(true, true);
            quickLinksSwiper = null;
        }
    }
}

toggleQuickActionsSwiper(mobileQuery);
mobileQuery.addEventListener("change", toggleQuickActionsSwiper);

modalButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const { img, title, desc } = btn.dataset;
        modalAppImage.src = img;
        modalAppTitle.textContent = title;
        modalAppDesc.textContent = desc;
    });
});






