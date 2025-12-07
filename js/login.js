// Login functionality with static passwords
$(document).ready(function() {
    // Static user credentials
    const users = {
        'patient1': 'test123',
        'doctor1': 'doc456',
        'admin': 'admin789'
    };

    // Check if user is already logged in
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
        showMessage('You are already logged in as ' + loggedInUser, 'success');
        
        // Add logout button
        setTimeout(function() {
            const logoutBtn = $('<button>')
                .text('Logout')
                .addClass('submit-btn')
                .css('margin-top', '1rem')
                .on('click', function() {
                    localStorage.removeItem('loggedInUser');
                    localStorage.removeItem('userName');
                    showMessage('Logged out successfully!', 'success');
                    setTimeout(function() {
                        location.reload();
                    }, 1500);
                });
            
            $('.login-form').after(logoutBtn);
        }, 500);
    }

    // Form submission handler
    $('#login-form').on('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        $('.error-message').text('');
        $('input').removeClass('error');
        
        const username = $('#username').val().trim();
        const password = $('#password').val().trim();
        
        let isValid = true;

        // Validate username
        if (username === '') {
            $('#username-error').text('Username is required');
            $('#username').addClass('error');
            isValid = false;
        } else if (username.length < 3) {
            $('#username-error').text('Username must be at least 3 characters');
            $('#username').addClass('error');
            isValid = false;
        }

        // Validate password
        if (password === '') {
            $('#password-error').text('Password is required');
            $('#password').addClass('error');
            isValid = false;
        } else if (password.length < 6) {
            $('#password-error').text('Password must be at least 6 characters');
            $('#password').addClass('error');
            isValid = false;
        }

        if (!isValid) {
            return;
        }

        // Check credentials
        if (users[username] && users[username] === password) {
            // Successful login
            localStorage.setItem('loggedInUser', username);
            localStorage.setItem('userName', username);
            localStorage.setItem('loginTime', new Date().toISOString());
            
            showMessage('Login successful! Redirecting...', 'success');
            
            // Add animation to form
            $('.login-form').addClass('slide-in-left');
            
            // Redirect after 2 seconds
            setTimeout(function() {
                window.location.href = 'index.html';
            }, 2000);
            
        } else {
            // Failed login
            showMessage('Invalid username or password. Please try again.', 'error');
            $('#username').addClass('error');
            $('#password').addClass('error');
            
            // Shake animation
            $('.login-container').css({
                'animation': 'shake 0.5s'
            });
            
            setTimeout(function() {
                $('.login-container').css('animation', '');
            }, 500);
        }
    });

    // Real-time validation
    $('#username').on('input', function() {
        const value = $(this).val().trim();
        if (value === '') {
            $('#username-error').text('Username is required');
            $(this).addClass('error');
        } else if (value.length < 3) {
            $('#username-error').text('Username must be at least 3 characters');
            $(this).addClass('error');
        } else {
            $('#username-error').text('');
            $(this).removeClass('error');
        }
    });

    $('#password').on('input', function() {
        const value = $(this).val().trim();
        if (value === '') {
            $('#password-error').text('Password is required');
            $(this).addClass('error');
        } else if (value.length < 6) {
            $('#password-error').text('Password must be at least 6 characters');
            $(this).addClass('error');
        } else {
            $('#password-error').text('');
            $(this).removeClass('error');
        }
    });

    // Show password toggle (optional enhancement)
    const passwordField = $('#password');
    const togglePassword = $('<span>')
        .text('👁️')
        .css({
            'position': 'absolute',
            'right': '10px',
            'top': '50%',
            'transform': 'translateY(-50%)',
            'cursor': 'pointer',
            'user-select': 'none',
            'font-size': '1.2rem'
        })
        .on('click', function() {
            const type = passwordField.attr('type') === 'password' ? 'text' : 'password';
            passwordField.attr('type', type);
            $(this).text(type === 'password' ? '👁️' : '🙈');
        });

    passwordField.parent().css('position', 'relative');
    passwordField.after(togglePassword);

    // Helper function to show messages
    function showMessage(message, type) {
        const messageDiv = $('#login-message');
        messageDiv.text(message)
            .removeClass('success error')
            .addClass(type)
            .fadeIn();
        
        if (type === 'error') {
            setTimeout(function() {
                messageDiv.fadeOut();
            }, 5000);
        }
    }

    // Add shake animation to CSS dynamically
    const shakeAnimation = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
            20%, 40%, 60%, 80% { transform: translateX(10px); }
        }
    `;
    
    $('<style>').text(shakeAnimation).appendTo('head');

    // Auto-fill test credentials on click (for testing)
    $('.login-info p').on('click', function() {
        const text = $(this).text();
        const usernameMatch = text.match(/Username:\s*(\w+)/);
        const passwordMatch = text.match(/Password:\s*(\w+)/);
        
        if (usernameMatch && passwordMatch) {
            $('#username').val(usernameMatch[1]);
            $('#password').val(passwordMatch[1]);
            
            // Trigger validation
            $('#username').trigger('input');
            $('#password').trigger('input');
            
            // Flash effect
            $(this).css('background', '#ffe0b2');
            setTimeout(() => {
                $(this).css('background', '');
            }, 300);
        }
    });
});
