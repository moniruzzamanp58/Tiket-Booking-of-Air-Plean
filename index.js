const $documentOn = $(document);
const $windowOn = $(window);

//>> Wow Animation Start <<//
      new WOW().init();
  
$('.slid').slick({
  slidesToShow: 4,
  slidesToScroll: 1,
  infinite: true,
  autoplay: true,
  centerPadding: '10px',
});

var filtered = false;

$('.js-filter').on('click', function(){
  if (filtered === false) {
    $('.slid').slick('slickFilter',':even');
    $(this).text('Unfilter Slides');
    filtered = true;
  } else {
    $('.slid').slick('slickUnfilter');
    $(this).text('Filter Slides');
    filtered = false;
  }
});
	
  initSlider(".mySwiper");

  initSlider(".testimonial-slider", {
    breakpoints: {
      '1200': {slidesPerView:3},
      '992': {slidesPerView:2},
      '576': {slidesPerView:1},
      '0': {slidesPerView:1},
      a11y: false,
    }
  });


    function initSlider(el, options = {}){
      let _slider = new Swiper(el, Object.assign({
      slidesPerView: 3,
      infinite: true,
      slidesToScroll: 1,
      autoplay: true,
      spaceBetween: 30,
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },

      }, options));

      return _slider;
    }


       if($('.brand-slider').length > 0) {
        const brandSlider = new Swiper(".brand-slider", {
            spaceBetween: 30,
            speed: 1300,
            loop: true,
            centeredSlides: true,
            autoplay: {
                delay: 2000,
                disableOnInteraction: false,
            },

            breakpoints: {
                1199: {
                    slidesPerView: 5,
                },
                991: {
                    slidesPerView: 4,
                },
                767: {
                    slidesPerView: 3,
                },
                575: {
                    slidesPerView: 2,
                },
                0: {
                    slidesPerView: 1,
                },
            },
        });
    }

  
    //>> Sticky Header Js Start <<//
  
      $windowOn.on("scroll", function () {
        if ($(this).scrollTop() > 250) {
          $("#header-sticky").addClass("sticky-top");
        } else {
          $("#header-sticky").removeClass("sticky-top");
        }
      }); 

      $documentOn.on('click', '.search-trigger', function(){
        $('#search-warp').toggle();
      });

      $documentOn.on('click', '#search-close', function(){
        $('#search-warp').toggle();
      });