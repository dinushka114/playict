(function () {
    var C = window.PLAYICT, EN = window.EN, SI = window.SI, TOPICS = window.TOPICS, QUIZ = window.QUIZ;
    var $ = function (id) { return document.getElementById(id) };
    var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)) };
    var lang = 'en';

    function t(k, vars) {
        var s = (lang === 'si' ? SI : EN)[k];
        return vars ? s.replace(/\{(\w+)\}/g, function (_, n) { return vars[n] }) : s;
    }
    function tr(x) { return typeof x === 'string' ? x : x[lang] }
    function store(k, v) { try { localStorage.setItem(k, v) } catch (e) { } }
    function load(k) { try { return localStorage.getItem(k) } catch (e) { return null } }
    /* el('p', {className:'x'}, 'text' | node | [nodes]) */
    function el(tag, props, kids) {
        var e = document.createElement(tag);
        for (var k in props || {}) { if (k.indexOf('-') > 0) e.setAttribute(k, props[k]); else e[k] = props[k] }
        [].concat(kids === undefined ? [] : kids).forEach(function (c) { if (c !== null) e.append(c) });
        return e;
    }

    /* ---------- WhatsApp ---------- */
    function wa(msg) { return 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(msg) }
    function links() {
        var b = C.batches[$('selGrade').value], med = $('selMed').selectedOptions[0].textContent;
        var join = t('joinMsg', { c: b[lang], m: med });
        all('[data-wa]').forEach(function (a) {
            var k = a.getAttribute('data-wa');
            a.href = wa(k === 'join' ? join : t(k)); a.target = '_blank'; a.rel = 'noopener';
        });
    }
    $('selMed').onchange = $('selGrade').onchange = links;

    /* ---------- Details from config.js ---------- */
    function renderConfig() {
        var keep = $('selGrade').value, sel = $('selGrade');
        sel.replaceChildren.apply(sel, C.batches.map(function (b, i) { return el('option', { value: i }, b[lang]) }));
        sel.value = keep || Math.max(0, C.batches.length - 2);
        all('.batches').forEach(function (box) {
            box.replaceChildren();
            C.batches.forEach(function (b, i) {
                if (b.level !== box.getAttribute('data-level')) return;
                box.append(el('a', { href: '#join', onclick: function () { sel.value = i; links() } }, b[lang]));
            });
        });

        var T = C.tutor;
        if (T.name) { $('who').hidden = false; $('tName').textContent = T.name; $('tQual').textContent = T.qualification }
        if (T.photo) { $('photo').src = T.photo; $('photo').alt = T.name; $('photo').hidden = false }
        $('maxS').textContent = C.maxStudents ? '(' + C.maxStudents + ' ' + t('max') + ')' : '';

        $('ttNote').textContent = C.timetableConfirmed ? '' : t('example');
        $('week').replaceChildren.apply($('week'), C.timetable.slice().sort(function (a, b) { return a.day - b.day }).map(function (s) {
            return el('li', { className: s.level }, [
                el('b', {}, t('days')[s.day]), el('span', { className: 'nm' }, s[lang]), el('span', {}, s.time), s.place ? el('span', {}, t(s.place)) : null]);
        }));

        $('feeOl').textContent = C.fees.ol || t('askFee');
        $('feeAl').textContent = C.fees.al || t('askFee');
        $('joinBtn').textContent = C.phoneDisplay ? 'WhatsApp ' + C.phoneDisplay : t('bigWa');
        if (C.whatsapp) { $('callBtn').hidden = false; $('callBtn').href = 'tel:+' + C.whatsapp }
        if (C.town) $('ftTown').textContent = ', ' + C.town;
        if (C.email) { $('ftMail').hidden = false; $('ftMail').textContent = C.email; $('ftMail').href = 'mailto:' + C.email }
    }

    /* Reminder of unfinished details. Shown on your own computer, and anywhere
       while the WhatsApp number is missing, because enquiries would be lost. */
    (function () {
        var todo = [
            [!C.whatsapp, 'WhatsApp number (until then, the buttons open WhatsApp without a contact)'],
            [!C.tutor.name, 'Your name'], [!C.tutor.qualification, 'Your qualification'], [!C.tutor.photo, 'Your photo'],
            [!C.fees.ol || !C.fees.al, 'Fees'], [!C.timetableConfirmed, 'Real timetable'], [!C.maxStudents, 'Largest batch size'],
            [!C.town, 'Town'], [!C.email, 'Email'],
            [document.querySelector('link[rel=canonical]').href.indexOf('yourdomain') > -1, 'Website address (top of index.html)']
        ].filter(function (x) { return x[0] });
        var local = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|)$/.test(location.hostname);
        if (!todo.length || !(local || !C.whatsapp)) return;
        $('draft').hidden = false;
        $('draft').querySelector('summary').textContent = 'Draft: ' + todo.length + (todo.length === 1 ? ' detail' : ' details') + ' to add before launch';
        todo.forEach(function (x) { $('draft').querySelector('ul').append(el('li', {}, x[1])) });
    })();

    /* ---------- Binary lab ---------- */
    var v = [0, 0, 0, 0, 0, 0, 0, 0], cells = $('strip').children;
    var target = null, t0 = 0, timer = null, streak = 0, LIMIT = 10000;
    var btns = v.map(function (_, i) {
        var n = Math.pow(2, 7 - i);
        var b = el('button', { className: 'bit', type: 'button', 'aria-label': 'Bit ' + n, onclick: function () { v[i] = 1 - v[i]; draw() } }, ['0', el('span', {}, String(n))]);
        $('bits').append(b); return b;
    });
    function zero() { v = [0, 0, 0, 0, 0, 0, 0, 0] }
    function draw() {
        var n = parseInt(v.join(''), 2);
        btns.forEach(function (b, i) {
            b.setAttribute('aria-pressed', !!v[i]); b.firstChild.nodeValue = v[i];
            cells[i].className = v[i] ? 'on' : '';
        });
        $('dec').textContent = n; $('hex').textContent = n.toString(16).toUpperCase(); $('oct').textContent = n.toString(8);
        if (target !== null && n === target) finish(true);
    }
    $('reset').onclick = function () { zero(); draw() };
    function chText() { $('chBtn').textContent = t(timer ? 'stop' : 'ch') }
    function startCh() {
        var n = 1 + Math.floor(Math.random() * 255), f = Math.floor(Math.random() * 3);
        var label = [n + ' ' + t('inDec'), n.toString(16).toUpperCase() + ' ' + t('inHex'), n.toString(8) + ' ' + t('inOct')][f];
        zero(); target = n; t0 = Date.now();
        $('chal').hidden = false; $('chTarget').textContent = t('build') + ' ' + label; $('chStatus').textContent = '';
        draw(); clearInterval(timer);
        timer = setInterval(function () {
            var left = Math.max(0, LIMIT - (Date.now() - t0));
            $('chTime').textContent = (left / 1000).toFixed(1) + 's';
            if (left <= 0) finish(false);
        }, 100);
        chText();
    }
    function stopCh() { clearInterval(timer); timer = null; target = null; $('chal').hidden = true; chText() }
    function finish(won) {
        var used = ((Date.now() - t0) / 1000).toFixed(1), n = target;
        clearInterval(timer); timer = null; target = null;
        streak = won ? streak + 1 : 0;
        $('chStatus').textContent = won ? t('win') + ' ' + used + 's. ' + t('streak') + ': ' + streak : t('timeup') + ' ' + n.toString(2).padStart(8, '0');
        chText();
    }
    $('chBtn').onclick = function () { timer ? stopCh() : startCh() };

    /* ---------- Logic gates ---------- */
    var GATES = {
        AND: function (a, b) { return a & b }, OR: function (a, b) { return a | b },
        NAND: function (a, b) { return 1 - (a & b) }, NOR: function (a, b) { return 1 - (a | b) },
        XOR: function (a, b) { return a ^ b }, XNOR: function (a, b) { return 1 - (a ^ b) }
    };
    var SH = { AND: ['and', 0], NAND: ['and', 1], OR: ['or', 0], NOR: ['or', 1], XOR: ['xor', 0], XNOR: ['xor', 1] };
    var OR_D = 'M45 15 Q85 15 125 50 Q85 85 45 85 Q65 50 45 15 Z';
    var BODY = {
        and: { d: 'M50 15 H95 A35 35 0 0 1 95 85 H50 Z', tip: 130, inx: 50 },
        or: { d: OR_D, tip: 125, inx: 52 },
        xor: { d: OR_D, tip: 125, inx: 44, extra: 'M37 15 Q57 50 37 85' }
    };
    var gate = 'AND', A = 0, B = 0, gbtns = {};
    Object.keys(GATES).forEach(function (g) {
        gbtns[g] = el('button', { type: 'button', className: 'small', onclick: function () { gate = g; gdraw() } }, g);
        $('gsel').append(gbtns[g]);
    });
    function setBit(e, n) { e.firstChild.nodeValue = n; e.classList.toggle('on', !!n); if (e.tagName === 'BUTTON') e.setAttribute('aria-pressed', !!n) }
    function gdraw() {
        var y = GATES[gate](A, B), s = SH[gate], o = BODY[s[0]], ox = o.tip + (s[1] ? 12 : 0);
        var line = function (n, x1, y1, x2) { return '<line class="w' + n + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y1 + '"/>' };
        $('gsvg').innerHTML = line(A, 12, 30, o.inx) + line(B, 12, 70, o.inx) + line(y, ox, 50, 200) +
            '<path class="body" d="' + o.d + '"/>' + (o.extra ? '<path class="xtra" d="' + o.extra + '"/>' : '') +
            (s[1] ? '<circle class="body" cx="' + (o.tip + 6) + '" cy="50" r="6"/>' : '');
        $('gsvg').setAttribute('aria-label', gate + ' gate symbol');
        Object.keys(gbtns).forEach(function (g) { gbtns[g].setAttribute('aria-pressed', g === gate) });
        setBit($('inA'), A); setBit($('inB'), B); setBit($('lamp'), y);
        $('gdesc').textContent = gate + ': ' + t(gate);
        $('tt').innerHTML = [[0, 0], [0, 1], [1, 0], [1, 1]].map(function (r) {
            return '<tr' + (r[0] === A && r[1] === B ? ' class="on"' : '') + '><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + GATES[gate](r[0], r[1]) + '</td></tr>';
        }).join('');
    }
    $('inA').onclick = function () { A = 1 - A; gdraw() };
    $('inB').onclick = function () { B = 1 - B; gdraw() };

    function tab(bin) {
        [['tabBin', 'pBin', bin], ['tabGate', 'pGate', !bin]].forEach(function (x) {
            $(x[0]).setAttribute('aria-selected', x[2]); $(x[0]).tabIndex = x[2] ? 0 : -1; $(x[1]).hidden = !x[2];
        });
    }
    $('tabBin').onclick = function () { tab(true) };
    $('tabGate').onclick = function () { tab(false) };
    document.querySelector('.tabs').onkeydown = function (e) {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        var bin = $('pBin').hidden; tab(bin); $(bin ? 'tabBin' : 'tabGate').focus();
    };

    /* ---------- Quiz ---------- */
    var Z = { level: null, i: 0, marks: [], order: [], picked: null };
    function shuffle(n) {
        var a = []; for (var i = 0; i < n; i++) a.push(i);
        for (i = n - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x }
        return a;
    }
    function startQuiz(level) { Z = { level: level, i: 0, marks: [], order: shuffle(4), picked: null }; quiz(true) }
    function marksRow(total) {
        var row = el('div', { className: 'marks', 'aria-hidden': 'true' });
        for (var i = 0; i < total; i++) {
            var m = Z.marks[i];
            row.append(el('i', { className: m === undefined ? (i === Z.i ? 'now' : '') : m ? 'on' : 'off' }, m === undefined ? '' : String(m)));
        }
        return row;
    }
    function quiz(focus) {
        var card = $('qcard'), view = !Z.level ? vStart() : Z.i >= QUIZ[Z.level].length ? vResult() : vQuestion();
        card.replaceChildren.apply(card, view);
        if (focus) {
            var h = card.querySelector('h3'); h.tabIndex = -1; h.focus({ preventScroll: true });
            var top = card.getBoundingClientRect().top;
            if (top < 70 || top > innerHeight * .6) card.scrollIntoView({ block: 'start' });
        }
    }
    function vStart() {
        var big = function (lv, name, sub) { return el('button', { type: 'button', className: 'exam ' + lv, onclick: function () { startQuiz(lv) } }, [el('b', {}, name), el('span', {}, t(sub))]) };
        return [el('h3', {}, t('zPick')), el('div', { className: 'exams' }, [big('ol', 'O/L', 'zOl'), big('al', 'A/L', 'zAl')]), el('p', { className: 'note' }, t('zNote'))];
    }
    function vQuestion() {
        var set = QUIZ[Z.level], q = set[Z.i], done = Z.picked !== null;
        var opts = Z.order.map(function (k) {
            var cls = 'opt' + (done && k === 0 ? ' right' : done && k === Z.picked ? ' wrong' : '');
            return el('button', { type: 'button', className: cls, disabled: done, onclick: function () { answer(k) } },
                [el('span', {}, tr(q.o[k])), done && (k === 0 || k === Z.picked) ? el('b', { 'aria-hidden': 'true' }, k === 0 ? '✓' : '✕') : null]);
        });
        var fb = el('div', { className: 'fb', id: 'fb', role: 'status' });
        if (done) fb.append(el('b', {}, Z.picked === 0 ? t('zRight') : t('zWrong', { a: tr(q.o[0]) })), ' ' + tr(q.w));
        return [
            el('div', { className: 'qtop' }, [el('span', {}, t('zQ', { n: Z.i + 1, t: set.length })), el('span', {}, tr(TOPICS[q.t]))]),
            marksRow(set.length), el('h3', {}, tr(q.q)), q.c ? el('pre', {}, q.c) : null,
            el('div', { className: 'opts' }, opts), fb,
            el('div', { className: 'row qnav' }, [
                done ? el('button', { type: 'button', className: 'btn', id: 'nextQ', onclick: next }, t(Z.i + 1 < set.length ? 'zNext' : 'zSee')) : null,
                el('button', { type: 'button', className: 'plain', onclick: function () { Z.level = null; quiz(true) } }, t('zQuit'))])
        ].filter(Boolean);
    }
    function answer(k) {
        Z.picked = k; Z.marks[Z.i] = k === 0 ? 1 : 0; quiz();
        $('nextQ').focus({ preventScroll: true });
        $('nextQ').scrollIntoView({ block: 'nearest' });
    }
    function next() { Z.i++; Z.picked = null; Z.order = shuffle(4); quiz(true) }
    function vResult() {
        var set = QUIZ[Z.level], s = Z.marks.reduce(function (a, b) { return a + b }, 0), n = set.length;
        var L = Z.level === 'ol' ? 'O/L' : 'A/L', weak = [], strong = [];
        set.forEach(function (q, i) { if (!Z.marks[i] && weak.indexOf(q.t) < 0) weak.push(q.t) });
        set.forEach(function (q) { if (weak.indexOf(q.t) < 0 && strong.indexOf(q.t) < 0) strong.push(q.t) });
        var names = function (a) { return a.map(function (k) { return tr(TOPICS[k]) }) };
        var list = function (title, a, cls) { return a.length ? el('div', { className: cls }, [el('h4', {}, t(title)), el('ul', {}, names(a).map(function (x) { return el('li', {}, x) }))]) : null };
        var msg = [t('zMsg', { s: s, t: n, l: L }), weak.length ? t('zMsgWeak', { w: names(weak).join(', ') }) : '', t('zMsgEnd')].filter(Boolean).join(' ');
        var friend = t('zFriend', { s: s, t: n, l: L });
        var url = location.protocol === 'file:' ? '' : location.origin + location.pathname + (lang === 'si' ? '?lang=si' : '') + '#quiz';
        return [
            el('div', { className: 'qtop' }, el('span', {}, L + ' ICT')),
            el('h3', { className: 'score' }, t('zScore', { s: s, t: n })),
            marksRow(n), el('p', { className: 'sr' }, t('zBits', { b: Z.marks.join('') })),
            el('p', {}, t(s >= 8 ? 'zHi' : s >= 5 ? 'zMid' : 'zLo')),
            el('div', { className: 'topics' }, [list('zWeak', weak, 'weak'), list('zStrong', strong, 'strong')]),
            el('a', { className: 'btn', id: 'sendRes', href: wa(msg), target: '_blank', rel: 'noopener' }, t('zSend')),
            el('p', { className: 'note' }, t('zSendP')),
            el('div', { className: 'row qnav' }, [
                el('a', { className: 'plain', href: 'https://wa.me/?text=' + encodeURIComponent((friend + ' ' + url).trim()), target: '_blank', rel: 'noopener' }, t('zShare')),
                el('button', { type: 'button', className: 'plain', onclick: function () { startQuiz(Z.level) } }, t('zAgain')),
                el('button', { type: 'button', className: 'plain', onclick: function () { Z.level = null; quiz(true) } }, t('zQuit'))])
        ];
    }

    /* ---------- Syllabus by grade ---------- */
    var grade = '10';
    function syllabus() {
        var S = window.SYLLABUS;
        $('flt').replaceChildren.apply($('flt'), Object.keys(S).map(function (g) {
            return el('button', { type: 'button', 'aria-pressed': g === grade, onclick: function () {
                grade = g; syllabus(); $('flt').querySelector('[aria-pressed="true"]').focus();
            } }, t('grade', { n: g }));
        }));
        $('sNote').textContent = tr(S[grade].note);
        $('toc').replaceChildren.apply($('toc'), S[grade].units.map(function (u) {
            return el('li', {}, [el('i', {}, String(u[0])), el('b', {}, tr(u[1])), el('span', {}, tr(u[2]))]);
        }));
    }

    /* ---------- Menu, theme, language ---------- */
    function menu(open) {
        document.body.classList.toggle('open', open);
        $('menuBtn').setAttribute('aria-expanded', open); $('menuBtn').setAttribute('aria-label', t(open ? 'close' : 'menu'));
    }
    $('menuBtn').onclick = function () { menu(!document.body.classList.contains('open')) };
    $('nav').onclick = function (e) { if (e.target.tagName === 'A') menu(false) };
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('open')) { menu(false); $('menuBtn').focus() } });
    document.addEventListener('click', function (e) { if (!e.target.closest('.head')) menu(false) });

    $('themeBtn').onclick = function () {
        var cur = document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        var nx = cur === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', nx); store('pi-theme', nx);
    };

    var fixed = all('[data-i18n]').map(function (e) { return { e: e, k: e.getAttribute('data-i18n'), en: e.textContent } });
    var titleEn = document.title;
    function applyLang(l) {
        lang = l; document.documentElement.lang = l;
        fixed.forEach(function (f) { f.e.textContent = l === 'si' ? SI[f.k] : f.en });
        document.title = l === 'si' ? SI.title : titleEn;
        $('langBtn').textContent = l === 'si' ? 'English' : 'සිංහල'; $('langBtn').lang = l === 'si' ? 'en' : 'si';
        if (timer) stopCh(); else { $('chal').hidden = true; chText() }
        menu(document.body.classList.contains('open'));
        renderConfig(); links(); gdraw(); quiz(); syllabus();
    }
    $('langBtn').onclick = function () { var l = lang === 'si' ? 'en' : 'si'; $('selMed').value = l; applyLang(l); store('pi-lang', l) };

    /* Hide the WhatsApp bar while the quiz or the join section is on screen */
    if ('IntersectionObserver' in window) {
        var seen = {}, io = new IntersectionObserver(function (es) {
            es.forEach(function (e) { seen[e.target.id] = e.isIntersecting });
            $('sticky').classList.toggle('away', !!(seen.qcard || seen.join));
        });
        io.observe($('qcard')); io.observe($('join'));
    }

    var asked = (location.search.match(/[?&]lang=(si|en)/) || [])[1];
    var first = !C.showSinhala ? 'en' : asked || (load('pi-lang') === 'si' ? 'si' : 'en');
    $('langBtn').hidden = !C.showSinhala;
    $('selMed').value = first;
    draw(); applyLang(first);
})();
