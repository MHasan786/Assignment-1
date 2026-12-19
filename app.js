(() => {
const IMG = {rcar:"images/rcar.jpg", a3:"images/a3.jpg", a4:"images/a4.jpg", a5:"images/a5.jpg", hero:"images/hero.jpg"};
const PH = "923006859893", MAPS = "https://maps.google.com/?q=CM24+6G4+Bahawalpur", FEE = 150;
const CATS = [
  ["Toys & Games","toys","RC cars, blocks & educational sets"],
  ["Kids Accessories & Tools","handyman","Pretend toolkits, safety gear & crafts"],
  ["Home Decoration","potted_plant","Economical lanterns, vases & accents"]];
// x/z crop one photo into several products (transform-origin, zoom)
const P = [
  {id:1,n:"4x4 Stunt Remote Control Car",c:CATS[0][0],p:2450,i:"rcar",t:"Bestseller",d:"All-terrain 4x4 stunt RC car with 360-degree spin wheels, rechargeable battery pack, and durable shock-absorbing bumper. One of our most requested toys in Kausar Colony.",s:[["Age Group","6+ Years"],["Battery","USB Rechargeable"],["Pickup","Same-Day"]]},
  {id:2,n:"Junior Carpenter Pretend Toolkit",c:CATS[1][0],p:1650,i:"a3",x:"74% 45%",z:1.5,t:"Popular",d:"A wooden toolbox packed with a pretend hammer, wrench and screwdriver, so little builders can fix things just like the grown-ups.",s:[["Age Group","3+ Years"],["Material","Wood & Plastic"],["Pickup","Same-Day"]]},
  {id:3,n:"120-Piece Rainbow Building Blocks",c:CATS[0][0],p:1250,i:"a4",t:"Great Value",d:"120 colourful wooden blocks in arches, cubes and cylinders for open-ended building, stacking and early counting.",s:[["Age Group","2+ Years"],["Pieces","120"],["Pickup","Same-Day"]]},
  {id:4,n:"Brass & Glass Table Lantern",c:CATS[2][0],p:1850,i:"a5",x:"30% 55%",z:1.3,t:"Decor",d:"A brass-framed geometric glass lantern. Hold a candle or LED tea light inside for a warm glow on any table or shelf.",s:[["Style","Brass & Glass"],["Light","Candle or LED"],["Pickup","Same-Day"]]},
  {id:5,n:"Wooden Tea Party & Kitchen Set",c:CATS[0][0],p:2100,i:"hero",x:"30% 80%",z:1.8,t:"New Arrival",d:"Wooden play-kitchen pieces for pretend cooking, serving and tea parties, made for little hands.",s:[["Age Group","3+ Years"],["Material","Wood"],["Pickup","Same-Day"]]},
  {id:6,n:"Kids Safety Helmet & Vest Kit",c:CATS[1][0],p:950,i:"a3",x:"22% 52%",z:1.9,t:"Economical",d:"A bright yellow builder’s helmet and vest kit, so young helpers are dressed for the job.",s:[["Age Group","3+ Years"],["Includes","Helmet & Vest"],["Pickup","Same-Day"]]},
  {id:7,n:"Ceramic Planter & Shelf Vase Duo",c:CATS[2][0],p:1100,i:"a5",x:"68% 62%",z:1.9,t:"Decor",d:"A ceramic planter with a matching shelf vase, an easy and economical way to freshen up any room.",s:[["Material","Ceramic"],["Pieces","2"],["Pickup","Same-Day"]]},
  {id:8,n:"Magnetic Alphabet & Math Board",c:CATS[0][0],p:850,i:"a4",x:"88% 60%",z:1.8,t:"Learning",d:"A magnetic board with letters and numbers for learning the alphabet and first sums at home.",s:[["Age Group","3+ Years"],["Skills","ABC & Maths"],["Pickup","Same-Day"]]}];
const R = [
  ["Wide Toy Selection",5,"Best kids accessories, toys and tools shop in town. Every toy is available and they stock the best and latest toys.","Local Guide · Google Maps"],
  ["Economical Rates",5,"Reasonable pricing and a lot of variety in each product. Great spot for both children’s gifts and home decoration items.","Verified Shopper · Bahawalpur"],
  ["Quality & Store Note",4,"Best quality toys and decor. Note: photography is not allowed inside the shop, so this online catalog lets you preview items at home.","Verified Shopper · Kausar Colony"]];

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const PKR = n => "Rs. " + n.toLocaleString("en-PK");
const ic = n => `<span class="material-symbols-outlined" aria-hidden="true">${n}</span>`;
const prod = id => P.find(p => p.id == id);
const img = (p, alt = p.n) => `<img src="${IMG[p.i]}" alt="${esc(alt)}" loading="lazy"${p.x ? ` style="transform-origin:${p.x};transform:scale(${p.z})"` : ""}>`;
const wa = (l, t, x = []) => `https://wa.me/${PH}?text=` + encodeURIComponent("Assalam-o-Alaikum Kausar Toy & Home Bazaar! I would like to order:\n" + l.join("\n") + "\nTotal: " + PKR(t) + (x.length ? "\n\n" + x.join("\n") : ""));

let cart = [], f = "All", q = "", qty = 1, mode = "pickup", done = null, pend = null, cur = null;
try { cart = JSON.parse(localStorage.getItem("kausar-cart") || "[]").filter(i => prod(i.id)); } catch (e) {}
const total = () => cart.reduce((s, i) => s + prod(i.id).p * i.q, 0);
const lines = () => cart.map(i => `${i.q}x ${prod(i.id).n} (${PKR(prod(i.id).p * i.q)})`);
const route = () => location.hash.slice(1) || "home";

/* ---------- views ---------- */
const card = p => `<article class="card pc"><div><a class="ph" href="#product-${p.id}" tabindex="-1" aria-hidden="true">${img(p)}<span class="tag">${esc(p.t)}</span></a>
<div class="pb"><span class="cat">${esc(p.c)}</span><h3><a href="#product-${p.id}">${esc(p.n)}</a></h3></div></div>
<div class="pf"><span class="price">${PKR(p.p)}</span><button class="btn p sm" type="button" data-act="add" data-id="${p.id}" aria-label="Add ${esc(p.n)} to cart">Add</button></div></article>`;

const hrs = `<dl class="hrs"><div><dt>Monday – Thursday</dt><dd>10:30 AM – 11:30 PM</dd></div><div><dt>Friday</dt><dd>11:30 AM – 11:30 PM</dd></div><div><dt>Saturday – Sunday</dt><dd>10:30 AM – 11:30 PM</dd></div></dl>`;
const vcards = () => `<div class="g3">
<div class="card vc">${ic("pin_drop")}<h3>Address &amp; Plus Code</h3><p>Kausar Colony, Bahawalpur</p><p class="mono big">CM24+6G4</p><a class="btn sm" href="${MAPS}" target="_blank" rel="noopener">${ic("directions")}Open in Google Maps</a></div>
<div class="card vc">${ic("call")}<h3>Phone &amp; WhatsApp</h3><p>Direct shop line</p><p class="mono big">+92 300 6859893</p><a class="btn sm" href="tel:+923006859893">Call Store Directly</a></div>
<div class="card vc">${ic("schedule")}<h3>Weekly Working Hours</h3><p>Open 7 days a week, with slightly later opening on Friday.</p>${hrs}</div></div>`;
const verified = t => `<div class="card vf">${ic("verified_user")}<div><h3>${t}</h3><p>Our physical shop in Kausar Colony holds a 4.4★ rating from 40 Google Maps reviews. Unrelated online sites or Trustpilot warnings sharing a similar name have no connection to our physical Bahawalpur store.</p></div></div>`;

const home = () => `
<section class="wrap hero"><div class="hb"><div>
  <span class="pill"><i class="dot"></i>4.4 ★ on Google (40 Reviews) · Verified Kausar Colony Store</span>
  <h1>Every Toy, Kids Tool &amp; Home Decor Piece in Bahawalpur</h1>
  <p>Known across Kausar Colony for wide variety and economical prices. Browse our latest toys, kids’ accessories &amp; tools, and home decoration items. Order via WhatsApp or pick up in store until 11:30 PM.</p>
  <div class="row"><a class="btn p" href="#home" data-s="catalog">Browse Full Catalog</a><a class="btn" href="${MAPS}" target="_blank" rel="noopener">${ic("directions")}Directions (CM24+6G4)</a></div>
</div><div class="himg"><img src="${IMG.hero}" alt="Curated shelves of wooden toys, kids pretend tools, and home decoration vases"></div></div></section>
<section class="wrap sec"><div class="g3">${CATS.map(([n, i, d]) => `<button class="card cc" type="button" data-act="cat" data-f="${esc(n)}"><span class="ci">${ic(i)}</span><span><h3>${esc(n)}</h3><small>${d}</small></span></button>`).join("")}</div></section>
<section class="wrap sec" id="catalog">
  <div class="shead"><div><h2>Store Catalog</h2><p>Reasonable prices with wide variety in every category. Add items to your bag for instant WhatsApp order.</p></div>
  <div class="tabs" role="group" aria-label="Product categories">${["All", ...CATS.map(c => c[0])].map(c => `<button class="tab" type="button" data-act="tab" data-f="${esc(c)}">${c == "All" ? "All Items" : esc(c)}</button>`).join("")}</div></div>
  <div class="grid" id="grid"></div>
  <div class="card none" id="none" hidden><h3>No matching items found</h3><p class="sub">Try clearing your search or switching to All Items.</p></div>
</section>
<section class="revs" id="reviews"><div class="wrap">
  <div class="shead"><div><h2>Loved by Bahawalpur Families</h2><p>4.4 out of 5 stars based on 40 verified Google Maps reviews for our Kausar Colony store.</p></div><span class="rate"><span class="star">${ic("star")}</span><b class="mono">4.4 / 5.0</b><small>(40 Google Reviews)</small></span></div>
  <div class="g3">${R.map(([h, n, t, a]) => `<figure class="card rv"><div class="row2"><h3>${h.replace("&", "&amp;")}</h3><span class="star">${n}.0 ★</span></div><q>“${t}”</q><small>${a}</small></figure>`).join("")}</div>
</div></section>
<section class="wrap sec"><div class="shead"><div><h2>Visit Kausar Colony, Bahawalpur</h2><p>Open 7 days a week until 11:30 PM. Call ahead to check stock or place a quick pickup order via WhatsApp.</p></div></div>${vcards()}${verified("Official Local Storefront")}</section>`;

const visit = () => `
<section class="wrap hero"><div class="hb one"><div><span class="pill"><i class="dot"></i>4.4 ★ on Google Maps (40 Reviews)</span>
<h1>Visit Our Shop in Kausar Colony, Bahawalpur</h1><p>Known across Bahawalpur for having every toy available, kids’ accessories and tools, and economical home decoration items under one roof.</p></div></div></section>
<section class="wrap sec">${vcards()}
<div class="note">${ic("photo_camera")}<p><b>In-Store Policy:</b> Photography is not permitted inside the shop. Use this website catalog to preview items and share with family.</p></div>
${verified("Verified Local Business in Bahawalpur")}
<div class="row" style="margin-top:24px"><a class="btn p lg" href="https://wa.me/${PH}" target="_blank" rel="noopener">${ic("chat")}Message Us on WhatsApp</a><a class="btn lg" href="#home" data-s="catalog">Browse the Catalog</a></div></section>`;

const missing = (h, t) => `<section class="co1"><div class="card"><h2>${h}</h2><p class="sub">${t}</p><a class="btn p" href="#home" data-s="catalog">Browse Catalog</a></div></section>`;

function product(id) {
  const p = cur = prod(id);
  if (!p) return missing("We couldn’t find that item", "It may be sold out, or the link is old.");
  qty = 1;
  const more = [1, 2, 3].map(k => P[(P.indexOf(p) + k) % P.length]);
  return `<div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><a href="#home" data-act="cat" data-f="${esc(p.c)}">${esc(p.c)}</a><span>/</span><span>${esc(p.n)}</span></nav>
<div class="pdp"><div><div class="gm" id="gm">${img(p)}</div>
  <div class="gt"><button type="button" class="on" data-act="thumb" data-k="0" aria-label="Front view">${img(p, "")}</button><button type="button" data-act="thumb" data-k="1" aria-label="Store shelf display"><img src="${IMG.hero}" alt=""></button></div></div>
<div class="pi"><div class="row"><span class="pill"><i class="dot"></i>In Stock · Kausar Colony Store</span><span class="pill">4.4 ★ Store Rating</span></div>
  <h1>${esc(p.n)}</h1>
  <div><div class="price big">${PKR(p.p)}</div><small>Economical local price · Ready for pickup or delivery</small></div>
  <p>${esc(p.d)}</p>
  <dl class="spec">${p.s.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
  <div class="row"><div class="qty"><button type="button" data-act="q" data-d="-1" aria-label="Decrease quantity">−</button><span class="mono" id="qv" aria-live="polite">1</span><button type="button" data-act="q" data-d="1" aria-label="Increase quantity">+</button></div>
  <button class="btn p lg grow" type="button" data-act="padd" data-id="${p.id}">${ic("shopping_bag")}<span class="bl" id="pl">Add to Cart · ${PKR(p.p)}</span></button></div>
  <a class="btn lg full" id="pwa" target="_blank" rel="noopener" href="${wa([`1x ${p.n} (${PKR(p.p)})`], p.p)}">${ic("chat")}Quick Order via WhatsApp (+92 300 6859893)</a>
  <small>Open daily in Kausar Colony, Bahawalpur (<span class="mono">CM24+6G4</span>) until 11:30 PM.</small></div></div>
<section class="sec"><div class="shead"><h2>More from Our Shelves</h2></div><div class="g3">${more.map(m => `<a class="card ml" href="#product-${m.id}"><span class="th">${img(m, "")}</span><span><b>${esc(m.n)}</b><span class="price">${PKR(m.p)}</span></span><span class="btn sm">View</span></a>`).join("")}</div></section></div>`;
}

function checkout() {
  if (done) return `<section class="co1"><div class="card">${ic("verified")}<h2>Order reserved!</h2><p class="sub">Our Kausar Colony team will confirm on WhatsApp (+92 300 6859893) shortly. Send your order details now to speed things up.</p>
<a class="btn p lg" href="${done}" target="_blank" rel="noopener">${ic("chat")}Send Order Details on WhatsApp</a><a class="btn" href="#home" data-s="catalog">Back to Catalog</a></div></section>`;
  if (!cart.length) return missing("Your cart is empty", "Add a few toys or decor pieces, then come back to confirm your order.");
  const o = (m, a, b) => `<button type="button" class="opt${mode == m ? " on" : ""}" data-act="mode" data-m="${m}" aria-pressed="${mode == m}"><b>${a}</b><small>${b}</small></button>`;
  return `<div class="wrap"><a class="back" href="#home" data-s="catalog">${ic("arrow_back")}Back to Catalog</a><div class="co">
<form id="cf" novalidate><div><h2>Complete Your Order</h2><p class="sub">Reserve for quick pickup in Kausar Colony or request local Bahawalpur delivery.</p></div>
<div class="opts" role="group" aria-label="Pickup or delivery">${o("pickup", "Store Pickup (Free)", "Kausar Colony · CM24+6G4")}${o("delivery", "Bahawalpur Delivery", "Cash on Delivery · " + PKR(FEE))}</div>
<label>Full Name<input id="nm" placeholder="e.g., Bilal Ahmed" autocomplete="name"></label>
<label>Mobile / WhatsApp<input id="ph" type="tel" placeholder="0300 1234567" autocomplete="tel"></label>
<label>Area / Street in Bahawalpur<input id="ad" placeholder="e.g., Kausar Colony, Street 4 (optional for pickup)" autocomplete="street-address"></label>
<p class="err" id="err" role="alert"></p>
<button class="btn p lg full" id="cbtn" type="submit"></button></form>
<aside class="card" id="sum" aria-label="Order summary"></aside></div></div>`;
}

/* ---------- behaviour ---------- */
function grid() {
  const k = q.trim().toLowerCase(), l = P.filter(p => (f == "All" || p.c == f) && (!k || (p.n + " " + p.c).toLowerCase().includes(k)));
  $("#grid").innerHTML = l.map(card).join("");
  $("#none").hidden = !!l.length;
  document.querySelectorAll(".tab").forEach(b => { const on = b.dataset.f == f; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
}

function sum() {
  const t = total(), fee = mode == "delivery" ? FEE : 0;
  $("#sum").innerHTML = `<h3>Order Summary</h3>` + cart.map(i => { const p = prod(i.id); return `<div class="ln"><span class="th">${img(p, "")}</span><div><b>${esc(p.n)}</b><small>Qty: ${i.q}</small></div><span class="price">${PKR(p.p * i.q)}</span></div>`; }).join("") +
    `<div class="row2"><span>Subtotal</span><span class="price">${PKR(t)}</span></div><div class="row2"><span>${fee ? "Delivery (Cash on Delivery)" : "Store Pickup"}</span><span class="price">${fee ? PKR(fee) : "Free"}</span></div>
<div class="row2 tt"><b>Total</b><b class="price">${PKR(t + fee)}</b></div><p class="note2">Pay in cash at Kausar Colony store or upon delivery. Verified 4.4★ local shop.</p>`;
  $("#cbtn").innerHTML = ic("check_circle") + "Confirm Order · " + PKR(t + fee);
}

function sync() {
  try { localStorage.setItem("kausar-cart", JSON.stringify(cart)); } catch (e) {}
  const n = cart.reduce((s, i) => s + i.q, 0), t = total();
  $("#cnt").textContent = n; $("#cnt").hidden = !n;
  $("#items").innerHTML = cart.length ? cart.map(i => { const p = prod(i.id); return `<div class="card ln"><span class="th">${img(p, "")}</span><div><b>${esc(p.n)}</b><span class="price">${PKR(p.p)}</span></div>
<div class="qty sm"><button type="button" data-act="dec" data-id="${p.id}" aria-label="Decrease quantity of ${esc(p.n)}">−</button><span class="mono">${i.q}</span><button type="button" data-act="inc" data-id="${p.id}" aria-label="Increase quantity of ${esc(p.n)}">+</button></div></div>`; }).join("")
    : `<div class="empty"><h3>Your cart is empty</h3><p>Add toys, kids’ tools, or home decor items to begin.</p></div>`;
  $("#tot").textContent = PKR(t);
  $("#dwa").href = cart.length ? wa(lines(), t) : `https://wa.me/${PH}`;
  $("#dco").hidden = !cart.length;
  if ($("#sum")) cart.length ? sum() : render();
}

function setQty(id, d) {
  const i = cart.find(x => x.id == id); if (!i) return;
  i.q += d; if (i.q < 1) cart = cart.filter(x => x != i);
  sync();
}
function add(id, n, b) {
  const i = cart.find(x => x.id == id); i ? i.q += n : cart.push({id: +id, q: n});
  done = null; sync();
  const l = b.querySelector(".bl") || b, h = l.textContent;
  l.textContent = "Added ✓"; setTimeout(() => l.textContent = h, 1200);
}
function openCart(o) {
  $("#dr").classList.toggle("open", o); $("#bd").classList.toggle("open", o); $("#dr").inert = !o;
  document.body.style.overflow = o ? "hidden" : "";
  (o ? $("#dx") : $("#cartbtn")).focus();
}

function render() {
  const [r, a] = route().split(/-(.*)/), v = {home, visit, checkout, product: () => product(a)}[r] || home;
  $("#view").innerHTML = v();
  if ($("#cf")) sum();
  if ($("#grid")) grid();
  document.title = (cur && r == "product" ? cur.n + " — " : "") + "Kausar Toy & Home Bazaar — Kausar Colony, Bahawalpur";
  const t = pend && $("#" + pend); pend = null;
  t ? t.scrollIntoView() : scrollTo(0, 0);
}

document.addEventListener("click", e => {
  const s = e.target.closest("[data-s]");
  if (s) {
    pend = s.dataset.s;
    if (s.getAttribute("href") == "#" + route()) { e.preventDefault(); $("#" + pend).scrollIntoView({behavior: "smooth"}); pend = null; }
  }
  const b = e.target.closest("[data-act]"); if (!b) return;
  const a = b.dataset.act, id = b.dataset.id;
  if (a == "add") add(id, 1, b);
  else if (a == "padd") add(id, qty, b);
  else if (a == "cart") openCart(true);
  else if (a == "close") openCart(false);
  else if (a == "inc") setQty(id, 1);
  else if (a == "dec") setQty(id, -1);
  else if (a == "tab" || a == "cat") {
    f = b.dataset.f; pend = "catalog";
    if (route() == "home") { e.preventDefault(); grid(); $("#catalog").scrollIntoView({behavior: "smooth"}); pend = null; }
  } else if (a == "q") {
    qty = Math.max(1, Math.min(20, qty + +b.dataset.d));
    $("#qv").textContent = qty; $("#pl").textContent = "Add to Cart · " + PKR(cur.p * qty);
    $("#pwa").href = wa([`${qty}x ${cur.n} (${PKR(cur.p * qty)})`], cur.p * qty);
  } else if (a == "thumb") {
    $("#gm").innerHTML = b.dataset.k == "0" ? img(cur) : `<img src="${IMG.hero}" alt="Store shelf display">`;
    document.querySelectorAll(".gt button").forEach(x => x.classList.toggle("on", x == b));
  } else if (a == "mode") {
    mode = b.dataset.m;
    document.querySelectorAll(".opt").forEach(x => { const on = x.dataset.m == mode; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
    sum();
  }
});

document.addEventListener("submit", e => {
  e.preventDefault();
  const nm = $("#nm").value.trim(), ph = $("#ph").value.trim(), ad = $("#ad").value.trim(), d = mode == "delivery";
  const er = nm.length < 2 ? ["#nm", "Enter your full name."]
    : ph.replace(/\D/g, "").length < 10 ? ["#ph", "Enter a mobile number with at least 10 digits, like 0300 1234567."]
    : d && !ad ? ["#ad", "Enter your area or street so we can deliver in Bahawalpur."] : null;
  if (er) { $("#err").textContent = er[1]; $(er[0]).focus(); return; }
  done = wa(lines(), total() + (d ? FEE : 0), [`Name: ${nm}`, `Phone: ${ph}`, d ? `Delivery (Cash on Delivery, ${PKR(FEE)}) to: ${ad}` : "Store pickup in Kausar Colony"]);
  cart = []; sync();
});

$("#q").addEventListener("input", e => {
  q = e.target.value;
  if (route() == "home") { grid(); const c = $("#catalog"); if (q && c.getBoundingClientRect().top > innerHeight * .7) c.scrollIntoView(); }
  else if (q) { pend = "catalog"; location.hash = "home"; }
});
document.addEventListener("keydown", e => { if (e.key == "Escape" && $("#dr").classList.contains("open")) openCart(false); });
addEventListener("hashchange", render);
sync(); render();
})();
