// Appointment form with extensive validation
$(document).ready(function() {
    // Pre-fill doctor if coming from doctors page
    const urlParams = new URLSearchParams(window.location.search);
    const selectedDoctor = urlParams.get('doctor');
    if (selectedDoctor) {
        $('#doctor').val(selectedDoctor);
    }

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    $('#appointment-date').attr('min', today);

    // Form validation object
    const validators = {
        fullname: function(value) {
            if (value.trim() === '') {
                return 'Full name is required';
            }
            if (value.trim().length < 2) {
                return 'Name must be at least 2 characters';
            }
            if (!/^[a-zA-Z\s-']+$/.test(value)) {
                return 'Name can only contain letters, spaces, hyphens, and apostrophes';
            }
            return '';
        },
        
        email: function(value) {
            if (value.trim() === '') {
                return 'Email address is required';
            }
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                return 'Please enter a valid email address';
            }
            return '';
        },
        
        phone: function(value) {
            if (value.trim() === '') {
                return 'Phone number is required';
            }
            const phoneRegex = /^[\d\s\-\(\)]+$/;
            if (!phoneRegex.test(value)) {
                return 'Please enter a valid phone number';
            }
            const digits = value.replace(/\D/g, '');
            if (digits.length < 10) {
                return 'Phone number must be at least 10 digits';
            }
            return '';
        },
        
        age: function(value) {
            if (value === '') {
                return 'Age is required';
            }
            const age = parseInt(value);
            if (isNaN(age) || age < 1) {
                return 'Please enter a valid age';
            }
            if (age < 13) {
                return 'Parental consent required for minors under 13';
            }
            if (age > 120) {
                return 'Please enter a realistic age';
            }
            return '';
        },
        
        doctor: function(value) {
            if (value === '') {
                return 'Please select a doctor';
            }
            return '';
        },
        
        'appointment-date': function(value) {
            if (value === '') {
                return 'Please select an appointment date';
            }
            const selectedDate = new Date(value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                return 'Appointment date cannot be in the past';
            }
            
            // Check if weekend
            const dayOfWeek = selectedDate.getDay();
            if (dayOfWeek === 0 || dayOfWeek === 6) {
                return 'We are closed on weekends. Please select a weekday.';
            }
            
            return '';
        },
        
        'appointment-time': function(value) {
            if (value === '') {
                return 'Please select an appointment time';
            }
            return '';
        },
        
        service: function(value) {
            if (value === '') {
                return 'Please select a type of service';
            }
            return '';
        },
        
        consent: function(checked) {
            if (!checked) {
                return 'You must consent to continue';
            }
            return '';
        }
    };

    // Real-time validation
    $('#fullname, #email, #phone, #age, #doctor, #appointment-date, #appointment-time, #service').on('input change', function() {
        const fieldName = $(this).attr('id');
        const value = $(this).val();
        const error = validators[fieldName](value);
        
        if (error) {
            $(this).addClass('error');
            $('#' + fieldName + '-error').text(error);
        } else {
            $(this).removeClass('error');
            $('#' + fieldName + '-error').text('');
        }
    });

    $('#consent').on('change', function() {
        const error = validators.consent($(this).is(':checked'));
        
        if (error) {
            $('#consent-error').text(error);
        } else {
            $('#consent-error').text('');
        }
    });

    // Phone number formatting
    $('#phone').on('input', function() {
        let value = $(this).val().replace(/\D/g, '');
        if (value.length > 10) {
            value = value.substring(0, 10);
        }
        
        if (value.length >= 6) {
            value = value.substring(0, 3) + '-' + value.substring(3, 6) + '-' + value.substring(6);
        } else if (value.length >= 3) {
            value = value.substring(0, 3) + '-' + value.substring(3);
        }
        
        $(this).val(value);
    });

    // Form submission
    $('#appointment-form').on('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        let isValid = true;
        
        // Text inputs
        $('#fullname, #email, #phone, #age, #doctor, #appointment-date, #appointment-time, #service').each(function() {
            const fieldName = $(this).attr('id');
            const value = $(this).val();
            const error = validators[fieldName](value);
            
            if (error) {
                $(this).addClass('error');
                $('#' + fieldName + '-error').text(error);
                isValid = false;
            } else {
                $(this).removeClass('error');
                $('#' + fieldName + '-error').text('');
            }
        });

        // Consent checkbox
        const consentChecked = $('#consent').is(':checked');
        const consentError = validators.consent(consentChecked);
        if (consentError) {
            $('#consent-error').text(consentError);
            isValid = false;
        } else {
            $('#consent-error').text('');
        }

        if (!isValid) {
            // Scroll to first error
            const firstError = $('.error').first();
            $('html, body').animate({
                scrollTop: firstError.offset().top - 150
            }, 500);
            
            // Shake form
            $('.appointment-form').css('animation', 'shake 0.5s');
            setTimeout(function() {
                $('.appointment-form').css('animation', '');
            }, 500);
            
            return;
        }

        // Collect form data
        const appointmentData = {
            id: Date.now(),
            fullname: $('#fullname').val(),
            email: $('#email').val(),
            phone: $('#phone').val(),
            age: $('#age').val(),
            doctor: $('#doctor').val(),
            date: $('#appointment-date').val(),
            time: $('#appointment-time').val(),
            service: $('#service').val(),
            previousVisit: $('input[name="previous-visit"]:checked').val(),
            concerns: $('#concerns').val(),
            reminders: $('#reminders').is(':checked'),
            timestamp: new Date().toISOString()
        };

        // Save to localStorage
        let appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
        appointments.push(appointmentData);
        localStorage.setItem('appointments', JSON.stringify(appointments));

        // Show success message
        showSuccessMessage();

        // Update display
        displayAppointments();

        // Reset form
        this.reset();
        $('.error-message').text('');
        $('input, select, textarea').removeClass('error');

        // Scroll to appointments list
        setTimeout(function() {
            $('html, body').animate({
                scrollTop: $('#appointments-list').offset().top - 100
            }, 800);
        }, 1000);
    });

    // Display appointments from localStorage
    function displayAppointments() {
        const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
        const container = $('#appointments-container');
        
        if (appointments.length === 0) {
            container.html('<p style="text-align:center;color:#666;">No appointments booked yet.</p>');
            return;
        }

        container.empty();
        
        // Sort by date (most recent first)
        appointments.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        appointments.forEach(function(apt, index) {
            const aptDate = new Date(apt.date);
            const formattedDate = aptDate.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            });
            
            const aptElement = $('<div>')
                .addClass('appointment-item')
                .html(`
                    <h4>Appointment #${appointments.length - index}</h4>
                    <p><strong>Name:</strong> ${apt.fullname}</p>
                    <p><strong>Doctor:</strong> ${apt.doctor}</p>
                    <p><strong>Date:</strong> ${formattedDate}</p>
                    <p><strong>Time:</strong> ${apt.time}</p>
                    <p><strong>Service:</strong> ${apt.service}</p>
                    <p><strong>Contact:</strong> ${apt.email} | ${apt.phone}</p>
                    ${apt.concerns ? `<p><strong>Concerns:</strong> ${apt.concerns}</p>` : ''}
                    <button class="cancel-apt-btn" data-id="${apt.id}" style="
                        margin-top:1rem;
                        padding:0.5rem 1rem;
                        background:#e74c3c;
                        color:white;
                        border:none;
                        border-radius:5px;
                        cursor:pointer;
                        transition:all 0.3s ease;">
                        Cancel Appointment
                    </button>
                `);
            
            container.append(aptElement);
        });

        // Cancel appointment handler
        $('.cancel-apt-btn').on('click', function() {
            const aptId = $(this).data('id');
            
            if (confirm('Are you sure you want to cancel this appointment?')) {
                let appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
                appointments = appointments.filter(apt => apt.id !== aptId);
                localStorage.setItem('appointments', JSON.stringify(appointments));
                
                $(this).closest('.appointment-item').fadeOut(400, function() {
                    $(this).remove();
                    displayAppointments();
                });
                
                showCancelMessage();
            }
        });
    }

    // Load appointments on page load
    displayAppointments();

    function showSuccessMessage() {
        const message = $('<div>')
            .css({
                'position': 'fixed',
                'top': '50%',
                'left': '50%',
                'transform': 'translate(-50%, -50%)',
                'background': 'white',
                'padding': '3rem',
                'border-radius': '15px',
                'box-shadow': '0 10px 40px rgba(0,0,0,0.3)',
                'z-index': '10000',
                'text-align': 'center',
                'min-width': '400px'
            })
            .html(`
                <div style="font-size:4rem;color:#50c878;margin-bottom:1rem;">✓</div>
                <h3 style="color:#4a90e2;margin-bottom:1rem;">Appointment Booked!</h3>
                <p>Your appointment has been successfully scheduled.</p>
                <p>A confirmation email will be sent to you shortly.</p>
            `);
        
        const overlay = $('<div>')
            .css({
                'position': 'fixed',
                'top': '0',
                'left': '0',
                'width': '100%',
                'height': '100%',
                'background': 'rgba(0,0,0,0.5)',
                'z-index': '9999'
            });
        
        $('body').append(overlay).append(message);
        
        setTimeout(function() {
            message.fadeOut(500);
            overlay.fadeOut(500, function() {
                message.remove();
                overlay.remove();
            });
        }, 3000);
    }

    function showCancelMessage() {
        const message = $('<div>')
            .text('Appointment cancelled successfully')
            .css({
                'position': 'fixed',
                'top': '100px',
                'right': '20px',
                'background': '#e74c3c',
                'color': 'white',
                'padding': '1rem 1.5rem',
                'border-radius': '10px',
                'box-shadow': '0 5px 20px rgba(0,0,0,0.3)',
                'z-index': '10000',
                'animation': 'slideInRight 0.5s ease-out'
            });
        
        $('body').append(message);
        
        setTimeout(function() {
            message.fadeOut(500, function() {
                $(this).remove();
            });
        }, 3000);
    }

    // Add shake animation
    const shakeAnimation = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
            20%, 40%, 60%, 80% { transform: translateX(10px); }
        }
    `;
    $('<style>').text(shakeAnimation).appendTo('head');

    // Accessibility: Add ARIA live region for announcements
    $('<div>')
        .attr({
            'id': 'aria-announcements',
            'aria-live': 'polite',
            'aria-atomic': 'true'
        })
        .addClass('sr-only')
        .appendTo('body');
});
