// Doctors page with interactive details reveal
$(document).ready(function() {
    // Click to reveal doctor details
    $('.view-details-btn').on('click', function() {
        const doctorId = $(this).data('doctor');
        const details = $('#details-' + doctorId);
        const button = $(this);
        
        // Toggle details
        if (details.hasClass('active')) {
            details.removeClass('active').slideUp(500);
            button.text('View Details');
        } else {
            // Close other details
            $('.doctor-details').removeClass('active').slideUp(500);
            $('.view-details-btn').text('View Details');
            
            // Open current details
            details.addClass('active').slideDown(500);
            button.text('Hide Details');
            
            // Scroll to doctor card
            $('html, body').animate({
                scrollTop: button.closest('.doctor-card').offset().top - 100
            }, 500);
        }
    });

    // Animate doctor cards on page load
    $('.doctor-card').each(function(index) {
        $(this).css({
            'opacity': '0',
            'transform': 'translateY(30px)'
        }).delay(index * 150).animate({
            opacity: 1
        }, 600, function() {
            $(this).css('transform', 'translateY(0)');
        });
    });

    // Hover effect for doctor cards
    $('.doctor-card').hover(
        function() {
            $(this).find('.doctor-placeholder').css({
                'transform': 'scale(1.1) rotate(5deg)',
                'transition': 'all 0.3s ease'
            });
        },
        function() {
            $(this).find('.doctor-placeholder').css({
                'transform': 'scale(1) rotate(0deg)'
            });
        }
    );

    // Star rating animation
    $('.rating').each(function() {
        const stars = $(this).text();
        $(this).css({
            'opacity': '0',
            'display': 'inline-block'
        });
        
        let delay = 0;
        const originalText = stars;
        $(this).text('');
        
        for (let i = 0; i < originalText.length; i++) {
            const star = $('<span>')
                .text(originalText[i])
                .css({
                    'opacity': '0',
                    'display': 'inline-block',
                    'transform': 'scale(0)'
                });
            
            $(this).append(star);
            
            setTimeout((function(element) {
                return function() {
                    element.css({
                        'opacity': '1',
                        'transform': 'scale(1)',
                        'transition': 'all 0.3s ease'
                    });
                };
            })(star), delay);
            
            delay += 100;
        }
        
        $(this).css('opacity', '1');
    });

    // Review reveal animation when details are shown
    $('.view-details-btn').on('click', function() {
        const doctorId = $(this).data('doctor');
        const details = $('#details-' + doctorId);
        
        if (details.hasClass('active')) {
            setTimeout(function() {
                details.find('.review').each(function(index) {
                    $(this).css({
                        'opacity': '0',
                        'transform': 'translateX(-20px)'
                    }).delay(index * 200).animate({
                        opacity: 1
                    }, 400, function() {
                        $(this).css('transform', 'translateX(0)');
                    });
                });
            }, 300);
        }
    });

    // Filter/search functionality (bonus feature)
    const searchBar = $('<div>')
        .css({
            'text-align': 'center',
            'margin': '2rem 0',
            'padding': '0 20px'
        })
        .html(`
            <input type="text" id="doctor-search" placeholder="Search doctors by name or specialty..." 
                style="width:100%;max-width:500px;padding:1rem;border:2px solid #ddd;border-radius:50px;
                font-size:1rem;transition:all 0.3s ease;">
        `);
    
    $('.doctors-grid').before(searchBar);

    $('#doctor-search').on('input', function() {
        const searchTerm = $(this).val().toLowerCase();
        
        $('.doctor-card').each(function() {
            const name = $(this).find('h3').text().toLowerCase();
            const specialty = $(this).find('.specialty').text().toLowerCase();
            const qualifications = $(this).find('.qualifications').text().toLowerCase();
            
            if (name.includes(searchTerm) || specialty.includes(searchTerm) || qualifications.includes(searchTerm)) {
                $(this).fadeIn(400);
            } else {
                $(this).fadeOut(400);
            }
        });
    });

    $('#doctor-search').on('focus', function() {
        $(this).css('border-color', '#4a90e2');
    }).on('blur', function() {
        $(this).css('border-color', '#ddd');
    });



    // Keyboard navigation for doctor cards
    $('.view-details-btn').on('keypress', function(e) {
        if (e.which === 13 || e.which === 32) {
            e.preventDefault();
            $(this).click();
        }
    });

    // Quick book appointment button
    $('.doctor-card').each(function() {
        const doctorName = $(this).find('h3').text().trim();
        const bookBtn = $('<a>')
            .attr('href', 'appointment.html?doctor=' + encodeURIComponent(doctorName))
            .addClass('cta-button')
            .css({
                'display': 'inline-block',
                'margin-top': '1rem',
                'padding': '0.8rem 1.5rem',
                'font-size': '0.95rem'
            })
            .text('Book Appointment');
        
        $(this).find('.view-details-btn').after(bookBtn);
    });
});
