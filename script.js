// Мобильное меню, подсветка активного раздела и проверка формы.
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const sections = document.querySelectorAll('main section[id]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach((section) => observer.observe(section));

document.getElementById('year').textContent = new Date().getFullYear();

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !email || !message) {
    formMessage.textContent = 'Пожалуйста, заполните все поля формы.';
    formMessage.classList.remove('success');
    return;
  }

  if (!email.includes('@') || !emailIsValid) {
    formMessage.textContent = 'Проверьте Email: укажите корректный адрес с символом @.';
    formMessage.classList.remove('success');
    return;
  }

  const subject = encodeURIComponent(`Сообщение с портфолио от ${name}`);
  const body = encodeURIComponent(`Имя: ${name}\nEmail: ${email}\n\nСообщение:\n${message}`);
  formMessage.textContent = 'Данные проверены. Открываем почтовое приложение…';
  formMessage.classList.add('success');
  window.location.href = `mailto:bajram2312@mail.ru?subject=${subject}&body=${body}`;
});
