(function () {
  var $ = function (id) { return document.getElementById(id); };
  var TXT = {
    ar: { full: 'كامل', compact: 'مضغوط', insert: 'أدخله بالمحادثة', copy: 'انسخ', edit: 'عدّل ملفاتك',
      empty: 'هذا الملف فاضي. اضغط "عدّل ملفاتك".', inserted: 'انكتب بخانة المحادثة', nobox: 'ما لكيت خانة كتابة. اضغط داخل خانة المحادثة وجرب مرة ثانية', copied: 'اننسخ', fail: 'ما قدرت أدخله بهالصفحة. استعمل زر النسخ' },
    en: { full: 'Full', compact: 'Compact', insert: 'Insert into chat', copy: 'Copy', edit: 'Edit profiles',
      empty: 'This profile is empty. Press "Edit profiles".', inserted: 'Inserted into the chat box', nobox: 'No text box found. Click inside the chat box and try again', copied: 'Copied', fail: 'Cannot insert on this page. Use Copy' }
  };
  var saved = null, lang = 'en';
  try { saved = JSON.parse(localStorage.getItem('ctxpass.v2.text') || 'null'); } catch (e) {}
  if (saved && (saved.lang === 'ar' || saved.lang === 'en')) lang = saved.lang;
  var t = TXT[lang], profiles = (saved && saved.profiles) || [];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $('t-full').textContent = t.full; $('t-compact').textContent = t.compact;
  $('insert').textContent = t.insert; $('copy').textContent = t.copy; $('edit').textContent = t.edit;

  var sel = $('prof');
  profiles.forEach(function (p) {
    var o = document.createElement('option'); o.value = p.id; o.textContent = p.name; sel.appendChild(o);
  });
  if (saved && saved.active) sel.value = saved.active;
  sel.hidden = profiles.length < 2;

  function current() {
    var p = profiles.filter(function (x) { return x.id === sel.value; })[0] || profiles[0];
    if (!p || p.empty) return '';
    return $('v-compact').checked ? p.compact : p.full;
  }
  function show() {
    var s = current();
    $('txt').value = s || t.empty;
    $('insert').disabled = !s; $('copy').disabled = !s;
  }
  function say(m) { $('msg').textContent = m; }
  show();
  sel.onchange = show; $('v-full').onchange = show; $('v-compact').onchange = show;
  $('edit').onclick = function () { chrome.runtime.openOptionsPage(); };

  $('copy').onclick = function () {
    var s = current();
    try { navigator.clipboard.writeText(s).then(function () { say(t.copied); }, function () { $('txt').select(); }); }
    catch (e) { $('txt').select(); }
  };

  // Runs inside the page. Puts the text into the focused text box, or the first one found.
  function putText(text) {
    function ok(e) {
      return e && !e.readOnly && (e.tagName === 'TEXTAREA' || (e.tagName === 'INPUT' && /^(text|search)?$/.test(e.type)) || e.isContentEditable);
    }
    var el = document.activeElement;
    if (!ok(el)) {
      var all = document.querySelectorAll('textarea, [contenteditable="true"], [role="textbox"]');
      el = null;
      for (var i = 0; i < all.length; i++) if (ok(all[i])) { el = all[i]; break; }
    }
    if (!el) return false;
    el.focus();
    if (el.isContentEditable) {
      document.execCommand('insertText', false, text);
    } else {
      var proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
      var set = Object.getOwnPropertyDescriptor(proto, 'value').set;
      set.call(el, el.value ? text + '\n\n' + el.value : text);
      el.dispatchEvent(new Event('input', { bubbles: true }));
    }
    return true;
  }

  $('insert').onclick = function () {
    var s = current();
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      if (!tabs || !tabs[0]) { say(t.fail); return; }
      chrome.scripting.executeScript({ target: { tabId: tabs[0].id }, func: putText, args: [s] }, function (res) {
        if (chrome.runtime.lastError || !res || !res[0]) { say(t.fail); return; }
        say(res[0].result ? t.inserted : t.nobox);
      });
    });
  };
})();
