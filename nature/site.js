'use strict';
// Use the same Formspree ID for all four designs after the owner connects the inbox.
const formId = 'YOUR_FORM_ID';
const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.firstElementChild.textContent = open ? 'Close' : 'Menu';
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.mast')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.querySelector('.year').textContent = new Date().getFullYear();
for (const group of document.querySelectorAll('[data-picker]')) {
  const options = group.querySelectorAll('button');
  const panels = document.querySelectorAll('#' + group.dataset.picker + ' > [data-option]');
  const choose = index => {
    options.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    panels.forEach((panel, i) => {panel.hidden = i !== index});
  };
  options.forEach((button, i) => button.addEventListener('click', () => choose(i)));
  choose(0);
  group.hidden = false;
}
const form = document.querySelector('form');
const statusEl = form.querySelector('[role=status]');
const submit = form.querySelector('[type=submit]');
const live = formId !== 'YOUR_FORM_ID' && formId.trim() !== '';
if (live) {
  form.action = 'https://formspree.io/f/' + formId;
  document.querySelector('.preview-note').hidden = true;
  submit.textContent = 'Send message';
}
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!live) {
    statusEl.textContent = 'Your message is ready. This preview isn’t connected to an inbox, so nothing has been sent.';
    return;
  }
  statusEl.textContent = '';
  submit.disabled = true;
  submit.textContent = 'Sending…';
  try {
    const response = await fetch(form.action, {method:'POST', body:new FormData(form), headers:{Accept:'application/json'}});
    if (!response.ok) throw new Error('Unable to send');
    form.reset();
    const thanks = document.createElement('p');
    thanks.tabIndex = -1;
    thanks.textContent = 'Thank you. Your message has been sent and I’ll be in touch soon.';
    form.replaceWith(thanks);
    thanks.focus();
  } catch {
    statusEl.textContent = 'Your message couldn’t be sent. Please try again in a few minutes.';
    submit.disabled = false;
    submit.textContent = 'Send message';
  }
});
submit.disabled = false;
