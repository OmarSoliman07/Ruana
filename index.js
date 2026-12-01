let burger = document.getElementById("burger");
let sideNav = document.getElementById("side-nav");
let sideLinks = document.querySelectorAll(".sideLink");
let closebtn= document.getElementById("close-btn");
let topBanner= document.querySelector(".topBanner");
const accountBtn = document.querySelector(".topBar-account");
const accountMenu = document.getElementById("account-menu");
const notifBtn = document.getElementById("notification-btn");
const notifMenu = document.getElementById("notification-menu");
const infoModal = document.getElementById("info-modal");
const closeInfoModalBtn = document.getElementById("close-info-modal");
const infoModalTitle = document.getElementById("info-modal-title");
const infoModalDesc = document.getElementById("info-modal-desc");
const infoLogo = document.querySelectorAll(".info-logo");


burger.addEventListener("click",function(){
    sideNav.classList.toggle("d-none")
    sideNav.classList.toggle("d-md-none")
})

sideLinks.forEach(function (Link){
    Link.addEventListener("click", function(even){
       
        sideLinks.forEach(function(item){
            item.classList.remove("active");
        });
        Link.classList.add("active");
    });
});

closebtn.addEventListener("click",function(){
    topBanner.classList.add("d-none");
});






function openNotificationMenu() {
  notifMenu.classList.add("show");
  notifBtn.classList.add("open");
}

function closeNotificationMenu() {
  notifMenu.classList.remove("show");
  notifBtn.classList.remove("open");
}

notifBtn.addEventListener("click", function (e) {
  e.stopPropagation();

  notifMenu.classList.contains("show") ? closeNotificationMenu() : openNotificationMenu();
});






function openAccountMenu() {
  accountMenu.classList.add("show");
  accountBtn.classList.add("open");
}

function closeAccountMenu() {
  accountMenu.classList.remove("show");
  accountBtn.classList.remove("open");
}
accountBtn.addEventListener("click", function (e) {
  e.stopPropagation();
  accountMenu.classList.contains("show") ? closeAccountMenu() : openAccountMenu();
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
  if (e.matches && !cardsSwiper) {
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





let quickActionsSwiper = null;
const quickMobileQuery = window.matchMedia("(max-width: 767.98px)");

function toggleQuickActionsSwiper(e) {
  if (e.matches && !quickActionsSwiper) {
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
  } else if (!e.matches && quickActionsSwiper) {
    quickActionsSwiper.destroy(true, true);
    quickActionsSwiper = null;
  }
}

toggleQuickActionsSwiper(quickMobileQuery);
quickMobileQuery.addEventListener("change", toggleQuickActionsSwiper);








infoLogo.forEach(function (logo) {
  logo.addEventListener("click", function () {
    infoModal.classList.add("d-flex");
    infoModal.classList.remove("d-none");
  });
});

closeInfoModalBtn.addEventListener("click", function () {
  infoModal.classList.remove("d-flex");
  infoModal.classList.add("d-none");
});