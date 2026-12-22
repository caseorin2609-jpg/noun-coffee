// 상단 메뉴, 하단 정보, 검색, 장바구니: 모든 페이지가 함께 씁니다.
document.documentElement.classList.add('js');

const NAV = [
  ['COFFEE', 'beans.html', [['원두', '#beans', '제주 블렌드와 프리미엄 블렌드'], ['추출법', '#brew', '집에서 내리는 법'], ['산지', '#origin', '원두가 온 곳']]],
  ['MENU', 'menu.html', [['음료', '#drinks', '감귤과 말차, 여섯 잔'], ['디저트', '#desserts', '감귤 케이크, 말차 케이크'], ['굿즈', '#goods', '캔버스 백과 텀블러']]],
  ['STORE', 'store.html', [['매장 찾기', '#way', '정자동 한 곳'], ['매장 소개', '#about', '벽화와 테라코타 바']]],
  ['MEMBERSHIP', 'membership.html', [['혜택', '#benefit', '열 알이면 한 잔'], ['선물하기', '#gift', '원두 한 봉지']]],
  ['STORY', 'story.html', [['브랜드', '#brand', '명사라는 이름'], ['제주', '#jeju', '감귤과 말차를 고른 까닭'], ['기록', '#record', '벽화가 그려지기까지']]],
  ["WHAT'S NEW", 'news.html', [['공지', '#notice', '영업 안내'], ['행사', '#event', '제주 에디션']]],
];
const PRODUCTS = {
  jeju: { name: '제주 블렌드 250g', price: 38000, img: 'images/bag-jeju.webp' },
  premium: { name: '프리미엄 블렌드 250g', price: 48000, img: 'images/bag-premium.webp' },
};
const EXTRA = [
  ['제주 블렌드', '제주 에디션 원두', 'beans.html#jeju'], ['프리미엄 블렌드', '원두', 'beans.html#premium'],
  ...['감귤 밀크 라떼', '감귤 롱블랙', '감귤 에이드', '제주 말차 라떼', '제주 녹차 라떼', '우도 땅콩 라떼'].map(n => [n, '음료', 'menu.html#drinks']),
  ['감귤 케이크', '디저트', 'menu.html#desserts'], ['말차 팥 케이크', '디저트', 'menu.html#desserts'],
  ['캔버스 백', '굿즈', 'menu.html#goods'], ['텀블러', '굿즈', 'menu.html#goods'],
  ['영업시간', '매장', 'store.html#way'], ['로그인', '멤버십', 'membership.html#login'], ['가입', '멤버십', 'membership.html#join'],
];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const won = n => n.toLocaleString('ko-KR') + '원';
const here = location.pathname.split('/').pop() || 'index.html';
const lens = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 5 5"/></svg>';

customElements.define('noun-header', class extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<a class="skip" href="#main">본문으로 가기</a><div class="wrap bar">
      <a class="logo" href="index.html"><img src="images/logo.webp" width="792" height="336" alt="Noun coffee 첫 화면"></a>
      <div class="tools"><button type="button" data-search aria-label="검색">${lens}</button><button type="button" class="burger" aria-expanded="false" aria-controls="panel" aria-label="메뉴"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button></div>
      <div class="panel" id="panel"><div class="util"><a href="membership.html#login">Sign In</a><a href="store.html#ask">Customer Service</a><a href="store.html#way">Find a Store</a><button type="button" data-cart>Cart<span class="count"></span></button><button type="button" class="find" data-search aria-label="검색"><span>${lens}</span></button></div>
      <nav class="nav" aria-label="주 메뉴"><ul>${NAV.map(([n, u, sub]) => `<li><a href="${u}"${u === here ? ' aria-current="page"' : ''}>${n}</a><div class="mega"><div class="wrap"><ul>${sub.map(([t, h, d]) => `<li><a href="${u}${h}"><b>${t}</b><span class="sub">${d}</span></a></li>`).join('')}</ul></div></div></li>`).join('')}</ul></nav></div></div>`;
    const nav = $('.nav', this), panel = $('.panel', this), burger = $('.burger', this);
    const toggle = on => { panel.classList.toggle('show', on); burger.setAttribute('aria-expanded', on); document.body.classList.toggle('locked', on); };
    burger.onclick = () => toggle(!panel.classList.contains('show'));
    panel.addEventListener('click', e => { if (e.target.closest('a,[data-cart]')) { toggle(false); nav.classList.add('shut'); } });
    matchMedia('(min-width:641px)').addEventListener('change', () => toggle(false));
    // 키보드로 이동할 때도 펼침 메뉴가 열립니다. Esc로 닫습니다.
    $$('.nav>ul>li', this).forEach(li => {
      li.addEventListener('focusin', () => { if (li.matches(':has(:focus-visible)')) { nav.classList.remove('shut'); li.classList.add('open'); } });
      li.addEventListener('focusout', e => { if (!li.contains(e.relatedTarget)) li.classList.remove('open'); });
      li.addEventListener('mouseenter', () => nav.classList.remove('shut'));
    });
    addEventListener('keydown', e => { if (e.key === 'Escape') { nav.classList.add('shut'); if (panel.classList.contains('show')) { toggle(false); burger.focus(); } } });
  }
});

customElements.define('noun-footer', class extends HTMLElement {
  connectedCallback() {
    const col = (t, links) => `<div><h2>${t}</h2><ul>${links.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join('')}</ul></div>`;
    const from = i => NAV[i][2].map(([n, h]) => [n, NAV[i][1] + h]);
    this.setAttribute('role', 'contentinfo');
    this.innerHTML = `<div class="wrap"><div class="cols">${NAV.slice(0, 4).map((n, i) => col(n[0], from(i))).join('')}${col('STORY & NEWS', [...from(4), ...from(5)])}</div>
      <div class="policy"><a href="policy.html#terms">이용약관</a><a href="policy.html#privacy"><b>개인정보처리방침</b></a><a href="policy.html#refund">배송과 환불</a><a href="store.html#ask">고객 문의</a></div>
      <div class="biz"><p>Noun coffee · 경기 성남시 분당구 정자동 · 사업자등록번호 000-00-00000 · 통신판매업 신고번호 준비 중</p><p>© 2026 Noun coffee</p></div></div><span class="gold-logo upright"></span>`;
  }
});

const store = {
  get() { try { return JSON.parse(localStorage.getItem('noun-cart')) || []; } catch { return []; } },
  set(v) { try { localStorage.setItem('noun-cart', JSON.stringify(v)); } catch {} count(); },
};
function count() { const n = store.get().reduce((a, i) => a + i.qty, 0); $$('.count').forEach(e => e.textContent = n || ''); }

function modal(id, title, body) {
  const d = document.createElement('dialog');
  d.id = id; d.setAttribute('aria-labelledby', id + '-t');
  d.innerHTML = `<div class="dtop"><h2 id="${id}-t">${title}</h2><button type="button">닫기</button></div>${body}`;
  $('.dtop button', d).onclick = () => d.close();
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  document.body.append(d);
  return d;
}

document.addEventListener('DOMContentLoaded', () => {
  count();
  const search = modal('search', '검색', '<label class="field">무엇을 찾으세요?<input type="search" id="q" autocomplete="off" placeholder="감귤, 말차, 원두"></label><div class="hits" aria-live="polite"></div>');
  const all = [...EXTRA, ...NAV.flatMap(([n, u, s]) => s.map(([t, h, d]) => [t, n + ' · ' + d, u + h]))];
  const hits = $('.hits', search);
  const find = () => {
    const q = $('#q').value.trim().replace(/\s/g, '').toLowerCase();
    const list = q ? all.filter(a => (a[0] + a[1]).replace(/\s/g, '').toLowerCase().includes(q)).slice(0, 8) : [];
    hits.innerHTML = list.map(([t, d, u]) => `<a href="${u}"><b>${t}</b> <span class="sub">${d}</span></a>`).join('') || (q ? '<p class="msg">찾는 말이 없어요. 다른 말로 찾아보세요.</p>' : '');
  };
  $('#q').oninput = find;
  hits.onclick = e => { if (e.target.closest('a')) search.close(); };
  $$('[data-search]').forEach(b => b.onclick = () => { $('#q').value = ''; find(); search.showModal(); $('#q').focus(); });

  const cart = modal('cart', '장바구니', '<ul class="items"></ul><div class="sum"><span>합계 <strong></strong></span><button type="button" class="btn">주문하기</button></div><p class="msg" role="status"></p>');
  const draw = () => {
    const c = store.get().filter(i => PRODUCTS[i.id]);
    $('.items', cart).innerHTML = c.map((i, k) => `<li><img src="${PRODUCTS[i.id].img}" alt=""><div><b>${PRODUCTS[i.id].name}</b><p class="sub"></p></div><span>${won(PRODUCTS[i.id].price * i.qty)}</span><button type="button" data-k="${k}" aria-label="${PRODUCTS[i.id].name} 빼기">빼기</button></li>`).join('') || '<li>아직 담은 원두가 없어요.</li>';
    $$('.items .sub', cart).forEach((e, k) => e.textContent = `${c[k].grind}, ${c[k].qty}봉지`);
    $('.sum', cart).hidden = !c.length;
    $('.sum strong', cart).textContent = won(c.reduce((a, i) => a + PRODUCTS[i.id].price * i.qty, 0));
    $('.msg', cart).textContent = '';
  };
  $('.items', cart).onclick = e => { const k = e.target.dataset.k; if (k !== undefined) { const c = store.get(); c.splice(k, 1); store.set(c); draw(); } };
  $('.sum .btn', cart).onclick = () => $('.msg', cart).textContent = '온라인 결제는 준비 중이에요. 담아 둔 원두는 이 브라우저에 남아 있어요.';
  const openCart = () => { draw(); cart.showModal(); };
  $$('[data-cart]').forEach(b => b.onclick = openCart);

  $$('form.buy').forEach(f => {
    const out = $('output', f), p = PRODUCTS[f.dataset.id];
    const step = n => { out.value = Math.min(20, Math.max(1, +out.value + n)); $('strong', f).textContent = won(p.price * out.value); };
    $$('.qty button', f).forEach(b => b.onclick = () => step(+b.dataset.n));
    step(0);
    f.onsubmit = e => {
      e.preventDefault();
      const c = store.get(), grind = new FormData(f).get('grind'), same = c.find(i => i.id === f.dataset.id && i.grind === grind);
      if (same) same.qty = Math.min(20, same.qty + +out.value); else c.push({ id: f.dataset.id, grind, qty: +out.value });
      store.set(c); openCart();
    };
  });
  $$('form[data-soon]').forEach(f => f.onsubmit = e => { e.preventDefault(); $('.msg', f).textContent = f.dataset.soon; });

  const ev = $('#event-toggle');
  if (ev) ev.onclick = () => { const p = $('#event-panel'); p.hidden = !p.hidden; ev.setAttribute('aria-expanded', !p.hidden); };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
    $$('.rise').forEach(e => io.observe(e));
  } else $$('.rise').forEach(e => e.classList.add('in'));
});
