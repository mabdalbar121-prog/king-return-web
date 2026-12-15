// Anonymous play counts via GoatCounter: no cookies, no names. Dashboard: https://mohamedali121.goatcounter.com
(() => {
  const s = document.createElement('script');
  s.async = true; s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = 'https://mohamedali121.goatcounter.com/count';
  document.head.appendChild(s);

  const queue = [];
  const send = (name, title) => queue.push({ path: name, title, event: true });
  setInterval(() => {
    while (queue.length && window.goatcounter && window.goatcounter.count) window.goatcounter.count(queue.shift());
  }, 1000);

  // a device that played on an earlier day and is back today, counted once a day
  const returning = () => {
    try {
      const today = new Date().toLocaleDateString('en-CA'), last = localStorage.getItem('kr_last_day');
      if (last === today) return;
      if (last) send('returning-player', 'Returning player');
      localStorage.setItem('kr_last_day', today);
    } catch (e) {}
  };

  const hook = setInterval(() => {
    const g = window.__game;
    if (!g || !g.scene.scenes.length) return;
    clearInterval(hook);
    for (const sc of g.scene.scenes) sc.events.on('create', () => {
      const key = sc.sys.settings.key;
      if (key === 'Ending') send('game-finished', 'Finished the game');
      else if (sc.levelId != null && key !== 'LevelSelect') {
        returning();
        const n = String(sc.levelId).padStart(2, '0');
        send('level-' + n + '-start', 'Started level ' + n);
      }
    });
  }, 50);

  document.addEventListener('click', (e) => {
    const k = e.target.closest && e.target.closest('#prize button[data-k]');
    const name = document.querySelector('#prize input');
    if (k && k.dataset.k !== 'close' && name && name.value.trim()) send('prize-' + k.dataset.k, 'Prize: ' + k.dataset.k);
  }, true);
})();
