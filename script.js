document.addEventListener('DOMContentLoaded', () => {
    // Smooth Scrolling for Navigation
    document.querySelectorAll('nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - (document.querySelector('.sticky-header').offsetHeight),
                    behavior: 'smooth'
                });
            }
        });
    });

    // Sticky Header Logic (Optional, CSS already handles basic sticky)
    // This could be used for more complex effects like changing header style on scroll
    const header = document.querySelector('.sticky-header');
    const heroSection = document.getElementById('home');
    const headerHeight = header.offsetHeight;

    window.addEventListener('scroll', () => {
        if (window.scrollY > heroSection.offsetHeight - headerHeight) {
            header.classList.add('scrolled'); // Add a class for styling changes if needed
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Contact Form Validation
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    const formSuccess = document.getElementById('form-success');

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    };

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent default form submission

        let isValid = true;

        // Reset errors
        nameError.style.display = 'none';
        emailError.style.display = 'none';
        messageError.style.display = 'none';
        formSuccess.style.display = 'none';

        // Validate Name
        if (nameInput.value.trim() === '') {
            nameError.textContent = 'Name is required.';
            nameError.style.display = 'block';
            isValid = false;
        }

        // Validate Email
        if (emailInput.value.trim() === '') {
            emailError.textContent = 'Email is required.';
            emailError.style.display = 'block';
            isValid = false;
        } else if (!validateEmail(emailInput.value.trim())) {
            emailError.textContent = 'Please enter a valid email address.';
            emailError.style.display = 'block';
            isValid = false;
        }

        // Validate Message
        if (messageInput.value.trim() === '') {
            messageError.textContent = 'Message is required.';
            messageError.style.display = 'block';
            isValid = false;
        }

        if (isValid) {
            // In a real application, you would send this data to a server
            // For now, we'll just show a success message and clear the form
            console.log('Form Submitted!', {
                name: nameInput.value,
                email: emailInput.value,
                message: messageInput.value
            });

            formSuccess.textContent = 'Your message has been sent successfully!';
            formSuccess.style.display = 'block';

            // Clear the form
            contactForm.reset();

            // Hide success message after a few seconds
            setTimeout(() => {
                formSuccess.style.display = 'none';
            }, 5000);
        }
    });
});