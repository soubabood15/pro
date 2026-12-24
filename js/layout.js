// الشريط العلوي والسفلي والسلة: مشتركين بين كل الصفحات. عدّلهم من هون مرة وحدة.
const PAGE = document.body.dataset.page;
// بصفحة المنتج: المنتج من الرابط، والقسم المعلّم فوق هو قسمه
const ITEM = PAGE === 'product' ? P.find(p => p.id === new URLSearchParams(location.search).get('id')) : null;
const SECTION = ITEM ? ITEM.c : PAGE;
// soft: انتقال بسيط بالتلاشي، للملف المفتوح مباشرة (file://) أو متصفح ما بيدعم طيران القطعة بين الصفحات
let SOFT = !('onpagereveal' in window) || location.protocol === 'file:';
try { if (sessionStorage.getItem('fly') === '1') SOFT = false; } catch (e) {}
document.documentElement.classList.toggle('soft', SOFT);
addEventListener('pagereveal', e => {
  if (!e.viewTransition) return;
  SOFT = false;
  document.documentElement.classList.remove('soft');
  try { sessionStorage.setItem('fly', '1'); } catch (err) {}
});
const link = c => `<a href="${c.file}" ${c.k === SECTION ? 'aria-current="page"' : ''}>${c.n}</a>`;
const LINKS = CATS.map(link).join('');

document.body.insertAdjacentHTML('afterbegin', `
<header>
  <a class="logo" href="index.html"><img src="images/logo.webp" alt="النادي الفيصلي، الصفحة الرئيسية"></a>
  <nav aria-label="الأقسام">${LINKS}</nav>
  <div class="tools">
    <button id="sbtn" aria-label="بحث" aria-expanded="false"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg></button>
    <button id="cbtn" aria-label="السلة"><svg viewBox="0 0 24 24"><path d="M4 8h16l-1.2 13H5.2zM8.5 10V7a3.5 3.5 0 0 1 7 0v3"/></svg><span id="count"></span></button>
  </div>
</header>
<nav class="mnav" aria-label="الأقسام">${LINKS}</nav>
<form id="sbox" action="products.html" hidden><label class="sr" for="q">ابحث عن منتج</label><input class="txt" id="q" name="q" type="search" autocomplete="off" placeholder="ابحث عن قميص، بولو، ترمس"></form>`);

document.querySelector('main').insertAdjacentHTML('afterend', `
<footer>
  <div class="fcols">
    <div><h2>الأقسام</h2>${LINKS}${link(ALL)}</div>
    <div><h2>المتجر الرسمي</h2><a href="https://alfaisalystore.com" target="_blank" rel="noopener">الموقع الإلكتروني</a><a href="https://www.instagram.com/alfaisalystore" target="_blank" rel="noopener">إنستغرام</a></div>
    <p class="about">نموذج تصميم من Korvix، غير تابع للنادي. أسعار المنتجات ومعظم صورها من المتجر الرسمي بتاريخ 24 كانون الأول 2026، وقد يتغيّر التوفر.</p>
  </div>
</footer>
<dialog id="cart" aria-labelledby="ct"><div class="hd"><h2 id="ct">السلة</h2><button class="x" data-close aria-label="إغلاق">×</button></div><div id="lines"></div><div class="sum" id="sum"></div></dialog>
<div id="toast" role="status"></div>`);

// شريط الجوال السفلي وقائمة الأقسام
const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const picture = i => IMG[i + '_cut'] && !GH.includes(i) ? IMG[i + '_cut'] : IMG[i];
document.body.insertAdjacentHTML('beforeend', `
<nav class="tabbar" aria-label="التنقّل">
  <a href="index.html" ${PAGE === 'home' ? 'aria-current="page"' : ''}>${icon('<path d="M4 11 12 4l8 7v9h-5.5v-6h-5v6H4z"/>')}الرئيسية</a>
  <button data-tab="menu" ${PAGE !== 'home' ? 'aria-current="true"' : ''}>${icon('<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>')}الأقسام</button>
  <button data-tab="search">${icon('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>')}بحث</button>
  <button data-tab="cart">${icon('<path d="M4 8h16l-1.2 13H5.2zM8.5 10V7a3.5 3.5 0 0 1 7 0v3"/>')}السلة<span id="tcount"></span></button>
</nav>
<dialog id="menu" aria-labelledby="mt">
  <div class="hd"><h2 id="mt">الأقسام</h2><button class="x" data-close aria-label="إغلاق">×</button></div>
  <div class="mlist">${CATS.concat(ALL).map((c, i) => `<a href="${c.file}" ${c.k === SECTION ? 'aria-current="page"' : ''} style="--bg:${c.bg};--i:${i}"><span class="mi"><img src="${picture(c.show[0])}" alt=""></span>${c.n}</a>`).join('')}</div>
</dialog>`);
