document.addEventListener('DOMContentLoaded', () => {
    const loginView = document.querySelector('.login-view');
    const signupView = document.querySelector('.signup-view');
    
    const goToSignupBtn = document.getElementById('go-to-signup');
    const goToLoginBtn = document.getElementById('go-to-login');
    
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');


    function switchView(targetView, currentView) {
        currentView.classList.remove('active-view');
        targetView.classList.add('active-view');
    }

    if (goToSignupBtn) {
        goToSignupBtn.addEventListener('click', () => {
            switchView(signupView, loginView);
        });
    }

    if (goToLoginBtn) {
        goToLoginBtn.addEventListener('click', () => {
            switchView(loginView, signupView);
        });
    }


    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            alert(`LOGIN Attempted!\nEmail: ${email}`);
            loginForm.reset();
        });
    }

    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fullName = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            
            alert(`SIGN UP Successful!\nFull Name: ${fullName}\nEmail: ${email}`);
            signupForm.reset();
            
           
        });
    }
});