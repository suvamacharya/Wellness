// Resources page with calculator and interactive features
$(document).ready(function() {
    // BMI Calculator
    $('#calculate-bmi').on('click', function() {
        const weight = parseFloat($('#weight').val());
        const height = parseFloat($('#height').val());
        
        // Validation
        if (!weight || !height || weight <= 0 || height <= 0) {
            $('#bmi-result').html(`
                <p style="color:#e74c3c;">
                    <strong>Error:</strong> Please enter valid weight and height values.
                </p>
            `).addClass('show');
            return;
        }
        
        // Calculate BMI
        const heightInMeters = height / 100;
        const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);
        
        // Determine category and color
        let category, color, recommendation;
        
        if (bmi < 18.5) {
            category = 'Underweight';
            color = '#3498db';
            recommendation = 'Consider consulting with a nutritionist for a healthy weight gain plan.';
        } else if (bmi >= 18.5 && bmi < 25) {
            category = 'Normal weight';
            color = '#50c878';
            recommendation = 'Great! Maintain your healthy lifestyle with balanced diet and regular exercise.';
        } else if (bmi >= 25 && bmi < 30) {
            category = 'Overweight';
            color = '#f39c12';
            recommendation = 'Consider a balanced diet and regular physical activity. Consult our wellness coach.';
        } else {
            category = 'Obese';
            color = '#e74c3c';
            recommendation = 'We recommend consulting with our healthcare professionals for a personalized plan.';
        }
        
        // Display result with animation
        $('#bmi-result').html(`
            <div style="text-align:center;">
                <div style="font-size:3rem;font-weight:bold;color:${color};margin:1rem 0;">${bmi}</div>
                <p style="font-size:1.2rem;font-weight:600;color:${color};margin:0.5rem 0;">${category}</p>
                <p style="margin-top:1rem;line-height:1.6;">${recommendation}</p>
                <p style="margin-top:1rem;font-size:0.9rem;color:#666;">
                    <strong>BMI Categories:</strong><br>
                    Underweight: &lt;18.5 | Normal: 18.5-24.9 | Overweight: 25-29.9 | Obese: ≥30
                </p>
            </div>
        `).addClass('show');
        
        // Animate the result
        $('#bmi-result').css({
            'transform': 'scale(0.8)',
            'opacity': '0'
        }).animate({
            opacity: 1
        }, 500, function() {
            $(this).css('transform', 'scale(1)');
        });
        
        // Save calculation to localStorage
        saveCalculation({ weight, height, bmi, category, date: new Date().toISOString() });
    });

    // Enter key support for calculator
    $('#weight, #height').on('keypress', function(e) {
        if (e.which === 13) {
            $('#calculate-bmi').click();
        }
    });

    // Daily wellness tips
    const wellnessTips = [
        "💧 Stay hydrated! Aim for 8 glasses of water daily.",
        "🧘‍♀️ Practice mindfulness for 10 minutes each day.",
        "🏃‍♂️ Get at least 30 minutes of physical activity daily.",
        "😴 Prioritize 7-9 hours of quality sleep each night.",
        "🥗 Eat a rainbow of fruits and vegetables daily.",
        "🧠 Take regular breaks from screens to reduce eye strain.",
        "❤️ Connect with loved ones - social bonds boost mental health.",
        "📝 Journal your thoughts and feelings to process emotions.",
        "🌞 Get some sunlight daily for vitamin D and mood boost.",
        "🎵 Listen to music you love - it's good for your soul!",
        "🤝 Practice gratitude - write down 3 things you're thankful for.",
        "🚶‍♀️ Take walking breaks throughout your day.",
        "🧘‍♂️ Try deep breathing exercises when feeling stressed.",
        "📱 Limit social media use before bedtime.",
        "🎨 Engage in creative hobbies for mental stimulation.",
        "👥 Don't hesitate to reach out for professional help when needed.",
        "🍎 Prepare healthy snacks in advance to avoid unhealthy choices.",
        "🏋️‍♀️ Strength training is important for both body and mind.",
        "🛁 Take time for self-care activities you enjoy.",
        "📚 Read for pleasure to reduce stress and improve focus."
    ];

    // Display random tip
    $('#get-tip-btn').on('click', function() {
        const randomTip = wellnessTips[Math.floor(Math.random() * wellnessTips.length)];
        
        $('#daily-tip').html(`
            <div style="text-align:center;padding:1rem;">
                <p style="font-size:1.1rem;line-height:1.6;margin:0;">${randomTip}</p>
            </div>
        `).addClass('show');
        
        // Animate tip
        $('#daily-tip').css({
            'transform': 'translateY(-10px)',
            'opacity': '0'
        }).animate({
            opacity: 1
        }, 400, function() {
            $(this).css('transform', 'translateY(0)');
        });
        
        // Save tip view to localStorage
        const tipViews = parseInt(localStorage.getItem('tipViews') || '0') + 1;
        localStorage.setItem('tipViews', tipViews);
        
        // Update button text
        $(this).text(`Get Another Tip (${tipViews} viewed)`);
    });

    // Auto-show a tip on page load
    setTimeout(function() {
        $('#get-tip-btn').click();
    }, 1000);

    // Newsletter form submission
    $('#newsletter-form').on('submit', function(e) {
        e.preventDefault();
        
        const email = $('#newsletter-email').val().trim();
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNewsletterMessage('Please enter a valid email address', 'error');
            return;
        }
        
        // Save to localStorage
        let subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
        
        if (subscribers.includes(email)) {
            showNewsletterMessage('You are already subscribed!', 'error');
            return;
        }
        
        subscribers.push(email);
        localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers));
        
        showNewsletterMessage('Thank you for subscribing! Check your email for confirmation.', 'success');
        
        // Clear form
        $('#newsletter-email').val('');
    });

    function showNewsletterMessage(message, type) {
        const messageDiv = $('#newsletter-message');
        messageDiv.text(message)
            .removeClass('success error')
            .addClass(type === 'success' ? 'message success' : 'message error')
            .fadeIn();
        
        setTimeout(function() {
            messageDiv.fadeOut();
        }, 5000);
    }

    // Resource links click tracking
    $('.resource-link').on('click', function(e) {
        e.preventDefault();
        
        const resourceTitle = $(this).text();
        
        // Track clicks in localStorage
        let clickedResources = JSON.parse(localStorage.getItem('clickedResources') || '[]');
        clickedResources.push({
            title: resourceTitle,
            timestamp: new Date().toISOString()
        });
        localStorage.setItem('clickedResources', JSON.stringify(clickedResources));
        
        // Show modal with resource info
        showResourceModal(resourceTitle);
    });

    function showResourceModal(title) {
        const resourceContent = {
            'Understanding Anxiety and Depression': {
                description: 'Learn about the symptoms, causes, and treatment options for anxiety and depression.',
                details: 'Anxiety and depression are common mental health conditions that affect millions. Understanding the signs and seeking help is the first step to recovery.'
            },
            'Stress Management Techniques': {
                description: 'Discover effective strategies to manage and reduce stress in your daily life.',
                details: 'Stress management includes techniques like deep breathing, meditation, time management, and physical exercise. Find what works best for you.'
            },
            'The Importance of Sleep': {
                description: 'Understand how quality sleep impacts your mental and physical health.',
                details: 'Sleep is essential for cognitive function, emotional regulation, and physical health. Adults need 7-9 hours of quality sleep nightly.'
            },
            'Building Healthy Relationships': {
                description: 'Tips for developing and maintaining positive relationships.',
                details: 'Healthy relationships require communication, trust, respect, and boundaries. Invest time in nurturing your connections.'
            },
            'Mindfulness for Beginners': {
                description: 'Introduction to mindfulness practice and its benefits.',
                details: 'Mindfulness involves being present in the moment without judgment. Start with just 5 minutes a day and build from there.'
            },
            'Stress Level Assessment': {
                description: 'Evaluate your current stress levels with our interactive questionnaire.',
                details: 'Regular stress assessments help you monitor your wellbeing and identify when you may need additional support.'
            },
            'Sleep Quality Questionnaire': {
                description: 'Assess your sleep patterns and identify areas for improvement.',
                details: 'Good sleep hygiene is crucial. This assessment helps identify factors affecting your sleep quality.'
            },
            'Mood Tracker': {
                description: 'Track your daily moods to identify patterns and triggers.',
                details: 'Mood tracking can reveal patterns in your emotional wellbeing and help you and your therapist identify triggers.'
            },
            'Wellness Check-In': {
                description: 'Regular check-ins to monitor your overall wellbeing.',
                details: 'Taking time to check in with yourself helps maintain awareness of your mental and physical health needs.'
            },
            '5-Minute Breathing Exercise': {
                description: 'Quick breathing technique to reduce stress and anxiety.',
                details: 'Breathe in for 4 counts, hold for 4, exhale for 4, hold for 4. Repeat for 5 minutes.'
            },
            'Body Scan Meditation': {
                description: 'A guided meditation to connect with your body and release tension.',
                details: 'Body scan meditation helps you become aware of physical sensations and release stored tension.'
            },
            'Stress Relief Meditation': {
                description: 'Calming meditation practice for stress reduction.',
                details: 'This guided meditation uses visualization and breathing to help you release stress and find calm.'
            },
            'Sleep Meditation': {
                description: 'Relaxing meditation to help you fall asleep naturally.',
                details: 'This gentle meditation guides you into a state of deep relaxation conducive to restful sleep.'
            }
        };

        const content = resourceContent[title] || {
            description: 'This resource provides valuable information for your wellbeing journey.',
            details: 'Our comprehensive resources are designed to support your mental health and physical wellness.'
        };

        const modal = $('<div>')
            .css({
                'position': 'fixed',
                'top': '50%',
                'left': '50%',
                'transform': 'translate(-50%, -50%)',
                'background': 'white',
                'padding': '2.5rem',
                'border-radius': '15px',
                'box-shadow': '0 10px 40px rgba(0,0,0,0.3)',
                'z-index': '10000',
                'max-width': '600px',
                'width': '90%',
                'max-height': '80vh',
                'overflow-y': 'auto'
            })
            .html(`
                <h3 style="color:#4a90e2;margin-bottom:1rem;">${title}</h3>
                <p style="font-size:1.1rem;margin-bottom:1rem;color:#666;">${content.description}</p>
                <p style="line-height:1.8;margin-bottom:1.5rem;">${content.details}</p>
                <div style="text-align:center;">
                    <button id="close-modal" style="
                        padding:0.8rem 2rem;
                        background:#4a90e2;
                        color:white;
                        border:none;
                        border-radius:25px;
                        cursor:pointer;
                        font-size:1rem;
                        transition:all 0.3s ease;">
                        Close
                    </button>
                </div>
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
            })
            .on('click', function() {
                closeModal();
            });

        function closeModal() {
            modal.fadeOut(300);
            overlay.fadeOut(300, function() {
                modal.remove();
                overlay.remove();
            });
        }

        $('#close-modal').on('click', closeModal);

        $('body').append(overlay).append(modal);
        
        // Animate modal entrance
        modal.css({
            'opacity': '0',
            'transform': 'translate(-50%, -50%) scale(0.8)'
        }).animate({
            opacity: 1
        }, 300, function() {
            $(this).css('transform', 'translate(-50%, -50%) scale(1)');
        });
    }

    // Save BMI calculations
    function saveCalculation(data) {
        let calculations = JSON.parse(localStorage.getItem('bmiCalculations') || '[]');
        calculations.push(data);
        // Keep only last 10 calculations
        if (calculations.length > 10) {
            calculations = calculations.slice(-10);
        }
        localStorage.setItem('bmiCalculations', JSON.stringify(calculations));
    }

    // Animate resource cards on page load
    $('.resource-card').each(function(index) {
        $(this).css({
            'opacity': '0',
            'transform': 'translateY(30px)'
        }).delay(index * 100).animate({
            opacity: 1
        }, 500, function() {
            $(this).css('transform', 'translateY(0)');
        });
    });

    // Add pulse effect to calculator button
    $('#calculate-bmi, #get-tip-btn').hover(
        function() {
            $(this).css('transform', 'scale(1.05)');
        },
        function() {
            $(this).css('transform', 'scale(1)');
        }
    );

    // Display tip view count on load
    const tipViews = parseInt(localStorage.getItem('tipViews') || '0');
    if (tipViews > 0) {
        $('#get-tip-btn').text(`Get Daily Tip (${tipViews} viewed)`);
    }

    // Emergency contacts pulse animation
    $('.emergency-info').css('animation', 'pulse 2s infinite');
});
