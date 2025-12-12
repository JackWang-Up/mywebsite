// Small interactive bits: mobile nav, theme toggle, contact form demo
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('main-nav');
  const navOpen = document.getElementById('nav-open');
  const navClose = document.getElementById('nav-close');
  const themeToggle = document.getElementById('theme-toggle');
  const yearEl = document.getElementById('year');

  yearEl.textContent = new Date().getFullYear();

  // mobile nav controls
  if(navOpen){
    navOpen.addEventListener('click', () => {
      nav.style.transform = 'translateY(0)';
    });
  }
  if(navClose){
    navClose.addEventListener('click', () => {
      nav.style.transform = '';
    });
  }

  // theme toggle (light/dark)
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('prefers-dark', isDark ? '1' : '0');
  });

  // restore theme preference
  if(localStorage.getItem('prefers-dark') === '1'){
    document.body.classList.add('dark');
  }
});

// demo contact handler (does not send anywhere)
function handleForm(e){
  e.preventDefault();
  const f = e.target;
  const name = f.name.value.trim() || 'Friend';
  alert(`Thanks, ${name}! Your message was received (demo). Replace handleForm with your server or form backend to actually send messages.`);
  f.reset();
}