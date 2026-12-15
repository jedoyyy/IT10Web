document.body.className = '';
  card.className = 'card';
  void card.offsetWidth;

  if (u === 'user' && p === '123456789') {
    document.body.classList.add('ok');
    card.classList.add('ok');
    logo.textContent = '✓';
    msg.style.color = '#16a34a';
    msg.textContent = 'Welcome, ' + u + '!';
  } else {
    document.body.classList.add('err');
    card.classList.add('err');
    logo.textContent = '!';
    msg.style.color = '#dc2626';
    msg.textContent = 'Wrong username or password!';
  }


document.getElementById('forgot').addEventListener('click', (e) => {
  e.preventDefault();
  msg.style.color = '#1877f2';
  msg.textContent = 'Reset link sent!';
});