(() => {
  const key = 'lu.sql.operating-system';
  const systems = ['Windows', 'macOS'];
  const valid = value => systems.includes(value) ? value : '';
  let current = '';
  function restore() {
    try { current = valid(localStorage.getItem(key)); } catch {}
  }
  restore();
  const controls = [...document.querySelectorAll('.os-control')];
  document.querySelectorAll('.setup-step .platform-name').forEach(h => h.hidden = true);
  const targets = [...document.querySelectorAll('[data-system]')];
  function render(editing) {
    for (const target of targets) {
      const os = target.dataset.system;
      target.hidden = os === 'chosen' ? !current : os === 'both' ? !!current : current !== os;
      if (target.hidden) target.querySelectorAll('details[open]').forEach(d => d.open = false);
    }
    controls.forEach((control) => {
      const choose = !current || control === editing;
      control.replaceChildren();
      if (choose) {
        const prompt = document.createElement('strong');
        prompt.textContent = 'Which operating system do you use?';
        control.append(prompt);
        const note = document.createElement('p');
        note.textContent = location.protocol === 'file:' ?
          'Choose your system to see the matching keyboard shortcuts in this file.' :
          'Choose once for this book in this browser. You can change your selection at any time.';
        control.append(note);
      }
      const row = document.createElement('div');
      row.className = 'os-row';
      control.append(row);
      for (const system of choose ? systems : [current]) {
        const label = document.createElement(choose ? 'button' : 'strong');
        label.className = 'os-label os-' + system;
        label.textContent = system;
        if (choose) {
          label.type = 'button';
          label.onclick = () => {
            current = system;
            try { localStorage.setItem(key, system); } catch {}
            update(control);
          };
        }
        row.append(label);
      }
      if (current) {
        const action = document.createElement('button');
        action.type = 'button';
        action.className = 'os-change';
        action.textContent = choose ? 'Cancel' : 'Change';
        action.setAttribute('aria-label', choose ? 'Cancel' : 'Change operating system');
        action.onclick = () => update(control, !choose);
        row.append(action);
      }
    });
  }
  function update(control, editing = false) {
    const top = control.getBoundingClientRect().top;
    render(editing ? control : null);
    control.querySelector('button').focus({preventScroll:true});
    window.scrollBy({top:control.getBoundingClientRect().top-top,behavior:'instant'});
  }
  render();
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) { current = valid(e.newValue); render(); }
  });
  window.addEventListener('pageshow', e => {
    if (e.persisted) { restore(); render(); }
  });
})();
