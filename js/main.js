// Main JavaScript for index.html
$(document).ready(function() {
    // Display current date and time
    function updateDateTime() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        };
        const dateTimeString = now.toLocaleDateString('en-US', options);
        $('#current-datetime').text(dateTimeString);
    }
    
    // Update time every second
    updateDateTime();
    setInterval(updateDateTime, 1000);

    // Card click-based information reveal
    // Click event for cards to reveal hidden information
    $('.card').on('click', function() {
        const cardText = $(this).find('.card-hidden');
        
        // Toggle the current card
        cardText.toggleClass('show');
    });

    // Smooth scrolling for anchor links
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        const target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 100
            }, 1000);
        }
    });

    // Header scroll effect
    let lastScroll = 0;
    $(window).scroll(function() {
        const currentScroll = $(this).scrollTop();
        
        if (currentScroll > 100) {
            $('header').css({
                'box-shadow': '0 5px 20px rgba(0, 0, 0, 0.2)',
                'padding': '0.5rem 0'
            });
        } else {
            $('header').css({
                'box-shadow': '0 2px 10px rgba(0, 0, 0, 0.1)',
                'padding': '1rem 0'
            });
        }
        
        lastScroll = currentScroll;
    });

    // Random testimonial rotation
    const testimonials = [
        {
            text: "The support I received here changed my life. I finally feel like myself again.",
            author: "Sarah M."
        },
        {
            text: "Professional, caring, and effective. I can't recommend MindBody Wellness enough!",
            author: "John D."
        },
        {
            text: "The holistic approach to mental and physical health really works. Thank you!",
            author: "Emily R."
        },
        {
            text: "Best decision I ever made was reaching out for help. The team is amazing.",
            author: "Michael T."
        }
    ];

    let currentTestimonial = 0;
    
    function rotateTestimonial() {
        $('.testimonial').fadeOut(500, function() {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            $(this).find('p').text('"' + testimonials[currentTestimonial].text + '"');
            $(this).find('.author').text('- ' + testimonials[currentTestimonial].author);
            $(this).fadeIn(500);
        });
    }

    // Rotate testimonials every 5 seconds
    setInterval(rotateTestimonial, 5000);

    // Welcome message using localStorage
    const lastVisit = localStorage.getItem('lastVisit');
    const userName = localStorage.getItem('userName');
    
    if (lastVisit && userName) {
        const lastVisitDate = new Date(lastVisit);
        const today = new Date();
        const daysDiff = Math.floor((today - lastVisitDate) / (1000 * 60 * 60 * 24));
        
        if (daysDiff > 0) {
            setTimeout(function() {
                const welcomeMsg = $('<div>')
                    .css({
                        'position': 'fixed',
                        'top': '100px',
                        'right': '20px',
                        'background': 'linear-gradient(135deg, #4a90e2, #50c878)',
                        'color': 'white',
                        'padding': '1.5rem',
                        'border': '1px solid #cbd5e1',
                        'z-index': '10000',
                        'max-width': '300px'
                    })
                    .html(`<h4 style="margin:0 0 0.5rem 0;">Welcome back, ${userName}!</h4><p style="margin:0;">Last visit: ${daysDiff} day${daysDiff > 1 ? 's' : ''} ago</p>`);
                
                $('body').append(welcomeMsg);
                
                setTimeout(function() {
                    welcomeMsg.fadeOut(500, function() {
                        $(this).remove();
                    });
                }, 5000);
            }, 1000);
        }
    }
    
    // Update last visit timestamp
    localStorage.setItem('lastVisit', new Date().toISOString());

});
