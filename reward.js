// End-of-game prize: certificate + antiquities passport, made on the child's device. Nothing is sent or stored.
(() => {
  const URL_GAME = 'https://mabdalbar121-prog.github.io/king-return-web/';
  const css = document.createElement('style');
  css.textContent = `
  #prizeBtn,#prize{font-family:Cairo,system-ui,sans-serif;direction:rtl}
  #prizeBtn{position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:8;display:none;white-space:nowrap;
    background:#e8b84a;color:#2b1706;border:3px solid #fff3cf;border-radius:30px;padding:8px 26px;font-size:20px;font-weight:700;cursor:pointer}
  #prize{position:fixed;inset:0;z-index:9;display:none;overflow:auto;touch-action:pan-y;background:rgba(27,15,6,.94)}
  #prize .box{max-width:520px;margin:16px auto;background:#f6e7c1;color:#2b1706;border-radius:18px;padding:18px;text-align:center}
  #prize h2{margin:0 0 8px}
  #prize input{width:90%;font:inherit;font-size:20px;padding:8px;border-radius:10px;border:2px solid #8a5a14;text-align:center;user-select:text;-webkit-user-select:text}
  #prize button{font:inherit;font-size:17px;font-weight:700;margin:8px 4px 0;padding:8px 18px;border-radius:24px;border:0;background:#3a8f58;color:#fff;cursor:pointer}
  #prize button.alt{background:#8a5a14}
  #prize img{width:100%;margin-top:12px;border-radius:8px}`;
  document.head.appendChild(css);
  const btn = document.createElement('button');
  btn.id = 'prizeBtn'; btn.textContent = '🎁 استلم جايزتك';
  const panel = document.createElement('div');
  panel.id = 'prize';
  panel.innerHTML = `<div class="box"><h2>مبروك يا حارس الآثار!</h2><p>هل أنت مستعد لاستلام جايزتك؟<br>اكتب اسمك:</p>
    <input maxlength="40" placeholder="الاسم الثلاثي" autocomplete="off">
    <div><button data-k="cert">شهادة التقدير</button><button data-k="pass">جواز السفر الأثري</button><button class="alt" data-k="close">رجوع</button></div>
    <div class="out"></div></div>`;
  document.body.append(btn, panel);
  const input = panel.querySelector('input'), out = panel.querySelector('.out');
  for (const ev of ['keydown', 'keyup', 'keypress']) input.addEventListener(ev, (e) => e.stopPropagation());

  function canvas() {
    const c = document.createElement('canvas'); c.width = 1754; c.height = 1240; // A4 landscape, 150dpi
    const x = c.getContext('2d'); x.direction = 'rtl'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#f6e7c1'; x.fillRect(0, 0, c.width, c.height);
    x.strokeStyle = '#8a5a14'; x.lineWidth = 18; x.strokeRect(36, 36, 1682, 1168);
    x.strokeStyle = '#c9972f'; x.lineWidth = 6; x.strokeRect(68, 68, 1618, 1104);
    return [c, x];
  }
  function text(x, s, y, size, color = '#2b1706', cx = 877, max = 1450) {
    x.fillStyle = color; x.font = `700 ${size}px Cairo, sans-serif`; x.fillText(s, cx, y, max);
  }
  const draw = {
    cert(name) {
      const [c, x] = canvas();
      text(x, 'عودة الملك', 170, 56, '#8a5a14'); text(x, 'شهادة تقدير', 320, 120, '#5a2d06');
      text(x, 'تُمنح هذه الشهادة إلى', 480, 46); text(x, name, 610, 92, '#1d5c38');
      x.fillStyle = '#c9972f'; x.fillRect(477, 685, 800, 5);
      text(x, 'تقديرًا للنجاح في استعادة كنوز مصر وإعادتها إلى المتحف', 780, 48);
      text(x, 'مع منح لقب «حارس الآثار»', 865, 56, '#5a2d06');
      text(x, new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' }), 1050, 40, '#7a4a10');
      if (window.SPONSOR && window.SPONSOR.on) text(x, 'برعاية: ' + (window.SPONSOR.name || 'اسم الراعي'), 1130, 34, '#7a4a10');
      return c;
    },
    pass(name) {
      const [c, x] = canvas();
      text(x, 'جواز السفر الأثري', 180, 96, '#5a2d06'); text(x, 'حارس الآثار: ' + name, 320, 60, '#1d5c38');
      text(x, 'زُر ثلاثة متاحف من اختيارك في مصر، واطلب وضع علامة أو ختم في كل خانة', 420, 40);
      [1235, 682, 129].forEach((left, i) => {
        const cx = left + 195;
        x.setLineDash([16, 12]); x.strokeStyle = '#8a5a14'; x.lineWidth = 5; x.strokeRect(left, 500, 390, 560); x.setLineDash([]);
        text(x, ['المتحف الأول', 'المتحف الثاني', 'المتحف الثالث'][i], 560, 44, '#5a2d06', cx, 350);
        text(x, 'اسم المتحف:', 660, 34, '#2b1706', cx, 350); text(x, '..............................', 730, 34, '#8a5a14', cx, 350);
        text(x, 'مكان الختم', 870, 34, '#b39a68', cx, 350);
        text(x, 'التاريخ: ....... / ....... / .......', 1010, 30, '#2b1706', cx, 350);
      });
      x.direction = 'ltr'; text(x, URL_GAME, 1125, 28, '#7a4a10'); x.direction = 'rtl';
      if (window.SPONSOR && window.SPONSOR.on) text(x, 'برعاية: ' + (window.SPONSOR.name || 'اسم الراعي'), 1090, 28, '#7a4a10');
      return c;
    },
  };

  async function make(kind) {
    const name = input.value.trim();
    if (!name) { input.focus(); return; }
    await document.fonts.load('700 60px Cairo', name + 'عودة');
    const c = draw[kind](name), blob = await new Promise((r) => c.toBlob(r, 'image/png'));
    const fileName = kind === 'cert' ? 'king-return-certificate.png' : 'king-return-passport.png';
    out.innerHTML = '';
    const img = new Image(); img.src = c.toDataURL('image/png'); img.alt = kind;
    const save = document.createElement('button'); save.textContent = 'حفظ على الجهاز';
    save.onclick = () => { const a = document.createElement('a'); a.href = img.src; a.download = fileName; a.click(); };
    out.append(img, save);
    const file = new File([blob], fileName, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      const share = document.createElement('button'); share.textContent = 'إرسال (واتساب وغيره)';
      share.onclick = () => navigator.share({ files: [file] }).catch(() => {});
      out.append(share);
    }
  }
  panel.addEventListener('click', (e) => {
    const k = e.target.dataset && e.target.dataset.k;
    if (k === 'close') panel.style.display = 'none'; else if (k) make(k);
  });
  btn.onclick = () => { panel.style.display = 'block'; };

  // ?prize=1 opens the prize screen directly (for demos)
  if (new URLSearchParams(location.search).has('prize')) panel.style.display = 'block';

  // show the button after the king's chest is opened in the Ending scene
  let openedAt = 0;
  setInterval(() => {
    const g = window.__game;
    const s = g && g.scene.isActive('Ending') ? g.scene.getScene('Ending') : null;
    const open = s && s.chest && s.chest.active && s.chest.texture.key === 'chest_open';
    openedAt = open ? openedAt || Date.now() : 0;
    btn.style.display = open && Date.now() - openedAt > 3000 ? 'block' : 'none';
  }, 500);
})();
