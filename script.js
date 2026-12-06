$(document).ready(function() {
    $('#mobile_btn').on('click', function () {
        $('#mobile_menu').toggleClass('active');
        $('#mobile_btn').find('i').toggleClass('fa-x');
    });

    const sections = $('section');
    const navItems = $('.nav-item');

    $(window).on('scroll', function () {
        const header = $('header');
        const scrollPosition = $(window).scrollTop() - header.outerHeight();

        let activeSectionIndex = 0;

        if (scrollPosition <= 0) {
            header.css('box-shadow', 'none');
        } else {
            header.css('box-shadow', '5px 1px 5px rgba(0, 0, 0, 0.1)');
        }

        sections.each(function(i) {
            const section = $(this);
            const sectionTop = section.offset().top - 96;
            const sectionBottom = sectionTop+ section.outerHeight();

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                activeSectionIndex = i;
                return false;
            }
        })

        navItems.removeClass('active');
        $(navItems[activeSectionIndex]).addClass('active');
    });

    
    ScrollReveal().reveal('#cta', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('.pro', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

        ScrollReveal().reveal('#testimonial_b', {
        origin: 'left',
        duration: 1000,
        distance: '20%'
    })

    ScrollReveal().reveal('.feedback', {
        origin: 'right',
        duration: 1000,
        distance: '20%'
    })
});
// lightbox
const galleryImages = document.querySelectorAll('.gallery-img');
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-img');
const closeButton = document.querySelector('#lightbox-close');

// Abrir imagem
galleryImages.forEach((image) => {
    image.addEventListener('click', () => {
        lightboxImage.src = image.dataset.full;
        lightboxImage.alt = image.alt;
        lightbox.classList.add('active');
    });
});

// Fechar pelo botão
closeButton.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

// Fechar clicando no fundo
lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

// Fechar pressionando ESC
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        lightbox.classList.remove('active');
    }
});