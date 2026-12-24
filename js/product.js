// صفحة المنتج: product.html?id=...
if (!ITEM) {
  $('#product').outerHTML = '<div class="missing"><h1>المنتج غير موجود</h1><p>قد يكون الرابط ناقصاً.</p><a class="btn" href="products.html">تصفّح جميع المنتجات</a></div>';
  $('#also').remove();
} else {
  const p = ITEM;
  const cat = CATS.find(c => c.k === p.c);
  document.title = `${full(p)}: متجر الفيصلي (نموذج تصميم)`;

  // من وين طارت القطعة (بتحفظها takeOff بـ app.js)
  try {
    const [top, bottom] = JSON.parse(sessionStorage.getItem('kit'));
    document.documentElement.style.setProperty('--clip-top', top);
    document.documentElement.style.setProperty('--clip-bottom', bottom);
  } catch (e) {}

  // الصور: الأساسية، بعدين اللقطات القريبة من SHOTS. إذا ناقصة بنقرّب شوي من نفس الصورة (التكبير الزايد بيخليها ناعمة)
  const shots = (SHOTS[p.id] || []).map((k, i) => ({
    i: k === 'padr' ? `<img class="g" src="${IMG[k]}" alt="${p.n}، لون آخر">` : `<img src="images/${k}.webp" alt="لقطة قريبة: ${p.n}" loading="lazy">`,
    z: '',
  }));
  if (GH.includes(p.id) && shots.length < 2) {
    [['1.28', '50% 12%', 'الصدر والياقة'], ['1.28', '50% 78%', 'القماش والطرف']].slice(shots.length && p.id !== 'pad' ? 1 : 0).slice(0, 2 - shots.length).forEach(([z, o, t]) =>
      shots.push({ i: `<img src="${IMG[p.id]}" alt="${p.n}: ${t}">`, z: `--z:${z};--o:${o}` }));
  }

  // قطع من نفس العيلة: كل الأطقم مع بعض، والباقي ألوان نفس القطعة
  const family = P.filter(x => x.c === p.c && (p.c === 'kits' || p.c === 'polo' || x.n === p.n));
  const chosen = p.v.find(v => v[0] === 'L' && v[2]) || p.v.find(v => v[2]);
  const label = p.off ? 'نفدت الكمية' : 'أضف إلى السلة';

  $('#product').innerHTML = `
    <nav class="crumbs" aria-label="مسار الصفحة"><a href="index.html">الرئيسية</a><span aria-hidden="true">/</span><a href="${cat.file}">${cat.n}</a><span aria-hidden="true">/</span><span>${p.n}</span></nav>
    <div class="pgrid">
      <div>
        <div class="gallery" id="gallery" ${shots.length ? 'tabindex="0" role="group" aria-label="صور المنتج"' : ''}>
          <div class="shot main"><img id="mi" class="${gc(p.id).trim()}" src="${IMG[p.id]}" alt="${full(p)}"></div>
          ${shots.map(s => `<div class="shot ${s.z ? 'zoom' : ''}" style="${s.z}"><div class="in">${s.i}</div></div>`).join('')}
        </div>
        <div class="gdots" aria-hidden="true">${'<i></i>'.repeat(shots.length + 1)}</div>
      </div>
      <div class="pcard">
        <form id="buy">
          <h1>${p.n}</h1>
          <span class="sub">${p.m}</span>
          <span class="price">${jd(p.p)}</span>
          ${family.length > 1 ? `<div class="set"><b>${p.c === 'kits' ? 'اختر الطقم' : p.c === 'polo' ? 'اختر البولو' : 'اختر اللون'}</b><div class="kits">${family.map(x => `<a href="${url(x.id)}" ${x === p ? 'aria-current="true"' : ''} aria-label="${full(x)}" title="${full(x)}"><img src="${IMG[x.id]}" alt=""></a>`).join('')}</div></div>` : ''}
          ${one(p) ? '' : `<fieldset><legend>المقاس</legend><div class="opts">${p.v.map(v => `<label><input type="radio" name="s" value="${v[1]}" ${v[2] ? '' : 'disabled'} ${v === chosen ? 'checked' : ''}><span>${v[0]}</span></label>`).join('')}</div></fieldset>`}
          <button class="btn" id="addbtn" ${p.off ? 'disabled' : ''}>${label}</button>
          <p class="note">يتم الدفع والتوصيل عن طريق المتجر الرسمي.</p>
        </form>
        <details open><summary>وصف المنتج</summary><p>${p.d}</p></details>
        <details><summary>الشراء والتوصيل</summary><p>تنتقل سلتك إلى المتجر الرسمي لإتمام الدفع، وتُحسب كلفة التوصيل هناك. <a href="${O}/products/${p.h}" target="_blank" rel="noopener"><u>عرض المنتج في المتجر الرسمي</u></a></p></details>
      </div>
    </div>
    ${p.off ? '' : `<div class="buybar off"><button class="btn" form="buy"><span>${label}</span><span>${jd(p.p)}</span></button></div>`}`;

  let busy = false;
  $('#buy').onsubmit = e => {
    e.preventDefault();
    if (busy) return;
    add(p.id, one(p) ? p.v[0][1] : $('#buy [name=s]:checked').value);
    const first = $('#gallery').scrollLeft === 0 && $('#mi').getBoundingClientRect().bottom > 120;
    busy = true;
    flyToCart(first ? $('#mi') : null, () => { busy = false; show(); });
  };

  // زر الجوال الثابت بيختفي لما الزر الأصلي يبان
  if ($('.buybar')) new IntersectionObserver(([e]) => $('.buybar').classList.toggle('off', e.isIntersecting || e.boundingClientRect.top < 0)).observe($('#addbtn'));

  // نقاط الصور
  const dots = [...document.querySelectorAll('.gdots i')];
  const mark = () => {
    const at = Math.round(Math.abs($('#gallery').scrollLeft) / $('#gallery').clientWidth);
    dots.forEach((d, i) => d.classList.toggle('on', i === at));
  };
  $('#gallery').addEventListener('scroll', mark, { passive: true });
  mark();

  // قد يعجبك أيضاً: من نفس القسم أول، بعدين الباقي
  const rest = P.filter(x => x !== p && !x.off);
  const more = rest.filter(x => x.c === p.c).concat(rest.filter(x => x.c !== p.c && ['home', 'black', 'zipr', 'polow', 'train', 'flaskb', 'pad', 'polob'].includes(x.id))).slice(0, 10);
  const arrow = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  $('#also').innerHTML = `
    <h2 id="ah">قد يعجبك أيضاً</h2>
    <div class="rail">
      <button class="prev" aria-label="السابق">${arrow('m9 5 7 7-7 7')}</button>
      <div class="track">${more.map(card).join('')}</div>
      <button class="next" aria-label="التالي">${arrow('m15 5-7 7 7 7')}</button>
    </div>`;
  const track = $('.track');
  const ends = () => {
    const x = Math.abs(track.scrollLeft);
    $('.rail .prev').disabled = x < 8;
    $('.rail .next').disabled = x > track.scrollWidth - track.clientWidth - 8;
  };
  const move = d => track.scrollBy({ left: d * track.clientWidth * .75, behavior: 'smooth' });
  $('.rail .prev').onclick = () => move(1);
  $('.rail .next').onclick = () => move(-1);
  track.addEventListener('scroll', ends, { passive: true });
  addEventListener('resize', () => { ends(); mark(); });
  ends();
}
