const O = 'https://alfaisalystore.com';
const gc=k=>GH.includes(k)?' g':'';
const $=s=>document.querySelector(s),by=i=>P.find(p=>p.id===i),jd=n=>n+' د.أ',full=p=>p.n+' '+p.m,one=p=>p.v[0][0]==='-';
const url=i=>'product.html?id='+i;
let cart=[];try{cart=(JSON.parse(localStorage.getItem('fstore2'))||[]).filter(l=>by(l.id)&&by(l.id).v.some(v=>v[1]===l.v))}catch(e){}

// ---------- الصفحة الرئيسية ----------
if ($('#line')) {
  $('#line').innerHTML = ['pad', 'zipr', 'sweat', 'wpnavy', 'padk'].map(i => {
    const p = by(i);
    return `<a data-id="${i}" href="${url(i)}"><img src="${IMG[i + '_cut']}" alt=""><span class="tag"><b>${p.n}</b>${p.m.split('،')[0]}، ${jd(p.p)}</span></a>`;
  }).join('');
}
// صورة بخلفية شفافة للواجهات الملوّنة
const floating = i => GH.includes(i) ? `<img class="g" src="${IMG[i]}" alt="">` : `<img class="g" src="${IMG[i + '_cut'] || IMG[i]}" alt="">`;
const pieces = n => n === 1 ? 'قطعة واحدة' : n === 2 ? 'قطعتان' : n <= 10 ? n + ' قطع' : n + ' قطعة';
if ($('#panels')) {
  $('#panels').innerHTML = CATS.map(c => `
    <a class="panel" href="${c.file}" style="--bg:${c.bg};--ink:${c.ink}">
      <span class="name">${c.n}</span>
      <span class="n">${pieces(P.filter(p => p.c === c.k).length)}</span>
      ${floating(c.show[0])}
    </a>`).join('');
}

// ---------- صفحات الأقسام ----------
const CAT = PAGE === 'all' ? ALL : CATS.find(c => c.k === PAGE);
let term = '', size = '', shown = null;

function card(p) {
  const quick = one(p) || p.off ? '' : `<div class="quick" role="group" aria-label="إضافة سريعة">${p.v.filter(v => v[2]).map(v => `<button data-q="${p.id}" data-v="${v[1]}" aria-label="أضف مقاس ${v[0]} للسلة">${v[0]}</button>`).join('')}</div>`;
  return `<article class="p ${p.off ? 'off' : ''}">
    <div class="wrap">
      <a class="pic" data-id="${p.id}" href="${url(p.id)}" tabindex="-1" aria-hidden="true">
        <img class="a${gc(p.id)}" src="${IMG[p.id]}" alt="">
        ${p.b ? `<img class="b${gc(p.b)}" src="${IMG[p.b]}" alt="">` : ''}
        ${p.off ? '<span class="sold">نفدت الكمية</span>' : ''}
      </a>${quick}
    </div>
    <div class="info"><div><h3><a data-id="${p.id}" href="${url(p.id)}">${p.n}</a></h3><small>${p.m}</small></div><span class="price">${jd(p.p)}</span></div>
  </article>`;
}

function grid() {
  const inCat = P.filter(p => PAGE === 'all' || p.c === PAGE);
  const list = inCat
    .filter(p => !term || (p.n + ' ' + p.m + ' ' + p.d + ' ' + (p.k || '')).includes(term))
    .filter(p => !size || p.v.some(v => v[0] === size && v[2]))
    .sort((a, b) => a.off - b.off);
  const sizes = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'].filter(s => inCat.some(p => p.v.some(v => v[0] === s && v[2])));
  $('#sizes').innerHTML = sizes.length ? `<span>متوفر بمقاس</span><button data-size="" aria-pressed="${!size}">الكل</button>` + sizes.map(s => `<button data-size="${s}" aria-pressed="${s === size}">${s}</button>`).join('') : '';
  $('#total').textContent = list.length ? pieces(list.length) + (term ? ` مطابقة لكلمة «${term}»` : '') : '';
  const show = list.map(p => p.id).join();
  if (show !== shown) { $('#grid').classList.toggle('fresh', shown !== null); shown = show; }
  $('#grid').innerHTML = list.map(card).join('') || '<p class="none">لا توجد نتائج. جرّب مقاساً آخر، أو كلمة أقصر مثل «بولو» أو «سترة».</p>';
  [...$('#grid').children].forEach((e, i) => e.style.setProperty('--i', Math.min(i, 11)));
}

if (CAT) {
  const hero = $('#cathero');
  hero.style.setProperty('--bg', CAT.bg);
  hero.style.setProperty('--ink', CAT.ink);
  hero.innerHTML = `
    <div class="copy"><h1>${CAT.t}</h1><p>${CAT.s}</p></div>
    <div class="trio stage3">${CAT.show.map(i => `<a data-id="${i}" href="${url(i)}" aria-label="${full(by(i))}">${floating(i)}</a>`).join('')}</div>`;
  term = PAGE === 'all' ? (new URLSearchParams(location.search).get('q') || '').trim() : '';
}

// ---------- السلة ----------
function add(id,v){const l=cart.find(x=>x.v===v);l?l.q++:cart.push({id,v,q:1});save()}
function save(){try{localStorage.setItem('fstore2',JSON.stringify(cart))}catch(e){}const c=cart.reduce((a,l)=>a+l.q,0);$('#count').textContent=$('#tcount').textContent=c||'';$('#cbtn').setAttribute('aria-label',`السلة، عدد القطع ${c}`);draw()}
function draw(){const E=!cart.length;$('#sum').hidden=E;$('#sum').style.display=E?'none':'';if(E){$('#lines').innerHTML='<div class="empty"><p>سلتك فارغة.</p><button class="btn" data-close data-go>تصفّح المنتجات</button></div>';return}
 $('#lines').innerHTML=cart.map((l,i)=>{const p=by(l.id),v=p.v.find(x=>x[1]===l.v);return `<div class="ln"><a class="th" href="${url(p.id)}" aria-label="${full(p)}"><img class="${gc(p.id)}" src="${IMG[p.id]}" alt=""></a><div><b>${p.n}</b><small>${p.m}</small>${one(p)?'':`<small>مقاس ${v[0]}</small>`}<div class="qty"><button data-d="1" data-l="${i}" aria-label="زيادة الكمية">+</button><span>${l.q}</span><button data-d="-1" data-l="${i}" aria-label="إنقاص الكمية">−</button></div></div><span class="price">${jd(p.p*l.q)}</span></div>`}).join('');
 $('#sum').innerHTML=`<div class="r"><span>التوصيل</span><span>يُحسب في المتجر الرسمي</span></div><div class="r tot"><span>المجموع</span><span>${jd(cart.reduce((a,l)=>a+by(l.id).p*l.q,0))}</span></div><a class="btn" id="pay" target="_blank" rel="noopener" href="${O}/cart/${cart.map(l=>l.v+':'+l.q).join(',')}">إتمام الشراء في المتجر الرسمي</a>`}
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function show(){draw();const c=$('#cart');if(!c.open)c.showModal()}
let tt;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2400)}
document.addEventListener('click',e=>{const t=e.target,g=s=>t.closest(s);let b;
 if(b=g('[data-id]'))takeOff(b,e);
 else if(b=g('[data-q]')){const p=by(b.dataset.q);add(p.id,b.dataset.v);flyToCart(b.closest('.p').querySelector('.a'));toast(`أُضيف إلى السلة: ${p.n}، مقاس ${b.textContent}`)}
 else if(b=g('[data-size]')){size=b.dataset.size;grid();$(`[data-size="${size}"]`).focus()}
 else if(b=g('[data-l]')){const l=cart[b.dataset.l];l.q+=+b.dataset.d;if(l.q<1){const n=b.dataset.l,row=b.closest('.ln');row.style.height=row.offsetHeight+'px';row.offsetHeight;row.style.height='';row.classList.add('gone');cart.splice(n,1);setTimeout(save,calm()?0:330)}else save()}
 if(b=g('[data-close]')){b.closest('dialog').close();if('go' in b.dataset){if($('#shop'))$('#shop').scrollIntoView();else location.href=ALL.file}}
 else if(t.tagName==='DIALOG')t.close()});
$('#cbtn').onclick=show;

// البحث: بصفحة "كل المنتجات" بيصفّي وإنت بتكتب، وبباقي الصفحات Enter بينقلك عليها
$('#sbtn').onclick = () => {
  const box = $('#sbox');
  box.hidden = !box.hidden;
  $('#sbtn').setAttribute('aria-expanded', !box.hidden);
  if (!box.hidden) $('#q').focus();
};
$('#sbox').onsubmit = e => {
  if (PAGE === 'all') e.preventDefault();
  else if (!$('#q').value.trim()) e.preventDefault();
};
if (PAGE === 'all') {
  $('#q').oninput = e => {
    term = e.target.value.trim();
    grid();
    const y = $('#shop').getBoundingClientRect().top;
    if (term && (y > 260 || y < -300)) $('#shop').scrollIntoView();
  };
  if (term) { $('#sbox').hidden = false; $('#sbtn').setAttribute('aria-expanded', true); $('#q').value = term; $('#cathero').hidden = true; }
}

if (CAT) grid();
save();
// شريط الجوال السفلي
document.querySelector('.tabbar').addEventListener('click', e => {
  const tab = e.target.closest('[data-tab]')?.dataset.tab;
  if (tab === 'menu') $('#menu').showModal();
  if (tab === 'cart') show();
  if (tab === 'search') {
    if ($('#sbox').hidden) $('#sbtn').click();
    else $('#q').focus();
  }
});
// القسم الحالي يبان بأول شريط الأقسام
const current = $('.mnav [aria-current]');
if (current) $('.mnav').scrollLeft += current.getBoundingClientRect().left - ($('.mnav').clientWidth - current.offsetWidth) / 2;

// motion: shirts rise in once when first seen
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 document.documentElement.classList.add('mo');
 const io=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('live',e.isIntersecting);if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.2});
 document.querySelectorAll('.stage3,.line,.honours,.panels').forEach(e=>io.observe(e));
}

// القطعة بتصغر وبتطير لأيقونة السلة، وبعدها done
function flyToCart(image, done = () => {}) {
  const cartIcon = [$('.tabbar [data-tab=cart]'), $('#cbtn')].find(e => e.offsetParent !== null || getComputedStyle(e).position === 'fixed') || $('#cbtn');
  const bump = () => [$('#count'), $('#tcount')].forEach(e => { e.classList.remove('pop'); e.offsetWidth; e.classList.add('pop'); });
  if (!image || calm()) { bump(); return done(); }
  const a = image.getBoundingClientRect(), b = cartIcon.getBoundingClientRect();
  const copy = image.cloneNode();
  copy.removeAttribute('id');
  copy.className = 'flyer';
  copy.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
  document.body.append(copy);
  const x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height / 2 - a.top - a.height / 2;
  copy.animate([
    { transform: 'none', opacity: 1 },
    { transform: `translate(${x * .55}px, ${y * .55 - 40}px) scale(.45)`, opacity: 1, offset: .55 },
    { transform: `translate(${x}px, ${y}px) scale(.06)`, opacity: .4 },
  ], { duration: 520, easing: 'cubic-bezier(.45, .05, .4, 1)' }).finished.catch(() => {}).then(() => { copy.remove(); bump(); done(); });
}

// ---------- حركة الانتقال لصفحة المنتج ----------
// القطعة نفسها بتطير من مكانها لصفحة المنتج وبترجع لمكانها لما تطلع (اسمها kit بالصفحتين).
// هاد على Live Server أو الموقع المنشور. ومن الملف مباشرة (file://) الصفحة بتتبدّل بتلاشي خفيف.
// المدد بآخر css/style.css تحت "الدخول على المنتج والخروج منه".
const clearKits = () => document.querySelectorAll('[style*="view-transition-name"]').forEach(e => { e.style.viewTransitionName = ''; });

// الصورة اللي بتنطلق منها الحركة: صورة البطاقة، أو القميص الكبير إذا الكبسة كانت على زر القسم
function sourceImage(link) {
  return link.querySelector('img') || link.closest('.p')?.querySelector('.a') || link.closest('section')?.querySelector('.tilt img') || null;
}

function takeOff(link, e) {
  try { sessionStorage.setItem('from', location.pathname.split('/').pop()); } catch (err) {}
  const source = sourceImage(link);
  if (!source || e.metaKey || e.ctrlKey || e.shiftKey) return;
  clearKits();
  if ($('#mi')) $('#mi').style.viewTransitionName = 'none';
  source.style.viewTransitionName = 'kit';
  // الجزء المخبّى من القطعة تحت حافة القسم بيضل مخبّى بأول الحركة
  const box = source.getBoundingClientRect();
  const tag = source.parentElement.querySelector('.tag');
  const floor = tag ? tag.getBoundingClientRect().top : source.closest('.pic, section').getBoundingClientRect().bottom;
  const ceiling = $('header').getBoundingClientRect().bottom;
  const part = hidden => hidden > 0 ? Math.min(100, hidden / box.height * 100) + '%' : '-120px';
  try { sessionStorage.setItem('kit', JSON.stringify([part(ceiling - box.top), part(box.bottom - floor)])); } catch (err) {}
}

// الرجوع من صفحة المنتج: القطعة بترجع لبطاقتها إذا كانت ظاهرة على الشاشة
const onScreen = e => { const r = e.getBoundingClientRect(); return r.width && r.bottom > 80 && r.top < innerHeight - 60; };
addEventListener('pagereveal', e => {
  if (!e.viewTransition || PAGE === 'product') return;
  clearKits();
  const from = window.navigation?.activation?.from?.url || '';
  const id = from.includes('product.html') && new URL(from).searchParams.get('id');
  if (!id) return;
  const find = () => [...document.querySelectorAll(`[data-id="${id}"]`)].map(sourceImage).find(i => i && onScreen(i));
  let target = find();
  // رجعت من مسار الصفحة والقطعة تحت: بننزل لعندها عشان ترجع لمكانها
  let crumb = false;
  try { crumb = sessionStorage.getItem('crumb'); sessionStorage.removeItem('crumb'); } catch (err) {}
  if (!target && crumb) {
    document.querySelector(`.grid [data-id="${id}"], .line [data-id="${id}"]`)?.scrollIntoView({ block: 'center', behavior: 'instant' });
    target = find();
  }
  if (!target) return;
  target.closest('.stage3, .line')?.classList.add('in', 'landed');
  target.style.viewTransitionName = 'kit';
  e.viewTransition.finished.catch(() => {}).then(clearKits);
});

// التلاشي الخفيف قبل ما نطلع من الصفحة
const leave = go => {
  if (!SOFT || matchMedia('(prefers-reduced-motion:reduce)').matches) return go();
  document.documentElement.classList.add('leaving');
  setTimeout(go, 170);
};
document.addEventListener('click', e => {
  const a = e.target.closest('a[href*=".html"]');
  if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
  // "الشتوي" بمسار الصفحة بيرجّعك لنفس المكان اللي كنت واقف فيه بالقسم
  let from = '';
  try { from = sessionStorage.getItem('from'); } catch (err) {}
  const back = a.closest('.crumbs') && from && a.getAttribute('href') === from && history.length > 1;
  if (a.closest('.kits')) try { sessionStorage.removeItem('from'); } catch (err) {}
  if (a.closest('.crumbs')) try { sessionStorage.setItem('crumb', '1'); } catch (err) {}
  if (!back && !SOFT) return;
  e.preventDefault();
  leave(() => back ? history.back() : location.href = a.href);
});
addEventListener('pageshow', () => document.documentElement.classList.remove('leaving'));
