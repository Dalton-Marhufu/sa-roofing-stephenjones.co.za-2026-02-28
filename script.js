const form = document.getElementById('quoteForm');
const formMessage = document.getElementById('formMessage');
document.getElementById('year').textContent = new Date().getFullYear();

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get('name')?.toString().trim();
  const phone = data.get('phone')?.toString().trim();
  const service = data.get('service')?.toString().trim();

  if (!name || !phone || !service) {
    formMessage.textContent = 'Please complete name, phone, and service.';
    return;
  }

  formMessage.textContent = `Thanks ${name}, your quote request is ready. Call 021 761 2617 to confirm scheduling.`;
  form.reset();
});

for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
