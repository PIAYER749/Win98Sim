/* ============================================================
   Windows 98 模拟器 —— 桌面逻辑
   ============================================================ */
(function () {
  "use strict";

  /* ---------------- 工具 ---------------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));
  const svg = (inner, vb) =>
    '<svg viewBox="' + (vb || "0 0 32 32") + '" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">' + inner + "</svg>";

  /* ---------------- 图标库 ---------------- */
  const I = {
    flag: svg(
      '<g transform="skewY(-7) translate(1.5,3)">' +
        '<rect x="0" y="0" width="9" height="7" fill="#ff3b30"/>' +
        '<rect x="10" y="0" width="9" height="7" fill="#3ec73e"/>' +
        '<rect x="0" y="8.5" width="9" height="7" fill="#3b6ce0"/>' +
        '<rect x="10" y="8.5" width="9" height="7" fill="#ffd23b"/>' +
      "</g>",
      "0 0 22 20"
    ),

    computer: svg(
      '<rect x="1.5" y="4" width="29" height="19" fill="#c0c0c0" stroke="#000"/>' +
        '<rect x="3.5" y="6" width="25" height="15" fill="#008080"/>' +
        '<rect x="3.5" y="6" width="25" height="2.5" fill="#0aa0a0"/>' +
        '<rect x="12" y="23" width="8" height="3" fill="#c0c0c0" stroke="#000"/>' +
        '<rect x="7" y="26" width="18" height="3" fill="#b4b4b4" stroke="#000"/>'
    ),

    folder: svg(
      '<path d="M1.5 7.5h10.5l2.5 3h16v17H1.5z" fill="#f0c33c" stroke="#000"/>' +
        '<path d="M1.5 12h29v15.5H1.5z" fill="#ffe28a" stroke="#000"/>'
    ),

    docs: svg(
      '<path d="M2 10h9.5l2.5 3h16v15H2z" fill="#f0c33c" stroke="#000"/>' +
        '<path d="M6.5 3.5h11l3.5 3.5v15H6.5z" fill="#fff" stroke="#000"/>' +
        '<path d="M17.5 3.5v3.5H21" fill="#c0c0c0" stroke="#000"/>'
    ),

    recycle: svg(
      '<path d="M6 9h20l-2.5 20H8.5z" fill="#d8d8d8" stroke="#000"/>' +
        '<path d="M6 9h20l-1.5 4H7.5z" fill="#f0f0f0" stroke="#000"/>' +
        '<rect x="11" y="15" width="1.8" height="11" fill="#808080"/>' +
        '<rect x="15.1" y="15" width="1.8" height="11" fill="#808080"/>' +
        '<rect x="19.2" y="15" width="1.8" height="11" fill="#808080"/>'
    ),

    network: svg(
      '<rect x="1" y="7" width="15" height="11" fill="#c0c0c0" stroke="#000"/>' +
        '<rect x="3" y="9" width="11" height="7" fill="#008080"/>' +
        '<rect x="16" y="14" width="15" height="11" fill="#c0c0c0" stroke="#000"/>' +
        '<rect x="18" y="16" width="11" height="7" fill="#008080"/>' +
        '<rect x="8" y="18" width="2" height="3" fill="#808080"/>' +
        '<path d="M9 22h10" stroke="#000" stroke-width="1.5"/>'
    ),

    notepad: svg(
      '<rect x="4" y="2" width="24" height="28" fill="#fff" stroke="#000"/>' +
        '<rect x="4" y="2" width="24" height="5" fill="#c0c0c0" stroke="#000"/>' +
        '<path d="M8 12h16M8 16h16M8 20h16M8 24h10" stroke="#2b6fd4" stroke-width="1"/>'
    ),

    calc: svg(
      '<rect x="4" y="2" width="24" height="28" fill="#c0c0c0" stroke="#000"/>' +
        '<rect x="7" y="5" width="18" height="7" fill="#9fb89f" stroke="#000"/>' +
        '<g fill="#404040">' +
          '<rect x="7" y="15" width="5" height="4"/><rect x="13.5" y="15" width="5" height="4"/><rect x="20" y="15" width="5" height="4"/>' +
          '<rect x="7" y="21" width="5" height="4"/><rect x="13.5" y="21" width="5" height="4"/><rect x="20" y="21" width="5" height="4"/>' +
          '<rect x="7" y="27" width="5" height="2.5"/><rect x="13.5" y="27" width="5" height="2.5"/><rect x="20" y="27" width="5" height="2.5"/>' +
        "</g>"
    ),

    mine: svg(
      '<circle cx="16" cy="17" r="7.5" fill="#000"/>' +
        '<path d="M16 5v5M16 24v4M4 17h5M23 17h5M8 9l3.5 3.5M24 25l-3.5-3.5M24 9l-3.5 3.5M8 25l3.5-3.5" stroke="#000" stroke-width="2"/>' +
        '<circle cx="13" cy="14" r="1.6" fill="#fff"/>'
    ),

    cards: svg(
      '<g transform="rotate(-14 15 18)"><rect x="4" y="8" width="14" height="20" rx="2" fill="#fff" stroke="#000"/></g>' +
        '<g transform="rotate(9 18 16)">' +
        '<rect x="12" y="4" width="15" height="21" rx="2" fill="#fff" stroke="#000"/>' +
        '<text x="15" y="13" font-size="7" font-family="Times New Roman, serif" fill="#c00000">A</text>' +
        '<text x="15" y="21" font-size="8" font-family="Times New Roman, serif" fill="#c00000">♥</text>' +
        "</g>" +
        '<circle cx="27" cy="8" r="3.2" fill="#ffd23b" stroke="#b08000"/>'
    ),

    freecell: svg(
      '<rect x="3" y="9" width="26" height="19" rx="2" fill="#008000" stroke="#000"/>' +
        '<rect x="6" y="5" width="10" height="14" rx="1.5" fill="#fff" stroke="#000"/>' +
        '<rect x="17" y="8" width="10" height="14" rx="1.5" fill="#fff" stroke="#000"/>' +
        '<text x="10" y="14" font-size="7" font-family="Times New Roman, serif" fill="#000" text-anchor="middle">♠</text>' +
        '<text x="21" y="17" font-size="7" font-family="Times New Roman, serif" fill="#c00000" text-anchor="middle">♦</text>'
    ),

    hearts: svg(
      '<path d="M16 28C8.5 22.5 2.5 17.5 2.5 11.8 2.5 7.3 6 4.2 9.8 4.2c2.6 0 4.9 1.4 6.2 3.6 1.3-2.2 3.6-3.6 6.2-3.6C26 4.2 29.5 7.3 29.5 11.8c0 5.7-6 10.7-13.5 16.2z" fill="#d40000" stroke="#6b0000"/>' +
        '<path d="M10 9.5c0-1.6 1.2-2.8 2.8-2.8" stroke="#ff9a9a" stroke-width="1.6" fill="none"/>'
    ),

    flagIcon: svg(
      '<path d="M8 3v26" stroke="#000" stroke-width="2"/>' +
        '<path d="M9 4h14l-3 5 3 5H9z" fill="#e00" stroke="#000"/>'
    ),

    ie: svg(
      '<circle cx="16" cy="16" r="12.5" fill="#1f74c8" stroke="#0a3f77"/>' +
        '<path d="M5 17c0-5 5-7 11-7s11 2 11 6-5 7-11 7S5 22 5 17z" fill="none" stroke="#7fd4ff" stroke-width="1.2"/>' +
        '<text x="16" y="23" font-size="19" font-family="Times New Roman, serif" font-weight="bold" fill="#fff" text-anchor="middle">e</text>'
    ),

    help: svg(
      '<rect x="5" y="3" width="22" height="26" fill="#2a5fa8" stroke="#000"/>' +
        '<rect x="8" y="6" width="16" height="20" fill="#fff" stroke="#000"/>' +
        '<text x="16" y="22" font-size="16" font-family="Times New Roman, serif" font-weight="bold" fill="#2a5fa8" text-anchor="middle">?</text>'
    ),

    run: svg(
      '<rect x="2" y="6" width="28" height="21" fill="#c0c0c0" stroke="#000"/>' +
        '<rect x="3" y="7" width="26" height="4" fill="#000080"/>' +
        '<path d="M9 19h12M18 15l4 4-4 4" stroke="#000" stroke-width="2" fill="none"/>'
    ),

    settings: svg(
      '<rect x="3" y="5" width="26" height="22" fill="#c0c0c0" stroke="#000"/>' +
        '<rect x="3" y="5" width="26" height="3.5" fill="#808080"/>' +
        '<rect x="7" y="12" width="18" height="2" fill="#606060"/><rect x="15" y="10" width="4" height="6" fill="#c0c0c0" stroke="#000"/>' +
        '<rect x="7" y="18" width="18" height="2" fill="#606060"/><rect x="9" y="16" width="4" height="6" fill="#c0c0c0" stroke="#000"/>'
    ),

    shutdown: svg(
      '<circle cx="16" cy="16" r="12" fill="#c62828" stroke="#000"/>' +
        '<path d="M16 8v9" stroke="#fff" stroke-width="2.4"/>' +
        '<path d="M10.5 11a8 8 0 1 0 11 0" fill="none" stroke="#fff" stroke-width="2.2"/>'
    ),

    display: svg(
      '<rect x="2" y="4" width="28" height="19" fill="#c0c0c0" stroke="#000"/>' +
        '<rect x="4" y="6" width="8" height="15" fill="#d94b4b"/>' +
        '<rect x="12" y="6" width="8" height="15" fill="#4b8fd9"/>' +
        '<rect x="20" y="6" width="8" height="15" fill="#e0c544"/>' +
        '<rect x="12" y="23" width="8" height="3" fill="#c0c0c0" stroke="#000"/>' +
        '<rect x="7" y="26" width="18" height="3" fill="#b4b4b4" stroke="#000"/>'
    ),

    paint: svg(
      '<path d="M10 27c-3 0-6-2-6-5 0-2 2-3 3-3l2-4 5 5-3 6c-1 1-2 1-1 1z" fill="#c9a86a" stroke="#000"/>' +
        '<path d="M11 15l9-9 5 5-9 9z" fill="#e0c98a" stroke="#000"/>' +
        '<circle cx="22" cy="20" r="7" fill="#efd9a5" stroke="#000"/>' +
        '<circle cx="19" cy="18" r="1.6" fill="#e04343"/><circle cx="25" cy="18" r="1.6" fill="#3f72d8"/><circle cx="22" cy="23" r="1.6" fill="#3fae52"/>'
    ),

    clock: svg(
      '<circle cx="16" cy="16" r="13" fill="#fff" stroke="#000"/>' +
        '<circle cx="16" cy="16" r="11" fill="#fff" stroke="#808080"/>' +
        '<path d="M16 8v8l5 3" stroke="#000" stroke-width="2" fill="none"/>' +
        '<circle cx="16" cy="16" r="1.2" fill="#000"/>'
    ),

    keyboard: svg(
      '<rect x="1" y="11" width="30" height="14" fill="#c0c0c0" stroke="#000"/>' +
        '<g fill="#808080">' +
          '<rect x="3" y="13" width="4" height="3"/><rect x="8" y="13" width="4" height="3"/>' +
          '<rect x="13" y="13" width="4" height="3"/><rect x="18" y="13" width="4" height="3"/>' +
          '<rect x="23" y="13" width="6" height="3"/>' +
          '<rect x="3" y="18" width="26" height="4"/>' +
          '<rect x="10" y="23" width="12" height="1.5"/>' +
        "</g>"
    ),

    mouse: svg(
      '<rect x="10" y="4" width="12" height="24" rx="6" fill="#dcdcdc" stroke="#000"/>' +
        '<path d="M16 5v7" stroke="#000"/>' +
        '<path d="M11 12h10" stroke="#808080"/>'
    ),

    font: svg(
      '<rect x="3" y="3" width="26" height="26" fill="#fff" stroke="#000"/>' +
        '<text x="16" y="24" font-size="19" font-family="Times New Roman, serif" font-weight="bold" fill="#c00" text-anchor="middle">A</text>'
    ),

    printer: svg(
      '<rect x="8" y="3" width="16" height="8" fill="#e8e8e8" stroke="#000"/>' +
        '<rect x="2" y="11" width="28" height="11" fill="#c0c0c0" stroke="#000"/>' +
        '<rect x="6" y="20" width="20" height="9" fill="#fff" stroke="#000"/>' +
        '<circle cx="26" cy="15" r="1.4" fill="#00a000"/>'
    ),

    star: svg(
      '<path d="M16 2l4.2 9 9.8 1.2-7.2 6.7 1.8 9.6L16 23.8 7.4 28.5l1.8-9.6L2 12.2 11.8 11z" fill="#ffd93b" stroke="#000"/>'
    ),

    search: svg(
      '<circle cx="13" cy="13" r="8" fill="#e8f4ff" stroke="#000"/>' +
        '<path d="M19 19l9 9" stroke="#000" stroke-width="3"/>'
    ),

    logout: svg(
      '<rect x="3" y="5" width="16" height="22" fill="#c0c0c0" stroke="#000"/>' +
        '<rect x="6" y="8" width="10" height="16" fill="#fff" stroke="#808080"/>' +
        '<path d="M18 16h9M23 12l4 4-4 4" stroke="#000" stroke-width="2" fill="none"/>'
    ),

    program: svg(
      '<path d="M1.5 7.5h10.5l2.5 3h16v17H1.5z" fill="#f0c33c" stroke="#000"/>' +
        '<path d="M1.5 12h29v15.5H1.5z" fill="#ffe28a" stroke="#000"/>' +
        '<rect x="12" y="15" width="9" height="7" fill="#008080" stroke="#000"/>'
    ),

    addremove: svg(
      '<rect x="3" y="3" width="26" height="26" fill="#fff" stroke="#000"/>' +
        '<rect x="3" y="3" width="26" height="7" fill="#000080"/>' +
        '<path d="M8 17h7M11.5 13.5v7" stroke="#0a0" stroke-width="2"/>' +
        '<path d="M18 17h7" stroke="#c00" stroke-width="2"/>'
    ),

    floppy: svg(
      '<rect x="3" y="3" width="26" height="26" fill="#3a3a3a" stroke="#000"/>' +
        '<rect x="9" y="4" width="14" height="9" fill="#c0c0c0" stroke="#000"/>' +
        '<rect x="15" y="5" width="6" height="6" fill="#808080"/>' +
        '<rect x="6" y="18" width="20" height="10" fill="#e8e8e8" stroke="#000"/>'
    ),

    drive: svg(
      '<rect x="2" y="9" width="28" height="15" fill="#c0c0c0" stroke="#000"/>' +
        '<rect x="5" y="12" width="16" height="3" fill="#808080"/>' +
        '<rect x="5" y="17" width="12" height="2" fill="#a0a0a0"/>' +
        '<circle cx="26" cy="20" r="1.6" fill="#00a000"/>'
    ),

    cd: svg(
      '<circle cx="16" cy="16" r="13" fill="#dcdcdc" stroke="#000"/>' +
        '<circle cx="16" cy="16" r="6" fill="#c0c0c0" stroke="#808080"/>' +
        '<circle cx="16" cy="16" r="2" fill="#fff" stroke="#808080"/>'
    ),

    speaker: svg(
      '<path d="M4 12h5l7-6v20l-7-6H4z" fill="#c0c0c0" stroke="#000"/>' +
        '<path d="M20 11c2 3 2 7 0 10M24 8c4 5 4 11 0 16" fill="none" stroke="#000" stroke-width="1.5"/>'
    ),

    info: svg(
      '<circle cx="16" cy="16" r="13" fill="#fff" stroke="#000"/>' +
        '<text x="16" y="24" font-size="20" font-weight="bold" font-family="Times New Roman, serif" fill="#0000c0" text-anchor="middle">i</text>'
    ),

    warn: svg(
      '<path d="M16 3l14 25H2z" fill="#ffd93b" stroke="#000"/>' +
        '<path d="M16 11v9" stroke="#000" stroke-width="2.5"/>' +
        '<circle cx="16" cy="24" r="1.6" fill="#000"/>'
    ),
  };

  /* ---------------- 开机 ---------------- */
  $("#bootFlag").innerHTML = I.flag;
  $("#startFlag").innerHTML = I.flag;
  $("#trayIco").innerHTML = I.speaker;

  const bootEl = $("#boot");
  let bootDone = false;
  function endBoot() {
    if (bootDone) return;
    bootDone = true;
    bootEl.classList.add("fade");
    setTimeout(() => bootEl.remove(), 500);
    document.removeEventListener("keydown", endBoot);
  }
  bootEl.addEventListener("click", endBoot);
  document.addEventListener("keydown", endBoot);
  setTimeout(endBoot, 3200);

  /* ---------------- 时钟 ---------------- */
  function tickClock() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    $("#clock").textContent = p(d.getHours()) + ":" + p(d.getMinutes());
  }
  tickClock();
  setInterval(tickClock, 15000);

  /* ---------------- 弹出菜单 ---------------- */
  const ctx = document.createElement("div");
  ctx.id = "ctxmenu";
  ctx.className = "hidden";
  document.body.appendChild(ctx);

  function hideMenu() {
    ctx.classList.add("hidden");
    ctx.innerHTML = "";
  }

  function showContextMenu(x, y, items) {
    ctx.innerHTML = items
      .map((it) =>
        it.sep
          ? '<div class="ctx-sep"></div>'
          : '<div class="ctx-item" data-idx="' + items.indexOf(it) + '">' +
            (it.icon ? '<span class="ico" style="width:16px;height:16px">' + (I[it.icon] || "") + "</span>" : "") +
            "<span>" + it.label + "</span></div>"
      )
      .join("");
    ctx.style.position = "fixed";
    ctx.style.left = "0px";
    ctx.style.top = "0px";
    ctx.classList.remove("hidden");
    const rect = ctx.getBoundingClientRect();
    const px = Math.min(x, window.innerWidth - rect.width - 4);
    const py = Math.min(y, window.innerHeight - rect.height - 4);
    ctx.style.left = Math.max(2, px) + "px";
    ctx.style.top = Math.max(2, py) + "px";

    $$(".ctx-item", ctx).forEach((row) => {
      row.addEventListener("click", () => {
        const it = items[+row.dataset.idx];
        hideMenu();
        if (it && typeof it.action === "function") setTimeout(it.action, 0);
      });
    });
  }

  document.addEventListener("mousedown", (e) => {
    if (!e.target.closest("#ctxmenu")) hideMenu();
  });

  /* ---------------- 对话框 ---------------- */
  function showDialog(opts) {
    const dlg = document.createElement("div");
    dlg.className = "dialog";
    const iconName = opts.icon || "info";
    const buttons = opts.buttons || [{ label: "确定" }];
    dlg.innerHTML =
      '<div class="titlebar"><span class="t-title">' + (opts.title || "提示") + "</span>" +
      '<button class="tb-btn close">×</button></div>' +
      '<div class="dlg-body">' +
      '<span class="dlg-icon">' + (I[iconName] || I.info) + "</span>" +
      '<div class="dlg-text">' + (opts.text || "") + "</div>" +
      "</div>" +
      '<div class="dlg-btns">' +
      buttons.map((b, i) => '<button class="btn" data-i="' + i + '">' + b.label + "</button>").join("") +
      "</div>";

    document.body.appendChild(dlg);
    const close = (i) => {
      dlg.remove();
      const b = buttons[i];
      if (b && typeof b.action === "function") b.action();
    };
    $(".tb-btn.close", dlg).addEventListener("click", () => close(buttons.length - 1));
    $$(".dlg-btns .btn", dlg).forEach((btn) =>
      btn.addEventListener("click", () => close(+btn.dataset.i))
    );
    $$(".dlg-btns .btn", dlg)[0].focus();
    return dlg;
  }

  /* ---------------- 菜单栏 ---------------- */
  let menuSeq = 0;
  const MENUS = {};

  function menuBar(spec) {
    const id = "mb" + ++menuSeq;
    MENUS[id] = spec;
    return (
      '<div class="menubar" data-menu-id="' + id + '">' +
      spec.map((m, i) => '<span class="m" data-mi="' + i + '">' + m.label + "</span>").join("") +
      "</div>"
    );
  }

  function wireMenus(winEl) {
    const bar = $(".menubar", winEl);
    if (!bar) return;
    const spec = MENUS[bar.dataset.menuId];
    if (!spec) return;
    $$(".m", bar).forEach((label) => {
      label.addEventListener("click", (e) => {
        e.stopPropagation();
        const rect = label.getBoundingClientRect();
        showContextMenu(rect.left, rect.bottom + 1, spec[+label.dataset.mi].items);
      });
    });
  }

  /* ---------------- 窗口管理 ---------------- */
  const wins = new Map();
  let zTop = 10;
  let seq = 0;
  let cascade = 0;

  function focusWindow(id) {
    const w = wins.get(id);
    if (!w) return;
    wins.forEach((other) => other.el.classList.remove("active"));
    w.el.classList.add("active");
    w.el.style.zIndex = ++zTop;
    wins.forEach((other) => {
      if (other.taskBtn) other.taskBtn.classList.toggle("active", other === w && !other.minimized);
    });
  }

  function createWindow(opts) {
    const id = opts.id || "win" + ++seq;
    if (wins.has(id)) {
      focusWindow(id);
      return wins.get(id);
    }

    const el = document.createElement("div");
    el.className = "window";
    el.dataset.id = id;
    el.style.left = 48 + (cascade % 4) * 46 + "px";
    el.style.top = 28 + (cascade % 4) * 40 + "px";
    el.style.width = (opts.w || 420) + "px";
    if (opts.autoHeight) el.classList.add("autoh");
    else el.style.height = (opts.h || 300) + "px";
    cascade++;

    el.innerHTML =
      '<div class="titlebar">' +
      '<span class="t-ico">' + (I[opts.icon] || I.folder) + "</span>" +
      '<span class="t-title">' + opts.title + "</span>" +
      '<button class="tb-btn min" title="最小化">_</button>' +
      '<button class="tb-btn max" title="最大化">□</button>' +
      '<button class="tb-btn close" title="关闭">×</button>' +
      "</div>" +
      '<div class="win-inner"></div>';

    const inner = $(".win-inner", el);
    $("#windows").appendChild(el);

    const rec = { id, el, title: opts.title, icon: opts.icon, minimized: false, maximized: false, prev: null, taskBtn: null, autoh: !!opts.autoHeight };
    wins.set(id, rec);

    if (typeof opts.mount === "function") opts.mount(inner, rec);
    wireMenus(el);

    /* 拖拽 */
    const bar = $(".titlebar", el);
    let drag = null;
    bar.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".tb-btn")) return;
      focusWindow(id);
      if (rec.maximized) return;
      drag = { x: e.clientX, y: e.clientY, l: el.offsetLeft, t: el.offsetTop };
      bar.setPointerCapture(e.pointerId);
    });
    bar.addEventListener("pointermove", (e) => {
      if (!drag) return;
      let nx = drag.l + (e.clientX - drag.x);
      let ny = drag.t + (e.clientY - drag.y);
      nx = Math.max(-el.offsetWidth + 90, Math.min(nx, window.innerWidth - 90));
      ny = Math.max(0, Math.min(ny, window.innerHeight - 64));
      el.style.left = nx + "px";
      el.style.top = ny + "px";
    });
    bar.addEventListener("pointerup", () => (drag = null));
    bar.addEventListener("pointercancel", () => (drag = null));

    bar.addEventListener("dblclick", (e) => {
      if (e.target.closest(".tb-btn")) return;
      toggleMax(rec);
    });

    /* 按钮 */
    $(".tb-btn.min", el).addEventListener("click", () => minimize(rec));
    $(".tb-btn.max", el).addEventListener("click", () => toggleMax(rec));
    $(".tb-btn.close", el).addEventListener("click", () => closeWindow(rec));

    el.addEventListener("pointerdown", () => focusWindow(id));

    /* 任务栏按钮 */
    const taskBtn = document.createElement("button");
    taskBtn.className = "task-btn";
    taskBtn.innerHTML =
      '<span class="t-ico">' + (I[opts.icon] || I.folder) + '</span><span class="t-txt">' + opts.title + "</span>";
    taskBtn.addEventListener("click", () => {
      if (rec.minimized) {
        restore(rec);
      } else if (el.classList.contains("active")) {
        minimize(rec);
      } else {
        focusWindow(id);
      }
    });
    $("#tasks").appendChild(taskBtn);
    rec.taskBtn = taskBtn;

    focusWindow(id);
    return rec;
  }

  function minimize(rec) {
    rec.minimized = true;
    rec.el.style.display = "none";
    rec.taskBtn.classList.remove("active");
    const others = [...wins.values()].filter((w) => !w.minimized && w !== rec);
    if (others.length) focusWindow(others[others.length - 1].id);
    else wins.forEach((w) => w.el.classList.remove("active"));
  }

  function restore(rec) {
    rec.minimized = false;
    rec.el.style.display = "flex";
    focusWindow(rec.id);
  }

  function toggleMax(rec) {
    const el = rec.el;
    if (!rec.maximized) {
      rec.prev = { l: el.style.left, t: el.style.top, w: el.style.width, h: el.style.height };
      el.classList.remove("autoh");
      el.style.left = "0px";
      el.style.top = "0px";
      el.style.width = "100%";
      el.style.height = "100%";
      rec.maximized = true;
    } else {
      el.style.left = rec.prev.l;
      el.style.top = rec.prev.t;
      el.style.width = rec.prev.w;
      el.style.height = rec.prev.h;
      rec.maximized = false;
      if (rec.autoh) el.classList.add("autoh");
    }
  }

  function closeWindow(rec) {
    rec.el.remove();
    if (rec.taskBtn) rec.taskBtn.remove();
    wins.delete(rec.id);
    const rest = [...wins.values()].filter((w) => !w.minimized);
    if (rest.length) focusWindow(rest[rest.length - 1].id);
  }

  /* ---------------- 条目 HTML ---------------- */
  function itemHTML(iconName, label, attrs) {
    return (
      '<div class="item" ' + (attrs || "") + ">" +
      '<span class="ico">' + (I[iconName] || I.folder) + "</span>" +
      '<span class="lbl">' + label + "</span>" +
      "</div>"
    );
  }

  function selectable(container) {
    container.addEventListener("click", (e) => {
      const it = e.target.closest(".item");
      $$(".item", container).forEach((x) => x.classList.remove("sel"));
      if (it) it.classList.add("sel");
    });
  }

  /* ---------------- 各应用程序 ---------------- */
  const APPS = {};

  /* 我的电脑 */
  APPS.mycomputer = {
    title: "我的电脑",
    icon: "computer",
    w: 480,
    h: 340,
    mount(el) {
      const folders = {
        "A:": { title: "3.5 软盘 (A:)", items: [] },
        "C:": {
          title: "本地磁盘 (C:)",
          items: [
            ["folder", "Program Files"],
            ["folder", "WINDOWS"],
            ["folder", "My Documents"],
            ["folder", "Python314"],
            ["notepad", "AUTOEXEC.BAT"],
            ["notepad", "CONFIG.SYS"],
          ],
        },
        "D:": {
          title: "本地磁盘 (D:)",
          items: [
            ["folder", "Game"],
            ["folder", "Software"],
            ["folder", "Movie"],
          ],
        },
        "E:": {
          title: "本地磁盘 (E:)",
          items: [
            ["folder", "视频"],
            ["folder", "Win98Sim"],
          ],
        },
      };

      el.innerHTML =
        menuBar([
          { label: "文件", items: [{ label: "关闭", action: () => closeCurrent() }] },
          { label: "编辑", items: [{ label: "全选", action: () => {} }] },
          {
            label: "查看",
            items: [
              { label: "大图标", action: () => {} },
              { label: "小图标", action: () => {} },
              { sep: true },
              { label: "刷新", action: () => {} },
            ],
          },
          {
            label: "帮助",
            items: [{ label: "关于 Windows 98", action: () => openAbout() }],
          },
        ]) +
        '<div class="content">' +
        '<div class="drive-view">' +
        itemHTML("floppy", "3.5 软盘 (A:)", 'data-folder="A:"') +
        itemHTML("drive", "本地磁盘 (C:)", 'data-folder="C:"') +
        itemHTML("drive", "本地磁盘 (D:)", 'data-folder="D:"') +
        itemHTML("drive", "本地磁盘 (E:)", 'data-folder="E:"') +
        itemHTML("cd", "光盘 (F:)", 'data-folder="F:"') +
        itemHTML("settings", "控制面板", 'data-folder="CP"') +
        "</div></div>" +
        '<div class="statusbar"><div class="status-cell">6 个对象</div>' +
        '<div class="status-cell small">可用空间 205 MB</div></div>';

      const view = $(".drive-view", el);
      selectable(view);
      view.addEventListener("dblclick", (e) => {
        const it = e.target.closest(".item");
        if (!it) return;
        const key = it.dataset.folder;
        if (key === "CP") return openControlPanel();
        if (key === "F:") {
          return showDialog({ title: "光盘 (F:)", text: "驱动器中没有磁盘。请插入磁盘后重试。", icon: "warn" });
        }
        const f = folders[key];
        if (!f) return;
        openFolder(f.title, f.items);
      });
    },
  };

  function closeCurrent() {
    const active = [...wins.values()].find((w) => w.el.classList.contains("active"));
    if (active) closeWindow(active);
  }

  /* 文件夹窗口 */
  function openFolder(title, items) {
    createWindow({
      id: "folder-" + ++seq,
      title,
      icon: "folder",
      w: 460,
      h: 320,
      mount(el) {
        const body = items.length
          ? items.map(([ic, name]) => itemHTML(ic, name)).join("")
          : '<div style="padding:14px;color:#404040">该文件夹是空的。</div>';
        el.innerHTML =
          menuBar([
            { label: "文件", items: [{ label: "关闭", action: () => {} }] },
            { label: "编辑", items: [{ label: "全选", action: () => {} }] },
            { label: "查看", items: [{ label: "刷新", action: () => {} }] },
            { label: "帮助", items: [{ label: "关于 Windows 98", action: () => openAbout() }] },
          ]) +
          '<div class="content"><div class="drive-view">' + body + "</div></div>" +
          '<div class="statusbar"><div class="status-cell">' + items.length + " 个对象</div>" +
          '<div class="status-cell small">样品版本</div></div>';
        selectable($(".drive-view", el));
      },
    });
  }

  /* 我的文档（直接开文件夹窗口，不单独建窗口壳） */
  function openDocuments() {
    openFolder("我的文档", [
      ["notepad", "记事本.txt"],
      ["folder", "图片"],
      ["folder", "存档"],
    ]);
  }

  /* 网上邻居 */
  APPS.network = {
    title: "网上邻居",
    icon: "network",
    w: 440,
    h: 300,
    mount(el) {
      el.innerHTML =
        menuBar([{ label: "文件", items: [{ label: "关闭", action: () => {} }] }]) +
        '<div class="content"><div class="drive-view">' +
        itemHTML("computer", "整个网络") +
        itemHTML("network", "邻近的计算机") +
        "</div></div>" +
        '<div class="statusbar"><div class="status-cell">2 个对象</div></div>';
      selectable($(".drive-view", el));
    },
  };

  /* 回收站 */
  APPS.recycle = {
    title: "回收站",
    icon: "recycle",
    w: 420,
    h: 280,
    mount(el) {
      el.innerHTML =
        menuBar([{ label: "文件", items: [{ label: "清空回收站", action: () => {} }] }]) +
        '<div class="content"><div class="drive-view">' +
        '<div style="padding:14px;color:#404040">回收站是空的。</div>' +
        "</div></div>" +
        '<div class="statusbar"><div class="status-cell">0 个对象</div></div>';
    },
  };

  /* 控制面板 */
  function openControlPanel() {
    createWindow({
      id: "controlpanel",
      title: "控制面板",
      icon: "settings",
      w: 480,
      h: 350,
      mount(el) {
        const items = [
          ["display", "显示"], ["speaker", "声音"], ["network", "网络"], ["computer", "系统"],
          ["addremove", "添加/删除程序"], ["clock", "日期/时间"], ["keyboard", "键盘"],
          ["mouse", "鼠标"], ["font", "字体"], ["printer", "打印机"],
        ];
        el.innerHTML =
          menuBar([
            { label: "文件", items: [{ label: "关闭", action: () => closeCurrent() }] },
            { label: "编辑", items: [{ label: "全选", action: () => {} }] },
            { label: "查看", items: [{ label: "刷新", action: () => {} }] },
            { label: "帮助", items: [{ label: "关于 Windows 98", action: () => openAbout() }] },
          ]) +
          '<div class="content"><div class="drive-view">' +
          items.map(([ic, name]) => itemHTML(ic, name, 'data-cp="' + name + '"')).join("") +
          "</div></div>" +
          '<div class="statusbar"><div class="status-cell">' + items.length + " 个对象</div>" +
          '<div class="status-cell small">样品版本</div></div>';

        const view = $(".drive-view", el);
        selectable(view);
        view.addEventListener("dblclick", (e) => {
          const it = e.target.closest(".item");
          if (!it) return;
          const name = it.dataset.cp;
          if (name === "系统") return openSystemProps();
          if (name === "显示") return openDisplayProps();
          if (name === "日期/时间") {
            const d = new Date();
            return showDialog({
              title: "日期/时间 属性",
              icon: "clock",
              text: "当前时间：<b>" + d.toLocaleString("zh-CN") + "</b><br>（样品版本不能修改系统时间）",
            });
          }
          showDialog({ title: name + " 属性", icon: "info", text: "该设置项在样品版本中还没有实现。" });
        });
      },
    });
  }

  /* 显示属性 */
  function openDisplayProps() {
    const desktop = $("#desktop");
    const old = desktop.style.background || "";
    const colors = [
      ["#008080", "青绿"],
      ["#3a6ea5", "蓝色"],
      ["#4a4a4a", "深灰"],
      ["#5a7d4f", "橄榄"],
      ["#7b3f5e", "紫红"],
    ];
    const dlg = showDialog({
      title: "显示 属性",
      icon: "settings",
      text:
        '<div style="font-size:11px;color:#333;margin-bottom:8px">背景：选择一种桌面颜色</div>' +
        '<div style="display:flex;gap:8px">' +
        colors
          .map(
            ([c, n], i) =>
              '<button class="swatch-btn" data-color="' + c + '" title="' + n + '" ' +
              'style="width:44px;height:34px;background:' + c + ';border:1px solid #000;padding:0"></button>'
          )
          .join("") +
        "</div>" +
        '<div style="margin-top:10px;font-size:11px;color:#666">样品版本只做了背景颜色，其它选项卡还没做。</div>',
      buttons: [
        { label: "确定" },
        { label: "取消", action: () => (desktop.style.background = old) },
      ],
    });
    $$(".swatch-btn", dlg).forEach((b) =>
      b.addEventListener("click", () => (desktop.style.background = b.dataset.color))
    );
  }

  /* 系统属性 */
  function openSystemProps() {
    fetch("/api/system")
      .then((r) => r.json())
      .then((s) => {
        showDialog({
          title: "系统属性",
          icon: "computer",
          text:
            "<b>" + s.app + "</b><br>版本 " + s.version + "（" + s.build + "）<hr>" +
            '<div class="kv"><b>Python</b><span>' + s.python + "</span></div>" +
            '<div class="kv"><b>Flask</b><span>' + s.flask + "</span></div>" +
            '<div class="kv"><b>服务器时间</b><span>' + s.server_time + "</span></div>" +
            '<div class="kv"><b>内存</b><span>' + s.memory + "</span></div>",
        });
      })
      .catch(() => {
        showDialog({ title: "系统属性", text: "无法连接 Flask 后端。", icon: "warn" });
      });
  }

  /* 记事本 */
  APPS.notepad = {
    title: "无标题 - 记事本",
    icon: "notepad",
    w: 540,
    h: 400,
    mount(el, rec) {
      el.innerHTML =
        menuBar([
          {
            label: "文件",
            items: [
              { label: "新建", action: () => $(".np-area", el).value = "" },
              { label: "打开(读取存档)", action: () => loadNote(el, rec) },
              { label: "保存", action: () => saveNote(el, rec) },
              { sep: true },
              { label: "退出", action: () => closeWindow(rec) },
            ],
          },
          {
            label: "编辑",
            items: [
              { label: "全选", action: () => { const t = $(".np-area", el); t.focus(); t.select(); } },
              { label: "时间/日期", action: () => insertTime(el) },
            ],
          },
          {
            label: "帮助",
            items: [
              { label: "关于记事本", action: () => showDialog({ title: "关于记事本", icon: "notepad", text: "记事本（样品版）<br>内容会保存到 <code>data/notes.txt</code>。" }) },
            ],
          },
        ]) +
        '<div class="content sunken" style="padding:1px">' +
        '<textarea class="np-area" spellcheck="false" placeholder="在这里打字，文件 -> 保存 会写到服务器。"></textarea>' +
        "</div>" +
        '<div class="statusbar"><div class="status-cell" data-role="msg">就绪</div>' +
        '<div class="status-cell small">UTF-8</div></div>';

      const area = $(".np-area", el);
      const msg = $('[data-role="msg"]', el);
      area.addEventListener("input", () => (msg.textContent = "已修改"));

      const api = { area, msg, rec };
      el._notepad = api;

      fetch("/api/notes")
        .then((r) => r.json())
        .then((d) => {
          if (d.text) {
            area.value = d.text;
            msg.textContent = "已载入 " + d.bytes + " 字节";
          }
        })
        .catch(() => (msg.textContent = "后端未连接"));
    },
  };

  function saveNote(el, rec) {
    const api = el._notepad;
    if (!api) return;
    fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: api.area.value }),
    })
      .then((r) => r.json())
      .then((d) => {
        api.msg.textContent = d.ok ? "已保存 " + d.bytes + " 字节 / " + d.saved_at : "保存失败";
      })
      .catch(() => (api.msg.textContent = "保存失败：后端未连接"));
  }

  function loadNote(el, rec) {
    const api = el._notepad;
    if (!api) return;
    fetch("/api/notes")
      .then((r) => r.json())
      .then((d) => {
        api.area.value = d.text || "";
        api.msg.textContent = d.saved_at ? "已载入（保存于 " + d.saved_at + "）" : "存档为空";
      });
  }

  function insertTime(el) {
    const area = $(".np-area", el);
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    const stamp = d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds());
    area.setRangeText(stamp, area.selectionStart, area.selectionEnd, "end");
    area.focus();
  }

  /* 计算器 */
  APPS.calc = {
    title: "计算器",
    icon: "calc",
    w: 252,
    h: 288,
    autoHeight: true,
    mount(el) {
      const keys = [
        ["C", "C"], ["CE", "CE"], ["←", "BACK"], ["÷", "/"],
        ["7", "7"], ["8", "8"], ["9", "9"], ["×", "*"],
        ["4", "4"], ["5", "5"], ["6", "6"], ["−", "-"],
        ["1", "1"], ["2", "2"], ["3", "3"], ["+", "+"],
        ["±", "NEG"], ["0", "0"], [".", "."], ["=", "="],
      ];
      el.innerHTML =
        '<div class="content" style="padding:3px"><div class="calc">' +
        '<div class="calc-display">0.</div><div class="calc-grid">' +
        keys
          .map(
            ([label, k]) =>
              '<button class="calc-btn' + (["C", "CE", "←", "="].includes(label) ? " red" : "") + '" data-k="' + k + '">' + label + "</button>"
          )
          .join("") +
        "</div></div></div>";

      const disp = $(".calc-display", el);
      let cur = "0.", prev = null, op = null, fresh = true;

      const show = (v) => (disp.textContent = v);
      const num = (s) => parseFloat(s.replace(/\.$/, "")) || 0;

      function calc(a, b, o) {
        switch (o) {
          case "+": return a + b;
          case "-": return a - b;
          case "*": return a * b;
          case "/": return b === 0 ? NaN : a / b;
          default: return b;
        }
      }

      $$(".calc-btn", el).forEach((btn) => {
        btn.addEventListener("click", () => {
          const k = btn.dataset.k;
          if (/^[0-9]$/.test(k) || k === ".") {
            if (fresh) {
              cur = k === "." ? "0." : k;
              fresh = false;
            } else {
              if (k === "." && cur.includes(".")) return;
              cur += k;
            }
            show(cur);
            return;
          }
          if (k === "C") { cur = "0."; prev = null; op = null; fresh = true; show(cur); return; }
          if (k === "CE") { cur = "0."; fresh = true; show(cur); return; }
          if (k === "BACK") {
            cur = cur.length > 1 ? cur.slice(0, -1) : "0.";
            show(cur);
            return;
          }
          if (k === "NEG") {
            cur = cur.startsWith("-") ? cur.slice(1) : "-" + cur;
            show(cur);
            return;
          }
          if (k === "=") {
            if (op !== null && prev !== null) {
              const r = calc(prev, num(cur), op);
              cur = isNaN(r) ? "错误" : String(Math.round(r * 1e10) / 1e10) + ".";
              prev = null;
              op = null;
              fresh = true;
              show(cur);
            }
            return;
          }
          // 运算符
          if (op !== null && prev !== null && !fresh) {
            const r = calc(prev, num(cur), op);
            prev = r;
            cur = String(Math.round(r * 1e10) / 1e10);
          } else {
            prev = num(cur);
          }
          op = k;
          fresh = true;
          show(String(prev));
        });
      });
    },
  };

  /* 扫雷 */
  APPS.mine = {
    title: "扫雷",
    icon: "mine",
    w: 206,
    h: 262,
    autoHeight: true,
    mount(el) {
      const W = 9, H = 9, MINES = 10;
      let grid, over, started, flags, opened, timer, sec;

      const faces = {
        smile: svg('<circle cx="16" cy="16" r="13" fill="#ffd93b" stroke="#000"/><circle cx="11" cy="13" r="2" fill="#000"/><circle cx="21" cy="13" r="2" fill="#000"/><path d="M9 20c2 3 12 3 14 0" fill="none" stroke="#000" stroke-width="2"/>'),
        oh: svg('<circle cx="16" cy="16" r="13" fill="#ffd93b" stroke="#000"/><circle cx="11" cy="13" r="2" fill="#000"/><circle cx="21" cy="13" r="2" fill="#000"/><circle cx="16" cy="21" r="3" fill="none" stroke="#000" stroke-width="2"/>'),
        dead: svg('<circle cx="16" cy="16" r="13" fill="#ffd93b" stroke="#000"/><path d="M8 10l6 6M14 10l-6 6M18 10l6 6M24 10l-6 6" stroke="#000" stroke-width="2"/><path d="M10 23c3-3 9-3 12 0" fill="none" stroke="#000" stroke-width="2"/>'),
        cool: svg('<circle cx="16" cy="16" r="13" fill="#ffd93b" stroke="#000"/><path d="M5 13h9v4H5zM18 13h9v4h-9z" fill="#000"/><path d="M14 14h4" stroke="#000" stroke-width="2"/><path d="M10 22c3 2 9 2 12 0" fill="none" stroke="#000" stroke-width="2"/>'),
      };

      el.innerHTML =
        menuBar([
          { label: "游戏", items: [{ label: "开局", action: () => reset() }, { sep: true }, { label: "退出", action: () => {} }] },
          {
            label: "帮助",
            items: [
              { label: "玩法", action: () => showDialog({ title: "扫雷", text: "左键翻开格子，右键插旗。<br>数字表示周围 8 格里有几颗雷。翻完所有非雷格子即获胜。", icon: "mine" }) },
            ],
          },
        ]) +
        '<div class="content" style="overflow:auto"><div class="mine">' +
        '<div class="mine-top"><div class="mine-num" data-role="left">010</div>' +
        '<button class="mine-face" data-role="face">' + faces.smile + "</button>" +
        '<div class="mine-num" data-role="time">000</div></div>' +
        '<div class="mine-field" data-role="field"></div>' +
        "</div></div>";

      const field = $('[data-role="field"]', el);
      const leftEl = $('[data-role="left"]', el);
      const timeEl = $('[data-role="time"]', el);
      const faceEl = $('[data-role="face"]', el);

      const pad = (n) => String(Math.max(0, Math.min(999, n))).padStart(3, "0");

      function reset() {
        clearInterval(timer);
        timer = null;
        sec = 0;
        grid = [];
        over = false;
        started = false;
        flags = 0;
        opened = 0;
        for (let y = 0; y < H; y++) {
          const row = [];
          for (let x = 0; x < W; x++) row.push({ mine: false, open: false, flag: false, n: 0 });
          grid.push(row);
        }
        timeEl.textContent = "000";
        leftEl.textContent = pad(MINES);
        faceEl.innerHTML = faces.smile;
        render();
      }

      function neighbors(x, y) {
        const out = [];
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) {
            if (!dx && !dy) continue;
            const nx = x + dx, ny = y + dy;
            if (nx >= 0 && nx < W && ny >= 0 && ny < H) out.push([nx, ny]);
          }
        return out;
      }

      function place(sx, sy) {
        let placed = 0;
        const safe = new Set([sy * W + sx, ...neighbors(sx, sy).map(([x, y]) => y * W + x)]);
        while (placed < MINES) {
          const idx = Math.floor(Math.random() * W * H);
          if (safe.has(idx)) continue;
          const y = Math.floor(idx / W), x = idx % W;
          if (grid[y][x].mine) continue;
          grid[y][x].mine = true;
          placed++;
        }
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++)
            grid[y][x].n = neighbors(x, y).filter(([nx, ny]) => grid[ny][nx].mine).length;
      }

      function startTimer() {
        timer = setInterval(() => {
          sec++;
          timeEl.textContent = pad(sec);
        }, 1000);
      }

      function open(x, y) {
        const c = grid[y][x];
        if (c.open || c.flag || over) return;
        c.open = true;
        opened++;
        if (c.mine) return lose(x, y);
        if (c.n === 0) neighbors(x, y).forEach(([nx, ny]) => open(nx, ny));
      }

      function lose(bx, by) {
        over = true;
        clearInterval(timer);
        faceEl.innerHTML = faces.dead;
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++) if (grid[y][x].mine) grid[y][x].open = true;
        render(bx, by);
      }

      function win() {
        over = true;
        clearInterval(timer);
        faceEl.innerHTML = faces.cool;
        leftEl.textContent = "000";
        render();
      }

      function checkWin() {
        if (!over && opened === W * H - MINES) win();
      }

      function render(boomX, boomY) {
        let html = "";
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++) {
            const c = grid[y][x];
            const boom = boomX === x && boomY === y;
            let cls = "cell", inner = "";
            if (c.open) {
              cls += " open";
              if (c.mine) {
                inner = I.mine;
                if (boom) cls += " boom";
              } else if (c.n > 0) {
                cls += " c" + c.n;
                inner = c.n;
              }
            } else if (c.flag) {
              inner = I.flagIcon;
            }
            html += '<div class="' + cls + '" data-x="' + x + '" data-y="' + y + '">' + inner + "</div>";
          }
        field.innerHTML = html;
      }

      field.addEventListener("mousedown", (e) => {
        const cell = e.target.closest(".cell");
        if (!cell || over) return;
        if (e.button === 2) return;
        faceEl.innerHTML = faces.oh;
      });

      field.addEventListener("mouseup", (e) => {
        const cell = e.target.closest(".cell");
        if (!cell || over) return;
        if (e.button === 2) return;
        faceEl.innerHTML = faces.smile;
        const x = +cell.dataset.x, y = +cell.dataset.y;
        if (grid[y][x].flag) return;
        if (!started) {
          started = true;
          place(x, y);
          startTimer();
        }
        open(x, y);
        render();
        checkWin();
        leftEl.textContent = pad(MINES - flags);
      });

      field.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        const cell = e.target.closest(".cell");
        if (!cell || over) return;
        const x = +cell.dataset.x, y = +cell.dataset.y;
        const c = grid[y][x];
        if (c.open) return;
        c.flag = !c.flag;
        flags += c.flag ? 1 : -1;
        leftEl.textContent = pad(MINES - flags);
        render();
      });

      faceEl.addEventListener("click", reset);
      field.addEventListener("mousedown", (e) => e.preventDefault());
      reset();
    },
  };

  /* 画图 */
  const PALETTE = [
    "#000000", "#808080", "#800000", "#808000", "#008000", "#008080", "#000080", "#800080",
    "#808040", "#004040", "#0080ff", "#004080", "#8000ff", "#804000",
    "#ffffff", "#c0c0c0", "#ff0000", "#ffff00", "#00ff00", "#00ffff", "#0000ff", "#ff00ff",
    "#ffff80", "#00ff80", "#80ffff", "#8080ff", "#ff0080", "#ff8040",
  ];

  const TOOL_ICON = {
    pencil: svg('<path d="M5 27l2-6 14-14 4 4-14 14z" fill="#e8d9a0" stroke="#000"/><path d="M5 27l2-6 4 4z" fill="#333" stroke="#000"/>'),
    brush: svg('<path d="M6 26c-2-4 1-7 4-7l3 3c0 3-3 6-7 4z" fill="#8b5a2b" stroke="#000"/><path d="M11 20l11-11 4 4-11 11z" fill="#c9a86a" stroke="#000"/>'),
    eraser: svg('<rect x="9" y="12" width="15" height="8" transform="rotate(-35 16 16)" fill="#f0a0a0" stroke="#000"/>'),
    fill: svg('<path d="M7 15l9-9 9 9-9 9z" fill="#c0c0c0" stroke="#000"/><path d="M24 16c2 3 3 4 3 6a3 3 0 0 1-6 0c0-2 1-3 3-6z" fill="#3f72d8" stroke="#000"/>'),
    line: svg('<path d="M6 26L26 6" stroke="#000" stroke-width="2"/>'),
    rect: svg('<rect x="6" y="9" width="20" height="14" fill="none" stroke="#000" stroke-width="2"/>'),
    rrect: svg('<rect x="6" y="9" width="20" height="14" rx="5" fill="none" stroke="#000" stroke-width="2"/>'),
    ellipse: svg('<ellipse cx="16" cy="16" rx="10" ry="7" fill="none" stroke="#000" stroke-width="2"/>'),
    text: svg('<text x="16" y="24" font-size="21" font-family="Times New Roman, serif" fill="#000" text-anchor="middle">A</text>'),
    pick: svg('<path d="M6 26l2-5 10-10 3 3-10 10z" fill="#c0c0c0" stroke="#000"/><path d="M18 9l4-4 4 4-4 4z" fill="#7fd4ff" stroke="#000"/>'),
  };

  function hexToRgb(hex) {
    const v = hex.replace("#", "");
    return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)];
  }

  /* ============================================================
     扑克牌通用
     ============================================================ */
  const SUIT_CH = ["♠", "♥", "♦", "♣"];
  const RANK_CH = ["", "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  const isRedCard = (c) => c.s === 1 || c.s === 2;

  function faceCard(c, attrs, cls) {
    return (
      '<div class="sol-card ' + (isRedCard(c) ? "red" : "black") + (cls ? " " + cls : "") + '"' + (attrs || "") + ">" +
      '<span class="r">' + RANK_CH[c.r] + "</span>" +
      '<span class="s">' + SUIT_CH[c.s] + "</span>" +
      '<span class="big">' + SUIT_CH[c.s] + "</span>" +
      "</div>"
    );
  }
  function backCard(attrs) {
    return '<div class="sol-card back"' + (attrs || "") + "></div>";
  }
  function shuffledDeck() {
    const d = [];
    for (let s = 0; s < 4; s++) for (let r = 1; r <= 13; r++) d.push({ r, s, up: true });
    for (let i = d.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = d[i];
      d[i] = d[j];
      d[j] = t;
    }
    return d;
  }
  function isRun(cards) {
    for (let i = 1; i < cards.length; i++) {
      if (cards[i - 1].r !== cards[i].r + 1) return false;
      if (isRedCard(cards[i - 1]) === isRedCard(cards[i])) return false;
    }
    return true;
  }

  /* ============================================================
     纸牌（Klondike）
     ============================================================ */
  APPS.solitaire = {
    title: "纸牌",
    icon: "cards",
    w: 596,
    h: 476,
    mount(el, rec) {
      let draw3 = true;
      let stock = [], waste = [], found = [[], [], [], []];
      let cols = [[], [], [], [], [], [], []];
      let history = [];
      let done = false;
      let drag = null;

      el.innerHTML =
        menuBar([
          {
            label: "游戏",
            items: [
              { label: "发牌", action: () => deal() },
              { label: "撤销", action: () => undo() },
              { sep: true },
              { label: "一次翻一张", action: () => { draw3 = false; deal(); } },
              { label: "一次翻三张", action: () => { draw3 = true; deal(); } },
              { sep: true },
              { label: "退出", action: () => closeWindow(rec) },
            ],
          },
          {
            label: "帮助",
            items: [
              {
                label: "玩法",
                action: () =>
                  showDialog({
                    title: "纸牌",
                    icon: "cards",
                    text:
                      "目标：把四种花色从 A 排到 K 收进右上角。<br>" +
                      "牌桌上要深浅交替、点数递减才能叠放，空列只放 K。<br>" +
                      "把牌拖到右上角花色位就收走，双击卡片也能直接送上去。",
                    buttons: [{ label: "确定" }],
                  }),
              },
            ],
          },
        ]) +
        '<div class="content sol" data-role="board">' +
        '<div class="sol-top">' +
        '<div class="sol-stock" data-drop="stock" data-role="stock"></div>' +
        '<div class="sol-waste" data-drop="waste" data-role="waste"></div>' +
        '<div class="sol-gap"></div>' +
        '<div class="sol-founds">' +
        [0, 1, 2, 3]
          .map(
            (i) =>
              '<div class="sol-slot" data-drop="found:' + i + '" data-role="found' + i + '"><i class="ph">' + SUIT_CH[i] + "</i></div>"
          )
          .join("") +
        "</div></div>" +
        '<div class="sol-cols">' +
        [0, 1, 2, 3, 4, 5, 6]
          .map((i) => '<div class="sol-col" data-drop="col:' + i + '" data-role="col' + i + '"></div>')
          .join("") +
        "</div></div>";

      const board = $('[data-role="board"]', el);
      const stockEl = $('[data-role="stock"]', el);
      const wasteEl = $('[data-role="waste"]', el);
      const colEls = [], foundEls = [];
      for (let i = 0; i < 7; i++) colEls.push($('[data-role="col' + i + '"]', el));
      for (let i = 0; i < 4; i++) foundEls.push($('[data-role="found' + i + '"]', el));

      function deal() {
        const d = shuffledDeck();
        stock = [];
        waste = [];
        found = [[], [], [], []];
        cols = [[], [], [], [], [], [], []];
        history = [];
        done = false;
        for (let i = 0; i < 7; i++) {
          for (let j = 0; j <= i; j++) {
            const c = d.pop();
            c.up = j === i;
            cols[i].push(c);
          }
        }
        stock = d;
        render();
      }

      function render() {
        stockEl.innerHTML = stock.length
          ? stock.slice(-3).map((c, i) => backCard(' style="left:' + i + 'px"')).join("")
          : '<div class="sol-slot recycle" data-drop="stock">↻</div>';

        const w3 = waste.slice(-3);
        const base = waste.length - w3.length;
        wasteEl.innerHTML = w3
          .map((c, i) => faceCard(c, ' data-x="waste:' + (base + i) + '" style="left:' + i * 13 + 'px"'))
          .join("");

        foundEls.forEach((fe, i) => {
          const f = found[i];
          fe.innerHTML =
            '<i class="ph">' + SUIT_CH[i] + "</i>" +
            (f.length ? faceCard(f[f.length - 1], ' data-x="found:' + i + ":" + (f.length - 1) + '"') : "");
          fe.classList.toggle("filled", f.length > 0);
        });

        colEls.forEach((ce, i) => {
          const pile = cols[i];
          const off = pile.length > 1 ? Math.min(16, Math.max(5, Math.floor(222 / (pile.length - 1)))) : 0;
          ce.innerHTML = pile
            .map((c, j) => {
              const pos = ' style="top:' + j * off + 'px"';
              return c.up ? faceCard(c, ' data-x="col:' + i + ":" + j + '"' + pos) : backCard(pos);
            })
            .join("");
        });
      }

      function snapshot() {
        return JSON.stringify({ stock: stock, waste: waste, found: found, cols: cols });
      }
      function undo() {
        if (!history.length) return;
        const o = JSON.parse(history.pop());
        stock = o.stock;
        waste = o.waste;
        found = o.found;
        cols = o.cols;
        done = false;
        render();
      }

      function srcOf(str) {
        const p = String(str).split(":");
        if (p[0] === "col") return { type: "col", i: +p[1], j: +p[2] };
        if (p[0] === "waste") return { type: "waste", i: 0, j: +p[1] };
        return { type: "found", i: +p[1], j: +p[2] };
      }

      function canToCol(cards, idx) {
        const pile = cols[idx];
        const c = cards[0];
        if (!pile.length) return c.r === 13;
        const t = pile[pile.length - 1];
        return !!t.up && t.r === c.r + 1 && isRedCard(t) !== isRedCard(c);
      }
      function canToFound(cards, idx) {
        if (cards.length !== 1) return false;
        const c = cards[0], f = found[idx];
        if (!f.length) return c.r === 1;
        const t = f[f.length - 1];
        return t.s === c.s && c.r === t.r + 1;
      }

      function takeOut(src, n) {
        if (src.type === "col") cols[src.i].splice(cols[src.i].length - n, n);
        else if (src.type === "waste") waste.splice(waste.length - n, n);
        else found[src.i].splice(found[src.i].length - n, n);
      }
      function flipTop(src) {
        if (src.type !== "col") return;
        const pile = cols[src.i];
        if (pile.length && !pile[pile.length - 1].up) pile[pile.length - 1].up = true;
      }

      function applyMove(src, cards, drop) {
        const p = drop.split(":");
        const idx = +p[1];
        const before = snapshot();
        if (p[0] === "col") {
          if (src.type === "col" && src.i === idx) return false;
          if (!canToCol(cards, idx)) return false;
          takeOut(src, cards.length);
          cols[idx] = cols[idx].concat(cards);
        } else if (p[0] === "found") {
          if (src.type === "found") return false;
          if (!canToFound(cards, idx)) return false;
          takeOut(src, 1);
          found[idx] = found[idx].concat(cards[0]);
        } else return false;
        flipTop(src);
        history.push(before);
        if (history.length > 60) history.shift();
        render();
        checkWin();
        return true;
      }

      function checkWin() {
        if (done) return;
        if (found.every((f) => f.length === 13)) {
          done = true;
          setTimeout(function () {
            showDialog({
              title: "纸牌",
              icon: "cards",
              text: "您赢了！<br>整副牌都收上去了。",
              buttons: [{ label: "再来一局", action: () => deal() }, { label: "关闭" }],
            });
          }, 300);
        }
      }

      function onMove(e) {
        if (!drag) return;
        drag.gh.style.left = e.clientX - drag.dx + "px";
        drag.gh.style.top = e.clientY - drag.dy + "px";
        if (!drag.moved && Math.abs(e.clientX - drag.x0) + Math.abs(e.clientY - drag.y0) > 4) drag.moved = true;
      }
      function onUp(e) {
        if (!drag) return;
        const d = drag;
        drag = null;
        d.gh.remove();
        d.hide.forEach((n) => (n.style.visibility = ""));
        if (!d.moved) return;
        const hit = document.elementFromPoint(e.clientX, e.clientY);
        const zone = hit && hit.closest("[data-drop]");
        if (!zone) return;
        const drop = zone.dataset.drop;
        if (drop === "stock" || drop === "waste") return;
        applyMove(d.src, d.cards, drop);
      }
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);

      board.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        const cardEl = e.target.closest(".sol-card");
        if (!cardEl || !cardEl.dataset.x) return;
        const src = srcOf(cardEl.dataset.x);
        let cards;
        if (src.type === "col") {
          cards = cols[src.i].slice(src.j);
          if (!cards.length || !isRun(cards)) return;
        } else if (src.type === "waste") {
          if (src.j !== waste.length - 1) return;
          cards = [waste[waste.length - 1]];
        } else {
          const f = found[src.i];
          if (src.j !== f.length - 1) return;
          cards = [f[f.length - 1]];
        }
        const r = cardEl.getBoundingClientRect();
        const gh = document.createElement("div");
        gh.className = "sol-ghost";
        gh.style.left = r.left + "px";
        gh.style.top = r.top + "px";
        gh.innerHTML = cards.map((c, i) => faceCard(c, ' style="top:' + i * 16 + 'px"')).join("");
        document.body.appendChild(gh);

        let hide = [cardEl];
        if (src.type === "col") {
          const kids = Array.prototype.slice.call(cardEl.parentElement.children);
          hide = kids.slice(kids.indexOf(cardEl));
        }
        hide.forEach((n) => (n.style.visibility = "hidden"));

        drag = { src: src, cards: cards, gh: gh, x0: e.clientX, y0: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, moved: false, hide: hide };
      });

      board.addEventListener("dblclick", (e) => {
        const cardEl = e.target.closest(".sol-card");
        if (!cardEl || !cardEl.dataset.x) return;
        const src = srcOf(cardEl.dataset.x);
        let cards;
        if (src.type === "col") {
          if (src.j !== cols[src.i].length - 1) return;
          cards = [cols[src.i][src.j]];
        } else if (src.type === "waste") {
          if (src.j !== waste.length - 1) return;
          cards = [waste[waste.length - 1]];
        } else return;
        for (let i = 0; i < 4; i++) if (applyMove(src, cards, "found:" + i)) return;
      });

      stockEl.addEventListener("click", () => {
        if (stock.length) {
          const n = draw3 ? 3 : 1;
          for (let i = 0; i < n && stock.length; i++) waste.push(stock.pop());
        } else if (waste.length) {
          stock = waste.slice(0).reverse();
          waste = [];
        }
        render();
      });

      deal();
    },
  };

  /* ============================================================
     空当接龙（FreeCell）
     ============================================================ */
  APPS.freecell = {
    title: "空当接龙",
    icon: "freecell",
    w: 690,
    h: 470,
    mount(el, rec) {
      let cols = [[], [], [], [], [], [], [], []];
      let free = [null, null, null, null];
      let found = [[], [], [], []];
      let sel = null;
      let history = [];
      let done = false;

      el.innerHTML =
        menuBar([
          {
            label: "游戏",
            items: [
              { label: "发牌", action: () => deal() },
              { label: "撤销", action: () => undo() },
              { sep: true },
              { label: "退出", action: () => closeWindow(rec) },
            ],
          },
          {
            label: "帮助",
            items: [
              {
                label: "玩法",
                action: () =>
                  showDialog({
                    title: "空当接龙",
                    icon: "freecell",
                    text:
                      "牌全部明着摆开，左上四个空位各放一张，右上收 A 到 K。<br>" +
                      "点一张牌选中，再点目标位置放下（或者直接拖）。<br>" +
                      "空列能放任意牌，列里要深浅交替、点数递减。",
                    buttons: [{ label: "确定" }],
                  }),
              },
            ],
          },
        ]) +
        '<div class="content sol fc" data-role="board">' +
        '<div class="sol-top">' +
        [0, 1, 2, 3]
          .map((i) => '<div class="sol-slot fc-free" data-drop="free:' + i + '" data-role="free' + i + '"></div>')
          .join("") +
        '<div class="sol-gap"></div>' +
        [0, 1, 2, 3]
          .map(
            (i) =>
              '<div class="sol-slot" data-drop="found:' + i + '" data-role="found' + i + '"><i class="ph">' + SUIT_CH[i] + "</i></div>"
          )
          .join("") +
        "</div>" +
        '<div class="sol-cols">' +
        [0, 1, 2, 3, 4, 5, 6, 7]
          .map((i) => '<div class="sol-col" data-drop="col:' + i + '" data-role="col' + i + '"></div>')
          .join("") +
        "</div></div>";

      const board = $('[data-role="board"]', el);
      const colEls = [], freeEls = [], foundEls = [];
      for (let i = 0; i < 8; i++) colEls.push($('[data-role="col' + i + '"]', el));
      for (let i = 0; i < 4; i++) freeEls.push($('[data-role="free' + i + '"]', el));
      for (let i = 0; i < 4; i++) foundEls.push($('[data-role="found' + i + '"]', el));

      function deal() {
        const d = shuffledDeck();
        cols = [[], [], [], [], [], [], [], []];
        free = [null, null, null, null];
        found = [[], [], [], []];
        history = [];
        sel = null;
        done = false;
        for (let i = 0; i < 8; i++) {
          const n = i < 4 ? 7 : 6;
          for (let j = 0; j < n; j++) cols[i].push(d.pop());
        }
        render();
      }

      function render() {
        colEls.forEach((ce, i) => {
          const pile = cols[i];
          ce.innerHTML = pile
            .map((c, j) => {
              const on = sel && sel.type === "col" && sel.i === i && j >= sel.j;
              return faceCard(c, ' data-x="col:' + i + ":" + j + '" style="top:' + j * 20 + 'px"', on ? "sel" : "");
            })
            .join("");
        });
        freeEls.forEach((fe, i) => {
          const c = free[i];
          const on = sel && sel.type === "free" && sel.i === i;
          fe.innerHTML = c
            ? faceCard(c, ' data-x="free:' + i + '"', on ? "sel" : "")
            : '<i class="ph">□</i>';
        });
        foundEls.forEach((fe, i) => {
          const f = found[i];
          fe.innerHTML =
            '<i class="ph">' + SUIT_CH[i] + "</i>" +
            (f.length ? faceCard(f[f.length - 1], "", "") : "");
          fe.classList.toggle("filled", f.length > 0);
        });
      }

      function cardsOfSel() {
        if (!sel) return null;
        if (sel.type === "free") return free[sel.i] ? [free[sel.i]] : null;
        const run = cols[sel.i].slice(sel.j);
        return run.length ? run : null;
      }

      function maxMove() {
        const freeEmpty = free.filter((c) => !c).length;
        const emptyCols = cols.filter((c) => !c.length).length;
        return (freeEmpty + 1) * (emptyCols + 1);
      }

      function takeOutSel() {
        if (sel.type === "free") free[sel.i] = null;
        else cols[sel.i].splice(sel.j);
      }

      function move(drop) {
        const cards = cardsOfSel();
        if (!cards) return false;
        const p = drop.split(":");
        const t = p[0], idx = +p[1];
        const before = JSON.stringify({ cols: cols, free: free, found: found });
        if (t === "col") {
          if (sel.type === "col" && sel.i === idx) return false;
          const pile = cols[idx];
          if (pile.length) {
            const top = pile[pile.length - 1], c = cards[0];
            if (top.r !== c.r + 1 || isRedCard(top) === isRedCard(c)) return false;
          }
          if (cards.length > maxMove()) return false;
          takeOutSel();
          cols[idx] = cols[idx].concat(cards);
        } else if (t === "free") {
          if (cards.length !== 1 || free[idx]) return false;
          takeOutSel();
          free[idx] = cards[0];
        } else if (t === "found") {
          if (cards.length !== 1) return false;
          const f = found[idx], c = cards[0];
          const top = f[f.length - 1];
          if (top ? !(top.s === c.s && c.r === top.r + 1) : c.r !== 1) return false;
          takeOutSel();
          found[idx].push(c);
        } else return false;
        history.push(before);
        if (history.length > 60) history.shift();
        sel = null;
        render();
        checkWin();
        return true;
      }

      function undo() {
        if (!history.length) return;
        const o = JSON.parse(history.pop());
        cols = o.cols;
        free = o.free;
        found = o.found;
        sel = null;
        done = false;
        render();
      }

      function checkWin() {
        if (done) return;
        if (found.every((f) => f.length === 13)) {
          done = true;
          setTimeout(function () {
            showDialog({
              title: "空当接龙",
              icon: "freecell",
              text: "漂亮，通关了！",
              buttons: [{ label: "再玩一局", action: () => deal() }, { label: "关闭" }],
            });
          }, 300);
        }
      }

      function pick(src) {
        if (src.type === "col") {
          const run = cols[src.i].slice(src.j);
          if (!run.length || !isRun(run)) {
            sel = null;
            render();
            return;
          }
          sel = { type: "col", i: src.i, j: src.j };
        } else if (src.type === "free") {
          if (!free[src.i]) return;
          sel = { type: "free", i: src.i };
        } else return;
        render();
      }

      board.addEventListener("click", (e) => {
        const cardEl = e.target.closest(".sol-card");
        const zone = e.target.closest("[data-drop]");
        if (cardEl && cardEl.dataset.x) {
          const src = srcOf(cardEl.dataset.x);
          if (sel) {
            if (move(zone.dataset.drop)) return;
          }
          pick(src);
          return;
        }
        if (zone && sel) {
          if (move(zone.dataset.drop)) return;
        }
        sel = null;
        render();
      });

      board.addEventListener("dblclick", (e) => {
        const cardEl = e.target.closest(".sol-card");
        if (!cardEl || !cardEl.dataset.x) return;
        const src = srcOf(cardEl.dataset.x);
        if (src.type === "found") return;
        pick(src);
        for (let i = 0; i < 4; i++) if (move("found:" + i)) return;
      });

      function srcOf(str) {
        const p = String(str).split(":");
        if (p[0] === "col") return { type: "col", i: +p[1], j: +p[2] };
        if (p[0] === "free") return { type: "free", i: +p[1], j: 0 };
        return { type: "found", i: +p[1], j: 0 };
      }

      deal();
    },
  };

  /* ============================================================
     红心大战（Hearts）
     ============================================================ */
  APPS.hearts = {
    title: "红心大战",
    icon: "hearts",
    w: 664,
    h: 600,
    mount(el, rec) {
      const DEFAULT_NAMES = ["你", "西家", "北家", "东家"];
      const PASS_TEXT = ["传给左边", "传给右边", "传给对面", "这一局不传牌"];
      const TRICK_POS = [
        { left: 110, top: 96 },
        { left: 18, top: 52 },
        { left: 110, top: 8 },
        { left: 202, top: 52 },
      ];
      const SUIT_ORDER = [3, 2, 0, 1];
      const cmpCard = (a, b) => SUIT_ORDER.indexOf(a.s) - SUIT_ORDER.indexOf(b.s) || a.r - b.r;
      const isQueen = (c) => c.s === 0 && c.r === 12;

      let names = DEFAULT_NAMES.slice();
      let total = [0, 0, 0, 0];
      let roundScore = [0, 0, 0, 0];
      let hands = [[], [], [], []];
      let round = 0;
      let passDir = 3;
      let phase = "pass";
      let trick = [];
      let turn = 0;
      let heartsBroken = false;
      let trickNum = 0;
      let passSel = [];

      el.innerHTML =
        menuBar([
          {
            label: "游戏",
            items: [
              { label: "新一局", action: () => newRound() },
              { sep: true },
              { label: "退出", action: () => closeWindow(rec) },
            ],
          },
          { label: "选项", items: [{ label: "显示分数 (F9)", action: () => scoreDialog(false) }] },
          { label: "帮助", items: [{ label: "玩法…", action: () => rulesDialog() }] },
        ]) +
        '<div class="content hearts">' +
        '<div class="ht-table" data-role="table">' +
        '<div class="ht-seat ht-n" data-role="seat2"></div>' +
        '<div class="ht-seat ht-w" data-role="seat1"></div>' +
        '<div class="ht-seat ht-e" data-role="seat3"></div>' +
        '<div class="ht-seat ht-s" data-role="seat0"></div>' +
        '<div class="ht-trick" data-role="trick"></div>' +
        "</div>" +
        '<div class="ht-bar"><span class="ht-msg" data-role="msg"></span>' +
        '<button class="btn" data-role="passbtn">传牌</button></div>' +
        '<div class="ht-hand" data-role="hand"></div>' +
        "</div>";

      const trickEl = $('[data-role="trick"]', el);
      const handEl = $('[data-role="hand"]', el);
      const msgEl = $('[data-role="msg"]', el);
      const passBtn = $('[data-role="passbtn"]', el);
      const seatEls = [0, 1, 2, 3].map((i) => $('[data-role="seat' + i + '"]', el));

      function rulesDialog() {
        showDialog({
          title: "红心大战",
          icon: "hearts",
          text:
            "四个人打一副牌，每人 13 张。<br>" +
            "红桃每张 1 分，黑桃 Q 13 分。一轮 13 圈打完算分。<br>" +
            "开局先传三张牌：左、右、对面，第四局不传。<br>" +
            "梅花 2 先出；能跟花色必须跟；第一圈不能出红桃和黑桃 Q。<br>" +
            "把 13 张红桃加黑桃 Q 全收了，叫全收，另外三家各加 26 分。<br>" +
            "有人到 100 分就结束，分最低的赢。",
          buttons: [{ label: "确定" }],
        });
      }

      function scoreDialog(roundEnd) {
        const rows = [0, 1, 2, 3]
          .map((p) => '<div class="sc-row"><span>' + names[p] + "</span><b>" + total[p] + "</b></div>")
          .join("");
        const finished = total.some((v) => v >= 100);
        const low = Math.min.apply(null, total);
        const buttons = finished
          ? [
              {
                label: "再玩一次",
                action: () => {
                  total = [0, 0, 0, 0];
                  round = 0;
                  newRound();
                },
              },
              { label: "关闭" },
            ]
          : roundEnd
          ? [{ label: "继续", action: () => newRound() }]
          : [{ label: "确定" }];
        showDialog({
          title: finished ? "游戏结束" : "分数",
          icon: "hearts",
          text:
            '<div class="sc-table">' + rows + "</div>" +
            (finished ? "<hr>分最低的 " + names[total.indexOf(low)] + " 赢了这盘。" : ""),
          buttons: buttons,
        });
      }

      function askName() {
        const dlg = showDialog({
          title: "红心大战",
          icon: "hearts",
          text: '请输入您的姓名：<div style="margin-top:6px"><input class="dlg-input" value="' + names[0] + '"></div>',
          buttons: [
            {
              label: "确定",
              action: () => {
                const v = ($(".dlg-input", dlg) || {}).value || "";
                names[0] = String(v).trim() || "你";
                newRound();
              },
            },
          ],
        });
        const input = $(".dlg-input", dlg);
        if (input) {
          input.focus();
          input.select();
        }
      }

      function newRound() {
        const deck = shuffledDeck();
        hands = [[], [], [], []];
        for (let i = 0; i < 52; i++) hands[i % 4].push(deck.pop());
        hands.forEach((h) => h.sort(cmpCard));
        roundScore = [0, 0, 0, 0];
        trick = [];
        trickNum = 0;
        heartsBroken = false;
        passSel = [];
        round++;
        passDir = (round - 1) % 4;
        phase = "pass";
        render();
        if (passDir === 3) startPlay();
      }

      function legalFor(p) {
        const hand = hands[p];
        const lead = trick.length ? trick[0].c.s : null;
        const first = trickNum === 0;
        if (lead !== null) {
          const follow = hand.filter((c) => c.s === lead);
          if (follow.length) return follow;
          const pool = hand.filter((c) => !(first && (c.s === 1 || isQueen(c))));
          return pool.length ? pool : hand.slice();
        }
        let pool = hand.filter((c) => !(first && (c.s === 1 || isQueen(c))));
        if (!first && !heartsBroken) {
          const plain = pool.filter((c) => c.s !== 1);
          if (plain.length) pool = plain;
        }
        return pool.length ? pool : hand.slice();
      }

      function startPlay() {
        let starter = 0;
        for (let i = 0; i < 4; i++) {
          if (hands[i].some((c) => c.s === 3 && c.r === 2)) starter = i;
        }
        phase = "play";
        trick = [];
        trickNum = 0;
        heartsBroken = false;
        turn = starter;
        render();
        if (turn !== 0) setTimeout(() => aiTurn(starter), 700);
      }

      function render() {
        seatEls.forEach((se, p) => {
          const active = phase === "play" && turn === p;
          se.classList.toggle("act", active);
          let backs = "";
          for (let i = 0; i < hands[p].length; i++) backs += '<i class="mb"></i>';
          se.innerHTML =
            '<span class="nm">' + names[p] + (active ? " ◀" : "") + "</span>" +
            '<span class="sc">' + total[p] + (roundScore[p] ? "（+" + roundScore[p] + "）" : "") + "</span>" +
            '<span class="back-row">' + backs + "</span>";
        });

        trickEl.innerHTML = trick
          .map((t) => {
            const pos = TRICK_POS[t.p];
            return faceCard(t.c, ' style="left:' + pos.left + "px;top:" + pos.top + 'px"');
          })
          .join("");
        trickEl.dataset.order = trick.map((t) => t.p).join(",");
        el.dataset.turn = String(turn);
        el.dataset.phase = phase;

        const hand = hands[0];
        const off = hand.length > 1 ? Math.min(44, Math.floor(540 / (hand.length - 1))) : 0;
        handEl.innerHTML = hand
          .map((c, i) => {
            const on = phase === "pass" && passSel.indexOf(i) >= 0;
            return faceCard(c, ' data-i="' + i + '" style="left:' + i * off + 'px"', on ? "sel" : "");
          })
          .join("");

        passBtn.classList.toggle("hidden", phase !== "pass");
        if (phase === "pass") {
          msgEl.textContent = "第 " + round + " 局 · " + PASS_TEXT[passDir] + "　已选 " + passSel.length + "/3";
          passBtn.disabled = passSel.length !== 3;
        } else if (phase === "play") {
          msgEl.textContent =
            (trickNum === 0 ? "梅花 2 开牌。" : "") +
            (turn === 0 ? "轮到你出牌。" : names[turn] + " 正在出牌…") +
            (heartsBroken ? "　红桃已破。" : "　红桃未破。");
        } else {
          msgEl.textContent = "这一局打完了。";
        }
      }

      function aiPass(p) {
        const pool = hands[p].filter((c) => !(c.s === 3 && c.r === 2) && !isQueen(c));
        const bySuit = [[], [], [], []];
        pool.forEach((c) => bySuit[c.s].push(c));
        bySuit.forEach((a) => a.sort((x, y) => y.r - x.r));
        const order = [0, 1, 2, 3].sort((a, b) => bySuit[a].length - bySuit[b].length);
        const out = [];
        for (const s of order) for (const c of bySuit[s]) if (out.length < 3 && c.r >= 10) out.push(c);
        for (const s of order) for (const c of bySuit[s]) if (out.length < 3 && out.indexOf(c) < 0) out.push(c);
        return out.slice(0, 3);
      }

      function playCard(p, idx) {
        const c = hands[p][idx];
        if (!c) return;
        hands[p].splice(idx, 1);
        if (c.s === 1) heartsBroken = true;
        trick.push({ p: p, c: c });
        if (trick.length === 4) {
          turn = -1;
          render();
          setTimeout(resolveTrick, 820);
        } else {
          const next = (p + 1) % 4;
          turn = next;
          render();
          if (next !== 0) setTimeout(() => aiTurn(next), 640);
        }
      }

      function aiTurn(p) {
        if (phase !== "play" || turn !== p) return;
        const legal = legalFor(p);
        if (!legal.length) return;
        const lead = trick.length ? trick[0].c.s : null;
        const pts = trick.reduce((n, t) => n + (t.c.s === 1 ? 1 : 0) + (isQueen(t.c) ? 13 : 0), 0);
        let pick;

        if (lead === null) {
          const plain = legal.filter((c) => c.s !== 1 && !isQueen(c));
          const pool = plain.length ? plain : legal;
          pool.sort((a, b) => a.r - b.r);
          pick = pool[0];
        } else if (legal.every((c) => c.s === lead)) {
          const sorted = legal.slice().sort((a, b) => a.r - b.r);
          pick = pts > 0 ? sorted[0] : sorted[sorted.length - 1];
        } else {
          const queen = legal.filter(isQueen)[0];
          if (queen) {
            pick = queen;
          } else {
            const hs = legal.filter((c) => c.s === 1).sort((a, b) => b.r - a.r);
            if (hs.length) pick = hs[0];
            else {
              const rest = legal.slice().sort((a, b) => b.r - a.r);
              pick = rest[0];
            }
          }
        }
        playCard(p, hands[p].indexOf(pick));
      }

      function resolveTrick() {
        const lead = trick[0].c.s;
        let win = trick[0];
        trick.forEach((t) => {
          if (t.c.s === lead && t.c.r > win.c.r) win = t;
        });
        const pts = trick.reduce((n, t) => n + (t.c.s === 1 ? 1 : 0) + (isQueen(t.c) ? 13 : 0), 0);
        roundScore[win.p] += pts;
        trickNum++;
        trick = [];
        if (trickNum === 13) {
          endRound();
          return;
        }
        turn = win.p;
        render();
        if (turn !== 0) setTimeout(() => aiTurn(turn), 560);
      }

      function endRound() {
        const moon = roundScore.indexOf(26);
        if (moon >= 0) {
          for (let p = 0; p < 4; p++) if (p !== moon) total[p] += 26;
        } else {
          for (let p = 0; p < 4; p++) total[p] += roundScore[p];
        }
        phase = "over";
        render();
        setTimeout(() => scoreDialog(true), 400);
      }

      handEl.addEventListener("click", (e) => {
        const cardEl = e.target.closest(".sol-card");
        if (!cardEl) return;
        const i = +cardEl.dataset.i;
        if (phase === "pass") {
          const k = passSel.indexOf(i);
          if (k >= 0) passSel.splice(k, 1);
          else if (passSel.length < 3) passSel.push(i);
          render();
          return;
        }
        if (phase !== "play" || turn !== 0) return;
        const c = hands[0][i];
        if (legalFor(0).indexOf(c) < 0) {
          msgEl.textContent = "这张现在不能出。";
          return;
        }
        playCard(0, i);
      });

      passBtn.addEventListener("click", () => {
        if (phase !== "pass" || passSel.length !== 3) return;
        const picks = [[], [], [], []];
        picks[0] = passSel
          .slice()
          .sort((a, b) => a - b)
          .map((i) => hands[0][i]);
        for (let p = 1; p < 4; p++) picks[p] = aiPass(p);
        const offset = passDir === 0 ? 1 : passDir === 1 ? 3 : 2;
        const incoming = [[], [], [], []];
        for (let p = 0; p < 4; p++) incoming[(p + offset) % 4] = picks[p];
        for (let p = 0; p < 4; p++) {
          hands[p] = hands[p].filter((c) => picks[p].indexOf(c) < 0).concat(incoming[p]);
          hands[p].sort(cmpCard);
        }
        passSel = [];
        startPlay();
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "F9" && wins.get("hearts")) scoreDialog(false);
      });

      const inDebug = new URLSearchParams(location.search).has("open");
      render();
      if (inDebug) newRound();
      else askName();
    },
  };

  /* ============================================================
     MS-DOS 提示符
     ============================================================ */
  APPS.dos = {
    title: "MS-DOS 提示符",
    icon: "run",
    w: 566,
    h: 340,
    mount(el) {
      el.innerHTML =
        '<div class="content dos" data-role="dos">' +
        '<div class="dos-out" data-role="out"></div>' +
        '<div class="dos-line"><span>C:\\WINDOWS&gt;</span><input class="dos-in" data-role="in" spellcheck="false"></div>' +
        "</div>";

      const out = $('[data-role="out"]', el);
      const input = $('[data-role="in"]', el);

      function line(text, cls) {
        const d = document.createElement("div");
        if (cls) d.className = cls;
        d.innerHTML = text;
        out.appendChild(d);
        out.scrollTop = out.scrollHeight;
      }

      function run(cmd) {
        const raw = cmd.trim();
        const c = raw.toLowerCase();
        line('<span class="dos-p">C:\\WINDOWS&gt;</span>' + (raw || ""), "dos-echo");
        if (!c) return;
        if (c === "cls") {
          out.innerHTML = "";
          return;
        }
        if (c === "ver") return line("Windows 98 [版本 4.10.1998]");
        if (c === "help") {
          line("可用命令：DIR、VER、CLS、MEM、ECHO、WIN、EXIT");
          return;
        }
        if (c === "dir") {
          line(" 驱动器 C 中的卷是 WIN98");
          line(" 卷的序列号是 1A2B-3C4D");
          line(" C:\\WINDOWS 的目录");
          line("");
          line("SYSTEM       &lt;DIR&gt;        98-05-11  20:01");
          line("COMMAND  COM      93,880  98-05-11  20:01");
          line("WIN      COM       2,328  98-05-11  20:01");
          line("SOL      EXE     183,504  98-05-11  20:01");
          line("WINMINE  EXE      11,936  98-05-11  20:01");
          line("         5 个文件        291,648 字节");
          return;
        }
        if (c === "mem") {
          line("  内存类型        总量       已用       可用");
          line("  ----------------  --------   --------   --------");
          line("  常规             640K        88K       552K");
          line("  扩展 (XMS)      63,488K     2,048K    61,440K");
          return;
        }
        if (c === "win") return line("Windows 已经在运行了。");
        if (c === "exit") {
          line("不能退出，这是浏览器里的一块屏幕。");
          return;
        }
        if (c.indexOf("echo ") === 0) return line(raw.slice(5));
        line("错误的命令或文件名：" + raw);
      }

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          run(input.value);
          input.value = "";
        }
      });

      line("Microsoft(R) Windows 98");
      line("   (C)Copyright Microsoft Corp 1981-1998.");
      line("");
      setTimeout(() => input.focus(), 60);
    },
  };

  APPS.paint = {
    title: "未命名 - 画图",
    icon: "paint",
    w: 680,
    h: 512,
    mount(el, rec) {
      const TOOLS = [
        ["pencil", "铅笔"], ["brush", "刷子"], ["eraser", "橡皮"], ["fill", "用颜色填充"],
        ["line", "直线"], ["rect", "矩形"], ["rrect", "圆角矩形"], ["ellipse", "椭圆"],
        ["text", "文字"], ["pick", "取色"],
      ];

      el.innerHTML =
        menuBar([
          {
            label: "文件",
            items: [
              { label: "新建", action: () => newDoc() },
              { label: "保存为 PNG", action: () => savePng() },
              { sep: true },
              { label: "退出", action: () => closeWindow(rec) },
            ],
          },
          {
            label: "编辑",
            items: [
              { label: "撤销", action: () => undo() },
              { label: "清除图象", action: () => clearAll() },
            ],
          },
          {
            label: "图像",
            items: [
              { label: "反色", action: () => invert() },
              { label: "清除图象", action: () => clearAll() },
            ],
          },
          {
            label: "帮助",
            items: [
              {
                label: "关于画图",
                action: () =>
                  showDialog({
                    title: "关于画图",
                    icon: "paint",
                    text: "画图（样品版）<br>铅笔、刷子、橡皮、直线、矩形、圆角矩形、椭圆、填充、文字、取色都能用。<br>文件 → 保存为 PNG 可以把画存下来。",
                  }),
              },
            ],
          },
        ]) +
        '<div class="paint-wrap">' +
        '<div class="paint-body">' +
        '<div class="paint-left">' +
        '<div class="paint-tools" data-role="tools">' +
        TOOLS.map(([k, t], i) => '<button class="paint-tool' + (i === 0 ? " on" : "") + '" data-tool="' + k + '" title="' + t + '">' + TOOL_ICON[k] + "</button>").join("") +
        "</div>" +
        '<div class="paint-lines" data-role="lines">' +
        [1, 2, 3, 5].map((w, i) => '<button class="paint-line' + (i === 0 ? " on" : "") + '" data-lw="' + w + '"><i style="height:' + w + 'px"></i></button>').join("") +
        "</div>" +
        "</div>" +
        '<div class="paint-stage" data-role="stage">' +
        '<div class="paint-canvas-wrap" data-role="wrap">' +
        '<canvas data-role="base" width="560" height="380"></canvas>' +
        '<canvas data-role="preview" width="560" height="380"></canvas>' +
        "</div></div></div>" +
        '<div class="paint-bottom">' +
        '<div class="paint-swatch"><span class="sw-bg" data-role="bgchip"></span><span class="sw-fg" data-role="fgchip"></span></div>' +
        '<div class="paint-colors" data-role="colors">' +
        PALETTE.map((c, i) => '<button class="paint-color' + (c === "#000000" ? " on" : "") + '" data-c="' + c + '" style="background:' + c + '"></button>').join("") +
        "</div></div></div>" +
        '<div class="statusbar"><div class="status-cell" data-role="pos">要获得帮助，请在“帮助”菜单中单击“帮助主题”</div>' +
        '<div class="status-cell small">560 × 380</div></div>';

      const base = $('[data-role="base"]', el);
      const prev = $('[data-role="preview"]', el);
      const ctx = base.getContext("2d");
      const pctx = prev.getContext("2d");
      const W = base.width, H = base.height;

      let tool = "pencil", fg = "#000000", bg = "#ffffff", lw = 1;
      let drawing = false, sx = 0, sy = 0, lx = 0, ly = 0, snap = null;
      const undoStack = [];

      function paintBG() {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);
      }
      paintBG();

      const posEl = $('[data-role="pos"]', el);
      const fgChip = $('[data-role="fgchip"]', el);
      const bgChip = $('[data-role="bgchip"]', el);

      function syncChips() {
        fgChip.style.background = fg;
        bgChip.style.background = bg;
      }
      syncChips();

      function pos(e) {
        const r = base.getBoundingClientRect();
        return { x: Math.round(e.clientX - r.left), y: Math.round(e.clientY - r.top) };
      }

      function pushUndo() {
        try {
          undoStack.push(ctx.getImageData(0, 0, W, H));
          if (undoStack.length > 10) undoStack.shift();
        } catch (err) { /* ignore */ }
      }

      function undo() {
        const img = undoStack.pop();
        if (img) ctx.putImageData(img, 0, 0);
      }

      function clearAll() {
        pushUndo();
        paintBG();
        pctx.clearRect(0, 0, W, H);
      }

      function newDoc() {
        pushUndo();
        bg = "#ffffff";
        syncChips();
        paintBG();
        pctx.clearRect(0, 0, W, H);
      }

      function invert() {
        pushUndo();
        const img = ctx.getImageData(0, 0, W, H);
        const d = img.data;
        for (let i = 0; i < d.length; i += 4) {
          d[i] = 255 - d[i];
          d[i + 1] = 255 - d[i + 1];
          d[i + 2] = 255 - d[i + 2];
        }
        ctx.putImageData(img, 0, 0);
      }

      function savePng() {
        const a = document.createElement("a");
        a.download = "画图.png";
        a.href = base.toDataURL("image/png");
        a.click();
      }

      function fillAt(x, y) {
        const img = ctx.getImageData(0, 0, W, H);
        const d = img.data;
        if (x < 0 || y < 0 || x >= W || y >= H) return;
        const idx = (y * W + x) * 4;
        const t = [d[idx], d[idx + 1], d[idx + 2]];
        const f = hexToRgb(fg);
        if (t[0] === f[0] && t[1] === f[1] && t[2] === f[2]) return;
        const stack = [[x, y]];
        while (stack.length) {
          const p = stack.pop();
          const cx = p[0], cy = p[1];
          if (cx < 0 || cy < 0 || cx >= W || cy >= H) continue;
          const i = (cy * W + cx) * 4;
          if (d[i] !== t[0] || d[i + 1] !== t[1] || d[i + 2] !== t[2]) continue;
          d[i] = f[0]; d[i + 1] = f[1]; d[i + 2] = f[2]; d[i + 3] = 255;
          stack.push([cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]);
        }
        ctx.putImageData(img, 0, 0);
      }

      function roundRect(c, x, y, w, h, r) {
        const rr = Math.min(r, w / 2, h / 2);
        c.moveTo(x + rr, y);
        c.lineTo(x + w - rr, y);
        c.quadraticCurveTo(x + w, y, x + w, y + rr);
        c.lineTo(x + w, y + h - rr);
        c.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
        c.lineTo(x + rr, y + h);
        c.quadraticCurveTo(x, y + h, x, y + h - rr);
        c.lineTo(x, y + rr);
        c.quadraticCurveTo(x, y, x + rr, y);
      }

      function drawShape(c, x1, y1, x2, y2) {
        c.strokeStyle = fg;
        c.lineWidth = lw;
        c.beginPath();
        if (tool === "line") {
          c.moveTo(x1, y1);
          c.lineTo(x2, y2);
        } else if (tool === "rect") {
          c.rect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
        } else if (tool === "rrect") {
          roundRect(c, Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1), 8);
        } else if (tool === "ellipse") {
          c.ellipse((x1 + x2) / 2, (y1 + y2) / 2, Math.abs(x2 - x1) / 2, Math.abs(y2 - y1) / 2, 0, 0, Math.PI * 2);
        }
        c.stroke();
      }

      function freehand(x, y) {
        ctx.strokeStyle = tool === "eraser" ? bg : fg;
        ctx.lineWidth = tool === "eraser" ? lw * 5 : tool === "brush" ? lw * 2 : lw;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(x, y);
        ctx.stroke();
        lx = x;
        ly = y;
      }

      function startText(p) {
        const wrap = $('[data-role="wrap"]', el);
        const inp = document.createElement("input");
        inp.className = "paint-text-input";
        inp.style.left = p.x + "px";
        inp.style.top = p.y - 2 + "px";
        wrap.appendChild(inp);
        inp.focus();
        const commit = () => {
          const v = inp.value;
          inp.remove();
          if (!v) return;
          ctx.fillStyle = fg;
          ctx.font = '13px "SimSun", serif';
          ctx.textBaseline = "top";
          ctx.fillText(v, p.x, p.y);
        };
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter") commit();
          if (e.key === "Escape") inp.remove();
        });
        inp.addEventListener("blur", commit);
      }

      prev.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        const p = pos(e);
        prev.setPointerCapture(e.pointerId);
        if (tool === "fill") { pushUndo(); fillAt(p.x, p.y); return; }
        if (tool === "pick") {
          const d = ctx.getImageData(p.x, p.y, 1, 1).data;
          fg = "#" + [d[0], d[1], d[2]].map((n) => n.toString(16).padStart(2, "0")).join("");
          syncChips();
          return;
        }
        if (tool === "text") { pushUndo(); startText(p); return; }
        pushUndo();
        drawing = true;
        sx = p.x; sy = p.y; lx = p.x; ly = p.y;
        if (tool === "pencil" || tool === "brush" || tool === "eraser") freehand(p.x, p.y);
        else snap = ctx.getImageData(0, 0, W, H);
      });

      prev.addEventListener("pointermove", (e) => {
        const p = pos(e);
        posEl.textContent = "(" + p.x + "," + p.y + ")";
        if (!drawing) return;
        if (tool === "pencil" || tool === "brush" || tool === "eraser") {
          freehand(p.x, p.y);
        } else {
          if (snap) ctx.putImageData(snap, 0, 0);
          pctx.clearRect(0, 0, W, H);
          drawShape(pctx, sx, sy, p.x, p.y);
        }
      });

      prev.addEventListener("pointerup", (e) => {
        if (!drawing) return;
        drawing = false;
        if (tool === "line" || tool === "rect" || tool === "rrect" || tool === "ellipse") {
          const p = pos(e);
          if (snap) ctx.putImageData(snap, 0, 0);
          drawShape(ctx, sx, sy, p.x, p.y);
          pctx.clearRect(0, 0, W, H);
          snap = null;
        }
      });

      prev.addEventListener("pointerleave", () => {
        if (!drawing) posEl.textContent = "要获得帮助，请在“帮助”菜单中单击“帮助主题”";
      });

      $('[data-role="tools"]', el).addEventListener("click", (e) => {
        const b = e.target.closest(".paint-tool");
        if (!b) return;
        $$(".paint-tool", el).forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        tool = b.dataset.tool;
      });

      $('[data-role="lines"]', el).addEventListener("click", (e) => {
        const b = e.target.closest(".paint-line");
        if (!b) return;
        $$(".paint-line", el).forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        lw = +b.dataset.lw;
      });

      $('[data-role="colors"]', el).addEventListener("click", (e) => {
        const b = e.target.closest(".paint-color");
        if (!b) return;
        if (e.button === 2) return;
        $$(".paint-color", el).forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        fg = b.dataset.c;
        syncChips();
      });

      $('[data-role="colors"]', el).addEventListener("contextmenu", (e) => {
        const b = e.target.closest(".paint-color");
        if (!b) return;
        e.preventDefault();
        bg = b.dataset.c;
        syncChips();
      });

      /* 调试：?paintdemo=1 自动画一张示例图，方便截图 */
      if (location.search.indexOf("paintdemo") >= 0) {
        setTimeout(() => {
          ctx.lineWidth = 3;
          ctx.strokeStyle = "#000000";
          ctx.fillStyle = "#ffd93b";
          ctx.beginPath();
          ctx.arc(180, 145, 62, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#000000";
          ctx.beginPath(); ctx.arc(160, 128, 6, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(200, 128, 6, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(180, 150, 28, 0.18 * Math.PI, 0.82 * Math.PI); ctx.stroke();
          ctx.fillStyle = "#000080";
          ctx.font = 'bold 22px "SimSun", serif';
          ctx.fillText("Windows 98", 290, 120);
          ctx.strokeStyle = "#008080";
          ctx.lineWidth = 4;
          ctx.strokeRect(285, 140, 210, 110);
          ctx.fillStyle = "#008080";
          ctx.fillRect(285, 140, 210, 16);
        }, 300);
      }
    },
  };

  /* Internet Explorer */
  APPS.ie = {
    title: "Microsoft Internet Explorer",
    icon: "ie",
    w: 660,
    h: 480,
    mount(el) {
      el.innerHTML =
        '<div class="ie-toolbar">' +
        '<button class="btn" style="min-width:0;height:22px;padding:0 8px" data-role="back">后退</button>' +
        '<button class="btn" style="min-width:0;height:22px;padding:0 8px" data-role="refresh">刷新</button>' +
        '<span style="flex:1"></span>' +
        "</div>" +
        '<div class="ie-addr-row">' +
        '<span class="ie-label">→</span>' +
        '<input class="ie-input" value="http://127.0.0.1:5000/" readonly>' +
        "</div>" +
        '<div class="ie-page" data-role="page"></div>' +
        '<div class="statusbar"><div class="status-cell" data-role="status">完成</div></div>';

      const page = $('[data-role="page"]', el);
      const status = $('[data-role="status"]', el);

      function load() {
        status.textContent = "正在打开页面…";
        fetch("/api/system")
          .then((r) => r.json())
          .then((s) => {
            page.innerHTML =
              "<h1>欢迎使用 " + s.app + "</h1>" +
              "<p>这一页由 Flask 在本地渲染，说明后端是活的。</p><hr>" +
              '<div class="kv"><b>模拟器版本</b><span>' + s.version + "（" + s.build + "）</span></div>" +
              '<div class="kv"><b>Python</b><span>' + s.python + "</span></div>" +
              '<div class="kv"><b>Flask</b><span>' + s.flask + "</span></div>" +
              '<div class="kv"><b>服务器时间</b><span>' + s.server_time + "</span></div>" +
              '<div class="kv"><b>访问地址</b><span>' + s.host + "</span></div>" +
              '<div class="kv"><b>内存</b><span>' + s.memory + "</span></div>" +
              "<h2>可以试试这些</h2>" +
              "<p>1. 双击桌面的「扫雷」，玩一局。<br>2. 打开「记事本」，写点东西按 文件 → 保存，内容会落到 <code>data/notes.txt</code>。<br>3. 双击「我的电脑」，进 E: 盘看看本项目的文件。</p>" +
              "<hr><p style='color:#666'>样品版本 —— 页面、图标、窗口都是手写的 HTML/CSS，没有用任何前端框架。</p>";
            status.textContent = "完成";
          })
          .catch(() => {
            page.innerHTML = "<h1>无法显示该页</h1><p>连不上 Flask 后端，请确认 app.py 还在运行。</p>";
            status.textContent = "错误";
          });
      }

      $('[data-role="refresh"]', el).addEventListener("click", load);
      $('[data-role="back"]', el).addEventListener("click", () =>
        showDialog({ title: "Internet Explorer", text: "没有可以后退的页面。", icon: "info" })
      );
      load();
    },
  };

  /* 关于 Windows 98 */
  function openAbout() {
    showDialog({
      title: "关于 Windows 98",
      icon: "flag",
      text:
        "<b>Microsoft Windows 98</b><br>第二版（样品模拟）<hr>" +
        "这个模拟器由 Flask + 原生 HTML/CSS/JS 手工搭建，用来熟悉 Win98 的界面语言。<br>" +
        "版权信息只是玩梗，跟微软没有关系。",
      buttons: [{ label: "确定" }],
    });
  }

  /* 运行对话框 */
  function openRun() {
    const dlg = showDialog({
      title: "运行",
      icon: "run",
      text:
        '请输入程序、文件夹或文档的名称，Windows 将为您打开它。<div style="margin-top:6px">' +
        '<input class="dlg-input" placeholder="例如 notepad、calc、winmine">' +
        "</div>",
      buttons: [{ label: "确定", action: runIt }, { label: "取消" }],
    });
    const input = $(".dlg-input", dlg);
    input.focus();
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        runIt();
        dlg.remove();
      }
    });
    function runIt() {
      const v = (input.value || "").trim().toLowerCase();
      if (!v) return;
      if (v === "notepad" || v === "记事本") return openApp("notepad");
      if (v === "calc" || v === "计算器") return openApp("calc");
      if (v === "winmine" || v === "扫雷") return openApp("mine");
      if (v === "sol" || v === "纸牌") return openApp("solitaire");
      if (v === "freecell" || v === "空当接龙") return openApp("freecell");
      if (v === "hearts" || v === "红心大战") return openApp("hearts");
      if (v === "mspaint" || v === "画图") return openApp("paint");
      if (v === "explorer" || v === "我的电脑") return openApp("mycomputer");
      if (v === "iexplore") return openApp("ie");
      if (v === "control") return openControlPanel();
      if (v === "cmd" || v === "command" || v === "dos") return openApp("dos");
      showDialog({
        title: "运行",
        icon: "warn",
        text: "找不到文件“<b>" + input.value + "</b>”（或它的组件之一）。请确认路径和文件名是否正确。",
      });
    }
  }

  /* ---------------- 应用调度 ---------------- */
  function openApp(key) {
    if (key === "documents") return openDocuments();
    if (key === "controlpanel") return openControlPanel();
    const app = APPS[key];
    if (!app) return;
    if (wins.has(key)) {
      const rec = wins.get(key);
      if (rec.minimized) restore(rec);
      else focusWindow(key);
      return;
    }
    createWindow({ id: key, title: app.title, icon: app.icon, w: app.w, h: app.h, autoHeight: app.autoHeight, mount: app.mount });
  }

  /* ---------------- 桌面图标 ---------------- */
  const DESKTOP_ICONS = [
    { key: "mycomputer", icon: "computer", label: "我的电脑" },
    { key: "documents", icon: "docs", label: "我的文档" },
    { key: "network", icon: "network", label: "网上邻居" },
    { key: "recycle", icon: "recycle", label: "回收站" },
    { key: "ie", icon: "ie", label: "Internet Explorer" },
  ];

  const iconsEl = $("#icons");
  iconsEl.innerHTML = DESKTOP_ICONS.map(
    (d) =>
      '<div class="dicon" data-app="' + d.key + '">' +
      '<span class="ico">' + (I[d.icon] || I.folder) + "</span>" +
      '<span class="lbl">' + d.label + "</span></div>"
  ).join("");

  iconsEl.addEventListener("click", (e) => {
    const ic = e.target.closest(".dicon");
    $$(".dicon", iconsEl).forEach((x) => x.classList.remove("sel"));
    if (ic) ic.classList.add("sel");
    else hideMenu();
  });

  iconsEl.addEventListener("dblclick", (e) => {
    const ic = e.target.closest(".dicon");
    if (ic) openApp(ic.dataset.app);
  });

  /* 桌面右键 */
  $("#desktop").addEventListener("contextmenu", (e) => {
    if (e.target.closest(".window") || e.target.closest("#taskbar") || e.target.closest("#startmenu")) return;
    e.preventDefault();
    showContextMenu(e.clientX, e.clientY, [
      { label: "排列图标", icon: "folder", action: () => {} },
      { label: "刷新", icon: "computer", action: () => {} },
      { sep: true },
      { label: "属性", icon: "settings", action: openSystemProps },
    ]);
  });

  /* ---------------- 开始菜单 ---------------- */
  const startMenu = $("#startmenu");

  function smi(icon, label, attrs, sub) {
    return (
      '<div class="sm-item"' + (attrs ? " " + attrs : "") + ">" +
      '<span class="ico">' + (I[icon] || I.folder) + "</span>" +
      '<span class="txt">' + label + "</span>" +
      (sub ? '<span class="arrow">▶</span>' + sub : "") +
      "</div>"
    );
  }

  const subPrograms =
    '<div class="submenu">' +
    smi(
      "program",
      "附件",
      'data-sub="1"',
      '<div class="submenu">' +
        smi("notepad", "记事本", 'data-app="notepad"') +
        smi("paint", "画图", 'data-app="paint"') +
        smi("calc", "计算器", 'data-app="calc"') +
        smi(
          "mine",
          "游戏",
          'data-sub="1"',
          '<div class="submenu">' +
            smi("freecell", "空当接龙", 'data-app="freecell"') +
            smi("hearts", "红心大战", 'data-app="hearts"') +
            smi("mine", "扫雷", 'data-app="mine"') +
            smi("cards", "纸牌", 'data-app="solitaire"') +
            "</div>"
        ) +
        "</div>"
    ) +
    smi("folder", "启动", 'data-sub="1"', '<div class="submenu"><div style="padding:6px 12px;font-size:11px;color:#444">（空）</div></div>') +
    smi("run", "MS-DOS 方式", 'data-act="dos"') +
    "</div>";

  const subFavorites =
    '<div class="submenu">' +
    smi("ie", "哔哩哔哩", 'data-act="link-bili"') +
    smi("star", "Toy 开发者小站", 'data-act="link-toy"') +
    "</div>";

  const subDocs =
    '<div class="submenu">' +
    smi("notepad", "记事本.txt", 'data-act="open-note"') +
    smi("docs", "我的文档", 'data-app="documents"') +
    "</div>";

  const subSettings =
    '<div class="submenu">' +
    smi("settings", "控制面板", 'data-act="controlpanel"') +
    smi("printer", "打印机", 'data-act="printer"') +
    smi("program", "任务栏和开始菜单…", 'data-act="taskbar"') +
    smi("folder", "文件夹选项…", 'data-act="folderopt"') +
    "</div>";

  const subFind =
    '<div class="submenu">' +
    smi("search", "文件或文件夹…", 'data-act="find"') +
    smi("ie", "在 Internet 上", 'data-act="find-net"') +
    "</div>";

  startMenu.innerHTML =
    '<div class="sm-band"><span>Windows 98</span></div>' +
    '<div class="sm-items">' +
    smi("program", "程序", 'data-sub="1"', subPrograms) +
    smi("star", "收藏夹", 'data-sub="1"', subFavorites) +
    smi("docs", "文档", 'data-sub="1"', subDocs) +
    smi("settings", "设置", 'data-sub="1"', subSettings) +
    smi("search", "查找", 'data-sub="1"', subFind) +
    smi("help", "帮助", 'data-act="help"') +
    smi("run", "运行…", 'data-act="run"') +
    '<div class="sm-sep"></div>' +
    smi("logout", "注销…", 'data-act="logout"') +
    smi("shutdown", "关闭系统…", 'data-act="shutdown"') +
    "</div>";

  const startBtn = $("#startbtn");
  function openStart() {
    startMenu.classList.add("open");
    startBtn.classList.add("pressed");
  }
  function closeStart() {
    startMenu.classList.remove("open");
    startBtn.classList.remove("pressed");
  }

  startBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    startMenu.classList.contains("open") ? closeStart() : openStart();
  });

  startMenu.addEventListener("click", (e) => {
    const sm = e.target.closest(".sm-item");
    if (!sm) return;
    if (sm.dataset.sub) return;
    const app = sm.dataset.app;
    const act = sm.dataset.act;

    if (app) {
      closeStart();
      if (app === "documents") openDocuments();
      else openApp(app);
      return;
    }

    switch (act) {
      case "run":
        closeStart();
        openRun();
        break;
      case "help":
        closeStart();
        openAbout();
        break;
      case "controlpanel":
        closeStart();
        openControlPanel();
        break;
      case "printer":
        closeStart();
        showDialog({ title: "打印机", icon: "printer", text: "没有安装打印机。", buttons: [{ label: "确定" }] });
        break;
      case "taskbar":
        closeStart();
        showDialog({
          title: "任务栏 属性",
          icon: "settings",
          text: "样品版本固定为“总在最前”，暂时不能改。",
        });
        break;
      case "folderopt":
        closeStart();
        showDialog({
          title: "文件夹选项",
          icon: "folder",
          text: "样品版本只支持“传统风格”的文件夹视图。",
        });
        break;
      case "find":
      case "find-net":
        closeStart();
        showDialog({
          title: "查找：所有文件",
          icon: "search",
          text: "样品版本没有实现文件搜索。",
        });
        break;
      case "dos":
        closeStart();
        openApp("dos");
        break;
      case "open-note":
        closeStart();
        openApp("notepad");
        break;
      case "link-bili":
        closeStart();
        openApp("ie");
        break;
      case "link-toy":
        closeStart();
        showDialog({
          title: "Toy 开发者小站",
          icon: "ie",
          text: "官方地址：<b>bilibilitoy.com</b><br>（样品版本不联网，只是记个位置）",
        });
        break;
      case "logout":
        closeStart();
        showDialog({
          title: "注销 Windows",
          icon: "logout",
          text: "确实要注销吗？",
          buttons: [
            { label: "是", action: () => location.reload() },
            { label: "否" },
          ],
        });
        break;
      case "shutdown":
        closeStart();
        openShutdownDialog();
        break;
    }
  });

  /* 关闭 Windows 对话框 */
  function openShutdownDialog() {
    let mode = "shutdown";
    const dlg = showDialog({
      title: "关闭 Windows",
      icon: "shutdown",
      text:
        "<div style='margin-bottom:4px'>您想要做什么？</div>" +
        '<label class="dlg-radio"><input type="radio" name="sdmode" value="sleep"> 将您的计算机转入睡眠状态</label>' +
        '<label class="dlg-radio"><input type="radio" name="sdmode" value="shutdown" checked> 关闭计算机</label>' +
        '<label class="dlg-radio"><input type="radio" name="sdmode" value="restart"> 重新启动计算机</label>' +
        '<label class="dlg-radio"><input type="radio" name="sdmode" value="dos"> 重新启动计算机并切换到 MS-DOS 方式</label>',
      buttons: [
        {
          label: "确定",
          action: () => {
            if (mode === "shutdown") return doShutdown();
            if (mode === "restart") return location.reload();
            if (mode === "sleep") {
              return showDialog({ title: "待机", icon: "warn", text: "样品版本不支持待机。" });
            }
            return openApp("dos");
          },
        },
        { label: "取消" },
      ],
    });
    $$('input[name="sdmode"]', dlg).forEach((r) =>
      r.addEventListener("change", () => {
        if (r.checked) mode = r.value;
      })
    );
  }

  document.addEventListener("click", (e) => {
    if (!e.target.closest("#startmenu") && !e.target.closest("#startbtn")) closeStart();
  });

  /* ---------------- 关机 ---------------- */
  function doShutdown() {
    wins.forEach((w) => {
      w.el.remove();
      if (w.taskBtn) w.taskBtn.remove();
    });
    wins.clear();
    $("#shutdown").classList.remove("hidden");
  }

  $("#rebootBtn").addEventListener("click", () => location.reload());

  /* ---------------- 键盘 ---------------- */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      hideMenu();
      closeStart();
    }
  });
  /* ---------------- 调试入口：?open=notepad,calc ---------------- */
  const params = new URLSearchParams(location.search);
  const openList = params.get("open");
  if (params.get("start")) {
    setTimeout(function () { openStart(); }, 3500);
  }
  if (openList) {
    setTimeout(function () {
      openList.split(",").forEach(function (k) {
        const key = k.trim();
        if (!key) return;
        if (key === "controlpanel") return openControlPanel();
        if (key === "about") return openAbout();
        openApp(key);
      });
    }, 3500);
  }
})();
