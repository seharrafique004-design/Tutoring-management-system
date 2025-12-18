document.addEventListener('DOMContentLoaded', function() {
    // Password visibility toggle
    const showPasswordBtn = document.getElementById('showPassword');
    if (showPasswordBtn) {
        showPasswordBtn.addEventListener('click', function() {
            const passwordInput = document.getElementById('password');
            const icon = this.querySelector('i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    }
    
    // User type toggle for registration
    const userTypeRadios = document.querySelectorAll('input[name="userType"]');
    const tutorFields = document.getElementById('tutorFields');
    
    if (userTypeRadios.length > 0 && tutorFields) {
        userTypeRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                if (this.value === 'tutor') {
                    tutorFields.classList.remove('hidden');
                } else {
                    tutorFields.classList.add('hidden');
                }
            });
        });
    }
    
    // Login form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const role = document.querySelector('input[name="role"]:checked').value;
            const remember = document.getElementById('remember').checked;
            
            // Simple validation
            if (!email || !password) {
                alert('Please fill in all fields');
                return;
            }
            
            // Store user info in localStorage (for demo)
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userRole', role);
            localStorage.setItem('isLoggedIn', 'true');
            
            // Redirect based on role
            if (role === 'student') {
                window.location.href = 'student-dashboard.html';
            } else if (role === 'tutor') {
                window.location.href = 'tutor-dashboard.html';
            } else if (role === 'admin') {
                window.location.href = 'admin-dashboard.html';
            }
        });
    }
    
    // Registration form submission
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const userType = document.querySelector('input[name="userType"]:checked').value;
            const terms = document.getElementById('terms').checked;
            
            // Validation
            if (!firstName || !lastName || !email || !phone || !password) {
                alert('Please fill in all required fields');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Passwords do not match');
                return;
            }
            
            if (!terms) {
                alert('Please agree to the terms and conditions');
                return;
            }
            
            // Store user data
            const userData = {
                firstName,
                lastName,
                email,
                phone,
                password,
                userType,
                registrationDate: new Date().toISOString()
            };
            
            // Store in localStorage (for demo)
            localStorage.setItem('userData', JSON.stringify(userData));
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userRole', userType);
            localStorage.setItem('isLoggedIn', 'true');
            
            // Show success message
            alert('Registration successful! Redirecting to dashboard...');
            
            // Redirect based on user type
            if (userType === 'student') {
                window.location.href = 'student-dashboard.html';
            } else if (userType === 'tutor') {
                window.location.href = 'tutor-dashboard.html';
            }
        });
    }
    
    // Social login buttons
    const socialButtons = document.querySelectorAll('.btn-social');
    socialButtons.forEach(button => {
        button.addEventListener('click', function() {
            const provider = this.classList.contains('google') ? 'Google' : 'Microsoft';
            alert(`${provider} login integration would be implemented here.`);
        });
    });
});