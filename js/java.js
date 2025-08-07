
 const container = document.querySelector('.container');
 const registerBtn = document.querySelector('.register-btn');
 const loginBtn = document.querySelector('.login-btn');

 registerBtn.addEventListener('click', ()=> {
     container.classList.add('active');
 });

 loginBtn.addEventListener('click', ()=> {
     container.classList.remove('active');
 });

 const mainContainer = document.querySelector('.container');
const regForm = document.querySelector('.Register form');
const logForm = document.querySelector('.login form');

regForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const regUsername = regForm.querySelector('input[type="text"]').value;
    const regEmail = regForm.querySelector('input[type="email"]').value;
    const regPassword = regForm.querySelector('input[type="password"]').value;
    const regAdminCode = regForm.querySelector('#adminCode').value.trim();

    localStorage.setItem('savedUsername', regUsername);
    localStorage.setItem('savedEmail', regEmail);
    localStorage.setItem('savedPassword', regPassword);

    if(regAdminCode === '2511'){  // الكود السري للادمن
        localStorage.setItem('userRole', 'admin');
    } else {
        localStorage.setItem('userRole', 'user');
    }

    alert('Registration successful! You can now login.');
    regForm.reset();
    mainContainer.classList.remove('active');
});

logForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const logUsername = logForm.querySelector('input[type="text"]').value;
    const logPassword = logForm.querySelector('input[type="password"]').value;

    const storedUsername = localStorage.getItem('savedUsername');
    const storedPassword = localStorage.getItem('savedPassword');
    const storedRole = localStorage.getItem('userRole');

    if(logUsername === storedUsername && logPassword === storedPassword){
        if(storedRole === 'admin'){
            alert('Welcome Admin! Redirecting to dashboard...');
             window.location.href = 'admin.html';
        } else {
            alert('Welcome User! Redirecting to home...');
             window.location.href = 'home.html';
        }
    } else {
        alert('Invalid username or password!');
    }
});

 

const registerForm = document.querySelector('.Register form');
const loginForm = document.querySelector('.login form');

registerForm.addEventListener('submit', (e) => {
  e.preventDefault(); 

  const username = registerForm.querySelector('input[type="text"]').value;
  const password = registerForm.querySelector('input[type="password"]').value;

 
  localStorage.setItem('username', username);
  localStorage.setItem('password', password);

  alert('Registration successful! You can now login.');

  registerForm.reset();

 
  container.classList.remove('active'); 
});

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const username = loginForm.querySelector('input[type="text"]').value;
  const password = loginForm.querySelector('input[type="password"]').value;

  const storedUsername = localStorage.getItem('username');
  const storedPassword = localStorage.getItem('password');

  if(username === storedUsername && password === storedPassword){
    alert('Login successful!');
   
     window.location.href = 'home.html'; 
  } else {
    alert('Invalid username or password!');
  }
});




