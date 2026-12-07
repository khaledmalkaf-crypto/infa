/* INFA Lab partner portal (lab.infa-ksa.com/account).
   Owners: their linked products, views and orders, and change requests.
   Admin: approve or reject requests (approval publishes to the site), activate owners,
   link products to owners, record sales.  Works in Arabic and English (from <html lang>). */
(function () {
  "use strict";
  var EN = document.documentElement.lang === "en";
  var T = EN ? {
    signin: "Sign in", register: "Create an account", email: "Email", password: "Password", name: "Full name",
    phone: "Mobile", signout: "Sign out", welcome: "Welcome", loading: "Loading…",
    regDone: "Your account was created. If asked, confirm your email, then sign in. INFA will activate your account after reviewing it.",
    pending: "Your account is waiting for activation by the INFA team. We'll contact you soon.",
    myProducts: "My products", noProducts: "No products are linked to your account yet. Submit your first product below.",
    views: "Views", requests: "Order requests", sold: "Sold", last30: "Last 30 days",
    stage: { review: "Under review", production: "In production", live: "Live in the store", paused: "Paused" },
    myRequests: "My requests", noRequests: "No requests yet.",
    status: { pending: "Waiting for approval", approved: "Approved and published", rejected: "Rejected", changes: "Changes requested" },
    kind: { "new": "New product", edit: "Edit" },
    submitTitle: "Submit a product or a change", whichProduct: "Product", newProduct: "A new product",
    nameAr: "Product name (Arabic)", nameEn: "Product name (English)", tagAr: "Short description (Arabic)", tagEn: "Short description (English)",
    storyAr: "The product story (Arabic)", storyEn: "The product story (English)", price: "Suggested price (SAR)",
    featAr: "Features (Arabic), one per line", featEn: "Features (English), one per line",
    images: "Product photos", files: "Design files (3D, drawings, PCB…) — private", send: "Send for approval",
    sent: "Sent. You'll see the decision here.", needOne: "Add at least a name and one photo for a new product.",
    noteFromAdmin: "Note from INFA:", uploadFail: "A file could not be uploaded:", tooBig: "is larger than 50 MB",
    adminTitle: "Admin", queue: "Requests waiting for you", queueEmpty: "Nothing is waiting.", owner: "Owner",
    slug: "Page link (lowercase English and dashes, e.g. desk-lamp)", approve: "Approve and publish", reject: "Reject",
    askChanges: "Ask for changes", note: "Note to the owner", publishing: "Publishing…",
    published: "Published. The site updates within about a minute.", decided: "Saved.",
    partners: "Owners", active: "Active", activate: "Activate", deactivate: "Deactivate",
    link: "Link a product to an owner", linkBtn: "Link", productSlug: "Product page link (slug)", chooseOwner: "Choose the owner",
    sale: "Record a sale", qty: "Quantity", channel: "Channel", save: "Save", allProducts: "All products",
    salla: "Salla store", other: "Other", files_: "Files", photos_: "Photos", open: "Open", error: "Something went wrong:",
    notReady: "The partner portal is being set up and will open soon."
  } : {
    signin: "تسجيل الدخول", register: "إنشاء حساب", email: "البريد الإلكتروني", password: "كلمة المرور", name: "الاسم الكامل",
    phone: "الجوال", signout: "تسجيل الخروج", welcome: "أهلاً", loading: "جاري التحميل…",
    regDone: "انشأ حسابك. إذا طُلب منك أكّد بريدك الإلكتروني، وبعدها سجّل دخولك. فريق INFA يفعّل حسابك بعد المراجعة.",
    pending: "حسابك بانتظار التفعيل من فريق INFA، وبنتواصل معك قريب.",
    myProducts: "منتجاتي", noProducts: "ما فيه منتجات مربوطة بحسابك للحين. ارفع أول منتج لك من النموذج تحت.",
    views: "المشاهدات", requests: "طلبات الشراء", sold: "المبيعات", last30: "آخر 30 يوم",
    stage: { review: "تحت المراجعة", production: "في التصنيع", live: "معروض في المتجر", paused: "موقوف" },
    myRequests: "طلباتي", noRequests: "ما فيه طلبات للحين.",
    status: { pending: "بانتظار الموافقة", approved: "انقبل وانعرض", rejected: "مرفوض", changes: "مطلوب تعديل" },
    kind: { "new": "منتج جديد", edit: "تعديل" },
    submitTitle: "ارفع منتج أو تعديل", whichProduct: "المنتج", newProduct: "منتج جديد",
    nameAr: "اسم المنتج (عربي)", nameEn: "اسم المنتج (إنجليزي)", tagAr: "وصف قصير (عربي)", tagEn: "وصف قصير (إنجليزي)",
    storyAr: "قصة المنتج (عربي)", storyEn: "قصة المنتج (إنجليزي)", price: "السعر المقترح (ر.س)",
    featAr: "المميزات (عربي)، كل ميزة في سطر", featEn: "المميزات (إنجليزي)، كل ميزة في سطر",
    images: "صور المنتج", files: "ملفات التصميم (3D، رسومات، PCB…) — خاصة", send: "أرسل للموافقة",
    sent: "انرسل. بيظهر لك القرار هنا.", needOne: "للمنتج الجديد لازم اسم وصورة وحدة على الأقل.",
    noteFromAdmin: "ملاحظة من INFA:", uploadFail: "ما قدرنا نرفع ملف:", tooBig: "أكبر من 50 ميجا",
    adminTitle: "الإدارة", queue: "طلبات بانتظارك", queueEmpty: "ما فيه شي بانتظارك.", owner: "صاحب المنتج",
    slug: "رابط الصفحة (حروف إنجليزية صغيرة وشرطة، مثل desk-lamp)", approve: "موافقة ونشر", reject: "رفض",
    askChanges: "اطلب تعديل", note: "ملاحظة لصاحب المنتج", publishing: "جاري النشر…",
    published: "انتشر. الموقع يتحدث خلال دقيقة تقريباً.", decided: "انحفظ.",
    partners: "أصحاب المنتجات", active: "مفعّل", activate: "تفعيل", deactivate: "إيقاف",
    link: "ربط منتج بصاحبه", linkBtn: "ربط", productSlug: "رابط صفحة المنتج (slug)", chooseOwner: "اختر صاحب المنتج",
    sale: "تسجيل بيعة", qty: "الكمية", channel: "القناة", save: "حفظ", allProducts: "كل المنتجات",
    salla: "متجر سلة", other: "أخرى", files_: "الملفات", photos_: "الصور", open: "فتح", error: "صار خطأ:",
    notReady: "بوابة الشركاء قيد التجهيز وبتنفتح قريباً."
  };

  var root = document.getElementById("acc");
  var cfg = window.INFA_SB || {};
  if (!root) return;
  if (!cfg.url || !cfg.key || !window.supabase) { root.innerHTML = '<p class="acc-msg">' + T.notReady + "</p>"; return; }
  var sb = window.supabase.createClient(cfg.url, cfg.key);
  var me = null, profile = null;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function h(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }
  function msg(el, text, bad) { el.textContent = text; el.className = "acc-note" + (bad ? " is-bad" : " is-ok"); el.hidden = false; }
  function lines(s) { return String(s || "").split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function fail(e) { return T.error + " " + ((e && (e.message || e.error_description || e.error)) || e); }

  // ---------------------------------------------------------------- sign in / register
  function renderAuth() {
    root.innerHTML = "";
    var box = h('<div class="acc-card acc-auth">' +
      '<div class="acc-tabs"><button type="button" data-t="in" aria-pressed="true">' + T.signin + '</button>' +
      '<button type="button" data-t="up" aria-pressed="false">' + T.register + "</button></div>" +
      '<form class="acc-form" data-f="in">' +
      '<label>' + T.email + '<input name="email" type="email" required autocomplete="email"></label>' +
      '<label>' + T.password + '<input name="password" type="password" required minlength="8" autocomplete="current-password"></label>' +
      '<button class="infa-btn infa-btn--amber" type="submit">' + T.signin + '</button><p class="acc-note" hidden></p></form>' +
      '<form class="acc-form" data-f="up" hidden>' +
      '<label>' + T.name + '<input name="full_name" required></label>' +
      '<label>' + T.phone + '<input name="phone" type="tel" required></label>' +
      '<label>' + T.email + '<input name="email" type="email" required autocomplete="email"></label>' +
      '<label>' + T.password + '<input name="password" type="password" required minlength="8" autocomplete="new-password"></label>' +
      '<button class="infa-btn infa-btn--amber" type="submit">' + T.register + '</button><p class="acc-note" hidden></p></form></div>');
    root.appendChild(box);
    box.querySelectorAll(".acc-tabs button").forEach(function (b) {
      b.onclick = function () {
        box.querySelectorAll(".acc-tabs button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        box.querySelector('[data-f="in"]').hidden = b.dataset.t !== "in";
        box.querySelector('[data-f="up"]').hidden = b.dataset.t !== "up";
      };
    });
    box.querySelector('[data-f="in"]').onsubmit = function (e) {
      e.preventDefault(); var f = e.target, n = f.querySelector(".acc-note");
      sb.auth.signInWithPassword({ email: f.email.value.trim(), password: f.password.value }).then(function (r) {
        if (r.error) return msg(n, fail(r.error), true); start();
      });
    };
    box.querySelector('[data-f="up"]').onsubmit = function (e) {
      e.preventDefault(); var f = e.target, n = f.querySelector(".acc-note");
      sb.auth.signUp({ email: f.email.value.trim(), password: f.password.value,
        options: { data: { full_name: f.full_name.value.trim(), phone: f.phone.value.trim() }, emailRedirectTo: location.origin + location.pathname } })
        .then(function (r) { if (r.error) return msg(n, fail(r.error), true); msg(n, T.regDone); f.reset(); });
    };
  }

  // ---------------------------------------------------------------- shared pieces
  function header() {
    var bar = h('<div class="acc-top"><div><span class="infa-eyebrow">' + (profile.role === "admin" ? T.adminTitle : T.welcome) + '</span>' +
      "<h1>" + esc(profile.full_name || me.email) + '</h1></div><button class="infa-btn infa-btn--ghost" type="button">' + T.signout + "</button></div>");
    bar.querySelector("button").onclick = function () { sb.auth.signOut().then(start); };
    return bar;
  }

  function chart(days) {
    var max = Math.max(1, Math.max.apply(null, days.map(function (d) { return d.views; })));
    return '<div class="acc-chart" aria-label="' + T.last30 + '">' + days.map(function (d) {
      return '<i style="height:' + Math.round(4 + 96 * d.views / max) + '%" title="' + d.day + ": " + d.views + '"></i>';
    }).join("") + "</div>";
  }

  function statsBlock(products, stats) {
    if (!products.length) return '<p class="acc-msg">' + T.noProducts + "</p>";
    return '<div class="acc-grid">' + products.map(function (p) {
      var rows = stats.filter(function (s) { return s.slug === p.slug; });
      var last = rows.slice(-30);
      var sum = function (k, r) { return (r || rows).reduce(function (a, s) { return a + Number(s[k] || 0); }, 0); };
      var page = (EN ? "/en" : "") + "/store/" + p.slug + "/";
      return '<div class="acc-card"><div class="acc-card__head"><h3>' + esc(EN ? (p.name_en || p.name_ar) : (p.name_ar || p.name_en) || p.slug) + "</h3>" +
        '<span class="acc-badge is-' + p.stage + '">' + (T.stage[p.stage] || p.stage) + "</span></div>" +
        '<div class="acc-nums"><div><b>' + sum("views") + "</b><small>" + T.views + "</small></div>" +
        "<div><b>" + sum("requests") + "</b><small>" + T.requests + "</small></div>" +
        "<div><b>" + sum("sold") + "</b><small>" + T.sold + "</small></div></div>" +
        '<small class="acc-sub">' + T.last30 + "</small>" + chart(last) +
        (p.stage === "live" ? '<a class="acc-link" href="' + page + '" target="_blank" rel="noopener">' + page + "</a>" : "") + "</div>";
    }).join("") + "</div>";
  }

  function requestRow(r, admin) {
    var pl = r.payload || {};
    return '<li class="acc-req"><div><b>' + esc(pl.name_ar || pl.name_en || r.slug || "—") + "</b> <small>· " + (T.kind[r.kind] || r.kind) +
      " · " + new Date(r.created_at).toLocaleDateString(EN ? "en-GB" : "ar-SA") + (admin && r.owner ? " · " + esc(r.owner) : "") + "</small></div>" +
      '<span class="acc-badge is-' + r.status + '">' + (T.status[r.status] || r.status) + "</span>" +
      (r.admin_note ? '<p class="acc-sub">' + T.noteFromAdmin + " " + esc(r.admin_note) + "</p>" : "") + "</li>";
  }

  // ---------------------------------------------------------------- owner view
  function renderOwner() {
    root.innerHTML = ""; root.appendChild(header());
    if (!profile.active) { root.appendChild(h('<p class="acc-msg">' + T.pending + "</p>")); return; }
    var wrap = h('<div><h2 class="acc-h">' + T.myProducts + '</h2><div class="acc-slot" data-s="p">' + T.loading + "</div>" +
      '<h2 class="acc-h">' + T.myRequests + '</h2><ul class="acc-list" data-s="r"><li>' + T.loading + "</li></ul>" +
      '<h2 class="acc-h">' + T.submitTitle + '</h2><div data-s="f"></div></div>');
    root.appendChild(wrap);
    Promise.all([
      sb.from("products").select("*").order("created_at"),
      sb.rpc("my_product_stats", { p_days: 90 }),
      sb.from("change_requests").select("*").order("created_at", { ascending: false }),
    ]).then(function (res) {
      var products = res[0].data || [], stats = res[1].data || [], reqs = res[2].data || [];
      wrap.querySelector('[data-s="p"]').innerHTML = statsBlock(products, stats);
      wrap.querySelector('[data-s="r"]').innerHTML = reqs.length ? reqs.map(function (r) { return requestRow(r); }).join("") : "<li>" + T.noRequests + "</li>";
      wrap.querySelector('[data-s="f"]').appendChild(submitForm(products));
    });
  }

  function upload(files, folder) {
    var out = [], chain = Promise.resolve();
    Array.prototype.forEach.call(files, function (file) {
      chain = chain.then(function () {
        if (file.size > 52428800) throw new Error(file.name + " " + T.tooBig);
        var clean = file.name.toLowerCase().replace(/[^a-z0-9.\-_]+/g, "-").slice(-60);
        var path = me.id + "/" + folder + "/" + Date.now().toString(36) + "-" + clean;
        return sb.storage.from("partner-files").upload(path, file, { upsert: false }).then(function (r) {
          if (r.error) throw new Error(T.uploadFail + " " + file.name + " (" + r.error.message + ")");
          out.push(path);
        });
      });
    });
    return chain.then(function () { return out; });
  }

  function submitForm(products) {
    var f = h('<form class="acc-card acc-form">' +
      "<label>" + T.whichProduct + '<select name="slug"><option value="">' + T.newProduct + "</option>" +
      products.map(function (p) { return '<option value="' + esc(p.slug) + '">' + esc(p.name_ar || p.slug) + "</option>"; }).join("") + "</select></label>" +
      '<div class="acc-2"><label>' + T.nameAr + '<input name="name_ar"></label><label>' + T.nameEn + '<input name="name_en" dir="ltr"></label></div>' +
      '<div class="acc-2"><label>' + T.tagAr + '<textarea name="tagline_ar" rows="2"></textarea></label><label>' + T.tagEn + '<textarea name="tagline_en" rows="2" dir="ltr"></textarea></label></div>' +
      '<div class="acc-2"><label>' + T.storyAr + '<textarea name="story_ar" rows="3"></textarea></label><label>' + T.storyEn + '<textarea name="story_en" rows="3" dir="ltr"></textarea></label></div>' +
      '<div class="acc-2"><label>' + T.featAr + '<textarea name="feat_ar" rows="3"></textarea></label><label>' + T.featEn + '<textarea name="feat_en" rows="3" dir="ltr"></textarea></label></div>' +
      "<label>" + T.price + '<input name="price" type="number" min="0" step="1"></label>' +
      "<label>" + T.images + '<input name="images" type="file" accept="image/jpeg,image/png,image/webp" multiple></label>' +
      "<label>" + T.files + '<input name="files" type="file" multiple></label>' +
      '<button class="infa-btn infa-btn--amber" type="submit">' + T.send + '</button><p class="acc-note" hidden></p></form>');
    f.onsubmit = function (e) {
      e.preventDefault();
      var n = f.querySelector(".acc-note"), btn = f.querySelector("button[type=submit]");
      var isNew = !f.slug.value;
      if (isNew && (!f.name_ar.value.trim() || !f.images.files.length)) return msg(n, T.needOne, true);
      btn.disabled = true; msg(n, T.loading);
      var fa = lines(f.feat_ar.value), fe = lines(f.feat_en.value);
      var payload = {};
      ["name_ar", "name_en", "tagline_ar", "tagline_en", "story_ar", "story_en"].forEach(function (k) { if (f[k].value.trim()) payload[k] = f[k].value.trim(); });
      if (f.price.value) payload.price = parseInt(f.price.value, 10);
      if (fa.length) payload.features = fa.map(function (a, i) { return { ar: a, en: fe[i] || "" }; });
      upload(f.images.files, "images").then(function (imgs) {
        if (imgs.length) payload.images = imgs.map(function (p) { return { path: p, alt_ar: payload.name_ar || "", alt_en: payload.name_en || "" }; });
        return upload(f.files.files, "files");
      }).then(function (files) {
        return sb.from("change_requests").insert({ owner_id: me.id, slug: f.slug.value || null, kind: isNew ? "new" : "edit", payload: payload, files: files });
      }).then(function (r) {
        if (r.error) throw r.error;
        msg(n, T.sent); f.reset(); setTimeout(renderOwner, 1200);
      }).catch(function (err) { msg(n, fail(err), true); }).then(function () { btn.disabled = false; });
    };
    return f;
  }

  // ---------------------------------------------------------------- admin view
  function renderAdmin() {
    root.innerHTML = ""; root.appendChild(header());
    var wrap = h('<div><h2 class="acc-h">' + T.queue + '</h2><div data-s="q">' + T.loading + "</div>" +
      '<h2 class="acc-h">' + T.allProducts + '</h2><div data-s="p">' + T.loading + "</div>" +
      '<div class="acc-2"><div><h2 class="acc-h">' + T.link + '</h2><div data-s="l"></div></div>' +
      '<div><h2 class="acc-h">' + T.sale + '</h2><div data-s="s"></div></div></div>' +
      '<h2 class="acc-h">' + T.partners + '</h2><div data-s="o">' + T.loading + "</div></div>");
    root.appendChild(wrap);
    Promise.all([
      sb.from("profiles").select("*").order("created_at"),
      sb.from("products").select("*").order("created_at"),
      sb.rpc("my_product_stats", { p_days: 90 }),
      sb.from("change_requests").select("*").in("status", ["pending", "changes"]).order("created_at"),
    ]).then(function (res) {
      var people = res[0].data || [], products = res[1].data || [], stats = res[2].data || [], queue = res[3].data || [];
      var nameOf = function (id) { var p = people.find(function (x) { return x.id === id; }); return p ? (p.full_name || p.phone || id.slice(0, 8)) : "—"; };
      // queue
      var q = wrap.querySelector('[data-s="q"]');
      q.innerHTML = queue.length ? "" : '<p class="acc-msg">' + T.queueEmpty + "</p>";
      queue.forEach(function (r) { q.appendChild(reviewCard(r, nameOf(r.owner_id))); });
      // products with numbers and owners
      wrap.querySelector('[data-s="p"]').innerHTML = statsBlock(products.map(function (p) {
        return Object.assign({}, p, { name_ar: (p.name_ar || p.slug) + " · " + nameOf(p.owner_id), name_en: (p.name_en || p.slug) + " · " + nameOf(p.owner_id) });
      }), stats);
      // link a product to an owner
      var owners = people.filter(function (p) { return p.role === "partner"; });
      var opts = owners.map(function (p) { return '<option value="' + p.id + '">' + esc(p.full_name || p.phone) + "</option>"; }).join("");
      var lf = h('<form class="acc-card acc-form"><label>' + T.productSlug + '<input name="slug" dir="ltr" required pattern="[a-z0-9]+(-[a-z0-9]+)*" list="acc-slugs"></label>' +
        '<datalist id="acc-slugs">' + products.map(function (p) { return '<option value="' + esc(p.slug) + '">'; }).join("") + "</datalist>" +
        "<label>" + T.chooseOwner + '<select name="owner" required>' + opts + "</select></label>" +
        '<div class="acc-2"><label>' + T.nameAr + '<input name="name_ar"></label><label>' + T.nameEn + '<input name="name_en" dir="ltr"></label></div>' +
        '<button class="infa-btn infa-btn--main" type="submit">' + T.linkBtn + '</button><p class="acc-note" hidden></p></form>');
      lf.onsubmit = function (e) {
        e.preventDefault(); var n = lf.querySelector(".acc-note");
        var row = { slug: lf.slug.value.trim(), owner_id: lf.owner.value, stage: "live", updated_at: new Date().toISOString() };
        if (lf.name_ar.value.trim()) row.name_ar = lf.name_ar.value.trim();
        if (lf.name_en.value.trim()) row.name_en = lf.name_en.value.trim();
        sb.from("products").upsert(row).then(function (r) { if (r.error) return msg(n, fail(r.error), true); msg(n, T.decided); setTimeout(renderAdmin, 900); });
      };
      wrap.querySelector('[data-s="l"]').appendChild(lf);
      // record a sale
      var sf = h('<form class="acc-card acc-form"><label>' + T.whichProduct + '<select name="slug">' +
        products.map(function (p) { return '<option value="' + esc(p.slug) + '">' + esc(p.name_ar || p.slug) + "</option>"; }).join("") + "</select></label>" +
        '<div class="acc-2"><label>' + T.qty + '<input name="qty" type="number" min="1" value="1" required></label>' +
        "<label>" + T.channel + '<select name="channel"><option value="salla">' + T.salla + '</option><option value="whatsapp">WhatsApp</option><option value="other">' + T.other + "</option></select></label></div>" +
        "<label>" + T.note + '<input name="note"></label><button class="infa-btn infa-btn--main" type="submit">' + T.save + '</button><p class="acc-note" hidden></p></form>');
      sf.onsubmit = function (e) {
        e.preventDefault(); var n = sf.querySelector(".acc-note");
        sb.from("orders").insert({ slug: sf.slug.value, qty: parseInt(sf.qty.value, 10), channel: sf.channel.value, kind: "sale", note: sf.note.value, created_by: me.id })
          .then(function (r) { if (r.error) return msg(n, fail(r.error), true); msg(n, T.decided); sf.reset(); });
      };
      wrap.querySelector('[data-s="s"]').appendChild(sf);
      // owners
      var o = wrap.querySelector('[data-s="o"]');
      o.innerHTML = '<ul class="acc-list">' + people.map(function (p) {
        return '<li class="acc-req"><div><b>' + esc(p.full_name || "—") + "</b> <small>· " + esc(p.phone) + (p.role === "admin" ? " · " + T.adminTitle : "") + "</small></div>" +
          (p.role === "admin" ? "" : '<button type="button" class="infa-btn infa-btn--ghost" data-id="' + p.id + '" data-on="' + (p.active ? 1 : 0) + '">' + (p.active ? T.deactivate : T.activate) + "</button>") +
          '<span class="acc-badge ' + (p.active ? "is-approved" : "is-pending") + '">' + (p.active ? T.active : T.status.pending) + "</span></li>";
      }).join("") + "</ul>";
      o.querySelectorAll("button[data-id]").forEach(function (b) {
        b.onclick = function () {
          sb.from("profiles").update({ active: b.dataset.on !== "1" }).eq("id", b.dataset.id).then(function () { renderAdmin(); });
        };
      });
    });
  }

  function reviewCard(r, ownerName) {
    var pl = r.payload || {};
    var card = h('<div class="acc-card acc-review"><div class="acc-card__head"><h3>' + esc(pl.name_ar || r.slug || T.newProduct) + "</h3>" +
      '<span class="acc-badge is-' + r.status + '">' + (T.kind[r.kind] || r.kind) + "</span></div>" +
      '<p class="acc-sub">' + T.owner + ": " + esc(ownerName) + " · " + new Date(r.created_at).toLocaleString(EN ? "en-GB" : "ar-SA") + "</p>" +
      '<dl class="acc-dl">' + Object.keys(pl).filter(function (k) { return k !== "images"; }).map(function (k) {
        var v = pl[k]; if (Array.isArray(v)) v = v.map(function (x) { return typeof x === "object" ? (x.ar || "") + (x.en ? " / " + x.en : "") : x; }).join(" · ");
        return "<dt>" + esc(k) + "</dt><dd>" + esc(v) + "</dd>";
      }).join("") + "</dl>" +
      '<div class="acc-thumbs" data-s="img"></div><div class="acc-files" data-s="fil"></div>' +
      (r.slug ? "" : "<label>" + T.slug + '<input name="slug" dir="ltr" pattern="[a-z0-9]+(-[a-z0-9]+)*" required></label>') +
      "<label>" + T.note + '<input name="note"></label>' +
      '<div class="acc-actions"><button type="button" class="infa-btn infa-btn--amber" data-a="ok">' + T.approve + "</button>" +
      '<button type="button" class="infa-btn infa-btn--ghost" data-a="changes">' + T.askChanges + "</button>" +
      '<button type="button" class="infa-btn infa-btn--ghost" data-a="rejected">' + T.reject + '</button></div><p class="acc-note" hidden></p></div>');
    var paths = (pl.images || []).map(function (i) { return i.path; }).filter(Boolean);
    paths.concat(r.files || []).forEach(function (p, i) {
      sb.storage.from("partner-files").createSignedUrl(p, 3600).then(function (s) {
        if (!s.data) return;
        if (i < paths.length) card.querySelector('[data-s="img"]').appendChild(h('<a href="' + s.data.signedUrl + '" target="_blank" rel="noopener"><img src="' + s.data.signedUrl + '" alt=""></a>'));
        else card.querySelector('[data-s="fil"]').appendChild(h('<a class="acc-link" href="' + s.data.signedUrl + '" target="_blank" rel="noopener">' + esc(p.split("/").pop()) + "</a>"));
      });
    });
    var n = card.querySelector(".acc-note");
    card.querySelectorAll("[data-a]").forEach(function (b) {
      b.onclick = function () {
        var note = card.querySelector('[name="note"]').value.trim();
        if (b.dataset.a !== "ok") {
          sb.from("change_requests").update({ status: b.dataset.a, admin_note: note, decided_at: new Date().toISOString(), decided_by: me.id }).eq("id", r.id)
            .then(function (x) { if (x.error) return msg(n, fail(x.error), true); msg(n, T.decided); setTimeout(renderAdmin, 900); });
          return;
        }
        var slugIn = card.querySelector('[name="slug"]');
        if (slugIn && !slugIn.checkValidity()) { slugIn.reportValidity(); return; }
        msg(n, T.publishing); card.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
        sb.auth.getSession().then(function (s) {
          return fetch(cfg.url + "/functions/v1/publish-product", {
            method: "POST",
            headers: { "Content-Type": "application/json", apikey: cfg.key, Authorization: "Bearer " + s.data.session.access_token },
            body: JSON.stringify({ request_id: r.id, slug: slugIn ? slugIn.value.trim() : undefined, publish: true }),
          });
        }).then(function (resp) { return resp.json(); }).then(function (out) {
          if (!out.ok) throw new Error(out.error || "publish failed");
          if (note) sb.from("change_requests").update({ admin_note: note }).eq("id", r.id);
          msg(n, T.published); setTimeout(renderAdmin, 1500);
        }).catch(function (e) { msg(n, fail(e), true); card.querySelectorAll("button").forEach(function (x) { x.disabled = false; }); });
      };
    });
    return card;
  }

  // ---------------------------------------------------------------- start
  function start() {
    root.innerHTML = '<p class="acc-msg">' + T.loading + "</p>";
    sb.auth.getUser().then(function (r) {
      me = r.data && r.data.user;
      if (!me) return renderAuth();
      return sb.from("profiles").select("*").eq("id", me.id).single().then(function (p) {
        profile = p.data || { full_name: "", role: "partner", active: false };
        profile.role === "admin" ? renderAdmin() : renderOwner();
      });
    });
  }
  sb.auth.onAuthStateChange(function (ev) { if (ev === "SIGNED_OUT") start(); });
  start();
})();
