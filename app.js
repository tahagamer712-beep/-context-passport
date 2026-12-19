(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var KEY = 'ctxpass.v2', OLD = 'ctxpass.v1', TEXTKEY = 'ctxpass.v2.text';
  var STYLES = ['concise', 'detailed', 'steps', 'direct', 'examples', 'plain'];
  var MAX_PROFILES = 8;

  var T = {
    ar: {
      title: 'اكتب من أنت مرة وحدة، وخذه لأي AI',
      lead: 'كل مرة تبدأ محادثة جديدة تعيد نفس الشرح. عبّي الصفحات مرة، وانسخ النص الجاهز للصقه بأي أداة: Claude أو ChatGPT أو Gemini أو غيرها.',
      h_prof: 'ملفاتك', l_plabel: 'اسم هذا الملف', p_plabel: 'مثال: شغل', p_add: '+ ملف جديد', p_del: 'حذف هذا الملف', p_del2: 'اضغط مرة ثانية للحذف',
      p_hint: 'اعمل ملف لكل جانب من حياتك: شغل، دراسة، مشروع. كل واحد يطلع له نص خاص.', p_def: 'ملف ', p_max: 'وصلت للحد الأقصى من الملفات',
      h_who: 'من أنت', l_name: 'الاسم أو كيف تحب أناديك', l_role: 'شنو شغلك أو دراستك', l_project: 'شنو تشتغل عليه هذه الفترة', l_level: 'خبرتك بمجالك',
      lv_none: 'ما أريد أحدد', lv_b: 'مبتدئ', lv_m: 'متوسط', lv_e: 'خبير', l_langs: 'اللغات اللي تتكلمها',
      p_name: 'مثال: طه', p_role: 'مثال: مطور بوتات تيليغرام', p_project: 'مثال: أبني بوت يدلّ الناس على الأدوية المتوفرة', p_langs: 'مثال: العربية، الإنجليزية',
      p_avoid: 'مثال: المقدمات الطويلة، الاعتذار الكثير', p_other: 'مثال:\nأشتغل بالليل وأحتاج أجوبة سريعة\nأستعمل Python و Node',
      h_how: 'كيف تريد الأجوبة', l_style: 'اختر اللي يناسبك', s_concise: 'مختصرة', s_detailed: 'مفصّلة', s_steps: 'خطوة بخطوة', s_direct: 'صريحة', s_examples: 'مع أمثلة', s_plain: 'بلغة بسيطة',
      l_avoid: 'شنو تريده يتجنبه', l_other: 'أي شي ثاني يفيد', h_other: 'كل سطر معلومة وحدة.',
      warn: 'لا تكتب هنا كلمات مرور أو أرقام بطاقات أو هويات. النص يروح لأي AI تلصقه فيه.',
      stamp: 'محفوظ بمتصفحك فقط', h_out: 'النص الجاهز', example: 'مثال. عبّي الحقول ليصير نصك', v_full: 'كامل', v_compact: 'مضغوط',
      copy: 'انسخ النص', copied: 'اننسخ', copyfail: 'حدد النص يدوياً وانسخه',
      how: 'الصقه بأول رسالة بمحادثة جديدة، أو بخانة التعليمات المخصصة إذا الأداة عندها واحدة.', chars: 'حرف',
      bk_h: 'نسخة احتياطية وتنقل بين الأجهزة', bk_p: 'بياناتك محفوظة بهذا المتصفح فقط. انسخ هذا النص واحتفظ به، وبأي جهاز ثاني الصقه واضغط استرجاع.',
      bk_copy: 'انسخ النسخة', bk_load: 'استرجع من الصندوق', bk_file: 'من ملف', clear: 'مسح كل شي', clear2: 'اضغط مرة ثانية للتأكيد',
      ok_saved: 'محفوظ بهذا المتصفح', ok_restored: 'تم الاسترجاع', bad_json: 'النص مو نسخة صالحة', cleared: 'انمسح كل شي',
      nosave: 'ما كدرت أحفظ بهذا المتصفح. استعمل النسخة الاحتياطية',
      foot: 'مفتوح المصدر. بياناتك ما تطلع من جهازك.',
      g_head: 'معلومات عني حتى تناسبني الأجوبة. استعملها بهدوء ولا تكررها إلا إذا كانت مهمة.',
      g_name: 'الاسم', g_role: 'شغلي', g_project: 'أشتغل عليه الآن', g_level: 'خبرتي في مجالي', g_langs: 'اللغات', g_style: 'أسلوب الجواب', g_avoid: 'أرجو تجنّب', g_other: 'ومعلومات أخرى',
      st: { concise: 'مختصرة ومباشرة', detailed: 'مفصّلة وشاملة', steps: 'خطوة بخطوة', direct: 'صريحة مع اعتراض صادق عند الحاجة', examples: 'مع أمثلة عملية', plain: 'بلغة بسيطة' },
      lv: { beginner: 'مبتدئ', mid: 'متوسط', expert: 'خبير' }, sep: '، ',
      sample: { name: 'سارة', role: 'صيدلانية وأدرس ماجستير', project: 'أكتب بحث عن تفاعلات الأدوية', level: 'mid', langs: 'العربية، الإنجليزية', avoid: 'المقدمات الطويلة', other: 'أحتاج مصادر مع كل معلومة طبية', styles: ['concise', 'steps'] }
    },
    en: {
      title: 'Say who you are once. Take it to any AI.',
      lead: 'Every new chat means explaining yourself again. Fill in the pages once, then copy the ready text into any tool: Claude, ChatGPT, Gemini or another.',
      h_prof: 'Your profiles', l_plabel: 'Name of this profile', p_plabel: 'e.g. Work', p_add: '+ New profile', p_del: 'Delete this profile', p_del2: 'Press again to delete',
      p_hint: 'Make one profile for each side of your life: work, study, a project. Each one gets its own text.', p_def: 'Profile ', p_max: 'You reached the maximum number of profiles',
      h_who: 'Who you are', l_name: 'Name, or what to call you', l_role: 'What you do or study', l_project: 'What you are working on now', l_level: 'Experience in your field',
      lv_none: 'Prefer not to say', lv_b: 'Beginner', lv_m: 'Intermediate', lv_e: 'Expert', l_langs: 'Languages you speak',
      p_name: 'e.g. Taha', p_role: 'e.g. Telegram bot developer', p_project: 'e.g. Building a bot that finds which pharmacies stock a medicine', p_langs: 'e.g. Arabic, English',
      p_avoid: 'e.g. Long intros, too many apologies', p_other: 'e.g.\nI work late and need quick answers\nI use Python and Node',
      h_how: 'How you want answers', l_style: 'Pick what fits', s_concise: 'Short', s_detailed: 'Detailed', s_steps: 'Step by step', s_direct: 'Direct', s_examples: 'With examples', s_plain: 'Plain language',
      l_avoid: 'What to avoid', l_other: 'Anything else that helps', h_other: 'One fact per line.',
      warn: 'Do not enter passwords, card numbers or ID numbers. This text goes to whichever AI you paste it into.',
      stamp: 'Stays in your browser', h_out: 'Your ready text', example: 'Example. Fill in the fields to make it yours', v_full: 'Full', v_compact: 'Compact',
      copy: 'Copy text', copied: 'Copied', copyfail: 'Select the text and copy it manually',
      how: 'Paste it as the first message of a new chat, or into a custom instructions box if the tool has one.', chars: 'characters',
      bk_h: 'Backup and moving between devices', bk_p: 'Your data lives in this browser only. Copy this text and keep it. On another device, paste it here and press Restore.',
      bk_copy: 'Copy backup', bk_load: 'Restore from box', bk_file: 'From file', clear: 'Clear everything', clear2: 'Press again to confirm',
      ok_saved: 'Saved in this browser', ok_restored: 'Restored', bad_json: 'That text is not a valid backup', cleared: 'Everything cleared',
      nosave: 'Could not save in this browser. Use the backup text instead',
      foot: 'Open source. Your data never leaves your device.',
      g_head: 'Some background about me so your answers fit. Use it quietly and do not repeat it back unless it matters.',
      g_name: 'Name', g_role: 'What I do', g_project: 'Working on now', g_level: 'Experience in my field', g_langs: 'Languages', g_style: 'Answer style', g_avoid: 'Please avoid', g_other: 'Also good to know',
      st: { concise: 'short and to the point', detailed: 'detailed and thorough', steps: 'step by step', direct: 'direct, with honest pushback when needed', examples: 'with concrete examples', plain: 'in plain language' },
      lv: { beginner: 'beginner', mid: 'intermediate', expert: 'expert' }, sep: ', ',
      sample: { name: 'Sara', role: 'Pharmacist doing a master\u2019s degree', project: 'Writing a paper on drug interactions', level: 'mid', langs: 'Arabic, English', avoid: 'Long intros', other: 'I need a source for every medical claim', styles: ['concise', 'steps'] }
    }
  };

  var state = null;
  var lang = (navigator.language || '').slice(0, 2) === 'ar' ? 'ar' : 'en';

  function uid() { return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function blank() { return { name: '', role: '', project: '', level: '', langs: '', avoid: '', other: '', styles: [] }; }
  function freshState() { var id = uid(); return { v: 2, lang: lang, variant: 'full', active: id, profiles: [{ id: id, label: '', data: blank() }] }; }
  function activeProfile() {
    for (var i = 0; i < state.profiles.length; i++) if (state.profiles[i].id === state.active) return state.profiles[i];
    state.active = state.profiles[0].id; return state.profiles[0];
  }
  function clean(d) {
    var o = blank(); d = d || {};
    ['name', 'role', 'project', 'level', 'langs', 'avoid', 'other'].forEach(function (k) { o[k] = typeof d[k] === 'string' ? d[k] : ''; });
    o.styles = Array.isArray(d.styles) ? d.styles.filter(function (s) { return STYLES.indexOf(s) > -1; }) : [];
    return o;
  }
  // Accepts a version 1 backup (single profile) or a version 2 backup (many).
  function normalize(obj) {
    if (!obj || typeof obj !== 'object') throw new Error('bad');
    var s;
    if (obj.v === 1 && obj.data) {
      var id = uid();
      s = { v: 2, lang: obj.lang, variant: (obj.data.variant === 'compact' ? 'compact' : 'full'), active: id, profiles: [{ id: id, label: '', data: clean(obj.data) }] };
    } else if (obj.v === 2 && Array.isArray(obj.profiles) && obj.profiles.length) {
      s = { v: 2, lang: obj.lang, variant: obj.variant === 'compact' ? 'compact' : 'full', active: obj.active,
        profiles: obj.profiles.slice(0, MAX_PROFILES).map(function (p) { return { id: String(p.id || uid()), label: typeof p.label === 'string' ? p.label.slice(0, 40) : '', data: clean(p.data) }; }) };
    } else throw new Error('bad');
    if (s.lang !== 'ar' && s.lang !== 'en') s.lang = lang;
    if (!s.profiles.some(function (p) { return p.id === s.active; })) s.active = s.profiles[0].id;
    return s;
  }

  function end(s) { s = s.trim(); return /[.!?\u061f\u3002]$/.test(s) ? s : s + '.'; }
  function isEmpty(d) { return !(d.name || d.role || d.project || d.level || d.langs || d.avoid || (d.other || '').trim() || d.styles.length); }
  function build(d, variant, L) {
    var t = T[L], lines = (d.other || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    var styles = d.styles.map(function (s) { return t.st[s]; }).join(t.sep);
    var lvl = d.level ? t.lv[d.level] : '';
    if (variant === 'compact') {
      var p = [];
      if (d.name) p.push(end(t.g_name + ': ' + d.name));
      if (d.role) p.push(end(t.g_role + ': ' + d.role));
      if (d.project) p.push(end(t.g_project + ': ' + d.project));
      if (lvl) p.push(end(t.g_level + ': ' + lvl));
      if (d.langs) p.push(end(t.g_langs + ': ' + d.langs));
      if (styles) p.push(end(t.g_style + ': ' + styles));
      if (d.avoid) p.push(end(t.g_avoid + ': ' + d.avoid));
      if (lines.length) p.push(end(t.g_other + ': ' + lines.map(function (x) { return x.replace(/[.!?\u061f]+$/, ''); }).join('; ')));
      return end(t.g_head) + ' ' + p.join(' ');
    }
    var o = [t.g_head, ''];
    function add(k, v) { if (v) o.push('- ' + k + ': ' + v); }
    add(t.g_name, d.name); add(t.g_role, d.role); add(t.g_project, d.project); add(t.g_level, lvl); add(t.g_langs, d.langs); add(t.g_style, styles); add(t.g_avoid, d.avoid);
    if (lines.length) { o.push('- ' + t.g_other + ':'); lines.forEach(function (x) { o.push('  \u2022 ' + x); }); }
    return o.join('\n');
  }

  function readFields() {
    return clean({ name: $('f-name').value.trim(), role: $('f-role').value.trim(), project: $('f-project').value.trim(), level: $('f-level').value,
      langs: $('f-langs').value.trim(), avoid: $('f-avoid').value.trim(), other: $('f-other').value,
      styles: STYLES.filter(function (s) { return $('s-' + s).checked; }) });
  }
  function fillFields(p) {
    var d = p.data;
    $('f-name').value = d.name; $('f-role').value = d.role; $('f-project').value = d.project; $('f-level').value = d.level;
    $('f-langs').value = d.langs; $('f-avoid').value = d.avoid; $('f-other').value = d.other;
    STYLES.forEach(function (s) { $('s-' + s).checked = d.styles.indexOf(s) > -1; });
    $('p-label').value = p.label;
    $('v-' + (state.variant === 'compact' ? 'compact' : 'full')).checked = true;
  }
  function profName(p, i) { return p.label || (T[lang].p_def + (i + 1)); }

  function setStatus(k) { $('status').textContent = k ? T[lang][k] : ''; }
  function persist() {
    state.lang = lang;
    try { localStorage.setItem(KEY, JSON.stringify(state)); setStatus('ok_saved'); } catch (e) { setStatus('nosave'); }
    try {
      localStorage.setItem(TEXTKEY, JSON.stringify({
        lang: lang, active: state.active,
        profiles: state.profiles.map(function (p, i) {
          return { id: p.id, name: profName(p, i), empty: isEmpty(p.data), full: build(p.data, 'full', lang), compact: build(p.data, 'compact', lang) };
        })
      }));
    } catch (e) {}
  }

  function renderTabs() {
    var box = $('tabs'); box.textContent = '';
    state.profiles.forEach(function (p, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'tab'; b.textContent = profName(p, i);
      b.setAttribute('aria-pressed', p.id === state.active ? 'true' : 'false');
      b.onclick = function () { switchTo(p.id); };
      box.appendChild(b);
    });
    $('p-del').disabled = state.profiles.length < 2;
    $('p-add').disabled = state.profiles.length >= MAX_PROFILES;
  }
  function renderOutput() {
    var t = T[lang], p = activeProfile(), empty = isEmpty(p.data);
    var src = empty ? clean(t.sample) : p.data;
    var text = build(src, state.variant, lang);
    $('out').value = text;
    $('example-tag').hidden = !empty;
    $('copy').disabled = empty;
    $('count').textContent = text.length + ' ' + t.chars;
    $('bk').value = JSON.stringify(state, null, 2);
  }
  function renderAll(save) { renderTabs(); renderOutput(); if (save) persist(); }

  function applyLang() {
    var t = T[lang];
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i]').forEach(function (el) { var k = el.getAttribute('data-i'); if (t[k] != null) el.textContent = t[k]; });
    document.querySelectorAll('[data-ph]').forEach(function (el) { el.placeholder = t[el.getAttribute('data-ph')]; });
    $('lang-ar').setAttribute('aria-pressed', lang === 'ar'); $('lang-en').setAttribute('aria-pressed', lang === 'en');
  }
  function switchTo(id) { state.active = id; fillFields(activeProfile()); renderAll(true); }
  function adopt(s) { state = s; lang = s.lang; applyLang(); fillFields(activeProfile()); renderAll(true); }

  // start
  try {
    var raw = localStorage.getItem(KEY), old = localStorage.getItem(OLD);
    if (raw) state = normalize(JSON.parse(raw)); else if (old) state = normalize(JSON.parse(old));
  } catch (e) { state = null; }
  if (!state) state = freshState(); else lang = state.lang;
  applyLang(); fillFields(activeProfile()); renderAll(false);

  // Only the label changes the tab buttons. Re-drawing them while the user is tapping one would swallow the tap.
  function refresh() { renderOutput(); persist(); }
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el.id === 'p-label') { activeProfile().label = el.value.trim().slice(0, 40); renderAll(true); return; }
    if (el.closest && el.closest('.fields')) { activeProfile().data = readFields(); refresh(); }
  });
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.name === 'variant') { state.variant = $('v-compact').checked ? 'compact' : 'full'; refresh(); return; }
    var textual = el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && el.type === 'text');
    if (!textual && el.closest && el.closest('.fields')) { activeProfile().data = readFields(); refresh(); }
  });
  $('lang-ar').onclick = function () { lang = 'ar'; applyLang(); renderAll(true); };
  $('lang-en').onclick = function () { lang = 'en'; applyLang(); renderAll(true); };

  $('p-add').onclick = function () {
    if (state.profiles.length >= MAX_PROFILES) { $('status').textContent = T[lang].p_max; return; }
    var id = uid(); state.profiles.push({ id: id, label: '', data: blank() });
    switchTo(id); $('p-label').focus();
  };
  var dt, darmed = false;
  $('p-del').onclick = function () {
    var b = $('p-del');
    if (!darmed) { darmed = true; b.textContent = T[lang].p_del2; clearTimeout(dt); dt = setTimeout(function () { darmed = false; b.textContent = T[lang].p_del; }, 3000); return; }
    darmed = false; clearTimeout(dt); b.textContent = T[lang].p_del;
    state.profiles = state.profiles.filter(function (p) { return p.id !== state.active; });
    state.active = state.profiles[0].id; fillFields(activeProfile()); renderAll(true);
  };

  var ct;
  $('copy').onclick = function () {
    var t = T[lang], o = $('out'), b = $('copy');
    function back(ms) { clearTimeout(ct); ct = setTimeout(function () { b.textContent = T[lang].copy; }, ms); }
    function ok() { b.textContent = t.copied; back(1600); }
    function manual() { o.focus(); o.select(); b.textContent = t.copyfail; back(2600); }
    try { navigator.clipboard.writeText(o.value).then(ok, manual); } catch (e) { manual(); }
  };
  $('bk-copy').onclick = function () {
    var b = $('bk');
    try { navigator.clipboard.writeText(b.value).then(function () { $('status').textContent = T[lang].copied; }, function () { b.select(); }); } catch (e) { b.select(); }
  };
  function tryRestore(text) { try { adopt(normalize(JSON.parse(text))); setStatus('ok_restored'); } catch (e) { setStatus('bad_json'); } }
  $('bk-load').onclick = function () { tryRestore($('bk').value); };
  $('bk-file').onchange = function (e) {
    var f = e.target.files && e.target.files[0]; if (!f) return;
    var r = new FileReader(); r.onload = function () { tryRestore(r.result); }; r.readAsText(f); e.target.value = '';
  };
  var ctr, armed = false;
  $('clear').onclick = function () {
    var b = $('clear');
    if (!armed) { armed = true; b.textContent = T[lang].clear2; clearTimeout(ctr); ctr = setTimeout(function () { armed = false; b.textContent = T[lang].clear; }, 3000); return; }
    armed = false; clearTimeout(ctr); b.textContent = T[lang].clear;
    try { localStorage.removeItem(KEY); localStorage.removeItem(OLD); localStorage.removeItem(TEXTKEY); } catch (e) {}
    state = freshState(); fillFields(activeProfile()); renderAll(false); setStatus('cleared');
  };
})();
