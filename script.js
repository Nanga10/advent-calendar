(() => {
  const STORAGE_KEY = "advent-calendar-v1";
  const YEAR = 2026;                   // the December this calendar is for
  const BIG_DOORS = [24, 12];          // shown as 2x2 doors
  const WIDE_DOORS = [6, 18];          // shown as 2x1 doors

  const state = loadState();
  const $ = (id) => document.getElementById(id);

  // ---------- State ----------
  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (s && Array.isArray(s.opened)) return { checks: {}, redeemed: [], notes: {}, order: null, ...s };
    } catch (_) {}
    return { opened: [], checks: {}, redeemed: [], notes: {}, order: null };
  }
  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // ---------- Dates ----------
  function today() {
    return new Date();
  }
  // Which advent day it is: 0 before 1 Dec, 1–24 during, and stays 24+ afterwards
  // (so she can keep re-reading her doors after Christmas).
  function currentAdventDay() {
    const d = today();
    if (d < new Date(YEAR, 11, 1)) return 0;
    if (d.getFullYear() > YEAR) return 31;
    return d.getMonth() === 11 ? d.getDate() : 0;
  }
  function isUnlocked(day) {
    return currentAdventDay() >= day;
  }

  // ---------- Layout ----------
  function shuffledOrder() {
    if (state.order && state.order.length === DAYS.length) return state.order;
    const arr = DAYS.map((d) => d.day);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    state.order = arr;
    save();
    return arr;
  }

  function render() {
    const cal = $("calendar");
    cal.innerHTML = "";
    const current = currentAdventDay();

    shuffledOrder().forEach((dayNum) => {
      const data = DAYS.find((d) => d.day === dayNum);
      const cell = document.createElement("div");
      cell.className = "cell";
      if (BIG_DOORS.includes(dayNum)) cell.classList.add("big");
      if (WIDE_DOORS.includes(dayNum)) cell.classList.add("wide");
      if (state.opened.includes(dayNum) && isUnlocked(dayNum)) cell.classList.add("open");
      if (!isUnlocked(dayNum)) cell.classList.add("locked");
      if (dayNum === current && !state.opened.includes(dayNum)) cell.classList.add("today");

      const inside = document.createElement("div");
      inside.className = "inside";
      inside.textContent = data.emoji;
      inside.addEventListener("click", () => { if (isUnlocked(dayNum)) showModal(data); });

      const door = document.createElement("button");
      door.className = "door";
      door.setAttribute("aria-label", `Door ${dayNum}${isUnlocked(dayNum) ? "" : " (locked)"}`);
      door.innerHTML = `<span class="num">${dayNum}</span><span class="knob"></span>${isUnlocked(dayNum) ? "" : '<span class="lock">Sealed</span>'}`;
      door.addEventListener("click", () => openDoor(cell, data));

      cell.append(inside, door);
      cal.append(cell);
    });

    updateHeader();
  }

  function updateHeader() {
    const d = today();
    const xmas = new Date(d.getFullYear(), 11, 25);
    if (d > xmas && d.getMonth() === 11) xmas.setFullYear(xmas.getFullYear() + 1);
    const daysLeft = Math.ceil((xmas - d) / 86400000);
    const opened = state.opened.filter(isUnlocked).length;
    let msg;
    if (d.getMonth() === 11 && d.getDate() === 25) msg = "Merry Christmas, my love ♥";
    else if (daysLeft === 1) msg = "Just 1 sleep until Christmas!";
    else msg = `${daysLeft} sleeps until Christmas`;
    $("countdown").textContent = `${msg} · ${opened}/24 doors opened`;
  }

  // ---------- Interactions ----------
  function openDoor(cell, data) {
    if (!isUnlocked(data.day)) {
      cell.classList.remove("shake");
      void cell.offsetWidth; // restart animation
      cell.classList.add("shake");
      const wait = data.day - currentAdventDay();
      toast(currentAdventDay() === 0
        ? `This door is sealed until ${data.day} December.`
        : `Patience — ${wait} more day${wait === 1 ? "" : "s"} until door ${data.day}.`);
      return;
    }
    if (cell.classList.contains("open")) {
      showModal(data);
      return;
    }
    cell.classList.add("open");
    cell.classList.remove("today");
    if (!state.opened.includes(data.day)) state.opened.push(data.day);
    save();
    updateHeader();
    setTimeout(() => showModal(data), 550);
  }

  function showModal(data) {
    $("modalDay").textContent = data.tag ? `${data.day} December · ${data.tag}` : `${data.day} December`;
    $("modalEmoji").textContent = data.emoji;
    $("modalTitle").textContent = data.title;
    $("modalBody").textContent = data.body;

    const extra = $("modalExtra");
    extra.innerHTML = "";

    if (data.type === "joke" || data.type === "trivia" || data.type === "reveal") {
      const btn = document.createElement("button");
      btn.className = "reveal-btn";
      btn.textContent = data.type === "joke" ? "Tell me" : "Reveal";
      const ans = document.createElement("div");
      ans.className = "answer";
      btn.addEventListener("click", () => {
        ans.textContent = data.answer;
        btn.remove();
      });
      extra.append(btn, ans);
    }

    if (data.type === "checklist") {
      const ul = document.createElement("ul");
      ul.className = "checklist";
      const checks = state.checks[data.day] || [];
      data.items.forEach((item, i) => {
        const li = document.createElement("li");
        li.innerHTML = `<label><input type="checkbox" ${checks[i] ? "checked" : ""}> <span></span></label>`;
        li.querySelector("span").textContent = item;
        li.querySelector("input").addEventListener("change", (e) => {
          const c = state.checks[data.day] || [];
          c[i] = e.target.checked;
          state.checks[data.day] = c;
          save();
          if (data.items.every((_, k) => c[k])) {
            toast("All done — you're the best 💕");
            confetti(60);
          }
        });
        ul.append(li);
      });
      extra.append(ul);
    }

    if (data.type === "coupon") {
      const ticket = document.createElement("div");
      ticket.className = "coupon";
      const used = state.redeemed.includes(data.day);
      ticket.innerHTML = `<div class="coupon-label">Valid for one</div><div class="coupon-text"></div><div class="coupon-sign">With love, ${escapeHtml(CONFIG.from)}</div>`;
      ticket.querySelector(".coupon-text").textContent = data.coupon;
      if (used) ticket.classList.add("redeemed");
      const btn = document.createElement("button");
      btn.className = "reveal-btn";
      btn.textContent = used ? "Redeemed ♥" : "Redeem";
      btn.disabled = used;
      btn.addEventListener("click", () => {
        state.redeemed.push(data.day);
        save();
        ticket.classList.add("redeemed");
        btn.textContent = "Redeemed ♥";
        btn.disabled = true;
        toast("Coupon redeemed — show this to " + CONFIG.from + " 💕");
        confetti(50);
      });
      extra.append(ticket, btn);
    }

    if (data.type === "journal") {
      const ta = document.createElement("textarea");
      ta.className = "journal";
      ta.rows = 5;
      ta.placeholder = "Write here…";
      ta.value = state.notes[data.day] || "";
      const hint = document.createElement("div");
      hint.className = "journal-hint";
      hint.textContent = ta.value ? "Saved ♥" : "Your words are saved on this device";
      let t;
      ta.addEventListener("input", () => {
        state.notes[data.day] = ta.value;
        clearTimeout(t);
        t = setTimeout(() => { save(); hint.textContent = "Saved ♥"; }, 400);
      });
      extra.append(ta, hint);
    }

    if (data.signed) {
      const sig = document.createElement("div");
      sig.className = "signature";
      sig.textContent = "All my love, " + CONFIG.from + " ♥";
      extra.append(sig);
    }

    $("modal").showModal();
    if (data.confetti) confetti(160);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  // close dialog when clicking the backdrop
  $("modal").addEventListener("click", (e) => {
    if (e.target === $("modal")) $("modal").close();
  });

  let toastTimer;
  function toast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  // ---------- Snow ----------
  const canvas = $("snow");
  const ctx = canvas.getContext("2d");
  let flakes = [];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    const count = Math.round((innerWidth * innerHeight) / 14000);
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.4,
      s: Math.random() * 0.35 + 0.1,
      t: Math.random() * Math.PI * 2,
      w: Math.random() * Math.PI * 2,
    }));
  }

  function snow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const f of flakes) {
      f.t += 0.03;
      ctx.fillStyle = `rgba(244,226,176,${0.25 + 0.45 * (0.5 + 0.5 * Math.sin(f.t))})`;
      f.y += f.s;
      f.w += 0.01;
      f.x += Math.sin(f.w) * 0.4;
      if (f.y > canvas.height) { f.y = -5; f.x = Math.random() * canvas.width; }
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    drawConfetti();
    requestAnimationFrame(snow);
  }

  // ---------- Confetti ----------
  let bits = [];
  const COLORS = ["#d4af6a", "#f4e2b0", "#e8a0b4", "#7d0f2e", "#fff3cf"];
  function confetti(n) {
    if (reduceMotion) return;
    for (let i = 0; i < n; i++) {
      bits.push({
        x: innerWidth / 2,
        y: innerHeight / 2,
        vx: (Math.random() - 0.5) * 14,
        vy: Math.random() * -14 - 4,
        size: Math.random() * 6 + 4,
        c: COLORS[i % COLORS.length],
        rot: Math.random() * 6,
        life: 160,
      });
    }
  }
  function drawConfetti() {
    bits = bits.filter((b) => b.life-- > 0);
    for (const b of bits) {
      b.vy += 0.35;
      b.x += b.vx;
      b.y += b.vy;
      b.rot += 0.2;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.fillStyle = b.c;
      ctx.fillRect(-b.size / 2, -b.size / 4, b.size, b.size / 2);
      ctx.restore();
    }
  }

  addEventListener("resize", resize);
  resize();
  if (!reduceMotion) snow();

  $("eyebrow").textContent = `For ${CONFIG.to} · with love`;
  document.title = `${CONFIG.to}'s Advent Calendar`;
  render();
})();
