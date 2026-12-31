/* أزياء فيردا — صفحات المتجر */
(function () {
  'use strict';
  const V = window.Verda;
  V.pageState = V.pageState || {};
  V.views = {};
  V.mounts = {};

  function catHref(cat) {
    return '#/shop?category=' + encodeURIComponent(cat);
  }

  function toEnDigits(str) {
    const map = { '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9', '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4', '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9' };
    return String(str || '').replace(/[٠-٩۰-۹]/g, function (ch) { return map[ch] || ch; });
  }
  V.toEnDigits = toEnDigits;

  function trustStrip() {
    return '' +
      '<section class="trust-strip" aria-label="مزايا التسوق من أزياء فيردا">' +
        '<div class="container trust-grid">' +
          '<div class="trust-item"><span class="trust-ico">' + V.icon('truck') + '</span><div><strong>توصيل لباب منزلكِ</strong><small>لجميع المدن خلال 2–5 أيام عمل</small></div></div>' +
          '<div class="trust-item"><span class="trust-ico">' + V.icon('cash') + '</span><div><strong>دفع مرن وآمن</strong><small>عند الاستلام أو بالبطاقة</small></div></div>' +
          '<div class="trust-item"><span class="trust-ico">' + V.icon('ruler') + '</span><div><strong>مقاسكِ بضغطة زر</strong><small>أدخلي وزنكِ ونقترح مقاسكِ تلقائياً</small></div></div>' +
          '<div class="trust-item"><span class="trust-ico">' + V.icon('bell') + '</span><div><strong>إشعارات الجديد</strong><small>كوني أول من يعرف بالقطع الجديدة</small></div></div>' +
        '</div>' +
      '</section>';
  }

  function promoBanner() {
    const pct = V.state.settings.couponPercent || 20;
    const code = V.state.settings.couponCode || 'FIRDA20';
    const p2 = V.getProduct(4) || V.getProduct(2) || V.state.products[0];
    return '' +
      '<section class="home-section">' +
        '<div class="container">' +
          '<div class="promo-banner">' +
            '<div class="promo-copy">' +
              '<span class="eyebrow eyebrow--light">' + V.icon('gift') + ' مفاجأة اليوم</span>' +
              '<h2>مفاجأة اليوم: خصم ' + pct + '% على طلبكِ</h2>' +
              '<p>دلّلي إطلالتكِ اليوم واختاري قطعكِ المفضلة بخصم ' + pct + '% على إجمالي الطلب. الكود صالح اليوم فقط ويُطبَّق في السلة.</p>' +
              '<div class="promo-actions">' +
                '<a href="#/surprise" class="btn btn-light btn-lg">اكشفي مفاجأتكِ ' + V.icon('arrowLeft') + '</a>' +
                '<span class="promo-code">كود الخصم: <b>' + V.esc(code) + '</b></span>' +
              '</div>' +
            '</div>' +
            '<div class="promo-visual" aria-hidden="true">' +
              '<div class="promo-discount"><small>خصم</small><b>' + pct + '%</b></div>' +
              (p2 ? V.imgTag(p2, '', 'promo-img') : '') +
              '<span class="promo-spark promo-spark--1">✦</span><span class="promo-spark promo-spark--2">✦</span><span class="promo-spark promo-spark--3">✦</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function contactBanner() {
    return '' +
      '<section class="home-section" aria-label="تواصلي معنا عبر واتساب">' +
        '<div class="container">' +
          '<div class="contact-banner">' +
            '<span class="contact-banner-ico" aria-hidden="true">' + V.icon('whatsapp') + '</span>' +
            '<div class="contact-banner-text">' +
              '<span class="eyebrow eyebrow--wa">' + V.icon('phone') + ' خدمة الزبونات</span>' +
              '<h2>عندكِ سؤال؟ راسلينا عبر واتساب</h2>' +
              '<p>فريق أزياء فيردا جاهز لمساعدتكِ في اختيار المقاس المناسب، تتبّع طلبكِ، أو أي استفسار عن القطع — على الرقم <b dir="ltr" data-wa-phone="">' + V.esc(V.waDisplay()) + '</b>.</p>' +
            '</div>' +
            '<a class="btn btn-whatsapp btn-lg contact-banner-btn" href="' + V.waUrl(V.DEFAULT_WA_TEXT) + '" data-wa="general" target="_blank" rel="noopener" aria-label="فتح محادثة واتساب مع أزياء فيردا">' + V.icon('whatsapp') + ' ابدئي المحادثة</a>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  /* ---------------- HOME ---------------- */
  V.views.home = function () {
    const products = V.state.products;
    const byVotes = products.slice().sort(function (a, b) { return (Number(b.votes) || 0) - (Number(a.votes) || 0) || a.id - b.id; });
    const topVoted = byVotes[0];
    const isNewList = products.filter(function (p) { return p.isNew; }).slice(0, 4);
    const cats = V.getCategoriesWithCount();
    const p1 = V.getProduct(5) || products[0];
    const p4 = V.getProduct(8) || products[1] || products[0];

    let html = '<div class="route-view page-enter">';
    html += '<section class="hero"><div class="container hero-inner">' +
      '<div class="hero-copy">' +
        '<span class="eyebrow">' + V.icon('sparkles') + ' تشكيلة الموسم الجديد</span>' +
        '<h1>أناقتكِ <em>تحكي</em> <br>قصتكِ</h1>' +
        '<p class="hero-lead">قطع نسائية مختارة بعناية، من فساتين السهرة إلى إطلالاتكِ اليومية. دلّلي نفسكِ بمقاس يناسبكِ، وتوصيل يصل لبابكِ.</p>' +
        '<div class="hero-actions">' +
          '<a href="#/shop" class="btn btn-primary btn-lg">تسوّقي الآن ' + V.icon('arrowLeft') + '</a>' +
          '<a href="#/vote" class="btn btn-ghost btn-lg">' + V.icon('heart') + ' صوّتي لجمال القطع</a>' +
        '</div>' +
        '<div class="hero-stats">' +
          '<div><strong>' + Math.max(12, products.length) + (products.length >= 12 ? '+' : '') + '</strong><span>قطعة مختارة</span></div>' +
          '<div><strong>7</strong><span>مقاسات ذكية</span></div>' +
          '<div><strong>يومياً</strong><span>مفاجأة جديدة</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="hero-visual">' +
        '<div class="hero-blob" aria-hidden="true"></div>' +
        '<figure class="hero-img hero-img--main">' + (p1 ? V.imgTag(p1, 'فستان سهرة قرمزي من تشكيلة أزياء فيردا', '', true) : '') + '</figure>' +
        '<figure class="hero-img hero-img--sub">' + (p4 ? V.imgTag(p4, 'فستان صيفي وردي من تشكيلة أزياء فيردا', '', true) : '') + '</figure>' +
        '<a href="#/surprise" class="hero-float hero-float--gift">' + V.icon('gift') + ' مفاجأة اليوم: خصم ' + (V.state.settings.couponPercent || 20) + '% ' + V.icon('arrowLeft') + '</a>' +
        (topVoted ?
          '<a href="#/product/' + topVoted.id + '" class="hero-float hero-float--vote">' +
            V.imgTag(topVoted, '', '', true) +
            '<div><small>الأكثر تصويتاً</small><strong>' + V.esc(topVoted.name) + '</strong><span>' + V.icon('heart') + ' ' + (Number(topVoted.votes) || 0) + ' صوت</span></div>' +
          '</a>' : '') +
      '</div>' +
    '</div></section>';

    html += trustStrip();

    html += '<section class="home-section"><div class="container">' +
      V.sectionHead('تسوّقي حسب الفئة', 'اختاري القسم الذي يناسب إطلالتكِ اليوم', '#/shop', 'كل القطع') +
      '<div class="category-grid">' +
        cats.map(function (c, i) {
          const label = c.count === 1 ? '1 قطعة' : (c.count === 2 ? '2 قطع' : c.count + ' قطع');
          const pseudoP = { img: c.img, image: '', name: c.name };
          return '<a class="category-card category-card--' + ((i % 4) + 1) + '" href="' + catHref(c.name) + '">' +
            V.imgTag(pseudoP, c.name) +
            '<span class="category-overlay"><strong>' + V.esc(c.name) + '</strong><small>' + label + '</small></span>' +
            '<span class="category-arrow">' + V.icon('arrowLeft') + '</span>' +
          '</a>';
        }).join('') +
      '</div></div></section>';

    html += '<section class="home-section"><div class="container">' +
      V.sectionHead('وصل حديثاً', 'أحدث القطع التي انضمت إلى خزانة أزياء فيردا', '#/shop', 'تسوّقي الكل') +
      V.productGrid(isNewList) +
    '</div></section>';

    html += promoBanner();

    html += contactBanner();

    html += '<section class="home-section"><div class="container">' +
      V.sectionHead('الأكثر إعجاباً', 'القطع التي نالت أعلى التصويتات من زبونات أزياء فيردا', '#/vote', 'صوّتي الآن') +
      V.productGrid(byVotes.slice(0, 4)) +
    '</div></section>';

    html += '</div>';
    return html;
  };

  /* ---------------- SHOP ---------------- */
  function getShopFilters(params) {
    return {
      category: params.category || '',
      q: params.q || '',
      sort: params.sort || 'featured',
      size: params.size || '',
      sale: params.sale === '1'
    };
  }

  function computeShopList(f) {
    let list = V.state.products.filter(function (p) {
      if (f.category && p.category !== f.category) return false;
      if (f.size && !(Array.isArray(p.sizes) ? p.sizes : V.SIZES).includes(f.size)) return false;
      if (f.sale && V.discountPct(p) <= 0) return false;
      if (f.q) {
        const hay = V.normalizeAr(p.name + ' ' + p.category + ' ' + (p.desc || ''));
        const terms = V.normalizeAr(f.q).split(/\s+/).filter(Boolean);
        for (let i = 0; i < terms.length; i++) {
          if (hay.indexOf(terms[i]) === -1) return false;
        }
      }
      return true;
    });
    const by = f.sort;
    list.sort(function (a, b) {
      if (by === 'price-asc') return a.price - b.price;
      if (by === 'price-desc') return b.price - a.price;
      if (by === 'votes') return (b.votes || 0) - (a.votes || 0);
      if (by === 'discount') return V.discountPct(b) - V.discountPct(a);
      if (by === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return 0;
    });
    return list;
  }

  function shopHashFromFilters(f) {
    const parts = [];
    if (f.category) parts.push('category=' + encodeURIComponent(f.category));
    if (f.q) parts.push('q=' + encodeURIComponent(f.q));
    if (f.sort && f.sort !== 'featured') parts.push('sort=' + encodeURIComponent(f.sort));
    if (f.size) parts.push('size=' + encodeURIComponent(f.size));
    if (f.sale) parts.push('sale=1');
    return '#/shop' + (parts.length ? '?' + parts.join('&') : '');
  }

  function shopResultsInner() {
    const f = V.pageState.shopFilters;
    const list = computeShopList(f);
    const desc = [];
    if (f.category) desc.push('في قسم «' + f.category + '»');
    if (f.size) desc.push('مقاس ' + f.size);
    if (f.q) desc.push('بحث: «' + f.q + '»');
    return '<div class="shop-results-meta"><p id="shop-count-text">عدد القطع: <b>' + list.length + '</b> ' + (list.length === 1 ? 'قطعة' : 'قطع') + (desc.length ? ' — ' + V.esc(desc.join(' · ')) : '') + '</p>' +
      ((f.category || f.q || f.size || f.sale || f.sort !== 'featured') ? '<button type="button" class="link-btn" data-shop-reset="1">مسح الفلاتر</button>' : '') +
      '</div>' + V.productGrid(list, 'لم نجد قطعاً تطابق الفلاتر الحالية — جرّبي خيارات أخرى.');
  }

  function refreshShopResults() {
    const f = V.pageState.shopFilters;
    const box = document.getElementById('shop-results');
    if (!box) return;
    box.innerHTML = shopResultsInner();
    document.querySelectorAll('[data-shop-cat]').forEach(function (el) {
      el.classList.toggle('is-active', (el.getAttribute('data-shop-cat') || '') === f.category);
    });
    document.querySelectorAll('[data-shop-size]').forEach(function (el) {
      el.classList.toggle('is-active', el.getAttribute('data-shop-size') === f.size);
    });
    const saleBtn = document.querySelector('[data-shop-sale]');
    if (saleBtn) saleBtn.classList.toggle('is-active', !!f.sale);
    try { history.replaceState(null, '', shopHashFromFilters(f)); } catch (e) { /* ignore */ }
  }

  V.views.shop = function (params) {
    params = params || {};
    const f = getShopFilters(params);
    V.pageState.shopFilters = f;
    const catNames = V.allCategoryNames();

    let html = '<div class="route-view page-enter page page--shop">';
    html += V.pageHead('المتجر', 'تصفّحي تشكيلة أزياء فيردا الكاملة وفلترّي حسب القسم أو المقاس أو السعر', [{ label: 'المتجر' }]);
    html += '<div class="container">';
    html += '<div class="shop-toolbar">' +
      '<div class="shop-cats-row" role="tablist" aria-label="فئات المتجر">' +
        '<button type="button" class="cat-pill' + (!f.category ? ' is-active' : '') + '" data-shop-cat="">كل القطع <span>' + V.state.products.length + '</span></button>' +
        catNames.map(function (c) {
          const cnt = V.state.products.filter(function (p) { return p.category === c; }).length;
          return '<button type="button" class="cat-pill' + (f.category === c ? ' is-active' : '') + '" data-shop-cat="' + V.esc(c) + '">' + V.esc(c) + ' <span>' + cnt + '</span></button>';
        }).join('') +
      '</div>' +
      '<div class="shop-controls">' +
        '<label class="shop-search-box">' + V.icon('search') +
          '<input type="search" id="shop-q" class="input" placeholder="ابحثي باسم القطعة أو الفئة..." value="' + V.esc(f.q) + '" autocomplete="off">' +
        '</label>' +
        '<label class="shop-sort-box"><span>ترتيب حسب:</span>' +
          '<select id="shop-sort" class="select">' +
            '<option value="featured"' + (f.sort === 'featured' ? ' selected' : '') + '>المختارة أولاً</option>' +
            '<option value="newest"' + (f.sort === 'newest' ? ' selected' : '') + '>الأحدث وصولاً</option>' +
            '<option value="votes"' + (f.sort === 'votes' ? ' selected' : '') + '>الأكثر تصويتاً</option>' +
            '<option value="discount"' + (f.sort === 'discount' ? ' selected' : '') + '>أعلى خصم</option>' +
            '<option value="price-asc"' + (f.sort === 'price-asc' ? ' selected' : '') + '>السعر: من الأقل للأعلى</option>' +
            '<option value="price-desc"' + (f.sort === 'price-desc' ? ' selected' : '') + '>السعر: من الأعلى للأقل</option>' +
          '</select>' +
        '</label>' +
        '<button type="button" class="chip chip-toggle' + (f.sale ? ' is-active' : '') + '" data-shop-sale="1">' + V.icon('tag') + ' عليها خصم</button>' +
      '</div>' +
      '<div class="shop-sizes-row">' +
        '<span class="shop-sizes-label">' + V.icon('ruler') + ' فلترة بالمقاس:</span>' +
        V.SIZES.map(function (s) {
          return '<button type="button" class="size-chip size-chip--sm' + (f.size === s ? ' is-active' : '') + '" data-shop-size="' + s + '">' + s + '</button>';
        }).join('') +
      '</div>' +
    '</div>';
    html += '<div id="shop-results">' + shopResultsInner() + '</div>';
    html += '</div></div>';
    return html;
  };

  /* ---------------- PRODUCT DETAIL ---------------- */
  V.views.product = function (id, params) {
    const resolvedId = id || (params && params.id);
    const p = V.getProduct(resolvedId);
    if (!p) {
      return '<div class="route-view page page-enter"><div class="container"><div class="empty-state">' + V.icon('search') + '<h3>لم نجد هذه القطعة</h3><p>ربما تم حذف المنتج أو تغيير رابطه.</p><a href="#/shop" class="btn btn-primary">العودة للمتجر</a></div></div></div>';
    }
    V.trackView(p.id);
    const sizes = Array.isArray(p.sizes) && p.sizes.length ? p.sizes : V.SIZES;
    const profileSize = V.state.profile.size;
    const defSize = profileSize && sizes.includes(profileSize) ? profileSize : (sizes.includes('M') ? 'M' : sizes[0]);
    V.pageState.pdp = { id: p.id, size: defSize, qty: 1 };

    const pct = V.discountPct(p);
    const savings = pct > 0 ? Number(p.oldPrice) - Number(p.price) : 0;
    const isFav = V.state.favorites.includes(p.id);
    const out = V.isOutOfStock(p);
    const stockNum = Number(p.stock);
    const lowStock = !out && !isNaN(stockNum) && stockNum > 0 && stockNum <= 5;

    const waInquiry = V.waUrl('مرحباً أزياء فيردا 🌸\nأودّ الاستفسار عن هذا المنتج:\n' + p.name + ' — ' + V.money(p.price) + '\n' + location.href.split('#')[0] + '#/product/' + p.id);

    let related = V.state.products.filter(function (x) { return x.category === p.category && x.id !== p.id; });
    if (related.length < 4) {
      const extra = V.state.products.filter(function (x) { return x.category !== p.category && x.id !== p.id; }).sort(function (a, b) { return b.votes - a.votes; });
      related = related.concat(extra).slice(0, 4);
    } else related = related.slice(0, 4);

    let html = '<div class="route-view page page-enter pdp-page"><div class="container">' +
      '<nav class="breadcrumb" aria-label="مسار التنقل">' +
        '<a href="#/home">الرئيسية</a><span class="bc-sep">/</span><a href="#/shop">المتجر</a><span class="bc-sep">/</span>' +
        '<a href="' + catHref(p.category) + '">' + V.esc(p.category) + '</a><span class="bc-sep">/</span><span>' + V.esc(p.name) + '</span>' +
      '</nav>' +
      '<div class="pdp-grid">' +
        '<div class="pdp-gallery">' +
          '<div class="pdp-media-main">' +
            V.imgTag(p, p.name, '', true) +
            '<div class="product-badges">' +
              (p.isNew ? '<span class="chip chip--new">جديد</span>' : '') +
              (pct > 0 ? '<span class="chip chip--sale">خصم ' + pct + '%</span>' : '') +
              (out ? '<span class="chip chip--out">نفدت الكمية</span>' : '') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="pdp-info">' +
          '<a href="' + catHref(p.category) + '" class="product-cat pdp-cat-link">' + V.esc(p.category) + '</a>' +
          '<h1 class="pdp-title">' + V.esc(p.name) + '</h1>' +
          '<div class="product-meta pdp-meta">' +
            '<span>' + V.icon('eye') + ' ' + (Number(p.views) || 0) + ' مشاهدة</span>' +
            '<span>' + V.icon('heart') + ' ' + (Number(p.votes) || 0) + ' صوت</span>' +
            '<span class="meta-sold">' + V.icon('star') + ' بيعت ' + (Number(p.sold) || 0) + '</span>' +
          '</div>' +
          '<div class="pdp-price-box">' +
            '<span class="pdp-price">' + V.money(p.price) + '</span>' +
            (Number(p.oldPrice) > Number(p.price) ? '<span class="price-old">' + V.money(p.oldPrice) + '</span><span class="chip chip--sale">وفّري ' + V.money(savings) + '</span>' : '') +
          '</div>' +
          '<p class="pdp-desc">' + V.esc(p.desc || '') + '</p>' +
          (lowStock ? '<div class="stock-alert stock-alert--low">' + V.icon('alert') + ' بقي ' + stockNum + (stockNum === 1 ? ' قطعة فقط' : ' قطع') + ' في المخزون — اطلبي مقاسكِ الآن!</div>' : '') +
          (out ? '<div class="stock-alert">' + V.icon('info') + ' نفدت هذه القطعة حالياً — راسلينا واتساب لإشعاركِ عند توفرها.</div>' : '') +

          '<div class="pdp-block">' +
            '<div class="qa-label-row"><strong>المقاس: <span class="brand-text" id="pdp-selected-size-label">' + V.esc(defSize) + '</span></strong>' +
              '<button type="button" class="link-btn" data-open-pdp-guide="1">' + V.icon('ruler') + ' دليل المقاسات</button>' +
            '</div>' +
            '<div class="size-grid pdp-sizes" id="pdp-sizes">' +
              sizes.map(function (s) { return '<button type="button" class="size-chip' + (s === defSize ? ' is-active' : '') + '" data-pdp-size="' + s + '"' + (out ? ' disabled' : '') + '>' + s + '</button>'; }).join('') +
            '</div>' +
          '</div>' +

          '<div class="pdp-smart-size">' +
            '<div class="pdp-smart-title">' + V.icon('sparkles') + ' <strong>مقاسكِ التلقائي من وزنكِ</strong></div>' +
            '<div class="pdp-smart-row">' +
              '<input type="number" id="pdp-weight" class="input" min="30" max="200" placeholder="وزنكِ (كغم)" aria-label="وزنكِ بالكيلوغرام" value="' + V.esc(V.state.profile.weight || '') + '">' +
              '<button type="button" class="btn btn-outline" data-pdp-suggest="1"' + (out ? ' disabled' : '') + '>اقترحي مقاسي</button>' +
            '</div>' +
            '<div id="pdp-size-msg" class="pdp-size-msg" aria-live="polite"></div>' +
          '</div>' +

          '<div class="pdp-buy-row">' +
            '<div class="qty-control qty-control--lg">' +
              '<button type="button" data-pdp-qty="-1" aria-label="تقليل الكمية"' + (out ? ' disabled' : '') + '>' + V.icon('minus') + '</button>' +
              '<input type="number" id="pdp-qty" value="1" min="1" max="99" aria-label="الكمية"' + (out ? ' disabled' : '') + '>' +
              '<button type="button" data-pdp-qty="1" aria-label="زيادة الكمية"' + (out ? ' disabled' : '') + '>' + V.icon('plus') + '</button>' +
            '</div>' +
            '<button type="button" class="icon-btn pdp-icon-btn' + (isFav ? ' is-active' : '') + '" data-fav="' + p.id + '" title="المفضلة" aria-label="المفضلة">' + V.icon('heart') + '</button>' +
            '<button type="button" class="icon-btn pdp-icon-btn" data-share-product="' + p.id + '" title="مشاركة" aria-label="مشاركة المنتج">' + V.icon('share') + '</button>' +
          '</div>' +

          '<div class="pdp-cta-grid">' +
            '<button type="button" class="btn btn-primary btn-lg" data-pdp-add="' + p.id + '"' + (out ? ' disabled' : '') + '>' + V.icon('bag') + ' أضيفي للسلة</button>' +
            '<button type="button" class="btn btn-gold btn-lg" data-pdp-buy="' + p.id + '"' + (out ? ' disabled' : '') + '>اشترِ الآن ' + V.icon('arrowLeft') + '</button>' +
          '</div>' +
          '<a href="' + waInquiry + '" target="_blank" rel="noopener" class="btn btn-whatsapp-soft btn-block">' + V.icon('whatsapp') + ' استفسار سريع عن هذه القطعة عبر واتساب</a>' +

          '<div class="pdp-mini-trust">' +
            '<div>' + V.icon('truck') + '<span>توصيل 2–5 أيام عمل</span></div>' +
            '<div>' + V.icon('cash') + '<span>دفع عند الاستلام</span></div>' +
            '<div>' + V.icon('shield') + '<span>تغليف أنيق وهدايا</span></div>' +
          '</div>' +

          '<details class="pdp-accordion" open><summary>تفاصيل القطعة والعناية بها</summary><div class="accordion-body"><p>' + V.esc(p.desc || '') + '</p>' + (p.care ? '<p><b>العناية:</b> ' + V.esc(p.care) + '</p>' : '') + '</div></details>' +
          '<details class="pdp-accordion"><summary>الشحن والتوصيل والدفع</summary><div class="accordion-body"><p>يصلكِ طلبكِ خلال 2–5 أيام عمل لجميع المدن. الدفع عند الاستلام متاح دائماً، وطريقة الدفع بالبطاقة تعمل حالياً بالوضع التجريبي.</p><p>لأي استفسار حول المقاس أو الطلب تواصلي معنا مباشرة على واتساب <b dir="ltr">' + V.esc(V.waDisplay()) + '</b>.</p></div></details>' +
        '</div>' +
      '</div>' +

      '<section class="home-section pdp-related">' +
        V.sectionHead('قطع قد تعجبكِ أيضاً', 'مختارة لتكملي إطلالتكِ بأناقة', catHref(p.category), 'المزيد من ' + p.category) +
        V.productGrid(related) +
      '</section>' +
    '</div></div>';
    return html;
  };

  /* ---------------- VOTE ---------------- */
  function voteButtonHtml(p, extraClass) {
    const voted = V.state.voted.includes(p.id);
    return '<button type="button" class="btn vote-btn ' + (voted ? 'btn-primary is-voted' : 'btn-outline') + ' ' + (extraClass || '') + '" data-vote="' + p.id + '" aria-pressed="' + (voted ? 'true' : 'false') + '">' +
      V.icon('heart') + ' <span>' + (voted ? 'تم التصويت · ' : 'صوّتي للقطعة · ') + '</span><b class="vote-num">' + (Number(p.votes) || 0) + '</b>' +
    '</button>';
  }

  V.views.vote = function () {
    const list = V.state.products.slice().sort(function (a, b) { return (Number(b.votes) || 0) - (Number(a.votes) || 0) || a.id - b.id; });
    const maxVotes = Math.max(1, ...list.map(function (p) { return Number(p.votes) || 0; }));
    const totalVotes = list.reduce(function (s, p) { return s + (Number(p.votes) || 0); }, 0);
    const top3 = list.slice(0, 3);
    const podiumOrder = top3.length === 3 ? [top3[1], top3[0], top3[2]] : top3;
    const ranks = top3.map(function (p) { return list.indexOf(p) + 1; });

    let html = '<div class="route-view page page-enter"><div class="container">' +
      V.pageHead('مسابقة الأجمل', 'صوّتي للقطعة التي تخطف قلبكِ وشاهدي ترتيب القطع الأكثر إعجاباً مباشرة', [{ label: 'مسابقة الأجمل' }]);

    html += '<div class="vote-stats-bar">' +
      '<div><strong>' + totalVotes.toLocaleString('en-US') + '</strong><span>مجموع الأصوات</span></div>' +
      '<div><strong>' + list.length + '</strong><span>قطعة متنافسة</span></div>' +
      '<div><strong>' + V.state.voted.length + '</strong><span>صوت منكِ على هذا الجهاز</span></div>' +
      '<div class="vote-stats-note">يمكنكِ التصويت لأكثر من قطعة، والضغط مرة ثانية يلغي صوتكِ.</div>' +
    '</div>';

    html += '<div class="vote-podium">' +
      podiumOrder.map(function (p, idx) {
        const r = ranks[idx];
        return '<div class="podium-card podium-card--' + r + '">' +
          '<span class="podium-medal">' + (r === 1 ? '🥇' : r === 2 ? '🥈' : '🥉') + '</span>' +
          '<a href="#/product/' + p.id + '" class="podium-img">' + V.imgTag(p, p.name, '', true) + '</a>' +
          '<h3><a href="#/product/' + p.id + '">' + V.esc(p.name) + '</a></h3>' +
          '<p class="podium-price">' + V.money(p.price) + '</p>' +
          voteButtonHtml(p, 'btn-block') +
        '</div>';
      }).join('') +
    '</div>';

    html += '<div class="vote-list-head"><h2 class="section-title">ترتيب القطع حسب الأصوات</h2></div>' +
      '<div class="vote-ranking-list">' +
      list.map(function (p, i) {
        const widthPct = Math.round(((Number(p.votes) || 0) / maxVotes) * 100);
        const voted = V.state.voted.includes(p.id);
        return '<div class="vote-rank-row' + (voted ? ' is-voted' : '') + '">' +
          '<span class="rank-num rank-' + (i + 1) + '">' + (i + 1) + '</span>' +
          '<a href="#/product/' + p.id + '" class="rank-thumb">' + V.imgTag(p, p.name) + '</a>' +
          '<div class="rank-body">' +
            '<div class="rank-top"><a href="#/product/' + p.id + '" class="rank-name">' + V.esc(p.name) + '</a><span class="rank-cat">' + V.esc(p.category) + '</span></div>' +
            '<div class="rank-bar"><span style="width:' + widthPct + '%"></span></div>' +
          '</div>' +
          '<div class="rank-action">' + voteButtonHtml(p) + '</div>' +
        '</div>';
      }).join('') +
    '</div></div></div>';
    return html;
  };

  /* ---------------- SURPRISE ---------------- */
  function todayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  V.views.surprise = function () {
    const code = V.state.settings.couponCode || 'FIRDA20';
    const pct = V.state.settings.couponPercent || 20;
    let opened = false;
    try { opened = sessionStorage.getItem('verda_surprise_day') === todayKey(); } catch (e) { /* ignore */ }
    V.pageState.surpriseOpened = opened;

    const deals = V.state.products.filter(function (p) { return V.discountPct(p) > 0; }).sort(function (a, b) { return V.discountPct(b) - V.discountPct(a); }).slice(0, 8);
    const giftImgP = V.getProduct(4) || V.state.products[0];

    let html = '<div class="route-view page page-enter surprise-page"><div class="container">' +
      V.pageHead('مفاجأة اليوم', 'هديتكِ اليومية من أزياء فيردا — افتحي الهدية واكتشفي خصمكِ الخاص', [{ label: 'مفاجأة اليوم' }]);

    html += '<div class="surprise-hero-card' + (opened ? ' is-open' : '') + '" id="surprise-card">' +
      '<div class="surprise-visual">' +
        '<div class="gift-glow" aria-hidden="true"></div>' +
        '<div class="gift-box-icon" aria-hidden="true">' + V.icon('gift') + '</div>' +
        (giftImgP ? '<div class="surprise-preview-img">' + V.imgTag(giftImgP, '', '', true) + '<span class="promo-discount"><small>خصم</small><b>' + pct + '%</b></span></div>' : '') +
        '<span class="promo-spark promo-spark--1">✦</span><span class="promo-spark promo-spark--2">✦</span><span class="promo-spark promo-spark--3">✦</span>' +
      '</div>' +
      '<div class="surprise-content">' +
        '<span class="eyebrow eyebrow--light">' + V.icon('sparkles') + ' مفاجأة يومية متجددة</span>' +
        '<h2>مفاجأة اليوم: خصم ' + pct + '% على طلبكِ</h2>' +
        '<p>افتحي هدية اليوم واحصلي على خصم <b>' + pct + '%</b> من إجمالي طلبكِ. فعّلي الكود بضغطة واحدة وسيُطبَّق تلقائياً في سلتكِ.</p>' +
        '<div class="countdown-box"><span>ينتهي العرض خلال</span><strong id="surprise-countdown" dir="ltr">--:--:--</strong></div>' +
        '<div id="surprise-reveal-zone">' +
          (opened ? surpriseCouponBoxHtml(code, pct) :
            '<button type="button" class="btn btn-gold btn-lg surprise-open-btn" data-surprise-reveal="1">' + V.icon('gift') + ' افتحي هديتكِ الآن</button>') +
        '</div>' +
      '</div>' +
    '</div>';

    html += '<section class="home-section">' +
      V.sectionHead('قطع عليها خصم الآن', 'ابدئي بتعبئة سلتكِ — كود الخصم يُضاف فوق الأسعار المخفّضة!', '#/shop', 'كل القطع') +
      V.productGrid(deals.length ? deals : V.state.products.slice(0, 8)) +
    '</section>';

    html += contactBanner();
    html += '</div></div>';
    return html;
  };

  function surpriseCouponBoxHtml(code, pct) {
    return '<div class="coupon-reveal-box">' +
      '<div class="coupon-ticket">' +
        '<div class="coupon-ticket-info"><small>كود الخصم ' + pct + '%</small><strong dir="ltr">' + V.esc(code) + '</strong></div>' +
        '<button type="button" class="btn btn-light btn-sm" data-copy-text="' + V.esc(code) + '" data-copy-msg="تم نسخ كود الخصم ' + V.esc(code) + '">' + V.icon('copy') + ' نسخ الكود</button>' +
      '</div>' +
      '<div class="coupon-reveal-actions">' +
        '<button type="button" class="btn btn-gold btn-lg" data-apply-coupon-go="1">' + V.icon('check') + ' فعّلي الخصم وتسوّقي الآن</button>' +
        '<a href="#/cart" class="btn btn-outline-light">الذهاب للسلة</a>' +
      '</div>' +
    '</div>';
  }

  V.surpriseCountdownTick = function () {
    const el = document.getElementById('surprise-countdown');
    if (!el) return;
    const now = new Date();
    const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
    let diff = Math.max(0, Math.floor((end - now) / 1000));
    const h = Math.floor(diff / 3600); diff -= h * 3600;
    const m = Math.floor(diff / 60);
    const s = diff - m * 60;
    const pad = function (x) { return String(x).padStart(2, '0'); };
    el.textContent = pad(h) + ':' + pad(m) + ':' + pad(s);
  };

  /* ---------------- ORDER TIMELINE ---------------- */
  function orderStatusBadge(status) {
    const st = V.ORDER_STATUS[status] || V.ORDER_STATUS.new;
    return '<span class="status-badge status--' + V.esc(status || 'new') + '">' + st.label + '</span>';
  }
  V.orderStatusBadge = orderStatusBadge;

  function orderTimelineHtml(order) {
    if (order.status === 'cancelled') {
      return '<div class="order-cancelled-note">' + V.icon('alert') + ' تم إلغاء هذا الطلب. لأي استفسار راسلينا عبر واتساب.</div>';
    }
    const steps = [
      { key: 'new', label: 'استلام الطلب' },
      { key: 'processing', label: 'قيد التجهيز' },
      { key: 'shipping', label: 'قيد التوصيل' },
      { key: 'delivered', label: 'تم التسليم' }
    ];
    const cur = (V.ORDER_STATUS[order.status] || V.ORDER_STATUS.new).step;
    return '<div class="status-timeline">' + steps.map(function (s, i) {
      const n = i + 1;
      const cls = n < cur ? 'is-done' : (n === cur ? 'is-current' : '');
      return '<div class="st-step ' + cls + '"><span class="st-dot">' + (n < cur ? '✓' : n) + '</span><small>' + s.label + '</small></div>';
    }).join('') + '</div>';
  }

  /* ---------------- CART & CHECKOUT ---------------- */
  V.views.cart = function (params) {
    params = params || {};
    let placedOrder = null;
    if (V.pageState.lastPlacedOrderId) {
      placedOrder = V.state.orders.find(function (o) { return o.id === V.pageState.lastPlacedOrderId; }) || null;
    } else if (params.order) {
      placedOrder = V.state.orders.find(function (o) { return o.id.toUpperCase() === String(params.order).toUpperCase(); }) || null;
    }

    if (placedOrder) {
      return '<div class="route-view page page-enter"><div class="container">' +
        '<div class="order-success-card">' +
          '<div class="success-check-ico">' + V.icon('check') + '</div>' +
          '<h1>شكراً لكِ يا ' + V.esc(placedOrder.customer.name) + '! تم استلام طلبكِ</h1>' +
          '<p>رقم طلبكِ: <button type="button" class="order-id-chip" data-copy-text="' + V.esc(placedOrder.id) + '" data-copy-msg="تم نسخ رقم الطلب">' + V.esc(placedOrder.id) + ' ' + V.icon('copy') + '</button></p>' +
          '<div class="wa-send-notice">' + V.icon('whatsapp') + ' <div><strong>خطوة أخيرة لتأكيد الطلب فوراً</strong><p>اضغطي الزر أدناه لإرسال تفاصيل طلبكِ مباشرة إلى واتساب المتجر. إذا فُتحت محادثة واتساب بعد التأكيد مباشرة فقط اضغطي «إرسال» فيها.</p></div></div>' +
          '<div class="order-success-actions">' +
            '<a class="btn btn-whatsapp btn-lg" href="' + V.waUrl(V.buildOrderMessage(placedOrder)) + '" target="_blank" rel="noopener">' + V.icon('whatsapp') + ' إرسال الطلب عبر واتساب الآن</a>' +
            '<a href="#/account?tab=orders" class="btn btn-outline">تتبّع طلبي</a>' +
            '<a href="#/shop" class="btn btn-ghost">مواصلة التسوق</a>' +
          '</div>' +
          '<div class="order-detail-box">' +
            '<h3>ملخص الطلب ' + orderStatusBadge(placedOrder.status) + '</h3>' +
            orderItemsTable(placedOrder) +
            orderTotalsRows(placedOrder.subtotal, placedOrder.discount, placedOrder.coupon, placedOrder.shipping, placedOrder.total) +
            orderTimelineHtml(placedOrder) +
            '<p class="order-address-line"><b>التوصيل إلى:</b> ' + V.esc(placedOrder.customer.name) + ' · ' + V.esc(placedOrder.customer.city) + ' — ' + V.esc(placedOrder.customer.address) + ' · <span dir="ltr">' + V.esc(placedOrder.customer.phone) + '</span></p>' +
          '</div>' +
        '</div>' +
      '</div></div>';
    }

    const d = V.cartDetailed();
    if (!d.items.length) {
      return '<div class="route-view page page-enter"><div class="container">' +
        V.pageHead('سلة التسوق', '', [{ label: 'السلة' }]) +
        '<div class="empty-state empty-state--card">' + V.icon('bag') +
          '<h3>سلتكِ فارغة الآن</h3><p>اكتشفي تشكيلتنا الجديدة واختاري ما يليق بأناقتكِ.</p>' +
          '<div class="empty-actions"><a href="#/shop" class="btn btn-primary btn-lg">ابدئي التسوق ' + V.icon('arrowLeft') + '</a><a href="#/surprise" class="btn btn-ghost btn-lg">' + V.icon('gift') + ' مفاجأة اليوم</a></div>' +
        '</div>' +
      '</div></div>';
    }

    const s = V.state.settings;
    const afterDisc = d.subtotal - d.discount;
    const remainForFree = d.freeOver > 0 ? Math.max(0, d.freeOver - afterDisc) : 0;
    const freePct = d.freeOver > 0 ? Math.min(100, Math.round((afterDisc / d.freeOver) * 100)) : 100;

    const profile = V.state.profile;
    const cities = ['بغداد', 'أربيل', 'الموصل', 'البصرة', 'النجف', 'كربلاء', 'كركوك', 'السليمانية', 'دهوك', 'بابل (الحلة)', 'الأنبار (الرمادي)', 'ذي قار (الناصرية)', 'ميسان (العمارة)', 'واسط (الكوت)', 'صلاح الدين (تكريت)', 'القادسية (الديوانية)', 'المثنى (السماوة)', 'الرياض', 'جدة', 'الدمام', 'الدوحة', 'دبي', 'أبوظبي'];

    let html = '<div class="route-view page page-enter"><div class="container">' +
      V.pageHead('سلة التسوق', 'راجعي قطعكِ واختاري طريقة الدفع المناسبة لكِ', [{ label: 'السلة' }]);

    if (d.freeOver > 0) {
      html += '<div class="free-ship-banner">' + V.icon('truck') +
        '<div><p>' + (remainForFree > 0 ? 'أضيفي بقيمة <b>' + V.money(remainForFree) + '</b> واحصلي على <b>توصيل مجاني</b>!' : 'مبروك! حصلتِ على <b>توصيل مجاني</b> لطلبكِ 🎉') + '</p><div class="free-ship-bar"><span style="width:' + freePct + '%"></span></div></div>' +
      '</div>';
    }

    html += '<div class="cart-layout">' +
      '<div class="cart-main-col">' +
        '<div class="cart-items-card">' +
          d.items.map(function (it) {
            const p = it.product;
            const sizes = Array.isArray(p.sizes) && p.sizes.length ? p.sizes : V.SIZES;
            return '<div class="cart-item">' +
              '<a href="#/product/' + p.id + '" class="cart-item-img">' + V.imgTag(p, p.name) + '</a>' +
              '<div class="cart-item-info">' +
                '<span class="product-cat">' + V.esc(p.category) + '</span>' +
                '<h3><a href="#/product/' + p.id + '">' + V.esc(p.name) + '</a></h3>' +
                '<div class="cart-item-size-row"><label>المقاس:</label><select class="select select--sm" aria-label="مقاس القطعة" data-cart-size-change="1" data-pid="' + p.id + '" data-old-size="' + V.esc(it.size) + '">' +
                  sizes.map(function (sz) { return '<option value="' + sz + '"' + (sz === it.size ? ' selected' : '') + '>' + sz + '</option>'; }).join('') +
                '</select></div>' +
                '<div class="cart-item-controls">' +
                  '<div class="qty-control">' +
                    '<button type="button" data-cart-qty="1" data-pid="' + p.id + '" data-size="' + V.esc(it.size) + '" data-delta="-1" aria-label="تقليل">' + V.icon('minus') + '</button>' +
                    '<span>' + it.qty + '</span>' +
                    '<button type="button" data-cart-qty="1" data-pid="' + p.id + '" data-size="' + V.esc(it.size) + '" data-delta="1" aria-label="زيادة">' + V.icon('plus') + '</button>' +
                  '</div>' +
                  '<button type="button" class="cart-remove-btn" data-cart-remove="1" data-pid="' + p.id + '" data-size="' + V.esc(it.size) + '">' + V.icon('trash') + ' حذف</button>' +
                '</div>' +
              '</div>' +
              '<div class="cart-item-price"><strong>' + V.money(it.lineTotal) + '</strong><small>' + V.money(p.price) + ' للقطعة</small></div>' +
            '</div>';
          }).join('') +
        '</div>' +

        '<div class="checkout-form-card">' +
          '<h2 class="card-title">' + V.icon('truck') + ' بيانات التوصيل والدفع</h2>' +
          '<form id="checkout-form" novalidate>' +
            '<div class="form-grid-2">' +
              '<label class="field"><span>الاسم الكامل *</span><input type="text" name="name" class="input" placeholder="اسمكِ الثلاثي" required value="' + V.esc(profile.name || '') + '" autocomplete="name"></label>' +
              '<label class="field"><span>رقم الهاتف (واتساب) *</span><input type="tel" name="phone" class="input" dir="ltr" placeholder="07XXXXXXXXX" required value="' + V.esc(profile.phone || '') + '" autocomplete="tel"></label>' +
              '<label class="field"><span>المدينة / المحافظة *</span><input type="text" name="city" class="input" list="cities-datalist" placeholder="اختاري أو اكتبي مدينتكِ" required value="' + V.esc(profile.city || '') + '">' +
                '<datalist id="cities-datalist">' + cities.map(function (c) { return '<option value="' + c + '"></option>'; }).join('') + '</datalist></label>' +
              '<label class="field"><span>العنوان بالتفصيل *</span><input type="text" name="address" class="input" placeholder="الحي / المنطقة، أقرب نقطة دالة" required value="' + V.esc(profile.address || '') + '" autocomplete="street-address"></label>' +
              '<div class="field"><span>موقعكِ على الخريطة (اختياري)</span><input type="hidden" name="location" id="checkout-location" value=""><button type="button" class="btn btn-outline btn-sm" data-get-location="1">' + V.icon('truck') + ' إضافة موقعي الحالي</button><small class="field-hint" id="checkout-location-msg">يساعد مندوب التوصيل في الوصول إليكِ بسرعة.</small></div>' +
              '<div class="field"><span>طريقة الاستلام</span>' +
                '<label class="check-row"><input type="radio" name="delivery" value="home" checked> <span>توصيل للمنزل</span></label>' +
                '<label class="check-row"><input type="radio" name="delivery" value="pickup"> <span>استلام من المتجر</span></label></div>' +
              '<div class="field"><span>خيارات إضافية</span>' +
                '<label class="check-row"><input type="checkbox" name="extras" value="gift"> <span>تغليف هدية</span></label>' +
                '<label class="check-row"><input type="checkbox" name="extras" value="card"> <span>إرفاق بطاقة شكر</span></label></div>' +
            '</div>' +
            '<label class="field"><span>ملاحظات إضافية (اختياري)</span><textarea name="notes" class="textarea" rows="2" placeholder="أي تفاصيل تساعد في التوصيل أو تنسيق الطلب..."></textarea></label>' +

            '<div class="pay-section">' +
              '<strong>طريقة الدفع</strong>' +
              '<div class="pay-methods">' +
                '<label class="pay-method is-selected"><input type="radio" name="payment" value="cod" checked><span class="pm-icon">' + V.icon('cash') + '</span><span><strong>الدفع عند الاستلام</strong><small>ادفعي نقداً عند وصول طلبكِ لباب منزلكِ</small></span></label>' +
                '<label class="pay-method"><input type="radio" name="payment" value="card"><span class="pm-icon">' + V.icon('card') + '</span><span><strong>الدفع بالبطاقة</strong><small>مدى · فيزا · ماستركارد <em>(تجريبي)</em></small></span></label>' +
              '</div>' +
              '<div id="card-fields" class="card-fields" hidden>' +
                '<div class="demo-badge">' + V.icon('info') + ' وضع تجريبي: لا يتم خصم أي مبلغ، ولا تُحفظ بيانات بطاقتكِ في المتصفح أو تُرسل عبر واتساب.</div>' +
                '<div class="form-grid-2">' +
                  '<label class="field"><span>رقم البطاقة (تجريبي)</span><input type="text" id="demo-card-num" class="input" dir="ltr" inputmode="numeric" placeholder="4242 4242 4242 4242" autocomplete="off"></label>' +
                  '<label class="field"><span>تاريخ الانتهاء (MM/YY)</span><input type="text" id="demo-card-exp" class="input" dir="ltr" placeholder="12/28" autocomplete="off"></label>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</form>' +
        '</div>' +
      '</div>' +

      '<aside class="cart-summary">' +
        '<h3 class="card-title">ملخص الطلب</h3>' +
        '<div class="coupon-box">' +
          (d.coupon
            ? '<div class="coupon-applied">' + V.icon('check') + '<div><strong>' + V.esc(d.coupon) + '</strong><small>خصم ' + d.couponPercent + '% مفعّل</small></div><button type="button" class="link-btn" data-coupon-remove="1">إزالة</button></div>'
            : '<form id="coupon-form" class="coupon-input-row"><input type="text" id="coupon-input" class="input" dir="ltr" aria-label="كود الخصم" placeholder="كود الخصم (FIRDA20)" value="' + V.esc(V.state.coupon || '') + '"><button type="submit" class="btn btn-outline">تطبيق</button></form>' +
              '<a href="#/surprise" class="coupon-hint">' + V.icon('gift') + ' احصلي على كود خصم اليوم من «مفاجأة اليوم»</a>') +
        '</div>' +
        orderTotalsRows(d.subtotal, d.discount, d.coupon, d.shipping, d.total) +
        '<button type="submit" form="checkout-form" class="btn btn-primary btn-lg btn-block place-order-btn">' + V.icon('check') + ' تأكيد الطلب وإرساله عبر واتساب</button>' +
        '<p class="summary-note">' + V.icon('info') + ' سيُحفظ طلبكِ في حسابكِ ويُفتح واتساب لإرسال تفاصيله إلى المتجر.</p>' +
        '<a href="' + V.waUrl(V.DEFAULT_WA_TEXT) + '" target="_blank" rel="noopener" class="btn btn-whatsapp-soft btn-block btn-sm">' + V.icon('whatsapp') + ' تحتاجين مساعدة؟ راسلينا واتساب</a>' +
      '</aside>' +
    '</div>';

    html += '</div></div>';
    return html;
  };

  function orderItemsTable(order) {
    return '<div class="order-items-list">' + order.items.map(function (it) {
      const pseudo = { img: it.img, image: it.image, name: it.name };
      return '<div class="order-item-line">' +
        '<span class="oi-thumb">' + V.imgTag(pseudo, it.name) + '</span>' +
        '<div class="oi-info"><strong>' + V.esc(it.name) + '</strong><small>المقاس: ' + V.esc(it.size) + ' × ' + it.qty + '</small></div>' +
        '<span class="oi-price">' + V.money(it.price * it.qty) + '</span>' +
      '</div>';
    }).join('') + '</div>';
  }

  function orderTotalsRows(subtotal, discount, coupon, shipping, total) {
    return '<div class="totals-rows">' +
      '<div><span>المجموع الفرعي</span><b>' + V.money(subtotal) + '</b></div>' +
      (discount > 0 ? '<div class="discount-row"><span>الخصم (' + V.esc(coupon || '') + ')</span><b>-' + V.money(discount) + '</b></div>' : '') +
      '<div><span>رسوم التوصيل</span><b>' + (shipping === 0 ? '<span class="free-text">مجاني</span>' : V.money(shipping)) + '</b></div>' +
      '<div class="total-grand"><span>الإجمالي النهائي</span><strong>' + V.money(total) + '</strong></div>' +
    '</div>';
  }

  function handleCheckoutSubmit(form) {
    const fd = new FormData(form);
    const customer = {
      name: String(fd.get('name') || '').trim(),
      phone: toEnDigits(fd.get('phone')).replace(/[^\d+]/g, ''),
      city: String(fd.get('city') || '').trim(),
      address: String(fd.get('address') || '').trim(),
      location: String(fd.get('location') || '').trim(),
      delivery: fd.get('delivery') === 'pickup' ? 'استلام من المتجر' : 'توصيل للمنزل',
      extras: fd.getAll('extras').map(function (v) { return v === 'gift' ? 'تغليف هدية' : (v === 'card' ? 'بطاقة شكر' : v); }).join('، ')
    };
    const notes = String(fd.get('notes') || '').trim();
    const payment = String(fd.get('payment') || 'cod');

    form.querySelectorAll('.input, .textarea').forEach(function (el) { el.classList.remove('is-invalid'); });

    const fail = function (msg, fieldName) {
      V.toast(msg, 'error');
      if (fieldName) {
        const el = form.querySelector('[name="' + fieldName + '"]');
        if (el) { el.classList.add('is-invalid'); el.focus(); }
      }
    };

    if (customer.name.length < 2) return fail('يرجى كتابة الاسم الكامل.', 'name');
    const digitsOnly = customer.phone.replace(/\D/g, '');
    if (digitsOnly.length < 8 || digitsOnly.length > 15) return fail('يرجى إدخال رقم هاتف صحيح (8–15 رقماً).', 'phone');
    if (!customer.city) return fail('يرجى اختيار المدينة أو المحافظة.', 'city');
    if (customer.address.length < 4) return fail('يرجى كتابة العنوان بالتفصيل ليصلكِ مندوب التوصيل.', 'address');

    if (payment === 'card') {
      const num = toEnDigits((document.getElementById('demo-card-num') || {}).value || '').replace(/\D/g, '');
      const exp = String((document.getElementById('demo-card-exp') || {}).value || '').trim();
      if (num.length < 12 || num.length > 19) {
        V.toast('في الوضع التجريبي: أدخلي رقم بطاقة من 12–19 رقماً (مثلاً 4242424242424242) للتجربة.', 'info');
        const el = document.getElementById('demo-card-num'); if (el) el.focus();
        return;
      }
      if (!/^\d{2}\s*\/\s*\d{2}$/.test(exp)) {
        V.toast('أدخلي تاريخ الانتهاء بصيغة MM/YY للتجربة (مثلاً 12/28).', 'info');
        const el = document.getElementById('demo-card-exp'); if (el) el.focus();
        return;
      }
    }

    const order = V.createOrder(customer, payment, notes);
    if (!order) { V.toast('السلة فارغة — أضيفي قطعة أولاً.', 'error'); return; }
    if (V.cloud) V.cloud.submitOrder(order);

    const waLink = V.waUrl(V.buildOrderMessage(order));
    try { window.open(waLink, '_blank', 'noopener'); } catch (e) { /* popup blocked — fallback button shown */ }

    V.pageState.lastPlacedOrderId = order.id;
    V.syncChrome('cart');
    if (V.renderRoute) V.renderRoute({ keepScroll: false, forceTop: true });
    V.toast('تم تسجيل طلبكِ ' + order.id + ' بنجاح 🌸', 'success');
  }

  V.closetHtml = function () {
    const owned = [];
    const seen = {};
    V.state.orders.filter(function (o) { return o.status !== 'cancelled'; }).forEach(function (o) {
      (o.items || []).forEach(function (it) {
        const p = V.getProduct(it.productId);
        if (p && !seen[p.id]) { seen[p.id] = true; owned.push(p); }
      });
    });

    if (!owned.length) {
      return '<div class="empty-state empty-state--card">' + V.icon('sparkles') + '<h3>خزانتي الذكية فارغة</h3><p>ستظهر هنا القطع التي اشتريتِها من التطبيق، مع اقتراحات لتنسيقها مع قطع جديدة.</p><a href="#/shop" class="btn btn-primary">تسوّقي الآن</a></div>';
    }

    const pairs = {
      'بلوزات': ['بناطيل', 'جاكيتات ومعاطف'],
      'بناطيل': ['بلوزات', 'جاكيتات ومعاطف'],
      'فساتين': ['جاكيتات ومعاطف'],
      'أطقم': ['جاكيتات ومعاطف'],
      'جاكيتات ومعاطف': ['بلوزات', 'بناطيل', 'فساتين']
    };
    const ownedIds = owned.map(function (p) { return p.id; });
    const picks = [];
    owned.forEach(function (base) {
      const targets = pairs[base.category] || [];
      V.state.products.forEach(function (cand) {
        if (ownedIds.indexOf(cand.id) !== -1 || targets.indexOf(cand.category) === -1 || V.isOutOfStock(cand)) return;
        if (picks.some(function (s) { return s.item.id === cand.id; })) return;
        if (picks.length < 6) picks.push({ base: base, item: cand });
      });
    });

    return '<section class="closet">' +
      '<div class="closet-head">' + V.icon('sparkles') + '<h3>قطعي المشتراة</h3></div>' +
      '<div class="closet-owned">' + owned.map(function (p) {
        return '<a href="#/product/' + p.id + '" class="closet-item">' + V.imgTag(p, p.name) + '<span>' + V.esc(p.name) + '</span></a>';
      }).join('') + '</div>' +
      '<div class="closet-head">' + V.icon('sparkles') + '<h3>اقتراحات تنسيق لكِ</h3></div>' +
      (picks.length ? '<div class="closet-picks">' + picks.map(function (s) {
        return '<a href="#/product/' + s.item.id + '" class="closet-pick">' +
          '<div class="closet-pair">' + V.imgTag(s.base, s.base.name) + '<b>+</b>' + V.imgTag(s.item, s.item.name) + '</div>' +
          '<span>جرّبي <b>' + V.esc(s.item.name) + '</b> مع <b>' + V.esc(s.base.name) + '</b></span>' +
        '</a>';
      }).join('') + '</div>' : '<p class="muted-text">لا توجد اقتراحات متاحة الآن، تابعينا لقطع جديدة.</p>') +
    '</section>';
  };

  V.tryonHtml = function () {
    const opts = V.state.products.map(function (p) {
      return '<option value="' + p.id + '">' + V.esc(p.name) + '</option>';
    }).join('');
    return '<section class="tryon">' +
      '<div class="closet-head">' + V.icon('sparkles') + '<h3>تجربة الملابس</h3></div>' +
      '<p class="muted-text">ارفعي صورة واضحة لكِ، واختاري قطعة لترَي تقريبًا كيف تظهر عليكِ. الصورة تبقى على جهازكِ ولا تُرسل إلى أي جهة.</p>' +
      '<div class="tryon-grid">' +
        '<div class="tryon-controls">' +
          '<label class="field"><span>صورتكِ</span><input type="file" id="tryon-file" accept="image/*" class="input"></label>' +
          '<label class="field"><span>القطعة</span><select id="tryon-product" class="select">' + opts + '</select></label>' +
          '<button type="button" class="btn btn-outline" data-tryon-save="1">حفظ المعاينة</button>' +
          '<small class="field-hint">هذه معاينة تقريبية وليست تجربة دقيقة.</small>' +
        '</div>' +
        '<div class="tryon-stage"><canvas id="tryon-canvas" width="600" height="800"></canvas><p id="tryon-msg" class="muted-text">اختاري صورتكِ لتبدأ المعاينة.</p></div>' +
      '</div>' +
    '</section>';
  };

  V._tryonPhoto = null;

  V.tryonLoad = function (file) {
    if (!file || !/^image\//.test(file.type)) return;
    const img = new Image();
    img.onload = function () {
      V._tryonPhoto = img;
      const msg = document.getElementById('tryon-msg');
      if (msg) msg.hidden = true;
      V.tryonDraw();
    };
    img.src = URL.createObjectURL(file);
  };

  V.tryonDraw = function () {
    const canvas = document.getElementById('tryon-canvas');
    const sel = document.getElementById('tryon-product');
    if (!canvas || !sel) return;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#f5efe9';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (!V._tryonPhoto) return;
    const img = V._tryonPhoto;
    const r = Math.min(canvas.width / img.width, canvas.height / img.height);
    const w = img.width * r, h = img.height * r;
    ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    const prod = V.getProduct(Number(sel.value));
    if (!prod) return;
    const pimg = new Image();
    pimg.onload = function () {
      const pw = 340;
      const ph = Math.min(pimg.height * pw / pimg.width, 480);
      ctx.globalAlpha = 0.85;
      ctx.drawImage(pimg, (canvas.width - pw) / 2, 230, pw, ph);
      ctx.globalAlpha = 1;
    };
    pimg.src = V.productImgSrc(prod);
  };

  V.tryonSave = function () {
    const canvas = document.getElementById('tryon-canvas');
    if (!canvas || !V._tryonPhoto) { V.toast('اختاري صورتكِ أولًا.', 'info'); return; }
    try {
      const link = document.createElement('a');
      link.download = 'معاينة-فيردا.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (e) {
      V.toast('تعذّر حفظ المعاينة من هذا المتصفح.', 'error');
    }
  };

  /* ---------------- ACCOUNT ---------------- */
  function statusTimelineMini(order) {
    return orderTimelineHtml(order);
  }

  V.views.account = function (params) {
    params = params || {};
    const tab = params.tab || 'profile';
    V.pageState.accountTab = tab;
    const profile = V.state.profile;
    const initials = profile.name ? profile.name.trim().charAt(0) : '';
    const displaySize = profile.size || V.suggestSize(profile.weight, profile.height) || '';

    let html = '<div class="route-view page page-enter account-page"><div class="container">' +
      V.pageHead('حسابي', 'إدارة بياناتكِ ومقاسكِ المقترح وطلباتكِ ومفضّلتكِ في مكان واحد', [{ label: 'حسابي' }]);

    html += '<div class="account-hero-card">' +
      '<div class="account-avatar">' + (initials ? V.esc(initials) : V.icon('user')) + '</div>' +
      '<div class="account-hello"><h2>' + (profile.name ? 'أهلاً بكِ، ' + V.esc(profile.name) : 'مرحباً بكِ في أزياء فيردا 🌸') + '</h2><p>' + (displaySize ? 'مقاسكِ المقترح محفوظ: <b class="brand-text">' + displaySize + '</b>' : 'احفظي وزنكِ لنقترح عليكِ المقاس المناسب تلقائياً في كل القطع.') + '</p></div>' +
      '<a href="' + V.waUrl(V.DEFAULT_WA_TEXT) + '" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">' + V.icon('whatsapp') + ' تواصلي معنا</a>' +
    '</div>';

    html += '<div class="account-tabs" role="tablist">' +
      '<a href="#/account?tab=profile" class="account-tab' + (tab === 'profile' ? ' is-active' : '') + '">' + V.icon('user') + ' بياناتي ومقاسي</a>' +
      '<a href="#/account?tab=orders" class="account-tab' + (tab === 'orders' ? ' is-active' : '') + '">' + V.icon('box') + ' طلباتي <span class="tab-count">' + V.state.orders.length + '</span></a>' +
      '<a href="#/account?tab=favorites" class="account-tab' + (tab === 'favorites' ? ' is-active' : '') + '">' + V.icon('heart') + ' المفضلة <span class="tab-count">' + V.state.favorites.length + '</span></a>' +
      '<a href="#/account?tab=closet" class="account-tab' + (tab === 'closet' ? ' is-active' : '') + '">' + V.icon('sparkles') + ' خزانتي الذكية</a>' +
      '<a href="#/account?tab=tryon" class="account-tab' + (tab === 'tryon' ? ' is-active' : '') + '">' + V.icon('sparkles') + ' تجربة الملابس</a>' +
    '</div>';

    if (tab === 'closet') {
      html += V.closetHtml();
    } else if (tab === 'tryon') {
      html += V.tryonHtml();
    } else if (tab === 'orders') {
      const highlight = params.highlight || '';
      const list = V.state.orders;
      html += '<div class="track-box">' +
        '<div class="track-box-head"><strong>' + V.icon('search') + ' تتبّعي طلبكِ برقمه</strong><small>أدخلي رقم الطلب (مثل VRD-123456) أو رقم هاتفكِ للبحث في طلبات هذا الجهاز</small></div>' +
        '<div class="track-box-row"><input type="text" id="track-input" class="input" dir="ltr" aria-label="رقم الطلب للتتبع" placeholder="VRD-XXXXXX"><button type="button" class="btn btn-primary" data-track-order="1">تتبّع</button></div>' +
        '<div id="track-feedback" class="track-feedback"></div>' +
      '</div>';

      if (!list.length) {
        html += '<div class="empty-state empty-state--card">' + V.icon('box') + '<h3>لا توجد طلبات على هذا الجهاز بعد</h3><p>عند إتمام أول طلب سيظهر هنا مع رقم تتبّع وتحديثات حالته.</p><a href="#/shop" class="btn btn-primary">تسوّقي الآن</a></div>';
      } else {
        html += '<div class="orders-list">' + list.map(function (o) {
          return '<article class="order-card' + (o.id === highlight ? ' is-highlight' : '') + '" id="order-' + V.esc(o.id) + '">' +
            '<div class="order-card-head">' +
              '<div><span class="order-code" dir="ltr">' + V.esc(o.id) + '</span><small class="order-date">' + V.esc(V.formatDateAr(o.createdAt)) + '</small></div>' +
              orderStatusBadge(o.status) +
            '</div>' +
            orderItemsTable(o) +
            statusTimelineMini(o) +
            '<div class="order-card-foot">' +
              '<div class="order-total-inline">الإجمالي: <strong>' + V.money(o.total) + '</strong> · الدفع: ' + (o.payment === 'card' ? 'بطاقة (تجريبي)' : 'عند الاستلام') + '</div>' +
              '<div class="order-card-actions">' +
                '<a href="' + V.waUrl(V.buildOrderMessage(o)) + '" target="_blank" rel="noopener" class="btn btn-sm btn-whatsapp-soft">' + V.icon('whatsapp') + ' إرسال تفاصيل الطلب</a>' +
                '<a href="' + V.waUrl('مرحباً أزياء فيردا 🌸، أودّ الاستفسار عن حالة طلبي رقم: ' + o.id) + '" target="_blank" rel="noopener" class="btn btn-sm btn-outline">الاستفسار عن الحالة</a>' +
                '<button type="button" class="icon-btn" data-copy-text="' + V.esc(o.id) + '" data-copy-msg="تم نسخ رقم الطلب" title="نسخ رقم الطلب" aria-label="نسخ رقم الطلب">' + V.icon('copy') + '</button>' +
              '</div>' +
            '</div>' +
          '</article>';
        }).join('') + '</div>';
      }
    } else if (tab === 'favorites') {
      const favProducts = V.state.products.filter(function (p) { return V.state.favorites.includes(p.id); });
      html += favProducts.length ? V.productGrid(favProducts) : '<div class="empty-state empty-state--card">' + V.icon('heart') + '<h3>قائمة المفضلة فارغة</h3><p>اضغطي على أيقونة القلب في أي قطعة لحفظها هنا والعودة إليها بسهولة.</p><a href="#/shop" class="btn btn-primary">اكتشفي القطع</a></div>';
    } else {
      html += '<div class="profile-card">' +
        '<form id="profile-form" novalidate>' +
          '<h3 class="card-title">بياناتي الشخصية</h3>' +
          '<div class="form-grid-2">' +
            '<label class="field"><span>الاسم</span><input type="text" name="name" class="input" value="' + V.esc(profile.name || '') + '" placeholder="اسمكِ"></label>' +
            '<label class="field"><span>رقم الهاتف</span><input type="tel" name="phone" class="input" dir="ltr" value="' + V.esc(profile.phone || '') + '" placeholder="07XXXXXXXXX"></label>' +
            '<label class="field"><span>المدينة</span><input type="text" name="city" class="input" value="' + V.esc(profile.city || '') + '" placeholder="مدينتكِ"></label>' +
            '<label class="field"><span>العنوان</span><input type="text" name="address" class="input" value="' + V.esc(profile.address || '') + '" placeholder="الحي / المنطقة"></label>' +
          '</div>' +
          '<h3 class="card-title" style="margin-top:24px">' + V.icon('ruler') + ' المقاس الذكي من الوزن</h3>' +
          '<p class="muted-text">تُملأ هذه البيانات تلقائياً عند اختيار «اقتراح من الوزن»، وتُستخدم لتجهيز المقاس المناسب لكِ مسبقاً.</p>' +
          '<div class="form-grid-2">' +
            '<label class="field"><span>الوزن (كغم)</span><input type="number" name="weight" id="prof-weight" class="input" min="30" max="200" value="' + V.esc(profile.weight || '') + '" placeholder="مثال: 60"></label>' +
            '<label class="field"><span>الطول (سم) — اختياري</span><input type="number" name="height" id="prof-height" class="input" min="120" max="210" value="' + V.esc(profile.height || '') + '" placeholder="مثال: 165"></label>' +
          '</div>' +
          '<label class="field" style="max-width:280px"><span>المقاس المفضّل</span><select name="size" id="prof-size" class="select">' +
            '<option value="">تلقائي حسب الوزن</option>' +
            V.SIZES.map(function (s) { return '<option value="' + s + '"' + (profile.size === s ? ' selected' : '') + '>' + s + '</option>'; }).join('') +
          '</select></label>' +
          '<div class="profile-submit-row"><button type="submit" class="btn btn-primary btn-lg">' + V.icon('check') + ' حفظ البيانات</button></div>' +
        '</form>' +
      '</div>';
    }

    html += '</div></div>';
    return html;
  };

  /* ---------------- NOTIFICATIONS ---------------- */
  V.views.notifications = function () {
    const list = V.state.notifications.slice().sort(function (a, b) { return (b.time || 0) - (a.time || 0); });
    const unread = list.filter(function (n) { return !n.read; }).length;
    let perm = 'default';
    try { if ('Notification' in window) perm = Notification.permission; } catch (e) { perm = 'unsupported'; }
    const permLabel = perm === 'granted' ? 'إشعارات المتصفح مفعّلة ✓' : (perm === 'denied' ? 'الإشعارات محظورة من إعدادات المتصفح' : 'تفعيل إشعارات المتصفح');

    let html = '<div class="route-view page page-enter notifs-page"><div class="container container--narrow">' +
      V.pageHead('الإشعارات', unread > 0 ? 'لديكِ ' + unread + ' إشعارات غير مقروءة' : 'جميع الإشعارات مقروءة', [{ label: 'الإشعارات' }]);

    html += '<div class="notifs-toolbar">' +
      '<div class="notifs-actions">' +
        '<button type="button" class="btn btn-outline btn-sm" data-notifs-readall="1"' + (unread === 0 ? ' disabled' : '') + '>' + V.icon('check') + ' تحديد الكل كمقروء</button>' +
        (list.length ? '<button type="button" class="btn btn-ghost btn-sm" data-notifs-clear="1">' + V.icon('trash') + ' مسح الكل</button>' : '') +
      '</div>' +
      '<button type="button" class="btn btn-soft btn-sm" data-enable-push="1">' + V.icon('bell') + ' ' + permLabel + '</button>' +
    '</div>';

    if (!list.length) {
      html += '<div class="empty-state empty-state--card">' + V.icon('bell') + '<h3>لا توجد إشعارات حالياً</h3><p>سنخبركِ هنا بكل جديد ومفاجأة وعروض أزياء فيردا فور وصولها.</p><a href="#/shop" class="btn btn-primary">تصفّحي المتجر</a></div>';
    } else {
      html += '<div class="notif-list">' + list.map(function (n) {
        return '<div class="notif-item' + (n.read ? ' is-read' : ' is-unread') + '">' +
          '<a href="' + V.esc(n.link || '#/home') + '" class="notif-link" data-notif-open="' + V.esc(n.id) + '">' +
            '<span class="notif-ico notif-ico--' + V.esc(n.icon || 'bell') + '">' + V.icon(n.icon || 'bell') + '</span>' +
            '<span class="notif-body"><strong>' + V.esc(n.title) + '</strong><p>' + V.esc(n.body) + '</p><small>' + V.esc(V.timeAgo(n.time)) + '</small></span>' +
            (!n.read ? '<span class="notif-dot" aria-label="غير مقروء"></span>' : '') +
          '</a>' +
        '</div>';
      }).join('') + '</div>';
    }

    html += '</div></div>';
    return html;
  };

  /* ---------------- DELEGATED VIEW EVENTS ---------------- */
  function selectPdpSize(size) {
    const st = V.pageState.pdp;
    if (!st) return;
    st.size = size;
    document.querySelectorAll('#pdp-sizes [data-pdp-size]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-pdp-size') === size);
    });
    const lbl = document.getElementById('pdp-selected-size-label');
    if (lbl) lbl.textContent = size;
  }

  V.handleViewEvent = function (type, e) {
    const target = e.target;
    if (!target) return;

    if (type === 'submit') {
      const sid = target && target.getAttribute ? target.getAttribute('id') : '';
      if (sid === 'checkout-form') {
        e.preventDefault();
        handleCheckoutSubmit(target);
      } else if (sid === 'coupon-form') {
        e.preventDefault();
        const inp = document.getElementById('coupon-input');
        const res = V.applyCoupon(inp ? inp.value : '');
        V.toast(res.msg, res.ok ? 'success' : 'error');
        if (res.ok) { V.rerender({ keepScroll: true }); }
      } else if (sid === 'profile-form') {
        e.preventDefault();
        const fd = new FormData(target);
        const w = toEnDigits(fd.get('weight')).trim();
        const h = toEnDigits(fd.get('height')).trim();
        const chosen = String(fd.get('size') || '');
        const suggested = V.suggestSize(w, h);
        V.state.profile = Object.assign({}, V.state.profile, {
          name: String(fd.get('name') || '').trim(),
          phone: toEnDigits(fd.get('phone')).trim(),
          city: String(fd.get('city') || '').trim(),
          address: String(fd.get('address') || '').trim(),
          weight: w,
          height: h,
          size: chosen || suggested || V.state.profile.size || ''
        });
        V.save.profile();
        V.toast('تم حفظ بياناتكِ ومقاسكِ المقترح (' + (V.state.profile.size || '—') + ') ✓', 'success');
        V.rerender({ keepScroll: true });
      }
      return;
    }

    if (type === 'input') {
      if (target.id === 'shop-q') {
        V.pageState.shopFilters.q = target.value;
        clearTimeout(V._shopDebounce);
        V._shopDebounce = setTimeout(refreshShopResults, 140);
      } else if (target.id === 'prof-weight' || target.id === 'prof-height') {
        const w = toEnDigits((document.getElementById('prof-weight') || {}).value);
        const h = toEnDigits((document.getElementById('prof-height') || {}).value);
        const sug = V.suggestSize(w, h);
        const sel = document.getElementById('prof-size');
        if (sug && sel && !sel.value) sel.value = sug;
      }
      return;
    }

    if (type === 'change') {
      if (target.id === 'shop-sort') {
        V.pageState.shopFilters.sort = target.value;
        refreshShopResults();
      } else if (target.matches('[data-cart-size-change]')) {
        const pid = Number(target.getAttribute('data-pid'));
        const oldSize = target.getAttribute('data-old-size');
        const newSize = target.value;
        if (newSize !== oldSize) {
          const existing = V.state.cart.find(function (x) { return x.productId === pid && x.size === newSize; });
          const cur = V.state.cart.find(function (x) { return x.productId === pid && x.size === oldSize; });
          if (cur) {
            if (existing) {
              existing.qty += cur.qty;
              V.state.cart = V.state.cart.filter(function (x) { return x !== cur; });
            } else {
              cur.size = newSize;
            }
            V.save.cart();
            V.syncChrome('cart');
            V.rerender({ keepScroll: true });
            V.toast('تم تغيير المقاس إلى ' + newSize, 'success');
          }
        }
      } else if (target.name === 'payment') {
        const box = document.getElementById('card-fields');
        if (box) box.hidden = target.value !== 'card';
        document.querySelectorAll('.pay-method').forEach(function (lbl) {
          const r = lbl.querySelector('input[type="radio"]');
          lbl.classList.toggle('is-selected', !!(r && r.checked));
        });
      } else if (target.id === 'pdp-qty') {
        let q = parseInt(target.value, 10) || 1;
        q = Math.max(1, Math.min(99, q));
        target.value = q;
        if (V.pageState.pdp) V.pageState.pdp.qty = q;
      }
      return;
    }

    if (type === 'click') {
      // Never steal normal link navigation unless we intentionally handle a button
      const shopCat = target.closest('[data-shop-cat]');
      if (shopCat) { V.pageState.shopFilters.category = shopCat.getAttribute('data-shop-cat') || ''; refreshShopResults(); return; }

      const shopSize = target.closest('[data-shop-size]');
      if (shopSize) {
        const s = shopSize.getAttribute('data-shop-size');
        V.pageState.shopFilters.size = V.pageState.shopFilters.size === s ? '' : s;
        refreshShopResults();
        return;
      }
      if (target.closest('[data-shop-sale]')) {
        V.pageState.shopFilters.sale = !V.pageState.shopFilters.sale;
        refreshShopResults();
        return;
      }
      if (target.closest('[data-shop-reset]')) {
        V.pageState.shopFilters = { category: '', q: '', sort: 'featured', size: '', sale: false };
        const qEl = document.getElementById('shop-q'); if (qEl) qEl.value = '';
        const sEl = document.getElementById('shop-sort'); if (sEl) sEl.value = 'featured';
        refreshShopResults();
        return;
      }

      const pdpSize = target.closest('[data-pdp-size]');
      if (pdpSize && !pdpSize.disabled) { selectPdpSize(pdpSize.getAttribute('data-pdp-size')); return; }

      const pdpQty = target.closest('[data-pdp-qty]');
      if (pdpQty) {
        const input = document.getElementById('pdp-qty');
        let q = (V.pageState.pdp ? V.pageState.pdp.qty : (parseInt(input && input.value, 10) || 1)) + Number(pdpQty.getAttribute('data-pdp-qty'));
        q = Math.max(1, Math.min(99, q));
        if (input) input.value = q;
        if (V.pageState.pdp) V.pageState.pdp.qty = q;
        return;
      }

      if (target.closest('[data-pdp-suggest]')) {
        const inp = document.getElementById('pdp-weight');
        const w = toEnDigits(inp ? inp.value : '');
        const sug = V.suggestSize(w, V.state.profile.height);
        const msg = document.getElementById('pdp-size-msg');
        if (!sug) {
          if (msg) msg.textContent = 'يرجى إدخال وزن صحيح بالكيلوغرام (مثلاً 60).';
          if (inp) inp.focus();
          return;
        }
        const p = V.getProduct(V.pageState.pdp && V.pageState.pdp.id);
        const sizes = p && Array.isArray(p.sizes) ? p.sizes : V.SIZES;
        V.state.profile.weight = w;
        V.state.profile.size = sug;
        V.save.profile();
        if (sizes.includes(sug)) selectPdpSize(sug);
        if (msg) msg.innerHTML = 'مقاسكِ المقترح هو <b>' + sug + '</b> — ' + (sizes.includes(sug) ? 'تم اختياره لكِ تلقائياً ✓' : 'راسلينا واتساب للتأكد من توفره.');
        return;
      }

      if (target.closest('[data-open-pdp-guide]')) {
        const st = V.pageState.pdp;
        V.openSizeGuide(function (size) {
          V.closeModal();
          selectPdpSize(size);
        });
        return;
      }

      const pdpAdd = target.closest('[data-pdp-add]');
      if (pdpAdd && !pdpAdd.disabled) {
        const st = V.pageState.pdp || { size: 'M', qty: 1 };
        const input = document.getElementById('pdp-qty');
        V.addToCart(Number(pdpAdd.getAttribute('data-pdp-add')), st.size, input ? input.value : st.qty);
        return;
      }

      const pdpBuy = target.closest('[data-pdp-buy]');
      if (pdpBuy && !pdpBuy.disabled) {
        const st = V.pageState.pdp || { size: 'M', qty: 1 };
        const input = document.getElementById('pdp-qty');
        if (V.addToCart(Number(pdpBuy.getAttribute('data-pdp-buy')), st.size, input ? input.value : st.qty)) {
          V.pageState.lastPlacedOrderId = null;
          location.hash = '#/cart';
        }
        return;
      }

      const shareBtn = target.closest('[data-share-product]');
      if (shareBtn) {
        const p = V.getProduct(shareBtn.getAttribute('data-share-product'));
        if (p) V.shareProduct(p);
        return;
      }

      const voteBtn = target.closest('[data-vote]');
      if (voteBtn) {
        const id = Number(voteBtn.getAttribute('data-vote'));
        const res = V.toggleVote(id);
        voteBtn.classList.remove('pop');
        void voteBtn.offsetWidth;
        voteBtn.classList.add('pop');
        const isVotePage = document.querySelector('.vote-podium');
        if (isVotePage) {
          V.rerender({ keepScroll: true });
        } else {
          // Update all buttons for same product in view
          document.querySelectorAll('[data-vote="' + id + '"]').forEach(function (b) {
            b.classList.toggle('btn-primary', res.voted);
            b.classList.toggle('is-voted', res.voted);
            b.classList.toggle('btn-outline', !res.voted);
            b.setAttribute('aria-pressed', res.voted ? 'true' : 'false');
            const txt = b.querySelector('span'); if (txt) txt.textContent = res.voted ? 'تم التصويت · ' : 'صوّتي للقطعة · ';
            const vn = b.querySelector('.vote-num'); if (vn) vn.textContent = res.votes;
          });
        }
        if (res.voted) V.toast('شكراً لتصويتكِ — صوتكِ يصنع فرقاً ♥', 'success');
        return;
      }

      if (target.closest('[data-surprise-reveal]')) {
        try { sessionStorage.setItem('verda_surprise_day', todayKey()); } catch (err) { /* ignore */ }
        V.pageState.surpriseOpened = true;
        const card = document.getElementById('surprise-card');
        if (card) card.classList.add('is-open', 'just-revealed');
        const zone = document.getElementById('surprise-reveal-zone');
        if (zone) zone.innerHTML = surpriseCouponBoxHtml(V.state.settings.couponCode || 'FIRDA20', V.state.settings.couponPercent || 20);
        V.toast('مبروك! تم فتح مفاجأة اليوم 🎁', 'success');
        return;
      }

      const copyBtn = target.closest('[data-copy-text]');
      if (copyBtn) {
        V.copyText(copyBtn.getAttribute('data-copy-text'), copyBtn.getAttribute('data-copy-msg') || 'تم النسخ');
        return;
      }

      if (target.closest('[data-apply-coupon-go]')) {
        const code = V.state.settings.couponCode || 'FIRDA20';
        const res = V.applyCoupon(code);
        V.toast(res.msg, 'success');
        location.hash = '#/shop';
        return;
      }

      const cQty = target.closest('[data-cart-qty]');
      if (cQty) {
        const pid = Number(cQty.getAttribute('data-pid'));
        const size = cQty.getAttribute('data-size');
        const delta = Number(cQty.getAttribute('data-delta'));
        const item = V.state.cart.find(function (x) { return x.productId === pid && x.size === size; });
        if (item) {
          V.setCartQty(pid, size, item.qty + delta);
          V.rerender({ keepScroll: true });
        }
        return;
      }

      const cRem = target.closest('[data-cart-remove]');
      if (cRem) {
        V.removeFromCart(Number(cRem.getAttribute('data-pid')), cRem.getAttribute('data-size'));
        V.rerender({ keepScroll: true });
        V.toast('تم حذف القطعة من السلة', 'info');
        return;
      }

      if (target.closest('[data-coupon-remove]')) {
        V.removeCoupon();
        V.rerender({ keepScroll: true });
        return;
      }

      if (target.closest('[data-track-order]')) {
        const inp = document.getElementById('track-input');
        const fb = document.getElementById('track-feedback');
        const q = String(inp ? inp.value : '').trim().toUpperCase();
        document.querySelectorAll('.order-card.is-highlight').forEach(function (el) { el.classList.remove('is-highlight'); });
        if (!q) { if (fb) fb.innerHTML = '<span class="text-warn">اكتبي رقم الطلب أولاً.</span>'; return; }
        const digits = q.replace(/\D/g, '');
        let matches = [];
        if (digits.length >= 8 && q.indexOf('VRD') !== 0) {
          matches = V.state.orders.filter(function (o) { return o.customer.phone.replace(/\D/g, '').indexOf(digits.slice(-8)) !== -1; });
        } else {
          matches = V.state.orders.filter(function (o) { return o.id.toUpperCase() === q || o.id.toUpperCase() === 'VRD-' + digits; });
        }
        if (matches.length) {
          matches.forEach(function (o) {
            const card = document.getElementById('order-' + o.id);
            if (card) card.classList.add('is-highlight');
          });
          const first = document.getElementById('order-' + matches[0].id);
          if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
          if (fb) fb.innerHTML = '<span class="text-ok">تم العثور على ' + matches.length + (matches.length === 1 ? ' طلب — الحالة الحالية: ' : ' طلبات لكِ — آخر حالة: ') + '</span>' + orderStatusBadge(matches[0].status);
        } else {
          const waTrack = V.waUrl('مرحباً أزياء فيردا 🌸، أودّ تتبّع طلبي: ' + (inp ? inp.value.trim() : ''));
          if (fb) fb.innerHTML = '<span class="text-warn">لم نجد هذا الرقم في طلبات هذا الجهاز (ربما طلبتِ من جهاز آخر).</span> <a href="' + waTrack + '" target="_blank" rel="noopener" class="btn btn-xs btn-whatsapp-soft">تتبّع فوري عبر واتساب</a>';
        }
        return;
      }

      if (target.closest('[data-notifs-readall]')) {
        V.state.notifications.forEach(function (n) { n.read = true; });
        V.save.notifications();
        V.syncChrome();
        V.rerender({ keepScroll: true });
        V.toast('تم تحديد جميع الإشعارات كمقروءة', 'success');
        return;
      }

      const notifClear = target.closest('[data-notifs-clear]');
      if (notifClear) {
        V.confirmDialog({ title: 'مسح جميع الإشعارات؟', message: 'سيتم حذف سجل الإشعارات من هذا المتصفح نهائياً.', okText: 'نعم، امسحي', danger: true }).then(function (ok) {
          if (ok) {
            V.state.notifications = [];
            V.save.notifications();
            V.syncChrome();
            V.rerender({ keepScroll: true });
          }
        });
        return;
      }

      const notifOpen = target.closest('[data-notif-open]');
      if (notifOpen) {
        const id = notifOpen.getAttribute('data-notif-open');
        const n = V.state.notifications.find(function (x) { return x.id === id; });
        if (n && !n.read) { n.read = true; V.save.notifications(); V.syncChrome(); }
        return; // let anchor navigate normally
      }

      if (target.closest('[data-enable-push]')) {
        if (!('Notification' in window)) {
          V.toast('متصفحكِ لا يدعم إشعارات سطح المكتب — فعّلي الإشعارات من تطبيق واتساب.', 'info');
          return;
        }
        if (Notification.permission === 'granted') {
          V.toast('إشعارات المتصفح مفعّلة بالفعل ✓', 'success');
          try { new Notification('أزياء فيردا 🌸', { body: 'ستصلكِ أحدث العروض والمفاجآت هنا أولاً!', icon: V.assetUrl('assets/icon-192.png') }); } catch (err) {}
          return;
        }
        Notification.requestPermission().then(function (p) {
          if (p === 'granted') {
            V.toast('تم تفعيل إشعارات المتصفح بنجاح 🔔', 'success');
            try { new Notification('أهلاً بكِ في أزياء فيردا 🌸', { body: 'سنبقيكِ على اطلاع بكل جديد ومفاجأة.', icon: V.assetUrl('assets/icon-192.png') }); } catch (err) {}
          } else {
            V.toast('لم يتم السماح بالإشعارات — يمكنكِ السماح بها من قفل شريط العنوان في المتصفح.', 'info');
          }
          V.rerender({ keepScroll: true });
        });
      }
    }
  };

})();
