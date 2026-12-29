/* ─────────────────────────────────────────────────────────────
   order.js — Order Now form (homepage)
   Sends the order to the Apps Script (Code.gs → handleOrder), which
   re-prices it, assigns the order number, emails the customer and
   returns { status, orderId, total, payBy, venmoUrl }.
   On staging (data-env="staging") nothing is sent: a fake TEST order
   is shown so the flow can be reviewed safely.
   ───────────────────────────────────────────────────────────── */
(function () {
  const form = document.getElementById("orderForm");
  if (!form) return;

  const staging = document.documentElement.dataset.env === "staging";
  const endpoint = form.dataset.endpoint;
  const venmo = form.dataset.venmo;
  const hold = Number(form.dataset.hold || 48);
  const items = Array.from(form.querySelectorAll(".ord-item"));
  const totalEl = document.getElementById("oTotal");
  const errEl = document.getElementById("orderErr");
  const btn = document.getElementById("orderBtn");
  const done = document.getElementById("orderDone");
  const waitlist = document.getElementById("waitlistBlock");
  const $ = (id) => document.getElementById(id);

  // ── Quantity steppers + running total ──
  function qtyOf(row) { return Number(row.querySelector("output").value || row.querySelector("output").textContent) || 0; }
  function recalc() {
    let total = 0;
    items.forEach((row) => {
      const q = qtyOf(row), p = Number(row.dataset.price);
      row.querySelector(".ord-line").textContent = "$" + q * p;
      total += q * p;
    });
    totalEl.textContent = "$" + total;
    return total;
  }
  items.forEach((row) => {
    row.querySelectorAll("button[data-step]").forEach((b) =>
      b.addEventListener("click", () => {
        const out = row.querySelector("output");
        const next = Math.max(0, Math.min(20, qtyOf(row) + Number(b.dataset.step)));
        out.value = next; out.textContent = next;
        recalc(); clearErr();
      })
    );
  });

  // ── Errors / waitlist ──
  function showErr(msg, offerWaitlist) {
    errEl.innerHTML = "";
    errEl.append(msg + " ");
    if (offerWaitlist) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "ord-link"; b.textContent = "Join the waitlist instead";
      b.addEventListener("click", openWaitlist);
      errEl.append(b);
    }
    errEl.classList.add("on");
  }
  function clearErr() { errEl.classList.remove("on"); }
  function openWaitlist() {
    waitlist.classList.add("on");
    const email = $("oEmail").value, zip = $("oZip").value, name = $("oName").value.split(" ")[0];
    if (email && $("email")) $("email").value = email;
    if (zip && $("zip")) $("zip").value = zip;
    if (name && $("fname")) $("fname").value = name;
    waitlist.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  form.querySelectorAll("[data-show-waitlist]").forEach((b) => b.addEventListener("click", openWaitlist));
  form.addEventListener("input", clearErr);

  // ── Submit ──
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearErr();
    const order = { action: "order", items: {} };
    items.forEach((row) => { const q = qtyOf(row); if (q > 0) order.items[row.dataset.sku] = q; });
    // set by the box flavor picker, when the page has one (bars per box, 12 in total)
    if (order.items.box && form.dataset.boxPicks) order.boxPicks = JSON.parse(form.dataset.boxPicks);
    order.name = $("oName").value.trim();
    order.phone = $("oPhone").value.trim();
    order.email = $("oEmail").value.trim();
    order.address = $("oAddress").value.trim();
    order.county = $("oCounty").value;
    order.zip = $("oZip").value.trim();
    order.notes = $("oNotes").value.trim();

    if (!Object.keys(order.items).length) return showErr("Add at least one item.");
    if (!order.name || !order.phone || !order.address) return showErr("Please fill in your name, phone and delivery address.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(order.email)) return showErr("Please check your email address.");
    if (order.county === "__other" || !/^0[78]\d{3}$/.test(order.zip)) {
      return showErr("Sorry, we only deliver to select NJ counties for now.", true);
    }
    if (!order.county) return showErr("Please choose your county.");

    btn.disabled = true; btn.textContent = "Placing order…";
    let res;
    try {
      if (staging) {
        console.info("[staging] order not sent:", order);
        const t = recalc();
        res = { status: "ok", orderId: "GUTE-TEST", total: t, payBy: "48 hours from now (staging)",
                venmoUrl: "https://venmo.com/" + venmo + "?txn=pay&amount=" + t.toFixed(2) + "&note=GUTE-TEST" };
      } else {
        // text/plain keeps this a "simple" request, so Apps Script's JSON reply is readable
        const r = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(order) });
        res = await r.json();
      }
    } catch (err) {
      console.error("Order error:", err);
      res = { status: "error" };
    }
    btn.disabled = false; btn.textContent = "Place order →";

    // Require an order number: the old waitlist-only backend also answers
    // { status: "ok" }, and that must never look like a placed order.
    if (res.status === "ok" && res.orderId) return showDone(res);
    if (res.status === "out_of_area" || res.status === "cap_full") return showErr(res.message, true);
    if (res.status === "invalid") return showErr(res.message || "Please check the form.");
    showErr("Something went wrong placing your order. Please try again, or email contact@thegutecompany.com.");
  });

  function showDone(res) {
    const set = (k, v) => done.querySelectorAll('[data-od="' + k + '"]').forEach((el) => (el.textContent = v));
    set("num", res.orderId); set("num2", res.orderId); set("num3", res.orderId);
    set("total", "$" + res.total); set("payby", res.payBy || hold + " hours");
    const v = done.querySelector('[data-od="venmo"]');
    v.href = res.venmoUrl; v.textContent = "Pay $" + res.total + " with Venmo @" + venmo + " →";
    form.style.display = "none";
    done.classList.add("on");
    done.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  recalc();
})();
