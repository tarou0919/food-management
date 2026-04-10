document.addEventListener('DOMContentLoaded', () => {
  const nav = document.createElement('nav');
  nav.className = 'nav';
  nav.innerHTML = `
    <a class="nav-brand" href="index.html">店舗管理</a>
    <div class="nav-links">
      <a class="nav-link" href="index.html">ダッシュボード</a>
      <a class="nav-link" href="quality.html">① クレーム管理</a>
      <a class="nav-link" href="equipment.html">② 厨房機器管理</a>
      <a class="nav-link" href="production.html">③ 売上・提供実績</a>
      <a class="nav-link" href="schedule.html">④ 発注・納品管理</a>
      <a class="nav-link" href="skillmap.html">⑤ スタッフスキル</a>
      <a class="nav-link" href="demo.html">デモデータ</a>
    </div>`;
  document.body.prepend(nav);
  const page = location.pathname.split('/').pop() || 'index.html';
  nav.querySelectorAll('.nav-link').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
});
