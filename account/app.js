/* INFA Lab partner portal (lab.infa-ksa.com/account), Arabic and English (from <html lang>).
   Partner: profile (brand, logo, private socials), products and their numbers, orders with
            status steps, payouts, product / change requests (published only after approval).
   Admin:   review queue (editable before publishing), orders (record, assign, notify on WhatsApp,
            payouts), products, partners (suspend, reactivate, delete + ban, reset link), ban list.
   Customers never reach a partner: no partner contact details are shown on the site, and partners
   never see customer details (those live in an admin-only table). */
(function () {
  "use strict";
  var EN = document.documentElement.lang === "en";
  var WA = "966595833167";
  var T = EN ? {
    signin: "Sign in", register: "Create an account", email: "Email", password: "Password", name: "Full name", phone: "Mobile",
    signout: "Sign out", welcome: "Welcome", loading: "Loading…", save: "Save", send: "Send for approval", cancel: "Cancel",
    forgot: "Forgot your password? Message us on WhatsApp", newPass: "Choose a new password", setPass: "Save the new password",
    passSaved: "Your password was changed. You are signed in.", banned: "We can't create an account with this email or mobile number. Please contact us.",
    regDone: "Your account was created. If asked, confirm your email, then sign in. INFA will activate your account after reviewing it.",
    pending: "Your account is waiting for activation by the INFA team. We'll contact you soon.",
    suspended: "Your account is paused. Please contact INFA.",
    tabs: { products: "My products", orders: "Orders", profile: "My profile", submit: "Add a product", requests: "My requests" },
    views: "Views", requests: "Order requests", sold: "Sold", last30: "Last 30 days",
    stage: { review: "Under review", production: "In production", live: "Live in the store", paused: "Paused" },
    rstatus: { pending: "Waiting for approval", approved: "Approved and published", rejected: "Rejected", changes: "Changes requested" },
    kind: { "new": "New product", edit: "Edit", profile: "Profile" },
    ostatus: { "new": "New", accepted: "Accepted", ready: "Ready", handed_over: "Handed to INFA", delivered: "Delivered", cancelled: "Cancelled" },
    pstatus: { none: "—", due: "Payout due", paid: "Paid" },
    next: { "new": "I got the order", accepted: "It's ready", ready: "Handed to INFA" },
    noProducts: "No products are linked to your account yet.", noRequests: "No requests yet.", noOrders: "No orders yet.",
    due: "Due to you", paid: "Paid to you", open: "Open orders", deliverBy: "Deliver by", qty: "Qty", payout: "Your payout", order: "Order",
    brandAr: "Brand name (Arabic)", brandEn: "Brand name (English)", bioAr: "About the brand (Arabic) — no phone numbers or accounts",
    bioEn: "About the brand (English) — no phone numbers or accounts", logo: "Logo", socialsT: "Your accounts (seen by INFA only, never shown to customers)",
    profileSent: "Sent. Your public profile changes appear after INFA approves them.",
    whichProduct: "Product", newProduct: "A new product", nameAr: "Product name (Arabic)", nameEn: "Product name (English)",
    tagAr: "Short description (Arabic)", tagEn: "Short description (English)", storyAr: "Product story (Arabic)", storyEn: "Product story (English)",
    featAr: "Features (Arabic), one per line", featEn: "Features (English), one per line", price: "Price for customers (SAR)",
    kwAr: "Search words (Arabic), separated by commas", kwEn: "Search words (English), separated by commas",
    howMade: "Who makes it", made: { partner: "I make it when there is an order", infa: "INFA makes it when there is an order", stock: "INFA keeps stock of it" },
    leadDays: "Days needed to make it", stockQty: "Stock quantity", payoutPer: "What you receive per piece (SAR) — private",
    images: "Product photos", files: "Design files (3D, drawings, PCB…) — private", needOne: "A new product needs at least a name and one photo.",
    sent: "Sent for approval.", tellInfa: "Tell INFA on WhatsApp", uploadFail: "A file could not be uploaded:", tooBig: "is larger than 50 MB",
    noteFromAdmin: "Note from INFA:", error: "Something went wrong:",
    admin: "Admin", aTabs: { queue: "Waiting for you", orders: "Orders", products: "Products", partners: "Partners", bans: "Ban list" },
    queueEmpty: "Nothing is waiting.", owner: "Owner", slug: "Page link (lowercase English and dashes, e.g. desk-lamp)",
    makerSlug: "Brand page link (lowercase English and dashes, e.g. d-robotics)", approve: "Approve and publish", reject: "Reject",
    askChanges: "Ask for changes", note: "Note to the owner", publishing: "Publishing…", published: "Published. The site updates within about a minute.",
    saved: "Saved.", removeImg: "Remove this photo",
    newOrder: "Record an order", channel: "Came from", customer: "Customer (INFA only)", contact: "Customer contact (INFA only)",
    privateNote: "Note (INFA only)", fulfiller: "Who makes it", dueDate: "Delivery date", payoutTotal: "Partner payout for this order (SAR)",
    notify: "Notify the partner on WhatsApp", markPaid: "Mark payout as paid", status: "Status",
    channels: { whatsapp: "WhatsApp", salla: "Salla store", email: "Email", transfer: "Bank transfer", other: "Other" },
    link: "Link a product to an owner", linkBtn: "Link", productSlug: "Product page link (slug)", chooseOwner: "Owner",
    active: "Active", inactive: "Paused", activate: "Reactivate", suspend: "Pause", del: "Delete", sure: "Sure? Delete for good",
    resetLink: "Password reset link", copy: "Copy", sendWa: "Send on WhatsApp", banAlso: "Also ban this email and mobile",
    unban: "Remove ban", bansEmpty: "No one is banned.", deleted: "Deleted.", socials: "Accounts",
    notReady: "The partner portal is being set up and will open soon."
  } : {
    signin: "تسجيل الدخول", register: "إنشاء حساب", email: "البريد الإلكتروني", password: "كلمة المرور", name: "الاسم الكامل", phone: "الجوال",
    signout: "تسجيل الخروج", welcome: "أهلاً", loading: "جاري التحميل…", save: "حفظ", send: "أرسل للموافقة", cancel: "إلغاء",
    forgot: "نسيت كلمة السر؟ تواصل معنا على الواتساب", newPass: "اختر كلمة سر جديدة", setPass: "احفظ كلمة السر الجديدة",
    passSaved: "تغيّرت كلمة السر، وأنت داخل حسابك الحين.", banned: "ما نقدر ننشئ حساب بهذا الإيميل أو الرقم. تواصل معنا.",
    regDone: "انشأ حسابك. إذا طُلب منك أكّد بريدك الإلكتروني، وبعدها سجّل دخولك. فريق INFA يفعّل حسابك بعد المراجعة.",
    pending: "حسابك بانتظار التفعيل من فريق INFA، وبنتواصل معك قريب.",
    suspended: "حسابك موقوف مؤقتاً. تواصل مع فريق INFA.",
    tabs: { products: "منتجاتي", orders: "الطلبات", profile: "ملفي", submit: "أضف منتج", requests: "طلباتي" },
    views: "المشاهدات", requests: "طلبات الشراء", sold: "المبيعات", last30: "آخر 30 يوم",
    stage: { review: "تحت المراجعة", production: "في التصنيع", live: "معروض في المتجر", paused: "موقوف" },
    rstatus: { pending: "بانتظار الموافقة", approved: "انقبل وانعرض", rejected: "مرفوض", changes: "مطلوب تعديل" },
    kind: { "new": "منتج جديد", edit: "تعديل", profile: "الملف التعريفي" },
    ostatus: { "new": "جديد", accepted: "مستلم", ready: "جاهز", handed_over: "تسلّمه المعمل", delivered: "وصل للعميل", cancelled: "ملغي" },
    pstatus: { none: "—", due: "مستحق", paid: "محوّل" },
    next: { "new": "استلمت الطلب", accepted: "جاهز للتسليم", ready: "سلّمته للمعمل" },
    noProducts: "ما فيه منتجات مربوطة بحسابك للحين.", noRequests: "ما فيه طلبات للحين.", noOrders: "ما فيه طلبات شراء للحين.",
    due: "مستحقاتك", paid: "المحوّل لك", open: "طلبات مفتوحة", deliverBy: "التسليم قبل", qty: "الكمية", payout: "مستحقك", order: "طلب",
    brandAr: "اسم العلامة (عربي)", brandEn: "اسم العلامة (إنجليزي)", bioAr: "نبذة عن العلامة (عربي) — بدون أرقام أو حسابات تواصل",
    bioEn: "نبذة عن العلامة (إنجليزي) — بدون أرقام أو حسابات تواصل", logo: "الشعار", socialsT: "حساباتك (يشوفها فريق INFA فقط، وما تظهر للعملاء)",
    profileSent: "انرسل. تعديلات ملفك العام تظهر بعد موافقة فريق INFA.",
    whichProduct: "المنتج", newProduct: "منتج جديد", nameAr: "اسم المنتج (عربي)", nameEn: "اسم المنتج (إنجليزي)",
    tagAr: "وصف قصير (عربي)", tagEn: "وصف قصير (إنجليزي)", storyAr: "قصة المنتج (عربي)", storyEn: "قصة المنتج (إنجليزي)",
    featAr: "المميزات (عربي)، كل ميزة في سطر", featEn: "المميزات (إنجليزي)، كل ميزة في سطر", price: "سعر البيع للعميل (ر.س)",
    kwAr: "كلمات البحث (عربي)، تفصل بينها بفاصلة", kwEn: "كلمات البحث (إنجليزي)، تفصل بينها بفاصلة",
    howMade: "مين يصنعه", made: { partner: "أنا أصنعه لما يجي طلب", infa: "المعمل يصنعه لما يجي طلب", stock: "مخزون احتياطي عند المعمل" },
    leadDays: "كم يوم يحتاج التصنيع", stockQty: "عدد القطع في المخزون", payoutPer: "مستحقك عن كل قطعة (ر.س) — خاص",
    images: "صور المنتج", files: "ملفات التصميم (3D، رسومات، PCB…) — خاصة", needOne: "للمنتج الجديد لازم اسم وصورة وحدة على الأقل.",
    sent: "انرسل للموافقة.", tellInfa: "بلّغ المعمل على الواتساب", uploadFail: "ما قدرنا نرفع ملف:", tooBig: "أكبر من 50 ميجا",
    noteFromAdmin: "ملاحظة من INFA:", error: "صار خطأ:",
    admin: "الإدارة", aTabs: { queue: "بانتظارك", orders: "الطلبات", products: "المنتجات", partners: "الشركاء", bans: "قائمة الحظر" },
    queueEmpty: "ما فيه شي بانتظارك.", owner: "صاحب المنتج", slug: "رابط الصفحة (حروف إنجليزية صغيرة وشرطة، مثل desk-lamp)",
    makerSlug: "رابط صفحة العلامة (حروف إنجليزية صغيرة وشرطة، مثل d-robotics)", approve: "موافقة ونشر", reject: "رفض",
    askChanges: "اطلب تعديل", note: "ملاحظة لصاحب المنتج", publishing: "جاري النشر…", published: "انتشر. الموقع يتحدث خلال دقيقة تقريباً.",
    saved: "انحفظ.", removeImg: "شيل هالصورة",
    newOrder: "تسجيل طلب", channel: "جا عن طريق", customer: "العميل (للمعمل فقط)", contact: "تواصل العميل (للمعمل فقط)",
    privateNote: "ملاحظة (للمعمل فقط)", fulfiller: "مين يصنعه", dueDate: "موعد التسليم", payoutTotal: "مستحق الشريك لهالطلب (ر.س)",
    notify: "بلّغ الشريك على الواتساب", markPaid: "حوّلت المستحق", status: "الحالة",
    channels: { whatsapp: "واتساب", salla: "متجر سلة", email: "إيميل", transfer: "تحويل بنكي", other: "أخرى" },
    link: "ربط منتج بصاحبه", linkBtn: "ربط", productSlug: "رابط صفحة المنتج (slug)", chooseOwner: "صاحب المنتج",
    active: "مفعّل", inactive: "موقوف", activate: "إعادة تفعيل", suspend: "إيقاف", del: "حذف", sure: "متأكد؟ احذف نهائياً",
    resetLink: "رابط استعادة كلمة السر", copy: "نسخ", sendWa: "أرسل على الواتساب", banAlso: "احظر الإيميل والجوال كمان",
    unban: "رفع الحظر", bansEmpty: "ما فيه أحد محظور.", deleted: "انحذف.", socials: "الحسابات",
    notReady: "بوابة الشركاء قيد التجهيز وبتنفتح قريباً."
  };
  // statistics, filters and sorting (partner orders and products)
  var T2 = EN ? {
    sortBy: "Sort", sorts: { smart: "Needs action first", newest: "Newest", oldest: "Oldest", due: "Delivery date", payout: "Highest payout" },
    psorts: { views: "Most viewed", sold: "Best selling", requests: "Most requested", newest: "Newest" },
    fstatus: { open: "Open", done: "Done", cancelled: "Cancelled", all: "All" },
    periods: { "30": "Last 30 days", "90": "Last 3 months", "365": "Last year", all: "All time" },
    allProducts: "All products", searchOrders: "Search by order number or product", late: "Late", pieces: "Pieces",
    perProduct: "By product", byMonth: "Pieces ordered per month", ordersN: "Orders", noMatch: "No orders match this filter.",
    noProductsAll: "No products yet.", total: "Total",
    terms: "I confirm that I own this product or hold the rights to sell it, and that it does not infringe anyone else's intellectual property (patents, designs, trademarks, copyright, software) and complies with the laws and regulations in force in Saudi Arabia. INFA Innovation Lab is a sales platform only and is not responsible for the product or its ownership; I alone bear full legal responsibility for it.",
    termsNeed: "Please read and accept the statement before sending.", termsOk: "Owner accepted the ownership and responsibility statement on", termsNo: "Sent before the ownership statement existed."
  } : {
    sortBy: "الترتيب", sorts: { smart: "الأهم أول (المطلوب منك)", newest: "الأحدث", oldest: "الأقدم", due: "موعد التسليم", payout: "الأعلى مستحق" },
    psorts: { views: "الأكثر مشاهدة", sold: "الأكثر مبيع", requests: "الأكثر طلب", newest: "الأحدث" },
    fstatus: { open: "مفتوحة", done: "منتهية", cancelled: "ملغية", all: "الكل" },
    periods: { "30": "آخر 30 يوم", "90": "آخر 3 شهور", "365": "آخر سنة", all: "كل الفترات" },
    allProducts: "كل المنتجات", searchOrders: "ابحث برقم الطلب أو اسم المنتج", late: "متأخر", pieces: "القطع",
    perProduct: "حسب المنتج", byMonth: "القطع المطلوبة كل شهر", ordersN: "الطلبات", noMatch: "ما فيه طلبات تطابق الفرز.",
    noProductsAll: "ما فيه منتجات للحين.", total: "المجموع",
    terms: "أقرّ بأن هذا المنتج ملكي أو أملك حق بيعه، وأنه لا يتعدى على أي ملكية فكرية لغيري (براءات اختراع، تصاميم، علامات تجارية، حقوق نشر، برمجيات)، وأنه مطابق للأنظمة والقوانين المعمول بها في المملكة العربية السعودية. معمل مصنع الابتكار منصة بيع فقط، وغير مسؤول عن المنتج أو ملكيته، وأتحمل وحدي المسؤولية القانونية الكاملة عنه.",
    termsNeed: "اقرأ الإقرار ووافق عليه قبل الإرسال.", termsOk: "وافق صاحب المنتج على إقرار الملكية والمسؤولية بتاريخ", termsNo: "انرسل قبل إضافة إقرار الملكية."
  };
  Object.keys(T2).forEach(function (k) { T[k] = T2[k]; });
  var SOCIALS = [["instagram", "Instagram"], ["x", "X"], ["tiktok", "TikTok"], ["snapchat", "Snapchat"], ["linkedin", "LinkedIn"], ["website", EN ? "Website" : "الموقع"]];

  var root = document.getElementById("acc");
  var cfg = window.INFA_SB || {};
  if (!root) return;
  if (!cfg.url || !cfg.key || !window.supabase) { root.innerHTML = '<p class="acc-msg">' + T.notReady + "</p>"; return; }
  var sb = window.supabase.createClient(cfg.url, cfg.key);
  var me = null, profile = null, recovering = false;

  // ---------------------------------------------------------------- helpers
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function h(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }
  function msg(el, text, bad) { el.textContent = text; el.className = "acc-note" + (bad ? " is-bad" : " is-ok"); el.hidden = false; }
  function lines(s) { return String(s || "").split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function fail(e) {
    var m = (e && (e.message || e.error_description || e.error)) || String(e);
    if (/INFA_BANNED|Database error saving new user/i.test(m)) return T.banned;
    return T.error + " " + m;
  }
  function field(label, html) { return "<label>" + label + html + "</label>"; }
  function input(name, val, extra) { return '<input name="' + name + '" value="' + esc(val == null ? "" : val) + '"' + (extra || "") + ">"; }
  function area(name, val, extra) { return '<textarea name="' + name + '" rows="2"' + (extra || "") + ">" + esc(val || "") + "</textarea>"; }
  function select(name, opts, val) {
    return '<select name="' + name + '">' + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select>";
  }
  function waLink(phone, lines_) {
    var n = String(phone || "").replace(/\D/g, "");
    if (n.indexOf("05") === 0) n = "966" + n.slice(1);
    if (n.length === 9 && n[0] === "5") n = "966" + n;
    return "https://wa.me/" + n + "?text=" + encodeURIComponent(lines_.join("\n"));
  }
  function money(v) { return Number(v || 0).toLocaleString(EN ? "en-US" : "ar-SA") + (EN ? " SAR" : " ر.س"); }
  function date(v) { return v ? new Date(v).toLocaleDateString(EN ? "en-GB" : "ar-SA") : "—"; }
  function tabs(names, keys, onPick) {
    var bar = h('<div class="acc-tabs acc-tabs--wide" role="tablist">' + keys.map(function (k, i) {
      return '<button type="button" role="tab" data-k="' + k + '" aria-pressed="' + (i === 0) + '">' + names[k] + "</button>";
    }).join("") + "</div>");
    bar.querySelectorAll("button").forEach(function (b) {
      b.onclick = function () { bar.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); onPick(b.dataset.k); };
    });
    return bar;
  }
  function call(fn, body) {
    return sb.auth.getSession().then(function (s) {
      return fetch(cfg.url + "/functions/v1/" + fn, {
        method: "POST", headers: { "Content-Type": "application/json", apikey: cfg.key, Authorization: "Bearer " + s.data.session.access_token },
        body: JSON.stringify(body),
      });
    }).then(function (r) { return r.json(); }).then(function (out) { if (out.error) throw new Error(out.error); return out; });
  }
  function upload(files, bucket, folder) {
    var out = [], chain = Promise.resolve();
    Array.prototype.forEach.call(files || [], function (file) {
      chain = chain.then(function () {
        if (file.size > 52428800) throw new Error(file.name + " " + T.tooBig);
        var clean = file.name.toLowerCase().replace(/[^a-z0-9.\-_]+/g, "-").slice(-60);
        var path = me.id + "/" + folder + "/" + Date.now().toString(36) + "-" + clean;
        return sb.storage.from(bucket).upload(path, file, { upsert: false }).then(function (r) {
          if (r.error) throw new Error(T.uploadFail + " " + file.name + " (" + r.error.message + ")");
          out.push(path);
        });
      });
    });
    return chain.then(function () { return out; });
  }

  // ---------------------------------------------------------------- sign in / register / recovery
  function renderAuth() {
    root.innerHTML = "";
    var box = h('<div class="acc-card acc-auth">' +
      '<div class="acc-tabs"><button type="button" data-t="in" aria-pressed="true">' + T.signin + '</button>' +
      '<button type="button" data-t="up" aria-pressed="false">' + T.register + "</button></div>" +
      '<form class="acc-form" data-f="in">' + field(T.email, '<input name="email" type="email" required autocomplete="email">') +
      field(T.password, '<input name="password" type="password" required minlength="8" autocomplete="current-password">') +
      '<button class="infa-btn infa-btn--amber" type="submit">' + T.signin + '</button><p class="acc-note" hidden></p>' +
      '<a class="acc-link acc-forgot" target="_blank" rel="noopener" href="#">' + T.forgot + "</a></form>" +
      '<form class="acc-form" data-f="up" hidden>' + field(T.name, '<input name="full_name" required>') +
      field(T.phone, '<input name="phone" type="tel" required>') + field(T.email, '<input name="email" type="email" required autocomplete="email">') +
      field(T.password, '<input name="password" type="password" required minlength="8" autocomplete="new-password">') +
      '<button class="infa-btn infa-btn--amber" type="submit">' + T.register + '</button><p class="acc-note" hidden></p></form></div>');
    root.appendChild(box);
    box.querySelectorAll(".acc-tabs button").forEach(function (b) {
      b.onclick = function () {
        box.querySelectorAll(".acc-tabs button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        box.querySelector('[data-f="in"]').hidden = b.dataset.t !== "in";
        box.querySelector('[data-f="up"]').hidden = b.dataset.t !== "up";
      };
    });
    var fin = box.querySelector('[data-f="in"]'), forgot = box.querySelector(".acc-forgot");
    function forgotHref() {
      forgot.href = waLink(WA, [EN ? "【Account recovery】" : "【استعادة حساب】",
        EN ? "Hello, I forgot the password of my partner portal account." : "السلام عليكم، نسيت كلمة السر لحسابي في بوابة الشركاء.",
        (EN ? "*Email:* " : "*الإيميل:* ") + (fin.email.value.trim() || "—")]);
    }
    fin.email.addEventListener("input", forgotHref); forgotHref();
    fin.onsubmit = function (e) {
      e.preventDefault(); var n = fin.querySelector(".acc-note");
      sb.auth.signInWithPassword({ email: fin.email.value.trim(), password: fin.password.value }).then(function (r) {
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

  function renderNewPassword() {
    root.innerHTML = "";
    var f = h('<form class="acc-card acc-auth acc-form"><h2 class="acc-h" style="margin-top:0">' + T.newPass + "</h2>" +
      field(T.password, '<input name="password" type="password" required minlength="8" autocomplete="new-password">') +
      '<button class="infa-btn infa-btn--amber" type="submit">' + T.setPass + '</button><p class="acc-note" hidden></p></form>');
    root.appendChild(f);
    f.onsubmit = function (e) {
      e.preventDefault(); var n = f.querySelector(".acc-note");
      sb.auth.updateUser({ password: f.password.value }).then(function (r) {
        if (r.error) return msg(n, fail(r.error), true);
        msg(n, T.passSaved); recovering = false; setTimeout(start, 1200);
      });
    };
  }

  // ---------------------------------------------------------------- shared views
  function header() {
    var bar = h('<div class="acc-top"><div><span class="infa-eyebrow">' + (profile.role === "admin" ? T.admin : T.welcome) + "</span>" +
      "<h1>" + esc(profile.brand_ar && !EN ? profile.brand_ar : profile.brand_en && EN ? profile.brand_en : profile.full_name || me.email) +
      '</h1></div><button class="infa-btn infa-btn--ghost" type="button">' + T.signout + "</button></div>");
    bar.querySelector("button").onclick = function () { sb.auth.signOut().then(start); };
    return bar;
  }
  function chart(days) {
    var max = Math.max(1, Math.max.apply(null, days.map(function (d) { return d.views; })));
    return '<div class="acc-chart">' + days.map(function (d) {
      return '<i style="height:' + Math.round(4 + 96 * d.views / max) + '%" title="' + d.day + ": " + d.views + '"></i>';
    }).join("") + "</div>";
  }
  function statsBlock(products, stats, empty) {
    if (!products.length) return '<p class="acc-msg">' + empty + "</p>";
    return '<div class="acc-grid">' + products.map(function (p) {
      var rows = stats.filter(function (s) { return s.slug === p.slug; });
      var sum = function (k) { return rows.reduce(function (a, s) { return a + Number(s[k] || 0); }, 0); };
      var page = (EN ? "/en" : "") + "/store/" + p.slug + "/";
      return '<div class="acc-card"><div class="acc-card__head"><h3>' + esc((EN ? p.name_en || p.name_ar : p.name_ar || p.name_en) || p.slug) + "</h3>" +
        '<span class="acc-badge is-' + p.stage + '">' + (T.stage[p.stage] || p.stage) + "</span></div>" +
        (p.extra ? '<p class="acc-sub">' + p.extra + "</p>" : "") +
        '<div class="acc-nums"><div><b>' + sum("views") + "</b><small>" + T.views + "</small></div>" +
        "<div><b>" + sum("requests") + "</b><small>" + T.requests + "</small></div>" +
        "<div><b>" + sum("sold") + "</b><small>" + T.sold + "</small></div></div>" +
        '<small class="acc-sub">' + T.last30 + "</small>" + chart(rows.slice(-30)) +
        (p.stage === "live" ? '<a class="acc-link" href="' + page + '" target="_blank" rel="noopener">' + page + "</a>" : "") + "</div>";
    }).join("") + "</div>";
  }
  function requestRow(r, who) {
    var pl = r.payload || {};
    return '<li class="acc-req"><div><b>' + esc(pl.name_ar || pl.brand_ar || pl.name_en || pl.brand_en || r.slug || "—") + "</b> <small>· " +
      (T.kind[r.kind] || r.kind) + " · " + date(r.created_at) + (who ? " · " + esc(who) : "") + "</small></div>" +
      '<span class="acc-badge is-' + r.status + '">' + (T.rstatus[r.status] || r.status) + "</span>" +
      (r.admin_note ? '<p class="acc-sub">' + T.noteFromAdmin + " " + esc(r.admin_note) + "</p>" : "") + "</li>";
  }

  // ---------------------------------------------------------------- partner
  function renderOwner() {
    root.innerHTML = ""; root.appendChild(header());
    if (!profile.active) { root.appendChild(h('<p class="acc-msg">' + (profile.brand_ar || profile.maker_slug ? T.suspended : T.pending) + "</p>")); return; }
    var body = h('<div class="acc-body"></div>');
    root.appendChild(tabs(T.tabs, ["products", "orders", "submit", "profile", "requests"], show));
    root.appendChild(body);
    var data = null;
    function load() {
      return Promise.all([
        sb.from("products").select("*").order("created_at"),
        sb.rpc("my_product_stats", { p_days: 90 }),
        sb.from("change_requests").select("*").order("created_at", { ascending: false }),
        sb.from("orders").select("id,slug,qty,status,fulfiller,due_date,payout_total,payout_status,paid_at,created_at,kind").eq("kind", "sale").order("created_at", { ascending: false }),
        sb.rpc("my_payouts"),
      ]).then(function (r) { data = { products: r[0].data || [], stats: r[1].data || [], reqs: r[2].data || [], orders: r[3].data || [], pay: (r[4].data || [])[0] || {} }; });
    }
    function show(k) {
      body.innerHTML = '<p class="acc-msg">' + T.loading + "</p>";
      (data ? Promise.resolve() : load()).then(function () {
        body.innerHTML = "";
        if (k === "products") body.appendChild(productsView(data.products, data.stats, T.noProducts));
        if (k === "requests") body.innerHTML = '<ul class="acc-list">' + (data.reqs.length ? data.reqs.map(function (r) { return requestRow(r); }).join("") : "<li>" + T.noRequests + "</li>") + "</ul>";
        if (k === "orders") body.appendChild(ownerOrders(data));
        if (k === "submit") body.appendChild(productForm(data.products, function () { data = null; }));
        if (k === "profile") body.appendChild(profileForm(function () { data = null; }));
      });
    }
    show("products");
  }

  // products with a sort choice and totals across all of them
  function productsView(products, stats, empty) {
    var wrap = h("<div></div>"), sort = "views";
    try { sort = localStorage.getItem("acc-psort") || "views"; } catch (e) {}
    function sum(slug, k) { return stats.filter(function (s) { return !slug || s.slug === slug; }).reduce(function (a, s) { return a + Number(s[k] || 0); }, 0); }
    function draw() {
      var list = products.slice().sort(function (a, b) {
        if (sort === "newest") return String(b.created_at || "").localeCompare(String(a.created_at || ""));
        return sum(b.slug, sort) - sum(a.slug, sort);
      });
      wrap.innerHTML = "";
      if (products.length) {
        wrap.appendChild(h('<div class="acc-nums acc-nums--top"><div><b>' + products.length + "</b><small>" + T.tabs.products + "</small></div>" +
          "<div><b>" + sum("", "views") + "</b><small>" + T.views + "</small></div><div><b>" + sum("", "requests") + "</b><small>" + T.requests + "</small></div>" +
          "<div><b>" + sum("", "sold") + "</b><small>" + T.sold + "</small></div></div>"));
        var bar = h('<div class="acc-filters"><span class="acc-sub" style="margin:0">' + T.sortBy + "</span>" +
          select("sort", Object.keys(T.psorts).map(function (k) { return [k, T.psorts[k]]; }), sort) + "</div>");
        bar.querySelector("select").onchange = function (e) { sort = e.target.value; try { localStorage.setItem("acc-psort", sort); } catch (x) {} draw(); };
        wrap.appendChild(bar);
      }
      wrap.appendChild(h("<div>" + statsBlock(list, stats, empty) + "</div>"));
    }
    draw();
    return wrap;
  }

  // partner orders: payouts, insight (per product, per month), filters and a smart sort
  var OPEN = ["new", "accepted", "ready"], DONE = ["handed_over", "delivered"];
  function ownerOrders(data) {
    var st = { q: "", status: "open", slug: "", period: "all", sort: "smart" };
    try { var saved = JSON.parse(localStorage.getItem("acc-ofilter") || "{}"); Object.keys(saved).forEach(function (k) { if (k in st) st[k] = saved[k]; }); } catch (e) {}
    var today = new Date().toISOString().slice(0, 10);
    var name = function (slug) { var p = data.products.find(function (x) { return x.slug === slug; }); return p ? (EN ? p.name_en || p.name_ar : p.name_ar || p.name_en) : slug; };
    var late = function (o) { return OPEN.indexOf(o.status) > -1 && o.due_date && o.due_date < today; };
    var pieces = data.orders.filter(function (o) { return o.status !== "cancelled"; }).reduce(function (a, o) { return a + Number(o.qty || 0); }, 0);
    var wrap = h('<div><div class="acc-nums acc-nums--top"><div><b>' + money(data.pay.due) + "</b><small>" + T.due + "</small></div>" +
      "<div><b>" + money(data.pay.paid) + "</b><small>" + T.paid + "</small></div>" +
      "<div><b>" + (data.pay.open_orders || 0) + "</b><small>" + T.open + "</small></div>" +
      "<div><b>" + pieces + "</b><small>" + T.sold + " (" + T.pieces + ')</small></div></div>' +
      '<div class="acc-filters">' + '<input type="search" name="q" placeholder="' + T.searchOrders + '">' +
      select("slug", [["", T.allProducts]].concat(data.products.map(function (p) { return [p.slug, name(p.slug)]; })), st.slug) +
      select("period", Object.keys(T.periods).map(function (k) { return [k, T.periods[k]]; }), st.period) +
      select("sort", Object.keys(T.sorts).map(function (k) { return [k, T.sorts[k]]; }), st.sort) + "</div>" +
      '<div class="acc-chips"></div><div class="acc-insight" style="margin-top:14px"></div><ul class="acc-list"></ul></div>');
    var list = wrap.querySelector("ul"), chips = wrap.querySelector(".acc-chips"), insight = wrap.querySelector(".acc-insight");
    var fbar = wrap.querySelector(".acc-filters");
    var qbox = fbar.querySelector('[name="q"]'); qbox.value = st.q;
    ["slug", "period", "sort"].forEach(function (k) { fbar.querySelector('[name="' + k + '"]').onchange = function (e) { st[k] = e.target.value; draw(); }; });
    qbox.oninput = function () { st.q = qbox.value; draw(); };

    function inPeriod(o) {
      if (st.period === "all") return true;
      return new Date(o.created_at) >= new Date(Date.now() - Number(st.period) * 864e5);
    }
    function base() {
      var q = st.q.trim().toLowerCase().replace(/^#/, "");
      return data.orders.filter(function (o) {
        if (st.slug && o.slug !== st.slug) return false;
        if (!inPeriod(o)) return false;
        if (q && String(o.id) !== q && String(name(o.slug)).toLowerCase().indexOf(q) < 0) return false;
        return true;
      });
    }
    function byStatus(rows, s) {
      if (s === "open") return rows.filter(function (o) { return OPEN.indexOf(o.status) > -1; });
      if (s === "done") return rows.filter(function (o) { return DONE.indexOf(o.status) > -1; });
      if (s === "cancelled") return rows.filter(function (o) { return o.status === "cancelled"; });
      return rows;
    }
    function sorter(a, b) {
      if (st.sort === "newest") return String(b.created_at).localeCompare(String(a.created_at));
      if (st.sort === "oldest") return String(a.created_at).localeCompare(String(b.created_at));
      if (st.sort === "payout") return Number(b.payout_total || 0) - Number(a.payout_total || 0);
      var da = a.due_date || "9999", db = b.due_date || "9999";
      if (st.sort === "due") return da.localeCompare(db);
      // smart: late first, then the ones waiting for the partner (own make), then by delivery date, then newest
      var rank = function (o) { return late(o) ? 0 : OPEN.indexOf(o.status) > -1 ? (o.fulfiller === "partner" ? 1 : 2) : 3; };
      return rank(a) - rank(b) || da.localeCompare(db) || String(b.created_at).localeCompare(String(a.created_at));
    }
    function drawInsight(rows) {
      rows = rows.filter(function (o) { return o.status !== "cancelled"; });
      if (!rows.length) { insight.innerHTML = ""; return; }
      var per = {};
      rows.forEach(function (o) {
        var r = per[o.slug] || (per[o.slug] = { n: 0, q: 0, pay: 0 });
        r.n++; r.q += Number(o.qty || 0); r.pay += Number(o.payout_total || 0);
      });
      var keys = Object.keys(per).sort(function (a, b) { return per[b].q - per[a].q; });
      var tot = keys.reduce(function (a, k) { a.n += per[k].n; a.q += per[k].q; a.pay += per[k].pay; return a; }, { n: 0, q: 0, pay: 0 });
      var table = '<div class="acc-card"><h3 class="acc-h3">' + T.perProduct + '</h3><table class="acc-table"><thead><tr><th>' + T.whichProduct +
        "</th><th>" + T.ordersN + "</th><th>" + T.pieces + "</th><th>" + T.payout + "</th></tr></thead><tbody>" +
        keys.map(function (k) { return "<tr><td>" + esc(name(k)) + '</td><td class="n">' + per[k].n + '</td><td class="n">' + per[k].q + '</td><td class="n">' + money(per[k].pay) + "</td></tr>"; }).join("") +
        (keys.length > 1 ? "<tr><th>" + T.total + '</th><th class="n">' + tot.n + '</th><th class="n">' + tot.q + '</th><th class="n">' + money(tot.pay) + "</th></tr>" : "") +
        "</tbody></table></div>";
      var months = [], now = new Date();
      for (var i = 5; i >= 0; i--) {
        var d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        months.push({ key: d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2), label: d.toLocaleDateString(EN ? "en-GB" : "ar-SA", { month: "short" }), q: 0 });
      }
      rows.forEach(function (o) { var m = months.find(function (x) { return x.key === String(o.created_at).slice(0, 7); }); if (m) m.q += Number(o.qty || 0); });
      var max = Math.max(1, Math.max.apply(null, months.map(function (m) { return m.q; })));
      var bars = '<div class="acc-card"><h3 class="acc-h3">' + T.byMonth + '</h3><div class="acc-bars">' + months.map(function (m) {
        return "<div><b>" + (m.q || "") + '</b><i style="height:' + Math.round(80 * m.q / max) + '%"></i><span>' + esc(m.label) + "</span></div>";
      }).join("") + "</div></div>";
      insight.innerHTML = table + bars;
    }
    function draw() {
      try { localStorage.setItem("acc-ofilter", JSON.stringify({ status: st.status, slug: st.slug, period: st.period, sort: st.sort })); } catch (e) {}
      var rows = base();
      chips.innerHTML = "";
      Object.keys(T.fstatus).forEach(function (k) {
        var b = h('<button type="button" aria-pressed="' + (st.status === k) + '">' + T.fstatus[k] + "<b>" + byStatus(rows, k).length + "</b></button>");
        b.onclick = function () { st.status = k; draw(); };
        chips.appendChild(b);
      });
      drawInsight(rows);
      var shown = byStatus(rows, st.status).sort(sorter);
      list.innerHTML = "";
      if (!data.orders.length) list.innerHTML = "<li>" + T.noOrders + "</li>";
      else if (!shown.length) list.innerHTML = "<li>" + T.noMatch + "</li>";
      shown.forEach(function (o) { list.appendChild(orderRow(o)); });
    }
    function orderRow(o) {
      var li = h('<li class="acc-req"><div><b>' + T.order + " #" + o.id + " · " + esc(name(o.slug)) + " × " + o.qty + "</b>" +
        "<small> · " + date(o.created_at) + " · " + T.deliverBy + " " + date(o.due_date) + " · " + T.payout + ": " + money(o.payout_total) +
        (o.payout_status && o.payout_status !== "none" ? " (" + T.pstatus[o.payout_status] + ")" : "") + "</small></div>" +
        '<div class="acc-actions">' + (late(o) ? '<span class="acc-badge is-late">' + T.late + "</span>" : "") +
        '<span class="acc-badge is-o-' + o.status + '">' + (T.ostatus[o.status] || o.status) + "</span></div></li>");
      var nx = { "new": "accepted", accepted: "ready", ready: "handed_over" }[o.status];
      if (nx && o.fulfiller === "partner") {
        var b = h('<button type="button" class="infa-btn infa-btn--amber">' + T.next[o.status] + "</button>");
        b.onclick = function () {
          b.disabled = true;
          sb.rpc("partner_update_order", { p_order: o.id, p_status: nx }).then(function (r) {
            if (r.error) { b.disabled = false; return alertNote(li, fail(r.error)); }
            o.status = nx; draw();
          });
        };
        li.querySelector(".acc-actions").appendChild(b);
      }
      return li;
    }
    draw();
    return wrap;
  }
  function alertNote(where, text) { var n = h('<p class="acc-note is-bad"></p>'); n.textContent = text; where.appendChild(n); }

  function productForm(products, onSent) {
    var f = h('<form class="acc-card acc-form">' +
      field(T.whichProduct, select("slug", [["", T.newProduct]].concat(products.map(function (p) { return [p.slug, p.name_ar || p.slug]; })), "")) +
      '<div class="acc-2">' + field(T.nameAr, input("name_ar")) + field(T.nameEn, input("name_en", "", ' dir="ltr"')) + "</div>" +
      '<div class="acc-2">' + field(T.tagAr, area("tagline_ar")) + field(T.tagEn, area("tagline_en", "", ' dir="ltr"')) + "</div>" +
      '<div class="acc-2">' + field(T.storyAr, area("story_ar")) + field(T.storyEn, area("story_en", "", ' dir="ltr"')) + "</div>" +
      '<div class="acc-2">' + field(T.featAr, area("feat_ar")) + field(T.featEn, area("feat_en", "", ' dir="ltr"')) + "</div>" +
      '<div class="acc-2">' + field(T.kwAr, input("keywords_ar")) + field(T.kwEn, input("keywords_en", "", ' dir="ltr"')) + "</div>" +
      '<div class="acc-2">' + field(T.price, input("price", "", ' type="number" min="0" step="1"')) +
      field(T.howMade, select("fulfillment", [["partner", T.made.partner], ["infa", T.made.infa], ["stock", T.made.stock]], "partner")) + "</div>" +
      '<div class="acc-2">' + field(T.leadDays, input("lead_days", "7", ' type="number" min="0" max="365"')) +
      field(T.stockQty, input("stock_qty", "", ' type="number" min="0"')) + "</div>" +
      field(T.payoutPer, input("payout_per_unit", "", ' type="number" min="0" step="0.01"')) +
      field(T.images, '<input name="images" type="file" accept="image/jpeg,image/png,image/webp" multiple>') +
      field(T.files, '<input name="files" type="file" multiple>') +
      '<label class="acc-terms"><input type="checkbox" name="terms" required><span>' + T.terms + "</span></label>" +
      '<button class="infa-btn infa-btn--amber" type="submit">' + T.send + '</button><p class="acc-note" hidden></p></form>');
    f.onsubmit = function (e) {
      e.preventDefault();
      var n = f.querySelector(".acc-note"), btn = f.querySelector("button[type=submit]");
      if (!f.terms.checked) return msg(n, T.termsNeed, true);
      var isNew = !f.slug.value;
      if (isNew && (!f.name_ar.value.trim() || !f.images.files.length)) return msg(n, T.needOne, true);
      btn.disabled = true; msg(n, T.loading);
      var fa = lines(f.feat_ar.value), fe = lines(f.feat_en.value), payload = {};
      ["name_ar", "name_en", "tagline_ar", "tagline_en", "story_ar", "story_en", "keywords_ar", "keywords_en", "fulfillment"].forEach(function (k) {
        if (f[k].value.trim()) payload[k] = f[k].value.trim();
      });
      ["price", "lead_days", "stock_qty"].forEach(function (k) { if (f[k].value !== "") payload[k] = parseInt(f[k].value, 10); });
      if (f.payout_per_unit.value !== "") payload.payout_per_unit = parseFloat(f.payout_per_unit.value);
      if (fa.length) payload.features = fa.map(function (a, i) { return { ar: a, en: fe[i] || "" }; });
      payload.terms_accepted_at = new Date().toISOString();
      upload(f.images.files, "partner-files", "images").then(function (imgs) {
        if (imgs.length) payload.images = imgs.map(function (p) { return { path: p, alt_ar: payload.name_ar || "", alt_en: payload.name_en || "" }; });
        return upload(f.files.files, "partner-files", "files");
      }).then(function (files) {
        return sb.from("change_requests").insert({ owner_id: me.id, slug: f.slug.value || null, kind: isNew ? "new" : "edit", payload: payload, files: files });
      }).then(function (r) {
        if (r.error) throw r.error;
        msg(n, T.sent); onSent();
        var label = payload.name_ar || f.slug.options[f.slug.selectedIndex].text;
        var wa = h('<a class="infa-btn infa-btn--main" target="_blank" rel="noopener" href="' + waLink(WA, [
          EN ? "【New product request】" : "【طلب منتج من شريك】",
          (EN ? "*Partner:* " : "*الشريك:* ") + (profile.brand_ar || profile.full_name),
          (EN ? "*Product:* " : "*المنتج:* ") + label,
          EN ? "I added it in the partner portal and it is waiting for your approval." : "أضفته في بوابة الشركاء وهو بانتظار موافقتكم."]) + '">' + T.tellInfa + "</a>");
        f.reset(); f.appendChild(wa);
      }).catch(function (err) { msg(n, fail(err), true); }).then(function () { btn.disabled = false; });
    };
    return f;
  }

  function profileForm(onSent) {
    var so = profile.socials || {};
    var f = h('<form class="acc-card acc-form">' +
      '<div class="acc-2">' + field(T.name, input("full_name", profile.full_name)) + field(T.phone, input("phone", profile.phone, ' type="tel"')) + "</div>" +
      '<div class="acc-2">' + field(T.brandAr, input("brand_ar", profile.brand_ar)) + field(T.brandEn, input("brand_en", profile.brand_en, ' dir="ltr"')) + "</div>" +
      '<div class="acc-2">' + field(T.bioAr, area("bio_ar")) + field(T.bioEn, area("bio_en", "", ' dir="ltr"')) + "</div>" +
      field(T.logo, '<input name="logo" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml">') +
      '<fieldset class="acc-fieldset"><legend>' + T.socialsT + '</legend><div class="acc-2">' +
      SOCIALS.map(function (s) { return field(s[1], input("s_" + s[0], so[s[0]], ' dir="ltr"')); }).join("") + "</div></fieldset>" +
      '<button class="infa-btn infa-btn--amber" type="submit">' + T.send + '</button><p class="acc-note" hidden></p></form>');
    f.onsubmit = function (e) {
      e.preventDefault();
      var n = f.querySelector(".acc-note"), btn = f.querySelector("button[type=submit]"); btn.disabled = true; msg(n, T.loading);
      var socials = {}; SOCIALS.forEach(function (s) { var v = f["s_" + s[0]].value.trim(); if (v) socials[s[0]] = v; });
      var payload = { socials: socials };
      ["brand_ar", "brand_en", "bio_ar", "bio_en"].forEach(function (k) { if (f[k].value.trim()) payload[k] = f[k].value.trim(); });
      sb.from("profiles").update({ full_name: f.full_name.value.trim(), phone: f.phone.value.trim() }).eq("id", me.id).then(function () {
        return upload(f.logo.files, "partner-logos", "logo");
      }).then(function (logo) {
        if (logo.length) payload.logo_path = logo[0];
        return sb.from("change_requests").insert({ owner_id: me.id, kind: "profile", payload: payload });
      }).then(function (r) {
        if (r.error) throw r.error;
        msg(n, T.profileSent); onSent();
        f.appendChild(h('<a class="infa-btn infa-btn--main" target="_blank" rel="noopener" href="' + waLink(WA, [
          EN ? "【Partner profile update】" : "【تحديث ملف شريك】", (EN ? "*Partner:* " : "*الشريك:* ") + (payload.brand_ar || profile.full_name),
          EN ? "I updated my profile in the partner portal and it is waiting for your approval." : "حدّثت ملفي في بوابة الشركاء وهو بانتظار موافقتكم."]) + '">' + T.tellInfa + "</a>"));
      }).catch(function (err) { msg(n, fail(err), true); }).then(function () { btn.disabled = false; });
    };
    return f;
  }

  // ---------------------------------------------------------------- admin
  function renderAdmin() {
    root.innerHTML = ""; root.appendChild(header());
    var body = h('<div class="acc-body"></div>');
    root.appendChild(tabs(T.aTabs, ["queue", "orders", "products", "partners", "bans"], show));
    root.appendChild(body);
    var D = null;
    function load() {
      return Promise.all([
        sb.from("profiles").select("*").order("created_at"),
        sb.from("products").select("*").order("created_at"),
        sb.rpc("my_product_stats", { p_days: 90 }),
        sb.from("change_requests").select("*").in("status", ["pending", "changes"]).order("created_at"),
        sb.from("orders").select("*").eq("kind", "sale").order("created_at", { ascending: false }).limit(200),
        sb.from("order_private").select("*"),
        sb.from("banned_identities").select("*").order("created_at", { ascending: false }),
      ]).then(function (r) {
        D = { people: r[0].data || [], products: r[1].data || [], stats: r[2].data || [], queue: r[3].data || [],
              orders: r[4].data || [], priv: r[5].data || [], bans: r[6].data || [] };
      });
    }
    function person(id) { return D.people.find(function (x) { return x.id === id; }) || null; }
    function who(id) { var p = person(id); return p ? (p.brand_ar || p.full_name || p.email || id.slice(0, 8)) : "—"; }
    function reload(k) { D = null; show(k); }
    function show(k) {
      body.innerHTML = '<p class="acc-msg">' + T.loading + "</p>";
      (D ? Promise.resolve() : load()).then(function () {
        body.innerHTML = "";
        if (k === "queue") {
          if (!D.queue.length) body.innerHTML = '<p class="acc-msg">' + T.queueEmpty + "</p>";
          D.queue.forEach(function (r) { body.appendChild(reviewCard(r, person(r.owner_id), function () { reload("queue"); })); });
        }
        if (k === "orders") body.appendChild(adminOrders(D, who, person, function () { reload("orders"); }));
        if (k === "products") {
          body.appendChild(productsView(D.products.map(function (p) {
            return Object.assign({}, p, { extra: esc(who(p.owner_id)) + " · " + (T.made[p.fulfillment] || "") + (p.fulfillment === "stock" ? " (" + p.stock_qty + ")" : "") });
          }), D.stats, T.noProductsAll));
          body.appendChild(linkForm(D, function () { reload("products"); }));
        }
        if (k === "partners") body.appendChild(partners(D, function () { reload("partners"); }));
        if (k === "bans") body.appendChild(bans(D, function () { reload("bans"); }));
      });
    }
    show("queue");
  }

  function reviewCard(r, owner, done) {
    var pl = r.payload || {}, isProfile = r.kind === "profile";
    var fields = isProfile
      ? '<div class="acc-2">' + field(T.brandAr, input("brand_ar", pl.brand_ar)) + field(T.brandEn, input("brand_en", pl.brand_en, ' dir="ltr"')) + "</div>" +
        '<div class="acc-2">' + field(T.bioAr, area("bio_ar", pl.bio_ar)) + field(T.bioEn, area("bio_en", pl.bio_en, ' dir="ltr"')) + "</div>" +
        (owner && owner.maker_slug ? "" : field(T.makerSlug, input("slug", "", ' dir="ltr" pattern="[a-z0-9]+(-[a-z0-9]+)*" required'))) +
        '<p class="acc-sub">' + T.socials + ": " + esc(Object.keys(pl.socials || {}).map(function (k) { return k + ": " + pl.socials[k]; }).join(" · ") || "—") + "</p>"
      : '<div class="acc-2">' + field(T.nameAr, input("name_ar", pl.name_ar)) + field(T.nameEn, input("name_en", pl.name_en, ' dir="ltr"')) + "</div>" +
        '<div class="acc-2">' + field(T.tagAr, area("tagline_ar", pl.tagline_ar)) + field(T.tagEn, area("tagline_en", pl.tagline_en, ' dir="ltr"')) + "</div>" +
        '<div class="acc-2">' + field(T.storyAr, area("story_ar", pl.story_ar)) + field(T.storyEn, area("story_en", pl.story_en, ' dir="ltr"')) + "</div>" +
        '<div class="acc-2">' + field(T.featAr, area("feat_ar", (pl.features || []).map(function (x) { return x.ar; }).join("\n"))) +
        field(T.featEn, area("feat_en", (pl.features || []).map(function (x) { return x.en; }).join("\n"), ' dir="ltr"')) + "</div>" +
        '<div class="acc-2">' + field(T.kwAr, input("keywords_ar", pl.keywords_ar)) + field(T.kwEn, input("keywords_en", pl.keywords_en, ' dir="ltr"')) + "</div>" +
        '<div class="acc-2">' + field(T.price, input("price", pl.price, ' type="number" min="0"')) +
        field(T.howMade, select("fulfillment", [["partner", T.made.partner], ["infa", T.made.infa], ["stock", T.made.stock]], pl.fulfillment || "partner")) + "</div>" +
        '<div class="acc-2">' + field(T.leadDays, input("lead_days", pl.lead_days, ' type="number" min="0"')) +
        field(T.stockQty, input("stock_qty", pl.stock_qty, ' type="number" min="0"')) + "</div>" +
        field(T.payoutPer, input("payout_per_unit", pl.payout_per_unit, ' type="number" min="0" step="0.01"')) +
        (r.slug ? "" : field(T.slug, input("slug", "", ' dir="ltr" pattern="[a-z0-9]+(-[a-z0-9]+)*" required')));
    var card = h('<form class="acc-card acc-review acc-form"><div class="acc-card__head"><h3>' + esc(pl.name_ar || pl.brand_ar || r.slug || T.newProduct) + "</h3>" +
      '<span class="acc-badge is-' + r.status + '">' + (T.kind[r.kind] || r.kind) + "</span></div>" +
      '<p class="acc-sub">' + T.owner + ": " + esc(owner ? (owner.brand_ar || owner.full_name) : "—") + " · " + date(r.created_at) + "</p>" +
      (isProfile ? "" : '<p class="acc-sub">' + (pl.terms_accepted_at ? T.termsOk + " " + date(pl.terms_accepted_at) : T.termsNo) + "</p>") +
      fields + '<div class="acc-thumbs" data-s="img"></div><div class="acc-files" data-s="fil"></div>' +
      field(T.note, input("note")) +
      '<div class="acc-actions"><button type="button" class="infa-btn infa-btn--amber" data-a="ok">' + T.approve + "</button>" +
      '<button type="button" class="infa-btn infa-btn--ghost" data-a="changes">' + T.askChanges + "</button>" +
      '<button type="button" class="infa-btn infa-btn--ghost" data-a="rejected">' + T.reject + '</button></div><p class="acc-note" hidden></p></form>');
    var imgs = isProfile ? (pl.logo_path ? [{ path: pl.logo_path, bucket: "partner-logos" }] : [])
      : (pl.images || []).filter(function (i) { return i.path; }).map(function (i) { return { path: i.path, bucket: "partner-files" }; });
    imgs.forEach(function (im, i) {
      var url = im.bucket === "partner-logos" ? sb.storage.from("partner-logos").getPublicUrl(im.path).data.publicUrl : null;
      (url ? Promise.resolve({ data: { signedUrl: url } }) : sb.storage.from(im.bucket).createSignedUrl(im.path, 3600)).then(function (s) {
        if (!s.data) return;
        var box = h('<label class="acc-thumb"><img src="' + s.data.signedUrl + '" alt="">' +
          (isProfile ? "" : '<span><input type="checkbox" data-rm="' + i + '"> ' + T.removeImg + "</span>") + "</label>");
        card.querySelector('[data-s="img"]').appendChild(box);
      });
    });
    (r.files || []).forEach(function (p) {
      sb.storage.from("partner-files").createSignedUrl(p, 3600).then(function (s) {
        if (s.data) card.querySelector('[data-s="fil"]').appendChild(h('<a class="acc-link" href="' + s.data.signedUrl + '" target="_blank" rel="noopener">' + esc(p.split("/").pop()) + "</a>"));
      });
    });
    var n = card.querySelector(".acc-note");
    function overrides() {
      var o = {}, f = card;
      var txt = isProfile ? ["brand_ar", "brand_en", "bio_ar", "bio_en"]
        : ["name_ar", "name_en", "tagline_ar", "tagline_en", "story_ar", "story_en", "keywords_ar", "keywords_en", "fulfillment"];
      txt.forEach(function (k) { if (f[k]) o[k] = f[k].value.trim(); });
      if (!isProfile) {
        ["price", "lead_days", "stock_qty"].forEach(function (k) { if (f[k].value !== "") o[k] = parseInt(f[k].value, 10); });
        if (f.payout_per_unit.value !== "") o.payout_per_unit = parseFloat(f.payout_per_unit.value);
        var fa = lines(f.feat_ar.value), fe = lines(f.feat_en.value);
        o.features = fa.map(function (a, i) { return { ar: a, en: fe[i] || "" }; });
        if (pl.images) o.images = pl.images.map(function (im, i) {
          var rm = card.querySelector('[data-rm="' + i + '"]'); return Object.assign({}, im, { remove: !!(rm && rm.checked) });
        });
      }
      return o;
    }
    card.querySelectorAll("[data-a]").forEach(function (b) {
      b.onclick = function () {
        var note = card.note.value.trim();
        if (b.dataset.a !== "ok") {
          sb.from("change_requests").update({ status: b.dataset.a, admin_note: note, decided_at: new Date().toISOString(), decided_by: me.id }).eq("id", r.id)
            .then(function (x) { if (x.error) return msg(n, fail(x.error), true); msg(n, T.saved); setTimeout(done, 900); });
          return;
        }
        if (card.slug && !card.slug.checkValidity()) { card.slug.reportValidity(); return; }
        msg(n, T.publishing); card.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
        call("publish-product", { request_id: r.id, slug: card.slug ? card.slug.value.trim() : undefined, publish: true, overrides: overrides() })
          .then(function () {
            if (note) sb.from("change_requests").update({ admin_note: note }).eq("id", r.id);
            msg(n, T.published); setTimeout(done, 1500);
          }).catch(function (e) { msg(n, fail(e), true); card.querySelectorAll("button").forEach(function (x) { x.disabled = false; }); });
      };
    });
    return card;
  }

  function adminOrders(D, who, person, done) {
    var wrap = h("<div></div>");
    var today = new Date();
    var prodOpts = D.products.map(function (p) { return [p.slug, (p.name_ar || p.slug) + " · " + who(p.owner_id)]; });
    var f = h('<form class="acc-card acc-form"><h3 style="margin:0">' + T.newOrder + "</h3>" +
      '<div class="acc-2">' + field(T.whichProduct, select("slug", prodOpts, prodOpts[0] ? prodOpts[0][0] : "")) + field(T.qty, input("qty", "1", ' type="number" min="1" required')) + "</div>" +
      '<div class="acc-2">' + field(T.channel, select("channel", Object.keys(T.channels).map(function (k) { return [k, T.channels[k]]; }), "whatsapp")) +
      field(T.fulfiller, select("fulfiller", [["partner", T.made.partner], ["infa", T.made.infa], ["stock", T.made.stock]], "partner")) + "</div>" +
      '<div class="acc-2">' + field(T.dueDate, input("due_date", "", ' type="date"')) + field(T.payoutTotal, input("payout_total", "", ' type="number" min="0" step="0.01"')) + "</div>" +
      '<div class="acc-2">' + field(T.customer, input("customer")) + field(T.contact, input("contact")) + "</div>" +
      field(T.privateNote, input("note")) +
      '<button class="infa-btn infa-btn--amber" type="submit">' + T.save + '</button><p class="acc-note" hidden></p></form>');
    function prefill() {
      var p = D.products.find(function (x) { return x.slug === f.slug.value; }); if (!p) return;
      f.fulfiller.value = p.fulfillment || "partner";
      var d = new Date(today.getTime() + (p.lead_days || 7) * 864e5); f.due_date.value = d.toISOString().slice(0, 10);
      f.payout_total.value = (Number(p.payout_per_unit || 0) * Number(f.qty.value || 1)) || "";
    }
    f.slug.onchange = prefill; f.qty.oninput = prefill; prefill();
    f.onsubmit = function (e) {
      e.preventDefault(); var n = f.querySelector(".acc-note");
      var payout = parseFloat(f.payout_total.value || "0");
      var row = { slug: f.slug.value, qty: parseInt(f.qty.value, 10), channel: ["whatsapp", "salla", "other"].indexOf(f.channel.value) > -1 ? f.channel.value : "other",
        kind: "sale", status: "new", fulfiller: f.fulfiller.value, due_date: f.due_date.value || null, payout_total: payout,
        payout_status: payout > 0 ? "due" : "none", note: T.channels[f.channel.value] || "", created_by: me.id };
      sb.from("orders").insert(row).select("id").single().then(function (r) {
        if (r.error) throw r.error;
        return sb.from("order_private").insert({ order_id: r.data.id, customer: f.customer.value.trim(), contact: f.contact.value.trim(), note: f.note.value.trim() });
      }).then(function (r) { if (r && r.error) throw r.error; msg(n, T.saved); setTimeout(done, 800); })
        .catch(function (err) { msg(n, fail(err), true); });
    };
    wrap.appendChild(f);
    var list = h('<ul class="acc-list" style="margin-top:16px"></ul>');
    if (!D.orders.length) list.innerHTML = "<li>" + T.noOrders + "</li>";
    D.orders.forEach(function (o) {
      var p = D.products.find(function (x) { return x.slug === o.slug; }) || {};
      var owner = person(p.owner_id), pv = D.priv.find(function (x) { return x.order_id === o.id; }) || {};
      var li = h('<li class="acc-req acc-order"><div><b>#' + o.id + " · " + esc(p.name_ar || o.slug) + " × " + o.qty + "</b><small> · " + esc(who(p.owner_id)) +
        " · " + (T.made[o.fulfiller] || "") + " · " + T.deliverBy + " " + date(o.due_date) + "</small>" +
        '<p class="acc-sub">' + esc([pv.customer, pv.contact, pv.note].filter(Boolean).join(" · ") || "") + "</p></div>" +
        '<div class="acc-actions">' + select("status", Object.keys(T.ostatus).map(function (k) { return [k, T.ostatus[k]]; }), o.status) +
        '<span class="acc-badge is-p-' + o.payout_status + '">' + T.payout + ": " + money(o.payout_total) + " · " + (T.pstatus[o.payout_status] || "") + "</span></div></li>");
      li.querySelector("select").onchange = function (e) {
        sb.from("orders").update({ status: e.target.value, updated_at: new Date().toISOString() }).eq("id", o.id);
      };
      var acts = li.querySelector(".acc-actions");
      if (owner && owner.phone && o.fulfiller === "partner") {
        acts.appendChild(h('<a class="infa-btn infa-btn--main" target="_blank" rel="noopener" href="' + waLink(owner.phone, [
          "【طلب جديد من معمل مصنع الابتكار】", "*رقم الطلب:* " + o.id, "*المنتج:* " + (p.name_ar || o.slug), "*الكمية:* " + o.qty,
          "*التسليم للمعمل قبل:* " + date(o.due_date), "*مستحقك:* " + money(o.payout_total),
          "تقدر تتابع الطلب من حسابك: https://lab.infa-ksa.com/account/"]) + '">' + T.notify + "</a>"));
      }
      if (o.payout_status === "due") {
        var pay = h('<button type="button" class="infa-btn infa-btn--ghost">' + T.markPaid + "</button>");
        pay.onclick = function () { sb.from("orders").update({ payout_status: "paid", paid_at: new Date().toISOString() }).eq("id", o.id).then(done); };
        acts.appendChild(pay);
      }
      list.appendChild(li);
    });
    wrap.appendChild(list);
    return wrap;
  }

  function linkForm(D, done) {
    var owners = D.people.filter(function (p) { return p.role === "partner"; });
    var lf = h('<form class="acc-card acc-form" style="margin-top:16px"><h3 style="margin:0">' + T.link + "</h3>" +
      '<div class="acc-2">' + field(T.productSlug, input("slug", "", ' dir="ltr" required pattern="[a-z0-9]+(-[a-z0-9]+)*"')) +
      field(T.chooseOwner, select("owner", owners.map(function (p) { return [p.id, p.brand_ar || p.full_name || p.email]; }), "")) + "</div>" +
      '<div class="acc-2">' + field(T.nameAr, input("name_ar")) + field(T.nameEn, input("name_en", "", ' dir="ltr"')) + "</div>" +
      '<div class="acc-2">' + field(T.howMade, select("fulfillment", [["partner", T.made.partner], ["infa", T.made.infa], ["stock", T.made.stock]], "infa")) +
      field(T.leadDays, input("lead_days", "7", ' type="number" min="0"')) + "</div>" +
      '<div class="acc-2">' + field(T.stockQty, input("stock_qty", "0", ' type="number" min="0"')) + field(T.payoutPer, input("payout_per_unit", "0", ' type="number" min="0" step="0.01"')) + "</div>" +
      '<button class="infa-btn infa-btn--main" type="submit">' + T.linkBtn + '</button><p class="acc-note" hidden></p></form>');
    lf.onsubmit = function (e) {
      e.preventDefault(); var n = lf.querySelector(".acc-note");
      var row = { slug: lf.slug.value.trim(), owner_id: lf.owner.value || null, stage: "live", fulfillment: lf.fulfillment.value,
        lead_days: parseInt(lf.lead_days.value || "0", 10), stock_qty: parseInt(lf.stock_qty.value || "0", 10),
        payout_per_unit: parseFloat(lf.payout_per_unit.value || "0"), updated_at: new Date().toISOString() };
      if (lf.name_ar.value.trim()) row.name_ar = lf.name_ar.value.trim();
      if (lf.name_en.value.trim()) row.name_en = lf.name_en.value.trim();
      sb.from("products").upsert(row).then(function (r) { if (r.error) return msg(n, fail(r.error), true); msg(n, T.saved); setTimeout(done, 800); });
    };
    return lf;
  }

  function partners(D, done) {
    var list = h('<ul class="acc-list"></ul>');
    D.people.filter(function (p) { return p.role !== "admin"; }).forEach(function (p) {
      var so = p.socials || {};
      var li = h('<li class="acc-req"><div><b>' + esc(p.brand_ar || p.full_name || "—") + "</b><small> · " + esc(p.full_name) + " · " + esc(p.phone) + " · " + esc(p.email) + "</small>" +
        (Object.keys(so).length ? '<p class="acc-sub">' + T.socials + ": " + esc(Object.keys(so).map(function (k) { return k + ": " + so[k]; }).join(" · ")) + "</p>" : "") +
        '</div><div class="acc-actions"><span class="acc-badge ' + (p.active ? "is-approved" : "is-pending") + '">' + (p.active ? T.active : T.inactive) + "</span></div>" +
        '<p class="acc-note" hidden></p></li>');
      var acts = li.querySelector(".acc-actions"), n = li.querySelector(".acc-note");
      var tog = h('<button type="button" class="infa-btn infa-btn--ghost">' + (p.active ? T.suspend : T.activate) + "</button>");
      tog.onclick = function () { tog.disabled = true; call("admin-partner", { action: "set_active", user_id: p.id, active: !p.active }).then(done).catch(function (e) { tog.disabled = false; msg(n, fail(e), true); }); };
      var reset = h('<button type="button" class="infa-btn infa-btn--ghost">' + T.resetLink + "</button>");
      reset.onclick = function () {
        reset.disabled = true;
        call("admin-partner", { action: "reset_link", user_id: p.id }).then(function (out) {
          var box = h('<div class="acc-reset"><input readonly dir="ltr" value="' + esc(out.link) + '"><button type="button" class="infa-btn infa-btn--ghost">' + T.copy + "</button>" +
            (p.phone ? '<a class="infa-btn infa-btn--main" target="_blank" rel="noopener" href="' + waLink(p.phone, [
              "【استعادة حسابك في بوابة الشركاء】", "هذا رابط لمرة وحدة تختار فيه كلمة سر جديدة:", out.link]) + '">' + T.sendWa + "</a>" : "") + "</div>");
          box.querySelector("button").onclick = function () { navigator.clipboard && navigator.clipboard.writeText(out.link); };
          li.appendChild(box);
        }).catch(function (e) { msg(n, fail(e), true); }).then(function () { reset.disabled = false; });
      };
      var del = h('<button type="button" class="infa-btn infa-btn--ghost acc-danger">' + T.del + "</button>"), armed = false;
      var ban = h('<label class="acc-check" hidden><input type="checkbox" checked> ' + T.banAlso + "</label>");
      del.onclick = function () {
        if (!armed) { armed = true; del.textContent = T.sure; ban.hidden = false; return; }
        del.disabled = true;
        call("admin-partner", { action: "delete", user_id: p.id, ban: ban.querySelector("input").checked }).then(function () { msg(n, T.deleted); setTimeout(done, 900); })
          .catch(function (e) { del.disabled = false; msg(n, fail(e), true); });
      };
      acts.appendChild(tog); acts.appendChild(reset); acts.appendChild(del); acts.appendChild(ban);
      list.appendChild(li);
    });
    if (!list.children.length) list.innerHTML = "<li>—</li>";
    return list;
  }

  function bans(D, done) {
    var list = h('<ul class="acc-list"></ul>');
    if (!D.bans.length) list.innerHTML = "<li>" + T.bansEmpty + "</li>";
    D.bans.forEach(function (b) {
      var li = h('<li class="acc-req"><div><b dir="ltr">' + esc(b.email || "—") + "</b><small> · " + esc(b.phone || "—") + " · " + date(b.created_at) +
        (b.reason ? " · " + esc(b.reason) : "") + '</small></div><button type="button" class="infa-btn infa-btn--ghost">' + T.unban + "</button></li>");
      li.querySelector("button").onclick = function () { sb.from("banned_identities").delete().eq("id", b.id).then(done); };
      list.appendChild(li);
    });
    return list;
  }

  // ---------------------------------------------------------------- start
  function start() {
    if (recovering) return renderNewPassword();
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
  sb.auth.onAuthStateChange(function (ev) {
    if (ev === "PASSWORD_RECOVERY") { recovering = true; renderNewPassword(); }
    if (ev === "SIGNED_OUT") start();
  });
  if (/type=recovery/.test(location.hash)) recovering = true;
  start();
})();
