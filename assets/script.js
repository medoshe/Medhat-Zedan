/* المهندس مدحت زيدان — سكربت الموقع
   بدون أي مكتبة خارجية · كل حاجة أوفلاين */
(function () {
  "use strict";

  var root = document.documentElement;
  var header = document.querySelector(".site-header");

  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function setHeaderHeight() {
    if (header) root.style.setProperty("--header-h", header.offsetHeight + "px");
  }
  setHeaderHeight();
  window.addEventListener("resize", setHeaderHeight);
  window.addEventListener("load", setHeaderHeight);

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

      fig.appendChild(after);
      fig.appendChild(before);
      fig.appendChild(tagBefore);
      fig.appendChild(tagAfter);
      fig.appendChild(line);
      fig.appendChild(range);
      fig.appendChild(knob);
      fig.appendChild(hit);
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

  /* ---------- سكشن الشلال: سكرول ثابت + ميّة بتنزل ---------- */
  var fall = document.querySelector(".fall");
  var fallSticky = document.querySelector(".fall-sticky");
  var streams = document.getElementById("streams");
  var waterBase = document.getElementById("waterBase");
  var STREAMS = [];
  var bw0 = document.getElementById("bw0");
  var bwA = document.getElementById("bwA");
  var bwB = document.getElementById("bwB");
  var bwC = document.getElementById("bwC");
  var ripples = document.getElementById("ripples");
  var steps = Array.prototype.slice.call(document.querySelectorAll("[data-step]"));
  var mqWide = window.matchMedia("(min-width: 981px)");
  var mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var fallOn = false;
  var fallTicking = false;

  function fallSupported() {
    var sticky = !!(window.CSS && window.CSS.supports && window.CSS.supports("position", "sticky"));
    return sticky && mqWide.matches && !mqMotion.matches;
  }

  // خيوط الميّة: كل خيط بيطول بمعدل مختلف فيبان النزول طبيعي مش خط مستقيم
  function buildStreams() {
    if (!streams || STREAMS.length) return;
    var NS = "http://www.w3.org/2000/svg";
    for (var i = 0; i < 26; i++) {
      var r = document.createElementNS(NS, "rect");
      r.setAttribute("x", (145 + i * 6.95).toFixed(2));
      r.setAttribute("y", "-420");
      r.setAttribute("width", "10.2");
      r.setAttribute("height", "420");
      r.setAttribute("rx", "1.2");
      r.setAttribute("fill", "url(#edgeFade)");
      streams.appendChild(r);
      var off = Math.abs(i - 12.5) / 12.5;
      var wave = 0.5 + 0.5 * Math.sin(i * 0.45 + 0.4);
      var micro = (((i * 53) % 7) / 6 - 0.5) * 0.12;
      var jitter = 0.80 + 0.34 * wave + micro;
      STREAMS.push({ el: r, delay: 0.09 * off + 0.05 * micro, jitter: jitter });
    }
  }

  var WATER_TOP = 258;
  var WATER_BOTTOM = 468;
  var WATER_SPAN = WATER_BOTTOM - WATER_TOP;

  var fallPhoto = document.querySelector(".fall-photo");

  function paintWater(p) {
    if (fallPhoto) fallPhoto.style.setProperty("--w", p.toFixed(3));
    // حافة الميّة بتنزل من فوق لتحت، وبعدها الحوض بيتعبى
    var reach = WATER_SPAN + 90;
    if (STREAMS.length && fallOn) {
      if (streams) streams.setAttribute("display", "inline");
      if (waterBase) waterBase.setAttribute("display", "none");
      for (var i = 0; i < STREAMS.length; i++) {
        var st = STREAMS[i];
        var prog = clamp01((p - st.delay) / (1 - st.delay));
        var len = prog * reach * st.jitter;
        st.el.setAttribute("transform", "translate(0," + (WATER_TOP + len).toFixed(1) + ")");
      }
    }

    var q = clamp01((p - 0.62) / 0.38);
    var k = 0.16 + 0.84 * q;
    if (bw0) { bw0.setAttribute("rx", (176 * k).toFixed(1)); bw0.setAttribute("ry", (16 * k).toFixed(2)); }
    if (bwA) { bwA.setAttribute("rx", (168 * k).toFixed(1)); bwA.setAttribute("ry", (15 * k).toFixed(2)); }
    if (bwB) { bwB.setAttribute("rx", (136 * k).toFixed(1)); bwB.setAttribute("ry", (9 * k).toFixed(2)); }
    if (bwC) { bwC.setAttribute("rx", (66 * k).toFixed(1)); bwC.setAttribute("ry", (7 * k).toFixed(2)); bwC.setAttribute("opacity", (0.18 * k).toFixed(3)); }
    if (ripples) ripples.setAttribute("opacity", (0.65 * clamp01((q - 0.45) / 0.55)).toFixed(3));
  }

  function resetFall() {
    if (streams) streams.setAttribute("display", "none");
    if (waterBase) waterBase.removeAttribute("display");
    paintWater(1);
    steps.forEach(function (el) { el.style.opacity = ""; el.style.transform = ""; });
  }

  function updateFall() {
    if (!fallOn || !fall || !fallSticky) return;
    var dist = fall.offsetHeight - fallSticky.offsetHeight;
    if (dist <= 0) return;
    var p = clamp01(-fall.getBoundingClientRect().top / dist);
    paintWater(p);
    for (var i = 0; i < steps.length; i++) {
      var el = steps[i];
      var at = parseFloat(el.getAttribute("data-at") || "0");
      var local = clamp01((p - at) / 0.16);
      el.style.opacity = local.toFixed(3);
      el.style.transform = "translate3d(0," + ((1 - local) * 22).toFixed(1) + "px,0)";
    }
  }

  function setFallMode() {
    if (!fall) return;
    setHeaderHeight();
    fallOn = fallSupported();
    root.classList.toggle("fall-scroll", fallOn);
    if (fallOn) { updateFall(); } else { resetFall(); }
  }

  function onFallScroll() {
    if (!fallOn || fallTicking) return;
    fallTicking = true;
    window.requestAnimationFrame(function () {
      fallTicking = false;
      updateFall();
    });
  }

  buildStreams();
  if (fall) {
    setFallMode();
    window.addEventListener("scroll", onFallScroll, { passive: true });
    window.addEventListener("resize", setFallMode);
    window.addEventListener("load", setFallMode);
    if (mqWide.addEventListener) {
      mqWide.addEventListener("change", setFallMode);
      mqMotion.addEventListener("change", setFallMode);
    }
  }


  /* ---------- "شلون نشتغل": خطوة مع كل سكرول ---------- */
  var howSec = document.getElementById("how");
  var howWrap = howSec ? howSec.querySelector(".wrap") : null;
  var stepCards = howSec ? Array.prototype.slice.call(howSec.querySelectorAll(".step")) : [];
  var STEPS_AT = [0.08, 0.38, 0.68];
  var stepsOn = false;
  var stepsTicking = false;

  function stepsSupported() {
    var sticky = !!(window.CSS && window.CSS.supports && window.CSS.supports("position", "sticky"));
    return sticky && !mqMotion.matches;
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
  var waNum = document.getElementById("waNum");
  if (waNum && WHATSAPP) waNum.textContent = fmtPhone(WHATSAPP);
  var phoneRow = document.getElementById("phoneRow");
  if (phoneRow) {
    if (PHONE) {
      phoneRow.setAttribute("href", "tel:" + PHONE);
      phoneRow.hidden = false;
      // يظهر محلي بدون رمز الدولة: 5520 5979
      var phoneNum = document.getElementById("phoneNum");
      if (phoneNum) phoneNum.textContent = fmtPhone(PHONE);
    } else {
      phoneRow.hidden = true;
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
  Array.prototype.forEach.call(document.querySelectorAll(".cmp"), function (cmp) {
    var range = cmp.querySelector(".cmp-range");
    var p = 50;
    var dragId = null, started = false, touchMode = false;
    var sx = 0, sy = 0, st = 0;

    function set(v) {
      if (!(v === v)) return;
      if (v < 0) v = 0; else if (v > 100) v = 100;
      p = v;
      cmp.style.setProperty("--p", p.toFixed(2) + "%");
      if (range) {
        var rv = parseFloat(range.value);
        if (!(Math.abs(rv - p) < 0.5)) range.value = p;
      }
    }
    function at(clientX) {
      var r = cmp.getBoundingClientRect();
      if (!r.width) return p;
      return ((clientX - r.left) / r.width) * 100;
    }

    /* الضغط في أي مكان على الصورة: الخط ينط للمكان، والسحب يكمّل من هناك.
       على الموبايل: التمرير العمودي يظل شغال، والحركة الأفقية هي اللي تحرك الخط. */
    cmp.addEventListener("pointerdown", function (e) {
      if (e.button) return;
      dragId = e.pointerId;
      touchMode = e.pointerType !== "mouse";
      started = !touchMode;
      sx = e.clientX; sy = e.clientY; st = Date.now();
      if (started) set(at(e.clientX));
      try { cmp.setPointerCapture(dragId); } catch (err) {}
      if (!touchMode) e.preventDefault();   /* عشان المتصفح ما يبدأ سحب الصورة نفسه */
    });
    /* منع سحب الصورة الافتراضي (كان بيلغي السحب ويحرك الكاروسيل) */
    cmp.addEventListener("dragstart", function (e) { e.preventDefault(); });

    cmp.addEventListener("pointermove", function (e) {
      if (dragId === null || e.pointerId !== dragId) return;
      if (!started) {
        var dx = Math.abs(e.clientX - sx), dy = Math.abs(e.clientY - sy);
        if (dx > 6 && dx > dy) { started = true; set(at(e.clientX)); } else { return; }
      }
      set(at(e.clientX));
    });

    function endDrag(e) {
      if (dragId === null) return;
      /* ضغطة سريعة بدون سحب = ينط للمكان على طول */
      if (!started && e.type === "pointerup" && Date.now() - st < 600 &&
          Math.abs(e.clientX - sx) < 8 && Math.abs(e.clientY - sy) < 8) {
        set(at(e.clientX));
      }
      try { cmp.releasePointerCapture(dragId); } catch (err) {}
      dragId = null;
      started = false;
    }
    cmp.addEventListener("pointerup", endDrag);
    cmp.addEventListener("pointercancel", endDrag);

    /* كيبورد */
    if (range) range.addEventListener("input", function () { set(parseFloat(range.value) || 0); });

    set(50);
  });

  /* ---------- كاروسيل قبل/بعد: بيتحرك لوحده وبيلف ---------- */
  var rail = document.getElementById("cmpRail");
  if (rail) {
    if (rail.querySelectorAll(".cmp-card").length < 2) {
      rail.classList.add("is-single");
      var rw = rail.closest(".rail-wrap");
      if (rw) rw.classList.add("is-single");
    }
    var railPaused = false, railResume = 0;
    var slow = window.matchMedia("(prefers-reduced-motion: reduce)");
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
      if (!railPaused && !slow.matches && rail.scrollWidth > rail.clientWidth + 4) {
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
  }

  /* ---------- فورم الطلب: يتبعت للسيرفر ويوصلك على الإيميل ---------- */
  // ★ الإعداد الوحيد المطلوب: رابط استقبال الطلبات (Formspree / Getform / سيرفرك الخاص).
  // حطّه بين علامات التنصيص، مثال: "https://formspree.io/f/xxxxxxxx"
  // إذا ظل فاضي، الضغط على «أرسل الطلب» يطلّع رسالة إن الطلب ما انرسل.
  var FORM_ENDPOINT = "";

  var form = document.getElementById("contactForm");
  if (form) {
    var sendBtn = document.getElementById("sendBtn");
    var statusBox = document.getElementById("formStatus");
    var photoInput = document.getElementById("placePhoto");
    var photoName = document.getElementById("placePhotoName");
    var honeypot = document.getElementById("website");
    var sending = false;

    var MSG_OK = "وصلنا طلبك، وبنرد عليك بأقرب وقت.";
    var MSG_FAIL = "ما قدرنا نرسل الطلب. جرّب مرة ثانية، أو كلّمنا على واتساب.";

    var CHECKS = {
      name: function (v) {
        if (!v.trim()) return "اكتب اسمك.";
        if (v.trim().length < 2) return "الاسم قصير — اكتب اسمك كامل.";
        return "";
      },
      phone: function (v) {
        var t = v.trim();
        if (!t) return "اكتب رقم هاتفك.";
        if (/[^\d+\s()\-]/.test(t)) return "الرقم فيه حروف — اكتب أرقام بس.";
        var digits = t.replace(/\D/g, "");
        if (digits.length < 8 || digits.length > 15) return "الرقم ما يبين صح — اكتبه مع رمز الدولة.";
        return "";
      },
      placeType: function (v) {
        return v ? "" : "اختار نوع المكان.";
      },
      note: function (v) {
        if (!v.trim()) return "اكتب لنا شنو تحتاج.";
        if (v.trim().length < 5) return "اكتب تفاصيل أكثر شوي.";
        return "";
      }
    };

    function fieldOf(key) {
      var el = document.getElementById(key);
      return el ? el.closest(".field") : null;
    }
    function setError(key, msg) {
      var wrap = fieldOf(key);
      var box = document.getElementById("err-" + key);
      if (wrap) wrap.classList.toggle("is-invalid", !!msg);
      if (box) {
        box.textContent = msg || "";
        box.hidden = !msg;
      }
    }
    function clearErrors() {
      Object.keys(CHECKS).forEach(function (k) { setError(k, ""); });
    }
    function showStatus(kind, text) {
      if (!statusBox) return;
      statusBox.textContent = text;
      statusBox.className = "form-status " + (kind === "ok" ? "is-ok" : "is-err");
      statusBox.hidden = false;
    }
    function hideStatus() {
      if (statusBox) { statusBox.hidden = true; statusBox.textContent = ""; }
    }
    function setSending(on) {
      sending = on;
      if (!sendBtn) return;
      if (on) {
        sendBtn.setAttribute("data-label", sendBtn.textContent);
        sendBtn.textContent = "جاري الإرسال...";
        sendBtn.disabled = true;
        sendBtn.setAttribute("aria-busy", "true");
      } else {
        var back = sendBtn.getAttribute("data-label");
        sendBtn.textContent = back || "أرسل الطلب";
        sendBtn.disabled = false;
        sendBtn.removeAttribute("aria-busy");
      }
    }

    if (photoInput && photoName) {
      photoInput.addEventListener("change", function () {
        var f = photoInput.files && photoInput.files[0];
        photoName.textContent = f ? f.name : "ارفع صورة";
      });
    }

    Object.keys(CHECKS).forEach(function (key) {
      var el = document.getElementById(key);
      if (!el) return;
      var ev = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(ev, function () {
        if (el.closest(".field") && el.closest(".field").classList.contains("is-invalid")) setError(key, "");
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (sending) return;
      clearErrors();
      hideStatus();

      // مصيدة السبام: لو أحد عبّاها، نتعامل كأنه نجح بدون ما نرسل شي
      if (honeypot && honeypot.value.trim()) {
        form.reset();
        if (photoName) photoName.textContent = "ارفع صورة";
        showStatus("ok", MSG_OK);
        return;
      }

      var firstBad = null;
      Object.keys(CHECKS).forEach(function (key) {
        var el = document.getElementById(key);
        if (!el) return;
        var msg = CHECKS[key](el.value);
        setError(key, msg);
        if (msg && !firstBad) firstBad = el;
      });
      if (firstBad) { firstBad.focus(); return; }

      if (!FORM_ENDPOINT) { showStatus("err", MSG_FAIL); return; }

      var data = new FormData(form);
      data.append("source", "الموقع — فورم كلمنا عن مكانك");
      data.append("page", location.href);

      setSending(true);
      fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { "Accept": "application/json" } })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          setSending(false);
          form.reset();
          if (photoName) photoName.textContent = "ارفع صورة";
          clearErrors();
          showStatus("ok", MSG_OK);
        })
        .catch(function () {
          setSending(false);
          showStatus("err", MSG_FAIL);
        });
    });
  }
})();
