{
  const button = document.querySelector('.twilight');
  const setNight = night => {
    document.body.classList.toggle('night', night);
    button.querySelector('span').textContent = night ? 'Switch to day' : 'Switch to night';
  };
  try {setNight(localStorage.getItem('dtd-meadow') === 'night')} catch {}
  button.hidden = false;
  button.addEventListener('click', () => {
    const night = !document.body.classList.contains('night');
    setNight(night);
    try {localStorage.setItem('dtd-meadow', night ? 'night' : 'day')} catch {}
  });
}
