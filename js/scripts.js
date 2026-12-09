/*!
    Title: Dev Portfolio Template
    Version: 1.2.2
    Last Change: 03/25/2020
    Author: Ryan Fitzgerald
    Repo: https://github.com/RyanFitzgerald/devportfolio-template
    Issues: https://github.com/RyanFitzgerald/devportfolio-template/issues

    Description: This file contains all the scripts associated with the single-page
    portfolio website.
*/

(function($) {

    // Show current year
    $("#current-year").text(new Date().getFullYear());

    // Remove no-js class
    $('html').removeClass('no-js');

    // Height of the fixed navigation bar, used to offset anchor scrolling
    var navOffset = 96;

    // Animate to section when nav is clicked
    $('header a').click(function(e) {

        // Treat as normal link if no-scroll class
        if ($(this).hasClass('no-scroll')) return;

        var heading = $(this).attr('href');

        // Only intercept in-page anchors
        if (!heading || heading.charAt(0) !== '#') return;

        var target = $(heading);
        if (!target.length) return;

        e.preventDefault();
        var scrollDistance = Math.max(0, target.offset().top - navOffset);

        $('html, body').animate({
            scrollTop: scrollDistance + 'px'
        }, 650);

        // Hide the menu once clicked if mobile
        if ($('header').hasClass('active')) {
            $('header, body').removeClass('active');
        }
    });

    // Highlight the nav item of the section currently in view
    if ('IntersectionObserver' in window) {
        var sectionLinks = $('header a').filter(function() {
            var href = $(this).attr('href');
            return href && href.charAt(0) === '#';
        });

        var sections = sectionLinks.map(function() {
            return document.querySelector($(this).attr('href'));
        }).get().filter(function(section) {
            return !!section;
        });

        var spy = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (!entry.isIntersecting) return;
                sectionLinks.removeClass('is-current');
                sectionLinks.filter('[href="#' + entry.target.id + '"]').addClass('is-current');
            });
        }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

        sections.forEach(function(section) {
            spy.observe(section);
        });
    }

    // Scroll to top
    $('#to-top').click(function() {
        $('html, body').animate({
            scrollTop: 0
        }, 500);
    });

    // Scroll to first element
    $('#lead-down span').click(function() {
        var next = $('#lead').next();
        if (!next.length) return;
        $('html, body').animate({
            scrollTop: Math.max(0, next.offset().top - navOffset) + 'px'
        }, 500);
    });

    // Keyboard support for the custom scroll controls
    $('#lead-down span, #to-top').on('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            $(this).trigger('click');
        }
    });

    // Close the mobile menu with Escape
    $(document).on('keydown', function(e) {
        if (e.key === 'Escape') {
            $('header, body').removeClass('active');
        }
    });

    // Create timeline
    $('#experience-timeline').each(function() {

        $this = $(this); // Store reference to this
        $userContent = $this.children('div'); // user content

        // Create each timeline block
        $userContent.each(function() {
            $(this).addClass('vtimeline-content').wrap('<div class="vtimeline-point"><div class="vtimeline-block"></div></div>');
        });

        // Add icons to each block
        $this.find('.vtimeline-point').each(function() {
            $(this).prepend('<div class="vtimeline-icon"><i class="fa fa-map-marker"></i></div>');
        });

        // Add dates to the timeline if exists
        $this.find('.vtimeline-content').each(function() {
            var date = $(this).data('date');
            if (date) { // Prepend if exists
                $(this).parent().prepend('<span class="vtimeline-date">'+date+'</span>');
            }
        });

    });

    // Open mobile menu
    $('#mobile-menu-open').click(function() {
        $('header, body').addClass('active');
    });

    // Close mobile menu
    $('#mobile-menu-close').click(function() {
        $('header, body').removeClass('active');
    });

    // Keyboard support for the mobile menu controls
    $('#mobile-menu-open, #mobile-menu-close').on('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            $(this).trigger('click');
        }
    });

    // Load additional projects
    $('#view-more-projects').click(function(e){
        e.preventDefault();
        $(this).fadeOut(300, function() {
            $('#more-projects').fadeIn(300);
        });
    });

})(jQuery);
