{
  const btn = document.querySelector('.burger'), menu = document.getElementById('menu');
  const toggle = open => { menu.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };
  btn.addEventListener('click', () => toggle(!menu.classList.contains('open')));
  menu.addEventListener('click', e => e.target.closest('a') && toggle(false));
  addEventListener('keydown', e => e.key === 'Escape' && toggle(false));

  // 납품실적 검색 (records.html)
  const q = document.getElementById('q'), b = document.getElementById('b');
  if (q && b) {
    const rows = [...document.querySelectorAll('#rows tr')];
    const norm = s => s.replace(/\s/g, '').toLowerCase();
    const filter = () => {
      let n = 0, homes = 0;
      for (const r of rows) {
        const hit = (!b.value || r.dataset.b === b.value) && norm(r.cells[1].textContent + r.cells[2].textContent).includes(norm(q.value));
        r.hidden = !hit;
        if (hit) { n++; homes += +r.cells[3].textContent.replace(/,/g, ''); }
      }
      document.getElementById('sum').textContent = `${n}개 현장, ${homes.toLocaleString('ko-KR')}세대`;
      document.getElementById('none').hidden = n > 0;
    };
    q.addEventListener('input', filter);
    b.addEventListener('change', filter);
    filter();
  }
}
