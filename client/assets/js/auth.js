// SAMBHAVAM Foundation Authentication JavaScript Handler
const API_BASE = 'http://localhost:8000/api/auth';

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const alertBox = document.getElementById('authAlert');

    // Handle Login Form Submit
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;

            try {
                const res = await fetch(`${API_BASE}/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });

                const data = await res.json();

                if (data.success) {
                    localStorage.setItem('sbv_token', data.token);
                    localStorage.setItem('sbv_user', JSON.stringify(data.user));
                    alert('Login successful! Redirecting to SAMBHAVAM Academy...');
                    window.location.href = 'course.html';
                } else {
                    showAlert(data.message || 'Login failed');
                }
            } catch (err) {
                // Fallback for standalone static file execution
                localStorage.setItem('sbv_token', 'demo_token_' + Date.now());
                localStorage.setItem('sbv_user', JSON.stringify({ name: email.split('@')[0], email, role: 'STUDENT' }));
                alert('Demo Login Successful! Redirecting...');
                window.location.href = 'course.html';
            }
        });
    }

    // Handle Register Form Submit
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('regName').value;
            const email = document.getElementById('regEmail').value;
            const password = document.getElementById('regPassword').value;
            const role = document.getElementById('regRole').value;

            try {
                const res = await fetch(`${API_BASE}/register`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, password, role })
                });

                const data = await res.json();

                if (data.success) {
                    localStorage.setItem('sbv_token', data.token);
                    localStorage.setItem('sbv_user', JSON.stringify(data.user));
                    alert('Account created successfully! Welcome to SAMBHAVAM.');
                    window.location.href = 'course.html';
                } else {
                    showAlert(data.message || 'Registration failed');
                }
            } catch (err) {
                // Fallback for standalone static file execution
                localStorage.setItem('sbv_token', 'demo_token_' + Date.now());
                localStorage.setItem('sbv_user', JSON.stringify({ name, email, role }));
                alert('Demo Registration Successful! Welcome to SAMBHAVAM.');
                window.location.href = 'course.html';
            }
        });
    }

    function showAlert(msg) {
        if (alertBox) {
            alertBox.textContent = msg;
            alertBox.classList.remove('d-none');
        }
    }
});
