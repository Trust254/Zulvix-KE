/* Zulvix-KE Mystery Box — isolated cosmetic feature.
   No wallet, account, payment, tier, loan, or server data is changed. */
(() => {
  'use strict';
  const init = () => {
    const dashboard = document.getElementById('tab-dashboard');
    if (!dashboard || document.getElementById('mysteryBoxCard')) return;
    const card = document.createElement('section');
    card.id = 'mysteryBoxCard';
    card.className = 'bg-brandCard border border-brandGold/40 rounded-2xl p-4 shadow-xl';
    card.innerHTML = `
      <div class="flex items-center justify-between gap-3">
        <div class="min-w-0">
          <p class="text-[10px] font-black uppercase tracking-widest text-brandGold">Daily surprise</p>
          <h3 class="text-base font-extrabold text-white mt-1">🎁 Mystery Box</h3>
          <p class="text-xs text-zinc-400 mt-1">Open one box each day to reveal a fun member badge.</p>
        </div>
        <div class="text-4xl" aria-hidden="true">🎁</div>
      </div>
      <div class="mt-3 rounded-xl border border-zinc-700 bg-zinc-900/70 p-3">
        <p id="mysteryBoxResult" class="text-sm text-center text-zinc-300">Your surprise is waiting.</p>
        <button id="mysteryBoxOpen" type="button" class="mt-3 w-full rounded-xl bg-gradient-to-r from-brandGold to-yellow-400 px-4 py-3 text-sm font-extrabold text-black">Open today's box</button>
        <p class="mt-2 text-center text-[10px] text-zinc-500">For entertainment only. No cash, wallet credit, or financial reward.</p>
      </div>`;
    dashboard.appendChild(card);
    const button = card.querySelector('#mysteryBoxOpen');
    const result = card.querySelector('#mysteryBoxResult');
    const key = 'zulvixMysteryBoxDaily_v1';
    const today = new Date().toISOString().slice(0, 10);
    const prizes = ['🌟 Bright Start badge', '🏅 Explorer badge', '💚 Loyal Member badge', '🔥 Consistency badge'];
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(key) || 'null'); } catch (_) {}
    if (saved && saved.date === today && typeof saved.reward === 'string') {
      result.textContent = 'You revealed: ' + saved.reward + ' Come back tomorrow!';
      button.textContent = 'Already opened today';
      button.disabled = true;
      button.classList.add('opacity-50', 'cursor-not-allowed');
    }
    button.addEventListener('click', () => {
      if (button.disabled) return;
      const reward = prizes[Math.floor(Math.random() * prizes.length)];
      try { localStorage.setItem(key, JSON.stringify({ date: today, reward })); } catch (_) {}
      result.textContent = '🎉 You revealed: ' + reward;
      button.textContent = 'Already opened today';
      button.disabled = true;
      button.classList.add('opacity-50', 'cursor-not-allowed');
    });
  };
  const observe = () => {
    const dashboard = document.getElementById('tab-dashboard');
    if (!dashboard) return;
    const observer = new MutationObserver(() => {
      if (!dashboard.classList.contains('hidden')) init();
    });
    observer.observe(dashboard, { attributes: true, attributeFilter: ['class'] });
    if (!dashboard.classList.contains('hidden')) init();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', observe, { once: true });
  else observe();
})();