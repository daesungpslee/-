{
  const btn = document.querySelector('.burger'), menu = document.getElementById('menu');
  const toggle = open => { menu.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };
  btn.addEventListener('click', () => toggle(!menu.classList.contains('open')));
  menu.addEventListener('click', e => e.target.closest('a') && toggle(false));
  addEventListener('keydown', e => e.key === 'Escape' && toggle(false));
}
