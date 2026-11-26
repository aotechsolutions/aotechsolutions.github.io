(() => {
  const $ = s => document.querySelector(s), h = document.documentElement;
  let L = (() => { let s; try { s = localStorage.getItem("ao-lang") } catch (e) { } return s != null ? +s : /^ar/.test(navigator.language) ? 1 : 0 })();

  /* Custom geometric inline SVG icons */
  const SV_ICONS = [
    `<svg class="sv-ico" viewBox="0 0 36 36" width="32" height="32" aria-hidden="true"><polygon points="4,29 14,7 24,29" fill="none" stroke="currentColor" stroke-width="2"/><path d="M19 25l6-6 2 2 5-5M28 16h4v4" fill="none" stroke="var(--wine)" stroke-width="2" stroke-linecap="round"/></svg>`,
    `<svg class="sv-ico" viewBox="0 0 36 36" width="32" height="32" aria-hidden="true"><path d="M18 4a14 14 0 0 1 13.3 9.7M31.3 22.3A14 14 0 0 1 18 32M13.5 31.3A14 14 0 0 1 4.7 13.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M10 24l6-6 2.5 2.5 6.5-6.5" fill="none" stroke="var(--wine)" stroke-width="2" stroke-linecap="round"/></svg>`,
    `<svg class="sv-ico" viewBox="0 0 36 36" width="32" height="32" aria-hidden="true"><rect x="6" y="8" width="24" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 22l4.5-4.5 2 2 5.5-5.5M21 14h3v3" fill="none" stroke="var(--wine)" stroke-width="2" stroke-linecap="round"/></svg>`,
    `<svg class="sv-ico" viewBox="0 0 36 36" width="32" height="32" aria-hidden="true"><circle cx="17" cy="19" r="11" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="26 5"/><path d="M13 24l6-6 2 2 9-9M25 11h5v5" fill="none" stroke="var(--wine)" stroke-width="2" stroke-linecap="round"/></svg>`,
    `<svg class="sv-ico" viewBox="0 0 36 36" width="32" height="32" aria-hidden="true"><circle cx="18" cy="18" r="6.5" fill="none" stroke="var(--wine)" stroke-width="2.2" stroke-dasharray="14 4"/><path d="M18 4v5M18 27v5M4 18h5M27 18h5M8.5 8.5l3.5 3.5M24 24l3.5 3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    `<svg class="sv-ico" viewBox="0 0 36 36" width="32" height="32" aria-hidden="true"><rect x="6" y="10" width="24" height="6" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="6" y="20" width="24" height="6" rx="2" fill="none" stroke="currentColor" stroke-width="2"/></svg>`
  ];

  const MQ_SEP = `<svg class="mq-sep" viewBox="0 0 20 20" width="14" height="14" aria-hidden="true"><path d="M4 15L15 4M8 4h7v7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  const PLAY_SVG = `<svg class="th-play" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="24" fill="rgba(24,24,27,.82)"/><circle cx="30" cy="30" r="24" fill="none" stroke="rgba(255,255,255,.32)" stroke-width="1.5"/><polygon points="25,21 25,39 40,30" fill="#fff"/></svg>`;

  const BP_SVG = `<svg class="th-bp" viewBox="0 0 320 200" preserveAspectRatio="none" aria-hidden="true"><circle cx="240" cy="100" r="64" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="12 8" opacity=".16"/><path d="M40 164l88-68 18 18 98-76" fill="none" stroke="#ffffff" stroke-width="2.5" opacity=".28"/></svg>`;

  const MOB_ICONS = [
    `<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4 10a6 6 0 0 1 10.2-4.2M16 10a6 6 0 0 1-10.2 4.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><polyline points="12,5.8 14.5,5.8 14.5,3.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="8,14.2 5.5,14.2 5.5,16.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    `<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><rect x="5" y="2.5" width="10" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="8.5" y1="14.5" x2="11.5" y2="14.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    `<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4 13l4-4 3 3 5-5M12 7h4v4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  ];

  const thumb = p => `<div class="th"><div class="th-in${p.poster ? "" : " bp"}"${p.poster ? ` style="background-image:url(${p.poster})"` : ""}>${p.poster ? "" : BP_SVG}${p.video && !p.poster ? `<video src="${p.video}#t=0.5" muted loop playsinline preload="metadata"></video>` : ""}<div class="th-scrim"></div>${PLAY_SVG}</div></div>`;

  /* Hero Showcase Tab Switcher + Auto-Cycle */
  let scIdx = 0, scLocked = false, scPaused = false, scTimer = 0;
  const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  function renderShowcase(animate = false) {
    const m = SHOWCASE[scIdx] || SHOWCASE[0];
    $("#sc-tabs").innerHTML = SHOWCASE.map((item, i) => `<button type="button" class="sc-tab${i === scIdx ? " on" : ""}" role="tab" aria-selected="${i === scIdx}" data-sc-i="${i}">${item.tab[L]}</button>`).join("");
    $("#sc-sync").textContent = m.status[L];
    const panel = $("#sc-panel");
    if (animate && !reduceMotion()) {
      panel.classList.remove("fade-in");
      void panel.offsetWidth;
      panel.classList.add("fade-in");
    } else {
      panel.classList.remove("fade-in");
    }
    panel.innerHTML = `
    <div class="sc-sub-row"><span>${m.sub[L]}</span><span>0${scIdx + 1} / 0${SHOWCASE.length}</span></div>
    <div class="sc-kpis">${m.kpis.map(k => `<div class="sc-kpi"><span class="sc-kpi-l">${k.l[L]}</span><div class="sc-kpi-v"><strong>${k.v[L]}</strong><span>${k.d[L]}</span></div></div>`).join("")}</div>
    <div class="sc-bars">${m.bars.map(b => `<div class="sc-bar-row"><span class="sc-bar-lbl">${b[L]}</span><span class="sc-bar-track"><i class="sc-bar-fill" style="--w:${b[2]}%"></i></span><span class="sc-bar-pct">${b[2]}%</span></div>`).join("")}</div>
    <div class="sc-receipt">
      <div class="sc-rc-h"><span>${m.rcHead[L]}</span><em>${m.rcTag[L]}</em></div>
      <div class="sc-rc-rows">${m.rows.map(r => `<div class="sc-rc-row"><span>${r[L]}</span><span>${r[2 + L]}</span></div>`).join("")}</div>
    </div>`;
  }

  function startCycle() {
    clearInterval(scTimer);
    if (scLocked || reduceMotion()) return;
    scTimer = setInterval(() => {
      if (scPaused || scLocked || !$("#pg").hidden) return;
      scIdx = (scIdx + 1) % SHOWCASE.length;
      renderShowcase(true);
    }, 4500);
  }

  $("#sc-tabs").onclick = e => {
    const btn = e.target.closest("[data-sc-i]");
    if (!btn) return;
    scIdx = +btn.dataset.scI;
    scLocked = true;
    clearInterval(scTimer);
    renderShowcase(true);
  };

  const scCard = $("#showcase-card");
  scCard.onmouseenter = () => { scPaused = true };
  scCard.onmouseleave = () => { scPaused = false };
  scCard.onfocusin = () => { scPaused = true };
  scCard.onfocusout = () => { scPaused = false };

  $("#sc-demo-btn").onclick = () => {
    const cur = SHOWCASE[scIdx]?.id;
    location.hash = cur === "retail" ? "#demo/retail" : "#demo/restaurants";
  };

  const PH_NAV_ICONS = [
    `<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><rect x="2" y="2" width="5" height="5" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="9" y="2" width="5" height="5" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="2" y="9" width="5" height="5" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="9" y="9" width="5" height="5" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`,
    `<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M2.5 11.5l3.5-3.5 2.5 2.5 5-5M10 5.5h3.5V9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    `<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M2.5 5l5.5-2.5L13.5 5v6L8 13.5 2.5 11z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
    `<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M8 2.5a3.5 3.5 0 0 1 3.5 3.5v2.8l1.2 1.7H3.3l1.2-1.7V6A3.5 3.5 0 0 1 8 2.5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="8" cy="12.6" r="1" fill="currentColor"/></svg>`
  ];

  /* Mobile App Add-on Phone Preview + 3D Glass Widgets */
  let mobIdx = 0;
  function renderMobileMock(animate = false) {
    const m = MOB_APP[mobIdx] || MOB_APP[0];
    $("#mob-tabs").innerHTML = MOB_APP.map((item, i) => `<button type="button" class="mob-tab${i === mobIdx ? " on" : ""}" role="tab" aria-selected="${i === mobIdx}" data-mob-i="${i}">${item.tab[L]}</button>`).join("");
    const panel = $("#mob-panel");
    const widgets = $("#mob-widgets");
    if (animate && !reduceMotion()) {
      panel.classList.remove("fade-in");
      void panel.offsetWidth;
      panel.classList.add("fade-in");
    } else {
      panel.classList.remove("fade-in");
    }
    panel.innerHTML = `
      <div class="ph-branch"><span>${m.branch[L]}</span><em>▾</em></div>
      <div class="ph-feed-lbl">${m.feedTitle[L]}</div>
      <div class="ph-feed">${m.feed.map(r => `<div class="ph-feed-row"><div class="ph-feed-l"><strong>${r[L]}</strong><span>${r[4 + L]}</span></div><span class="ph-feed-v">${r[2 + L]}</span></div>`).join("")}</div>
      <div class="ph-nav">${m.nav.map((nv, i) => `<span class="ph-nav-it${i === 0 ? " on" : ""}">${PH_NAV_ICONS[i]}<span>${nv[L]}</span></span>`).join("")}</div>`;

    const dashOffset = +(113.1 * (1 - (m.wDonutPct || 98) / 100)).toFixed(1);
    widgets.innerHTML = `
      <div class="gw gw-0"><div class="gw-pop"><div class="gw-card gw-sync-row">
        <span class="gw-logo-badge"><img src="assets/logo.png" alt="AO" /></span>
        <div class="gw-sync-meta"><strong>${m.wSyncTitle[L]}</strong><span class="gw-sync-live"><i class="live-dot" aria-hidden="true"></i><span>${m.wSyncBadge[L]}</span></span></div>
      </div></div></div>
      <div class="gw gw-1"><div class="gw-pop"><div class="gw-card">
        <div class="gw-rev-top"><span>${m.cardL[L]}</span><em class="gw-rev-pill">${m.cardD[L]}</em></div>
        <strong class="gw-rev-val">${m.cardV[L]}</strong>
        <div class="gw-bars">${m.wRevBars.map(v => `<i style="--h:${v}%"></i>`).join("")}</div>
      </div></div></div>
      <div class="gw gw-2"><div class="gw-pop"><div class="gw-card gw-donut-row">
        <div class="gw-donut">
          <svg viewBox="0 0 44 44" aria-hidden="true">
            <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="4.5"/>
            <circle cx="22" cy="22" r="18" fill="none" stroke="#C81E4A" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="113.1" stroke-dashoffset="${dashOffset}"/>
          </svg>
          <span class="gw-donut-pct">${m.wDonutPct}%</span>
        </div>
        <div class="gw-donut-meta"><strong>${m.wDonutTitle[L]}</strong><span>${m.wDonutSub[L]}</span></div>
      </div></div></div>
      <div class="gw gw-3"><div class="gw-pop"><div class="gw-card">
        <div class="gw-mod-head"><span>${K.scBrand[L].split("·")[0].trim()}</span><b>${m.wModMeta[L]}</b></div>
        <div class="gw-mod-pills">${m.wMods.map(mod => `<span>${mod[L]}</span>`).join("")}</div>
      </div></div></div>`;
  }

  function renderWorkflowPanes() {
    const { p0, p1, p2, p3 } = WORKFLOW;
    $("#wp0").innerHTML = `<div class="wf-card">
      <div class="wf-head"><span>${p0.head[L]}</span><span class="wf-pill ok"><i class="live-dot" aria-hidden="true"></i>${p0.pill[L]}</span></div>
      <div class="wf-ticket-rows">${p0.items.map(it => `<div class="wf-ticket-row"><span>${it[L]}</span><em>${it[2]}</em><b>${it[3 + L]}</b></div>`).join("")}</div>
      <div class="wf-ticket-sum">
        <div class="wf-sum-line"><span>${p0.subL[L]}</span><span>${p0.subV[L]}</span></div>
        <div class="wf-sum-line"><span>${p0.taxL[L]}</span><span>${p0.taxV[L]}</span></div>
        <div class="wf-sum-line tot"><span>${p0.totL[L]}</span><span>${p0.totV[L]}</span></div>
      </div>
      <div class="wf-paid-bar">${p0.paid[L]}</div>
    </div>`;

    $("#wp1").innerHTML = `<div class="wf-card">
      <div class="wf-head"><span>${p1.head[L]}</span><span class="wf-pill ok">${p1.badge[L]}</span></div>
      <div class="wf-q-rows">${p1.rows.map(r => `<div class="wf-q-row">
        <div class="wf-q-id"><strong>${r[0]}</strong><span>${r[4 + L]}</span></div>
        <span class="wf-pill ${r[3]}">${r[1 + L]}</span>
      </div>`).join("")}</div>
    </div>`;

    $("#wp2").innerHTML = `<div class="wf-card">
      <div class="wf-head"><span>${p2.sku[L]}</span><span class="wf-pill alert">${p2.alert[L]}</span></div>
      <div class="wf-stk-list">${p2.rows.map((r, idx) => `<div class="wf-stk-item${r[7] === "low" ? " low" : ""}">
        <div class="wf-stk-top">
          <div class="wf-stk-name"><strong>${r[L]}</strong><span>${r[2 + L]}</span></div>
          <div class="wf-stk-right"><span class="wf-stk-qty">${r[4 + L]}</span><span class="wf-pill ${r[7] === "ok" ? "ok" : "alert"}">${r[8 + L]}</span></div>
        </div>
        <div class="wf-stk-track"><i style="--w:${r[6]}%;--i:${idx}"></i></div>
      </div>`).join("")}</div>
    </div>`;

    $("#wp3").innerHTML = `<div class="wf-rep">
      <div class="wf-kpis">${p3.kpis.map(k => `<div class="wf-kpi"><span>${k[L]}</span><div class="wf-kpi-v"><strong>${k[2 + L]}</strong>${k[4] ? `<em>${k[4]}</em>` : ""}</div></div>`).join("")}</div>
      <div class="wf-chart-box">
        <div class="wf-chart-top"><span>${p3.unit[L]}</span><span>+18%</span></div>
        <div class="wf-chart-area">
          ${p3.vals.map((v, i) => `<div class="wf-c-col${i === p3.vals.length - 1 ? " peak" : ""}"><i style="--h:${v}%"></i><span>${p3.days[i][L]}</span></div>`).join("")}
          <svg class="wf-trend-svg" viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden="true">
            <g class="chart-arrow">
              <path class="ln-gap" d="M18 68 L112 42 L134 52 L274 14"/>
              <path class="ln" d="M18 68 L112 42 L134 52 L274 14"/>
              <polygon class="ln-head" points="288,10 264,11 273,25"/>
            </g>
          </svg>
        </div>
      </div>
      <div class="wf-br-box">
        <div class="wf-br-title">${p3.brHead[L]}</div>
        <div class="wf-br-split">${p3.branches.map(b => `<div class="wf-br-item"><div class="wf-br-lbl"><span>${b[L]}</span><b>${b[2]}%</b></div><div class="wf-br-bar"><i style="--w:${b[2]}%"></i></div></div>`).join("")}</div>
      </div>
    </div>`;
  }

  $("#mob-tabs").onclick = e => {
    const btn = e.target.closest("[data-mob-i]");
    if (!btn) return;
    mobIdx = +btn.dataset.mobI;
    renderMobileMock(true);
  };

  $("#mob-cta").onclick = () => {
    const sel = $("#io");
    if (sel) sel.value = "Mobile App Add-on";
  };

  function closeMenu() {
    const m = $("#menu"), b = $("#mob-btn");
    if (!m || !b) return;
    m.classList.remove("open");
    b.setAttribute("aria-expanded", "false");
  }

  function route() {
    const mWork = location.hash.match(/^#work\/(.+)/);
    const mDemo = location.hash.match(/^#demo\/(.+)/);
    const o = $("#pg");
    const p = mWork ? PR.find(x => x.id === mWork[1]) : mDemo ? (PR.find(x => x.id === mDemo[1]) || PR[0]) : null;
    o.hidden = !p; document.body.classList.toggle("lock", !!p);
    if (!p) { o.innerHTML = ""; return }
    const demoVids = PR.filter(x => x.video);
    const switcher = mDemo && demoVids.length > 1 ? `<div class="pg-switch" role="tablist">${demoVids.map(d => `<button type="button" class="${d.id === p.id ? "on" : ""}" data-demo-id="${d.id}">${d.t[L]}</button>`).join("")}</div>` : "";
    const v = p.yt ? `<iframe src="https://www.youtube-nocookie.com/embed/${p.yt}" allowfullscreen></iframe>` : p.video ? `<video src="${p.video}"${p.poster ? ` poster="${p.poster}"` : ""} controls playsinline></video>` : `<div class="soon">${K.soon[L]}</div>`;
    o.innerHTML = `<div class="wrap"><div class="pg-top"><a class="back" href="${mDemo ? "#top" : "#work"}">${L ? "→" : "←"} ${mDemo ? K.close[L] : K.back[L]}</a>${switcher}</div><h2>${p.t[L]}</h2><div class="media"><div class="media-in">${v}</div></div><p class="pg-desc">${p.d[L]}</p><a class="btn bevel pg-cta" href="#contact"><span>${K.reqThis[L]}</span></a></div>`;
    o.scrollTop = 0;
  }

  $("#pg").onclick = e => {
    const sw = e.target.closest("[data-demo-id]");
    if (sw) { location.hash = "#demo/" + sw.dataset.demoId; return }
    if (e.target === $("#pg")) location.hash = "#top";
  };

  function render() {
    h.lang = L ? "ar" : "en"; h.dir = L ? "rtl" : "ltr";
    document.querySelectorAll("[data-k]").forEach(e => e.textContent = K[e.dataset.k][L]);
    $("#lang").textContent = L ? "EN" : "عربي";
    $("#mob-btn").setAttribute("aria-label", K.menu[L]);
    $("#sv").innerHTML = SV.map((s, i) => `<article><div class="sv-top">${SV_ICONS[i] || SV_ICONS[0]}<span class="sv-num" aria-hidden="true">0${i + 1}</span></div><i class="sv-rule" aria-hidden="true"></i><h3>${s[L]}</h3><p>${s[2 + L]}</p></article>`).join("");
    $("#mob-pts").innerHTML = MOB_PTS.map((pt, i) => `<li><span class="mob-ico" aria-hidden="true">${MOB_ICONS[i] || MOB_ICONS[0]}</span><div><h3>${pt[L]}</h3><p>${pt[2 + L]}</p></div></li>`).join("");
    $("#od").innerHTML = OD.map(o => `<li><i class="chip-arc" aria-hidden="true"></i><span>${o[L]}</span></li>`).join("");
    $("#cap").innerHTML = CAP.map(c => `<li>${c[L]}</li>`).join("");
    $("#who").innerHTML = WHO.map((w, i) => `<li><span class="who-idx" aria-hidden="true">0${i + 1}</span><strong>${w[L]}</strong></li>`).join("");
    $("#grid").innerHTML = PR.map(p => `<a class="tile" href="#work/${p.id}">${thumb(p)}<h3>${p.t[L]}</h3><p>${p.d[L]}</p></a>`).join("");
    $("#demo").href = $("#wa").href = `https://wa.me/${PHONE}?text=${encodeURIComponent(K.msg[L])}`;

    const k = $("#io").selectedIndex; $("#io").innerHTML = IO.map(o => `<option value="${o[0]}">${o[L]}</option>`).join(""); $("#io").selectedIndex = Math.max(0, k);
    $("#mq").innerHTML = (t => t + t)(MQ.map(m => `<span>${m[L]}${MQ_SEP}</span>`).join(""));
    renderShowcase(false);
    renderMobileMock(false);
    renderWorkflowPanes();
    closeMenu();
    rv();
    route();
  }

  $("#lang").onclick = () => { L ^= 1; try { localStorage.setItem("ao-lang", L) } catch (e) { } render() };
  $("#mob-btn").onclick = () => {
    const m = $("#menu"), open = m.classList.toggle("open");
    $("#mob-btn").setAttribute("aria-expanded", String(open));
  };
  $("#menu").onclick = e => { if (e.target.closest("a")) closeMenu() };
  addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeMenu();
      if (!$("#pg").hidden) location.hash = location.hash.startsWith("#demo/") ? "#top" : "#work";
    }
  });

  $("#grid").onmouseover = e => { const v = e.target.closest(".tile")?.querySelector("video"); v && v.play().catch(() => { }) };
  $("#grid").onmouseout = e => { const v = e.target.closest(".tile")?.querySelector("video"); v && v.pause() };

  const st = $("#story"), cl = v => Math.min(1, Math.max(0, v));
  let lastStep = -1;
  function sc() {
    const r = st.getBoundingClientRect(),
      p = cl(-r.top / (r.height - innerHeight)),
      n = Math.min(3, Math.floor(p * 4)),
      q = cl(p * 4 - n);
    st.dataset.s = n;
    st.style.setProperty("--p", p);
    st.style.setProperty("--q", q);
    st.style.setProperty("--s0", n === 0 ? Math.max(.22, cl(p * 4)) : cl(p * 4));
    st.style.setProperty("--s1", cl(p * 4 - 1));
    st.style.setProperty("--s2", cl(p * 4 - 2));
    st.style.setProperty("--s3", cl(p * 4 - 3));
    if (n !== lastStep) {
      lastStep = n;
      const lbl = "0" + (n + 1);
      const rg = $(".rg-num"), bs = $(".bar-step");
      if (rg) rg.textContent = lbl;
      if (bs) bs.textContent = lbl + " / 04";
    }
    $("#nav").classList.toggle("s", scrollY > 20);
    queueMobParallax();
    revealVisible();
  }
  const mob3d = $("#mob-3d");
  let mobRaf = 0;
  function updateMobParallax() {
    mobRaf = 0;
    if (!mob3d) return;
    if (reduceMotion()) { mob3d.style.setProperty("--sc-prog", "0"); return; }
    const r = mob3d.getBoundingClientRect();
    if (r.bottom < -180 || r.top > innerHeight + 180) return;
    const mid = r.top + r.height * .5;
    const prog = Math.max(-1, Math.min(1, (innerHeight * .5 - mid) / (innerHeight * .65)));
    mob3d.style.setProperty("--sc-prog", prog.toFixed(4));
  }
  function queueMobParallax() {
    if (!mobRaf) mobRaf = requestAnimationFrame(updateMobParallax);
  }
  addEventListener("scroll", sc, { passive: true });
  addEventListener("resize", sc);
  sc();
  addEventListener("hashchange", route);

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target) } }), { threshold: .01, rootMargin: "0px" });
  function revealVisible() {
    document.querySelectorAll(".rv:not(.in),.phone-rise:not(.in)").forEach(e => {
      if (e.getBoundingClientRect().top < innerHeight * .98) {
        e.classList.add("in");
        io.unobserve(e);
      }
    });
  }
  function rv() {
    document.querySelectorAll("h2,#sv article,#mob-pts li,.vm-card,#cap li,#who li,.tile,.chips li,.cl li,.fm,.lead,.pos-foot").forEach(e => {
      if (e.classList.contains("rv")) return;
      e.style.setProperty("--i", Math.min(6, [...e.parentNode.children].indexOf(e)));
      e.classList.add("rv");
      io.observe(e);
    });
    const pr = $("#phone-rise");
    if (pr && !pr.classList.contains("in")) io.observe(pr);
    revealVisible();
  }

  $("#fm").onsubmit = async e => {
    e.preventDefault();
    const f = e.target, s = $("#fs"), b = f.querySelector("button");
    b.disabled = true; s.className = ""; s.textContent = K.sending[L];
    try {
      const r = await fetch("https://formsubmit.co/ajax/" + EMAIL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(f)), _subject: "AO Tech Solutions: new website request", _template: "table", _captcha: "false" })
      });
      if (!r.ok) throw 0;
      f.reset(); s.textContent = K.ok[L]; s.className = "ok";
    } catch (x) {
      s.textContent = K.err[L]; s.className = "bad";
    }
    b.disabled = false;
  };

  render();
  startCycle();
})();
