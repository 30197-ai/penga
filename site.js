/* ===== ตั้งค่าสี/ฟอนต์ Tailwind (ใช้ร่วมทุกหน้า) ===== */
tailwind.config = { theme: { extend: {
  colors: { blush: { 50:'#FFF7F9',100:'#FCE7EE',200:'#F8CFDD',300:'#F0A8C0',500:'#D9648A',700:'#9E2F59',900:'#4A1A2C' }, ash:'#6B6470' },
  fontFamily: { head:['"Noto Serif Thai"','serif'], body:['Sarabun','sans-serif'] }
}}};

/* ===== เมนูและฟุตเตอร์ที่ใช้ร่วมกันทุกหน้า (แก้ที่นี่ที่เดียว) ===== */
const PAGES = [['index.html','หน้าแรก'],['about.html','เกี่ยวกับฉัน'],['projects.html','ผลงาน'],['activities.html','กิจกรรมและเกียรติบัตร'],['contact.html','ติดต่อ']];
document.addEventListener('DOMContentLoaded', () => {
  const cur = document.body.dataset.page;
  const links = PAGES.map(([h,t]) => h === cur
    ? `<a href="${h}" aria-current="page" class="px-3 py-2 rounded-full bg-blush-200 text-blush-700 font-semibold">${t}</a>`
    : `<a href="${h}" class="px-3 py-2 rounded-full hover:bg-blush-100 text-blush-900">${t}</a>`).join('');
  document.getElementById('nav').innerHTML = `
  <header class="sticky top-0 z-40 bg-blush-50/90 backdrop-blur border-b border-blush-200">
    <div class="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
      <a href="index.html" class="font-head font-bold text-lg text-blush-700">ทอรุ้ง ชัยศิริ</a>
      <nav class="hidden md:flex items-center gap-1 text-sm" aria-label="เมนูหลัก">${links}</nav>
      <button id="menuBtn" class="md:hidden p-2 rounded-lg hover:bg-blush-100" aria-label="เปิดเมนู" aria-expanded="false">
        <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    </div>
    <nav id="mobileMenu" class="hidden md:hidden flex-col px-5 pb-4 text-sm gap-1" aria-label="เมนูมือถือ">${links}</nav>
  </header>`;
  const m = document.getElementById('mobileMenu'), b = document.getElementById('menuBtn');
  b.onclick = () => { m.classList.toggle('hidden'); m.classList.toggle('flex'); b.setAttribute('aria-expanded', m.classList.contains('flex')); };
  document.getElementById('footer').innerHTML = `
  <footer class="mt-20 bg-blush-100 border-t border-blush-200">
    <div class="max-w-6xl mx-auto px-5 py-10 grid gap-6 md:grid-cols-2 items-center">
      <div><p class="font-head font-bold text-blush-700">ทอรุ้ง ชัยศิริ</p>
        <p class="text-sm text-ash">นักเรียนชั้นมัธยมศึกษาปีที่ 6 โรงเรียนเตรียมอุดมศึกษาพัฒนาการ รัชดา</p></div>
      <div class="flex flex-wrap gap-x-4 gap-y-1 text-sm md:justify-end">${PAGES.map(([h,t])=>`<a href="${h}" class="hover:text-blush-700">${t}</a>`).join('')}</div>
    </div>
    <p class="text-center text-xs text-ash pb-6">© 2026 Student Portfolio – สำหรับยื่น TCAS รอบ Portfolio</p>
  </footer>`;
});

/* ===== รูปโหลดไม่ขึ้น -> แสดงกรอบสีชมพูแทน (ไม่มีรูปแตก) ===== */
const FB = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#F8CFDD"/><text x="400" y="310" font-size="34" text-anchor="middle" fill="#9E2F59" font-family="sans-serif">รูปตัวอย่าง</text></svg>');
document.addEventListener('error', e => { const t = e.target; if (t.tagName === 'IMG' && !t.dataset.fb) { t.dataset.fb = 1; t.src = FB; } }, true);

/* ===== Lightbox: คลิกรูปที่มี data-lightbox เพื่อขยาย ===== */
function openLightbox(src, alt) {
  const o = document.createElement('div');
  o.className = 'fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 cursor-zoom-out';
  o.innerHTML = `<img src="${src.replace(/w=\d+/, 'w=1600')}" alt="${alt || ''}" class="max-h-full max-w-full rounded-lg object-contain">`;
  const close = () => { o.remove(); document.removeEventListener('keydown', esc); };
  const esc = ev => ev.key === 'Escape' && close();
  o.onclick = close; document.addEventListener('keydown', esc); document.body.appendChild(o);
}
document.addEventListener('click', e => { const i = e.target.closest('img[data-lightbox]'); if (i) openLightbox(i.src, i.alt); });
