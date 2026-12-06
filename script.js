document.addEventListener('DOMContentLoaded', () => {
  // Animasi scroll (AOS) - aman jika CDN gagal dimuat
  if (window.AOS) AOS.init({ duration: 900, once: true, easing: 'ease-out-cubic', offset: 60 });

  const nav = document.getElementById('nav');
  const toTop = document.getElementById('toTop');
  const heroImg = document.querySelector('.hero-photo img');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Navbar berubah saat scroll, tombol back-to-top, dan parallax ringan pada foto hero
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 40);
    toTop.classList.toggle('show', y > 600);
    if (heroImg && !reduceMotion && y < window.innerHeight) {
      heroImg.style.transform = `translateY(${y * 0.06}px) scale(1.1)`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal judul saat muncul di layar
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el));

  // Indikator menu aktif (scroll spy)
  const links = Array.from(document.querySelectorAll('.nav-link'));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('header[id], section[id]').forEach((s) => spy.observe(s));

  // Tutup menu hamburger setelah link diklik (mobile)
  const menu = document.getElementById('menu');
  links.forEach((l) => l.addEventListener('click', () => {
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }));

  // Modal detail proyek: isi dari atribut data-* pada tombol View Project
  const modal = document.getElementById('projectModal');
  modal.addEventListener('show.bs.modal', (ev) => {
    const d = ev.relatedTarget.dataset;
    const img = document.getElementById('mImg');
    img.src = d.img;
    img.alt = 'Thumbnail ' + d.title;
    document.getElementById('mCat').textContent = d.cat;
    document.getElementById('mTitle').textContent = d.title;
    document.getElementById('mDesc').textContent = d.desc;
  });
});
