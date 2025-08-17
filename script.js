 document.addEventListener('DOMContentLoaded', () => {
    // Get main page elements
    const mainContainer = document.querySelector('.main-container');
    const welcomeContainer = document.getElementById('welcome-container');
    const startRegistrationBtn = document.getElementById('startRegistrationBtn');
    const regForm = document.getElementById('regForm');
    const backBtn = document.getElementById('backBtn');
    const statusDiv = document.getElementById('status');
    const submitBtn = document.getElementById('submitBtn');

    // Initial animation for the main container
    setTimeout(() => {
        mainContainer.classList.remove('scale-95', 'opacity-0');
        mainContainer.classList.add('scale-100', 'opacity-100');
    }, 100);

    // Function to handle the transition to the form
    const showForm = () => {
        welcomeContainer.classList.add('opacity-0');
        setTimeout(() => {
            welcomeContainer.classList.add('hidden');
            regForm.classList.remove('hidden');
            regForm.classList.add('opacity-100');
            // Reset form and status on new form view
            regForm.reset();
            statusDiv.style.display = 'none';
        }, 500);
    };

    // Function to handle the transition back to the welcome screen
    const showWelcomeScreen = () => {
        regForm.classList.remove('opacity-100');
        regForm.classList.add('opacity-0');
        setTimeout(() => {
            regForm.classList.add('hidden');
            welcomeContainer.classList.remove('hidden');
            welcomeContainer.classList.add('opacity-100');
        }, 500);
    };

    // Show the registration form when the "Register Now" button is clicked
    startRegistrationBtn.addEventListener('click', showForm);

    // Go back to the welcome screen
    backBtn.addEventListener('click', showWelcomeScreen);

    // Helper function to show a specific error message for an input field
    const showError = (elementId, message) => {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
    };

    // Helper function to clear all error messages
    const clearErrors = () => {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(el => el.textContent = '');
    };

    // Handle form submission
    regForm.addEventListener('submit', (e) => {
        e.preventDefault();
        clearErrors();
        statusDiv.style.display = 'none';

        let isValid = true;

        // Validation for each field
        if (regForm.firstName.value.trim() === '') {
            showError('firstName-error', 'First name is required.');
            isValid = false;
        }
        if (regForm.lastName.value.trim() === '') {
            showError('lastName-error', 'Last name is required.');
            isValid = false;
        }
        if (regForm.dob.value.trim() === '') {
            showError('dob-error', 'Date of Birth is required.');
            isValid = false;
        }
        const gender = regForm.gender.value;
        if (!gender) {
            showError('gender-error', 'Gender must be selected.');
            isValid = false;
        }
        if (regForm.userName.value.trim() === '') {
            showError('userName-error', 'Username cannot be empty.');
            isValid = false;
        }
        if (regForm.password.value.length < 8) {
            showError('password-error', 'Password must be at least 8 characters.');
            isValid = false;
        }
        if (regForm.address.value.trim() === '') {
            showError('address-error', 'Address is required.');
            isValid = false;
        }
        if (regForm.country.value === '') {
            showError('country-error', 'Country must be selected.');
            isValid = false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(regForm.email.value)) {
            showError('email-error', 'Please enter a valid email address.');
            isValid = false;
        }
        const mobileRegex = /^\d{10}$/;
        if (!mobileRegex.test(regForm.mobile.value)) {
            showError('mobile-error', 'Mobile number must be 10 digits.');
            isValid = false;
        }
        const qualifications = regForm.querySelectorAll('input[name="qualifications"]:checked');
        if (qualifications.length === 0) {
            showError('qualifications-error', 'At least one qualification must be selected.');
            isValid = false;
        }

        // If validation passes, show success message
        if (isValid) {
            statusDiv.textContent = 'Registration successful!';
            statusDiv.classList.add('success');
            statusDiv.classList.remove('error');
            statusDiv.style.display = 'block';

            // Log form data for demonstration
            console.log("Form Submitted Successfully!");

            // Hide form and show welcome container after a delay
            setTimeout(() => {
                showWelcomeScreen();
            }, 3000); // 3 seconds
        } else {
            statusDiv.textContent = 'Please correct the errors above.';
            statusDiv.classList.add('error');
            statusDiv.classList.remove('success');
            statusDiv.style.display = 'block';
        }
    });
});
