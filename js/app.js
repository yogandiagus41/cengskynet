const T = {
 id:{navProducts:"Aplikasi",navHow:"Cara order",heroTitle:"Semua langganan hiburanmu, satu keranjang.",heroText:"Pilih aplikasi, tentukan paket, lalu beli dalam sekali klik. Tanpa daftar akun.",heroBtn:"Pilih aplikasi",prodTitle:"Pilih aplikasi",prodText:"Ketuk aplikasi untuk melihat paket dan harganya.",search:"Cari aplikasi…",all:"Semua",video:"Video",music:"Musik",edit:"Edit",tool:"Utilitas",from:"Mulai",none:"Aplikasi tidak ditemukan. Coba kata lain.",howTitle:"Cara order",howText:"Empat langkah dari memilih sampai akunmu aktif.",codePh:"Masukkan voucher",faqTitle:"Pertanyaan umum",cartTitle:"Keranjang",empty:"Keranjang masih kosong. Pilih paket dulu, ya.",voucher:"Voucher",apply:"Pakai",subtotal:"Total sebelum diskon",discount:"Diskon voucher",total:"Total bayar",buy:"Beli sekarang",added:"Masuk keranjang",add:"Tambah ke keranjang",remove:"Hapus",ok:(p,n,s)=>`Diskon ${p}% untuk ${n} aplikasi. Kamu hemat ${s}.`,more:(n,p)=>`Tambah ${n} aplikasi lagi untuk diskon ${p}%.`,bad:"Voucher tidak valid.",see:"Lihat keranjang",hello:"Halo CengskyNet, saya mau pesan:",thanks:"Mohon info ketersediaan dan cara pembayarannya. Terima kasih.",
 disclaimer:"CengskyNet bukan mitra resmi dan tidak berafiliasi dengan pemilik aplikasi. Semua nama merek milik pemiliknya masing-masing.",
 steps:[["bi-grid","Pilih aplikasi dan paket","Ketuk aplikasi, baca keterangan tiap paket, lalu tekan ikon keranjang.","Bisa pilih lebih dari satu aplikasi."],["bi-ticket-perforated","Cek keranjang dan pakai voucher","Periksa pesanan dan atur jumlahnya.","Masukkan voucher di keranjang."],["bi-bag-check","Klik Beli sekarang","Rincian pesanan dan total bayar terisi otomatis.","Admin mengonfirmasi stok dan pembayaran."],["bi-lightning-charge","Aktivasi akun","Ikuti arahan admin sampai paketmu aktif.","Cek akun begitu diterima."]],
 faq:[["Berapa lama proses aktivasi?","Tergantung antrean dan stok. Admin memberi perkiraan waktu saat pesanan dikonfirmasi."],["Data apa yang dibutuhkan untuk aktivasi?","Tergantung paket: bisa email, nomor HP, atau akun yang disiapkan admin. Jangan pernah membagikan kode OTP atau password email utama."],["Akun tidak bisa login, bagaimana?","Jangan ganti password atau data akun. Kirim tangkapan layar pesan errornya ke admin."],["Premium hilang sebelum masa aktif habis?","Laporkan ke admin beserta bukti pembelian. Penanganannya mengikuti ketentuan garansi, tanyakan sebelum membayar."],["Muncul pesan batas perangkat?","Pastikan jumlah perangkat sesuai paket. Keluar dari perangkat lain, lalu coba lagi atau hubungi admin."]]},
 en:{navProducts:"Apps",navHow:"How to order",heroTitle:"All your entertainment plans, one cart.",heroText:"Pick an app, choose a plan, and buy in one click. No sign-up.",heroBtn:"Browse apps",prodTitle:"Choose an app",prodText:"Tap an app to see its plans and prices.",search:"Search apps…",all:"All",video:"Video",music:"Music",edit:"Editing",tool:"Tools",from:"From",none:"No app found. Try another word.",howTitle:"How to order",howText:"Four steps from choosing to an active account.",codePh:"Enter voucher",faqTitle:"Common questions",cartTitle:"Cart",empty:"Your cart is empty. Pick a plan first.",voucher:"Voucher",apply:"Apply",subtotal:"Total before discount",discount:"Voucher discount",total:"Total to pay",buy:"Buy now",added:"Added to cart",add:"Add to cart",remove:"Remove",ok:(p,n,s)=>`${p}% off for ${n} app(s). You save ${s}.`,more:(n,p)=>`Add ${n} more app(s) to get ${p}% off.`,bad:"Invalid voucher.",see:"View cart",hello:"Hello CengskyNet, I would like to order:",thanks:"Please confirm availability and payment details. Thank you.",
 disclaimer:"CengskyNet is not an official partner of, or affiliated with, the app owners. All brand names belong to their owners.",
 steps:[["bi-grid","Choose app and plan","Tap an app, read each plan, then press the cart icon.","You can pick several apps."],["bi-ticket-perforated","Check cart and add voucher","Review your order and set the quantities.","Enter your voucher in the cart."],["bi-bag-check","Click Buy now","Your order details and total are filled in automatically.","The admin confirms stock and payment."],["bi-lightning-charge","Activate","Follow the admin’s instructions until your plan is active.","Check the account as soon as you receive it."]],
 faq:[["How long does activation take?","It depends on the queue and stock. The admin gives an estimate when confirming."],["What is needed for activation?","Depending on the plan: an email, phone number, or an account prepared by the admin. Never share OTP codes or your main email password."],["I cannot log in. What now?","Do not change the password or account details. Send the admin a screenshot of the error."],["Premium stopped before it expired?","Report it with proof of purchase. It is handled under the warranty terms, so ask about them before paying."],["Seeing a device limit message?","Match the number of devices to your plan. Sign out elsewhere, then retry or contact the admin."]]}
};
const $ = s => document.querySelector(s);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
let lang = load("cs_lang", "id"), theme = load("cs_theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
let cart = load("cs_cart", {}), code = load("cs_code", ""), cat = "all", open = new Set();
const t = k => T[lang][k];
const rp = n => "Rp" + n.toLocaleString("id-ID");
const find = key => { const [a, p] = key.split(":"), app = APPS.find(x => x.id === a), plan = app?.plans.find(x => x.id === p); return plan && { app, plan }; };

function totals() {
  const sub = Object.entries(cart).reduce((s, [k, q]) => s + find(k).plan.price * q, 0);
  const n = new Set(Object.keys(cart).map(k => k.split(":")[0])).size;
  const pct = code === VOUCHER_CODE ? (TIERS.find(([min]) => n >= min)?.[1] || 0) : 0;
  const disc = Math.round(sub * pct / 100);
  return { sub, disc, total: sub - disc, n, pct };
}
const logo = a => `${a.name[0].toUpperCase()}<img src="${a.logo}" alt="" onerror="this.remove()">`;

function renderList() {
  const q = $("#search").value.toLowerCase();
  const apps = APPS.filter(a => (cat === "all" || a.cat === cat) && a.name.toLowerCase().includes(q));
  $("#list").innerHTML = apps.map(a => `<div class="col-md-6 col-lg-4"><article class="app" id="app-${a.id}">
    <button class="app-head" data-bs-toggle="collapse" data-bs-target="#p-${a.id}" aria-expanded="${open.has(a.id)}">
      <span class="logo" style="background:${a.color}">${logo(a)}</span>
      <span><strong>${a.name}</strong><small>${t("from")} ${rp(Math.min(...a.plans.map(p => p.price)))}</small></span><i class="bi bi-chevron-down"></i></button>
    <div class="collapse ${open.has(a.id) ? "show" : ""}" id="p-${a.id}" data-app="${a.id}"><p class="info">${a.info[lang]}</p>${a.plans.map(p => `<div class="plan">
      <div><strong>${p.name}</strong><small>${p.desc[lang]}</small></div><b>${rp(p.price)}</b>
      <button class="add" data-add="${a.id}:${p.id}" aria-label="${t("add")}: ${a.name} ${p.name}"><i class="bi bi-cart-plus"></i></button></div>`).join("")}</div>
  </article></div>`).join("") || `<p>${t("none")}</p>`;
}

function renderCart() {
  Object.keys(cart).forEach(k => { if (!find(k) || !(cart[k] > 0)) delete cart[k]; });
  save("cs_cart", cart);
  const entries = Object.entries(cart), count = entries.reduce((s, [, q]) => s + q, 0), { sub, disc, total, n, pct } = totals();
  $("#count").textContent = count;
  $("#items").innerHTML = entries.map(([k, q]) => { const { app, plan } = find(k); return `<div class="item">
    <div class="d-flex justify-content-between"><strong>${app.name}</strong><b>${rp(plan.price * q)}</b></div>
    <small>${plan.name}, ${rp(plan.price)}</small>
    <div class="qty d-flex align-items-center gap-2 mt-2"><button data-key="${k}" data-d="-1">−</button><span>${q}</span><button data-key="${k}" data-d="1">+</button>
    <button class="btn btn-link btn-sm text-danger ms-auto w-auto border-0" data-key="${k}" data-d="0">${t("remove")}</button></div></div>`; }).join("") || `<p>${t("empty")}</p>`;
  $("#checkout").hidden = !count;
  $("#sub").textContent = rp(sub); $("#disc").textContent = "- " + rp(disc); $("#total").textContent = rp(total);
  const m = $("#vmsg"), next = [...TIERS].reverse().find(([min]) => min > n);
  m.className = !code ? "" : "vnote " + (code === VOUCHER_CODE ? "" : "bad");
  m.innerHTML = !code ? "" : code !== VOUCHER_CODE ? t("bad") : `<strong>${t("ok")(pct, n, rp(disc))}</strong>` + (next ? `<br>${t("more")(next[0] - n, next[1])}` : "");
  $("#floatbar").hidden = !count;
  $("#floatbar").textContent = `${t("see")} (${count}): ${rp(total)}`;
}

function render() {
  document.documentElement.lang = lang;
  document.documentElement.dataset.bsTheme = theme;
  $("#theme i").className = "bi " + (theme === "dark" ? "bi-sun" : "bi-moon-stars");
  $("#lang").textContent = lang === "id" ? "EN" : "ID";
  document.querySelectorAll("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
  $("#search").placeholder = t("search");
  $("#chips").innerHTML = ["all","video","music","edit","tool"].map(c => `<button class="${c === cat ? "on" : ""}" data-cat="${c}">${t(c)}</button>`).join("");
  $("#steps").innerHTML = t("steps").map(([ic, h, p, tip]) => `<li><i class="bi ${ic}"></i><div><h3>${h}</h3><p>${p}</p><span>${tip}</span></div></li>`).join("");
  $("#faqList").innerHTML = t("faq").map(([q, a], i) => `<div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#f${i}">${q}</button></h3><div id="f${i}" class="accordion-collapse collapse" data-bs-parent="#faqList"><div class="accordion-body">${a}</div></div></div>`).join("");
  renderList(); renderCart();
}

function toast(msg) { const e = $("#toast"); e.textContent = msg; e.classList.add("show"); clearTimeout(toast.id); toast.id = setTimeout(() => e.classList.remove("show"), 1500); }

$("#wall").innerHTML = APPS.map(a => `<button style="background:${a.color}" data-go="${a.id}" aria-label="${a.name}" title="${a.name}">${logo(a)}</button>`).join("");
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const d = b.dataset;
  if (d.add) { cart[d.add] = (cart[d.add] || 0) + 1; renderCart(); toast(t("added")); }
  if (d.key) { d.d === "0" ? delete cart[d.key] : cart[d.key] += +d.d; renderCart(); }
  if (d.cat) { cat = d.cat; render(); }
  if (d.go) { cat = "all"; $("#search").value = ""; open.add(d.go); render(); $("#app-" + d.go).scrollIntoView(); }
});
["shown", "hidden"].forEach(ev => document.addEventListener(ev + ".bs.collapse", e => {
  const id = e.target.dataset.app; if (id) ev === "shown" ? open.add(id) : open.delete(id);
}));
$("#search").addEventListener("input", renderList);
$("#lang").onclick = () => { lang = lang === "id" ? "en" : "id"; save("cs_lang", lang); render(); };
$("#theme").onclick = () => { theme = theme === "dark" ? "light" : "dark"; save("cs_theme", theme); render(); };
const applyCode = () => { code = $("#code").value.trim().toUpperCase(); save("cs_code", code === VOUCHER_CODE ? code : ""); renderCart(); };
$("#apply").onclick = applyCode;
$("#code").addEventListener("keydown", e => { if (e.key === "Enter") applyCode(); });
$("#buy").onclick = () => {
  const { sub, disc, total } = totals();
  const lines = Object.entries(cart).map(([k, q], i) => { const { app, plan } = find(k); return `${i + 1}. ${app.name} - ${plan.name} x${q} = ${rp(plan.price * q)}`; });
  const msg = [t("hello"), "", ...lines, "", `${t("subtotal")}: ${rp(sub)}`, `${t("voucher")}: ${disc ? code : "-"}`, `${t("discount")}: ${rp(disc)}`, `${t("total")}: ${rp(total)}`, "", t("thanks")].join("\n");
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
};
$("#code").value = code;
render();
