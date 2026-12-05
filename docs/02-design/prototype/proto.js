/* Prototype TrekMate GĐ2: phần dùng chung. Dữ liệu là giả, đặt trong [ngoặc vuông].
   Không gọi Firebase, Gemini hay Google Maps. */
(function () {
  const P = (window.P = {});
  const q = new URLSearchParams(location.search);
  P.param = (k, d) => q.get(k) ?? d;
  P.state = () => q.get('state') || 'default';
  P.$ = (s, r = document) => r.querySelector(s);
  P.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* Icon: nét vẽ theo phong cách lucide (stroke 1.75), vẽ tay để không thêm thư viện. */
  const paths = {
    sparkles: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    check: '<path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><path d="M12 17h.01"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15.5-6.3L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.3L3 16"/><path d="M3 21v-5h5"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    warn: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M16 8l-2 6-6 2 2-6z"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14"/><path d="M15 6v14"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    grip: '<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
    up: '<path d="M18 15l-6-6-6 6"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4"/><path d="M15.4 6.5l-6.8 4"/>',
    x: '<path d="M18 6L6 18"/><path d="M6 6l12 12"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
  };
  P.icon = (n, cls = '') =>
    `<span class="ico ${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths[n] || ''}</svg></span>`;

  /* Tiền giả luôn trong ngoặc vuông: không phải giá thật. */
  P.vnd = (n) => `[${Math.round(n).toLocaleString('vi-VN')} ₫]`;

  /* Dữ liệu giả của một chuyến 3 ngày. */
  P.trip = {
    title: '[Hội An cuối năm]',
    dest: '[Hội An]',
    dates: '[21–23/12/2026]',
    days: 3,
    people: 5,
    budget: 'Trung bình',
    source: 'ai',
    status: P.param('status', 'draft'),
    owner: '[Minh]',
    plan: [
      { label: 'N1 · T2 21/12', title: 'Ngày 1 · T2, 21/12', items: [
        { t: '08:00–09:30', name: '[Địa điểm 1]', cat: 'Tham quan', v: true, cost: 120000, note: '[Ghi chú AI: đến sớm để tránh đông.]' },
        { t: '10:00–11:00', name: '[Quán cà phê 2]', cat: 'Cà phê', v: true, cost: 50000 },
        { t: '11:30–12:30', name: '[Quán ăn 3]', cat: 'Ăn uống', v: true, cost: 80000, warn: 'Trùng giờ với mục trước.' },
        { t: '15:00–17:00', name: '[Điểm AI đề xuất 4]', cat: 'Văn hoá', v: false, cost: 0, note: '[Ghi chú AI: điểm ngoài danh sách đã xác minh.]' },
      ]},
      { label: 'N2 · T3 22/12', title: 'Ngày 2 · T3, 22/12', items: [
        { t: '07:30–11:30', name: '[Địa điểm 5]', cat: 'Thiên nhiên', v: true, cost: 200000 },
        { t: '12:00–13:00', name: '[Quán ăn 6]', cat: 'Ăn uống', v: true, cost: 70000 },
        { t: '18:00–20:00', name: '[Chợ đêm 7]', cat: 'Mua sắm / chợ', v: true, cost: 100000 },
      ]},
      { label: 'N3 · T4 23/12', title: 'Ngày 3 · T4, 23/12', items: [
        { t: '08:00–10:00', name: '[Địa điểm 8]', cat: 'Biển', v: true, cost: 0 },
        { t: '10:30–11:30', name: '[Quán ăn 9]', cat: 'Ăn uống', v: true, cost: 90000 },
      ]},
    ],
    comments: [
      { who: '[Lan]', when: '2 giờ trước', text: '[Ngày 2 đi sớm vậy có kịp không?]' },
      { who: '[Minh]', when: '1 giờ trước', text: '[Kịp, mình đặt xe từ 7:00.]' },
    ],
  };
  const dayCost = (d) => d.items.reduce((s, i) => s + i.cost, 0);
  P.perPerson = () => Math.ceil(P.trip.plan.reduce((s, d) => s + dayCost(d), 0) / 1000) * 1000;

  /* Khung trang: thanh trên, thanh dưới, bảng trạng thái của prototype. */
  P.chrome = ({ active = '', bottomnav = true, states = ['default', 'loading', 'empty', 'error', 'offline'], guest = false } = {}) => {
    const cur = (k) => (k === active ? ' aria-current="page"' : '');
    const top = document.createElement('header');
    top.className = 'topbar';
    top.innerHTML = `<div class="topbar__in">
      <a class="logo" href="S01-home.html">TrekMate</a>
      <nav class="topbar__nav" aria-label="Điều hướng chính">
        <a href="#" aria-disabled="true" title="S03 chưa dựng trong V1"${cur('explore')}>Khám phá</a>
        <a href="S09-trips.html"${cur('trips')}>Chuyến đi của tôi</a>
      </nav>
      <div class="topbar__end">
        <a class="btn btn--accent topbar__cta" href="S05-trip-new.html" data-cta>Tạo chuyến đi</a>
        ${guest ? '<a class="btn btn--secondary btn--sm" href="S02-login.html">Đăng nhập</a>'
                : `<a class="icon-btn" href="#" aria-label="Tài khoản">${P.icon('user')}</a>`}
      </div></div>`;
    document.body.prepend(top);
    if (bottomnav) {
      document.body.classList.add('has-bottomnav');
      const nav = document.createElement('nav');
      nav.className = 'bottomnav';
      nav.setAttribute('aria-label', 'Điều hướng chính');
      nav.innerHTML = `
        <a href="#" title="S03 chưa dựng trong V1"${cur('explore')}>${P.icon('compass')}Khám phá</a>
        <a href="S09-trips.html"${cur('trips')}>${P.icon('map')}Chuyến đi</a>
        <a href="S05-trip-new.html" class="bottomnav__create"${cur('create')}>${P.icon('plus')}Tạo</a>
        <a href="${guest ? 'S02-login.html' : '#'}"${cur('account')}>${P.icon('user')}Tài khoản</a>`;
      document.body.append(nav);
    }
    const bar = document.createElement('div');
    bar.className = 'protobar';
    bar.setAttribute('role', 'note');
    bar.innerHTML = 'Prototype · trạng thái:' + states.map((s) => {
      const u = new URL(location.href); u.searchParams.set('state', s);
      return `<a href="${u.search}"${P.state() === s ? ' aria-current="true"' : ''}>${s}</a>`;
    }).join('') + ' · <a href="index.html">mục lục</a>';
    document.body.prepend(bar);
    if (P.state() === 'offline') {
      const o = document.createElement('div');
      o.className = 'offline'; o.setAttribute('role', 'status');
      o.textContent = 'Bạn đang ngoại tuyến. Thay đổi chưa được lưu.';
      top.after(o);
    }
  };
  /* Mỗi màn tối đa một nút accent: màn đã có CTA vàng thì nút trên thanh trên thành primary. */
  P.oneAccent = () => P.$$('[data-cta]').forEach((b) => { b.classList.remove('btn--accent'); b.classList.add('btn--primary'); });

  P.skeleton = (n = 3, kind = 'card') => Array.from({ length: n }, () => `<div class="sk sk--${kind}"></div>`).join('');
  P.empty = (text, btn, href = '#') => `<div class="empty card">${P.icon('plus')}<p>${text}</p>${btn ? `<a class="btn btn--primary" href="${href}">${btn}</a>` : ''}</div>`;
  P.error = (what, next = 'Vui lòng thử lại.', btn = 'Thử lại') =>
    `<div class="errorstate card" role="alert">${P.icon('alert')}<p><strong>${what}</strong></p><p class="muted">${next}</p><a class="btn btn--secondary" href="?state=default">${btn}</a></div>`;

  let toastTimer;
  P.toast = (msg) => {
    let t = P.$('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
    t.innerHTML = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.hidden = true), 3500);
  };

  /* Sheet / dialog: giữ focus bên trong, Esc để đóng, trả focus về chỗ cũ (T-9). */
  P.sheet = (html, { label = 'Hộp thoại', role = 'dialog' } = {}) => {
    const back = document.activeElement;
    const bd = document.createElement('div');
    bd.className = 'backdrop';
    bd.innerHTML = `<div class="sheet stack" role="${role}" aria-modal="true" aria-label="${label}" tabindex="-1">${html}</div>`;
    document.body.append(bd);
    const box = bd.firstElementChild;
    const close = () => { bd.remove(); back && back.focus && back.focus(); };
    bd.addEventListener('click', (e) => { if (e.target === bd) close(); });
    bd.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        const f = P.$$('button, a[href], input, textarea, [tabindex="0"]', box);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    (P.$('button, a[href], input, textarea', box) || box).focus();
    P.$$('[data-close]', box).forEach((b) => b.addEventListener('click', close));
    return { box, close };
  };
  P.confirm = ({ title, body, ok, cancel = 'Huỷ', destructive = false }) =>
    new Promise((res) => {
      const { box, close } = P.sheet(
        `<h2 class="t-h2">${title}</h2><p class="muted">${body}</p>
         <div class="row between"><button class="btn btn--ghost" data-no>${cancel}</button>
         <button class="btn ${destructive ? 'btn--destructive' : 'btn--primary'}" data-yes>${ok}</button></div>`,
        { label: title, role: 'alertdialog' });
      P.$('[data-no]', box).onclick = () => { close(); res(false); };
      P.$('[data-yes]', box).onclick = () => { close(); res(true); };
    });

  /* Tabs theo mẫu ARIA. */
  P.tabs = (root) => {
    const tabs = P.$$('[role="tab"]', root);
    const pick = (t) => tabs.forEach((x) => {
      const on = x === t;
      x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => pick(t));
      t.addEventListener('keydown', (e) => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); pick(n); }
      });
    });
  };
  /* Chọn một (segmented) và chip bật/tắt. */
  P.radios = (root) => P.$$('[role="radio"]', root).forEach((b) => b.addEventListener('click', () => {
    P.$$('[role="radio"]', root).forEach((x) => x.setAttribute('aria-checked', x === b)); }));
  P.toggles = (root) => P.$$('.chip[aria-pressed]', root).forEach((b) => b.addEventListener('click', () =>
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')));

  /* C-DayChips + C-DayHeader + C-ItineraryItem */
  P.renderDays = (el, { mode = 'view', onRegen } = {}) => {
    let cur = 0;
    const draw = () => {
      const d = P.trip.plan[cur];
      el.innerHTML = `
        <div class="daychips" role="tablist" aria-label="Chọn ngày">
          ${P.trip.plan.map((x, i) => `<button class="chip" role="tab" aria-selected="${i === cur}" data-i="${i}"><span class="dot" style="background:var(--day-${i + 1})"></span>${x.label}</button>`).join('')}
        </div>
        <section class="stack" aria-labelledby="dayh">
          <div class="dayhead">
            <div><h2 class="t-h2" id="dayh">${d.title}</h2>
              <p class="t-body muted num">Chi phí ngày: ${P.vnd(dayCost(d))}/người (ước tính)</p></div>
            ${mode === 'view' ? `<button class="btn btn--ghost btn--sm" data-regen>${P.icon('refresh', 'ico--sm')}Tạo lại ngày này</button>` : ''}
          </div>
          <ol class="items">${d.items.map((it, j) => item(it, j, d.items.length)).join('')}</ol>
          ${mode === 'edit' ? `<button class="btn btn--secondary btn--block" data-add>${P.icon('plus', 'ico--sm')}Thêm địa điểm</button>` : ''}
        </section>`;
      P.$$('[data-i]', el).forEach((b) => (b.onclick = () => { cur = +b.dataset.i; draw(); }));
      const r = P.$('[data-regen]', el);
      if (r && onRegen) r.onclick = () => onRegen(cur, draw, el);
      if (mode === 'edit') bindEdit(d, draw);
    };
    const item = (it, j, n) => `
      <li class="card item">
        ${mode === 'edit' ? `<span class="grip" aria-hidden="true">${P.icon('grip')}</span>` : ''}
        <div class="stack-sm">
          <p class="item__time num">${it.t}</p>
          <p class="item__name">${!it.v ? it.name : `<a href="#" title="S04 chưa dựng trong V1">${it.name}</a>`}</p>
          <div class="row"><span class="t-caption muted">${it.cat}</span>
            ${it.v ? `<span class="badge badge--verified">${P.icon('check', 'ico--sm')}Đã xác minh</span>`
                   : `<span class="badge badge--unverified">${P.icon('help', 'ico--sm')}Chưa xác minh</span>`}</div>
          ${it.note ? `<p class="item__note">${it.note}</p>` : ''}
          ${it.warn && mode === 'edit' ? `<p class="item__warn">${P.icon('warn', 'ico--sm')} ${it.warn}</p>` : ''}
        </div>
        <div class="stack-sm" style="text-align:right">
          <p class="t-label num">${it.v ? P.vnd(it.cost) : 'Chưa có giá'}</p>
          ${mode === 'edit' ? `<div class="row"><button class="icon-btn" aria-label="Đưa ${it.name} lên" data-up="${j}" ${j === 0 ? 'disabled' : ''}>${P.icon('up')}</button>
            <button class="icon-btn" aria-label="Đưa ${it.name} xuống" data-down="${j}" ${j === n - 1 ? 'disabled' : ''}>${P.icon('down')}</button>
            <button class="icon-btn" aria-label="Xoá ${it.name}" data-del="${j}">${P.icon('x')}</button></div>` : ''}
        </div>
      </li>`;
    const bindEdit = (d, redraw) => {
      const mv = (j, k) => { const [x] = d.items.splice(j, 1); d.items.splice(k, 0, x); P.dirty = true; redraw(); P.onChange && P.onChange(); };
      P.$$('[data-up]', el).forEach((b) => (b.onclick = () => mv(+b.dataset.up, +b.dataset.up - 1)));
      P.$$('[data-down]', el).forEach((b) => (b.onclick = () => mv(+b.dataset.down, +b.dataset.down + 1)));
      P.$$('[data-del]', el).forEach((b) => (b.onclick = () => { d.items.splice(+b.dataset.del, 1); P.dirty = true; redraw(); P.onChange && P.onChange(); }));
      const add = P.$('[data-add]', el);
      if (add) add.onclick = () => {
        if (d.items.length >= 8) return P.toast('Ngày này đã có 8 điểm.');
        const { box, close } = P.sheet(`<h2 class="t-h2">Thêm địa điểm</h2>
          <div class="field"><label for="poiq">Tìm địa điểm ở ${P.trip.dest}</label><input id="poiq" class="input" placeholder="Tên địa điểm, món ăn…"></div>
          ${[1, 2, 3].map((k) => `<button class="card row between btn--block" style="border:0;cursor:pointer;text-align:left" data-pick="${k}">
            <span class="stack-sm"><span class="item__name">[Địa điểm thêm ${k}]</span><span class="badge badge--verified">${P.icon('check', 'ico--sm')}Đã xác minh</span></span>
            <span class="num t-label">${P.vnd(60000 * k)}</span></button>`).join('')}
          <button class="btn btn--ghost" data-close>Đóng</button>`, { label: 'Thêm địa điểm' });
        P.$$('[data-pick]', box).forEach((b) => (b.onclick = () => {
          d.items.push({ t: '16:00–17:00', name: `[Địa điểm thêm ${b.dataset.pick}]`, cat: 'Tham quan', v: true, cost: 60000 * b.dataset.pick });
          P.dirty = true; close(); redraw(); P.onChange && P.onChange();
        }));
      };
    };
    draw();
  };

  /* C-CostSummary */
  P.renderCost = (el, variant = 'full') => {
    const per = P.perPerson();
    const unpriced = P.trip.plan.flatMap((d) => d.items).filter((i) => !i.v).length;
    if (variant === 'compact') { el.innerHTML = `<span class="num t-label">≈ ${P.vnd(per)}/người</span>`; return; }
    el.innerHTML = `<section class="card stack" aria-labelledby="costh">
      <h2 class="t-h3" id="costh">Chi phí</h2>
      <p class="cost__big num">Mỗi người: ${P.vnd(per)}</p>
      <p class="muted num">Tổng cả nhóm: ${P.vnd(per * P.trip.people)} · ${P.trip.people} người</p>
      <table class="table num"><thead><tr><th scope="col">Ngày</th><th scope="col">Mỗi người</th></tr></thead>
        <tbody>${P.trip.plan.map((d, i) => `<tr><td>Ngày ${i + 1}</td><td>${P.vnd(dayCost(d))}</td></tr>`).join('')}</tbody></table>
      ${unpriced ? `<p class="alert alert--warning">${unpriced} điểm chưa có giá, chưa tính vào tổng.</p>` : ''}
      <p class="t-caption muted">Chi phí ước tính, có thể thay đổi.</p></section>`;
  };

  /* C-CommentThread: owner · viewer · guest */
  P.renderComments = (el, variant = 'owner') => {
    const list = P.state() === 'empty' ? [] : P.trip.comments;
    const draw = () => {
      el.innerHTML = `<section class="card stack" aria-labelledby="cmh">
        <h2 class="t-h3" id="cmh">Bình luận (${list.length})</h2>
        ${list.length ? `<ul class="items" aria-live="polite">${list.map((c, i) => `
          <li class="stack-sm"><div class="row between"><span class="row"><span class="badge badge--status">${c.who}</span><span class="t-caption muted">${c.when}</span></span>
          ${variant === 'owner' || c.mine ? `<button class="icon-btn" aria-label="Xoá bình luận của ${c.who}" data-delc="${i}">${P.icon('x', 'ico--sm')}</button>` : ''}</div>
          <p class="t-body">${c.text}</p></li>`).join('')}</ul>`
          : '<p class="muted">Chưa có bình luận nào. Hãy là người đầu tiên.</p>'}
        ${variant === 'guest'
          ? '<a class="btn btn--secondary btn--block" href="S02-login.html?next=S10-share.html">Đăng nhập để bình luận</a>'
          : `<form class="stack-sm" novalidate><div class="field"><label for="cmt">Viết bình luận</label>
              <textarea id="cmt" class="input" rows="2" maxlength="600" aria-describedby="cmt-c cmt-e"></textarea>
              <span class="field__hint" id="cmt-c">0/500</span><span class="field__error" id="cmt-e" hidden></span></div>
              <button class="btn btn--secondary" type="submit">Gửi</button></form>`}
      </section>`;
      const f = P.$('form', el);
      if (f) {
        const ta = P.$('textarea', f), err = P.$('#cmt-e', f);
        ta.oninput = () => (P.$('#cmt-c', f).textContent = `${ta.value.length}/500`);
        f.onsubmit = (e) => {
          e.preventDefault();
          const v = ta.value.trim();
          const bad = !v ? 'Hãy nhập nội dung bình luận.' : v.length > 500 ? 'Bình luận tối đa 500 ký tự.' : '';
          err.hidden = !bad; err.textContent = bad; ta.setAttribute('aria-invalid', !!bad);
          if (bad) return;
          if ((P.param('link') === 'off' || P.state() === 'link-off-while-viewing') && variant === 'viewer') { err.hidden = false; err.textContent = 'Chuyến đi này không còn được chia sẻ.'; return; }
          list.push({ who: '[Bạn]', when: 'Vừa xong', text: v.replace(/</g, '&lt;'), mine: true }); draw();
        };
      }
      P.$$('[data-delc]', el).forEach((b) => (b.onclick = async () => {
        if (await P.confirm({ title: 'Xoá bình luận?', body: 'Bình luận sẽ bị xoá với mọi người.', ok: 'Xoá', destructive: true })) { list.splice(+b.dataset.delc, 1); draw(); }
      }));
    };
    draw();
  };
})();
