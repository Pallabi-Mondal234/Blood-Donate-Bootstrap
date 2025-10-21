$(document).ready(function () {
  $('.navbar-toggle').on('click', function () {
    $('.secondary-header-top').toggleClass('active');
    $('.nav-menu').toggleClass('active');
    $('.navbar-toggle').toggleClass('active');
  });
  $('.slider').slick({
    slidesToShow: 2,
    slidesToScroll: 1,
    dots: true,
    speed: 300,
    infinite: true,
    arrows: false,
    autoplay: false,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 1 } }
    ]
  });
});
