$(document).ready(function() {
    // Initialize Tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Smooth Scrolling
    $('a.nav-link[href^="#"]').on('click', function(e) {
        e.preventDefault();
        const target = this.hash;
        const $target = $(target);
        if ($target.length) {
            $('html, body').stop().animate({
                'scrollTop': $target.offset().top - 70
            }, 800, 'swing');
        }
    });

    // Form Submission
    $("#form").submit(function(e) {
        e.preventDefault();
        const btn = $(this).find('button');
        const originalText = btn.text();
        
        btn.prop('disabled', true).html('<span class="spinner-border spinner-border-sm me-2"></span>Sending...');
        
        setTimeout(() => {
            alert("Thank you! Your message has been sent successfully.");
            btn.prop('disabled', false).text(originalText);
            this.reset();
        }, 1500);
    });

    // Scroll Reveal Animation (Refined)
    const revealOnScroll = () => {
        $('section').each(function() {
            const topOfElement = $(this).offset().top;
            const bottomOfWindow = $(window).scrollTop() + $(window).height();
            if (bottomOfWindow > topOfElement + 50) {
                $(this).css({
                    'opacity': '1',
                    'transform': 'translateY(0)'
                });
            }
        });
    };
    
    // Initial state for sections
    $('section').css({
        'opacity': '0',
        'transform': 'translateY(20px)',
        'transition': 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
    });
    
    // Trigger initial reveal
    setTimeout(revealOnScroll, 200);
    $(window).on('scroll', revealOnScroll);
});

