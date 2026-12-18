/* المهندس مدحت زيدان — سكربت الموقع
   بدون أي مكتبة خارجية · كل حاجة أوفلاين */
(function () {
  "use strict";

  /* أي تحديث أو رجوع للصفحة يبدأ من أولها */
  function jumpTop() {
    var de = document.documentElement;
    var prev = de.style.scrollBehavior;
    de.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    de.style.scrollBehavior = prev;
  }
  if (location.hash) {
    try { history.replaceState(null, "", location.pathname + location.search); } catch (err) {}
  }
  jumpTop();
  window.addEventListener("load", function () {
    jumpTop();
    requestAnimationFrame(jumpTop);
    setTimeout(jumpTop, 80);
    setTimeout(jumpTop, 250);
  });
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) { jumpTop(); }
  });

  var root = document.documentElement;
  var header = document.querySelector(".site-header");

  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  /* ارتفاع الهيدر ثابت من الـCSS (--header-h) — مفيش قياس بالجافاسكربت عشان ما يكبرش لو القايمة مفتوحة وقت الـresize */

  /* ---------- بناء المعرض وأزواج قبل/بعد من assets/data.js ---------- */
  var ARROW_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>';
  var KNOB_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l-5 6 5 6M15 6l5 6-5 6"/></svg>';

  function renderGallery() {
    var box = document.getElementById("gallery");
    if (!box || !window.GALLERY) return;
    GALLERY.forEach(function (it) {
      var card = document.createElement("button");
      card.className = "card";
      card.type = "button";
      card.setAttribute("data-cat", it.cat || "");
      card.setAttribute("data-reveal", "");

      var media = document.createElement("span");
      media.className = "card-media";
      var img = document.createElement("img");
      img.src = it.src;
      img.alt = it.alt || it.title || "";
      img.loading = "lazy";
      img.decoding = "async";
      if (it.w) img.width = it.w;
      if (it.h) img.height = it.h;
      if (it.pos) img.style.objectPosition = it.pos;
      media.appendChild(img);

      var body = document.createElement("span");
      body.className = "card-body";
      var txt = document.createElement("span");
      var cat = document.createElement("span");
      cat.className = "card-cat";
      cat.textContent = it.label || it.cat || "";
      var title = document.createElement("span");
      title.className = "card-title";
      title.textContent = it.title || "";
      txt.appendChild(cat);
      txt.appendChild(title);
      var arrow = document.createElement("span");
      arrow.className = "card-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.innerHTML = ARROW_SVG;
      body.appendChild(txt);
      body.appendChild(arrow);

      card.appendChild(media);
      card.appendChild(body);
      box.appendChild(card);
    });
  }

  function renderPairs() {
    var rail = document.getElementById("cmpRail");
    if (!rail || !window.PAIRS) return;
    PAIRS.forEach(function (p) {
      var card = document.createElement("article");
      card.className = "cmp-card";

      var fig = document.createElement("figure");
      fig.className = "cmp";
      if (p.ar) fig.style.setProperty("--ar", String(p.ar));

      var after = document.createElement("img");
      after.className = "cmp-after";
      after.src = p.after;
      after.alt = "المكان بعد التنفيذ";
      after.loading = "lazy";

      var before = document.createElement("img");
      before.className = "cmp-before";
      before.src = p.before;
      before.alt = "المكان قبل التنفيذ";
      before.loading = "lazy";

      var tagBefore = document.createElement("span");
      tagBefore.className = "cmp-tag cmp-tag--before";
      tagBefore.textContent = "قبل";
      var tagAfter = document.createElement("span");
      tagAfter.className = "cmp-tag cmp-tag--after";
      tagAfter.textContent = "بعد";
      var line = document.createElement("span");
      line.className = "cmp-line";
      line.setAttribute("aria-hidden", "true");
      var range = document.createElement("input");
      range.type = "range";
      range.className = "cmp-range";
      range.min = 0;
      range.max = 100;
      range.value = 50;
      range.step = 0.5;
      range.setAttribute("aria-label", "اسحب للمقارنة بين قبل وبعد");
      var knob = document.createElement("span");
      knob.className = "cmp-knob";
      knob.setAttribute("aria-hidden", "true");
      knob.innerHTML = KNOB_SVG;

      var hit = document.createElement("span");
      hit.className = "cmp-hit";
      hit.setAttribute("aria-hidden", "true");

      /* الخط والمقبض ومنطقة السحب في طبقة واحدة بتتحرك بـtransform بس،
         فما فيهاش layout ومعاها القص في نفس الفريم */
      var track = document.createElement("span");
      track.className = "cmp-track";
      track.setAttribute("aria-hidden", "true");
      track.appendChild(line);
      track.appendChild(knob);
      track.appendChild(hit);

      fig.appendChild(after);
      fig.appendChild(before);
      fig.appendChild(tagBefore);
      fig.appendChild(tagAfter);
      fig.appendChild(track);
      fig.appendChild(range);
      card.appendChild(fig);

      if (p.note) {
        var cap = document.createElement("p");
        cap.className = "cmp-cap";
        cap.textContent = p.note;
        card.appendChild(cap);
      }
      rail.appendChild(card);
    });
  }

  renderGallery();
  renderPairs();

  /* ---------- قائمة الموبايل ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    var menuOpen = false;
    var closeTimer = 0;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function setMenu(open, instant) {
      menuOpen = open;
      window.clearTimeout(closeTimer);
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
      if (open) {
        nav.classList.remove("is-closing");
        nav.classList.add("is-open");
      } else if (!instant && !reduceMotion.matches && nav.classList.contains("is-open")) {
        nav.classList.add("is-closing");
        closeTimer = window.setTimeout(function () {
          nav.classList.remove("is-open", "is-closing");
        }, 120);
      } else {
        nav.classList.remove("is-open", "is-closing");
      }
    }

    toggle.addEventListener("click", function () { setMenu(!menuOpen); });
    // نقفل القائمة أول ما نختار قسم
    Array.prototype.forEach.call(nav.querySelectorAll("a"), function (a) {
      a.addEventListener("click", function () { setMenu(false, true); });
    });
    // Escape يقفلها، والضغط برا القائمة كمان
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuOpen) { setMenu(false); toggle.focus(); }
    });
    document.addEventListener("pointerdown", function (e) {
      if (!menuOpen) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      setMenu(false);
    });
  }

  /* ---------- ظهور تدريجي ---------- */
  var revealItems = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealItems.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- سكشن الكروت المتراكمة: كل كارت جديد يدفّ اللي قبله لورا ---------- */
  var stackItems = Array.prototype.slice.call(document.querySelectorAll(".stack-item"));
  var stackCards = stackItems.map(function (el) { return el.querySelector(".stack-card"); });
  var mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var stackMotion = mqMotion;
  var stackTicking = false;

  function updateStack() {
    var n = stackItems.length;
    if (!n) return;
    var vh = window.innerHeight || 800;
    var span = vh * 0.55;
    var arrive = [];
    for (var i = 0; i < n; i++) {
      var top = stackItems[i].getBoundingClientRect().top;
      var stickyTop = parseFloat(window.getComputedStyle(stackItems[i]).top) || 0;
      arrive.push(i === 0 ? 0 : clamp01(1 - (top - stickyTop) / span));
    }
    for (var k = 0; k < n; k++) {
      var sum = 0;
      for (var j = k + 1; j < n; j++) sum += arrive[j];
      var card = stackCards[k];
      if (stackMotion.matches) { card.style.removeProperty("--s"); card.style.removeProperty("--dim"); continue; }
      card.style.setProperty("--s", (1 - 0.045 * sum).toFixed(4));
      card.style.setProperty("--dim", Math.min(0.55, 0.15 * sum).toFixed(3));
    }
  }

  function onStackScroll() {
    if (stackTicking) return;
    stackTicking = true;
    window.requestAnimationFrame(function () { stackTicking = false; updateStack(); });
  }

  if (stackItems.length) {
    updateStack();
    window.addEventListener("scroll", onStackScroll, { passive: true });
    window.addEventListener("resize", onStackScroll);
    window.addEventListener("load", updateStack);
  }

  /* ---------- "شلون نشتغل": خطوة مع كل سكرول ---------- */
  var howSec = document.getElementById("how");
  var howWrap = howSec ? howSec.querySelector(".wrap") : null;
  var stepCards = howSec ? Array.prototype.slice.call(howSec.querySelectorAll(".step")) : [];
  var STEPS_AT = [0.08, 0.38, 0.68];
  var stepsOn = false;
  var stepsTicking = false;
  /* على التلفون (٦٨٠ وأقل) الكرت يمشي مع الصفحة عادي، بدون تثبيت */
  var stepsWide = window.matchMedia("(min-width: 681px)");

  function stepsSupported() {
    var sticky = !!(window.CSS && window.CSS.supports && window.CSS.supports("position", "sticky"));
    return sticky && !mqMotion.matches && stepsWide.matches;
  }

  function paintSteps(p) {
    for (var i = 0; i < stepCards.length; i++) {
      var at = STEPS_AT[i] === undefined ? 1 : STEPS_AT[i];
      stepCards[i].classList.toggle("is-on", p >= at);
    }
  }

  function updateSteps() {
    if (!stepsOn || !howSec || !howWrap) return;
    var dist = howSec.offsetHeight - howWrap.offsetHeight;
    if (dist <= 0) return;
    paintSteps(clamp01(-howSec.getBoundingClientRect().top / dist));
  }

  function setStepsMode() {
    if (!howSec) return;
    stepsOn = stepsSupported();
    root.classList.toggle("steps-scroll", stepsOn);
    if (stepsOn) {
      updateSteps();
    } else {
      stepCards.forEach(function (el) { el.classList.remove("is-on"); });
    }
  }

  function onStepsScroll() {
    if (!stepsOn || stepsTicking) return;
    stepsTicking = true;
    window.requestAnimationFrame(function () {
      stepsTicking = false;
      updateSteps();
    });
  }

  if (howSec && howWrap && stepCards.length) {
    setStepsMode();
    window.addEventListener("scroll", onStepsScroll, { passive: true });
    window.addEventListener("resize", setStepsMode);
    window.addEventListener("load", setStepsMode);
    if (mqMotion.addEventListener) mqMotion.addEventListener("change", setStepsMode);
    if (stepsWide.addEventListener) stepsWide.addEventListener("change", setStepsMode);
  }

  /* ---------- إعدادات سريعة ---------- */
  // رقم واتساب بصيغة دولية بدون + (مثال: 9655xxxxxxx). ده رقم مؤقت لحد ما يتبعت الرقم الصح.
  var WHATSAPP = "96596994678";
  // رقم الهاتف للعرض. لو فاضي، سطر "تواصل هاتفي" بيختفي.
  var PHONE = "+96555205979";

  var waLinks = ["waFloat", "waSide"];
  waLinks.forEach(function (id) {
    var el = document.getElementById(id);
    if (el && WHATSAPP) el.setAttribute("href", "https://wa.me/" + WHATSAPP);
  });
  // ينسّق أي رقم دولي للعرض: 96596994678 ← +965 9699 4678
  function fmtPhone(v) {
    var d = String(v || "").replace(/\D/g, "");
    if (d.length < 8) return "";
    var local = d.slice(-8);
    var cc = d.slice(0, d.length - 8);
    return (cc ? "+" + cc + " " : "") + local.slice(0, 4) + " " + local.slice(4);
  }
  var waSideEl = document.getElementById("waSide");
  if (waSideEl && WHATSAPP) waSideEl.setAttribute("aria-label", "واتساب " + fmtPhone(WHATSAPP));
  var phoneBtn = document.getElementById("phoneBtn");
  if (phoneBtn) {
    if (PHONE) {
      phoneBtn.setAttribute("href", "tel:" + PHONE);
      phoneBtn.setAttribute("aria-label", "اتصال " + fmtPhone(PHONE));
      phoneBtn.hidden = false;
    } else {
      phoneBtn.hidden = true;
    }
  }

  /* ---------- تمييز القسم الحالي في القائمة ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a[href^='#']"));
  var sectionIds = navLinks.map(function (a) { return a.getAttribute("href").slice(1); });
  var sections = sectionIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- معرض الشغل: الفلتر ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip[data-filter]"));
  var gallery = document.getElementById("gallery");
  var cards = gallery ? Array.prototype.slice.call(gallery.querySelectorAll("[data-cat]")) : [];
  function applyFilter(cat) {
    chips.forEach(function (c) { c.classList.toggle("is-active", c.getAttribute("data-filter") === cat); });
    cards.forEach(function (c) { c.classList.toggle("is-hidden", cat !== "all" && c.getAttribute("data-cat") !== cat); });
  }
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () { applyFilter(chip.getAttribute("data-filter")); });
  });
  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      var cat = card.getAttribute("data-cat");
      if (!cat) return;
      applyFilter(cat);
      var bar = document.getElementById("filters");
      if (bar) {
        var y = bar.getBoundingClientRect().top + window.pageYOffset - 110;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    });
  });

  /* ---------- قبل/بعد: سحب المقارنة ----------
     السحب شغال من "شريط المسك" اللي على الخط بس (76 بكسل حوالين الخط)،
     مش من أي مكان في الصورة. كده الضغط على الصورة أو على سهم الكاروسيل
     ما بيحركش الخط، والضغط على الخط ما بيحركش الكاروسيل. */
  /* لو الصفحة اتسكرولت أو المقاس اتغيّر، المقاس المحفوظ بيتلغى ويتقاس تاني عند أول حركة */
  var cmpRectsInvalidate = [];
  function invalidateCmpRects() {
    for (var i = 0; i < cmpRectsInvalidate.length; i++) cmpRectsInvalidate[i]();
  }
  window.addEventListener("scroll", invalidateCmpRects, { passive: true });
  window.addEventListener("resize", invalidateCmpRects);

  Array.prototype.forEach.call(document.querySelectorAll(".cmp"), function (cmp) {
    var range = cmp.querySelector(".cmp-range");
    var p = 50;
    var dragId = null, started = false;
    var sx = 0, sy = 0, st = 0;
    var rect = null;      /* مقاس الصورة: ينقاس مرة عند بداية السحب، مش مع كل حركة */
    var pending = null;   /* آخر موضع جاي من الصبع، بنرسمه مرة واحدة بس في الفريم */
    var rafId = 0;

    /* الرسم كله في مكان واحد: --p للقص و--pn لحركة المقبض والخط،
       والاتنين على نفس العنصر في نفس الفريم، فالقص والمقبض ما يتفرّقوش أبدًا. */
    function paint(v) {
      if (v < 0) v = 0; else if (v > 100) v = 100;
      p = v;
      cmp.style.setProperty("--p", v.toFixed(2) + "%");
      cmp.style.setProperty("--pn", v.toFixed(2));
      if (range) {
        var rv = parseFloat(range.value);
        if (!(Math.abs(rv - p) < 0.5)) range.value = p;
      }
    }
    function flush() {
      rafId = 0;
      if (pending === null) return;
      var v = pending;
      pending = null;
      paint(v);
    }
    /* كل حركة بتتسجّل كأحدث قيمة، والرسم بيحصل مرة واحدة قبل رسم الفريم —
       كذا لو الصبع بعت ٣ حركات في فريم واحد بنرسم الأخيرة بس، والفليك السريع ما يتأخرش */
    function set(v) {
      if (!(v === v)) return;
      pending = v;
      if (!rafId) rafId = window.requestAnimationFrame(flush);
    }
    function measure() { rect = cmp.getBoundingClientRect(); }
    function at(clientX) {
      if (!rect || !rect.width) measure();
      if (!rect || !rect.width) return p;
      return ((clientX - rect.left) / rect.width) * 100;
    }
    function begin() { measure(); cmp.classList.add("is-dragging"); }
    function finish() { cmp.classList.remove("is-dragging"); }
    cmpRectsInvalidate.push(function () { rect = null; });

    /* الضغط في أي مكان على الصورة: الخط ينط للمكان، والسحب يكمّل من هناك.
       على الموبايل: التمرير العمودي يظل شغال، والحركة الأفقية هي اللي تحرك الخط. */
    cmp.addEventListener("pointerdown", function (e) {
      if (e.button) return;
      if (e.pointerType === "touch") return;   /* اللمس له مساره الخاص تحت */
      dragId = e.pointerId;
      started = true;
      sx = e.clientX; sy = e.clientY; st = Date.now();
      begin();
      set(at(e.clientX));
      try { cmp.setPointerCapture(dragId); } catch (err) {}
      e.preventDefault();   /* عشان المتصفح ما يبدأ سحب الصورة نفسه */
    });
    /* منع سحب الصورة الافتراضي (كان بيلغي السحب ويحرك الكاروسيل) */
    cmp.addEventListener("dragstart", function (e) { e.preventDefault(); });

    cmp.addEventListener("pointermove", function (e) {
      if (dragId === null || e.pointerId !== dragId) return;
      set(at(e.clientX));
    });

    function endDrag(e) {
      if (dragId === null) return;
      /* ضغطة سريعة بدون سحب = ينط للمكان على طول */
      if (e.type === "pointerup" && Date.now() - st < 600 &&
          Math.abs(e.clientX - sx) < 8 && Math.abs(e.clientY - sy) < 8) {
        set(at(e.clientX));
      }
      try { cmp.releasePointerCapture(dragId); } catch (err) {}
      dragId = null;
      started = false;
      finish();
    }
    cmp.addEventListener("pointerup", endDrag);
    cmp.addEventListener("pointercancel", endDrag);

    /* ---------- مسار اللمس (أندرويد/آيفون) ----------
       ما نلمسش التمرير العمودي: لو الحركة عمودية نسيب الصفحة تتسكرول.
       ولو أفقية نقفل الحركة على الخط ونحرّكه مع الصبع. */
    var tStartX = 0, tStartY = 0, tStartT = 0, tLock = null;
    cmp.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) { tLock = "vertical"; return; }
      var t = e.touches[0];
      tStartX = t.clientX; tStartY = t.clientY; tStartT = Date.now(); tLock = null;
      measure();   /* مرة واحدة قبل ما الصبع يتحرك، عشان ما نقراش المقاس في كل حركة */
    }, { passive: true });
    cmp.addEventListener("touchmove", function (e) {
      if (tLock === "vertical" || e.touches.length !== 1) return;
      var t = e.touches[0];
      var dx = t.clientX - tStartX, dy = t.clientY - tStartY;
      if (tLock === null) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        tLock = (Math.abs(dx) > Math.abs(dy)) ? "horizontal" : "vertical";
        if (tLock === "horizontal") begin();
      }
      if (tLock !== "horizontal") return;
      if (e.cancelable) e.preventDefault();
      set(at(t.clientX));
    }, { passive: false });
    cmp.addEventListener("touchend", function (e) {
      /* دوسة سريعة بدون سحب = الخط ينط للمكان */
      if (tLock === null && Date.now() - tStartT < 600) {
        var t = e.changedTouches[0];
        if (t && Math.abs(t.clientX - tStartX) < 8 && Math.abs(t.clientY - tStartY) < 8) set(at(t.clientX));
      }
      tLock = null;
      finish();
    }, { passive: true });
    cmp.addEventListener("touchcancel", function () { tLock = null; finish(); }, { passive: true });

    /* كيبورد */
    if (range) range.addEventListener("input", function () { set(parseFloat(range.value) || 0); });

    paint(50);
  });

  var rail = document.getElementById("cmpRail");
  if (rail) {
    if (rail.querySelectorAll(".cmp-card").length < 2) {
      rail.classList.add("is-single");
      var rw = rail.closest(".rail-wrap");
      if (rw) rw.classList.add("is-single");
    }
    var railPaused = false, railResume = 0;
    var slow = window.matchMedia("(prefers-reduced-motion: reduce)");
    var narrow = window.matchMedia("(max-width: 680px)"); /* على التلفون الكارت واحد بالعرض، فما فيه داعي للمشي التلقائي */
    var RAIL_SPEED = 0.6;    // بكسل في الفريم
    var RAIL_FORWARD = true; // true = الكروت بتمشي من اليمين للشمال وتلف. false = العكس.

    function railGap() {
      var cs = window.getComputedStyle(rail);
      var g = parseFloat(cs.columnGap || cs.gap || "0");
      return isNaN(g) ? 0 : g;
    }
    var cmpList = Array.prototype.slice.call(rail.querySelectorAll(".cmp"));
    // نخفي مقبض المقارنة أول ما يقرب من طرف الكاروسيل عشان مايظهرش كأنه سهم زيادة
    function markEdgeKnobs() {
      var rr = rail.getBoundingClientRect();
      for (var i = 0; i < cmpList.length; i++) {
        var knob = cmpList[i].querySelector(".cmp-knob");
        if (!knob) continue;
        var kr = knob.getBoundingClientRect();
        // المقبض يختفي إذا قرب من طرف الكاروسيل، عشان ما يطلع نص دايرة جنب السهم
        var out = (kr.left < rr.left + 3) || (kr.right > rr.right - 3);
        cmpList[i].classList.toggle("is-edge", out);
      }
    }

    function railStep() {
      if (!railPaused && !slow.matches && !narrow.matches && rail.scrollWidth > rail.clientWidth + 4) {
        var card = RAIL_FORWARD ? rail.firstElementChild : rail.lastElementChild;
        if (card) {
          var w = card.getBoundingClientRect().width + railGap();
          if (w > 0) {
            if (RAIL_FORWARD) {
              rail.scrollLeft += RAIL_SPEED;
              if (rail.scrollLeft >= w) {
                rail.appendChild(card);
                rail.scrollLeft -= w;
              }
            } else {
              rail.scrollLeft -= RAIL_SPEED;
              if (rail.scrollLeft <= 0) {
                rail.insertBefore(card, rail.firstElementChild);
                rail.scrollLeft += w;
              }
            }
          }
        }
      }
      markEdgeKnobs();
      window.requestAnimationFrame(railStep);
    }
    window.requestAnimationFrame(railStep);

    function pause() { railPaused = true; window.clearTimeout(railResume); }
    function resume() { window.clearTimeout(railResume); railPaused = false; }
    // يوقف بس وهو ضاغط (ماوس أو صبع). مجرد المرور فوقه ما يوقفه.
    // نسمع على المستند في مرحلة الالتقاط عشان الضغط على مقبض المقارنة كمان يوقف الكاروسيل.
    function pressStart(e) {
      var t = e.target;
      if (t && rail.contains(t)) pause();
    }
    window.addEventListener("pointerdown", pressStart, true);
    window.addEventListener("touchstart", pressStart, { capture: true, passive: true });
    rail.addEventListener("focusin", pause);
    window.addEventListener("pointerup", resume);
    window.addEventListener("pointercancel", resume);
    window.addEventListener("touchend", resume);
    window.addEventListener("touchcancel", resume);
    window.addEventListener("blur", resume);
    rail.addEventListener("focusout", resume);

    Array.prototype.forEach.call(document.querySelectorAll(".rail-btn"), function (btn) {
      btn.addEventListener("click", function () {
        pause();
        var card = rail.querySelector(".cmp-card");
        var w = card ? card.getBoundingClientRect().width + railGap() : 360;
        var dir = parseInt(btn.getAttribute("data-dir"), 10) || 1;
        rail.scrollBy({ left: w * dir, behavior: "smooth" });
        // نوقف الحركة التلقائية مدة كافية لسحب الكارت، وبعدها ترجع
        window.clearTimeout(railResume);
        railResume = window.setTimeout(resume, 900);
      });
    });

    /* على التلفون: ارتفاع الشريط = ارتفاع الكارت الظاهر، عشان الفراغ فوق وتحت يبقى مضبوط */
    var railFitTimer = 0;
    function railFit() {
      if (!narrow.matches) { rail.style.height = ""; return; }
      var cards = rail.querySelectorAll(".cmp-card");
      if (!cards.length) { rail.style.height = ""; return; }
      var cs = window.getComputedStyle(rail);
      var padStart = parseFloat(cs.paddingLeft) || 0;
      var padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
      var edge = rail.getBoundingClientRect().left + padStart;
      var best = 0, bestD = Infinity;
      for (var i = 0; i < cards.length; i++) {
        var r = cards[i].getBoundingClientRect();
        var d = Math.abs(r.left - edge);
        if (d < bestD) { bestD = d; best = r.height; }
      }
      if (best > 0) rail.style.height = Math.round(best + padY) + "px";
    }
    function railFitSoon() {
      window.clearTimeout(railFitTimer);
      railFitTimer = window.setTimeout(railFit, 140);
    }
    rail.addEventListener("scroll", railFitSoon, { passive: true });
    window.addEventListener("resize", railFitSoon);
    if (narrow.addEventListener) narrow.addEventListener("change", railFitSoon);
    window.addEventListener("load", railFit);
    railFit();
  }

})();
