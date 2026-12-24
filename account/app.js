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
    guideH: "Partner guide", guideP: "Every step with pictures: how to add your product, how your money is worked out, shipping and warranty. Read it before you start.", guideBtn: "Download the partner guide (PDF, Arabic)",
    dockGuide: "Partner guide (PDF)", dockTerms: "Terms", dockAfter: "After the sale", dockMoney: "My money", dockT: "Partner help",
    partnerRulesH: "What you need to know as a partner", partnerRulesLink: "Read the full partnership agreement",
    agreeH: "Partnership agreement", agreeErr: "We couldn't open the agreement. Check your connection and try again.", termsAgree: "I have read the partnership agreement and accept it.",
    partnerRules: ["Your price + the platform fee (usually 20 SAR per piece, negotiable) = the price customers pay.",
      "If you make it: send it to INFA within the making time; INFA ships it to the customer. You never ship to customers directly.",
      "If INFA makes it for you: tell us in advance so we stock the parts; parts, labour and profit are deducted from each sale.",
      "Your money is transferred 3-4 working days after the 7-day guarantee (from the customer receiving it).",
      "If you made it and a fault is confirmed, you bear the customer's return shipping and the replacement and its shipping, or the full refund. If INFA made it for you, INFA bears it.",
      "A customer may return a ready-made (not made-to-order) product within 7 days without a fault, as the law allows: the sale is cancelled and the product comes back to you.",
      "No product that breaks Saudi law or someone else's intellectual property. No adverts for other stores or platforms in text or photos.",
      "No phone number, email, account or link in text, photos, backgrounds or the logo. All contact with customers goes through INFA.",
      "Patent or registered-design mark: give us the number and certificate to check; the number is never shown."],
    buyerRulesH: "Warranty and returns", buyerRulesLink: "Read the returns policy",
    buyerRules: ["Ready-made product: you can return it within 7 days of receipt even without a fault, if unused and in its original packaging; return shipping is on you.",
      "Made-to-order product: returned only if faulty, different from its listing, or it doesn't do what it was made for.",
      "If it's faulty: message us on WhatsApp within 7 days (each product page has a «Warranty or return request» button), send it and pay the return shipping up front. If the fault is confirmed we refund the shipping and give you a replacement or the full price.",
      "Shipping is paid by the customer; pickup from the lab in Riyadh is free."],
    kindQ: "Account type", kindBuyer: "Buyer (I buy and review products)", kindPartner: "Partner (I sell my products here)",
    buyerHi: "Your buyer account is ready. You can now write a review and add up to two photos on any product you bought.", toStore: "Go to the store", backTo: "Back to the product",
    signin: "Sign in", register: "Create an account", email: "Email", password: "Password", name: "Full name", phone: "Mobile",
    adm: { guide: "Same form as the partners, without approval: what you add here goes live in the store within about a minute.", owner: "Whose product is it?", payout: "The owner's share per piece (SAR) — leave empty for the lab's own products", send: "Publish in the store now", done: "Published. It shows in the store within about a minute.", needPrice: "Write the sale price.", stepPrice: "4. Price" },
    signout: "Sign out", close: "Close", welcome: "Welcome", loading: "Loading…", save: "Save", send: "Send for approval", cancel: "Cancel",
    forgot: "Forgot your password? Message us on WhatsApp", newPass: "Choose a new password", setPass: "Save the new password",
    passSaved: "Your password was changed. You are signed in.", banned: "We can't create an account with this email or mobile number. Please contact us.",
    regDone: "Your account was created. We sent a confirmation link to your email: open it and your account is activated right away.",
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
    brandAr: "Brand name (Arabic)", brandEn: "Brand name (English)", bioAr: "About the brand (Arabic) — no adverts for other stores",
    bioEn: "About the brand (English) — no adverts for other stores", logo: "Logo", noAds: "Please remove adverts for other stores or selling platforms (Amazon, Noon, another store…).",
    noContact: "Please remove any phone number, email, account, link or website. Customers reach you only through INFA.",
    contactWarnH: "Important",
    contactWarn: "Do not add any phone number, email, account, link or website, and do not advertise another platform: not in the name, the description or the story, and not on product photos, backgrounds or your logo. All contact with customers goes through INFA, and INFA reviews everything you send before it is published.", socialsT: "Your social accounts (shown on your brand page when INFA approves; no adverts for other stores or selling platforms)",
    showSocials: "Show these accounts on the brand page",
    profileSent: "Sent. Your public profile changes appear after INFA approves them.",
    whichProduct: "Product", newProduct: "A new product", nameAr: "Product name (Arabic)", nameEn: "Product name (English)",
    tagAr: "Short description (Arabic)", tagEn: "Short description (English)", storyAr: "Product story (Arabic)", storyEn: "Product story (English)",
    featAr: "Features (Arabic), one per line", featEn: "Features (English), one per line", price: "Price for customers (SAR) = your price + platform fee", feeNote: "Filled in for you: your price + the platform fee (usually 20 SAR per piece, negotiable with the management).",
    video: "YouTube video link (optional)", ipT: "Intellectual property protection", ipNone: "None", ipPatent: "Patented", ipPending: "Patent filed, under examination", ipDesign: "Registered design (industrial design)", ipCopy: "Software or system protected by copyright", ipProof: "A copy of the certificate or filing (private, for INFA to check)",
    dealsT: "What else do you offer, besides selling it by the piece?", deal: { sell_ip: "I sell the idea and its IP outright (the buyer owns all rights)", license: "I license it: someone makes or uses it for a share to me, and I keep ownership", partner: "I'm looking for a partner to fund or make it with me for a share", factory: "I have the funding and I'm looking for a national factory to make it" },
    saleT: "How the software is sold", sale: { once: "A permanent copy: download link + activation number (serial)", month: "Monthly subscription", year: "Yearly subscription" },
    dealNeedsIp: "Selling the IP or licensing needs proof of ownership: choose its type in «Intellectual property protection» and upload the certificate.", proofNeed: "Upload a copy of the certificate or filing so INFA can check the ownership.",
     ipNo: "Patent / design number — private, for INFA to check", kwAr: "Search words (Arabic), separated by commas", kwEn: "Search words (English), separated by commas",
    howMade: "Who makes it", made: { partner: "I make it when there is an order", infa: "INFA makes it when there is an order", stock: "INFA keeps stock of it" },
    leadDays: "How long it takes to make", leadFrom: "from", leadTo: "to", leadCustom: "Another time…", leadU: { day: "days", week: "weeks", month: "months" }, stockQty: "Stock quantity", payoutPer: "Partner's share per piece (SAR) — private", payoutMine: "Your price per piece (SAR) — what reaches you",
    splitP: "Sale price %s → partner %s · INFA %s", splitNoPrice: "Enter the sale price to see each side's share.", splitOver: "The partner's share is higher than the price.",
    splitO: "Order total %s → partner %s · INFA %s", pickProduct: "Product in the store", newOrderGuide: "When a customer orders on WhatsApp or Salla, record it here: pick the product and quantity and the rest fills itself in. After saving, the order shows in the partner's account (without the customer's details), their share is added to what they're owed, and you can send them a WhatsApp notice from the list below.",
    images: "Product photos", files: "Design files (3D, drawings, PCB…) — private", needOne: "A new product needs at least a name and one photo.",
    sent: "Sent for approval.", tellInfa: "Tell INFA on WhatsApp", uploadFail: "A file could not be uploaded:", tooBig: "is larger than 50 MB",
    noteFromAdmin: "Note from INFA:", error: "Something went wrong:",
    admin: "Admin", aTabs: { queue: "Waiting for you", add: "Add a product", stats: "Statistics", orders: "Orders", products: "Products", partners: "Partners", visits: "Visitors", reviews: "Reviews", bans: "Ban list" },
    sT: { now: "Visits right now", h1: "Last hour", h6: "Last 6 hours", h12: "Last 12 hours", h24: "Last 24 hours", visitors: "visitors", views: "page views",
          title: "INFA Innovation Lab platform in numbers", main: "Key numbers", visitorsAll: "Visitors (all time)", since: "since %s", pageViews: "Page views",
          visitors30: "Visitors, last 30 days", visitors7: "Visitors, last 7 days", sales: "Sales (orders)", last30: "%s in the last 30 days", pieces: "Pieces sold",
          delivered: "%s delivered", revenue: "Sales value", sar: "SAR, at current product prices", requests: "WhatsApp order requests", partners: "Registered partners",
          activeN: "%s active", brands: "Partner stores", new30: "%s joined in 30 days", productsLive: "Products in the store", ofAll: "of %s in total",
          productViews: "Product page views", rating: "Customer rating", reviewsN: "from %s reviews", payPaid: "Paid to partners (SAR)", payDue: "%s SAR due",
          byMonth: "Visitors by month", topProducts: "Best-selling products (pieces)", copy: "Copy the summary", share: "Share", print: "Print / save as PDF",
          copied: "Summary copied. Paste it anywhere.", foot: "Visitors are counted without names or IP addresses; the same person on the same page counts once a minute." },
    vT: { groups: "Kind of source", gShare: "Shared from the site", gPartner: "Partner's link", inApp: "in-app browser",
          g: { app: "The INFA app (installed)", search: "Search engines (Google…)", social: "Social media", share: "Shared with the site's share button", partner: "Partners' links", ads: "Paid ads", sites: "Other websites", direct: "Direct (typed, saved, WhatsApp or other apps)" },
          days: "Period", d: "last %s days", views: "Page views", people: "Visitors", perDay: "Visits per day", sources: "Where they came from", pages: "Most viewed pages",
          devices: "Devices", countries: "Countries", continents: "Continents", langs: "Browser language", direct: "Direct (typed or saved link, WhatsApp, apps)", none: "No visits recorded yet.",
          dev: { mobile: "Mobile", desktop: "Computer", tablet: "Tablet" }, note: "Counted without names or IP addresses. The same person on the same page counts once a minute; your own visits from this computer count too." },
    rT: { pending: "Waiting for approval", approved: "Shown in the store", hidden: "Hidden", approve: "Approve and show", hide: "Hide", del: "Delete", edit: "Edit", rName: "Name shown", rStars: "Rating", rBody: "Review text", rSaved: "Saved.", rNoPhoto: "Remove the customer's photo",
          qDel: "Delete this review for good? It can't be brought back.", none: "No reviews yet.", guide: "Customers' reviews show on the product page only after you approve them. Hide anything with phone numbers, links, ads or abuse." },
    queueEmpty: "Nothing is waiting.", owner: "Owner", ownerField: "Product owner (its store)", ownLab: "INFA Innovation Lab (default)", ownInactive: "not active yet",
    ownFind: "Find a partner by store name, name or mobile…", ownFound: "%s found, the first is selected", ownNone: "No registered partner matches", slug: "Page link (lowercase English and dashes, e.g. desk-lamp)",
    makerSlug: "Brand page link (lowercase English and dashes, e.g. d-robotics)", approve: "Approve and publish", reject: "Reject",
    askChanges: "Ask for changes", note: "Note to the owner", publishing: "Publishing…", published: "Published. The site updates within about a minute.",
    saved: "Saved.", removeImg: "Remove this photo",
    newOrder: "Record an order", channel: "Came from", customer: "Customer (INFA only)", contact: "Customer contact (INFA only)",
    privateNote: "Note (INFA only)", fulfiller: "Who makes it", dueDate: "Ready-by date (maker hands it to INFA)", payoutTotal: "Partner's share of this order (SAR)",
    notify: "Notify the partner on WhatsApp", markPaid: "Mark payout as paid", status: "Status",
    channels: { whatsapp: "WhatsApp", salla: "Salla store", email: "Email", transfer: "Bank transfer", other: "Other" },
    link: "Link a product to an owner", linkBtn: "Link", linkedShown: "Linked. The partner's name shows on the product within a minute (their logo after you approve their profile).", linkedNoBrand: "Linked to the partner's account. Their name won't show on the product page yet: they have no approved brand profile. Ask them to fill in «My profile»; once you approve it, their name shows on all their products.", productSlug: "Product in the store", chooseOwner: "Owner",
    active: "Active", inactive: "Paused", activate: "Reactivate", suspend: "Pause", del: "Delete", sure: "Sure? Delete for good",
    resetLink: "Password reset link", copy: "Copy", sendWa: "Send on WhatsApp", banAlso: "Also ban this email and mobile",
    unban: "Remove ban", bansEmpty: "No one is banned.", deleted: "Deleted.", socials: "Accounts",
    notReady: "The partner portal is being set up and will open soon."
  } : {
    guideH: "دليل الشريك", guideP: "كل الخطوات بالصور: كيف ترفع منتجك، وكيف تنحسب فلوسك، والشحن والضمان. اقراه قبل ما تبدأ.", guideBtn: "حمّل دليل الشريك (PDF)",
    dockGuide: "دليل الشريك (PDF)", dockTerms: "الشروط", dockAfter: "ما بعد البيع", dockMoney: "فلوسي وحسابي", dockT: "مساعدة الشريك",
    partnerRulesH: "أهم اللي يخصك كشريك", partnerRulesLink: "اقرأ اتفاقية الشراكة كاملة",
    agreeH: "اتفاقية الشراكة", agreeErr: "ما قدرنا نفتح الاتفاقية. تأكد من الإنترنت وجرّب مرة ثانية.", termsAgree: "وقرأت اتفاقية الشراكة وأوافق عليها.",
    partnerRules: ["سعرك + رسوم المنصة (عادة 20 ر.س للقطعة، وتقبل التفاوض) = السعر اللي يدفعه العميل.",
      "إذا أنت تصنعه: ترسله للمعمل خلال مدة التصنيع، والمعمل يوصله للعميل. وما تشحن للعميل مباشرة.",
      "إذا المعمل يصنعه عنك: بلّغنا مسبقاً عشان نوفّر القطع، وتنخصم من كل بيعة تكلفة القطع وأجرة الصنع والربح.",
      "فلوسك تتحوّل خلال 3 إلى 4 أيام عمل بعد ضمان الـ7 أيام (من استلام العميل).",
      "إذا أنت صنعت المنتج وثبت فيه عيب، تتحمل شحن الإرجاع اللي دفعه العميل، والبديل وشحنه أو ترجيع المبلغ كامل. وإذا المعمل صنعه عنك، يتحمله المعمل.",
      "العميل يقدر يرجّع المنتج الجاهز (مو المصنوع عند الطلب) خلال 7 أيام بدون عيب، مثل ما يسمح النظام: ينلغي البيع ويرجع لك المنتج.",
      "ممنوع أي منتج يخالف أنظمة الدولة أو عليه ملكية فكرية لغيرك، وممنوع الإعلان عن متاجر أو منصات ثانية في النص أو الصور.",
      "ممنوع أي رقم جوال أو إيميل أو حساب أو رابط للتواصل، في النص أو الصور أو الخلفية أو الشعار. التواصل مع العملاء كله عن طريق المعمل.",
      "وسم براءة الاختراع أو التصميم المسجّل: ترسل لنا الرقم والشهادة للتحقق، والرقم ما ينعرض لأحد."],
    buyerRulesH: "الضمان والاسترجاع", buyerRulesLink: "اقرأ سياسة الاسترجاع",
    buyerRules: ["المنتج الجاهز: تقدر ترجعه خلال 7 أيام من استلامك حتى بدون عيب، إذا ما استخدمته وبتغليفه الأصلي، وشحن الإرجاع عليك.",
      "المنتج المصنوع عند الطلب: ما يرجع إلا إذا فيه عيب أو عطل، أو مختلف عن المعلن، أو ما يؤدي الغرض.",
      "إذا فيه عيب: كلمنا على الواتساب خلال 7 أيام (في صفحة كل منتج زر «طلب ضمان أو استرجاع»)، وترسله وتدفع شحن الإرجاع مبدئياً. وإذا ثبت العيب نرجع لك الشحن، ونعطيك بديل أو نرجع لك المبلغ كامل.",
      "الشحن على العميل، والاستلام من المعمل في الرياض مجاني."],
    kindQ: "نوع الحساب", kindBuyer: "مشتري (أشتري وأقيّم المنتجات)", kindPartner: "شريك (أبيع منتجاتي في المعمل)",
    buyerHi: "حساب المشتري جاهز. تقدر الحين تكتب رأيك وتضيف صورتين لأي منتج اشتريته.", toStore: "روح للمتجر", backTo: "ارجع للمنتج",
    signin: "تسجيل الدخول", register: "إنشاء حساب", email: "البريد الإلكتروني", password: "كلمة المرور", name: "الاسم الكامل", phone: "الجوال",
    adm: { guide: "نفس نموذج الشركاء بدون موافقة: اللي تضيفه هنا ينزل في المتجر خلال دقيقة تقريباً.", owner: "المنتج لمين؟", payout: "نصيب صاحب المنتج للقطعة (ر.س): اتركه فاضي إذا المنتج للمعمل", send: "انشر في المتجر الحين", done: "انتشر. يطلع في المتجر خلال دقيقة تقريباً.", needPrice: "اكتب سعر البيع.", stepPrice: "٤. السعر" },
    signout: "تسجيل الخروج", close: "إغلاق", welcome: "أهلاً", loading: "جاري التحميل…", save: "حفظ", send: "أرسل للموافقة", cancel: "إلغاء",
    forgot: "نسيت كلمة السر؟ تواصل معنا على الواتساب", newPass: "اختر كلمة سر جديدة", setPass: "احفظ كلمة السر الجديدة",
    passSaved: "تغيّرت كلمة السر، وأنت داخل حسابك الحين.", banned: "ما نقدر ننشئ حساب بهذا الإيميل أو الرقم. تواصل معنا.",
    regDone: "انشأ حسابك. أرسلنا رابط تأكيد على إيميلك، افتحه ويتفعّل حسابك على طول.",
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
    brandAr: "اسم العلامة (عربي)", brandEn: "اسم العلامة (إنجليزي)", bioAr: "نبذة عن العلامة (عربي) — بدون إعلان لمتاجر ثانية",
    bioEn: "نبذة عن العلامة (إنجليزي) — بدون إعلان لمتاجر ثانية", logo: "الشعار", noAds: "شيل الإعلان عن متاجر أو منصات بيع ثانية (أمازون، نون، متجر ثاني…).",
    noContact: "شيل أي رقم جوال أو إيميل أو حساب أو رابط أو موقع. العملاء يتواصلون معك عن طريق المعمل فقط.",
    contactWarnH: "تنبيه مهم",
    contactWarn: "ممنوع تكتب أو تحط أي رقم تواصل أو إيميل أو حساب أو رابط أو موقع، أو تعلن عن أي منصة ثانية: لا في اسم المنتج ولا وصفه ولا قصته، ولا في صور المنتج أو الخلفية أو الشعار. كل التواصل مع العملاء يمر عن طريق المعمل، وكل شي ترسله يراجعه المعمل قبل ما ينشر.", socialsT: "حساباتك في التواصل الاجتماعي (تظهر في صفحة متجرك إذا وافق المعمل، وممنوع الإعلان عن متاجر أو منصات بيع ثانية)",
    showSocials: "اعرض حساباته في صفحة متجره",
    profileSent: "انرسل. تعديلات ملفك العام تظهر بعد موافقة فريق INFA.",
    whichProduct: "المنتج", newProduct: "منتج جديد", nameAr: "اسم المنتج (عربي)", nameEn: "اسم المنتج (إنجليزي)",
    tagAr: "وصف قصير (عربي)", tagEn: "وصف قصير (إنجليزي)", storyAr: "قصة المنتج (عربي)", storyEn: "قصة المنتج (إنجليزي)",
    featAr: "المميزات (عربي)، كل ميزة في سطر", featEn: "المميزات (إنجليزي)، كل ميزة في سطر", price: "سعر البيع للعميل (ر.س) = سعرك + رسوم المنصة", feeNote: "ينحسب لك تلقائياً: سعرك + رسوم المنصة (عادة 20 ر.س للقطعة، وتقدر تتفاوض عليها مع الإدارة).",
    video: "رابط فيديو يوتيوب (اختياري)", ipT: "حماية الملكية الفكرية", ipNone: "بدون", ipPatent: "حاصل على براءة اختراع", ipPending: "طلب براءة اختراع مقدَّم وتحت الفحص", ipDesign: "تصميم مسجّل (نموذج صناعي)", ipCopy: "برنامج أو نظام محمي بحق المؤلف", ipProof: "صورة الشهادة أو الطلب (خاصة بالمعمل للتحقق)",
    dealsT: "وش تعرض غير البيع بالقطعة؟", deal: { sell_ip: "أبيع الفكرة والملكية كاملة (المشتري يملك كل الحقوق)", license: "أعطي ترخيص: أحد يصنّعه أو يستخدمه مقابل نسبة لي، والملكية تبقى لي", partner: "أبحث عن شريك يموّل أو يصنّع معي مقابل نسبة", factory: "عندي التمويل وأبحث عن مصنع وطني يصنّعه" },
    saleT: "طريقة بيع البرنامج", sale: { once: "نسخة دائمة: رابط تحميل + رقم تفعيل (سيريال)", month: "اشتراك شهري", year: "اشتراك سنوي" },
    dealNeedsIp: "بيع الملكية أو الترخيص يحتاج إثبات ملكية: اختر نوعها في «حماية الملكية الفكرية» وارفع صورة الشهادة.", proofNeed: "ارفع صورة الشهادة أو الطلب عشان يتحقق المعمل من الملكية.",
     ipNo: "رقم البراءة أو التصميم — خاص بالمعمل للتحقق", kwAr: "كلمات البحث (عربي)، تفصل بينها بفاصلة", kwEn: "كلمات البحث (إنجليزي)، تفصل بينها بفاصلة",
    howMade: "مين يصنعه", made: { partner: "أنا أصنعه لما يجي طلب", infa: "المعمل يصنعه لما يجي طلب", stock: "مخزون احتياطي عند المعمل" },
    leadDays: "مدة التصنيع", leadFrom: "من", leadTo: "إلى", leadCustom: "مدة ثانية…", leadU: { day: "أيام", week: "أسابيع", month: "أشهر" }, stockQty: "عدد القطع في المخزون", payoutPer: "نصيب الشريك من كل قطعة (ر.س) — خاص", payoutMine: "سعرك أنت للقطعة (ر.س): اللي يوصلك",
    splitP: "سعر البيع %s ← للشريك %s · للمعمل %s", splitNoPrice: "اكتب سعر البيع عشان يطلع لك نصيب كل طرف.", splitOver: "نصيب الشريك أكبر من سعر البيع.",
    splitO: "إجمالي الطلب %s ← للشريك %s · للمعمل %s", pickProduct: "المنتج من المتجر", newOrderGuide: "إذا طلب عميل منتج عن طريق الواتساب أو سلة، سجّله هنا: اختر المنتج والكمية والباقي يتعبى لحاله. بعد الحفظ يطلع الطلب في حساب الشريك (بدون بيانات العميل)، وينضاف نصيبه لمستحقاته، وتقدر ترسل له تبليغ واتساب من القائمة تحت.",
    images: "صور المنتج", files: "ملفات التصميم (3D، رسومات، PCB…) — خاصة", needOne: "للمنتج الجديد لازم اسم وصورة وحدة على الأقل.",
    sent: "انرسل للموافقة.", tellInfa: "بلّغ المعمل على الواتساب", uploadFail: "ما قدرنا نرفع ملف:", tooBig: "أكبر من 50 ميجا",
    noteFromAdmin: "ملاحظة من INFA:", error: "صار خطأ:",
    admin: "الإدارة", aTabs: { queue: "بانتظارك", add: "أضف منتج", stats: "الإحصائيات", orders: "الطلبات", products: "المنتجات", partners: "الشركاء", visits: "الزوار", reviews: "آراء العملاء", bans: "قائمة الحظر" },
    sT: { now: "الزيارات الحين", h1: "آخر ساعة", h6: "آخر 6 ساعات", h12: "آخر 12 ساعة", h24: "آخر 24 ساعة", visitors: "زائر", views: "مشاهدة",
          title: "منصة معمل مصنع الابتكار بالأرقام", main: "الأرقام الرئيسية", visitorsAll: "إجمالي الزوار", since: "من %s", pageViews: "مشاهدات الصفحات",
          visitors30: "زوار آخر 30 يوم", visitors7: "زوار آخر 7 أيام", sales: "المبيعات (طلبات)", last30: "%s في آخر 30 يوم", pieces: "القطع المباعة",
          delivered: "%s تم تسليمها", revenue: "قيمة المبيعات", sar: "ر.س بأسعار المنتجات الحالية", requests: "طلبات الشراء عبر الواتساب", partners: "الشركاء المسجلين",
          activeN: "%s مفعّل", brands: "متاجر الشركاء", new30: "%s انضموا آخر 30 يوم", productsLive: "المنتجات في المتجر", ofAll: "من أصل %s",
          productViews: "مشاهدات صفحات المنتجات", rating: "تقييم العملاء", reviewsN: "من %s رأي", payPaid: "المدفوع للشركاء (ر.س)", payDue: "%s ر.س مستحقة",
          byMonth: "الزوار كل شهر", topProducts: "الأكثر مبيعاً (قطع)", copy: "انسخ الملخص", share: "شارك", print: "اطبع / احفظ PDF",
          copied: "تم نسخ الملخص، الصقه وين ما تبي.", foot: "الزوار محسوبين بدون أسماء أو عناوين IP، ونفس الشخص على نفس الصفحة ينحسب مرة كل دقيقة." },
    vT: { groups: "نوع المصدر", gShare: "مشاركة من الموقع", gPartner: "رابط شريك", inApp: "من داخل التطبيق",
          g: { app: "تطبيق المعمل (المثبّت على الجوال)", search: "محركات البحث (قوقل وغيره)", social: "السوشال ميديا", share: "روابط مشاركة من زر «شارك»", partner: "روابط الشركاء", ads: "إعلانات مدفوعة", sites: "مواقع ثانية", direct: "مباشر (كتب الرابط، أو محفوظ، أو من واتساب وتطبيقات ما ترسل المصدر)" },
          days: "المدة", d: "آخر %s يوم", views: "مشاهدات الصفحات", people: "الزوار", perDay: "الزيارات كل يوم", sources: "من وين جاو", pages: "أكثر الصفحات زيارة",
          devices: "الأجهزة", countries: "الدول", continents: "القارات", langs: "لغة المتصفح", direct: "مباشر (رابط مكتوب أو محفوظ، واتساب، تطبيقات)", none: "ما فيه زيارات مسجلة للحين.",
          dev: { mobile: "جوال", desktop: "كمبيوتر", tablet: "تابلت" }, note: "تنحسب بدون أسماء ولا عناوين IP. نفس الشخص على نفس الصفحة ينحسب مرة كل دقيقة، وزياراتك أنت من جهازك تنحسب بعد." },
    rT: { pending: "بانتظار موافقتك", approved: "ظاهر في المتجر", hidden: "مخفي", approve: "وافق وأظهره", hide: "أخفِه", del: "احذف", edit: "عدّل", rName: "الاسم اللي يظهر", rStars: "التقييم", rBody: "نص الرأي", rSaved: "انحفظ.", rNoPhoto: "احذف صورة العميل",
          qDel: "تحذف هالرأي نهائياً؟ ما تقدر ترجعه.", none: "ما فيه آراء للحين.", guide: "آراء العملاء ما تظهر في صفحة المنتج إلا بعد موافقتك. وأي رأي فيه أرقام تواصل أو روابط أو إعلانات أو إساءة لا تظهره." },
    queueEmpty: "ما فيه شي بانتظارك.", owner: "صاحب المنتج", ownerField: "مالك المنتج (المتجر اللي يظهر عليه)", ownLab: "معمل مصنع الابتكار (الافتراضي)", ownInactive: "حسابه غير مفعّل",
    ownFind: "ابحث عن الشريك باسم المتجر أو اسمه أو رقم جواله…", ownFound: "لقيت %s، واخترت الأول", ownNone: "ما فيه شريك مسجّل بهالاسم أو الرقم", slug: "رابط الصفحة (حروف إنجليزية صغيرة وشرطة، مثل desk-lamp)",
    makerSlug: "رابط صفحة العلامة (حروف إنجليزية صغيرة وشرطة، مثل d-robotics)", approve: "موافقة ونشر", reject: "رفض",
    askChanges: "اطلب تعديل", note: "ملاحظة لصاحب المنتج", publishing: "جاري النشر…", published: "انتشر. الموقع يتحدث خلال دقيقة تقريباً.",
    saved: "انحفظ.", removeImg: "شيل هالصورة",
    newOrder: "تسجيل طلب جديد وصلك من عميل", channel: "جا عن طريق", customer: "العميل (للمعمل فقط)", contact: "تواصل العميل (للمعمل فقط)",
    privateNote: "ملاحظة (للمعمل فقط)", fulfiller: "مين يصنعه", dueDate: "آخر موعد يسلّم فيه الصانع القطعة للمعمل", payoutTotal: "نصيب الشريك من هالطلب (ر.س)",
    notify: "بلّغ الشريك على الواتساب", markPaid: "حوّلت المستحق", status: "الحالة",
    channels: { whatsapp: "واتساب", salla: "متجر سلة", email: "إيميل", transfer: "تحويل بنكي", other: "أخرى" },
    link: "ربط منتج بصاحبه", linkBtn: "ربط", linkedShown: "انربط. اسم الشريك يطلع على المنتج خلال دقيقة (وشعاره بعد ما توافق على «ملفي» حقه).", linkedNoBrand: "انربط بحساب الشريك. بس اسمه ما راح يطلع في صفحة المنتج للحين، لأنه ما عنده ملف علامة معتمد. اطلب منه يعبّي «ملفي»، ولما توافق عليه يطلع اسمه وشعاره على كل منتجاته.", productSlug: "المنتج من المتجر", chooseOwner: "صاحب المنتج",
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
  // password help and account settings
  var T3 = EN ? {
    forgotQ: "Forgot your password?", forgotHow: "Choose how to get a new one:",
    byEmail: "Send me a reset link by email", byWa: "Contact customer service on WhatsApp",
    needEmail: "Write your email first.", emailSent: "If this email has an account, a reset link is on its way. Check your inbox and spam folder.",
    emailFail: "We couldn't send the email right now. Please contact customer service on WhatsApp.",
    confirmPass: "Repeat the new password", passMismatch: "The two passwords don't match.",
    linkBad: "This link has expired or was already used. Ask for a new one.",
    settings: "Settings", avatar: "Display picture", accountT: "My account", saveChanges: "Save changes",
    newEmail: "Sign-in email", emailChange: "We sent a confirmation link to the new email. The change takes effect after you open it.",
    passT: "Change password", passChanged: "Your password was changed.", contactT: "Name and mobile",
    phoneBad: "Write the full mobile number: 10 digits starting with 05, for example 0551234567.", emailTypo: "Your email ends with %s. Did you mean %s? Fix it, then press Create an account again.",
    regSent: "Your account was created. We sent a confirmation link to %s. Open it and your account is activated. Not there? Check spam or junk, or send it again in a minute.",
    ptnT: "Partners", nProd: ["no products", "1 product", "2 products", "%s products", "%s products"],
    trashT: "Trash", trashG: "Accounts you put aside. If they open the confirmation link later, they come back by themselves.", toTrash: "Move to trash", fromTrash: "Bring back",
    delUser: "Delete for good", qDelUser: "Delete «%s»'s account for good? It can't be undone, but they can sign up again with the same email and mobile.",
    pendT: "Didn't finish signing up", pendG: "They created an account but haven't opened the confirmation link, so they can't sign in yet. Check the email for typos; you can send the link again.", pendNone: "Everyone finished signing up.",
    joined: "Signed up", seen: "Last seen", never: "not seen yet", online: "Online now", agoM: "%s min ago", agoH: "%s h ago", agoD: "%s days ago", resendDone: "Sent again.",
    helpT: "Password help requests", helpEmpty: "No open requests.", viaEmail: "By email", viaWa: "Via WhatsApp",
    noAccount: "No partner account with this email", done: "Done", makeLink: "Create reset link",
    editContact: "Edit details", contactSaved: "Details saved.",
    confirmed: "Your email is confirmed and your account is active. Welcome!", confirming: "Confirming your email…",
    emailChanged: "Email confirmed. If a second link reached your other email, open it too to finish the change.",
    notConfirmed: "Your email isn't confirmed yet. Open the link we sent you, or send it again:", resend: "Send the confirmation link again",
    resent: "Sent. Check your inbox and spam folder."
  } : {
    forgotQ: "نسيت كلمة السر؟", forgotHow: "اختر طريقة الاستعادة:",
    byEmail: "أرسل لي رابط الاستعادة على إيميلي", byWa: "تواصل مع خدمة العملاء على الواتساب",
    needEmail: "اكتب إيميلك أول.", emailSent: "إذا كان لهذا الإيميل حساب، بيوصله رابط الاستعادة. شيّك على البريد الوارد والرسائل غير المرغوبة.",
    emailFail: "ما قدرنا نرسل الإيميل الحين. تواصل مع خدمة العملاء على الواتساب.",
    confirmPass: "أعد كتابة كلمة السر الجديدة", passMismatch: "كلمتين السر مو متطابقة.",
    linkBad: "هالرابط انتهى أو انستخدم قبل. اطلب رابط جديد.",
    settings: "الإعدادات", avatar: "صورة العرض", accountT: "حسابي", saveChanges: "احفظ التعديلات",
    newEmail: "إيميل الدخول", emailChange: "أرسلنا رابط تأكيد على الإيميل الجديد. التغيير يصير بعد ما تفتحه.",
    passT: "تغيير كلمة السر", passChanged: "تغيّرت كلمة السر.", contactT: "الاسم والجوال",
    phoneBad: "اكتب رقم الجوال كامل: 10 أرقام يبدأ بـ 05، مثل 0551234567.", emailTypo: "إيميلك ينتهي بـ %s، تقصد %s؟ صحّحه وبعدين اضغط «إنشاء حساب» مرة ثانية.",
    regSent: "انشأ حسابك. أرسلنا رابط التأكيد إلى %s، افتحه ويتفعّل حسابك. ما وصلك؟ شوف الرسائل المزعجة (Spam)، أو أرسله مرة ثانية بعد دقيقة.",
    ptnT: "الشركاء", nProd: ["ما عنده منتجات", "منتج واحد", "منتجين", "%s منتجات", "%s منتج"],
    trashT: "سلة المهملات", trashG: "حسابات حطيتها على جنب. إذا فتحوا رابط التأكيد بعدين، يرجعون للقائمة لحالهم.", toTrash: "انقل لسلة المهملات", fromTrash: "رجّعه",
    delUser: "احذف نهائياً", qDelUser: "تحذف حساب «%s» نهائياً؟ ما تقدر تتراجع، بس يقدر يسجّل من جديد بنفس الإيميل والجوال.",
    pendT: "ما كمّلوا التسجيل", pendG: "سوّوا حساب بس ما فتحوا رابط التأكيد، فما يقدرون يدخلون للحين. تأكد إن الإيميل مكتوب صح، وتقدر ترسل لهم الرابط مرة ثانية.", pendNone: "الكل كمّل التسجيل.",
    joined: "سجّل", seen: "آخر ظهور", never: "ما ظهر للحين", online: "متصل الحين", agoM: "قبل %s دقيقة", agoH: "قبل %s ساعة", agoD: "قبل %s يوم", resendDone: "انرسل مرة ثانية.",
    helpT: "طلبات استعادة كلمة السر", helpEmpty: "ما فيه طلبات مفتوحة.", viaEmail: "عن طريق الإيميل", viaWa: "عن طريق الواتساب",
    noAccount: "ما فيه حساب شريك بهالإيميل", done: "تم", makeLink: "أنشئ رابط استعادة",
    editContact: "تعديل البيانات", contactSaved: "انحفظت البيانات.",
    confirmed: "تأكد إيميلك وتفعّل حسابك. أهلاً فيك!", confirming: "جاري تأكيد إيميلك…",
    emailChanged: "تأكد الإيميل. إذا وصلك رابط ثاني على إيميلك الثاني افتحه بعد عشان يكمل التغيير.",
    notConfirmed: "إيميلك ما تأكد للحين. افتح الرابط اللي أرسلناه لك، أو نرسله من جديد:", resend: "أرسل رابط التأكيد مرة ثانية",
    resent: "انرسل. شيّك على البريد الوارد والرسائل غير المرغوبة."
  };
  Object.keys(T3).forEach(function (k) { T[k] = T3[k]; });
  T.tabs.settings = T.settings;
  var REQ = EN ? { r: "Required", o: "Optional", ex: "Example:", empty: "If you leave it empty:", len: "How much to write:", tip: "Why it matters:", more: "Tap for more", less: "Less" }
               : { r: "إلزامي", o: "اختياري", ex: "مثال:", empty: "لو تركته فاضي:", len: "الحجم المناسب:", tip: "ليش مهم:", more: "اضغط للمزيد", less: "إخفاء" };
  var HINT = EN ? {
    full_name: ["r", "Ahmad Al-Qahtani", "the form can't be saved.", "your full name"],
    phone: ["r", "05XXXXXXXX", "INFA can't reach you about orders.", "10 digits"],
    email: ["r", "name@gmail.com", "you can't sign in.", "an email you check often"],
    password: ["r", "letters, numbers and a symbol", "you can't sign in.", "at least 8 characters"],
    which: ["r", "\"A new product\" or one of yours", "", "choose an existing product only to change it"],
    name_ar: ["r", "روبوت ذكي لتعليم البرمجة", "a new product can't be sent.", "up to 60 characters"],
    name_en: ["o", "Smart coding robot", "we translate the Arabic name for you.", "up to 60 characters"],
    tag: ["o", "Teaches children coding through play", "the card shows the name only.", "one line, up to 120 characters"],
    story: ["o", "How the idea started, how it's made and who it suits", "the page has no story section.", "100-1500 characters"],
    feat: ["o", "Rechargeable battery (new line) Controlled by phone", "the page has no features list.", "3-6 lines, up to 80 characters each"],
    deals: ["o", "", "it is offered for sale by the piece only.", "pick one or more; all contact goes through INFA.", "Your product page shows an «Opportunities with this product» box; an interested investor, factory or partner contacts INFA and we arrange it with you. Selling the IP and licensing need proof of ownership and are done with a written contract through INFA; the brokerage fee is agreed beforehand."],
    sale: ["o", "", "it is sold as a permanent copy.", "for software, apps, games and systems.", "Permanent copy: after payment we send the customer the download link and the activation number you give us. Subscription: the price becomes monthly or yearly, and you give us the login or activation details for each subscriber."],
    ip: ["o", "", "no mark is shown.", "only if your product is protected by the Saudi Authority for Intellectual Property", "Patent = how it works is protected; registered design = its look. Add the number and upload a copy of the certificate in «Design files». INFA checks it, then a gold mark shows on your photos. The number is never shown."],
    video: ["o", "https://youtu.be/…", "the page shows photos only.", "one YouTube link (video or Short)", "It shows as the last tile after the photos and plays on our page; it loads only when tapped, so the page stays fast."],
    kw: ["o", "robot, coding, kids, gift", "customers find it by name only.", "5-10 words, up to 200 characters"],
    price: ["o", "120", "INFA sets it with you before publishing.", "whole riyals: your price + the platform fee (usually 20 SAR)"],
    how: ["r", "", "", "choose who makes each piece"],
    lead: ["o", "9 to 20 days", "customers see a general note without a time.", "pick a ready range or «Another time…»; order dates use the longest time"],
    stock: ["o", "10", "counted as zero.", "only when INFA keeps stock"],
    payout: ["o", "100", "agreed with you before the first order.", "what reaches you per piece; transferred 3-4 working days after the 7-day guarantee ends. If INFA makes it for you, parts, labour and profit are deducted first."],
    images: ["r", "3-6 clear photos, the first is the main one", "a new product can't be sent.", "JPG, PNG or WEBP, under 50 MB each"],
    files: ["o", "STL, STEP, Gerber, PDF drawings", "nothing; add them if INFA will make it.", "under 50 MB each, private"],
    brand_ar: ["r", "روبوتات د", "your brand page can't be created.", "up to 40 characters"],
    brand_en: ["o", "D Robotics", "the Arabic name is used.", "up to 40 characters"],
    bio: ["o", "Who you are and what you make, no adverts for other stores", "your brand page shows no description.", "50-400 characters"],
    logo: ["o", "square PNG with a clear background", "your products show the brand name without a logo.", "under 2 MB"],
    socials: ["o", "@yourname", "nothing happens.", "account names only, no links or phone numbers"],
    avatar: ["o", "a clear photo of you or your logo", "only your name shows.", "square image under 2 MB"],
    newEmail: ["r", "name@gmail.com", "", ""]
  } : {
    full_name: ["r", "أحمد القحطاني", "ما يكمل التسجيل أو الحفظ.", "الاسم الأول واسم العائلة، من 6 إلى 40 حرف.", "يشوفه المعمل فقط، ويساعدنا نتعرف عليك ونتواصل معك بسرعة."],
    phone: ["r", "0551234567", "ما يقدر المعمل يتواصل معك بخصوص الطلبات.", "10 أرقام تبدأ بـ 05، بدون مسافات أو رمز الدولة.", "عليه توصلك تبليغات الطلبات على الواتساب، فاكتب رقم يكون معك دايم."],
    email: ["r", "name@gmail.com", "ما تقدر تسجّل دخول.", "إيميل صحيح تفتحه باستمرار.", "عليه يوصلك رابط التأكيد واستعادة كلمة السر."],
    password: ["r", "حروف وأرقام ورمز", "ما تقدر تسجّل دخول.", "8 أحرف أو أكثر، وكل ما طالت وتنوّعت كانت أقوى.", "لا تستخدم نفس كلمة سر حساباتك الثانية."],
    which: ["r", "", "", "اختر «منتج جديد» لإضافة منتج، أو اختر منتج موجود إذا تبي تطلب تعديله.", ""],
    name_ar: ["r", "روبوت تعليمي يتبرمج من الجوال", "ما ينرسل المنتج.", "من 15 إلى 45 حرف، والمختصر الواضح أفضل (الحد الأقصى 60).", "أول شي يقراه العميل ويطلع في نتائج قوقل. اكتب نوع المنتج + الشي اللي يميزه، وتجنب الأسماء الغامضة."],
    name_en: ["o", "Phone-coded learning robot", "نترجم الاسم العربي عنك.", "من 15 إلى 45 حرف (الحد الأقصى 60).", "يظهر في نسخة الموقع الإنجليزية ويساعد الزوار من خارج السعودية."],
    tag: ["o", "روبوت صغير تبرمجه من جوالك وتتعلم معه البرمجة", "تطلع بطاقة المنتج بالاسم فقط، وما يأثر على النشر.", "سطر واحد من 40 إلى 90 حرف، والمختصر أفضل (الحد الأقصى 120).", "يظهر تحت الاسم في بطاقة المتجر وصفحة المنتج. جملة توصل الفكرة بسرعة تشد العميل وتشتغل كتسويق للمنتج."],
    story: ["o", "كيف بدت الفكرة، وكيف انصنع، ولمين يناسب", "صفحة المنتج تطلع بدون قصة، وما يأثر على النشر.", "الأفضل من 300 إلى 800 حرف (المسموح من 100 إلى 1500)، وهنا الأطول أفضل إذا كان مفيد.", "القصة تبني ثقة وتخلي منتجك مختلف: مصدر الإلهام، الخامات، طريقة الصنع، ولمين يناسب. بدون أرقام تواصل أو روابط."],
    feat: ["o", "يتبرمج بالسحب والإفلات من الجوال", "صفحة المنتج تطلع بدون قائمة مميزات.", "من 3 إلى 6 أسطر، كل ميزة في سطر من 20 إلى 60 حرف، والمختصر أفضل.", "العميل يقرأ المميزات بسرعة قبل ما يقرر. ابدأ كل سطر بالفائدة نفسها، مثل «حافة مرفوعة تحمي الأغراض من السقوط»."],
    deals: ["o", "", "ينعرض للبيع بالقطعة فقط.", "اختر واحد أو أكثر، وكل التواصل يكون عن طريق المعمل.", "يطلع في صفحة منتجك صندوق «فرص مع هذا المنتج»، ويتواصل المهتم (مستثمر أو مصنع أو شريك) مع المعمل، وإحنا نرتب معك. بيع الملكية والترخيص يحتاجون إثبات ملكية، ويتم بعقد مكتوب عن طريق المعمل، وعمولة الوساطة نتفق عليها قبل."],
    sale: ["o", "", "يُباع كنسخة دائمة.", "للبرامج والتطبيقات والألعاب والأنظمة.", "النسخة الدائمة: بعد الدفع نرسل للعميل رابط التحميل ورقم التفعيل اللي تعطينا إياه. والاشتراك: السعر يصير شهري أو سنوي، وتعطينا بيانات الدخول أو التفعيل لكل مشترك."],
    ip: ["o", "", "ما يطلع أي وسم.", "بس إذا منتجك محمي في الهيئة السعودية للملكية الفكرية.", "براءة الاختراع تحمي طريقة عمل المنتج، والتصميم المسجّل (النموذج الصناعي) يحمي شكله. اكتب الرقم وارفع صورة الشهادة في «ملفات التصميم». بعد ما يتحقق المعمل، يطلع وسم ذهبي على صور منتجك. والرقم ما ينعرض لأحد."],
    video: ["o", "https://youtu.be/…", "صفحة المنتج تطلع بالصور فقط.", "رابط واحد من يوتيوب (فيديو عادي أو Shorts).", "يظهر آخر مربع بعد الصور ويشتغل داخل صفحة المنتج بدون ما يطلع العميل لليوتيوب، وما يتحمّل إلا إذا ضغط عليه عشان الصفحة تبقى خفيفة."],
    kw: ["o", "روبوت، برمجة، اردوينو، تعليمي", "العميل يلقاه بالاسم فقط.", "من 5 إلى 10 كلمات بينها فاصلة (الحد الأقصى 200 حرف).", "الكلمات اللي يكتبها الناس في البحث. أضف المرادفات والاستخدامات مثل: هدية، مدخل، مكتب."],
    price: ["o", "120", "يحدده المعمل معك قبل النشر.", "رقم بالريال بدون كسور أو كلمة «ريال».", "هو اللي يدفعه العميل: سعرك + رسوم المنصة (عادة 20 ر.س للقطعة). ينحسب تلقائياً لما تكتب سعرك، وتقدر تعدّله."],
    how: ["r", "", "", "اختر مين يصنع كل قطعة لما يجي طلب.", "«أنا أصنعه»: يوصلك تبليغ الطلب وتصنعه وتسلّمه للمعمل. «المعمل يصنعه» أو «مخزون»: المعمل يتولى كل شي."],
    lead: ["o", "من 9 إلى 20 يوم", "يطلع للعميل نص عام بدون مدة.", "اختر مدة جاهزة، أو «مدة ثانية…» وتكتب من/إلى وتختار أيام أو أسابيع أو أشهر.", "المدة تظهر للعميل في صفحة المنتج، وموعد تسليم الطلب ينحسب على أطول مدة، فكن واقعي عشان ما تتأخر."],
    stock: ["o", "10", "ينحسب صفر.", "رقم صحيح، بس إذا المعمل عنده قطع جاهزة.", ""],
    payout: ["o", "100", "نتفق عليه معك قبل أول طلب.", "رقم بالريال أقل من سعر البيع.", "اللي يوصلك من كل قطعة، ويتحوّل لك خلال 3 إلى 4 أيام عمل بعد انتهاء الضمان (7 أيام من استلام العميل). وإذا المعمل يصنعه عنك، تنخصم تكلفة القطع وأجرة الصنع والربح أول. ما يظهر للعملاء."],
    images: ["r", "من 3 إلى 6 صور واضحة", "ما ينرسل المنتج.", "JPG أو PNG أو WEBP، كل صورة أقل من 50 ميجا، وتتصغّر تلقائياً. الأولى هي الصورة الرئيسية.", "الصور أهم شي في البيع: إضاءة نهار، خلفية بسيطة، صورة للمنتج كامل وصور للتفاصيل وصورة وهو مستخدم، وبدون كتابة أو أرقام تواصل عليها."],
    files: ["o", "STL، STEP، Gerber، رسومات PDF", "ما يصير شي.", "كل ملف أقل من 50 ميجا، وتبقى خاصة بالمعمل.", "أضفها إذا المعمل بيصنع المنتج أو يطوّره."],
    brand_ar: ["r", "دي روبوتكس", "ما تنشأ صفحة علامتك.", "من 3 إلى 25 حرف، والمختصر أسهل في الحفظ (الحد الأقصى 40).", "يظهر على صور منتجاتك وتحت اسم كل منتج، فاختر اسم سهل ومميز."],
    brand_en: ["o", "D Robotics", "يُستخدم الاسم العربي.", "من 3 إلى 25 حرف (الحد الأقصى 40).", ""],
    bio: ["o", "مين أنت ووش تصنع وليش", "صفحة علامتك تطلع بدون وصف، وما يأثر على النشر.", "الأفضل من 100 إلى 250 حرف (المسموح من 50 إلى 400).", "تعريف قصير يعطي الثقة. جملتين عن شغلك وأسلوبك تفرق مع العميل، بدون إعلان لمتجر أو منصة بيع ثانية."],
    logo: ["o", "صورة مربعة PNG بخلفية شفافة", "يظهر أول حرف من اسمك بدل الشعار.", "مربعة، أقل من 2 ميجا، وواضحة وهي صغيرة.", "يظهر صغير على صور منتجاتك وكبير في صفحة علامتك."],
    socials: ["o", "@yourname", "ما يصير شي.", "اسم الحساب فقط.", "خاصة بالمعمل وما تظهر للعملاء أبداً. وممنوع تكتبها في أي مكان ثاني."],
    avatar: ["o", "صورة واضحة لك أو لشعارك", "يظهر أول حرف من اسمك بدل الصورة.", "صورة مربعة أقل من 2 ميجا.", "إذا ما عندك شعار معتمد، تُستخدم هالصورة كشعار على منتجاتك."],
    newEmail: ["r", "name@gmail.com", "", "إيميل صحيح.", "يوصلك عليه رابط تأكيد قبل ما يتغير."]
  };
  // examples for the English-language fields
  HINT.tag_en = [HINT.tag[0], "Teaches kids coding through play", HINT.tag[2], HINT.tag[3]];
  HINT.story_en = [HINT.story[0], "How the idea started, how it's made and who it's for", HINT.story[2], HINT.story[3]];
  HINT.feat_en = [HINT.feat[0], "Rechargeable battery / Phone controlled", HINT.feat[2], HINT.feat[3]];
  HINT.kw_en = [HINT.kw[0], "robot, coding, kids, gift", HINT.kw[2], HINT.kw[3]];
  HINT.bio_en = [HINT.bio[0], "Who you are and what you make", HINT.bio[2], HINT.bio[3]];
  // admin forms: the same four parts, written for the owner
  var AH = EN ? {
    a_brand_ar: ["r", "D Robotics (Arabic)", "the brand page can't be published.", "up to 40 characters; fix spelling if needed"],
    a_brand_en: ["o", "D Robotics", "the English page uses the Arabic name.", "up to 40 characters"],
    a_bio: ["o", "A short introduction to the partner", "the brand page has no description.", "50-400 characters; delete any phone numbers, accounts or links"],
    a_owner: ["o", "INFA Innovation Lab, or a partner's store", "the product shows under the lab's name and logo.", "who makes it is a separate choice below; the owner's name and logo show on the product, its store page lists it, and its orders and share appear in that partner's portal"],
    a_maker_slug: ["r", "d-robotics", "the profile can't be published.", "lowercase English letters, digits and dashes only; becomes /store/maker/d-robotics/ and can't change after publishing"],
    a_name_ar: ["r", "Smart coding robot (Arabic)", "the product can't be published.", "up to 60 characters; it is the page title and shows in Google"],
    a_name_en: ["o", "Smart coding robot", "the English page shows the Arabic name.", "up to 60 characters"],
    a_tag: ["o", "Teaches kids coding through play", "the store card shows the name only.", "one line, up to 120 characters"],
    a_story: ["o", "How it started, how it's made, who it's for", "the page has no story.", "100-1500 characters"],
    a_feat: ["o", "one feature per line", "the page has no features list.", "each Arabic line matches the English line in the same order"],
    a_ip: ["o", "", "no mark.", "set it only after checking the certificate"],
    a_video: ["o", "https://youtu.be/…", "photos only.", "one YouTube link"],
    a_kw: ["o", "robot, coding, kids", "search relies on the name and description only.", "5-10 words separated by commas"],
    a_price: ["r", "250", "the product shows without a price.", "whole riyals; the customer's price"],
    a_how: ["r", "", "", "decides who handles orders: the partner makes it, INFA makes it, or it ships from stock"],
    a_lead: ["o", "7", "customers see a general note without days.", "1-60; also sets the delivery date on new orders"],
    a_stock: ["o", "10", "counted as zero.", "only for the stock option; goes down by itself with each order"],
    a_payout: ["o", "120", "orders get no automatic partner payout.", "the partner's part of the sale price; the rest is INFA's. Private"],
    a_slug: ["r", "desk-lamp", "the product can't be published.", "lowercase English letters, digits and dashes; becomes /store/desk-lamp/ and can't change after publishing"],
    a_note: ["o", "I shortened the description and removed a blurry photo", "the partner sees no reason.", "one or two lines; the partner sees it under \"My requests\"; needed with Ask for changes and Reject"],
    a_o_product: ["r", "", "", "only products linked to partners; choosing one fills who makes it, the date and the payout"],
    a_o_qty: ["r", "3", "", "number of pieces; stock goes down by the same number"],
    a_o_channel: ["r", "WhatsApp", "", "where the order came from; for statistics only"],
    a_o_fulfiller: ["r", "", "", "taken from the product; with \"partner\" the partner can move the order and you get a WhatsApp notify button"],
    a_o_due: ["o", "", "the partner sees no date.", "fills itself in: today + the product's «days needed to make it». Change it if you agreed another date. For stock items it is the shipping day"],
    a_o_payout: ["o", "360", "no payout is recorded for the partner.", "the partner's share per piece x quantity, filled in for you; the rest of the total is INFA's"],
    a_o_customer: ["o", "Mohammed Ahmed", "", "INFA only, the partner never sees it"],
    a_o_contact: ["o", "05XXXXXXXX", "", "INFA only"],
    a_o_note: ["o", "Deliver to Riyadh", "", "INFA only"],
    a_l_slug: ["r", "", "nothing is saved.", "the products that are live in the store"],
    a_l_owner: ["r", "", "", "the partner who will see this product's numbers and orders"],
    a_l_name: ["o", "", "lists show the link instead of a name.", "for the portal only; it doesn't change the store page"],
    a_e_name: ["o", "", "the current name stays.", ""],
    a_e_phone: ["o", "05XXXXXXXX", "the current mobile stays.", "10 digits; order notices go to it"],
    a_e_email: ["o", "name@gmail.com", "the current email stays.", "changes at once without confirmation; check it is really the partner first; they sign in with the new email and the same password"]
  } : {
    a_brand_ar: ["r", "دي روبوتكس", "ما تنشأ صفحة العلامة.", "من 3 إلى 25 حرف (الحد الأقصى 40)، وصحّح الإملاء إذا لزم.", "يظهر على صور منتجات الشريك وتحت اسم كل منتج."],
    a_brand_en: ["o", "D Robotics", "الصفحة الإنجليزية تطلع بالاسم العربي.", "لين 40 حرف"],
    a_bio: ["o", "تعريف قصير بالشريك", "صفحة العلامة تطلع بدون وصف.", "الأفضل من 100 إلى 250 حرف (المسموح من 50 إلى 400).", "امسح أي أرقام أو حسابات أو روابط قبل النشر."],
    a_owner: ["o", "معمل مصنع الابتكار، أو متجر أحد الشركاء", "يظهر المنتج باسم المعمل وشعاره.", "مين يصنع المنتج اختيار ثاني تحت؛ مالك المنتج يظهر اسمه وشعاره على المنتج، وينضاف لصفحة متجره، وتطلع طلباته ونصيبه في بوابة هذا الشريك. ابحث باسم المتجر أو اسم الشريك أو رقم جواله، أو اختره من القائمة"],
    a_maker_slug: ["r", "d-robotics", "ما ينشر الملف.", "حروف إنجليزية صغيرة وأرقام وشرطة بس، ويصير الرابط /store/maker/d-robotics/ وما يتغير بعد النشر"],
    a_name_ar: ["r", "روبوت تعليمي يتبرمج من الجوال", "ما ينشر المنتج.", "من 15 إلى 45 حرف، والمختصر الواضح أفضل (الحد الأقصى 60).", "عنوان الصفحة ويطلع في قوقل: نوع المنتج + ما يميزه."],
    a_name_en: ["o", "Smart coding robot", "الصفحة الإنجليزية تطلع بالاسم العربي.", "لين 60 حرف"],
    a_tag: ["o", "روبوت صغير تبرمجه من جوالك وتتعلم معه البرمجة", "بطاقة المتجر تطلع بالاسم فقط.", "سطر واحد من 40 إلى 90 حرف، والمختصر أفضل (الحد الأقصى 120).", "جملة تسويقية توصل الفكرة بسرعة، تظهر في البطاقة وتحت الاسم."],
    a_story: ["o", "كيف بدت الفكرة، وكيف انصنع، ولمين", "الصفحة تطلع بدون قصة.", "الأفضل من 300 إلى 800 حرف (المسموح من 100 إلى 1500).", "تبني ثقة وتميّز المنتج؛ امسح أي أرقام تواصل."],
    a_feat: ["o", "كل ميزة في سطر", "الصفحة بدون قائمة مميزات.", "من 3 إلى 6 أسطر، كل سطر من 20 إلى 60 حرف.", "كل سطر عربي يقابله السطر الإنجليزي بنفس الترتيب."],
    a_ip: ["o", "", "ما يطلع وسم.", "اختره بس بعد ما تتحقق من الشهادة والرقم.", "الرقم ما ينعرض في الموقع."],
    a_video: ["o", "https://youtu.be/…", "الصفحة بالصور فقط.", "رابط واحد من يوتيوب.", "يظهر آخر مربع بعد الصور ويشتغل داخل الموقع. امسح الرابط عشان تشيل الفيديو."],
    a_kw: ["o", "روبوت، برمجة، اردوينو، تعليمي", "البحث يعتمد على الاسم والوصف فقط.", "من 5 إلى 10 كلمات بينها فاصلة.", "أضف المرادفات اللي يبحث فيها الناس."],
    a_price: ["r", "250", "المنتج يطلع بدون سعر.", "بالريال بدون كسور، وهو سعر البيع للعميل"],
    a_how: ["r", "", "", "يحدد مين يستلم الطلب: الشريك يجهّزه، أو المعمل يصنعه، أو يُشحن من المخزون"],
    a_lead: ["o", "من 9 إلى 20 يوم", "يطلع للعميل نص عام بدون مدة.", "اختر مدة جاهزة أو «مدة ثانية…»، وأطول مدة هي اللي ينحسب منها موعد تسليم الطلب"],
    a_stock: ["o", "10", "ينحسب صفر.", "بس لخيار المخزون، وينقص تلقائياً مع كل طلب"],
    a_payout: ["o", "120", "الطلبات ما يتحسب فيها مستحق للشريك تلقائياً.", "جزء الشريك من سعر البيع، والباقي نصيب المعمل. خاص"],
    a_slug: ["r", "desk-lamp", "ما ينشر المنتج.", "حروف إنجليزية صغيرة وأرقام وشرطة، ويصير الرابط /store/desk-lamp/ وما يتغير بعد النشر"],
    a_note: ["o", "اختصرت الوصف وشلت صورة غير واضحة", "ما يوصل الشريك أي سبب.", "سطر أو سطرين يشوفها الشريك في «طلباتي»، وضرورية مع «اطلب تعديل» و«رفض»"],
    a_o_product: ["r", "", "", "المنتجات المربوطة بالشركاء بس، واختياره يعبّي مين يصنعه والموعد والمستحق"],
    a_o_qty: ["r", "3", "", "عدد القطع، والمخزون ينقص بنفس العدد"],
    a_o_channel: ["r", "واتساب", "", "من وين جاك الطلب، للإحصائيات بس"],
    a_o_fulfiller: ["r", "", "", "يتعبى من إعداد المنتج، ولو «الشريك» يقدر يحرّك الطلب ويطلع لك زر تبليغه على الواتساب"],
    a_o_due: ["o", "", "يطلع للشريك بدون موعد.", "يتعبى لحاله: تاريخ اليوم + «كم يوم يحتاج التصنيع» المكتوب في المنتج. غيّره إذا اتفقتوا على يوم ثاني. وللمخزون هو يوم الشحن"],
    a_o_payout: ["o", "360", "ما يتسجل للشريك مستحق.", "نصيب الشريك من القطعة × الكمية تلقائياً، والباقي من الإجمالي للمعمل"],
    a_o_customer: ["o", "محمد أحمد", "", "للمعمل بس، والشريك ما يشوفه أبداً"],
    a_o_contact: ["o", "05XXXXXXXX", "", "للمعمل بس"],
    a_o_note: ["o", "التوصيل للرياض", "", "للمعمل بس"],
    a_l_slug: ["r", "", "ما ينحفظ شي.", "المنتجات المنشورة في المتجر"],
    a_l_owner: ["r", "", "", "الشريك اللي بتظهر له أرقام المنتج وطلباته"],
    a_l_name: ["o", "", "القوائم تطلع الرابط بدل الاسم.", "للبوابة بس، وما يغيّر صفحة المتجر"],
    a_e_name: ["o", "", "يبقى الاسم الحالي.", ""],
    a_e_phone: ["o", "05XXXXXXXX", "يبقى الجوال الحالي.", "10 أرقام، وعليه توصل تبليغات الطلبات"],
    a_e_email: ["o", "name@gmail.com", "يبقى الإيميل الحالي.", "يتغير فوراً بدون تأكيد، فتأكد إنه الشريك نفسه أول، وبعدها يدخل بالإيميل الجديد بنفس كلمة السر"]
  };
  Object.keys(AH).forEach(function (k) { HINT[k] = AH[k]; });
  var GUIDE = EN ? {
    review: "<b>Approve and publish</b>: saves your edits and publishes to the store within a minute. <b>Ask for changes</b>: sends it back to the partner with your note. <b>Reject</b>: closes it and the partner sees your note. Nothing is deleted.",
    orders: "<b>Status</b>: move the order to any step. <b>Notify the partner</b>: a WhatsApp message with no customer details. <b>Mark payout as paid</b>: press only after the bank transfer is done.",
    partners: "<b>Pause</b>: hides their products and stops order updates; undo with Reactivate. <b>Edit details</b>: changes name, mobile and sign-in email at once. <b>Reset link</b>: one-time; send it only after you're sure it's the partner. <b>Delete</b>: final, can't be undone; removes the account and files and hides the products; with the ban they can't sign up again with the same email or mobile.",
    help: "<b>Create reset link</b>: first make sure the request really comes from the partner. <b>Done</b>: closes the request without sending anything.",
    bans: "<b>Remove ban</b>: they can sign up again as a new account.",
    link: "For products you put in the store yourself (from /admin) whose owner is a partner: linking gives the partner the product in their account, with its orders and their share. Products a partner sent through the portal are linked already, so they don't need this.",
    editpub: "Pick any product that's live in the store and change anything in it, photos included. Saving publishes at once."
  } : {
    review: "<b>موافقة ونشر</b>: يحفظ تعديلاتك وينشر في المتجر خلال دقيقة. <b>اطلب تعديل</b>: يرجّعه للشريك مع ملاحظتك. <b>رفض</b>: يقفله ويشوف الشريك ملاحظتك. ما ينحذف شي.",
    orders: "<b>الحالة</b>: تنقل الطلب لأي مرحلة. <b>بلّغ الشريك</b>: رسالة واتساب بدون بيانات العميل. <b>حوّلت المستحق</b>: اضغطه بس بعد ما تخلص التحويل البنكي.",
    partners: "<b>إيقاف</b>: يخفي منتجاته ويمنعه يحدّث الطلبات، وترجعه بـ«إعادة تفعيل». <b>تعديل البيانات</b>: يغيّر الاسم والجوال وإيميل الدخول فوراً. <b>رابط الاستعادة</b>: لمرة وحدة، أرسله بس بعد ما تتأكد إنه الشريك نفسه. <b>حذف</b>: نهائي وما يتراجع عنه، يحذف الحساب والملفات ويخفي المنتجات، ومع الحظر ما يقدر يسجّل بنفس الإيميل والجوال.",
    help: "<b>أنشئ رابط استعادة</b>: تأكد أول إن الطلب جاي من الشريك نفسه. <b>تم</b>: يقفل الطلب بدون ما يرسل شي.",
    bans: "<b>رفع الحظر</b>: يقدر يسجّل من جديد كحساب جديد.",
    link: "للمنتجات اللي أضفتها أنت للمتجر من لوحة /admin وصاحبها شريك: الربط يخلي المنتج يطلع في حساب الشريك مع طلباته ونصيبه. المنتجات اللي أرسلها الشريك من البوابة مربوطة فيه تلقائياً، فما تحتاج هالخانة.",
    editpub: "اختر أي منتج منشور في المتجر وعدّل فيه أي شي حتى الصور. الحفظ ينشر التعديل على طول."
  };
  // product size, weight and specifications -> the "specs" table on the product page
  var T4 = EN ? {
    dimsT: "Size and specifications (shown on the product page)", lenCm: "Length (cm)", widCm: "Width (cm)", heiCm: "Height (cm)",
    wtG: "Weight (grams)", matAr: "Material (Arabic)", matEn: "Material (English)", powAr: "Power source (Arabic)", powEn: "Power source (English)",
    boxAr: "In the box (Arabic)", boxEn: "In the box (English)"
  } : {
    dimsT: "المقاسات والمواصفات (تظهر في صفحة المنتج)", lenCm: "الطول (سم)", widCm: "العرض (سم)", heiCm: "الارتفاع (سم)",
    wtG: "الوزن (جرام)", matAr: "الخامة (عربي)", matEn: "الخامة (إنجليزي)", powAr: "مصدر الطاقة (عربي)", powEn: "مصدر الطاقة (إنجليزي)",
    boxAr: "محتويات العلبة (عربي)", boxEn: "محتويات العلبة (إنجليزي)"
  };
  Object.keys(T4).forEach(function (k) { T[k] = T4[k]; });
  T.cms = EN ? "Site content panel" : "لوحة محتوى الموقع";
  var H4 = EN ? {
    dim: ["o", "20", "that side shows as a dash.", "in centimetres, one decimal at most; measure the product itself, not the box"],
    wt: ["o", "350", "the page shows no weight, and shipping cost is estimated.", "in grams (1.2 kg = 1200); helps calculate shipping"],
    mat: ["o", "PLA plastic and aluminium", "no material row.", "up to 60 characters"],
    mat_en: ["o", "PLA plastic and aluminium", "no material row.", "up to 60 characters"],
    pow: ["o", "Rechargeable 3.7V battery, USB-C", "no power row.", "up to 80 characters; write \"None\" if it needs no power"],
    pow_en: ["o", "Rechargeable 3.7V battery, USB-C", "no power row.", "up to 80 characters"],
    box: ["o", "The robot, a charging cable, a quick guide", "no box-contents row.", "up to 150 characters"],
    box_en: ["o", "The robot, a charging cable, a quick guide", "no box-contents row.", "up to 150 characters"]
  } : {
    dim: ["o", "20", "يطلع مكانه شرطة.", "بالسنتيمتر، ورقم عشري واحد بالأكثر. قِس المنتج نفسه مو العلبة"],
    wt: ["o", "350", "الصفحة تطلع بدون وزن، وتكلفة الشحن تكون تقديرية.", "بالجرام (1.2 كجم = 1200)، ويساعد في حساب الشحن"],
    mat: ["o", "بلاستيك PLA وألمنيوم", "ما يطلع سطر الخامة.", "لين 60 حرف"],
    mat_en: ["o", "PLA plastic and aluminium", "ما يطلع سطر الخامة في الصفحة الإنجليزية.", "لين 60 حرف"],
    pow: ["o", "بطارية 3.7 فولت قابلة للشحن، منفذ USB-C", "ما يطلع سطر الطاقة.", "لين 80 حرف، واكتب «لا يحتاج» إذا ما يحتاج كهرباء"],
    pow_en: ["o", "Rechargeable 3.7V battery, USB-C", "ما يطلع سطر الطاقة في الصفحة الإنجليزية.", "لين 80 حرف"],
    box: ["o", "الروبوت، كيبل شحن، دليل استخدام", "ما يطلع سطر محتويات العلبة.", "لين 150 حرف"],
    box_en: ["o", "The robot, a charging cable, a quick guide", "ما يطلع سطر محتويات العلبة في الصفحة الإنجليزية.", "لين 150 حرف"]
  };
  Object.keys(H4).forEach(function (k) { HINT[k] = H4[k]; });
  // specifications: pick the details to show (size, weight, material, model, language…), each opens its own blanks
  var SPEC_TYPES = [
    { k: "dims", ar: "المقاسات", en: "Dimensions" },
    { k: "weight", ar: "الوزن", en: "Weight" },
    { k: "material", ar: "الخامة", en: "Material", exAr: "بلاستيك PLA وألمنيوم", exEn: "PLA plastic and aluminium" },
    { k: "color", ar: "اللون", en: "Color", exAr: "أسود مطفي", exEn: "Matte black" },
    { k: "model", ar: "الموديل", en: "Model", exAr: "الإصدار 2", exEn: "Version 2" },
    { k: "language", ar: "اللغة", en: "Language", exAr: "عربي وإنجليزي", exEn: "Arabic and English" },
    { k: "power", ar: "مصدر الطاقة", en: "Power", exAr: "بطارية 3.7 فولت قابلة للشحن، USB-C", exEn: "Rechargeable 3.7V battery, USB-C" },
    { k: "connect", ar: "الاتصال", en: "Connectivity", exAr: "واي فاي وبلوتوث", exEn: "Wi-Fi and Bluetooth" },
    { k: "age", ar: "العمر المناسب", en: "Suitable age", exAr: "من 8 سنوات", exEn: "8 years and up" },
    { k: "box", ar: "محتويات العلبة", en: "In the box", exAr: "الجهاز، كيبل شحن، دليل استخدام", exEn: "The device, a charging cable, a guide" },
    { k: "warranty", ar: "الضمان", en: "Warranty", exAr: "سنة ضد عيوب التصنيع", exEn: "One year against manufacturing defects" },
    { k: "custom", ar: "خاصية أخرى", en: "Other detail" }
  ];
  var ST = EN ? {
    title: "Product details (optional)", intro: "Pick the details you want to show. Each one opens its own blanks. Only what you add appears on the product page, as a neat table.",
    add: "+ ", remove: "Remove", l: "Length", w: "Width", h: "Height", cm: "cm", g: "grams", valAr: "Arabic", valEn: "English",
    labAr: "Name of the detail (Arabic)", labEn: "Name of the detail (English)",
    hDims: "In centimetres, measure the product itself, not the box. A side left empty shows as a dash.",
    hWeight: "In grams: 1200 = 1.2 kg. Helps calculate shipping.",
    hText: "Up to 80 characters. If English is empty, the English page shows the Arabic.",
    hCustom: "For anything not in the list, e.g. \"Processor\" → \"ESP32\". Up to 30 characters for the name, 80 for the value."
  } : {
    title: "تفاصيل المنتج (اختيارية)", intro: "اختر التفاصيل اللي تبي تبينها، وكل وحدة تفتح لك خاناتها تعبيها. اللي تضيفه بس يطلع في صفحة المنتج كجدول مرتب.",
    add: "+ ", remove: "حذف", l: "الطول", w: "العرض", h: "الارتفاع", cm: "سم", g: "جرام", valAr: "عربي", valEn: "إنجليزي",
    labAr: "اسم الخاصية (عربي)", labEn: "اسم الخاصية (إنجليزي)",
    hDims: "بالسنتيمتر، قِس المنتج نفسه مو العلبة. اللي تتركه فاضي يطلع مكانه شرطة.",
    hWeight: "بالجرام: 1200 = 1.2 كجم. يساعد في حساب الشحن.",
    hText: "لين 80 حرف. لو تركت الإنجليزي فاضي، الصفحة الإنجليزية تطلع العربي.",
    hCustom: "لأي شي مو في القائمة، مثل «المعالج» ← «ESP32». الاسم لين 30 حرف، والقيمة لين 80."
  };
  function specType(k) { return SPEC_TYPES.find(function (t) { return t.k === k; }) || SPEC_TYPES[SPEC_TYPES.length - 1]; }
  function specBuilder(rows) {
    var el = h('<fieldset class="acc-fieldset acc-specs"><legend>' + ST.title + '</legend><p class="acc-hint">' + ST.intro + "</p>" +
      '<div class="acc-chips acc-specchips">' + SPEC_TYPES.map(function (t) {
        return '<button type="button" data-k="' + t.k + '">' + ST.add + (EN ? t.en : t.ar) + "</button>";
      }).join("") + '</div><div class="acc-specrows"></div></fieldset>');
    var box = el.querySelector(".acc-specrows");
    function sync() {
      el.querySelectorAll(".acc-specchips button").forEach(function (b) {
        b.disabled = b.dataset.k !== "custom" && !!box.querySelector('[data-row="' + b.dataset.k + '"]');
      });
    }
    function inp(cls, v, extra) { return '<input class="' + cls + '" value="' + esc(v == null ? "" : v) + '"' + (extra || "") + ">"; }
    function addRow(r) {
      var t = specType(r.k), head = '<div class="acc-specrow__head"><b>' + (EN ? t.en : t.ar) + '</b><button type="button" class="acc-link acc-specrm">' + ST.remove + "</button></div>", body;
      if (r.k === "dims") {
        var num = function (c, v, lab) { return "<label>" + lab + " (" + ST.cm + ")" + inp(c, v, ' type="number" min="0" step="0.1" placeholder="…"') + "</label>"; };
        body = '<div class="acc-3">' + num("s-l", r.l, ST.l) + num("s-w", r.w, ST.w) + num("s-h", r.h, ST.h) + '</div><small class="acc-hint">' + ST.hDims + "</small>";
      } else if (r.k === "weight") {
        body = "<label>" + ST.g + inp("s-wt", r.wt, ' type="number" min="0" step="1" placeholder="…"') + '</label><small class="acc-hint">' + ST.hWeight + "</small>";
      } else if (r.k === "custom") {
        body = '<div class="acc-2"><label>' + ST.labAr + inp("s-lab-ar", r.lab_ar, ' maxlength="30" placeholder="…"') + "</label><label>" + ST.labEn + inp("s-lab-en", r.lab_en, ' maxlength="30" dir="ltr" placeholder="…"') + "</label></div>" +
          '<div class="acc-2"><label>' + ST.valAr + inp("s-ar", r.ar, ' maxlength="80" placeholder="…"') + "</label><label>" + ST.valEn + inp("s-en", r.en, ' maxlength="80" dir="ltr" placeholder="…"') + "</label></div>" +
          '<small class="acc-hint">' + ST.hCustom + "</small>";
      } else {
        body = '<div class="acc-2"><label>' + ST.valAr + inp("s-ar", r.ar, ' maxlength="80" placeholder="' + esc(t.exAr || "…") + '"') + "</label><label>" + ST.valEn +
          inp("s-en", r.en, ' maxlength="80" dir="ltr" placeholder="' + esc(t.exEn || "…") + '"') + '</label></div><small class="acc-hint">' + ST.hText + "</small>";
      }
      var row = h('<div class="acc-specrow" data-row="' + r.k + '">' + head + body + "</div>");
      row.querySelector(".acc-specrm").onclick = function () { row.remove(); sync(); };
      box.appendChild(row); sync();
      var first = row.querySelector("input"); if (first && !r.fromData) first.focus();
    }
    el.querySelectorAll(".acc-specchips button").forEach(function (b) { b.onclick = function () { addRow({ k: b.dataset.k }); }; });
    (rows || []).forEach(function (r) { addRow(Object.assign({ fromData: true }, r)); });
    function val(row, c) { var i = row.querySelector("." + c); return i ? i.value.trim() : ""; }
    return {
      el: el,
      read: function () {
        var out = [];
        box.querySelectorAll(".acc-specrow").forEach(function (row) {
          var k = row.dataset.row, r = { k: k };
          if (k === "dims") { r.l = val(row, "s-l"); r.w = val(row, "s-w"); r.h = val(row, "s-h"); if (!(r.l || r.w || r.h)) return; }
          else if (k === "weight") { r.wt = val(row, "s-wt"); if (!r.wt) return; }
          else { r.ar = val(row, "s-ar"); r.en = val(row, "s-en"); if (k === "custom") { r.lab_ar = val(row, "s-lab-ar"); r.lab_en = val(row, "s-lab-en"); if (!(r.lab_ar || r.lab_en)) return; } if (!(r.ar || r.en)) return; }
          out.push(r);
        });
        return out;
      }
    };
  }
  // the old fixed fields (sent before this builder existed) become builder rows
  function rowsFromDims(d) {
    if (!d) return [];
    var rows = [];
    if (d.l || d.w || d.h) rows.push({ k: "dims", l: d.l, w: d.w, h: d.h });
    if (d.wt) rows.push({ k: "weight", wt: d.wt });
    [["material", "mat"], ["power", "pow"], ["box", "box"]].forEach(function (x) { if (d[x[1] + "_ar"] || d[x[1] + "_en"]) rows.push({ k: x[0], ar: d[x[1] + "_ar"], en: d[x[1] + "_en"] }); });
    return rows;
  }
  function specsOut(rows) {
    var dash = function (v) { return v || "—"; };
    return rows.map(function (r) {
      var t = specType(r.k);
      if (r.k === "dims") { var d = dash(r.l) + " × " + dash(r.w) + " × " + dash(r.h); return { label_ar: "الأبعاد (طول × عرض × ارتفاع)", value_ar: d + " سم", label_en: "Dimensions (L × W × H)", value_en: d + " cm" }; }
      if (r.k === "weight") { var g = Number(r.wt), kg = g >= 1000, v = kg ? String(Math.round(g / 10) / 100) : String(g); return { label_ar: "الوزن", value_ar: v + (kg ? " كجم" : " جرام"), label_en: "Weight", value_en: v + (kg ? " kg" : " g") }; }
      var la = r.k === "custom" ? (r.lab_ar || r.lab_en) : t.ar, le = r.k === "custom" ? (r.lab_en || r.lab_ar) : t.en;
      return { label_ar: la, value_ar: r.ar || r.en, label_en: le, value_en: r.en || r.ar };
    });
  }
  // quick search across the portal
  T.find = EN ? "Search: partner, mobile, email, product, order number…" : "ابحث: شريك، جوال، إيميل، منتج، رقم طلب…";
  T.findOwn = EN ? "Search your products, orders and requests…" : "ابحث في منتجاتك وطلباتك…";
  T.findIn = EN ? "Found in:" : "موجود في:";
  T.findNone = EN ? "Nothing matches your search." : "ما فيه نتيجة لبحثك.";
  function pnorm(t) {
    return String(t == null ? "" : t).toLowerCase().replace(/[ً-ٰٟ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
      .replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); });
  }
  function phoneForms(v) {   // 0555…, 555…, 966555… all find the same mobile
    var d = pnorm(v).replace(/\D/g, ""); if (!d) return "";
    var core = d.replace(/^00966|^966|^0/, "");
    return [d, core, "0" + core, "966" + core].join(" ");
  }
  function qmatch(text, q) {
    var t = pnorm(text), words = pnorm(q).trim().replace(/^#/, "").split(/\s+/).filter(Boolean);
    return words.every(function (w) {
      if (t.indexOf(w) > -1) return true;
      var dw = w.replace(/\D/g, "").replace(/^00966|^966|^0/, "");
      return dw.length >= 4 && t.replace(/\D/g, " ").indexOf(dw) > -1;
    });
  }
  function searchBox(placeholder) {
    var el = h('<div class="acc-find"><input type="search" autocomplete="off" placeholder="' + esc(placeholder) + '" aria-label="' + esc(placeholder) +
      '"><div class="acc-find__hits" hidden></div></div>');
    return { el: el, input: el.querySelector("input"), hits: el.querySelector(".acc-find__hits") };
  }
  // ---- upload boxes, confirmations, sections, partner file, editing published products
  var T5 = EN ? {
    addImgs: "Tap here to add photos", addFiles: "Tap here to add files", addLogo: "Tap here to add the logo", addAvatar: "Tap here to add your picture",
    dropSub: "or drag and drop them here", removeFile: "Remove", collection: "Section",
    cols: { systems: "Complete tech systems", inventors: "Inventors' innovations", students: "Educational projects for students and schools", creators: "Celebrity & creator editions", artists: "Rare art pieces by artists", digital: "Software, apps & games for sale", infa: "Lab products" },
    handle: "Public account name (optional)",
    stepWhat: "1. What is it?", stepPics: "2. Photos", stepMake: "3. Who makes it, and how long", stepPrice: "4. Your price", stepIp: "5. Ownership and offers (optional)",
    moreT: "More details (optional): English, story, features, specifications, video, design files", salePrice: "The customer pays",
    noEdit: "Published products can't be changed from here. To change one, tell INFA and they will update it for you.", askEdit: "Ask INFA on WhatsApp",
    thTitle: "My store's look", thGuide: "Choose the colours of your product pages: a ready look or your own colours. Customers see the change as soon as you save.",
    thDefault: "The site's look", thBg: "Background colour", thAccent: "Accent colour (buttons and prices)", thPhoto: "Background photo", thNoPhoto: "Remove the photo",
    thPreview: "Preview of your store", thSave: "Save the look", thOpen: "Open my store", thSaved: "Saved. Customers see the new look now.", thUploading: "Uploading the photo…",
    thTooBig: "The photo is too large (2 MB at most).",
    copyLink: "Copy my product link", shareIt: "Share", linkCopied: "Link copied. Share it anywhere; visits from it count as yours.",
    withdraw: "Delete my listing", withdrawQ: "Delete the listing «%s» from the store? It disappears right away and you can't bring it back yourself; to restore it, contact INFA.",
    withdrawn: "Your listing was removed from the store. It disappears within about a minute.", addedOn: "Added on",
    editPub: "Edit a published product", choose: "Choose a product…", open: "Open for editing", saveLive: "Save and publish the changes", newImgs: "Add new photos",
    editGuide: "You can change anything, including photos: tick a photo to remove it, add new ones, then save. The partner can't edit after publishing.",
    back: "Back", yes: "Yes, I'm sure", no: "Cancel",
    qSuspend: "Pause «%s»? All their products disappear from the store and they can't update orders until you reactivate them.",
    qActivate: "Reactivate «%s»? Their products come back to the store.",
    qReset: "Create a password reset link for «%s»? Send it only once you're sure it's really them.",
    qEdit: "Save the new details for «%s»? An email change takes effect at once and they will sign in with it.",
    qDelete: "Delete «%s» for good? Their account and files are deleted and their products are hidden. This can't be undone.",
    qBan: "Also ban their email and mobile from signing up again",
    qUnban: "Remove the ban on «%s»? They will be able to sign up again.",
    qPaid: "Confirm you actually transferred %s to the partner?", qStatus: "Change order #%s to «%s»?",
    qApprove: "Publish «%s» in the store now?", qReject: "Reject «%s»? The partner will see your note.", qChanges: "Send «%s» back to the partner for changes?",
    qDone: "Close this request without sending anything?", qSaveLive: "Save your changes to «%s» and publish them now?",
    delProduct: "Delete product", qDelProduct: "Delete «%s» for good? Its store page and photos are removed from the site within a minute. Past orders stay in the records. This can't be undone.", deletedProduct: "Deleted. It leaves the store within a minute.", deletedKept: "Deleted from the store. It has past orders, so it stays (paused) in the records.", madeA: { partner: "The partner makes it", infa: "INFA makes it", stock: "From INFA stock" }, pfile: "Partner file", pDue: "Due to the partner", pPaid: "Paid to the partner", pData: "Details", pProducts: "Products", pRequests: "Requests sent", pOrders: "Orders and payouts", pLog: "Activity log (newest first)",
    joined: "Joined", ev: { joined: "Created the account", req: "Sent a request", decided: "Request decided", product: "Product added", order: "Order recorded", paid: "Payout transferred", help: "Asked for password help" }
  } : {
    addImgs: "اضغط هنا وأضف الصور", addFiles: "اضغط هنا وأضف الملفات", addLogo: "اضغط هنا وأضف الشعار", addAvatar: "اضغط هنا وأضف صورتك",
    dropSub: "أو اسحبها وأفلتها هنا", removeFile: "شيل", collection: "القسم",
    cols: { systems: "أنظمة تقنية متكاملة", inventors: "ابتكارات مبتكرين", students: "مشاريع تعليمية للطلاب والمدارس", creators: "إصدارات المشاهير والمؤثرين", artists: "منتجات فنية نادرة لفنانين", digital: "برامج وتطبيقات وألعاب للبيع", infa: "منتجات المعمل" },
    handle: "اسم الحساب الظاهر للعملاء (اختياري)",
    stepWhat: "١. وش المنتج؟", stepPics: "٢. الصور", stepMake: "٣. مين يصنعه وكم ياخذ وقت", stepPrice: "٤. سعرك", stepIp: "٥. الملكية والعروض (اختياري)",
    moreT: "تفاصيل إضافية (اختيارية): إنجليزي، قصة، مميزات، مواصفات، فيديو، ملفات تصميم", salePrice: "العميل يدفع",
    noEdit: "المنتجات المنشورة ما تتعدّل من هنا. إذا تبي تعدّل منتج منشور، بلّغ المعمل ويعدّله لك.", askEdit: "اطلب التعديل على الواتساب",
    thTitle: "مظهر متجري", thGuide: "اختر ألوان صفحات منتجاتك: شكل جاهز أو ألوان من اختيارك. يتغير على طول بعد ما تحفظ.",
    thDefault: "شكل الموقع", thBg: "لون الخلفية", thAccent: "اللون المميز (الأزرار والأسعار)", thPhoto: "صورة خلفية", thNoPhoto: "شيل الصورة",
    thPreview: "معاينة متجرك", thSave: "احفظ المظهر", thOpen: "افتح متجري", thSaved: "انحفظ. الزبائن يشوفون الشكل الجديد الحين.", thUploading: "جاري رفع الصورة…",
    thTooBig: "الصورة كبيرة (الحد 2 ميجا).",
    copyLink: "انسخ رابط منتجي", shareIt: "شارك", linkCopied: "تم نسخ الرابط. شاركه وين ما تبي، والزيارات منه تنحسب لك.",
    withdraw: "حذف إعلاني", withdrawQ: "تحذف إعلان «%s» من المتجر؟ بيختفي على طول، وما تقدر ترجعه بنفسك. لإعادته تواصل مع المعمل.",
    withdrawn: "انحذف إعلانك من المتجر، ويختفي خلال دقيقة تقريباً.", addedOn: "أُضيف في",
    editPub: "تعديل منتج منشور", choose: "اختر منتج…", open: "افتح للتعديل", saveLive: "احفظ التعديل وانشره", newImgs: "أضف صور جديدة",
    editGuide: "تقدر تعدّل كل شي حتى الصور: علّم على الصورة اللي تبي تشيلها، وأضف صور جديدة، واحفظ. الشريك ما يقدر يعدّل بعد النشر.",
    back: "رجوع", yes: "إيه، متأكد", no: "إلغاء",
    qSuspend: "توقف «%s»؟ بتختفي كل منتجاته من المتجر، وما يقدر يحدّث الطلبات لين تعيد تفعيله.",
    qActivate: "تعيد تفعيل «%s»؟ بترجع منتجاته للمتجر.",
    qReset: "تنشئ رابط استعادة كلمة سر لـ«%s»؟ أرسله بس بعد ما تتأكد إنه هو نفسه.",
    qEdit: "تحفظ بيانات «%s» الجديدة؟ تغيير الإيميل يصير فوري، وبيدخل فيه بعدها.",
    qDelete: "تحذف «%s» نهائياً؟ ينحذف حسابه وملفاته وتختفي منتجاته، وما يتراجع عنه.",
    qBan: "واحظر إيميله وجواله من التسجيل مرة ثانية",
    qUnban: "ترفع الحظر عن «%s»؟ بيقدر يسجّل من جديد.",
    qPaid: "تأكد إنك حوّلت للشريك مبلغ %s فعلاً؟", qStatus: "تغيّر حالة الطلب #%s إلى «%s»؟",
    qApprove: "تنشر «%s» في المتجر الحين؟", qReject: "ترفض «%s»؟ الشريك بيشوف ملاحظتك.", qChanges: "ترجّع «%s» للشريك يعدّله؟",
    qDone: "تقفل الطلب بدون ما ترسل شي؟", qSaveLive: "تحفظ تعديلاتك على «%s» وتنشرها في المتجر الحين؟",
    delProduct: "احذف المنتج", qDelProduct: "تحذف «%s» نهائياً؟ تنشال صفحته وصوره من الموقع خلال دقيقة، والطلبات القديمة تبقى في السجل. ما تقدر ترجعه.", deletedProduct: "انحذف، ويختفي من المتجر خلال دقيقة.", deletedKept: "انحذف من المتجر. وله طلبات قديمة، فيبقى (موقوف) في السجل.", madeA: { partner: "الشريك يصنعه", infa: "المعمل يصنعه", stock: "من مخزون المعمل" }, pfile: "ملف الشريك", pDue: "مستحق للشريك", pPaid: "انحوّل للشريك", pData: "البيانات", pProducts: "المنتجات", pRequests: "الطلبات المرسلة", pOrders: "الطلبات والمستحقات", pLog: "سجل العمليات (الأحدث أول)",
    joined: "سجّل في", ev: { joined: "أنشأ الحساب", req: "أرسل طلب", decided: "انحسم طلب", product: "انضاف منتج", order: "انسجّل طلب شراء", paid: "انحوّل مستحق", help: "طلب استعادة كلمة السر" }
  };
  Object.keys(T5).forEach(function (k) { T[k] = T5[k]; });
  HINT.handle = EN ? ["o", "@yourname", "it is for INFA only and never shown to visitors.", "for INFA only, never shown to visitors; up to 30 characters"]
                   : ["o", "@yourname", "خاص بالمعمل وما يطلع للزوار.", "خاص بالمعمل، ما يطلع للزوار، لين 30 حرف"];
  HINT.collection = EN ? ["r", "", "", "where customers find it in the store"] : ["r", "", "", "المكان اللي يلقاه فيه العميل في المتجر"];
  function fmt(t) { var a = [].slice.call(arguments, 1), i = 0; return String(t).replace(/%s/g, function () { return a[i++]; }); }
  function colSelect(val, withInfa) {
    var keys = ["inventors", "students", "digital", "systems"];
    return select("collection", keys.map(function (k) { return [k, T.cols[k]]; }), val || "inventors");
  }
  // a confirmation window for anything that matters (and a box to tick when there's an extra choice)
  function ask(text, opt) {
    opt = opt || {};
    return new Promise(function (resolve) {
      var m = h('<div class="acc-modal" role="dialog" aria-modal="true"><div class="acc-modal__box' + (opt.danger ? " is-danger" : "") + '"><p></p>' +
        (opt.check ? '<label class="acc-check"><input type="checkbox"' + (opt.checked ? " checked" : "") + "> " + esc(opt.check) + "</label>" : "") +
        '<div class="acc-actions"><button type="button" class="infa-btn ' + (opt.danger ? "acc-btn-danger" : "infa-btn--amber") + '" data-ok>' + (opt.ok || T.yes) + "</button>" +
        '<button type="button" class="infa-btn infa-btn--ghost" data-no>' + T.no + "</button></div></div></div>");
      m.querySelector("p").textContent = text;
      function close(v) { m.remove(); document.removeEventListener("keydown", key); resolve(v); }
      function key(e) { if (e.key === "Escape") close(false); }
      m.querySelector("[data-ok]").onclick = function () { var c = m.querySelector(".acc-check input"); close(opt.check ? { ok: true, check: !!(c && c.checked) } : true); };
      m.querySelector("[data-no]").onclick = function () { close(false); };
      m.addEventListener("click", function (e) { if (e.target === m) close(false); });
      document.addEventListener("keydown", key);
      (document.querySelector(".infa") || document.body).appendChild(m); m.querySelector("[data-no]").focus();
    });
  }
  var catP = null;
  function cat() { return catP || (catP = fetch("/store/catalog.json", { cache: "no-store" }).then(function (r) { return r.json(); }).catch(function () { catP = null; return []; })); }
  // under the payout field: how the sale price splits between the partner and INFA
  function splitLine(form, priceOf) {
    var p = h('<p class="acc-split" aria-live="polite"></p>'), box = form.payout_per_unit.closest("label") || form.payout_per_unit.parentNode;
    box.appendChild(p);
    function upd() {
      Promise.resolve(priceOf()).then(function (price) {
        price = Number(price || 0); var part = Number(form.payout_per_unit.value || 0);
        if (!price) { p.textContent = T.splitNoPrice; p.classList.remove("is-bad"); return; }
        p.textContent = fmt(T.splitP, money(price), money(part), money(price - part)) + (part > price ? " — " + T.splitOver : "");
        p.classList.toggle("is-bad", part > price);
      });
    }
    form.addEventListener("input", upd); form.addEventListener("change", upd); upd();
  }
  // making time as a range: presets (1–3 days, 9–20 days, 3–5 months…) or your own; lead_days keeps the longest time in days for order dates
  var LEAD_UNITS = { day: 1, week: 7, month: 30 };
  var LEAD_PRESETS = [[1, 3, "day"], [3, 5, "day"], [5, 7, "day"], [7, 14, "day"], [9, 20, "day"], [2, 4, "week"], [1, 2, "month"], [3, 5, "month"]];
  function leadWord(n, u) {
    var W = EN ? { day: ["day", "days"], week: ["week", "weeks"], month: ["month", "months"] }[u]
               : { day: ["يوم", "يومين", "أيام"], week: ["أسبوع", "أسبوعين", "أسابيع"], month: ["شهر", "شهرين", "أشهر"] }[u];
    if (EN) return n === 1 ? W[0] : W[1];
    return n === 1 ? W[0] : n === 2 ? W[1] : n <= 10 ? W[2] : W[0];
  }
  function leadText(a, b, u) {
    a = Number(a) || 0; b = Number(b) || a; u = LEAD_UNITS[u] ? u : "day";
    if (!b) return "";
    if (EN) return (a && a !== b ? a + "–" + b : b) + " " + leadWord(b, u);
    if (!a || a === b) return b === 1 || b === 2 ? leadWord(b, u) : b + " " + leadWord(b, u);
    if (a === 1 && b === 2) return T.leadFrom + " " + leadWord(1, u) + " " + T.leadTo + " " + leadWord(2, u);
    return T.leadFrom + " " + a + " " + T.leadTo + " " + b + " " + leadWord(b, u);
  }
  function leadPicker(v) {
    v = v || {};
    var a = Number(v.lead_min) || 0, b = Number(v.lead_max) || Number(v.lead_days) || 0, u = LEAD_UNITS[v.lead_unit] ? v.lead_unit : "day";
    if (!v.lead_max && b && !v.lead_unit) { a = b; u = "day"; }
    var key = b ? a + "-" + b + "-" + u : "";
    var known = LEAD_PRESETS.some(function (p) { return p.join("-") === key; });
    var opts = [["", T.choose]].concat(LEAD_PRESETS.map(function (p) { return [p.join("-"), leadText(p[0], p[1], p[2])]; })).concat([["custom", T.leadCustom]]);
    var el = h('<div class="acc-lead">' + select("lead_pick", opts, known ? key : (b ? "custom" : "")) +
      '<div class="acc-lead__own"' + (known || !b ? " hidden" : "") + '><span>' + T.leadFrom + '</span><input name="lead_min" type="number" min="0" max="365" value="' + (a || "") + '">' +
      "<span>" + T.leadTo + '</span><input name="lead_max" type="number" min="1" max="365" value="' + (b || "") + '">' +
      select("lead_unit", [["day", T.leadU.day], ["week", T.leadU.week], ["month", T.leadU.month]], u) + "</div>" +
      '<input type="hidden" name="lead_days" value="' + (b ? b * LEAD_UNITS[u] : "") + '"></div>');
    var pick = el.querySelector("[name=lead_pick]"), own = el.querySelector(".acc-lead__own");
    var mn = el.querySelector("[name=lead_min]"), mx = el.querySelector("[name=lead_max]"), un = el.querySelector("[name=lead_unit]"), days = el.querySelector("[name=lead_days]");
    function sync() {
      if (pick.value && pick.value !== "custom") { var p = pick.value.split("-"); mn.value = p[0]; mx.value = p[1]; un.value = p[2]; }
      own.hidden = pick.value !== "custom";
      var hi = Math.max(Number(mn.value) || 0, Number(mx.value) || 0);
      if (Number(mn.value) > Number(mx.value) && mx.value) { var t = mn.value; mn.value = mx.value; mx.value = t; }
      days.value = hi ? hi * LEAD_UNITS[un.value] : "";
    }
    pick.onchange = sync; mn.oninput = sync; mx.oninput = sync; un.onchange = sync;
    return el;
  }
  function leadOut(f, o) {   // copy the making time from a form into a payload
    if (!f.lead_days || !f.lead_days.value) return o;
    o.lead_days = parseInt(f.lead_days.value, 10); o.lead_max = parseInt(f.lead_max.value, 10) || 0;
    o.lead_min = parseInt(f.lead_min.value, 10) || o.lead_max; o.lead_unit = f.lead_unit.value;
    return o;
  }
  // a big box with a + to pick files; previews, remove, add more, drag and drop
  function dropzone(name, accept, multiple, label) {
    return '<div class="acc-drop" data-drop="' + name + '"><input type="file" name="' + name + '"' + (accept ? ' accept="' + accept + '"' : "") + (multiple ? " multiple" : "") +
      '><span class="acc-drop__plus" aria-hidden="true">+</span><span class="acc-drop__t">' + label + '</span><small class="acc-drop__s">' + T.dropSub + '</small><div class="acc-drop__prev"></div></div>';
  }
  function wireDrops(form) {
    form.querySelectorAll(".acc-drop").forEach(function (box) {
      var inp = box.querySelector("input"), prev = box.querySelector(".acc-drop__prev"), kept = [];
      function set(list) {
        kept = list; var dt = new DataTransfer(); kept.forEach(function (f) { dt.items.add(f); }); inp.files = dt.files;
        prev.innerHTML = ""; box.classList.toggle("has-files", kept.length > 0);
        kept.forEach(function (f, i) {
          var isImg = /^image\//.test(f.type), url = isImg ? URL.createObjectURL(f) : "";
          var it = h('<span class="acc-drop__it">' + (isImg ? '<img src="' + url + '" alt="">' : '<span class="acc-drop__fn">' + esc(f.name) + "</span>") +
            '<button type="button" aria-label="' + T.removeFile + '">×</button></span>');
          it.querySelector("button").addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); set(kept.filter(function (_, j) { return j !== i; })); });
          prev.appendChild(it);
        });
      }
      inp.addEventListener("change", function () { var add = [].slice.call(inp.files || []); set(inp.multiple ? kept.concat(add.filter(function (f) { return kept.indexOf(f) < 0; })) : add.slice(0, 1)); });
      ["dragenter", "dragover"].forEach(function (ev) { box.addEventListener(ev, function (e) { e.preventDefault(); box.classList.add("is-over"); }); });
      ["dragleave", "drop"].forEach(function (ev) { box.addEventListener(ev, function (e) { e.preventDefault(); box.classList.remove("is-over"); }); });
      box.addEventListener("drop", function (e) { var add = [].slice.call(e.dataTransfer.files || []); if (inp.accept && /image/.test(inp.accept)) add = add.filter(function (f) { return /^image\//.test(f.type); }); set(inp.multiple ? kept.concat(add) : add.slice(0, 1)); });
    });
  }
  function guide(key) { return '<p class="acc-guide">' + GUIDE[key] + "</p>"; }
  function hint(key) {
    var x = HINT[key]; if (!x) return "";
    var short = x[1] ? REQ.ex + " " + esc(x[1]) : esc(x[3] || "");
    var rows = [];
    if (x[3] && x[1]) rows.push("<li><b>" + REQ.len + "</b> " + esc(x[3]) + "</li>");
    if (x[2]) rows.push("<li><b>" + REQ.empty + "</b> " + esc(x[2]) + "</li>");
    if (x[4]) rows.push("<li><b>" + REQ.tip + "</b> " + esc(x[4]) + "</li>");
    return '<span class="acc-hint"><span class="acc-hint__s"><b class="' + (x[0] === "r" ? "is-req" : "is-opt") + '">' + REQ[x[0]] + "</b>" +
      (short ? " " + short : "") + "</span>" +
      (rows.length ? '<details class="acc-more"><summary>' + REQ.more + "</summary><ul>" + rows.join("") + "</ul></details>" : "") + "</span>";
  }
  var SOCIALS = [["instagram", "Instagram"], ["x", "X"], ["tiktok", "TikTok"], ["snapchat", "Snapchat"], ["linkedin", "LinkedIn"], ["website", EN ? "Website" : "الموقع"]];

  var BUYER = /[?&]buyer=1/.test(location.search), JOIN = /[?&]join=1/.test(location.search);
  var root = document.getElementById("acc");
  if (root) root.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("a[data-agree]"); if (a) { e.preventDefault(); showAgreement(); } });
  var cfg = window.INFA_SB || {};
  if (!root) return;
  if (!cfg.url || !cfg.key || !window.supabase) { root.innerHTML = '<p class="acc-msg">' + T.notReady + "</p>"; return; }
  var sb = window.supabase.createClient(cfg.url, cfg.key);
  var me = null, profile = null, recovering = false;

  // ---------------------------------------------------------------- helpers
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function h(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }
  function msg(el, text, bad) { el.textContent = text; el.className = "acc-note" + (bad ? " is-bad" : " is-ok"); el.hidden = false; }
  // partner text: no adverts for other selling platforms or stores, and no contact details (all contact goes through INFA)
  var AD = /(amazon|amzn|noon\.com|salla\.(sa|com)|zid\.(sa|store)|etsy|shein|aliexpress|temu|ebay|haraj|opensooq|shopify|trendyol|namshi|\.store\b|\.shop\b|أمازون|امازون|علي ?اكسبريس|إيباي|ايباي|حراج|السوق المفتوح|شي ?ان|تيمو|نمشي|ترينديول|متجري|متجرنا|اطلبه من|اطلبها من|اطلبوه من|متوفر في متجر|موجود في متجر|بسعر أقل في|ارخص في)/i;
  var CONTACT = /((\+|00)?9665[0-9٠-٩]{8}|0?5[0-9٠-٩][\s-]?[0-9٠-٩]{3}[\s-]?[0-9٠-٩]{4}|[0-9٠-٩]{8,}|[\w.+-]+@[\w-]+\.[a-z]{2,}|https?:\/\/|www\.|\b[\w-]+\.(com|net|org|sa|io|me|ly|link)\b|(^|\s)@[A-Za-z0-9_.]{3,}|wa\.me|whats ?app|واتس|وتساب|سناب|snapchat|انستا|إنستا|instagram|تيك ?توك|tiktok|تلقرام|تيليجرام|telegram|تويتر|twitter|كلمني|راسلني|تواصل معي|تواصلوا معي)/i;
  function hasContact(form) { return [].some.call(form.querySelectorAll("input:not([type=file]):not([type=hidden]):not([type=url]),textarea"), function (x) { return !/^(s_|handle$|slug$|ip_no$|phone$|email$)/.test(x.name) && (CONTACT.test(x.value) || CONTACT.test(normDigits(x.value))); }); }
  function normDigits(v) { return String(v || "").replace(/[\u0660-\u0669]/g, function (c) { return c.charCodeAt(0) - 0x660; }).replace(/[\u06F0-\u06F9]/g, function (c) { return c.charCodeAt(0) - 0x6F0; }); }
  function contactWarn() { return '<div class="acc-warn" role="note"><b>' + T.contactWarnH + "</b> " + T.contactWarn + "</div>"; }
  function hasAd(form) { return [].some.call(form.querySelectorAll("input:not([type=file]):not([type=hidden]),textarea"), function (x) { return x.type !== "url" && AD.test(x.value); }); }
  function lines(s) { return String(s || "").split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function fail(e) {
    var m = (e && (e.message || e.error_description || e.error)) || String(e);
    if (/INFA_BANNED|Database error saving new user/i.test(m)) return T.banned;
    return T.error + " " + m;
  }
  function field(label, html, key) { return "<label>" + label + html + (key ? hint(key) : "") + "</label>"; }
  function input(name, val, extra) { return '<input name="' + name + '" value="' + esc(val == null ? "" : val) + '"' + (extra || "") + ">"; }
  function area(name, val, extra) { extra = extra || ""; return '<textarea name="' + name + '"' + (/rows=/.test(extra) ? "" : ' rows="2"') + extra + ">" + esc(val || "") + "</textarea>"; }
  // ownership types and offers (sell the IP, license, find a partner, find a factory); software: once / subscription
  function ipOpts() { return [["", T.ipNone], ["patent", T.ipPatent], ["pending", T.ipPending], ["design", T.ipDesign], ["copyright", T.ipCopy]]; }
  function saleOpts() { return [["once", T.sale.once], ["month", T.sale.month], ["year", T.sale.year]]; }
  var DEALS = ["sell_ip", "license", "partner", "factory"];
  function dealsBox(on) {
    return '<fieldset class="acc-fieldset acc-deals"><legend>' + T.dealsT + "</legend>" + hint("deals") +
      DEALS.map(function (k) { return '<label class="acc-terms"><input type="checkbox" name="d_' + k + '"' + (on.indexOf(k) >= 0 ? " checked" : "") + "><span>" + T.deal[k] + "</span></label>"; }).join("") + "</fieldset>";
  }
  function dealsRead(f) { return DEALS.filter(function (k) { return f["d_" + k] && f["d_" + k].checked; }); }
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
  // date and time in Riyadh, Gregorian, western digits: «19 ديسمبر 2026، 11:05 م»
  function dtime(v) { return v ? new Date(v).toLocaleString(EN ? "en-GB" : "ar-SA-u-ca-gregory-nu-latn", { timeZone: "Asia/Riyadh", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }) : "—"; }
  function ago(v) {
    if (!v) return T.never;
    var m = Math.max(0, Math.round((Date.now() - new Date(v)) / 60000));
    if (m < 3) return T.online;
    if (EN) return m < 60 ? fmt(T.agoM, m) : m < 1440 ? fmt(T.agoH, Math.round(m / 60)) : m < 10080 ? fmt(T.agoD, Math.round(m / 1440)) : dtime(v);
    function ar(n, one, two, few, many) { return "قبل " + (n === 1 ? one : n === 2 ? two : n + " " + (n <= 10 ? few : many)); }
    return m < 60 ? ar(m, "دقيقة", "دقيقتين", "دقايق", "دقيقة") : m < 1440 ? ar(Math.round(m / 60), "ساعة", "ساعتين", "ساعات", "ساعة")
      : m < 10080 ? ar(Math.round(m / 1440), "يوم", "يومين", "أيام", "يوم") : dtime(v);
  }
  function lastSeen(st) { if (!st) return null; return [st.last_seen, st.last_visit, st.last_sign_in].filter(Boolean).sort().pop() || null; }
  function isOnline(st) { var t = lastSeen(st); return !!t && Date.now() - new Date(t) < 3 * 60000; }
  // a Saudi mobile in one shape: Arabic digits to 0-9, no spaces or signs, +966 / 00966 / 966 to 0
  function normPhone(v) {
    var d = String(v || "").replace(/[\u0660-\u0669]/g, function (c) { return c.charCodeAt(0) - 0x660; }).replace(/[\u06F0-\u06F9]/g, function (c) { return c.charCodeAt(0) - 0x6F0; }).replace(/\D/g, "");
    if (/^00966/.test(d)) d = "0" + d.slice(5); else if (/^966/.test(d)) d = "0" + d.slice(3);
    if (/^5\d{8}$/.test(d)) d = "0" + d;
    return d;
  }
  function phoneOk(v) { return /^05\d{8}$/.test(v); }
  var TYPO = { "jmail.com": "gmail.com", "gmial.com": "gmail.com", "gamil.com": "gmail.com", "gmai.com": "gmail.com", "gmal.com": "gmail.com", "gnail.com": "gmail.com", "gmail.co": "gmail.com",
    "gmail.con": "gmail.com", "gmail.cm": "gmail.com", "gmaill.com": "gmail.com", "hotmial.com": "hotmail.com", "hotmal.com": "hotmail.com", "hotmail.co": "hotmail.com", "outlok.com": "outlook.com",
    "outlook.co": "outlook.com", "yaho.com": "yahoo.com", "yahoo.co": "yahoo.com", "icloud.co": "icloud.com", "iclod.com": "icloud.com" };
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
  // photos: at most 1600 px (logos and avatars 600 px) and re-saved as WebP, so the site stays fast
  function shrink(file, folder) {
    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || !window.createImageBitmap) return Promise.resolve(file);
    var max = folder === "images" ? 1600 : folder === "proof" ? 2400 : 600;   // a certificate must stay readable
    return createImageBitmap(file).then(function (bmp) {
      var k = Math.min(1, max / Math.max(bmp.width, bmp.height));
      if (k === 1 && file.size < 350000) return file;
      var cv = document.createElement("canvas"); cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
      cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height);
      function enc(type, q) { return new Promise(function (res) { cv.toBlob(res, type, q); }); }
      return enc("image/webp", 0.85).then(function (b) {
        if (b && b.type === "image/webp") return b;
        return enc(file.type === "image/png" ? "image/png" : "image/jpeg", 0.85);   // browsers without WebP saving
      }).then(function (b) {
        if (!b || (k === 1 && b.size >= file.size)) return file;
        var ext = b.type === "image/webp" ? "webp" : b.type === "image/png" ? "png" : "jpg";
        return new File([b], file.name.replace(/\.[^.]+$/, "") + "." + ext, { type: b.type });
      });
    }).catch(function () { return file; });
  }
  function upload(files, bucket, folder) {
    var out = [], chain = Promise.resolve();
    Array.prototype.forEach.call(files || [], function (file0) {
      chain = chain.then(function () { return shrink(file0, folder); }).then(function (file) {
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
      '<button type="button" class="acc-link acc-forgot">' + T.forgotQ + "</button>" +
      '<div class="acc-help" hidden><p class="acc-sub" style="margin:0">' + T.forgotHow + "</p>" +
      '<button type="button" class="infa-btn infa-btn--ghost" data-h="email">' + T.byEmail + "</button>" +
      '<a class="infa-btn infa-btn--ghost" data-h="wa" target="_blank" rel="noopener" href="#">' + T.byWa + "</a></div></form>" +
      '<form class="acc-form" data-f="up" hidden>' +
      '<fieldset class="acc-fieldset acc-kind"><legend>' + T.kindQ + '</legend><label class="acc-terms"><input type="radio" name="kind" value="customer"' + (BUYER ? " checked" : "") + "><span>" + T.kindBuyer + "</span></label>" +
      '<label class="acc-terms"><input type="radio" name="kind" value="partner"' + (BUYER ? "" : " checked") + "><span>" + T.kindPartner + "</span></label></fieldset>" +
      field(T.name, '<input name="full_name" required maxlength="80">', "full_name") +
      field(T.phone, '<input name="phone" type="tel" inputmode="tel" dir="ltr" required maxlength="24" autocomplete="tel">', "phone") + field(T.email, '<input name="email" type="email" required autocomplete="email">', "email") +
      field(T.password, '<input name="password" type="password" required minlength="8" autocomplete="new-password">', "password") +
      '<p class="acc-sub acc-terms-buyer" style="margin:0">' + (EN ? 'By creating an account you agree to the <a class="acc-link" style="margin:0" target="_blank" href="/en/policies/terms/">terms of use</a> and the <a class="acc-link" style="margin:0" target="_blank" href="/en/policies/privacy/">privacy policy</a>.'
        : 'بإنشاء الحساب أنت توافق على <a class="acc-link" style="margin:0" target="_blank" href="/policies/terms/">شروط الاستخدام</a> و<a class="acc-link" style="margin:0" target="_blank" href="/policies/privacy/">سياسة الخصوصية</a>.') + "</p>" +
      '<p class="acc-sub acc-terms-partner" style="margin:0">' + (EN ? 'By creating an account you agree to the <a class="acc-link" style="margin:0" target="_blank" href="/en/policies/terms/">terms of use</a> and the <a class="acc-link" style="margin:0" target="_blank" href="/en/policies/privacy/">privacy policy</a>. The full partnership agreement opens inside your account, and you accept it before your first product.'
        : 'بإنشاء الحساب أنت توافق على <a class="acc-link" style="margin:0" target="_blank" href="/policies/terms/">شروط الاستخدام</a> و<a class="acc-link" style="margin:0" target="_blank" href="/policies/privacy/">سياسة الخصوصية</a>. واتفاقية الشراكة كاملة تطلع لك داخل حسابك، وتوافق عليها قبل أول منتج.') + "</p>" +
      '<button class="infa-btn infa-btn--amber" type="submit">' + T.register + '</button><p class="acc-note" hidden></p></form></div>');
    root.appendChild(box);
    // the partner guide, before signing up: the steps with pictures, so a new partner knows what to expect
    if (!BUYER) root.insertBefore(h('<div class="acc-card acc-guide"><div><b>' + T.guideH + "</b><p>" + T.guideP + '</p></div>' +
      '<a class="infa-btn infa-btn--ghost" href="/guides/infa-partner-guide.pdf" download="INFA-partner-guide.pdf" target="_blank" rel="noopener">' + T.guideBtn + "</a></div>"), box);
    box.querySelectorAll(".acc-tabs button").forEach(function (b) {
      b.onclick = function () {
        box.querySelectorAll(".acc-tabs button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        box.querySelector('[data-f="in"]').hidden = b.dataset.t !== "in";
        box.querySelector('[data-f="up"]').hidden = b.dataset.t !== "up";
      };
    });
    if (JOIN) box.querySelector('[data-t="up"]').click();
    var fup = box.querySelector('[data-f="up"]');
    function kindSync() { var b = fup.kind.value === "customer"; fup.querySelector(".acc-terms-buyer").hidden = !b; fup.querySelector(".acc-terms-partner").hidden = b; fup.phone.required = !b; }
    [].forEach.call(fup.kind, function (r) { r.onchange = kindSync; }); kindSync();
    var fin = box.querySelector('[data-f="in"]'), help = box.querySelector(".acc-help"), waBtn = help.querySelector('[data-h="wa"]');
    box.querySelector(".acc-forgot").onclick = function () { help.hidden = !help.hidden; };
    help.querySelector('[data-h="email"]').onclick = function () {
      var n = fin.querySelector(".acc-note"), em = fin.email.value.trim();
      if (!em) { fin.email.focus(); return msg(n, T.needEmail, true); }
      sb.rpc("request_password_help", { p_email: em, p_method: "email" });
      sb.auth.resetPasswordForEmail(em, { redirectTo: location.origin + location.pathname }).then(function (r) {
        msg(n, r.error ? T.emailFail : T.emailSent, !!r.error);
      });
    };
    waBtn.addEventListener("click", function () { var em = fin.email.value.trim(); if (em) sb.rpc("request_password_help", { p_email: em, p_method: "whatsapp" }); });
    function forgotHref() {
      waBtn.href = waLink(WA, [EN ? "【Account recovery】" : "【استعادة حساب】",
        EN ? "Hello, I forgot the password of my partner portal account." : "السلام عليكم، نسيت كلمة السر لحسابي في بوابة الشركاء.",
        (EN ? "*Email:* " : "*الإيميل:* ") + (fin.email.value.trim() || "—")]);
    }
    fin.email.addEventListener("input", forgotHref); forgotHref();
    fin.onsubmit = function (e) {
      e.preventDefault(); var n = fin.querySelector(".acc-note"), sbtn = fin.querySelector('button[type="submit"]');
      if (sbtn.disabled) return; sbtn.disabled = true;
      sb.auth.signInWithPassword({ email: fin.email.value.trim(), password: fin.password.value }).then(function (r) {
        sbtn.disabled = false;
        if (r.error && /not confirmed/i.test(r.error.message)) {
          msg(n, T.notConfirmed, true);
          var rb = h('<button type="button" class="infa-btn infa-btn--ghost">' + T.resend + "</button>");
          rb.onclick = function () {
            rb.disabled = true;
            sb.auth.resend({ type: "signup", email: fin.email.value.trim(), options: { emailRedirectTo: location.origin + location.pathname } })
              .then(function (x) { msg(n, x.error ? fail(x.error) : T.resent, !!x.error); rb.remove(); });
          };
          n.after(rb); return;
        }
        if (r.error) return msg(n, fail(r.error), true); start();
      });
    };
    box.querySelector('[data-f="up"]').onsubmit = function (e) {
      e.preventDefault(); var f = e.target, n = f.querySelector(".acc-note"), btn = f.querySelector('button[type="submit"]');
      if (btn.disabled) return;                       // a double tap used to send two sign-ups; the second failed and looked like an error
      var buyer = f.kind.value === "customer", ph = normPhone(f.phone.value), em = f.email.value.trim().toLowerCase();
      f.phone.value = ph;
      if ((!buyer || ph) && !phoneOk(ph)) { f.phone.focus(); return msg(n, T.phoneBad, true); }
      var dom = em.split("@")[1] || "";
      if (TYPO[dom]) { f.email.focus(); return msg(n, fmt(T.emailTypo, dom, TYPO[dom]), true); }
      var vid = ""; try { vid = localStorage.getItem("infa_vid") || ""; } catch (x) {}
      btn.disabled = true; n.hidden = true;
      sb.auth.signUp({ email: em, password: f.password.value,
        options: { data: { full_name: f.full_name.value.trim(), phone: ph, kind: buyer ? "customer" : "partner", vid: vid.slice(0, 40) }, emailRedirectTo: location.origin + location.pathname } })
        .then(function (r) {
          btn.disabled = false;
          if (r.error) return msg(n, fail(r.error), true);
          msg(n, fmt(T.regSent, em)); f.reset(); kindSync();
          var rb = h('<button type="button" class="infa-btn infa-btn--ghost" disabled>' + T.resend + "</button>"); n.after(rb);
          setTimeout(function () { rb.disabled = false; }, 61000);
          rb.onclick = function () {
            rb.disabled = true;
            sb.auth.resend({ type: "signup", email: em, options: { emailRedirectTo: location.origin + location.pathname } })
              .then(function (x) { msg(n, x.error ? fail(x.error) : T.resent, !!x.error); if (x.error) rb.disabled = false; else rb.remove(); });
          };
        });
    };
  }

  function renderNewPassword(tokenHash) {
    root.innerHTML = "";
    var f = h('<form class="acc-card acc-auth acc-form"><h2 class="acc-h" style="margin-top:0">' + T.newPass + "</h2>" +
      field(T.password, '<input name="password" type="password" required minlength="8" autocomplete="new-password">') +
      field(T.confirmPass, '<input name="password2" type="password" required minlength="8" autocomplete="new-password">') +
      '<button class="infa-btn infa-btn--amber" type="submit">' + T.setPass + '</button><p class="acc-note" hidden></p></form>');
    root.appendChild(f);
    f.onsubmit = function (e) {
      e.preventDefault(); var n = f.querySelector(".acc-note"), btn = f.querySelector("button");
      if (f.password.value !== f.password2.value) return msg(n, T.passMismatch, true);
      btn.disabled = true;
      (tokenHash ? sb.auth.verifyOtp({ token_hash: tokenHash, type: "recovery" }) : Promise.resolve({}))
        .then(function (v) {
          if (v.error) throw new Error(T.linkBad);
          return sb.auth.updateUser({ password: f.password.value });
        }).then(function (r) {
          if (r.error) throw r.error;
          history.replaceState(null, "", location.pathname);
          msg(n, T.passSaved); recovering = false; resetHash = null; setTimeout(start, 1200);
        }).catch(function (err) { btn.disabled = false; msg(n, err.message === T.linkBad ? T.linkBad : fail(err), true); });
    };
  }

  // ---------------------------------------------------------------- shared views
  function header() {
    var pic = profile.avatar_path ? sb.storage.from("partner-logos").getPublicUrl(profile.avatar_path).data.publicUrl : "";
    var bar = h('<div class="acc-top"><div class="acc-who">' + (pic ? '<img class="acc-avatar" src="' + esc(pic) + '" alt="">' : "") +
      '<div><span class="infa-eyebrow">' + (profile.role === "admin" ? T.admin : T.welcome) + "</span>" +
      "<h1>" + esc(profile.brand_ar && !EN ? profile.brand_ar : profile.brand_en && EN ? profile.brand_en : profile.full_name || me.email) +
      '</h1></div></div><div class="acc-topbtns">' +
      (profile.role === "admin" ? '<a class="infa-btn infa-btn--main" href="/admin/" target="_blank" rel="noopener">' + T.cms + "</a>" : "") +
      '<button class="infa-btn infa-btn--ghost" type="button">' + T.signout + "</button></div></div>");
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
        (p.stage === "live" ? '<a class="acc-link" href="' + page + '" target="_blank" rel="noopener">' + page + "</a>" : "") +
        (p.created_at ? '<small class="acc-sub">' + T.addedOn + " " + date(p.created_at) + "</small>" : "") +
        '<div class="acc-card__acts" data-slug="' + esc(p.slug) + '"></div></div>';
    }).join("") + "</div>";
  }
  function requestRow(r, who) {
    var pl = r.payload || {};
    return '<li class="acc-req"><div><b>' + esc(pl.name_ar || pl.brand_ar || pl.name_en || pl.brand_en || r.slug || "—") + "</b> <small>· " +
      (T.kind[r.kind] || r.kind) + " · " + date(r.created_at) + (who ? " · " + esc(who) : "") + "</small></div>" +
      '<span class="acc-badge is-' + r.status + '">' + (T.rstatus[r.status] || r.status) + "</span>" +
      (r.admin_note ? '<p class="acc-sub">' + T.noteFromAdmin + " " + esc(r.admin_note) + "</p>" : "") + "</li>";
  }

  // the points that matter to this kind of account, folded, with a link to the full text
  // small fixed buttons on the side of a partner's account: the step-by-step guide, terms, after-sales, money
  function dock(onMoney) {
    var L = EN ? "/en" : "", ic = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + "</svg>"; };
    var el = h('<nav class="acc-dock" aria-label="' + T.dockT + '">' +
      '<a href="/guides/infa-partner-guide.pdf" download="INFA-partner-guide.pdf" target="_blank" rel="noopener">' + ic('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>') + "<span>" + T.dockGuide + "</span></a>" +
      '<button type="button" data-agree>' + ic('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>') + "<span>" + T.dockTerms + "</span></button>" +
      '<a href="' + L + '/policies/returns/" target="_blank" rel="noopener">' + ic('<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>') + "<span>" + T.dockAfter + "</span></a>" +
      '<button type="button" data-money>' + ic('<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>') + "<span>" + T.dockMoney + "</span></button></nav>");
    el.querySelector("[data-money]").onclick = onMoney;
    el.querySelector("[data-agree]").onclick = showAgreement;
    return el;
  }
  function rulesBox(items, title, href, linkText) {
    var el = h('<details class="acc-card acc-rules"><summary><b>' + title + "</b></summary><ul>" + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") +
      '</ul><a class="acc-link" target="_blank" rel="noopener" href="' + (typeof href === "string" ? href : "#") + '">' + linkText + "</a></details>");
    if (typeof href === "function") el.querySelector(".acc-link").onclick = function (e) { e.preventDefault(); href(); };
    return el;
  }
  // the partnership agreement is not a public page: it opens here, for signed-in partners only
  function showAgreement() {
    var d = document.getElementById("acc-agree");
    if (!d) {
      d = h('<dialog id="acc-agree" class="acc-agree"><div class="acc-agree__bar"><b>' + T.agreeH + '</b><button type="button" class="acc-agree__x" aria-label="' + T.close + '">×</button></div><div class="acc-agree__body pol"><p class="acc-sub">' + T.loading + "</p></div></dialog>");
      (root.closest(".infa") || document.body).appendChild(d);
      d.querySelector(".acc-agree__x").onclick = function () { d.close(); };
      d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
      fetch("/account/partner-agreement" + (EN ? ".en" : "") + ".html", { cache: "no-cache" }).then(function (r) { return r.ok ? r.text() : Promise.reject(); })
        .then(function (t) { d.querySelector(".acc-agree__body").innerHTML = t; })
        .catch(function () { d.querySelector(".acc-agree__body").innerHTML = '<p class="acc-sub">' + T.agreeErr + "</p>"; });
    }
    if (d.showModal) d.showModal(); else d.setAttribute("open", "");
  }

  // ---------------------------------------------------------------- buyer
  function renderBuyer() {
    root.innerHTML = ""; root.appendChild(header());
    root.appendChild(rulesBox(T.buyerRules, T.buyerRulesH, (EN ? "/en" : "") + "/policies/returns/", T.buyerRulesLink));
    root.appendChild(h('<div class="acc-card"><p class="acc-msg" style="margin:0 0 12px">' + T.buyerHi + '</p><a class="infa-btn infa-btn--amber" href="' + (EN ? "/en" : "") + '/store/">' + T.toStore + "</a></div>"));
  }

  // ---------------------------------------------------------------- partner
  function renderOwner() {
    root.innerHTML = ""; root.appendChild(header());
    if (!profile.active) { root.appendChild(h('<p class="acc-msg">' + (profile.brand_ar || profile.maker_slug ? T.suspended : T.pending) + "</p>")); return; }
    var body = h('<div class="acc-body"></div>'), cur = "products", q = "", timer;
    var bar = tabs(T.tabs, ["products", "orders", "submit", "profile", "requests", "settings"], function (k) { cur = k; show(k); });
    var fb = searchBox(T.findOwn);
    root.appendChild(rulesBox(T.partnerRules, T.partnerRulesH, showAgreement, T.partnerRulesLink));
    root.appendChild(bar); root.appendChild(fb.el); root.appendChild(body);
    root.appendChild(dock(function () { var b = bar.querySelector('[data-k="orders"]'); if (b) { b.click(); bar.scrollIntoView({ behavior: "smooth", block: "start" }); } }));
    fb.input.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(function () { q = fb.input.value.trim(); if (["products", "orders", "requests"].indexOf(cur) < 0) cur = "products"; show(cur); }, 200); });
    var data = null;
    function pname(slug) { var p = data.products.find(function (x) { return x.slug === slug; }); return p ? [p.name_ar, p.name_en, slug].join(" ") : slug; }
    function view() {
      if (!q) return data;
      return Object.assign({}, data, {
        products: data.products.filter(function (p) { return qmatch([p.name_ar, p.name_en, p.slug].join(" "), q); }),
        orders: data.orders.filter(function (o) { return qmatch(["#" + o.id, o.id, pname(o.slug), T.ostatus[o.status]].join(" "), q); }),
        reqs: data.reqs.filter(function (r) { var pl = r.payload || {}; return qmatch([pl.name_ar, pl.name_en, pl.brand_ar, r.slug, T.kind[r.kind], T.rstatus[r.status]].join(" "), q); })
      });
    }
    function counts(V) {
      if (!q) { fb.hits.hidden = true; return; }
      var n = { products: V.products.length, orders: V.orders.length, requests: V.reqs.length }, total = 0, html = "<span>" + T.findIn + "</span>";
      Object.keys(n).forEach(function (k) { total += n[k]; if (n[k]) html += '<button type="button" data-k="' + k + '"' + (k === cur ? ' aria-pressed="true"' : "") + ">" + T.tabs[k] + " <b>" + n[k] + "</b></button>"; });
      fb.hits.innerHTML = total ? html : "<span>" + T.findNone + "</span>"; fb.hits.hidden = false;
      fb.hits.querySelectorAll("button").forEach(function (b) { b.onclick = function () { var t = bar.querySelector('[data-k="' + b.dataset.k + '"]'); if (t) t.click(); }; });
    }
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
        var V = view(); counts(V);
        body.innerHTML = "";
        if (k === "products") body.appendChild(productsView(V.products, data.stats, q ? T.findNone : T.noProducts, { actions: function (box, p) {
          if (p.stage !== "live") return;
          // the partner's own link: visits from it show as theirs on the admin's Visitors tab
          var url = location.origin + "/store/" + p.slug + "/?utm_source=partner-" + encodeURIComponent((profile && profile.maker_slug) || "p");
          var cp = h('<button type="button" class="infa-btn infa-btn--amber">' + T.copyLink + "</button>");
          cp.onclick = function () {
            var ok = function () { var x = h('<p class="acc-note is-ok">' + T.linkCopied + '</p>'); box.appendChild(x); setTimeout(function () { x.remove(); }, 2500); };
            (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(ok, function () { window.prompt("", url); });
          };
          box.appendChild(cp);
          if (navigator.share) { var sh = h('<button type="button" class="infa-btn infa-btn--ghost">' + T.shareIt + "</button>"); sh.onclick = function () { navigator.share({ title: p.name_ar || p.slug, url: url }).catch(function () {}); }; box.appendChild(sh); }
          var b = h('<button type="button" class="infa-btn infa-btn--ghost acc-danger">' + T.withdraw + "</button>");
          b.onclick = function () {
            ask(fmt(T.withdrawQ, p.name_ar || p.slug), { danger: true, ok: T.withdraw }).then(function (ok) {
              if (!ok) return; b.disabled = true;
              call("publish-product", { action: "withdraw", slug: p.slug }).then(function () { box.appendChild(h('<p class="acc-note is-ok">' + T.withdrawn + "</p>")); setTimeout(function () { data = null; show("products"); }, 1500); })
                .catch(function (e) { b.disabled = false; box.appendChild(h('<p class="acc-note is-bad">' + esc(fail(e)) + "</p>")); });
            });
          };
          box.appendChild(b);
        } }));
        if (k === "requests") body.innerHTML = '<ul class="acc-list">' + (V.reqs.length ? V.reqs.map(function (r) { return requestRow(r); }).join("") : "<li>" + (q ? T.findNone : T.noRequests) + "</li>") + "</ul>";
        if (k === "orders") body.appendChild(ownerOrders(V));
        if (k === "submit") body.appendChild(productForm(data.products, function () { data = null; }));
        if (k === "profile") { body.appendChild(profileForm(function () { data = null; })); body.appendChild(themeEditor(profile, false)); }
        if (k === "settings") body.appendChild(settingsView());
      });
    }
    show("products");
  }

  // products with a sort choice and totals across all of them
  function productsView(products, stats, empty, opts) {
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
      var grid = h("<div>" + statsBlock(list, stats, empty) + "</div>"); wrap.appendChild(grid);
      if (opts && opts.actions) grid.querySelectorAll(".acc-card__acts").forEach(function (box) {
        var p = products.find(function (x) { return x.slug === box.dataset.slug; }); if (p) opts.actions(box, p);
      });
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

  function productForm(products, onSent, asAdmin) {
    var A = asAdmin ? T.adm : null;
    var f = h('<form class="acc-card acc-form">' +
      '<input type="hidden" name="slug" value="">' +
      (A ? '<div class="acc-guide">' + A.guide + '</div><label>' + A.owner + '<div class="acc-owner-slot"></div></label>' : "") +
      (!A && products.length ? '<div class="acc-guide">' + T.noEdit + ' <a class="acc-link" target="_blank" rel="noopener" href="' + waLink(WA, [EN ? "【Product change】" : "【طلب تعديل منتج】",
        (EN ? "*Partner:* " : "*الشريك:* ") + (profile.brand_ar || profile.full_name), EN ? "I'd like to change one of my published products:" : "أبي أعدّل على منتجي المنشور:"]) + '">' + T.askEdit + "</a></div>" : "") +
      // the essentials first, in five short steps; everything else sits folded under «تفاصيل إضافية»
      '<h3 class="acc-step">' + T.stepWhat + "</h3>" +
      '<div class="acc-2">' + field(T.collection, colSelect("inventors"), "collection") + field(T.nameAr, input("name_ar", "", ' maxlength="60"'), "name_ar") + "</div>" +
      field(T.tagAr, area("tagline_ar", "", ' maxlength="120" rows="2"'), "tag") +
      '<h3 class="acc-step">' + T.stepPics + "</h3>" +
      field(T.images, dropzone("images", "image/jpeg,image/png,image/webp", true, T.addImgs), "images") +
      '<h3 class="acc-step">' + T.stepMake + "</h3>" +
      '<div class="acc-2">' + field(T.howMade, select("fulfillment", [["partner", T.made.partner], ["infa", T.made.infa], ["stock", T.made.stock]], "partner"), "how") +
      field(T.leadDays, '<div class="acc-lead-slot"></div>', "lead") + "</div>" +
      '<div class="acc-stockrow" hidden>' + field(T.stockQty, input("stock_qty", "", ' type="number" min="0"'), "stock") + "</div>" +
      '<h3 class="acc-step">' + (A ? A.stepPrice : T.stepPrice) + "</h3>" +
      '<div class="acc-2">' + field(A ? A.payout : T.payoutMine, input("payout_per_unit", "", ' type="number" min="0" step="0.01"'), "payout") +
      field(T.price, input("price", "", ' type="number" min="0" step="1"'), "price") + "</div>" +
      '<h3 class="acc-step">' + T.stepIp + "</h3>" +
      field(T.ipT, select("ip", ipOpts(), ""), "ip") +
      '<div class="acc-iprow" hidden><div class="acc-2">' + field(T.ipNo, input("ip_no", "", ' dir="ltr" maxlength="40"')) +
      field(T.ipProof, dropzone("ip_proof", "image/jpeg,image/png,image/webp,application/pdf", true, T.addFiles)) + "</div></div>" +
      dealsBox([]) +
      '<div class="acc-salerow" hidden>' + field(T.saleT, select("sale_type", saleOpts(), "once"), "sale") + "</div>" +
      '<details class="acc-extra"><summary>' + T.moreT + "</summary>" +
      '<div class="acc-2">' + field(T.nameEn, input("name_en", "", ' dir="ltr" maxlength="60"'), "name_en") + field(T.tagEn, area("tagline_en", "", ' dir="ltr" maxlength="120"'), "tag_en") + "</div>" +
      '<div class="acc-2">' + field(T.storyAr, area("story_ar", "", ' maxlength="1500" rows="4"'), "story") + field(T.storyEn, area("story_en", "", ' dir="ltr" maxlength="1500" rows="4"'), "story_en") + "</div>" +
      '<div class="acc-2">' + field(T.featAr, area("feat_ar", "", ' maxlength="600" rows="4"'), "feat") + field(T.featEn, area("feat_en", "", ' dir="ltr" maxlength="600" rows="4"'), "feat_en") + "</div>" +
      '<div class="acc-2">' + field(T.kwAr, input("keywords_ar", "", ' maxlength="200"'), "kw") + field(T.kwEn, input("keywords_en", "", ' dir="ltr" maxlength="200"'), "kw_en") + "</div>" +
      '<div class="acc-specs-slot"></div>' +
      field(T.video, input("video", "", ' type="url" dir="ltr" maxlength="200" placeholder="https://youtu.be/…"'), "video") +
      field(T.files, dropzone("files", "", true, T.addFiles), "files") + "</details>" +
      (A ? "" : contactWarn() + '<label class="acc-terms"><input type="checkbox" name="terms" required><span>' + T.terms + " " + T.termsAgree + ' <a href="#" class="acc-link" data-agree style="margin:0">' + T.partnerRulesLink + "</a></span></label>") +
      '<button class="infa-btn infa-btn--amber" type="submit">' + (A ? A.send : T.send) + '</button><p class="acc-note" hidden></p></form>');
    if (A) f.querySelector(".acc-owner-slot").replaceWith(ownerPicker("infa"));
    var specs = specBuilder(); f.querySelector(".acc-specs-slot").replaceWith(specs.el); wireDrops(f); f.querySelector(".acc-lead-slot").replaceWith(leadPicker({ lead_max: 3, lead_min: 1, lead_unit: "day" })); splitLine(f, function () { return f.price.value; });
    var autoPrice = true, FEE = 20;
    f.price.addEventListener("input", function () { autoPrice = !f.price.value; });
    f.payout_per_unit.addEventListener("input", function () {
      var v = parseFloat(f.payout_per_unit.value);
      if (autoPrice && v > 0) { f.price.value = Math.round(v + FEE); f.price.dispatchEvent(new Event("change", { bubbles: true })); }
    });
    f.price.closest("label").appendChild(h('<small class="acc-sub">' + T.feeNote + "</small>"));
    function showRows() { f.querySelector(".acc-stockrow").hidden = f.fulfillment.value !== "stock"; f.querySelector(".acc-iprow").hidden = !f.ip.value; f.querySelector(".acc-salerow").hidden = f.collection.value !== "digital"; }
    f.fulfillment.addEventListener("change", showRows); f.ip.addEventListener("change", showRows); f.collection.addEventListener("change", showRows); f.addEventListener("reset", function () { setTimeout(showRows, 0); });
    f.onsubmit = function (e) {
      e.preventDefault();
      var n = f.querySelector(".acc-note"), btn = f.querySelector("button[type=submit]");
      if (!A && !f.terms.checked) return msg(n, T.termsNeed, true);
      if (A && !(parseInt(f.price.value, 10) > 0)) return msg(n, A.needPrice, true);
      if (hasAd(f)) return msg(n, T.noAds, true);
      if (hasContact(f)) return msg(n, T.noContact, true);
      var isNew = !f.slug.value;
      if (isNew && (!f.name_ar.value.trim() || !f.images.files.length)) return msg(n, T.needOne, true);
      var deals = dealsRead(f);
      if (!f.ip.value && deals.some(function (d) { return d === "sell_ip" || d === "license"; })) return msg(n, T.dealNeedsIp, true);
      if (!A && f.ip.value && !f.ip_proof.files.length) return msg(n, T.proofNeed, true);
      btn.disabled = true; msg(n, T.loading);
      var fa = lines(f.feat_ar.value), fe = lines(f.feat_en.value), payload = {};
      ["name_ar", "name_en", "tagline_ar", "tagline_en", "story_ar", "story_en", "keywords_ar", "keywords_en", "fulfillment", "collection", "video", "ip", "ip_no"].forEach(function (k) {
        if (f[k].value.trim()) payload[k] = f[k].value.trim();
      });
      ["price", "stock_qty"].forEach(function (k) { if (f[k].value !== "") payload[k] = parseInt(f[k].value, 10); }); leadOut(f, payload);
      if (f.payout_per_unit.value !== "") payload.payout_per_unit = parseFloat(f.payout_per_unit.value);
      if (fa.length) payload.features = fa.map(function (a, i) { return { ar: a, en: fe[i] || "" }; });
      if (!A) payload.terms_accepted_at = new Date().toISOString();
      if (deals.length) payload.deals = deals;
      if (f.collection.value === "digital") payload.sale_type = f.sale_type.value;
      var sr = specs.read(); if (sr.length) { payload.spec_rows = sr; payload.specs = specsOut(sr); }
      upload(f.images.files, "partner-files", "images").then(function (imgs) {
        if (imgs.length) payload.images = imgs.map(function (p) { return { path: p, alt_ar: payload.name_ar || "", alt_en: payload.name_en || "" }; });
        return upload(f.ip_proof.files, "partner-files", "proof");
      }).then(function (proof) {
        if (proof.length) payload.ip_proof = proof;
        return upload(f.files.files, "partner-files", "files");
      }).then(function (files) {
        var ins = sb.from("change_requests").insert({ owner_id: me.id, slug: f.slug.value || null, kind: isNew ? "new" : "edit", payload: payload, files: files });
        if (!A) return ins;
        var owner = f.querySelector('select[name="owner_id"]').value || "infa";
        return ins.select("id").single().then(function (r) {
          if (r.error) throw r.error;
          return call("publish-product", { request_id: r.data.id, publish: true, overrides: { owner_id: owner } });
        }).then(function () { msg(n, A.done); f.reset(); onSent(); return { admin: true }; });
      }).then(function (r) {
        if (r && r.admin) return;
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
      '<div class="acc-2">' + field(T.name, input("full_name", profile.full_name, ' maxlength="80"'), "full_name") + field(T.phone, input("phone", profile.phone, ' type="tel" dir="ltr" maxlength="24"'), "phone") + "</div>" +
      '<div class="acc-2">' + field(T.brandAr, input("brand_ar", profile.brand_ar, ' maxlength="40"'), "brand_ar") + field(T.brandEn, input("brand_en", profile.brand_en, ' dir="ltr" maxlength="40"'), "brand_en") + "</div>" +
      '<div class="acc-2">' + field(T.bioAr, area("bio_ar", "", ' maxlength="400" rows="3"'), "bio") + field(T.bioEn, area("bio_en", "", ' dir="ltr" maxlength="400" rows="3"'), "bio_en") + "</div>" +
      field(T.handle, input("handle", "", ' dir="ltr" maxlength="30" placeholder="@"'), "handle") +
      field(T.logo, dropzone("logo", "image/png,image/jpeg,image/webp,image/svg+xml", false, T.addLogo), "logo") +
      contactWarn() + '<fieldset class="acc-fieldset"><legend>' + T.socialsT + "</legend>" + hint("socials") + '<div class="acc-2">' +
      SOCIALS.map(function (s) { return field(s[1], input("s_" + s[0], so[s[0]], ' dir="ltr"')); }).join("") + "</div></fieldset>" +
      '<button class="infa-btn infa-btn--amber" type="submit">' + T.send + '</button><p class="acc-note" hidden></p></form>');
    wireDrops(f);
    f.onsubmit = function (e) {
      e.preventDefault();
      var n = f.querySelector(".acc-note"), btn = f.querySelector("button[type=submit]");
      if (hasAd(f)) return msg(n, T.noAds, true);
      if (hasContact(f)) return msg(n, T.noContact, true);
      btn.disabled = true; msg(n, T.loading);
      var socials = {}; SOCIALS.forEach(function (s) { var v = f["s_" + s[0]].value.trim(); if (v) socials[s[0]] = v; });
      var payload = { socials: socials };
      ["brand_ar", "brand_en", "bio_ar", "bio_en", "handle"].forEach(function (k) { if (f[k].value.trim()) payload[k] = f[k].value.trim(); });
      sb.from("profiles").update({ full_name: f.full_name.value.trim(), phone: normPhone(f.phone.value) }).eq("id", me.id).then(function () {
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

  // partner account settings: name, mobile, display picture, sign-in email, password
  function settingsView() {
    var wrap = h('<div class="acc-settings"></div>');
    var pic = profile.avatar_path ? sb.storage.from("partner-logos").getPublicUrl(profile.avatar_path).data.publicUrl : "";
    var a = h('<form class="acc-card acc-form"><h3 class="acc-h3">' + T.contactT + "</h3>" +
      '<div class="acc-avatar-row">' + (pic ? '<img class="acc-avatar acc-avatar--lg" src="' + esc(pic) + '" alt="">' : '<span class="acc-avatar acc-avatar--lg acc-avatar--empty"></span>') +
      field(T.avatar, dropzone("avatar", "image/png,image/jpeg,image/webp", false, T.addAvatar), "avatar") + "</div>" +
      '<div class="acc-2">' + field(T.name, input("full_name", profile.full_name, ' required maxlength="80"'), "full_name") + field(T.phone, input("phone", profile.phone, ' type="tel" dir="ltr" required maxlength="24"'), "phone") + "</div>" +
      '<button class="infa-btn infa-btn--amber" type="submit">' + T.saveChanges + '</button><p class="acc-note" hidden></p></form>');
    wireDrops(a);
    a.onsubmit = function (e) {
      e.preventDefault(); var n = a.querySelector(".acc-note"), btn = a.querySelector("button[type=submit]"); btn.disabled = true; msg(n, T.loading);
      upload(a.avatar.files, "partner-logos", "avatar").then(function (paths) {
        var upd = { full_name: a.full_name.value.trim(), phone: normPhone(a.phone.value) };
        if (paths.length) upd.avatar_path = paths[0];
        return sb.from("profiles").update(upd).eq("id", me.id).select("*").single();
      }).then(function (r) {
        if (r.error) throw r.error;
        profile = r.data; msg(n, T.saved);
        var old = root.querySelector(".acc-top"); if (old) old.replaceWith(header());
      }).catch(function (err) { msg(n, fail(err), true); }).then(function () { btn.disabled = false; });
    };
    var b = h('<form class="acc-card acc-form"><h3 class="acc-h3">' + T.newEmail + "</h3>" +
      field(T.email, '<input name="email" type="email" required dir="ltr" value="' + esc(me.email) + '">', "newEmail") +
      '<button class="infa-btn infa-btn--ghost" type="submit">' + T.saveChanges + '</button><p class="acc-note" hidden></p></form>');
    b.onsubmit = function (e) {
      e.preventDefault(); var n = b.querySelector(".acc-note"), em = b.email.value.trim();
      if (em.toLowerCase() === String(me.email).toLowerCase()) return;
      sb.auth.updateUser({ email: em }, { emailRedirectTo: location.origin + location.pathname }).then(function (r) {
        if (r.error) return msg(n, /rate|smtp|send|email/i.test(r.error.message) ? T.emailFail : fail(r.error), true);
        msg(n, T.emailChange);
      });
    };
    var c = h('<form class="acc-card acc-form"><h3 class="acc-h3">' + T.passT + "</h3>" +
      '<div class="acc-2">' + field(T.password, '<input name="password" type="password" required minlength="8" autocomplete="new-password">', "password") +
      field(T.confirmPass, '<input name="password2" type="password" required minlength="8" autocomplete="new-password">') + "</div>" +
      '<button class="infa-btn infa-btn--ghost" type="submit">' + T.saveChanges + '</button><p class="acc-note" hidden></p></form>');
    c.onsubmit = function (e) {
      e.preventDefault(); var n = c.querySelector(".acc-note");
      if (c.password.value !== c.password2.value) return msg(n, T.passMismatch, true);
      sb.auth.updateUser({ password: c.password.value }).then(function (r) {
        if (r.error) return msg(n, fail(r.error), true);
        c.reset(); msg(n, T.passChanged);
      });
    };
    wrap.appendChild(a); wrap.appendChild(b); wrap.appendChild(c);
    return wrap;
  }

  // ---------------------------------------------------------------- admin
  function renderAdmin() {
    root.innerHTML = ""; root.appendChild(header());
    var body = h('<div class="acc-body"></div>'), cur = "queue", q = "";
    var bar = tabs(T.aTabs, ["queue", "add", "stats", "orders", "products", "partners", "visits", "reviews", "bans"], function (k) { cur = k; show(k); });
    var fb = searchBox(T.find);
    root.appendChild(bar); root.appendChild(fb.el); root.appendChild(body);
    var D = null;
    var timer;
    fb.input.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(function () { q = fb.input.value.trim(); show(cur); }, 200); });
    function ownerText(id) { var p = id && person(id); return p ? [p.brand_ar, p.brand_en, p.full_name, p.email, phoneForms(p.phone)].join(" ") : ""; }
    function productName(slug) { var p = D.products.find(function (x) { return x.slug === slug; }); return p ? [p.name_ar, p.name_en, slug, ownerText(p.owner_id)].join(" ") : slug; }
    var TXT = {
      people: function (p) { return [p.brand_ar, p.brand_en, p.full_name, p.email, phoneForms(p.phone), p.maker_slug].join(" "); },
      products: function (p) { return [p.name_ar, p.name_en, p.slug, ownerText(p.owner_id)].join(" "); },
      orders: function (o) { var pv = D.priv.find(function (x) { return x.order_id === o.id; }) || {};
        return ["#" + o.id, o.id, productName(o.slug), T.ostatus[o.status], pv.customer, pv.contact, phoneForms(pv.contact), pv.note].join(" "); },
      queue: function (r) { var pl = r.payload || {}; return [pl.name_ar, pl.name_en, pl.brand_ar, pl.brand_en, r.slug, ownerText(r.owner_id)].join(" "); },
      bans: function (b) { return [b.email, phoneForms(b.phone), b.reason].join(" "); },
      help: function (x) { return [x.email, ownerText(x.user_id)].join(" "); }
    };
    function view() {   // D narrowed to the search, list by list
      if (!q) return D;
      var V = Object.assign({}, D);
      ["people", "products", "orders", "queue", "bans", "help"].forEach(function (k) {
        V[k] = D[k].filter(function (x) { return (k === "people" && x.role === "admin") || qmatch(TXT[k](x), q); });
      });
      return V;
    }
    function counts(V) {
      if (!q) { fb.hits.hidden = true; return; }
      var n = { queue: V.queue.length, orders: V.orders.length, products: V.products.length,
                partners: V.people.filter(function (p) { return p.role !== "admin"; }).length + V.help.length, bans: V.bans.length };
      var total = 0, html = '<span>' + T.findIn + "</span>";
      Object.keys(n).forEach(function (k) { total += n[k]; if (n[k]) html += '<button type="button" data-k="' + k + '"' + (k === cur ? ' aria-pressed="true"' : "") + ">" + T.aTabs[k] + " <b>" + n[k] + "</b></button>"; });
      fb.hits.innerHTML = total ? html : "<span>" + T.findNone + "</span>"; fb.hits.hidden = false;
      fb.hits.querySelectorAll("button").forEach(function (b) { b.onclick = function () { var t = bar.querySelector('[data-k="' + b.dataset.k + '"]'); if (t) t.click(); }; });
    }
    function load() {
      return Promise.all([
        sb.from("profiles").select("*").order("created_at"),
        sb.from("products").select("*").order("created_at"),
        sb.rpc("my_product_stats", { p_days: 90 }),
        sb.from("change_requests").select("*").in("status", ["pending", "changes"]).order("created_at"),
        sb.from("orders").select("*").eq("kind", "sale").order("created_at", { ascending: false }).limit(200),
        sb.from("order_private").select("*"),
        sb.from("banned_identities").select("*").order("created_at", { ascending: false }),
        sb.from("password_help").select("*").eq("status", "open").order("created_at", { ascending: false }),
        sb.rpc("admin_people_status"),
      ]).then(function (r) {
        D = { people: r[0].data || [], products: r[1].data || [], stats: r[2].data || [], queue: r[3].data || [],
              orders: r[4].data || [], priv: r[5].data || [], bans: r[6].data || [], help: r[7].data || [], status: {} };
        (r[8] && r[8].data || []).forEach(function (x) { D.status[x.id] = x; });
        PEOPLE = D.people;
      });
    }
    function person(id) { return D.people.find(function (x) { return x.id === id; }) || null; }
    function who(id) { var p = person(id); return p ? (p.brand_ar || p.full_name || p.email || id.slice(0, 8)) : "—"; }
    function reload(k) { D = null; show(k); }
    // ---- edit any published product (data comes from the live site, saving publishes at once)
    var catalog = null;
    function editBar() {
      var bar = h('<div class="acc-card acc-editbar"><h3 class="acc-h3">' + T.editPub + '</h3><div class="acc-filters"><select aria-label="' + T.editPub + '"><option value="">' + T.choose + "</option></select>" +
        '<button type="button" class="infa-btn infa-btn--amber" disabled>' + T.open + "</button></div>" + guide("editpub") + "</div>");
      var sel = bar.querySelector("select"), go = bar.querySelector("button");
      (catalog ? Promise.resolve(catalog) : fetch("/store/catalog.json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (c) { catalog = c; return c; }))
        .then(function (c) { c.forEach(function (x) { sel.appendChild(h('<option value="' + esc(x.slug) + '">' + esc(x.name_ar || x.slug) + (x.brand ? " · " + esc(x.brand) : "") + "</option>")); }); })
        .catch(function () {});
      sel.onchange = function () { go.disabled = !sel.value; };
      go.onclick = function () { if (sel.value) openEditor(sel.value); };
      return bar;
    }
    function openEditor(slug) {
      body.innerHTML = '<p class="acc-msg">' + T.loading + "</p>";
      fetch("/store/" + slug + "/data.json", { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error("not found"); return r.json(); }).then(function (d) {
        var row = D.products.find(function (x) { return x.slug === slug; }) || {};
        var pl = { collection: d.collection, name_ar: d.name_ar, name_en: d.name_en, tagline_ar: d.tagline_ar, tagline_en: d.tagline_en, story_ar: d.story_ar, story_en: d.story_en,
          keywords_ar: d.keywords_ar, keywords_en: d.keywords_en, video: d.video || "", ip: d.ip || "", price: d.price, fulfillment: d.fulfillment || row.fulfillment, lead_days: d.lead_days || row.lead_days, lead_min: d.lead_min, lead_max: d.lead_max, lead_unit: d.lead_unit,
          stock_qty: row.stock_qty, payout_per_unit: row.payout_per_unit, features: d.features || [],
          spec_rows: (d.specs || []).map(function (x) { return { k: "custom", lab_ar: x.label_ar, lab_en: x.label_en, ar: x.value_ar, en: x.value_en }; }),
          images: (d.images || []).map(function (i) { return { image: i.image, alt_ar: i.alt_ar, alt_en: i.alt_en }; }) };
        body.innerHTML = "";
        var back = h('<button type="button" class="infa-btn infa-btn--ghost acc-back">' + T.back + "</button>"); back.onclick = function () { show("products"); };
        body.appendChild(back);
        body.appendChild(reviewCard({ id: null, kind: "edit", status: "pending", slug: slug, owner_id: row.owner_id, payload: pl, created_at: d.added },
          person(row.owner_id), function () { catalog = null; reload("products"); }, true));
      }).catch(function (e) { body.innerHTML = '<p class="acc-msg">' + esc(fail(e)) + "</p>"; });
    }
    // ---- the partner file: details, products, requests, orders and a dated log of everything
    function partnerFile(p) {
      body.innerHTML = '<p class="acc-msg">' + T.loading + "</p>";
      Promise.all([
        sb.from("change_requests").select("*").eq("owner_id", p.id).order("created_at", { ascending: false }),
        sb.from("password_help").select("*").eq("user_id", p.id).order("created_at", { ascending: false }),
      ]).then(function (r) {
        var reqs = r[0].data || [], help = r[1].data || [];
        var prods = D.products.filter(function (x) { return x.owner_id === p.id; }), slugs = prods.map(function (x) { return x.slug; });
        var ords = D.orders.filter(function (o) { return slugs.indexOf(o.slug) > -1; });
        var due = 0, paid = 0, pieces = 0;
        ords.forEach(function (o) { if (o.status !== "cancelled") pieces += Number(o.qty || 0); if (o.payout_status === "due") due += Number(o.payout_total || 0); if (o.payout_status === "paid") paid += Number(o.payout_total || 0); });
        var pname = function (slug) { var x = prods.find(function (y) { return y.slug === slug; }); return x ? (x.name_ar || slug) : slug; };
        var so = p.socials || {};
        var ev = [{ d: p.created_at, t: T.ev.joined, x: "" }];
        reqs.forEach(function (q) { var pl = q.payload || {}; ev.push({ d: q.created_at, t: T.ev.req, x: (T.kind[q.kind] || q.kind) + " · " + (pl.name_ar || pl.brand_ar || q.slug || "") });
          if (q.decided_at) ev.push({ d: q.decided_at, t: T.ev.decided, x: (T.rstatus[q.status] || q.status) + " · " + (pl.name_ar || pl.brand_ar || q.slug || "") }); });
        prods.forEach(function (x) { ev.push({ d: x.created_at, t: T.ev.product, x: x.name_ar || x.slug }); });
        ords.forEach(function (o) { ev.push({ d: o.created_at, t: T.ev.order, x: "#" + o.id + " · " + pname(o.slug) + " × " + o.qty });
          if (o.paid_at) ev.push({ d: o.paid_at, t: T.ev.paid, x: "#" + o.id + " · " + money(o.payout_total) }); });
        help.forEach(function (x) { ev.push({ d: x.created_at, t: T.ev.help, x: x.method === "email" ? T.viaEmail : T.viaWa }); });
        ev = ev.filter(function (e) { return e.d; }).sort(function (a, b) { return String(b.d).localeCompare(String(a.d)); });
        function dt(v) { return v ? new Date(v).toLocaleString(EN ? "en-GB" : "ar-SA", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "—"; }
        body.innerHTML = "";
        var back = h('<button type="button" class="infa-btn infa-btn--ghost acc-back">' + T.back + "</button>"); back.onclick = function () { show("partners"); };
        body.appendChild(back);
        body.appendChild(h('<div class="acc-card acc-pfile"><div class="acc-card__head"><h3>' + esc(p.brand_ar || p.full_name || "—") + "</h3>" +
          '<span class="acc-badge ' + (p.active ? "is-approved" : "is-pending") + '">' + (p.active ? T.active : T.inactive) + "</span></div>" +
          '<dl class="acc-dl"><dt>' + T.name + "</dt><dd>" + esc(p.full_name || "—") + "</dd><dt>" + T.phone + '</dt><dd dir="ltr">' + esc(p.phone || "—") + "</dd>" +
          "<dt>" + T.email + '</dt><dd dir="ltr">' + esc(p.email || "—") + "</dd><dt>" + T.joined + "</dt><dd>" + dt(p.created_at) + "</dd>" +
          (p.maker_slug ? "<dt>" + T.makerSlug.split("(")[0] + '</dt><dd dir="ltr"><a class="acc-link" target="_blank" rel="noopener" href="/store/maker/' + esc(p.maker_slug) + '/">/store/maker/' + esc(p.maker_slug) + "/</a></dd>" : "") +
          (Object.keys(so).length ? "<dt>" + T.socials + '</dt><dd dir="ltr">' + esc(Object.keys(so).map(function (k) { return k + ": " + so[k]; }).join(" · ")) + "</dd>" : "") + "</dl>" +
          '<div class="acc-nums acc-nums--top"><div><b>' + prods.length + "</b><small>" + T.pProducts + "</small></div><div><b>" + ords.length + "</b><small>" + T.ordersN + "</small></div>" +
          "<div><b>" + money(due) + "</b><small>" + T.pDue + "</small></div><div><b>" + money(paid) + "</b><small>" + T.pPaid + "</small></div></div></div>"));
        if (p.role === "partner") body.appendChild(themeEditor(p, true));
        body.appendChild(h('<div class="acc-card"><h3 class="acc-h3">' + T.pProducts + '</h3><ul class="acc-list" style="margin-top:10px">' + (prods.length ? prods.map(function (x) {
          return '<li class="acc-req"><div><b>' + esc(x.name_ar || x.slug) + "</b><small> · " + T.addedOn + " " + dt(x.created_at) + '</small></div><span class="acc-badge is-' + x.stage + '">' + (T.stage[x.stage] || x.stage) + "</span></li>";
        }).join("") : "<li>—</li>") + "</ul></div>"));
        body.appendChild(h('<div class="acc-card"><h3 class="acc-h3">' + T.pOrders + '</h3><ul class="acc-list" style="margin-top:10px">' + (ords.length ? ords.map(function (o) {
          return '<li class="acc-req"><div><b>#' + o.id + " · " + esc(pname(o.slug)) + " × " + o.qty + "</b><small> · " + dt(o.created_at) + " · " + T.pDue + ": " + money(o.payout_total) +
            " (" + (T.pstatus[o.payout_status] || "") + (o.paid_at ? " " + dt(o.paid_at) : "") + ')</small></div><span class="acc-badge is-o-' + o.status + '">' + (T.ostatus[o.status] || o.status) + "</span></li>";
        }).join("") : "<li>—</li>") + "</ul></div>"));
        body.appendChild(h('<div class="acc-card"><h3 class="acc-h3">' + T.pRequests + '</h3><ul class="acc-list" style="margin-top:10px">' + (reqs.length ? reqs.map(function (q) { return requestRow(q); }).join("") : "<li>—</li>") + "</ul></div>"));
        body.appendChild(h('<div class="acc-card"><h3 class="acc-h3">' + T.pLog + '</h3><ol class="acc-log">' + ev.map(function (e) {
          return "<li><time>" + dt(e.d) + "</time><b>" + e.t + "</b>" + (e.x ? "<span>" + esc(e.x) + "</span>" : "") + "</li>";
        }).join("") + "</ol></div>"));
      }).catch(function (e) { body.innerHTML = '<p class="acc-msg">' + esc(fail(e)) + "</p>"; });
    }
    function show(k) {
      cur = k;
      body.innerHTML = '<p class="acc-msg">' + T.loading + "</p>";
      (D ? Promise.resolve() : load()).then(function () {
        var V = view(); counts(V);
        body.innerHTML = "";
        if (k === "queue") {
          if (!V.queue.length) body.innerHTML = '<p class="acc-msg">' + (q ? T.findNone : T.queueEmpty) + "</p>";
          V.queue.forEach(function (r) { body.appendChild(reviewCard(r, person(r.owner_id), function () { reload("queue"); })); });
        }
        if (k === "add") body.appendChild(productForm([], function () { reload("products"); }, true));
        if (k === "orders") body.appendChild(adminOrders(Object.assign({}, D, { orders: V.orders }), who, person, function () { reload("orders"); }));
        if (k === "products") {
          body.appendChild(editBar());
          body.appendChild(productsView(V.products.map(function (p) {
            return Object.assign({}, p, { extra: esc(who(p.owner_id)) + " · " + (T.madeA[p.fulfillment] || "") + (p.fulfillment === "stock" ? " (" + p.stock_qty + ")" : "") });
          }), D.stats, q ? T.findNone : T.noProductsAll, { actions: function (box, p) {
            if (p.stage === "live") {
              var b = h('<button type="button" class="infa-btn infa-btn--main">' + T.editPub + "</button>"); b.onclick = function () { openEditor(p.slug); }; box.appendChild(b);
            }
            var x = h('<button type="button" class="infa-btn infa-btn--ghost acc-danger">' + T.delProduct + "</button>");
            x.onclick = function () {
              ask(fmt(T.qDelProduct, p.name_ar || p.slug), { danger: true, ok: T.delProduct }).then(function (y) {
                if (!y) return; x.disabled = true; x.textContent = T.publishing;
                call("publish-product", { action: "delete", slug: p.slug }).then(function (out) {
                  box.appendChild(h('<p class="acc-note is-ok">' + (out && out.kept_for_orders ? T.deletedKept : T.deletedProduct) + "</p>"));
                  setTimeout(function () { reload("products"); }, 1800);
                }).catch(function (e) { x.disabled = false; x.textContent = T.delProduct; box.appendChild(h('<p class="acc-note is-bad">' + esc(fail(e)) + "</p>")); });
              });
            };
            box.appendChild(x);
          } }));
          if (!q) body.appendChild(linkForm(D, function () { reload("products"); }));
        }
        if (k === "partners") body.appendChild(partners(Object.assign({}, D, { status: D.status, people: V.people, help: V.help, openFile: function (p) { partnerFile(p); } }), function () { reload("partners"); }));
        if (k === "bans") body.appendChild(bans(Object.assign({}, D, { bans: V.bans }), function () { reload("bans"); }));
        if (k === "visits") body.appendChild(visitsView(D));
        if (k === "stats") body.appendChild(statsReport(D));
        if (k === "reviews") body.appendChild(reviewsAdmin(D, q));
      });
    }
    show("queue");
  }


  // the look of a partner's store page: a ready look, their own colours or a background photo; saved at once
  function themeEditor(person, asAdmin) {
    var S = window.INFA_SHOP; if (!S) return h("<div></div>");
    var cur = Object.assign({}, person.store_theme || {}), keys = ["default", "white", "dark", "wood", "nature", "sand", "rose", "ocean", "custom"];
    var sw = keys.map(function (k) {
      var p = S.presets[k] || {}, c = k === "default" ? "#0a1430" : k === "custom" ? "conic-gradient(#e11d48,#f59e0b,#16a34a,#2563eb,#9333ea,#e11d48)" : p.bg;
      return '<button type="button" class="acc-sw" data-k="' + k + '"><i style="background:' + c + '">' + (p.accent ? '<em style="background:' + p.accent + '"></em>' : "") + "</i><span>" +
        (k === "default" ? T.thDefault : EN ? p.en : p.name) + "</span></button>";
    }).join("");
    var el = h('<div class="acc-card acc-theme"><h3 class="acc-h3">' + T.thTitle + '</h3><p class="acc-sub">' + T.thGuide + "</p>" +
      '<div class="acc-sws">' + sw + "</div>" +
      '<div class="acc-2 acc-theme__custom"><label>' + T.thBg + '<input type="color" name="bg" value="' + (cur.bg || "#f6f6f4") + '"></label><label>' + T.thAccent +
      '<input type="color" name="accent" value="' + (cur.accent || "#2563eb") + '"></label></div>' +
      '<div class="acc-theme__img" hidden><label class="infa-btn infa-btn--ghost">' + T.thPhoto + '<input type="file" accept="image/jpeg,image/png,image/webp" hidden></label>' +
      '<button type="button" class="infa-btn infa-btn--ghost" data-a="noimg" hidden>' + T.thNoPhoto + "</button></div>" +
      '<div class="acc-theme__pv"><div class="acc-theme__shop"><div class="acc-theme__hero"><b>' + esc(person.brand_ar || person.full_name || "—") + "</b><small>" + T.thPreview + "</small></div>" +
      '<div class="acc-theme__cards"><div><i></i><span></span><b>120 ' + (EN ? "SAR" : "ر.س") + '</b></div><div><i></i><span></span><b>85 ' + (EN ? "SAR" : "ر.س") + "</b></div></div></div></div>" +
      '<div class="acc-actions"><button type="button" class="infa-btn infa-btn--amber" data-a="save">' + T.thSave + "</button>" +
      '</div><p class="acc-note" hidden></p></div>');
    var shop = el.querySelector(".acc-theme__shop"), note = el.querySelector(".acc-note"), custom = el.querySelector(".acc-theme__custom");
    var file = el.querySelector('input[type="file"]'), noimg = el.querySelector('[data-a="noimg"]');
    function paint() {
      if (!cur.preset) cur.preset = "default";
      [].forEach.call(el.querySelectorAll(".acc-sw"), function (b) { b.setAttribute("aria-pressed", b.dataset.k === cur.preset ? "true" : "false"); });
      custom.hidden = cur.preset !== "custom";
      noimg.hidden = !cur.image;
      S.apply(shop, cur, cfg);
    }
    el.querySelector(".acc-sws").onclick = function (e) {
      var b = e.target.closest(".acc-sw"); if (!b) return; cur.preset = b.dataset.k;
      if (cur.preset === "custom") { cur.bg = el.querySelector('[name="bg"]').value; cur.accent = el.querySelector('[name="accent"]').value; } else { delete cur.bg; delete cur.accent; }
      paint();
    };
    ["bg", "accent"].forEach(function (k) { el.querySelector('[name="' + k + '"]').oninput = function () { cur[k] = this.value; paint(); }; });
    file.onchange = function () {
      var f = file.files[0]; if (!f) return; msg(note, T.thUploading);
      shrink(f, "images").then(function (g) {
        var ext = g.type === "image/webp" ? "webp" : g.type === "image/png" ? "png" : "jpg", path = person.id + "/theme/bg-" + Date.now().toString(36) + "." + ext;
        if (g.size > 2000000) throw new Error(T.thTooBig);
        return sb.storage.from("partner-logos").upload(path, g, { upsert: false, contentType: g.type }).then(function (r) { if (r.error) throw r.error; cur.image = path; note.hidden = true; paint(); });
      }).catch(function (e) { msg(note, fail(e), true); });
      file.value = "";
    };
    noimg.onclick = function () { delete cur.image; paint(); };
    el.querySelector('[data-a="save"]').onclick = function () {
      var b = this; b.disabled = true;
      delete cur.image;
      sb.rpc("set_store_theme", asAdmin ? { p_theme: cur, p_user: person.id } : { p_theme: cur }).then(function (r) {
        b.disabled = false; if (r.error) return msg(note, fail(r.error), true);
        person.store_theme = r.data; msg(note, T.thSaved);
      });
    };
    paint();
    return el;
  }
  var PEOPLE = [];
  // who owns the product (its store): the lab by default, or a registered partner picked by name, store or mobile
  function ownerPicker(cur) {
    var partners = PEOPLE.filter(function (p) { return p.role === "partner"; });
    function label(p) { return (p.brand_ar || p.full_name || p.email || "") + (p.brand_ar && p.full_name ? " · " + p.full_name : "") + (p.phone ? " · " + p.phone : ""); }
    var opts = '<option value="infa">' + T.ownLab + "</option>" + partners.map(function (p) {
      return '<option value="' + esc(p.id) + '"' + (p.id === cur ? " selected" : "") + ">" + esc(label(p)) + (p.active ? "" : " (" + T.ownInactive + ")") + "</option>";
    }).join("");
    var el = h('<div class="acc-owner"><input type="search" class="acc-owner__q" placeholder="' + T.ownFind + '" aria-label="' + T.ownFind + '">' +
      '<select name="owner_id">' + opts + '</select><small class="acc-owner__hint"></small></div>');
    var q = el.querySelector("input"), sel = el.querySelector("select"), hint = el.querySelector("small");
    q.addEventListener("input", function () {
      var v = q.value.trim(); if (!v) { hint.textContent = ""; return; }
      var hit = partners.filter(function (p) { return qmatch([p.brand_ar, p.brand_en, p.full_name, p.email, phoneForms(p.phone), p.maker_slug, p.handle].join(" "), v); });
      if (hit.length) { sel.value = hit[0].id; hint.textContent = fmt(T.ownFound, hit.length); }
      else hint.textContent = T.ownNone;
    });
    return el;
  }

  function reviewCard(r, owner, done, direct) {
    var pl = r.payload || {}, isProfile = r.kind === "profile";
    var fields = isProfile
      ? '<div class="acc-2">' + field(T.brandAr, input("brand_ar", pl.brand_ar, ' maxlength="40"'), "a_brand_ar") + field(T.brandEn, input("brand_en", pl.brand_en, ' dir="ltr" maxlength="40"'), "a_brand_en") + "</div>" +
        '<div class="acc-2">' + field(T.bioAr, area("bio_ar", pl.bio_ar, ' maxlength="400" rows="3"'), "a_bio") + field(T.bioEn, area("bio_en", pl.bio_en, ' dir="ltr" maxlength="400" rows="3"'), "a_bio") + "</div>" +
        field(T.handle, input("handle", pl.handle, ' dir="ltr" maxlength="30"'), "handle") +
        (owner && owner.maker_slug ? "" : field(T.makerSlug, input("slug", "", ' dir="ltr" pattern="[a-z0-9]+(-[a-z0-9]+)*" required'), "a_maker_slug")) +
        '<p class="acc-sub">' + T.socials + ": " + esc(Object.keys(pl.socials || {}).map(function (k) { return k + ": " + pl.socials[k]; }).join(" · ") || "—") + "</p>" +
        '<label class="acc-terms"><input type="checkbox" name="show_socials"' + (pl.show_socials ? " checked" : "") + "><span>" + T.showSocials + "</span></label>"
      : field(T.ownerField, '<div class="acc-owner-slot"></div>', "a_owner") +
        field(T.collection, colSelect(pl.collection, true), "collection") +
        '<div class="acc-2">' + field(T.nameAr, input("name_ar", pl.name_ar, ' maxlength="60"'), "a_name_ar") + field(T.nameEn, input("name_en", pl.name_en, ' dir="ltr" maxlength="60"'), "a_name_en") + "</div>" +
        '<div class="acc-2">' + field(T.tagAr, area("tagline_ar", pl.tagline_ar, ' maxlength="120"'), "a_tag") + field(T.tagEn, area("tagline_en", pl.tagline_en, ' dir="ltr" maxlength="120"'), "a_tag") + "</div>" +
        '<div class="acc-2">' + field(T.storyAr, area("story_ar", pl.story_ar, ' maxlength="1500" rows="4"'), "a_story") + field(T.storyEn, area("story_en", pl.story_en, ' dir="ltr" maxlength="1500" rows="4"'), "a_story") + "</div>" +
        '<div class="acc-2">' + field(T.featAr, area("feat_ar", (pl.features || []).map(function (x) { return x.ar; }).join("\n"), ' rows="4"'), "a_feat") +
        field(T.featEn, area("feat_en", (pl.features || []).map(function (x) { return x.en; }).join("\n"), ' dir="ltr" rows="4"'), "a_feat") + "</div>" +
        '<div class="acc-2">' + field(T.kwAr, input("keywords_ar", pl.keywords_ar, ' maxlength="200"'), "a_kw") + field(T.kwEn, input("keywords_en", pl.keywords_en, ' dir="ltr" maxlength="200"'), "a_kw") + "</div>" +
        field(T.video, input("video", pl.video, ' type="url" dir="ltr" maxlength="200" placeholder="https://youtu.be/…"'), "a_video") +
        '<div class="acc-2">' + field(T.ipT, select("ip", ipOpts(), pl.ip || ""), "a_ip") +
        field(T.ipNo, '<p class="acc-sub" dir="ltr" style="margin:0">' + esc(pl.ip_no || "—") + "</p>") + "</div>" +
        '<div class="acc-files" data-s="proof"></div>' + dealsBox(pl.deals || []) +
        field(T.saleT, select("sale_type", [["", "—"]].concat(saleOpts()), pl.sale_type || ""), "sale") +
        '<div class="acc-specs-slot"></div>' +
        '<div class="acc-2">' + field(T.price, input("price", pl.price, ' type="number" min="0"'), "a_price") +
        field(T.howMade, select("fulfillment", [["partner", T.madeA.partner], ["infa", T.madeA.infa], ["stock", T.madeA.stock]], pl.fulfillment || "partner"), "a_how") + "</div>" +
        '<div class="acc-2">' + field(T.leadDays, '<div class="acc-lead-slot"></div>', "a_lead") +
        field(T.stockQty, input("stock_qty", pl.stock_qty, ' type="number" min="0"'), "a_stock") + "</div>" +
        field(T.payoutPer, input("payout_per_unit", pl.payout_per_unit, ' type="number" min="0" step="0.01"'), "a_payout") +
        (r.slug ? "" : field(T.slug, input("slug", "", ' dir="ltr" pattern="[a-z0-9]+(-[a-z0-9]+)*" required'), "a_slug"));
    var card = h('<form class="acc-card acc-review acc-form"><div class="acc-card__head"><h3>' + esc(pl.name_ar || pl.brand_ar || r.slug || T.newProduct) + "</h3>" +
      '<span class="acc-badge is-' + r.status + '">' + (T.kind[r.kind] || r.kind) + "</span></div>" +
      '<p class="acc-sub">' + T.owner + ": " + esc(owner ? (owner.brand_ar || owner.full_name) : "—") + " · " + date(r.created_at) + "</p>" +
      (isProfile ? "" : '<p class="acc-sub">' + (pl.terms_accepted_at ? T.termsOk + " " + date(pl.terms_accepted_at) : T.termsNo) + "</p>") +
      fields + '<div class="acc-thumbs" data-s="img"></div><div class="acc-files" data-s="fil"></div>' +
      field(T.note, input("note", "", ' maxlength="300"'), "a_note") +
      '<div class="acc-actions"><button type="button" class="infa-btn infa-btn--amber" data-a="ok">' + T.approve + "</button>" +
      '<button type="button" class="infa-btn infa-btn--ghost" data-a="changes">' + T.askChanges + "</button>" +
      '<button type="button" class="infa-btn infa-btn--ghost" data-a="rejected">' + T.reject + "</button></div>" + guide("review") + '<p class="acc-note" hidden></p></form>');
    var specs = isProfile ? null : specBuilder(pl.spec_rows || rowsFromDims(pl.dims));
    if (specs) card.querySelector(".acc-specs-slot").replaceWith(specs.el);
    var ls = card.querySelector(".acc-lead-slot"); if (ls) ls.replaceWith(leadPicker(pl));
    var os = card.querySelector(".acc-owner-slot");
    if (os) os.replaceWith(ownerPicker(owner && owner.role === "partner" ? owner.id : null));
    if (!isProfile) {   // the owner can add new photos too (they are uploaded when you publish)
      var nz = h("<div>" + field(T.newImgs, dropzone("newimgs", "image/jpeg,image/png,image/webp", true, T.addImgs)) + "</div>").firstChild;
      card.querySelector('[data-s="img"]').after(nz); wireDrops(card);
      splitLine(card, function () { return card.price.value; });
    }
    if (direct) {   // editing a published product: one button, no accept/reject
      card.querySelector('[data-a="changes"]').remove(); card.querySelector('[data-a="rejected"]').remove();
      card.querySelector('[data-a="ok"]').textContent = T.saveLive;
      var g = card.querySelector(".acc-guide"); if (g) g.innerHTML = T.editGuide;
      [].forEach.call(card.querySelectorAll(".acc-sub"), function (x) { if (/INFA|إقرار|statement/.test(x.textContent)) x.remove(); });
      var nt = card.querySelector('[name="note"]'); if (nt) nt.closest("label").remove();
    }
    var imgs = isProfile ? (pl.logo_path ? [{ path: pl.logo_path, bucket: "partner-logos" }] : [])
      : (pl.images || []).map(function (i) { return i.path ? { path: i.path, bucket: "partner-files" } : { url: i.image }; });
    imgs.forEach(function (im, i) {
      var url = im.url || (im.bucket === "partner-logos" ? sb.storage.from("partner-logos").getPublicUrl(im.path).data.publicUrl : null);
      (url ? Promise.resolve({ data: { signedUrl: url } }) : sb.storage.from(im.bucket).createSignedUrl(im.path, 3600)).then(function (s) {
        if (!s.data) return;
        var box = h('<label class="acc-thumb"><img src="' + s.data.signedUrl + '" alt="">' +
          (isProfile ? "" : '<span><input type="checkbox" data-rm="' + i + '"> ' + T.removeImg + "</span>") + "</label>");
        card.querySelector('[data-s="img"]').appendChild(box);
      });
    });
    (pl.ip_proof || []).forEach(function (p) {
      sb.storage.from("partner-files").createSignedUrl(p, 3600).then(function (s) {
        if (s.data) card.querySelector('[data-s="proof"]').appendChild(h('<a class="acc-link" href="' + s.data.signedUrl + '" target="_blank" rel="noopener">' + T.ipProof + ": " + esc(p.split("/").pop()) + "</a>"));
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
      var txt = isProfile ? ["brand_ar", "brand_en", "bio_ar", "bio_en", "handle"]
        : ["name_ar", "name_en", "tagline_ar", "tagline_en", "story_ar", "story_en", "keywords_ar", "keywords_en", "fulfillment", "collection", "video", "ip"];
      txt.forEach(function (k) { if (f[k]) o[k] = f[k].value.trim(); });
      if (isProfile && f.show_socials) o.show_socials = f.show_socials.checked;
      if (!isProfile) {
        if (f.owner_id) o.owner_id = f.owner_id.value || "infa";
        o.deals = dealsRead(f); if (f.sale_type) o.sale_type = f.sale_type.value;
        ["price", "stock_qty"].forEach(function (k) { if (f[k].value !== "") o[k] = parseInt(f[k].value, 10); }); leadOut(f, o);
        if (f.payout_per_unit.value !== "") o.payout_per_unit = parseFloat(f.payout_per_unit.value);
        if (specs) { var sr = specs.read(); o.spec_rows = sr; if (sr.length || pl.spec_rows || pl.dims) o.specs = specsOut(sr); }
        var fa = lines(f.feat_ar.value), fe = lines(f.feat_en.value);
        o.features = fa.map(function (a, i) { return { ar: a, en: fe[i] || "" }; });
        if (pl.images) o.images = pl.images.map(function (im, i) {
          var rm = card.querySelector('[data-rm="' + i + '"]'); return Object.assign({}, im, { remove: !!(rm && rm.checked) });
        });
      }
      return o;
    }
    var title = pl.name_ar || pl.brand_ar || r.slug || "";
    card.querySelectorAll("[data-a]").forEach(function (b) {
      b.onclick = function () {
        var note = card.note ? card.note.value.trim() : "";
        if (b.dataset.a !== "ok") {
          ask(fmt(b.dataset.a === "rejected" ? T.qReject : T.qChanges, title), { danger: b.dataset.a === "rejected" }).then(function (ok) {
            if (!ok) return;
            sb.from("change_requests").update({ status: b.dataset.a, admin_note: note, decided_at: new Date().toISOString(), decided_by: me.id }).eq("id", r.id)
              .then(function (x) { if (x.error) return msg(n, fail(x.error), true); msg(n, T.saved); setTimeout(done, 900); });
          });
          return;
        }
        if (card.slug && card.slug.type !== "hidden" && !card.slug.checkValidity()) { card.slug.reportValidity(); return; }
        ask(fmt(direct ? T.qSaveLive : T.qApprove, title)).then(function (ok) {
        if (!ok) return;
        msg(n, T.publishing); card.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
        var o = overrides(), nz2 = card.querySelector('[name="newimgs"]');
        upload(nz2 ? nz2.files : [], "partner-files", "images").then(function (added) {
          if (added.length) o.images = (o.images || []).concat(added.map(function (pth) { return { path: pth, alt_ar: o.name_ar || "", alt_en: o.name_en || "" }; }));
          return call("publish-product", direct ? { direct: true, slug: r.slug, publish: true, overrides: o }
            : { request_id: r.id, slug: card.slug ? card.slug.value.trim() : undefined, publish: true, overrides: o });
        })
          .then(function () {
            if (r.kind !== "profile" || direct || !r.owner_id) return;
            return sb.from("products").select("slug").eq("owner_id", r.owner_id).eq("stage", "live").then(function (q) {
              return (q.data || []).reduce(function (ch, p) {
                return ch.then(function () { return call("publish-product", { direct: true, slug: p.slug, publish: true, overrides: {} }).catch(function () {}); });
              }, Promise.resolve());
            });
          })
          .then(function () {
            if (note && r.id) sb.from("change_requests").update({ admin_note: note }).eq("id", r.id);
            msg(n, T.published); setTimeout(done, 1500);
          }).catch(function (e) { msg(n, fail(e), true); card.querySelectorAll("button").forEach(function (x) { x.disabled = false; }); });
        });
      };
    });
    return card;
  }

  function adminOrders(D, who, person, done) {
    var wrap = h("<div></div>");
    var today = new Date();
    var prodOpts = D.products.map(function (p) { return [p.slug, (p.name_ar || p.slug) + " · " + who(p.owner_id)]; });
    var f = h('<form class="acc-card acc-form"><h3 style="margin:0">' + T.newOrder + "</h3>" + '<p class="acc-guide">' + T.newOrderGuide + "</p>" +
      '<div class="acc-2">' + field(T.whichProduct, select("slug", prodOpts, prodOpts[0] ? prodOpts[0][0] : ""), "a_o_product") + field(T.qty, input("qty", "1", ' type="number" min="1" max="999" required'), "a_o_qty") + "</div>" +
      '<div class="acc-2">' + field(T.channel, select("channel", Object.keys(T.channels).map(function (k) { return [k, T.channels[k]]; }), "whatsapp"), "a_o_channel") +
      field(T.fulfiller, select("fulfiller", [["partner", T.madeA.partner], ["infa", T.madeA.infa], ["stock", T.madeA.stock]], "partner"), "a_o_fulfiller") + "</div>" +
      '<div class="acc-2">' + field(T.dueDate, input("due_date", "", ' type="date"'), "a_o_due") + field(T.payoutTotal, input("payout_total", "", ' type="number" min="0" step="0.01"'), "a_o_payout") + "</div>" +
      '<div class="acc-2">' + field(T.customer, input("customer", "", ' maxlength="80"'), "a_o_customer") + field(T.contact, input("contact", "", ' maxlength="80"'), "a_o_contact") + "</div>" +
      field(T.privateNote, input("note", "", ' maxlength="300"'), "a_o_note") + '<p class="acc-split"></p>' +
      '<button class="infa-btn infa-btn--amber" type="submit">' + T.save + '</button><p class="acc-note" hidden></p></form>');
    var prices = {};
    function total() {
      var line = f.querySelector(".acc-split"), price = Number(prices[f.slug.value] || 0), qty = Number(f.qty.value || 1), part = Number(f.payout_total.value || 0);
      line.textContent = price ? fmt(T.splitO, money(price * qty), money(part), money(price * qty - part)) : "";
      line.classList.toggle("is-bad", price > 0 && part > price * qty);
    }
    cat().then(function (c) { c.forEach(function (x) { prices[x.slug] = x.price; }); total(); });
    f.payout_total.addEventListener("input", total);
    function prefill() {
      var p = D.products.find(function (x) { return x.slug === f.slug.value; }); if (!p) return;
      f.fulfiller.value = p.fulfillment || "partner";
      var d = new Date(today.getTime() + (p.lead_days || 7) * 864e5); f.due_date.value = d.toISOString().slice(0, 10);
      f.payout_total.value = (Number(p.payout_per_unit || 0) * Number(f.qty.value || 1)) || "";
      total();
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
        " · " + (T.madeA[o.fulfiller] || "") + " · " + T.deliverBy + " " + date(o.due_date) + "</small>" +
        '<p class="acc-sub">' + esc([pv.customer, pv.contact, pv.note].filter(Boolean).join(" · ") || "") + "</p></div>" +
        '<div class="acc-actions">' + select("status", Object.keys(T.ostatus).map(function (k) { return [k, T.ostatus[k]]; }), o.status) +
        '<span class="acc-badge is-p-' + o.payout_status + '">' + T.pDue + ": " + money(o.payout_total) + " · " + (T.pstatus[o.payout_status] || "") + "</span></div></li>");
      li.querySelector("select").onchange = function (e) {
        var sel = e.target, v = sel.value;
        ask(fmt(T.qStatus, o.id, T.ostatus[v])).then(function (ok) {
          if (!ok) { sel.value = o.status; return; }
          sb.from("orders").update({ status: v, updated_at: new Date().toISOString() }).eq("id", o.id).then(function () { o.status = v; });
        });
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
        pay.onclick = function () { ask(fmt(T.qPaid, money(o.payout_total))).then(function (ok) { if (ok) sb.from("orders").update({ payout_status: "paid", paid_at: new Date().toISOString() }).eq("id", o.id).then(done); }); };
        acts.appendChild(pay);
      }
      list.appendChild(li);
    });
    wrap.appendChild(h(guide("orders")));
    wrap.appendChild(list);
    return wrap;
  }

  var TZC = { "Asia/Riyadh": "SA", "Asia/Dubai": "AE", "Asia/Kuwait": "KW", "Asia/Qatar": "QA", "Asia/Bahrain": "BH", "Asia/Muscat": "OM",
    "Africa/Cairo": "EG", "Asia/Amman": "JO", "Asia/Baghdad": "IQ", "Asia/Beirut": "LB", "Asia/Damascus": "SY", "Asia/Aden": "YE", "Africa/Khartoum": "SD",
    "Africa/Casablanca": "MA", "Africa/Algiers": "DZ", "Africa/Tunis": "TN", "Africa/Tripoli": "LY", "Asia/Gaza": "PS", "Asia/Hebron": "PS", "Europe/Istanbul": "TR",
    "Europe/London": "GB", "Europe/Berlin": "DE", "Europe/Paris": "FR", "Asia/Karachi": "PK", "Asia/Kolkata": "IN", "Asia/Calcutta": "IN", "Asia/Dhaka": "BD",
    "Asia/Manila": "PH", "Asia/Jakarta": "ID", "Africa/Addis_Ababa": "ET", "Africa/Nairobi": "KE",
    "Europe/Madrid": "ES", "Europe/Rome": "IT", "Europe/Amsterdam": "NL", "Europe/Brussels": "BE", "Europe/Vienna": "AT", "Europe/Zurich": "CH", "Europe/Stockholm": "SE", "Europe/Dublin": "IE",
    "Europe/Moscow": "RU", "Europe/Athens": "GR", "Asia/Nicosia": "CY", "Asia/Tehran": "IR", "Asia/Kabul": "AF", "Asia/Tashkent": "UZ", "Asia/Baku": "AZ",
    "Asia/Shanghai": "CN", "Asia/Hong_Kong": "HK", "Asia/Tokyo": "JP", "Asia/Seoul": "KR", "Asia/Singapore": "SG", "Asia/Kuala_Lumpur": "MY", "Asia/Bangkok": "TH", "Asia/Colombo": "LK", "Asia/Kathmandu": "NP",
    "Africa/Lagos": "NG", "Africa/Johannesburg": "ZA", "Africa/Mogadishu": "SO", "Africa/Djibouti": "DJ", "Africa/Nouakchott": "MR",
    "America/New_York": "US", "America/Chicago": "US", "America/Denver": "US", "America/Los_Angeles": "US", "America/Phoenix": "US", "America/Detroit": "US", "America/Toronto": "CA", "America/Vancouver": "CA",
    "America/Mexico_City": "MX", "America/Sao_Paulo": "BR", "America/Argentina/Buenos_Aires": "AR", "America/Bogota": "CO", "America/Lima": "PE", "America/Santiago": "CL",
    "Australia/Sydney": "AU", "Australia/Melbourne": "AU", "Australia/Perth": "AU", "Pacific/Auckland": "NZ" };
  var GCC = ["SA", "AE", "KW", "QA", "BH", "OM"];
  function regionName(cc) { try { return new Intl.DisplayNames([EN ? "en" : "ar"], { type: "region" }).of(cc); } catch (e) { return cc; } }
  // one row per country (several time zones can be one country); the six Gulf countries always show, even at 0
  function countryRows(rows) {
    var m = {}, add = function (k, n) { m[k] = (m[k] || 0) + n; };
    GCC.forEach(function (cc) { m[regionName(cc)] = 0; });
    (rows || []).forEach(function (r) { add(countryName(r.k), Number(r.n || 0)); });
    var gcc = GCC.map(regionName);
    return Object.keys(m).map(function (k) { return { k: k, n: m[k] }; })
      .sort(function (a, b) { return (b.n - a.n) || (gcc.indexOf(a.k) > -1 ? -1 : 0) - (gcc.indexOf(b.k) > -1 ? -1 : 0); });
  }
  var SOUTH = /^America\/(Sao_Paulo|Argentina|Buenos_Aires|Bogota|Lima|Santiago|Caracas|La_Paz|Montevideo|Asuncion|Guayaquil|Cayenne|Paramaribo|Guyana|Belem|Fortaleza|Recife|Manaus|Bahia|Cuiaba|Porto_Velho|Rio_Branco|Boa_Vista|Maceio|Araguaina|Campo_Grande|Santarem|Noronha|Punta_Arenas)/;
  var CONT = EN ? { as: "Asia", af: "Africa", eu: "Europe", na: "North America", sa: "South America", oc: "Australia and Oceania", an: "Antarctica", x: "Unknown" }
               : { as: "آسيا", af: "أفريقيا", eu: "أوروبا", na: "أمريكا الشمالية", sa: "أمريكا الجنوبية", oc: "أستراليا وأوقيانوسيا", an: "القارة القطبية الجنوبية", x: "غير معروف" };
  function continentRows(rows) {
    var m = {};
    (rows || []).forEach(function (r) {
      var tz = String(r.k || ""), c = /^Asia\/|^Indian\//.test(tz) ? "as" : /^Africa\//.test(tz) ? "af" : /^Europe\/|^Atlantic\/(Canary|Madeira|Azores|Faroe|Reykjavik)/.test(tz) ? "eu"
        : SOUTH.test(tz) ? "sa" : /^America\/|^US\/|^Canada\//.test(tz) ? "na" : /^Australia\/|^Pacific\//.test(tz) ? "oc" : /^Antarctica\//.test(tz) ? "an" : "x";
      m[c] = (m[c] || 0) + Number(r.n || 0);
    });
    return Object.keys(CONT).filter(function (c) { return (c !== "x" && c !== "an") || m[c]; }).map(function (c) { return { k: CONT[c], n: m[c] || 0 }; }).sort(function (a, b) { return b.n - a.n; });
  }
  function same(k) { return k; }
  function countryName(tz) {
    if (!tz || /^(Etc\/|UTC|GMT|Universal|Zulu)/.test(tz)) return EN ? "Unknown" : "غير معروف";
    var cc = TZC[tz]; if (!cc) return tz ? (/^America\//.test(tz) ? (EN ? "Americas" : "الأمريكتين") : tz.split("/").pop().replace(/_/g, " ")) : "—";
    try { return new Intl.DisplayNames([EN ? "en" : "ar"], { type: "region" }).of(cc); } catch (e) { return cc; }
  }
  var SRC = { "app": EN ? "The INFA app" : "تطبيق المعمل", "google-ads": EN ? "Google Ads" : "إعلانات قوقل", "tiktok-ads": EN ? "TikTok ads" : "إعلانات تيك توك", "snapchat-ads": EN ? "Snapchat ads" : "إعلانات سناب",
    "x-ads": EN ? "X ads" : "إعلانات X", "google": EN ? "Google" : "قوقل", "yahoo": "Yahoo", "duckduckgo": "DuckDuckGo", "yandex": "Yandex", "telegram": EN ? "Telegram" : "تيليجرام", "bing": "Bing", "t.co": "X", "x.com": "X", "twitter": "X", "tiktok": EN ? "TikTok" : "تيك توك",
    "instagram": EN ? "Instagram" : "انستقرام", "snapchat": EN ? "Snapchat" : "سناب شات", "facebook": EN ? "Facebook" : "فيسبوك", "youtube": EN ? "YouTube" : "يوتيوب",
    "linkedin": "LinkedIn", "whatsapp": EN ? "WhatsApp" : "واتساب", "salla": EN ? "Salla store" : "متجر سلة", "infa-ksa.com": EN ? "Salla store (infa-ksa.com)" : "متجر سلة (infa-ksa.com)" };
  var SHARE = { whatsapp: EN ? "WhatsApp" : "واتساب", x: "X", telegram: EN ? "Telegram" : "تيليجرام", snapchat: EN ? "Snapchat" : "سناب شات", copy: EN ? "copied link" : "رابط منسوخ", app: EN ? "phone share menu" : "قائمة المشاركة بالجوال" };
  function srcName(k) {
    if (!k) return T.vT.direct;
    if (/^share-/.test(k)) return T.vT.gShare + " · " + (SHARE[k.slice(6)] || k.slice(6));
    if (/^partner-/.test(k)) {
      var ps = k.slice(8), who = PEOPLE.filter(function (x) { return x.maker_slug === ps; })[0];
      return T.vT.gPartner + " · " + (who ? (who.brand_ar || who.full_name) : ps);
    }
    if (/-app$/.test(k)) { var base = k.replace(/-app$/, ""); return (SRC[base] || base) + " · " + T.vT.inApp; }
    var low = k.toLowerCase(), hit = Object.keys(SRC).filter(function (x) { return low.indexOf(x) > -1; })[0];
    return hit ? SRC[hit] + (SRC[hit] === k ? "" : " · " + k) : k;
  }
  function group(k) {
    var low = String(k || "").toLowerCase();
    if (!low) return "direct";
    if (low === "app") return "app";
    if (/^partner-/.test(low)) return "partner";
    if (/^share-/.test(low)) return "share";
    if (/-ads$/.test(low)) return "ads";
    if (/google|bing|yahoo|duckduckgo|yandex|baidu|ecosia/.test(low)) return "search";
    if (/tiktok|instagram|snapchat|facebook|t\.co|x\.com|twitter|^x(-|$)|youtube|linkedin|telegram|whatsapp|threads/.test(low)) return "social";
    return "sites";
  }
  function groups(rows) {
    var g = {}; (rows || []).forEach(function (r) { var k = group(r.k); g[k] = (g[k] || 0) + Number(r.n || 0); });
    return Object.keys(g).map(function (k) { return { k: k, n: g[k] }; }).sort(function (a, b) { return b.n - a.n; });
  }
  function bars(title, rows, label) {
    if (!rows || !rows.length) return "";
    var max = Math.max(1, Math.max.apply(null, rows.map(function (r) { return r.n; })));
    return '<div class="acc-card acc-vbox"><h3 class="acc-h3">' + title + "</h3>" + rows.map(function (r) {
      return '<div class="acc-vrow"><span class="acc-vrow__k" title="' + esc(r.k || "") + '">' + esc(label(r.k)) + '</span><span class="acc-vrow__bar"><i style="width:' +
        Math.max(3, Math.round(r.n / max * 100)) + '%"></i></span><b>' + r.n.toLocaleString(EN ? "en-US" : "ar-SA") + "</b></div>";
    }).join("") + "</div>";
  }
  function nf(n) { return Number(n || 0).toLocaleString(EN ? "en-US" : "ar-SA"); }
  function visitsView(D) {
    var wrap = h('<div class="acc-visits"><div class="acc-filters"><label>' + T.vT.days + " " + select("days", [[7, fmt(T.vT.d, 7)], [30, fmt(T.vT.d, 30)], [90, fmt(T.vT.d, 90)], [365, fmt(T.vT.d, 365)]], 30) +
      '</label></div><div class="acc-vbody"><p class="acc-msg">' + T.loading + '</p></div><p class="acc-guide">' + T.vT.note + "</p></div>");
    var out = wrap.querySelector(".acc-vbody"), sel = wrap.querySelector("select");
    function pageName(path) {
      var m = path.match(/^\/(en\/)?store\/([a-z0-9-]+)\/$/), p = m && D.products.find(function (x) { return x.slug === m[2]; });
      var names = { "/": EN ? "Home" : "الرئيسية", "/store/": EN ? "Store" : "المتجر", "/search/": EN ? "Search" : "البحث" };
      return (p ? (p.name_ar || p.slug) + " · " : names[path.replace(/^\/en\//, "/")] ? names[path.replace(/^\/en\//, "/")] + " · " : "") + path;
    }
    function load() {
      out.innerHTML = '<p class="acc-msg">' + T.loading + "</p>";
      sb.rpc("visit_stats", { p_days: parseInt(sel.value, 10) }).then(function (r) {
        if (r.error) { out.innerHTML = '<p class="acc-msg">' + esc(fail(r.error)) + "</p>"; return; }
        var v = r.data || {}, days = v.days || [];
        if (!v.total) { out.innerHTML = '<p class="acc-msg">' + T.vT.none + "</p>"; return; }
        var max = Math.max.apply(null, days.map(function (d) { return d.views; }).concat([1]));
        var nf = function (n) { return Number(n || 0).toLocaleString(EN ? "en-US" : "ar-SA"); };
        out.innerHTML = '<div class="acc-nums"><div><b>' + nf(v.unique) + "</b><small>" + T.vT.people + "</small></div><div><b>" + nf(v.total) + "</b><small>" + T.vT.views +
          "</small></div><div><b>" + nf(Math.round(v.total / Math.max(1, days.length))) + "</b><small>" + T.vT.perDay + "</small></div></div>" +
          '<div class="acc-card acc-vbox"><h3 class="acc-h3">' + T.vT.perDay + '</h3><div class="acc-vchart">' + days.map(function (d) {
            return '<span title="' + esc(d.day + " · " + d.views + " / " + d.visitors) + '"><i style="height:' + Math.max(2, Math.round(d.views / max * 100)) + '%"></i></span>';
          }).join("") + "</div></div>" +
          '<div class="acc-vgrid">' + bars(T.vT.groups, groups(v.sources), function (k) { return T.vT.g[k] || k; }) + bars(T.vT.sources, v.sources, srcName) + bars(T.vT.pages, v.pages, pageName) +
          bars(T.vT.countries, countryRows(v.countries), same) + bars(T.vT.continents, continentRows(v.countries), same) + bars(T.vT.devices, v.devices, function (k) { return T.vT.dev[k] || k || "—"; }) +
          bars(T.vT.langs, v.langs, function (k) { return k || "—"; }) + "</div>";
      });
    }
    sel.onchange = load; load();
    var now = h('<div class="acc-recent"></div>'); wrap.insertBefore(now, wrap.firstChild);
    sb.rpc("platform_stats").then(function (r) { if (!r.error && r.data) now.innerHTML = recentTiles(r.data.visits || {}); });
    return wrap;
  }
  function recentTiles(v) {
    return '<h3 class="acc-h3">' + T.sT.now + '</h3><div class="acc-tiles acc-tiles--4">' + [["h1", "u1", T.sT.h1], ["h6", "u6", T.sT.h6], ["h12", "u12", T.sT.h12], ["h24", "u24", T.sT.h24]].map(function (x) {
      return '<div class="acc-tile"><small>' + x[2] + "</small><b>" + nf(v[x[1]]) + "</b><span>" + T.sT.visitors + " · " + nf(v[x[0]]) + " " + T.sT.views + "</span></div>";
    }).join("") + "</div>";
  }
  // ---- one-page statistics report: everything in numbers, to read at a glance, screenshot or share
  function statsReport(D) {
    var wrap = h('<div class="acc-report-wrap"><div class="acc-actions acc-report__btns"><button type="button" class="infa-btn infa-btn--amber" data-a="copy">' + T.sT.copy +
      '</button><button type="button" class="infa-btn infa-btn--ghost" data-a="share">' + T.sT.share + '</button><button type="button" class="infa-btn infa-btn--ghost" data-a="print">' + T.sT.print +
      '</button></div><p class="acc-note" hidden></p><div class="acc-report"><p class="acc-msg">' + T.loading + "</p></div></div>");
    var box = wrap.querySelector(".acc-report"), note = wrap.querySelector(".acc-note"), summary = "";
    Promise.all([sb.rpc("platform_stats"), fetch("/store/catalog.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; })]).then(function (res) {
      var r = res[0]; if (r.error) { box.innerHTML = '<p class="acc-msg">' + esc(fail(r.error)) + "</p>"; return; }
      var d = r.data || {}, v = d.visits || {}, u = d.users || {}, pr = d.products || {}, o = d.orders || {}, rv = d.reviews || {};
      var price = {}, name = {}; (res[1] || []).forEach(function (c) { price[c.slug] = Number(c.price) || 0; name[c.slug] = c.name_ar || c.slug; });
      D.products.forEach(function (p) { if (!name[p.slug]) name[p.slug] = p.name_ar || p.slug; });
      var revenue = (o.by_product || []).reduce(function (a, x) { return a + (price[x.slug] || 0) * Number(x.qty || 0); }, 0);
      var day = function (t) { return t ? new Date(t).toLocaleDateString(EN ? "en-GB" : "ar-SA", { year: "numeric", month: "long", day: "numeric" }) : "—"; };
      var tiles = [
        [T.sT.visitorsAll, v.unique, fmt(T.sT.since, day(d.since))], [T.sT.pageViews, v.total, ""], [T.sT.visitors30, v.u30, nf(v.d30) + " " + T.sT.views],
        [T.sT.visitors7, v.u7, nf(v.d7) + " " + T.sT.views], [T.sT.sales, o.sales, fmt(T.sT.last30, nf(o.sales_30))], [T.sT.pieces, o.pieces, fmt(T.sT.delivered, nf(o.delivered))],
        [T.sT.revenue, revenue, T.sT.sar], [T.sT.requests, o.requests, fmt(T.sT.last30, nf(o.requests_30))], [T.sT.partners, u.partners, fmt(T.sT.activeN, nf(u.active_partners))],
        [T.sT.brands, u.brands, fmt(T.sT.new30, nf(u.new_30))], [T.sT.productsLive, pr.live, fmt(T.sT.ofAll, nf(pr.all))], [T.sT.productViews, pr.views, ""],
        [T.sT.rating, rv.avg ? Number(rv.avg).toFixed(1) + " ★" : "—", fmt(T.sT.reviewsN, nf(rv.count))], [T.sT.payPaid, o.payout_paid, fmt(T.sT.payDue, nf(o.payout_due))]];
      var months = v.months || [], mmax = Math.max.apply(null, months.map(function (m) { return m.visitors; }).concat([1]));
      var top = (o.by_product || []).slice(0, 8).map(function (x) { return { k: name[x.slug] || x.slug, n: Number(x.qty) }; });
      box.innerHTML = '<div class="acc-report__head"><img src="/logo-lab.webp" alt=""><div><b>' + T.sT.title + "</b><small>lab.infa-ksa.com · " + day(d.generated_at) + "</small></div></div>" +
        recentTiles(v) +
        '<h3 class="acc-h3">' + T.sT.main + '</h3><div class="acc-tiles">' + tiles.map(function (t) {
          return '<div class="acc-tile"><small>' + t[0] + "</small><b>" + (typeof t[1] === "string" ? esc(t[1]) : nf(t[1])) + "</b>" + (t[2] ? "<span>" + t[2] + "</span>" : "") + "</div>";
        }).join("") + "</div>" +
        (months.length ? '<div class="acc-card acc-vbox"><h3 class="acc-h3">' + T.sT.byMonth + '</h3><div class="acc-mchart">' + months.map(function (m) {
          return '<span><em>' + nf(m.visitors) + '</em><i style="height:' + Math.max(3, Math.round(m.visitors / mmax * 100)) + '%"></i><small>' + m.m.slice(5) + "/" + m.m.slice(2, 4) + "</small></span>";
        }).join("") + "</div></div>" : "") +
        '<div class="acc-vgrid">' + bars(T.vT.groups, groups(v.sources), function (k) { return T.vT.g[k] || k; }) + bars(T.vT.sources, (v.sources || []).slice(0, 10), srcName) +
        bars(T.vT.devices, v.devices, function (k) { return T.vT.dev[k] || k || "—"; }) + bars(T.vT.countries, countryRows(v.countries), same) + bars(T.vT.continents, continentRows(v.countries), same) +
        bars(T.sT.topProducts, top, function (k) { return k; }) + "</div>" +
        '<p class="acc-report__foot">' + T.sT.foot + "</p>";
      summary = [T.sT.title + " — " + day(d.generated_at), "",
        T.sT.visitorsAll + ": " + nf(v.unique) + " (" + T.sT.pageViews + ": " + nf(v.total) + ")",
        T.sT.visitors30 + ": " + nf(v.u30), T.sT.h24 + ": " + nf(v.u24) + " " + T.sT.visitors,
        T.sT.sales + ": " + nf(o.sales) + " · " + T.sT.pieces + ": " + nf(o.pieces), T.sT.revenue + ": " + nf(revenue) + " " + T.sT.sar,
        T.sT.requests + ": " + nf(o.requests), T.sT.partners + ": " + nf(u.partners) + " · " + T.sT.brands + ": " + nf(u.brands),
        T.sT.productsLive + ": " + nf(pr.live), T.sT.rating + ": " + (rv.avg ? Number(rv.avg).toFixed(1) + "/5 (" + nf(rv.count) + ")" : "—"), "", "https://lab.infa-ksa.com"].join("\n");
    });
    wrap.querySelector('[data-a="copy"]').onclick = function () {
      if (!summary) return;
      (navigator.clipboard ? navigator.clipboard.writeText(summary) : Promise.reject()).then(function () { msg(note, T.sT.copied); }, function () { window.prompt("", summary); });
    };
    wrap.querySelector('[data-a="share"]').onclick = function () {
      if (!summary) return;
      if (navigator.share) navigator.share({ title: T.sT.title, text: summary }).catch(function () {});
      else wrap.querySelector('[data-a="copy"]').click();
    };
    wrap.querySelector('[data-a="print"]').onclick = function () { document.body.classList.add("acc-printing"); window.print(); setTimeout(function () { document.body.classList.remove("acc-printing"); }, 500); };
    return wrap;
  }
  function reviewsAdmin(D, q) {
    var wrap = h('<div><p class="acc-guide" style="margin:0 0 12px">' + T.rT.guide + '</p><ul class="acc-list"><li>' + T.loading + "</li></ul></div>"), list = wrap.querySelector("ul");
    function pname(slug) { var p = D.products.find(function (x) { return x.slug === slug; }); return p ? (p.name_ar || slug) : slug; }
    function load() {
      sb.from("product_reviews").select("*").order("created_at", { ascending: false }).limit(300).then(function (r) {
        var rows = (r.data || []).filter(function (x) { return !q || qmatch([x.name, x.body, pname(x.slug), x.slug].join(" "), q); });
        rows.sort(function (a, b) { return (a.status === "pending" ? 0 : 1) - (b.status === "pending" ? 0 : 1); });
        list.innerHTML = rows.length ? "" : "<li>" + (q ? T.findNone : T.rT.none) + "</li>";
        rows.forEach(function (x) {
          var li = h('<li class="acc-req"><div><b>' + esc(x.name) + ' <span class="acc-stars">' + "★★★★★".slice(0, x.rating) + "☆☆☆☆☆".slice(0, 5 - x.rating) + "</span></b>" +
            "<small> · " + esc(pname(x.slug)) + " · " + date(x.created_at) + '</small><p class="acc-sub" style="white-space:pre-line"></p></div>' +
            '<div class="acc-actions"><span class="acc-badge is-' + (x.status === "approved" ? "approved" : x.status === "pending" ? "pending" : "rejected") + '">' + T.rT[x.status] + "</span></div></li>");
          li.querySelector("p").textContent = x.body || "";
          [x.photo, x.photo2].filter(Boolean).forEach(function (ph) {
            var url = cfg.url + "/storage/v1/object/public/review-photos/" + ph;
            li.querySelector("div").appendChild(h('<a class="acc-rvph" href="' + esc(url) + '" target="_blank" rel="noopener"><img src="' + esc(url) + '" alt="" loading="lazy"></a>'));
          });
          var acts = li.querySelector(".acc-actions");
          function btn(label, cls, fn) { var b = h('<button type="button" class="infa-btn ' + cls + '">' + label + "</button>"); b.onclick = fn; acts.appendChild(b); }
          function set(st) { sb.from("product_reviews").update({ status: st }).eq("id", x.id).then(load); }
          if (x.status !== "approved") btn(T.rT.approve, "infa-btn--amber", function () { set("approved"); });
          if (x.status !== "hidden") btn(T.rT.hide, "infa-btn--ghost", function () { set("hidden"); });
          btn(T.rT.edit, "infa-btn--ghost", function () {
            if (li.querySelector(".acc-rvedit")) return;
            var fm = h('<form class="acc-form acc-rvedit" style="flex-basis:100%;margin-top:10px"><div class="acc-2">' +
              field(T.rT.rName, input("name", x.name, ' maxlength="40" required')) +
              field(T.rT.rStars, select("rating", [[5, "★★★★★"], [4, "★★★★☆"], [3, "★★★☆☆"], [2, "★★☆☆☆"], [1, "★☆☆☆☆"]], x.rating)) + "</div>" +
              field(T.rT.rBody, area("body", x.body, ' maxlength="600" rows="3"')) +
              (x.photo ? '<label class="acc-check"><input type="checkbox" name="nophoto"> ' + T.rT.rNoPhoto + "</label>" : "") +
              '<div class="acc-actions"><button class="infa-btn infa-btn--amber" type="submit">' + T.save + '</button><button type="button" class="infa-btn infa-btn--ghost" data-x>' + T.no + '</button></div><p class="acc-note" hidden></p></form>');
            fm.querySelector("[data-x]").onclick = function () { fm.remove(); };
            fm.onsubmit = function (e) {
              e.preventDefault(); var n = fm.querySelector(".acc-note"), name = fm.elements["name"].value.trim();
              if (name.length < 2) return msg(n, T.rT.rName, true);
              var upd = { name: name, rating: parseInt(fm.elements["rating"].value, 10), body: fm.elements["body"].value.trim() };
              var drop = fm.elements["nophoto"] && fm.elements["nophoto"].checked;
              if (drop) { upd.photo = ""; upd.photo2 = ""; sb.storage.from("review-photos").remove([x.photo, x.photo2].filter(Boolean)); }
              sb.from("product_reviews").update(upd).eq("id", x.id)
                .then(function (r) { if (r.error) return msg(n, fail(r.error), true); msg(n, T.rT.rSaved); setTimeout(load, 600); });
            };
            li.style.flexWrap = "wrap"; li.appendChild(fm); fm.elements["name"].focus();
          });
          btn(T.rT.del, "acc-btn-danger", function () { ask(T.rT.qDel, { danger: true, ok: T.rT.del }).then(function (ok) { if (!ok) return; if (x.photo || x.photo2) sb.storage.from("review-photos").remove([x.photo, x.photo2].filter(Boolean)); sb.from("product_reviews").delete().eq("id", x.id).then(load); }); });
          list.appendChild(li);
        });
      });
    }
    load();
    return wrap;
  }

  function linkForm(D, done) {
    var owners = D.people.filter(function (p) { return p.role === "partner"; });
    var lf = h('<form class="acc-card acc-form" style="margin-top:16px"><h3 style="margin:0">' + T.link + "</h3>" + guide("link") +
      '<div class="acc-2">' + field(T.productSlug, '<select name="slug" required><option value="">' + T.choose + "</option></select>", "a_l_slug") +
      field(T.chooseOwner, select("owner", owners.map(function (p) { return [p.id, p.brand_ar || p.full_name || p.email]; }), ""), "a_l_owner") + "</div>" +
      '<div class="acc-2">' + field(T.nameAr, input("name_ar", "", ' maxlength="60"'), "a_l_name") + field(T.nameEn, input("name_en", "", ' dir="ltr" maxlength="60"'), "a_l_name") + "</div>" +
      '<div class="acc-2">' + field(T.howMade, select("fulfillment", [["partner", T.madeA.partner], ["infa", T.madeA.infa], ["stock", T.madeA.stock]], "infa"), "a_how") +
      field(T.leadDays, '<div class="acc-lead-slot"></div>', "a_lead") + "</div>" +
      '<div class="acc-2">' + field(T.stockQty, input("stock_qty", "0", ' type="number" min="0"'), "a_stock") + field(T.payoutPer, input("payout_per_unit", "0", ' type="number" min="0" step="0.01"'), "a_payout") + "</div>" +
      '<button class="infa-btn infa-btn--main" type="submit">' + T.linkBtn + '</button><p class="acc-note" hidden></p></form>');
    lf.querySelector(".acc-lead-slot").replaceWith(leadPicker({}));
    var lprice = {};
    cat().then(function (c) {
      c.forEach(function (x) {
        lprice[x.slug] = x.price;
        lf.slug.appendChild(h('<option value="' + esc(x.slug) + '">' + esc(x.name_ar || x.slug) + (x.brand ? " · " + esc(x.brand) : "") + "</option>"));
      });
    });
    lf.slug.addEventListener("change", function () {
      var x = D.products.find(function (p) { return p.slug === lf.slug.value; }), o = lf.slug.selectedOptions[0];
      lf.name_ar.value = x && x.name_ar ? x.name_ar : (o && o.value ? o.textContent.split(" · ")[0] : "");
      if (x) {
        if (x.owner_id) lf.owner.value = x.owner_id;
        ["fulfillment", "stock_qty", "payout_per_unit"].forEach(function (k) { if (x[k] != null) lf[k].value = x[k]; });
        var lp = leadPicker({ lead_days: x.lead_days }); lf.querySelector(".acc-lead").replaceWith(lp);
      }
    });
    splitLine(lf, function () { return lprice[lf.slug.value]; });
    lf.onsubmit = function (e) {
      e.preventDefault(); var n = lf.querySelector(".acc-note");
      var row = { slug: lf.slug.value.trim(), owner_id: lf.owner.value || null, stage: "live", fulfillment: lf.fulfillment.value,
        lead_days: parseInt(lf.lead_days.value || "0", 10) || 0, stock_qty: parseInt(lf.stock_qty.value || "0", 10),
        payout_per_unit: parseFloat(lf.payout_per_unit.value || "0"), updated_at: new Date().toISOString() };
      if (lf.name_ar.value.trim()) row.name_ar = lf.name_ar.value.trim();
      if (lf.name_en.value.trim()) row.name_en = lf.name_en.value.trim();
      sb.from("products").upsert(row).then(function (r) {
        if (r.error) return msg(n, fail(r.error), true);
        var owner = D.people.find(function (p) { return p.id === row.owner_id; });
        if (!owner) { msg(n, T.saved); setTimeout(done, 800); return; }
        msg(n, T.publishing);
        call("publish-product", { direct: true, slug: row.slug, publish: true, overrides: {} })
          .then(function () { msg(n, T.linkedShown); setTimeout(done, 2500); }).catch(function (e) { msg(n, fail(e), true); });
      });
    };
    return lf;
  }

  function resetBox(p, li, n) {
    return call("admin-partner", { action: "reset_link", user_id: p.id }).then(function (out) {
      var old = li.querySelector(".acc-reset"); if (old) old.remove();
      var box = h('<div class="acc-reset"><input readonly dir="ltr" value="' + esc(out.link) + '"><button type="button" class="infa-btn infa-btn--ghost">' + T.copy + "</button>" +
        (p.phone ? '<a class="infa-btn infa-btn--main" target="_blank" rel="noopener" href="' + waLink(p.phone, [
          "【استعادة حسابك في بوابة الشركاء】", "افتح هالرابط واختر كلمة سر جديدة (يشتغل مرة وحدة):", out.link]) + '">' + T.sendWa + "</a>" : "") + "</div>");
      box.querySelector("button").onclick = function () { navigator.clipboard && navigator.clipboard.writeText(out.link); };
      li.appendChild(box);
    }).catch(function (e) { msg(n, fail(e), true); });
  }

  function partners(D, done) {
    var wrap = h("<div></div>");
    var hl = h('<div class="acc-card" style="margin-bottom:16px"><h3 class="acc-h3">' + T.helpT + "</h3>" + guide("help") + '<ul class="acc-list" style="margin-top:10px"></ul></div>');
    var hul = hl.querySelector("ul");
    if (!D.help.length) { hl.className = "acc-helpnone"; hl.innerHTML = "<span>" + T.helpT + ":</span> " + T.helpEmpty; }
    D.help.forEach(function (q) {
      var p = D.people.find(function (x) { return x.id === q.user_id; });
      var li = h('<li class="acc-req"><div><b dir="ltr">' + esc(q.email) + "</b><small> · " + (q.method === "email" ? T.viaEmail : T.viaWa) + " · " + date(q.created_at) +
        " · " + esc(p ? (p.brand_ar || p.full_name) : T.noAccount) + '</small></div><div class="acc-actions"></div><p class="acc-note" hidden></p></li>');
      var acts = li.querySelector(".acc-actions"), n = li.querySelector(".acc-note");
      if (p) { var mk = h('<button type="button" class="infa-btn infa-btn--amber">' + T.makeLink + "</button>"); mk.onclick = function () { ask(fmt(T.qReset, p.brand_ar || p.full_name)).then(function (y) { if (y) resetBox(p, li, n); }); }; acts.appendChild(mk); }
      var ok = h('<button type="button" class="infa-btn infa-btn--ghost">' + T.done + "</button>");
      ok.onclick = function () { ask(T.qDone).then(function (y) { if (y) sb.from("password_help").update({ status: "done" }).eq("id", q.id).then(done); }); };
      acts.appendChild(ok); hul.appendChild(li);
    });
    wrap.appendChild(hl);
    // partners who created an account but never opened the confirmation link
    var ST = D.status || {}, haveSt = Object.keys(ST).length > 0;
    function seenLine(p) {
      var st = ST[p.id]; if (!st) return "";
      var on = isOnline(st);
      return '<span class="acc-seen">' + T.joined + " " + esc(dtime(p.created_at)) + " · " + T.seen + " " +
        (on ? '<i class="acc-live" aria-hidden="true"></i><b>' + T.online + "</b>" : esc(ago(lastSeen(st)))) + "</span>";
    }
    if (haveSt) {
      // newest first; the trash keeps aside accounts the admin gave up on (they come back if they confirm later)
      var pendAll = D.people.filter(function (p) { return p.role === "partner" && ST[p.id] && !ST[p.id].confirmed_at; })
        .sort(function (a, b) { return String(b.created_at).localeCompare(String(a.created_at)); });
      var pend = pendAll.filter(function (p) { return !p.trashed_at; }), trash = pendAll.filter(function (p) { return !!p.trashed_at; });
      var pc = h('<div class="acc-card acc-pend" style="margin-bottom:16px"><h3 class="acc-h3">' + T.pendT + ' <span class="acc-count">' + pend.length + "</span></h3>" +
        (pend.length ? '<p class="acc-guide" style="margin:4px 0 10px">' + T.pendG + '</p><ul class="acc-list"></ul>' : '<p class="acc-sub" style="margin:4px 0 0">' + T.pendNone + "</p>") +
        (trash.length ? '<details class="acc-trash"><summary>' + T.trashT + ' <span class="acc-count acc-count--mute">' + trash.length + '</span></summary><p class="acc-guide" style="margin:6px 0 10px">' + T.trashG + '</p><ul class="acc-list"></ul></details>' : "") + "</div>");
      function pendRow(p, inTrash) {
        p = Object.assign({}, p, { email: p.email || ST[p.id].email || "" });
        var li = h('<li class="acc-req"><div><b>' + esc(p.full_name || "—") + (isOnline(ST[p.id]) ? ' <i class="acc-live" title="' + T.online + '"></i>' : "") + "</b><small>" +
          [p.email ? '<bdi dir="ltr">' + esc(p.email) + "</bdi>" : "", p.phone ? '<bdi dir="ltr">' + esc(p.phone) + "</bdi>" : ""].filter(Boolean).join(" · ") + "</small>" + seenLine(p) +
          '</div><div class="acc-actions"></div><p class="acc-note" hidden></p></li>');
        var acts = li.querySelector(".acc-actions"), n = li.querySelector(".acc-note");
        if (!inTrash && p.email) {
          var rb = h('<button type="button" class="infa-btn infa-btn--ghost">' + T.resend + "</button>");
          rb.onclick = function () {
            rb.disabled = true;
            sb.auth.resend({ type: "signup", email: p.email, options: { emailRedirectTo: location.origin + "/account/" } })
              .then(function (x) { msg(n, x.error ? fail(x.error) : T.resendDone, !!x.error); rb.disabled = false; });
          };
          acts.appendChild(rb);
        }
        var tb = h('<button type="button" class="infa-btn infa-btn--ghost">' + (inTrash ? T.fromTrash : T.toTrash) + "</button>");
        tb.onclick = function () {
          tb.disabled = true;
          sb.rpc("admin_trash", { p_id: p.id, p_on: !inTrash }).then(function (x) { if (x.error) { tb.disabled = false; return msg(n, fail(x.error), true); } done(); });
        };
        var db = h('<button type="button" class="infa-btn infa-btn--ghost acc-del-ghost">' + T.delUser + "</button>");
        db.onclick = function () {
          ask(fmt(T.qDelUser, p.full_name || p.email), { danger: true, ok: T.delUser }).then(function (y) {
            if (!(y && (y === true || y.ok))) return; db.disabled = true;
            call("admin-partner", { action: "delete", user_id: p.id, ban: false }).then(function () { msg(n, T.deleted); setTimeout(done, 900); })
              .catch(function (e) { db.disabled = false; msg(n, fail(e), true); });
          });
        };
        acts.appendChild(tb); acts.appendChild(db);
        return li;
      }
      var pul = pc.querySelector(".acc-pend > ul"), tul = pc.querySelector(".acc-trash ul");
      pend.forEach(function (p) { pul.appendChild(pendRow(p, false)); });
      trash.forEach(function (p) { tul.appendChild(pendRow(p, true)); });
      wrap.appendChild(pc);
    }
    wrap.appendChild(h(guide("partners")));
    var ptns = D.people.filter(function (p) { return p.role === "partner" && !(ST[p.id] && !ST[p.id].confirmed_at); })
      .sort(function (a, b) { return String(b.created_at).localeCompare(String(a.created_at)); });
    function nProd(n) { var f = T.nProd; return n === 0 ? f[0] : n === 1 ? f[1] : n === 2 ? f[2] : fmt(n <= 10 ? f[3] : f[4], n); }
    wrap.appendChild(h('<h3 class="acc-h3" style="margin:6px 0 10px">' + T.ptnT + ' <span class="acc-count">' + ptns.length + "</span></h3>"));
    var list = h('<ul class="acc-list acc-ptn"></ul>'); wrap.appendChild(list);
    var IC = {
      file: '<svg viewBox="0 0 24 24"><path d="M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V9h5.5M8 13h8M8 17h6"/></svg>',
      edit: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4"/></svg>',
      pause: '<svg viewBox="0 0 24 24"><path d="M9 5v14M15 5v14"/></svg>',
      play: '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8V4z"/></svg>',
      key: '<svg viewBox="0 0 24 24"><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/></svg>',
      del: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>'
    };
    function pbtn(icon, label, cls) { return h('<button type="button" class="acc-pbtn' + (cls ? " " + cls : "") + '" title="' + esc(label) + '">' + IC[icon] + "<span>" + label + "</span></button>"); }
    ptns.forEach(function (p) {
      var so = p.socials || {}, np = (D.products || []).filter(function (x) { return x.owner_id === p.id; }).length;
      var li = h('<li class="acc-req acc-prow' + (p.active ? "" : " is-off") + '"><div class="acc-prow__who"><span class="acc-prow__av" aria-hidden="true">' + esc((p.brand_ar || p.full_name || "؟").trim().charAt(0)) + "</span>" +
        '<div class="acc-prow__txt"><b>' + esc(p.brand_ar || p.full_name || "—") + ' <i class="acc-dot ' + (p.active ? "is-on" : "") + '" title="' + (p.active ? T.active : T.inactive) + '"></i><em>' + (p.active ? T.active : T.inactive) + '</em> <span class="acc-np' + (np ? "" : " is-zero") + '">' + nProd(np) + "</span></b>" +
        "<small>" + [p.brand_ar ? p.full_name : "", p.phone ? '<bdi dir="ltr">' + esc(p.phone) + "</bdi>" : "", p.email ? '<bdi dir="ltr">' + esc(p.email) + "</bdi>" : ""].filter(Boolean).map(function (x) { return x.charAt(0) === "<" ? x : esc(x); }).join(" · ") +
        (Object.keys(so).length ? " · " + esc(Object.keys(so).map(function (k) { return k + ": " + so[k]; }).join(" · ")) : "") + "</small>" + seenLine(p) + "</div></div>" +
        '<div class="acc-actions acc-prow__acts"></div><p class="acc-note" hidden></p></li>');
      var acts = li.querySelector(".acc-actions"), n = li.querySelector(".acc-note");
      var tog = pbtn(p.active ? "pause" : "play", p.active ? T.suspend : T.activate, p.active ? "" : "acc-pbtn--go");
      var nm = p.brand_ar || p.full_name || p.email;
      tog.onclick = function () {
        ask(fmt(p.active ? T.qSuspend : T.qActivate, nm), { danger: p.active }).then(function (y) {
          if (!y) return; tog.disabled = true;
          call("admin-partner", { action: "set_active", user_id: p.id, active: !p.active }).then(done).catch(function (e) { tog.disabled = false; msg(n, fail(e), true); });
        });
      };
      var reset = pbtn("key", T.resetLink);
      reset.onclick = function () { ask(fmt(T.qReset, nm)).then(function (y) { if (!y) return; reset.disabled = true; resetBox(p, li, n).then(function () { reset.disabled = false; }); }); };
      var edit = pbtn("edit", T.editContact);
      edit.onclick = function () {
        var open = li.querySelector(".acc-editc"); if (open) { open.remove(); return; }
        var ef = h('<form class="acc-form acc-editc" style="flex-basis:100%"><div class="acc-2">' + field(T.name, input("full_name", p.full_name, ' maxlength="80"'), "a_e_name") +
          field(T.phone, input("phone", p.phone, ' type="tel" maxlength="15"'), "a_e_phone") + "</div>" + field(T.newEmail, input("email", p.email, ' type="email" dir="ltr"'), "a_e_email") +
          '<button class="infa-btn infa-btn--amber" type="submit">' + T.saveChanges + "</button></form>");
        ef.onsubmit = function (e) {
          e.preventDefault();
          ask(fmt(T.qEdit, nm)).then(function (y) { if (!y) return;
          call("admin-partner", { action: "update_contact", user_id: p.id, full_name: ef.full_name.value, phone: ef.phone.value,
            email: ef.email.value.trim().toLowerCase() === String(p.email || "").toLowerCase() ? "" : ef.email.value })
            .then(function () { msg(n, T.contactSaved); setTimeout(done, 900); }).catch(function (err) { msg(n, fail(err), true); });
          });
        };
        li.appendChild(ef);
      };
      var del = pbtn("del", T.del, "acc-pbtn--danger"), ban = h("<span hidden></span>");
      del.onclick = function () {
        ask(fmt(T.qDelete, nm), { danger: true, ok: T.sure, check: T.qBan, checked: true }).then(function (res) {
          if (!res || !res.ok) return; del.disabled = true;
          call("admin-partner", { action: "delete", user_id: p.id, ban: res.check }).then(function () { msg(n, T.deleted); setTimeout(done, 900); })
            .catch(function (e) { del.disabled = false; msg(n, fail(e), true); });
        });
      };
      var fileBtn = pbtn("file", T.pfile, "acc-pbtn--main");
      fileBtn.onclick = function () { if (D.openFile) D.openFile(p); };
      acts.appendChild(fileBtn); acts.appendChild(tog); acts.appendChild(edit); acts.appendChild(reset); acts.appendChild(del); acts.appendChild(ban);
      list.appendChild(li);
    });
    if (!list.children.length) list.innerHTML = "<li>—</li>";
    return wrap;
  }

  function bans(D, done) {
    var outer = h("<div>" + guide("bans") + "</div>");
    var list = h('<ul class="acc-list"></ul>'); outer.appendChild(list);
    if (!D.bans.length) list.innerHTML = "<li>" + T.bansEmpty + "</li>";
    D.bans.forEach(function (b) {
      var li = h('<li class="acc-req"><div><b dir="ltr">' + esc(b.email || "—") + "</b><small> · " + esc(b.phone || "—") + " · " + date(b.created_at) +
        (b.reason ? " · " + esc(b.reason) : "") + '</small></div><button type="button" class="infa-btn infa-btn--ghost">' + T.unban + "</button></li>");
      li.querySelector("button").onclick = function () { ask(fmt(T.qUnban, b.email || b.phone)).then(function (y) { if (y) sb.from("banned_identities").delete().eq("id", b.id).then(done); }); };
      list.appendChild(li);
    });
    return outer;
  }

  // ---------------------------------------------------------------- start
  var resetHash = (location.hash.match(/[#&]reset=([^&]+)/) || [])[1] || null;
  var confirmHash = (location.hash.match(/[#&]confirm=([^&]+)/) || [])[1] || null;
  var changeHash = (location.hash.match(/[#&]email_change=([^&]+)/) || [])[1] || null;
  var flash = null;   // a message shown once on the next screen
  var linkError = /error_code=otp_expired|error=access_denied/.test(location.hash);
  var beat = null;
  function start() {
    if (resetHash || recovering) return renderNewPassword(resetHash);
    root.innerHTML = '<p class="acc-msg">' + T.loading + "</p>";
    sb.auth.getUser().then(function (r) {
      me = r.data && r.data.user;
      if (!me) {
        renderAuth(); showFlash();
        if (linkError) { linkError = false; history.replaceState(null, "", location.pathname); msg(root.querySelector('[data-f="in"] .acc-note'), T.linkBad, true); }
        return;
      }
      if (!beat) { sb.rpc("touch_seen").then(function () {}, function () {}); beat = setInterval(function () { if (!document.hidden) sb.rpc("touch_seen").then(function () {}, function () {}); }, 60000); }
      return sb.from("profiles").select("*").eq("id", me.id).single().then(function (p) {
        profile = p.data || { full_name: "", role: "partner", active: false };
        try { localStorage.setItem("infa_name", profile.full_name || ""); localStorage.setItem("infa_role", profile.role || ""); } catch (e) {}   // the site assistant greets them by name
        if (profile.role === "customer") {
          var back = null; try { back = localStorage.getItem("infa_back"); localStorage.removeItem("infa_back"); } catch (e) {}
          if (back && /^\/[a-z0-9\/#_-]*$/i.test(back)) { location.href = back; return; }
          return renderBuyer();
        }
        profile.role === "admin" ? renderAdmin() : renderOwner();
        showFlash();
      });
    });
  }
  sb.auth.onAuthStateChange(function (ev) {
    if (ev === "PASSWORD_RECOVERY") { recovering = true; renderNewPassword(null); }
    if (ev === "SIGNED_OUT") { try { localStorage.removeItem("infa_name"); localStorage.removeItem("infa_role"); } catch (e) {} start(); }
  });
  if (/type=recovery/.test(location.hash)) recovering = true;
  function showFlash() {
    if (!flash) return;
    var n = h('<p class="acc-note"></p>'); msg(n, flash[0], flash[1]); flash = null;
    var top = root.querySelector(".acc-top"); top ? top.after(n) : root.prepend(n);
  }
  if (confirmHash || changeHash) {
    root.innerHTML = '<p class="acc-msg">' + T.confirming + "</p>";
    sb.auth.verifyOtp({ token_hash: confirmHash || changeHash, type: confirmHash ? "email" : "email_change" }).then(function (r) {
      history.replaceState(null, "", location.pathname);
      flash = r.error ? [T.linkBad, true] : [confirmHash ? T.confirmed : T.emailChanged, false];
      confirmHash = changeHash = null;
      start();
    });
  } else start();
})();
