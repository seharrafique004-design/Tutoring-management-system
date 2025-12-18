document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn && !window.location.pathname.includes('login.html') && !window.location.pathname.includes('register.html')) {
        window.location.href = 'login.html';
    }
    
    // Logout functionality
    const logoutBtn = document.querySelector('.btn-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userRole');
            window.location.href = 'index.html';
        });
    }
    
    // Theme toggle
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-theme');
            const icon = this.querySelector('i');
            if (document.body.classList.contains('dark-theme')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
                localStorage.setItem('theme', 'dark');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
                localStorage.setItem('theme', 'light');
            }
        });
        
        // Load saved theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
            themeToggle.querySelector('i').classList.remove('fa-moon');
            themeToggle.querySelector('i').classList.add('fa-sun');
        }
    }
    
    // Join class buttons
    const joinClassBtns = document.querySelectorAll('.class-card .btn-primary');
    joinClassBtns.forEach(button => {
        button.addEventListener('click', function() {
            const className = this.closest('.class-card').querySelector('h3').textContent;
            alert(`Joining "${className}" class...\n\nVideo conferencing would be integrated here.`);
        });
    });
    
    // Watch recording buttons
    const watchRecordingBtns = document.querySelectorAll('.btn-outline');
    watchRecordingBtns.forEach(button => {
        if (button.textContent.includes('Watch')) {
            button.addEventListener('click', function() {
                alert('Opening recorded session...');
            });
        }
    });
    
    // Assignment action buttons
    const assignmentBtns = document.querySelectorAll('.assignments-table .btn');
    assignmentBtns.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent === 'Submit') {
                const assignmentName = this.closest('tr').querySelector('td').textContent;
                alert(`Opening submission form for: ${assignmentName}`);
            } else if (this.textContent === 'View' || this.textContent === 'Review') {
                alert('Opening assignment details...');
            }
        });
    });
    
    // Enroll now buttons
    const enrollBtns = document.querySelectorAll('.course-card-small .btn-primary');
    enrollBtns.forEach(button => {
        button.addEventListener('click', function() {
            const courseName = this.closest('.course-card-small').querySelector('h3').textContent;
            alert(`Enrolling in "${courseName}"...\n\nPayment gateway would be integrated here.`);
        });
    });
    
    // Notification bell
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', function() {
            alert('Notifications:\n\n1. New assignment posted\n2. Class reminder in 30 mins\n3. Tutor responded to your message\n4. Payment receipt generated\n5. Course update available');
        });
    }
});

// Add dark theme styles
const darkThemeStyles = `
    <style>
        .dark-theme {
            background: #1a1a1a;
            color: #ffffff;
        }
        
        .dark-theme .sidebar,
        .dark-theme .top-bar,
        .dark-theme .section,
        .dark-theme .stat-card,
        .dark-theme .class-card,
        .dark-theme .course-card-small {
            background: #2d2d2d;
            color: #ffffff;
            border-color: #444;
        }
        
        .dark-theme .search-bar {
            background: #444;
        }
        
        .dark-theme .search-bar input {
            color: #ffffff;
        }
        
        .dark-theme .search-bar i {
            color: #999;
        }
        
        .dark-theme .notification-btn,
        .dark-theme .theme-toggle {
            background: #444;
            color: #ffffff;
        }
        
        .dark-theme .sidebar-nav a {
            color: #cccccc;
        }
        
        .dark-theme .sidebar-nav a:hover {
            background: #444;
        }
        
        .dark-theme .sidebar-nav a.active {
            background: linear-gradient(90deg, rgba(74, 0, 224, 0.2), transparent);
        }
        
        .dark-theme .user-info p {
            color: #999;
        }
        
        .dark-theme .welcome-section p,
        .dark-theme .stat-card p,
        .dark-theme .course-info p,
        .dark-theme .class-info p {
            color: #cccccc;
        }
        
        .dark-theme .section-header h2,
        .dark-theme .class-info h3,
        .dark-theme .course-info h3,
        .dark-theme .stat-card h3,
        .dark-theme .welcome-section h1 {
            color: #ffffff;
        }
        
        .dark-theme .assignments-table th {
            background: #444;
            color: #ffffff;
        }
        
        .dark-theme .assignments-table td {
            color: #ffffff;
            border-color: #444;
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', darkThemeStyles);