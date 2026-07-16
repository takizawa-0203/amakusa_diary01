$(function() {
    $('.openbtn').on('click', function() {
        // メニューの開閉処理
        $('#js_nav').toggleClass('is-active');    
        $('#js_overlay').toggleClass('is-active');  
        $('body').toggleClass('no-scroll');        
        if ($('#js_nav').hasClass('is-active')) {
            $('.openbtn_text').text('CLOSE');
        } else {
            $('.openbtn_text').text('MENU');
        }
    });

    $('#js_overlay, #g-navi a').on('click', function() {
        $('#js_nav').removeClass('is-active');    
        $('#js_overlay').removeClass('is-active');
        $('body').removeClass('no-scroll');
        $('.openbtn_text').text('MENU');
});
});

$(document).ready(function() {

    $('.slider').slick({
        centerMode: true,           
        centerPadding: '15%',      
        slidesToShow: 1,          
        infinite: true,         
        speed: 400,               
        arrows: true,             
        prevArrow: '<button class="carousel-arrow carousel-arrow-prev">◀</button>',
        nextArrow: '<button class="carousel-arrow carousel-arrow-next">▶</button>',
        dots: true,  
        
        responsive: [
            {
                breakpoint: 768,   
                settings: {
                    centerPadding: '10%'
                }
            }
        ]
    });
});


$(function() {
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        var href = $(this).attr("href");
        var target = $(href === "#" || href === "" ? 'html' : href);
        if (target.length) {
            var position = target.offset().top;
            window.scrollTo({
                top: position,
                behavior: 'smooth'
            });
        }
    });
});
