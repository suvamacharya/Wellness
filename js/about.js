// About page interactive sections
$(document).ready(function() {
    // Click-based section reveal with animation
    $('.section-trigger').on('click', function() {
        const sectionId = $(this).data('section');
        const content = $('#' + sectionId);
        const icon = $(this).find('.toggle-icon');
        
        // Close other sections (accordion effect)
        $('.section-content').not(content).removeClass('active').slideUp(400);
        $('.toggle-icon').not(icon).removeClass('rotate').text('+');
        
        // Toggle current section
        if (content.hasClass('active')) {
            content.removeClass('active').slideUp(400);
            icon.removeClass('rotate').text('+');
        } else {
            content.addClass('active').slideDown(400);
            icon.addClass('rotate').text('−');
        }
        
        // Scroll to section if needed
        if (!content.hasClass('active')) {
            setTimeout(function() {
                $('html, body').animate({
                    scrollTop: content.offset().top - 150
                }, 500);
            }, 100);
        }
    });

    // Animate stats on scroll
    function animateStats() {
        $('.stat-number').each(function() {
            const $this = $(this);
            const countTo = $this.text();
            
            // Check if already animated
            if ($this.data('animated')) {
                return;
            }
            
            // Check if in viewport
            const elementTop = $this.offset().top;
            const elementBottom = elementTop + $this.outerHeight();
            const viewportTop = $(window).scrollTop();
            const viewportBottom = viewportTop + $(window).height();
            
            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $this.data('animated', true);
                
                // Extract number and suffix (like +, %)
                const matches = countTo.match(/^(\d+)(.*)$/);
                if (matches) {
                    const number = parseInt(matches[1]);
                    const suffix = matches[2];
                    
                    $({ countNum: 0 }).animate({
                        countNum: number
                    }, {
                        duration: 2000,
                        easing: 'swing',
                        step: function() {
                            $this.text(Math.floor(this.countNum) + suffix);
                        },
                        complete: function() {
                            $this.text(number + suffix);
                        }
                    });
                }
            }
        });
    }

    $(window).on('scroll', animateStats);
    animateStats(); // Run on load

    // Add hover effects to sections
    $('.about-section').hover(
        function() {
            $(this).css({
                'transform': 'translateX(5px)',
                'box-shadow': '0 5px 25px rgba(0, 0, 0, 0.15)'
            });
        },
        function() {
            $(this).css({
                'transform': 'translateX(0)',
                'box-shadow': '0 3px 15px rgba(0, 0, 0, 0.1)'
            });
        }
    );

    // Animate stat boxes on hover
    $('.stat-box').each(function(index) {
        $(this).css('animation-delay', (index * 0.1) + 's');
    });

    // Add pulse animation to stats when hovered
    $('.stat-box').hover(
        function() {
            $(this).find('.stat-number').css({
                'transform': 'scale(1.1)',
                'transition': 'transform 0.3s ease'
            });
        },
        function() {
            $(this).find('.stat-number').css('transform', 'scale(1)');
        }
    );

    // Keyboard accessibility for sections
    $('.section-trigger').on('keypress', function(e) {
        if (e.which === 13 || e.which === 32) { // Enter or Space
            e.preventDefault();
            $(this).click();
        }
    });

    // Add tabindex for keyboard navigation
    $('.section-trigger').attr('tabindex', '0');

    // Fade in sections on page load
    $('.about-section').each(function(index) {
        $(this).css({
            'opacity': '0',
            'transform': 'translateY(20px)'
        }).delay(index * 100).animate({
            opacity: 1
        }, 500, function() {
            $(this).css('transform', 'translateY(0)');
        });
    });

    // Auto-expand first section after a delay
    setTimeout(function() {
        $('.section-trigger:first').click();
    }, 1000);

    // Cookie/LocalStorage usage - Save which sections were viewed
    const viewedSections = JSON.parse(localStorage.getItem('viewedSections') || '[]');
    
    $('.section-trigger').on('click', function() {
        const sectionId = $(this).data('section');
        if (!viewedSections.includes(sectionId)) {
            viewedSections.push(sectionId);
            localStorage.setItem('viewedSections', JSON.stringify(viewedSections));
        }
    });

    // Highlight previously viewed sections
    viewedSections.forEach(function(sectionId) {
        const trigger = $(`.section-trigger[data-section="${sectionId}"]`);
        trigger.append(' <span style="color:#50c878;font-size:0.8rem;">✓</span>');
    });

    // Progress tracker
    function updateProgress() {
        const totalSections = $('.section-trigger').length;
        const viewedCount = viewedSections.length;
        const percentage = Math.round((viewedCount / totalSections) * 100);
        
        if (viewedCount > 0 && viewedCount < totalSections) {
            const progressBar = $('<div>')
                .css({
                    'position': 'fixed',
                    'bottom': '20px',
                    'right': '20px',
                    'background': 'white',
                    'padding': '1rem',
                    'border-radius': '10px',
                    'box-shadow': '0 5px 20px rgba(0,0,0,0.2)',
                    'z-index': '1000'
                })
                .html(`
                    <p style="margin:0 0 0.5rem 0;font-weight:600;color:#4a90e2;">Reading Progress</p>
                    <div style="width:200px;height:10px;background:#ecf0f1;border-radius:5px;overflow:hidden;">
                        <div style="width:${percentage}%;height:100%;background:#50c878;transition:width 0.5s ease;"></div>
                    </div>
                    <p style="margin:0.5rem 0 0 0;font-size:0.9rem;color:#666;">${viewedCount}/${totalSections} sections viewed</p>
                `);
            
            $('#progress-tracker').remove();
            progressBar.attr('id', 'progress-tracker');
            $('body').append(progressBar);
        } else if (viewedCount === totalSections) {
            $('#progress-tracker').remove();
        }
    }

    updateProgress();
    
    $('.section-trigger').on('click', function() {
        setTimeout(updateProgress, 100);
    });
});
