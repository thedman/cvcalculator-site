(() => {
  'use strict';
  const heading = document.querySelector('h1');
  if (!heading || document.getElementById('cv-chat-btn')) return;
  const shell = document.createElement('template');
  shell.innerHTML = "  <!-- Chat button -->\n  <button type=\"button\" id=\"cv-chat-btn\" aria-haspopup=\"dialog\" aria-label=\"Open CV Calculator Assistant\" aria-controls=\"cv-chat-window\" aria-expanded=\"false\">\n    <svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\">\n      <path d=\"M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.37 5.07L2 22l4.93-1.37A9.94 9.94 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z\"/>\n    </svg>\n    <span id=\"cv-chat-btn-label\">Ask CV Assistant</span>\n  </button>\n\n  <!-- Chat window -->\n  <dialog id=\"cv-chat-window\" aria-labelledby=\"cv-chat-title\" aria-describedby=\"cv-chat-privacy\">\n    <div id=\"cv-chat-header\">\n      <div id=\"cv-chat-header-left\">\n        <div id=\"cv-chat-avatar\">CV</div>\n        <div>\n          <div id=\"cv-chat-title\">CV Assistant</div>\n          <div id=\"cv-chat-subtitle\">Ask me about commuted values</div>\n        </div>\n      </div>\n      <button type=\"button\" id=\"cv-chat-close\" aria-label=\"Close chat\">✕</button>\n    </div>\n    <div id=\"cv-chat-messages\" role=\"log\" aria-live=\"polite\" aria-relevant=\"additions text\" aria-label=\"Conversation\">\n      <div class=\"cv-msg bot\">Hi! I can answer questions about commuted values, the CVCalculator app, and how the calculation works. What would you like to know?</div>\n    </div>\n    <div id=\"cv-chat-chips\">\n      <button class=\"cv-chip\" data-cv-action=\"chip\">What is a commuted value?</button>\n      <button class=\"cv-chip\" data-cv-action=\"chip\">How does the LIRA transfer limit work?</button>\n      <button class=\"cv-chip\" data-cv-action=\"chip\">What inputs do I need to use the app?</button>\n    </div>\n    <p id=\"cv-chat-privacy\">Chats are marked as expired after 30 days. Deletion runs after a later successful chat request, so records may remain longer; there is no guaranteed deletion deadline. Do not include personal identifying information. <a href=\"/privacy\">Privacy</a>. Start over clears this tab’s copy, not server records.</p>\n    <div class=\"cv-chat-tools\"><button type=\"button\" id=\"cv-chat-reset\">Start over</button><span id=\"cv-chat-status\" role=\"status\"></span></div>\n    <form id=\"cv-chat-input-row\">\n      <label class=\"sr-only\" for=\"cv-chat-input\">Ask CV Assistant a question</label>\n      <input id=\"cv-chat-input\" type=\"text\" placeholder=\"Ask a question…\" autocomplete=\"off\" maxlength=\"2000\" autofocus />\n      <button id=\"cv-chat-send\" aria-label=\"Send\">\n        <svg viewBox=\"0 0 24 24\"><path d=\"M2.01 21L23 12 2.01 3 2 10l15 2-15 2z\"/></svg>\n      </button>\n    </form>\n  </dialog>";
  const button = shell.content.querySelector('#cv-chat-btn');
  const dialog = shell.content.querySelector('#cv-chat-window');
  heading.after(button);
  document.body.append(dialog);
  const input = dialog.querySelector('#cv-chat-input');
  const messages = dialog.querySelector('#cv-chat-messages');
  const welcome = messages.firstElementChild.cloneNode(true);
  const chips = dialog.querySelector('#cv-chat-chips');
  const send = dialog.querySelector('#cv-chat-send');
  const status = dialog.querySelector('#cv-chat-status');
  const storageKey = 'cv-assistant-tab-v1';
  const oldKey = 'cv-chat-conversation-id';
  const endpoint = 'https://solitary-dream-576f.dmccrory.workers.dev';
  const validId = x => typeof x === 'string' && /^[a-f0-9-]{36}$/i.test(x);
  const maxPairs = 6;
  const maxAge = 2 * 60 * 60 * 1000;
  const fresh = () => ({id: crypto.randomUUID(), history: [], at: Date.now()});
  let state, active = null;

  function read() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey) || 'null');
      if (saved && validId(saved.id) && Number.isFinite(saved.at) && Date.now() - saved.at >= 0 &&
          Date.now() - saved.at < maxAge && Array.isArray(saved.history) && saved.history.length <= maxPairs * 2 &&
          saved.history.length % 2 === 0 && saved.history.every((m,i) =>
            m && m.role === (i%2 ? 'assistant' : 'user') && typeof m.content === 'string' && m.content.length <= (i%2 ? 8000 : 2000))) {
        return saved;
      }
      sessionStorage.removeItem(storageKey);
    } catch { /* Chat remains usable without browser storage. */ }
    return fresh();
  }
  function save() {
    try { sessionStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* No persistent fallback. */ }
  }
  function append(text, role) {
    const message = document.createElement('div');
    message.className = 'cv-msg ' + role;
    message.textContent = text;
    messages.append(message);
    messages.scrollTop = messages.scrollHeight;
    return message;
  }
  function render() {
    messages.replaceChildren(welcome.cloneNode(true));
    for (const m of state.history) append(m.content, m.role === 'assistant' ? 'bot' : 'user');
    chips.hidden = state.history.length > 0;
  }
  function cancel() {
    if (active) active.abort();
    active = null;
    send.disabled = false;
  }
  // The previous widget stored only an identifier; do not carry old server records into a new chat.
  try { sessionStorage.removeItem(oldKey); } catch {}
  state = read();
  render();

  button.addEventListener('click', () => {
    if (!dialog.open) {
      if (!active && Date.now() - state.at >= maxAge) { state = fresh(); save(); render(); }
      dialog.showModal();
      button.setAttribute('aria-expanded', 'true');
      messages.scrollTop = messages.scrollHeight;
    }
  });
  dialog.querySelector('#cv-chat-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    button.setAttribute('aria-expanded', 'false');
    button.focus({preventScroll: true});
  });
  dialog.querySelector('#cv-chat-reset').addEventListener('click', () => {
    cancel();
    state = fresh();
    save();
    input.value = '';
    render();
    status.textContent = 'Started a new chat.';
    input.focus();
  });
  window.addEventListener('pagehide', cancel);
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      state = read(); render(); status.textContent = '';
      if (dialog.open) dialog.close();
    }
  });
  chips.addEventListener('click', event => {
    const chip = event.target.closest('button.cv-chip');
    if (chip && !active) { input.value = chip.textContent; submit(); }
  });
  dialog.querySelector('form').addEventListener('submit', event => { event.preventDefault(); submit(); });

  async function submit() {
    const text = input.value.trim().slice(0, 2000);
    if (!text || active) return;
    if (Date.now() - state.at >= maxAge) { state = fresh(); save(); render(); }
    const request = new AbortController();
    active = request;
    send.disabled = true;
    input.value = '';
    chips.hidden = true;
    status.textContent = 'Thinking…';
    const node = append(text, 'user');
    const requestHistory = [...state.history.slice(-(maxPairs-1)*2), {role:'user', content:text}];
    const timeout = setTimeout(() => request.abort(), 30000);
    try {
      const response = await fetch(endpoint, {
        method:'POST', headers:{'Content-Type':'application/json'}, signal:request.signal,
        body:JSON.stringify({conversationId:state.id,messages:requestHistory})
      });
      if (!response.ok) throw new Error('Chat unavailable');
      const data = await response.json();
      if (active !== request) return;
      if (typeof data.reply !== 'string' || !data.reply.trim()) throw new Error('Empty reply');
      const reply = data.reply.slice(0,8000);
      state.history = [...requestHistory,{role:'assistant',content:reply}];
      state.at = Date.now();
      save();
      render();
      status.textContent = '';
    } catch {
      if (active !== request) return;
      node.remove();
      chips.hidden = state.history.length > 0;
      status.textContent = 'Could not get a reply. Please try again.';
      if (!input.value) input.value = text;
    } finally {
      clearTimeout(timeout);
      if (active === request) { active = null; send.disabled = false; }
    }
  }
})();
