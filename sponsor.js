// Sponsor break between levels. Fill in name (and logo file path) once there is a real, approved sponsor.
window.SPONSOR = { name: '', logo: '' };
(() => {
  const S = window.SPONSOR;
  const demo = new URLSearchParams(location.search).has('sponsor');
  S.on = true; // placeholder is shown to everyone until a real sponsor is filled in
  if (!S.on) return;
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;inset:0;z-index:7;display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:#1b0f06;color:#f1dfb8;font-family:Cairo,system-ui,sans-serif;direction:rtl;font-weight:700';
  const logo = document.createElement(S.logo ? 'img' : 'div');
  if (S.logo) { logo.src = S.logo; logo.style.cssText = 'max-width:50vw;max-height:40vh'; }
  else { logo.textContent = 'لوجو الراعي'; logo.style.cssText = 'width:220px;height:220px;border:4px dashed #e8b84a;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px'; }
  const top = document.createElement('div'); top.textContent = 'هذه المغامرة برعاية'; top.style.fontSize = '24px';
  const name = document.createElement('div'); name.textContent = S.name || 'اسم الراعي'; name.style.cssText = 'font-size:40px;color:#e8b84a';
  box.append(top, logo, name);
  document.body.appendChild(box);
  const show = (done) => { box.style.display = 'flex'; setTimeout(() => { box.style.display = 'none'; if (done) done(); }, 2500); };

  let last = null;
  const hook = setInterval(() => {
    const g = window.__game;
    if (!g || !g.scene.scenes.length) return;
    clearInterval(hook);
    for (const s of g.scene.scenes) s.events.on('create', () => {
      if (s.levelId == null || s.sys.settings.key === 'LevelSelect') return;
      const between = last !== null && last !== s.levelId;
      last = s.levelId;
      // pause after the current frame so the level timer does not run behind the break
      if (between) setTimeout(() => { s.scene.pause(); show(() => s.scene.resume()); }, 0);
    });
  }, 50);
  if (demo) show(); // ?sponsor=1 also shows it right away
})();
