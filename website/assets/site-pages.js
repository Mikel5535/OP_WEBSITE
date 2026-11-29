(() => {
  'use strict';

  /* ── Pricing checkout toggles ───────────────────────────────── */
  document.querySelectorAll('.checkout-toggle').forEach(button => {
    button.addEventListener('click', () => {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      if (!panel) return;
      const opening = panel.hidden;
      document.querySelectorAll('.checkout-panel').forEach(other => { other.hidden = true; });
      document.querySelectorAll('.checkout-toggle').forEach(other => other.setAttribute('aria-expanded', 'false'));
      panel.hidden = !opening;
      button.setAttribute('aria-expanded', String(opening));
      if (opening) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  /* ── Concierge Bot ──────────────────────────────────────────── */
  const BOT_HTML = `
<div class="concierge-wrap" id="concierge-wrap">
  <div class="concierge-panel" id="concierge-panel" hidden role="dialog" aria-modal="true" aria-label="Concierge">
    <div class="concierge-head">
      <div class="concierge-head-left">
        <div class="concierge-avatar" aria-hidden="true">OP</div>
        <div>
          <div class="concierge-title">OP Concierge</div>
          <div class="concierge-sub">Option Principal AI</div>
        </div>
      </div>
      <button class="concierge-close" id="concierge-close" aria-label="Close concierge panel">&#x2715;</button>
    </div>
    <div class="concierge-body">
      <div class="concierge-msg">
        <strong>HELLO FROM OP</strong>
        Questions about our alerts, plans or autotrading? We reply personally — usually the same day during market hours.
      </div>
      <div class="concierge-actions">
        <a class="concierge-link" href="contact.html">
          <span class="concierge-link-icon" aria-hidden="true">&#x2709;</span>
          <span>Send us a message</span>
        </a>
        <a class="concierge-link" href="pricing.html">
          <span class="concierge-link-icon" aria-hidden="true">&#x25A6;</span>
          <span>View plans &amp; pricing</span>
        </a>
        <a class="concierge-link" href="track-record.html">
          <span class="concierge-link-icon" aria-hidden="true">&#x25BA;</span>
          <span>See our track record</span>
        </a>
      </div>
      <p class="concierge-soon">AI chat assistant &mdash; coming soon</p>
    </div>
  </div>
  <button class="concierge-btn" id="concierge-btn" aria-expanded="false" aria-controls="concierge-panel" aria-label="Open concierge">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
  </button>
</div>`;

  document.body.insertAdjacentHTML('beforeend', BOT_HTML);

  const btn   = document.getElementById('concierge-btn');
  const panel = document.getElementById('concierge-panel');
  const close = document.getElementById('concierge-close');

  function openBot() {
    panel.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    close.focus();
  }
  function closeBot() {
    panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    btn.focus();
  }

  btn.addEventListener('click', () => panel.hidden ? openBot() : closeBot());
  close.addEventListener('click', closeBot);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !panel.hidden) closeBot();
  });
})();
