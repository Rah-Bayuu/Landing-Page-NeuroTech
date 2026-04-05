// ===== SWIPER =====
new Swiper(".mySwiper", {
  loop: true,
  autoplay: {
    delay: 2500
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true
  }
});


// ===== AOS =====
AOS.init({
  duration: 1000
});


// ===== MENU TOGGLE =====
document.getElementById("menu-toggle").onclick = function () {
  document.getElementById("menu").classList.toggle("active");
};