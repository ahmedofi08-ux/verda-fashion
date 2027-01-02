/* أزياء فيردا — لوحة تحكم المتجر */
(function () {
  'use strict';
  const V = window.Verda;
  V.admin = {};
  V.pageState.adminFilters = { q: '', category: '', orderStatus: 'all', orderQ: '' };

  function isAuthed() {
    try { return sessionStorage.getItem('verda_admin_ok') === '1'; } catch (e) { return false; }
  }

  function assetChoices() {
    const defaults = ['p_5225265cb5da4054b44e.jpg', 'p_835f71c2032943128d28.jpg', 'p_9a58d5dd8b7e4d36b311.jpg', 'p1.jpg', 'p2.jpg', 'p3.jpg', 'p4.jpg', 'p6.jpg', 'p11.jpg', 'p12.jpg', 'p13.jpg', 'p14.jpg', 'placeholder.svg'];
    const extra = V.state.products.map(function (p) { return p.img; }).filter(function (f) { return f && defaults.indexOf(f) === -1 && !/^(data:|https?:)/i.test(f); });
    return defaults.concat(extra);
  }

  function productImgCell(p) {
    return '<span class="at-thumb">' + V.imgTag(p, p.name) + '</span>';
  }

  function renderLogin() {
    const isDefault = V.state.settings.adminPin === '1234';
    return '<div class="route-view page admin-login-view">' +
      '<div class="admin-login-card">' +
        '<span class="logo-mark admin-login-logo">' + V.icon('lock') + '</span>' +
        '<h1>لوحة تحكم أزياء فيردا</h1>' +
        '<p class="muted-text">هذه الصفحة خاصة بصاحبة المتجر لإدارة المنتجات والطلبات والإعدادات.</p>' +
        '<form id="admin-login-form" autocomplete="off">' +
          '<label class="field"><span>رمز الدخول</span><input type="password" id="admin-pin-input" class="input input--lg" inputmode="numeric" placeholder="أدخلي الرمز" required data-autofocus="1"></label>' +
          '<button type="submit" class="btn btn-primary btn-lg btn-block">دخول اللوحة ' + V.icon('arrowLeft') + '</button>' +
        '</form>' +
        (isDefault ? '<div class="default-pin-hint">' + V.icon('info') + '<div>رمز الدخول الافتراضي: <b dir="ltr" class="pin-code">1234</b><br><small>بعد الدخول غيّريه من «الإعدادات ← أمان اللوحة».</small></div></div>' : '') +
        '<a href="#/home" class="link-more" style="justify-content:center;margin-top:18px">' + V.icon('arrowRight') + ' العودة للمتجر</a>' +
      '</div>' +
    '</div>';
  }

  function kpiCard(label, value, sub, iconName, tone) {
    return '<div class="kpi-card kpi--' + (tone || 'brand') + '"><span class="kpi-ico">' + V.icon(iconName) + '</span><div><strong>' + value + '</strong><span>' + label + '</span>' + (sub ? '<small>' + sub + '</small>' : '') + '</div></div>';
  }

  function adminTabsHtml(active) {
    const tabs = [
      ['overview', 'الملخص', 'home'],
      ['products', 'المنتجات', 'bag'],
      ['orders', 'الطلبات', 'box'],
      ['accounts', 'الحسابات', 'cash'],
      ['settings', 'الإعدادات', 'edit']
    ];
    const newOrders = V.state.orders.filter(function (o) { return o.status === 'new'; }).length;
    return '<div class="admin-tabs">' + tabs.map(function (t) {
      const badge = t[0] === 'orders' && newOrders ? ' <span class="admin-tab-badge">' + newOrders + '</span>' : '';
      return '<a href="#/admin?tab=' + t[0] + '" class="admin-tab' + (active === t[0] ? ' is-active' : '') + '">' + V.icon(t[2]) + ' ' + t[1] + badge + '</a>';
    }).join('') + '</div>';
  }

  function overviewTab() {
    const p = V.state.products;
    const o = V.state.orders;
    const validOrders = o.filter(function (x) { return x.status !== 'cancelled'; });
    const revenue = validOrders.reduce(function (s, x) { return s + (Number(x.total) || 0); }, 0);
    const totalVotes = p.reduce(function (s, x) { return s + (Number(x.votes) || 0); }, 0);
    const totalSold = p.reduce(function (s, x) { return s + (Number(x.sold) || 0); }, 0);
    const recent = o.slice(0, 5);

    return '<div class="admin-kpis">' +
      kpiCard('قطع في المتجر', p.length, V.getCategoriesWithCount().length + ' فئات نشطة', 'bag', 'brand') +
      kpiCard('طلبات على هذا الجهاز', o.length, V.state.orders.filter(function (x) { return x.status === 'new'; }).length + ' طلبات جديدة', 'box', 'gold') +
      kpiCard('قيمة الطلبات (غير الملغاة)', V.money(revenue), 'محفوظة محلياً في متصفحكِ', 'cash', 'green') +
      kpiCard('تفاعل الزبونات', totalVotes + ' صوت', totalSold + ' قطعة مسجّلة كمبيعات', 'heart', 'rose') +
    '</div>' +

    '<div class="admin-info-banner">' +
      V.icon('info') +
      '<div><strong>كيف تعمل طلبات المتجر ولوحة التحكم؟</strong>' +
        '<p>المتجر منشور كنظام ويب ثابت سريع (Static Site) دون خادم خاص: طلبات الزبونات تصلكِ <b>مباشرة على واتساب المتجر</b>، وتُحفظ نسخة في متصفح الجهاز الذي أُرسل منه الطلب. استخدمي زر «إدخال طلب واتساب يدوياً» في تبويب الطلبات لتسجيل ومتابعة الطلبات الواردة لكِ عبر واتساب كلها في مكان واحد.</p>' +
        '<p><b>لنشر تعديلات المنتجات والأسعار لجميع الزوار:</b> بعد التعديل اضغطي «تنزيل ملف النشر catalog.json» من تبويب المنتجات وضعيه داخل مجلد <code>assets</code> في ملفات الموقع (أو أرسليه لنا لنضعه على الرابط الدائم مباشرة).</p>' +
      '</div>' +
    '</div>' +

    '<div class="admin-two-col">' +
      '<div class="admin-panel">' +
        '<div class="admin-panel-head"><h3>أحدث الطلبات المسجّلة</h3><a href="#/admin?tab=orders" class="link-more">كل الطلبات ' + V.icon('arrowLeft') + '</a></div>' +
        (recent.length ? '<div class="mini-orders">' + recent.map(function (ord) {
          return '<a href="#/admin?tab=orders" class="mini-order-row"><span class="mo-code" dir="ltr">' + V.esc(ord.id) + '</span><span>' + V.esc(ord.customer.name || 'زبونة') + '</span><b>' + V.money(ord.total) + '</b>' + V.orderStatusBadge(ord.status) + '</a>';
        }).join('') + '</div>' : '<p class="muted-text pad-16">لا توجد طلبات مسجّلة بعد.</p>') +
      '</div>' +
      '<div class="admin-panel">' +
        '<div class="admin-panel-head"><h3>إجراءات سريعة</h3></div>' +
        '<div class="quick-admin-actions">' +
          '<button type="button" class="btn btn-primary" data-admin-add-prod="1">' + V.icon('plus') + ' إضافة قطعة جديدة</button>' +
          '<a href="#/admin?tab=orders" class="btn btn-outline">' + V.icon('box') + ' متابعة الطلبات وحالاتها</a>' +
          '<button type="button" class="btn btn-outline" data-admin-download-catalog="1">' + V.icon('download') + ' تنزيل ملف النشر catalog.json</button>' +
          '<a href="#/home" target="_self" class="btn btn-ghost">معاينة المتجر كما تراه الزبونة</a>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function adminOrderItemsHtml(order) {
    if (!order.items || !order.items.length) {
      return '<p class="admin-custom-summary">' + V.esc(order.customSummary || 'طلب خاص — راجعي التفاصيل في واتساب.') + '</p>';
    }
    return '<div class="admin-order-items">' + order.items.map(function (it) {
      return '<div class="aoi-row"><span>' + V.esc(it.name) + ' <small>(مقاس ' + V.esc(it.size) + ' × ' + it.qty + ')</small></span><b>' + V.money(it.price * it.qty) + '</b></div>';
    }).join('') + '</div>';
  }

  function customerWaLink(order, message) {
    let digits = String(order.customer.phone || '').replace(/\D/g, '');
    if (digits.indexOf('00') === 0) digits = digits.slice(2);
    if (digits.charAt(0) === '0') digits = '964' + digits.slice(1);
    return 'https://wa.me/' + digits + '?text=' + encodeURIComponent(message);
  }

  function renderOrderAdminCard(order) {
    const statuses = Object.keys(V.ORDER_STATUS).map(function (k) {
      return '<option value="' + k + '"' + (order.status === k ? ' selected' : '') + '>' + V.ORDER_STATUS[k].label + '</option>';
    }).join('');
    const statusMsg = 'مرحباً ' + (order.customer.name || '') + ' 🌸\nبخصوص طلبكِ لدى أزياء فيردا رقم ' + order.id + ':\nحالة الطلب الآن: ' + ((V.ORDER_STATUS[order.status] || V.ORDER_STATUS.new).label) + (order.status === 'shipping' ? '\nطلبكِ في الطريق إليكِ، مندوب التوصيل سيتواصل معكِ.' : order.status === 'delivered' ? '\nنتمنى أن ينال إعجابكِ! شكراً لتسوّقكِ من أزياء فيردا ♥' : '\nسنوافيكِ بأي مستجد فوراً.');
    return '<article class="admin-order-card">' +
      '<div class="aoc-head">' +
        '<div><strong class="order-code" dir="ltr">' + V.esc(order.id) + '</strong><small>' + V.esc(V.formatDateAr(order.createdAt)) + '</small>' + (order.manual ? ' <span class="chip chip--soft">إدخال يدوي</span>' : '') + '</div>' +
        '<div class="aoc-status"><label>الحالة:</label><select class="select select--sm" data-admin-order-status="' + V.esc(order.id) + '">' + statuses + '</select></div>' +
      '</div>' +
      '<div class="aoc-body">' +
        '<div class="aoc-col">' +
          '<h4>القطع</h4>' + adminOrderItemsHtml(order) +
          '<div class="aoc-totals"><span>المجموع: ' + V.money(order.subtotal || order.total) + '</span>' + (order.discount > 0 ? '<span class="text-ok">الخصم: -' + V.money(order.discount) + '</span>' : '') + '<span>التوصيل: ' + (order.shipping ? V.money(order.shipping) : 'مجاني') + '</span><strong>الإجمالي: ' + V.money(order.total) + '</strong></div>' +
        '</div>' +
        '<div class="aoc-col aoc-customer">' +
          '<h4>بيانات الزبونة</h4>' +
          '<p><b>' + V.esc(order.customer.name || '—') + '</b></p>' +
          '<p dir="ltr"><a href="tel:' + V.esc(order.customer.phone || '') + '">' + V.esc(order.customer.phone || '—') + '</a></p>' +
          '<p>' + V.esc(order.customer.city || '') + (order.customer.address ? ' — ' + V.esc(order.customer.address) : '') + '</p>' +
          (order.customer.location ? '<p><a href="https://maps.google.com/?q=' + V.esc(order.customer.location) + '" target="_blank" rel="noopener">' + V.icon('truck') + ' فتح الموقع على الخريطة</a></p>' : '') +
          '<p><b>الاستلام:</b> ' + V.esc(order.customer.delivery || 'توصيل للمنزل') + '</p>' +
          (order.customer.extras ? '<p><b>إضافات:</b> ' + V.esc(order.customer.extras) + '</p>' : '') +
          '<p class="muted-text">الدفع: ' + (order.payment === 'card' ? 'بطاقة (تجريبي)' : 'عند الاستلام') + '</p>' +
          (order.notes ? '<p class="aoc-notes"><b>ملاحظات:</b> ' + V.esc(order.notes) + '</p>' : '') +
        '</div>' +
      '</div>' +
      '<div class="aoc-foot">' +
        '<a href="' + customerWaLink(order, statusMsg) + '" target="_blank" rel="noopener" class="btn btn-sm btn-whatsapp">' + V.icon('whatsapp') + ' إبلاغ الزبونة بالحالة</a>' +
        '<a href="' + V.waUrl('مرحباً أزياء فيردا 🌸\nنسخة من طلب وارد رقم ' + order.id + ':\n' + (order.customSummary || order.items.map(function (i) { return i.name + ' (' + i.size + ')×' + i.qty; }).join('، ')) + '\nالإجمالي: ' + V.money(order.total) + '\nالزبونة: ' + order.customer.name + ' - ' + order.customer.phone) + '" target="_blank" rel="noopener" class="btn btn-sm btn-whatsapp-soft">نسخة لمتجري واتساب</a>' +
        '<button type="button" class="btn btn-sm btn-outline" data-admin-copy-order="' + V.esc(order.id) + '">' + V.icon('copy') + ' نسخ التفاصيل</button>' +
        '<button type="button" class="icon-btn danger-hover" data-admin-del-order="' + V.esc(order.id) + '" title="حذف الطلب من السجل" aria-label="حذف الطلب">' + V.icon('trash') + '</button>' +
      '</div>' +
    '</article>';
  }

  function productsTab() {
    const f = V.pageState.adminFilters;
    let list = V.state.products.slice();
    if (f.category) list = list.filter(function (p) { return p.category === f.category; });
    if (f.q) {
      const q = V.normalizeAr(f.q);
      list = list.filter(function (p) { return V.normalizeAr(p.name + ' ' + p.id + ' ' + p.category).indexOf(q) !== -1; });
    }

    const catOptions = ['<option value="">كل الفئات</option>'].concat(V.allCategoryNames().map(function (c) {
      return '<option value="' + V.esc(c) + '"' + (f.category === c ? ' selected' : '') + '>' + V.esc(c) + '</option>';
    })).join('');

    const p1 = V.getProduct(1);
    const priceTip = '';

    return '<div class="admin-toolbar">' +
        '<div class="admin-toolbar-row">' +
          '<button type="button" class="btn btn-primary" data-admin-add-prod="1">' + V.icon('plus') + ' إضافة قطعة جديدة</button>' +
          '<button type="button" class="btn btn-gold" data-admin-download-catalog="1">' + V.icon('download') + ' تنزيل ملف النشر catalog.json</button>' +
          '<button type="button" class="btn btn-outline" data-admin-export="1">' + V.icon('download') + ' نسخة احتياطية JSON</button>' +
          '<button type="button" class="btn btn-outline" data-admin-import-trigger="1">' + V.icon('upload') + ' استيراد JSON</button>' +
          '<input type="file" id="admin-import-file" accept=".json,application/json" hidden>' +
        '</div>' +
        '<div class="admin-filter-row">' +
          '<label class="shop-search-box">' + V.icon('search') + '<input type="search" id="admin-prod-q" class="input" placeholder="ابحثي باسم القطعة أو رقمها..." value="' + V.esc(f.q) + '"></label>' +
          '<select id="admin-prod-cat" class="select" style="max-width:220px">' + catOptions + '</select>' +
          '<span class="muted-text">عرض ' + list.length + ' من أصل ' + V.state.products.length + ' قطعة</span>' +
        '</div>' +
      '</div>' +

      priceTip +

      '<div class="admin-table-wrap">' +
        '<table class="admin-table">' +
          '<thead><tr><th>القطعة</th><th>الفئة</th><th>السعر</th><th>المخزون</th><th>تفاعل</th><th>شارات</th><th>إجراءات</th></tr></thead>' +
          '<tbody>' +
            (list.length ? list.map(function (p) {
              const pct = V.discountPct(p);
              const asset = assetChoices().indexOf(p.img) >= 0 ? p.img : '';
              return '<tr>' +
                '<td><div class="at-prod">' + productImgCell(p) + '<div><a href="#/product/' + p.id + '" target="_blank" class="at-name">' + V.esc(p.name) + '</a><small>#' + p.id + '</small></div></div></td>' +
                '<td><span class="chip chip--soft">' + V.esc(p.category) + '</span></td>' +
                '<td><strong>' + V.money(p.price) + '</strong>' + (pct > 0 ? '<br><small class="price-old">' + V.money(p.oldPrice) + '</small>' : '') + '</td>' +
                '<td><input type="number" class="input input--xs stock-input" min="0" max="9999" value="' + (typeof p.stock === 'number' ? p.stock : 0) + '" data-admin-stock="' + p.id + '" aria-label="المخزون"></td>' +
                '<td class="at-stats"><small>' + (p.votes || 0) + ' صوت<br>بيعت ' + (p.sold || 0) + '</small></td>' +
                '<td>' +
                  '<button type="button" class="chip chip-toggle' + (p.isNew ? ' is-active' : '') + '" data-admin-toggle-new="' + p.id + '" title="تبديل شارة جديد">' + (p.isNew ? 'جديد ✓' : 'جديد') + '</button>' +
                  (pct > 0 ? '<span class="chip chip--sale" style="margin-top:4px">خصم ' + pct + '%</span>' : '') +
                '</td>' +
                '<td><div class="at-actions">' +
                  '<button type="button" class="btn btn-sm btn-outline" data-admin-edit-prod="' + p.id + '">' + V.icon('edit') + ' تعديل</button>' +
                  '<button type="button" class="icon-btn danger-hover" data-admin-del-prod="' + p.id + '" title="حذف القطعة" aria-label="حذف القطعة">' + V.icon('trash') + '</button>' +
                '</div></td>' +
              '</tr>';
            }).join('') : '<tr><td colspan="7" class="text-center pad-24">لا توجد منتجات مطابقة.</td></tr>') +
          '</tbody>' +
        '</table>' +
      '</div>';
  }

  function ordersTab() {
    const f = V.pageState.adminFilters;
    const statuses = [['all', 'الكل'], ['new', 'جديد'], ['processing', 'قيد التجهيز'], ['shipping', 'قيد التوصيل'], ['delivered', 'تم التسليم'], ['cancelled', 'ملغي']];
    const q = V.normalizeAr(f.orderQ).trim();
    const list = V.state.orders.filter(function (o) {
      if (f.orderStatus !== 'all' && o.status !== f.orderStatus) return false;
      if (q) {
        const hay = V.normalizeAr(o.id + ' ' + o.customer.name + ' ' + o.customer.phone + ' ' + o.customer.city);
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    return '<div class="admin-toolbar">' +
        '<div class="admin-toolbar-row">' +
          '<button type="button" class="btn btn-primary" data-admin-manual-order="1">' + V.icon('plus') + ' إدخال طلب واتساب يدوياً</button>' +
          '<span class="muted-text">سجّلي هنا الطلبات التي تصلكِ عبر واتساب لتتبّع حالاتها ومراسلة الزبونات.</span>' +
        '</div>' +
        '<div class="admin-filter-row" style="flex-wrap:wrap">' +
          '<div class="status-pills">' + statuses.map(function (s) {
            const cnt = s[0] === 'all' ? V.state.orders.length : V.state.orders.filter(function (o) { return o.status === s[0]; }).length;
            return '<button type="button" class="cat-pill cat-pill--sm' + (f.orderStatus === s[0] ? ' is-active' : '') + '" data-admin-order-filter="' + s[0] + '">' + s[1] + ' <span>' + cnt + '</span></button>';
          }).join('') + '</div>' +
          '<label class="shop-search-box" style="min-width:200px">' + V.icon('search') + '<input type="search" id="admin-order-q" class="input" placeholder="بحث باسم الزبونة أو رقم الطلب..." value="' + V.esc(f.orderQ) + '"></label>' +
        '</div>' +
      '</div>' +
      (list.length ? '<div class="admin-orders-list">' + list.map(renderOrderAdminCard).join('') + '</div>'
        : '<div class="empty-state empty-state--card">' + V.icon('box') + '<h3>لا توجد طلبات مطابقة</h3><p>يمكنكِ تسجيل طلبات واتساب الواردة لكِ بضغطة «إدخال طلب واتساب يدوياً».</p></div>');
  }

  function settingsTab() {
    const s = V.state.settings;
    return '<div class="settings-layout">' +
      '<form id="admin-settings-form" class="admin-panel settings-form" novalidate>' +
        '<h3 class="card-title">هوية المتجر والتواصل</h3>' +
        '<div class="form-grid-2">' +
          '<label class="field"><span>اسم المتجر</span><input type="text" name="storeName" class="input" value="' + V.esc(s.storeName) + '"></label>' +
          '<label class="field"><span>الشعار الفرعي</span><input type="text" name="tagline" class="input" value="' + V.esc(s.tagline) + '"></label>' +
          '<label class="field"><span>رقم واتساب المتجر (بالصيغة الدولية) *</span><input type="text" name="whatsapp" class="input" dir="ltr" value="' + V.esc(s.whatsapp) + '" required><small class="field-hint">مثال للعراق: 9647800055513 — بدون + أو مسافات</small></label>' +
          '<label class="field"><span>رمز العملة المعروض *</span><input type="text" name="currency" class="input" list="currency-options" value="' + V.esc(s.currency) + '" required>' +
            '<datalist id="currency-options"><option value="د.ع"></option><option value="ر.س"></option><option value="د.إ"></option><option value="ج.م"></option><option value="$"></option></datalist>' +
            '<small class="field-hint">عند تغيير العملة عدّلي أسعار القطع لتناسبها.</small></label>' +
        '</div>' +

        '<h3 class="card-title mt-24">التوصيل ورسوم الشحن</h3>' +
        '<div class="form-grid-2">' +
          '<label class="field"><span>رسوم التوصيل الأساسية</span><input type="number" name="deliveryFee" class="input" min="0" step="any" value="' + V.esc(s.deliveryFee) + '"></label>' +
          '<label class="field"><span>توصيل مجاني للطلبات فوق (المبلغ بالدينار)</span><input type="number" name="freeShippingOver" class="input" min="0" step="any" value="' + V.esc(s.freeShippingOver) + '"><small class="field-hint">يعمل فقط عند تفعيل الخيار أدناه.</small></label>' +
          '<label class="check-row"><input type="checkbox" name="freeShippingEnabled"' + (s.freeShippingEnabled !== false ? ' checked' : '') + '> <span>تفعيل التوصيل المجاني</span></label>' +
        '</div>' +

        '<h3 class="card-title mt-24">مفاجأة اليوم وكود الخصم</h3>' +
        '<div class="form-grid-2">' +
          '<label class="field"><span>كود الخصم</span><input type="text" name="couponCode" class="input" dir="ltr" value="' + V.esc(s.couponCode) + '"></label>' +
          '<label class="field"><span>نسبة الخصم (%)</span><input type="number" name="couponPercent" class="input" min="1" max="90" value="' + V.esc(s.couponPercent) + '"></label>' +
        '</div>' +

        '<h3 class="card-title mt-24">الشريط الإعلاني العلوي</h3>' +
        '<label class="check-row"><input type="checkbox" name="showAnnouncement"' + (s.showAnnouncement ? ' checked' : '') + '> <span>إظهار الشريط الإعلاني أعلى الموقع</span></label>' +
        '<label class="field" style="margin-top:10px"><span>نص الشريط الإعلاني</span><input type="text" name="announcement" class="input" value="' + V.esc(s.announcement) + '"></label>' +

        '<h3 class="card-title mt-24">أمان اللوحة (رمز الدخول)</h3>' +
        '<p class="muted-text">اتركي الحقلين فارغين للإبقاء على الرمز الحالي. الرمز محفوظ على هذا المتصفح.</p>' +
        '<div class="form-grid-2">' +
          '<label class="field"><span>رمز جديد (4 أرقام أو أكثر)</span><input type="password" name="newPin" class="input" dir="ltr" autocomplete="new-password" placeholder="رمز جديد"></label>' +
          '<label class="field"><span>تأكيد الرمز الجديد</span><input type="password" name="confirmPin" class="input" dir="ltr" autocomplete="new-password" placeholder="إعادة كتابة الرمز"></label>' +
        '</div>' +

        '<div style="margin-top:22px;display:flex;gap:10px;flex-wrap:wrap">' +
          '<button type="submit" class="btn btn-primary btn-lg">' + V.icon('check') + ' حفظ جميع الإعدادات</button>' +
          '<button type="button" class="btn btn-outline" data-admin-download-catalog="1">' + V.icon('download') + ' تصدير للنشر (catalog.json)</button>' +
          '<button type="button" class="btn btn-outline" data-admin-reload-remote="1">' + V.icon('refresh') + ' تحميل من catalog.json المنشور</button>' +
        '</div>' +
      '</form>' +

      '<div class="admin-side-stack">' +
        '<div class="admin-panel">' +
          '<h3 class="card-title">' + V.icon('upload') + ' كيف تُنشر تعديلاتكِ لكل الزوار؟</h3>' +
          '<ol class="publish-steps">' +
            '<li>عدّلي المنتجات أو الإعدادات ثم اضغطي زر <b>«تصدير للنشر (catalog.json)»</b>.</li>' +
            '<li>ستُضمَّن المنتجات والأسعار والصور المرفوعة داخل هذا الملف (بدون رمز الدخول السري).</li>' +
            '<li>ضعي الملف داخل مجلد <code>assets</code> في مجلد الموقع، ثم أعيدي نشر المجلد على Netlify (أو أرسلي الملف لنا لنرفعه على رابطكِ الدائم مباشرة).</li>' +
            '<li>سيرى جميع الزبونات الجدد القطع والأسعار المحدّثة تلقائياً!</li>' +
          '</ol>' +
        '</div>' +
        '<div class="admin-panel danger-zone">' +
          '<h3 class="card-title">إدارة البيانات والنسخ الاحتياطي</h3>' +
          '<div class="quick-admin-actions">' +
            '<button type="button" class="btn btn-outline" data-admin-export="1">' + V.icon('download') + ' تصدير نسخة احتياطية كاملة (JSON)</button>' +
            '<button type="button" class="btn btn-outline" data-admin-import-trigger="1">' + V.icon('upload') + ' استيراد نسخة احتياطية (JSON)</button>' +
            '<button type="button" class="btn btn-danger-outline" data-admin-reset="1">' + V.icon('refresh') + ' استعادة بيانات المتجر الافتراضية</button>' +
          '</div>' +
          '<p class="field-hint" style="margin-top:10px">ملف النسخة الاحتياطية يشمل المنتجات والإعدادات والطلبات المسجّلة على هذا المتصفح.</p>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function accountsTab() {
    const costs = V.state.costs || {};
    const orders = V.state.orders.filter(function (o) { return o.status !== 'cancelled'; });
    let revenue = 0, cogs = 0, pieces = 0;
    const soldBy = {};
    orders.forEach(function (o) {
      revenue += Number(o.total) || 0;
      (o.items || []).forEach(function (it) {
        const q = Number(it.qty) || 0;
        pieces += q;
        cogs += q * (Number(costs[it.productId]) || 0);
        soldBy[it.productId] = (soldBy[it.productId] || 0) + q;
      });
    });
    const profit = revenue - cogs;
    const left = V.state.products.reduce(function (s, p) { return s + (typeof p.stock === 'number' ? p.stock : 0); }, 0);

    const prodRows = V.state.products.map(function (p) {
      const sold = soldBy[p.id] || 0;
      const cost = Number(costs[p.id]) || 0;
      const unitProfit = (Number(p.price) || 0) - cost;
      return '<tr><td>' + V.esc(p.name) + '</td><td>' + sold + '</td><td>' + (typeof p.stock === 'number' ? p.stock : '—') + '</td><td>' + V.money(cost) + '</td><td>' + V.money(p.price) + '</td><td>' + V.money(unitProfit) + '</td><td>' + V.money(sold * unitProfit) + '</td></tr>';
    }).join('');

    const orderRows = orders.map(function (o) {
      return '<tr><td dir="ltr">' + V.esc(o.id) + '</td><td>' + V.esc(V.formatDateAr(o.createdAt)) + '</td><td>' + V.esc(o.customer.name || '—') + '</td><td dir="ltr">' + V.esc(o.customer.phone || '—') + '</td><td>' + V.money(o.total) + '</td><td>' + V.esc((V.ORDER_STATUS[o.status] || {}).label || o.status) + '</td></tr>';
    }).join('');

    return '<div class="admin-kpis">' +
      kpiCard('إجمالي المبيعات', V.money(revenue), orders.length + ' طلب (غير ملغى)', 'cash', 'brand') +
      kpiCard('القطع المباعة', pieces, 'قطعة من الطلبات', 'bag', 'gold') +
      kpiCard('المتبقي في المخزون', left, 'قطعة متاحة الآن', 'box', 'green') +
      kpiCard('صافي الربح', V.money(profit), 'المبيعات − التكلفة', 'heart', 'rose') +
    '</div>' +
    '<div class="admin-panel"><div class="admin-panel-head"><h3>ملخص كل قطعة</h3></div>' +
      '<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>القطعة</th><th>المباع</th><th>المتبقي</th><th>التكلفة</th><th>السعر</th><th>ربح القطعة</th><th>إجمالي الربح</th></tr></thead><tbody>' + prodRows + '</tbody></table></div>' +
    '</div>' +
    '<div class="admin-panel"><div class="admin-panel-head"><h3>تفاصيل الطلبات</h3></div>' +
      (orders.length ? '<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>رقم الطلب</th><th>التاريخ</th><th>الزبونة</th><th>الهاتف</th><th>الإجمالي</th><th>الحالة</th></tr></thead><tbody>' + orderRows + '</tbody></table></div>' : '<p class="muted-text pad-16">لا توجد طلبات بعد.</p>') +
    '</div>';
  }

  V.admin.render = function (params) {
    params = params || {};
    if (!isAuthed()) return renderLogin();
    const tab = params.tab || 'overview';
    V.pageState.adminTab = tab;

    let body = '';
    if (tab === 'products') body = productsTab();
    else if (tab === 'orders') body = ordersTab();
    else if (tab === 'settings') body = settingsTab();
    else if (tab === 'accounts') body = accountsTab();
    else body = overviewTab();

    return '<div class="route-view page admin-page page-enter">' +
      '<div class="admin-topbar">' +
        '<div class="admin-topbar-inner">' +
          '<div class="admin-brand"><span class="logo-mark">' + V.icon('lock') + '</span><div><strong>لوحة تحكم المتجر</strong><small>أزياء فيردا — إدارة المنتجات والطلبات</small></div></div>' +
          '<div class="admin-topbar-actions">' +
            '<a href="#/home" class="btn btn-sm btn-outline">' + V.icon('home') + ' واجهة المتجر</a>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-admin-logout="1">خروج</button>' +
          '</div>' +
        '</div>' +
        '<div class="admin-tabs-wrap">' + adminTabsHtml(tab) + '</div>' +
      '</div>' +
      '<div class="container admin-content">' + body + '</div>' +
    '</div>';
  };

  /* ---------- Modals for admin ---------- */
  function openProductEditor(productId) {
    const p = productId ? V.getProduct(productId) : null;
    const isEdit = !!p;
    const sizes = (p && Array.isArray(p.sizes) && p.sizes.length) ? p.sizes : V.SIZES;
    const curImg = p ? p.image : '';
    const curAsset = p && assetChoices().indexOf(p.img) !== -1 ? p.img : assetChoices()[0];
    const isUrlImage = curImg && /^https?:/i.test(curImg);
    const previewSrc = p ? V.productImgSrc(p) : V.assetUrl('assets/' + curAsset);

    const sizeChecks = V.SIZES.map(function (s) {
      const checked = sizes.includes(s) ? ' checked' : '';
      return '<label class="size-check"><input type="checkbox" name="sizes" value="' + s + '"' + checked + '><span>' + s + '</span></label>';
    }).join('');

    const catList = V.allCategoryNames().map(function (c) { return '<option value="' + V.esc(c) + '"></option>'; }).join('');

    V.openModal(
      '<div class="modal-pad admin-editor-modal">' +
        '<h3 class="modal-title">' + (isEdit ? 'تعديل القطعة' : 'إضافة قطعة جديدة') + '</h3>' +
        '<form id="admin-product-form" novalidate>' +
          '<input type="hidden" name="id" value="' + (p ? p.id : '') + '">' +
          '<input type="hidden" name="imageData" id="apm-image-data" value="' + V.esc(curImg && !isUrlImage ? curImg : '') + '">' +
          '<div class="form-grid-2">' +
            '<label class="field"><span>اسم القطعة *</span><input type="text" name="name" class="input" required value="' + V.esc(p ? p.name : '') + '" placeholder="مثال: فستان «ورد» الناعم"></label>' +
            '<label class="field"><span>الفئة *</span><input type="text" name="category" class="input" list="apm-cat-list" required value="' + V.esc(p ? p.category : '') + '" placeholder="مثال: بناطيل"><datalist id="apm-cat-list">' + catList + '</datalist></label>' +
            '<label class="field"><span>السعر الحالي * (' + V.esc(V.state.settings.currency) + ')</span><input type="number" name="price" class="input" min="0" step="any" required value="' + (p ? p.price : '') + '" placeholder="مثال: 250"></label>' +
            '<label class="field"><span>سعر التكلفة (لحسابكِ فقط ولا يظهر للزبونات)</span><input type="number" name="cost" class="input" min="0" step="any" value="' + (V.state.costs[p ? p.id : 0] || '') + '"></label>' +
            '<label class="field"><span>السعر قبل الخصم (0 = بدون خصم)</span><input type="number" name="oldPrice" class="input" min="0" step="any" value="' + (p && p.oldPrice ? p.oldPrice : 0) + '"></label>' +
            '<label class="field"><span>الكمية في المخزون</span><input type="number" name="stock" class="input" min="0" value="' + (p ? (typeof p.stock === 'number' ? p.stock : 20) : 20) + '"></label>' +
            '<label class="check-row" style="align-self:end;padding-bottom:12px"><input type="checkbox" name="isNew"' + (!p || p.isNew ? ' checked' : '') + '> <span>إظهار شارة «جديد» وإدراجها في «وصل حديثاً»</span></label>' +
          '</div>' +

          '<div class="field"><span>المقاسات المتوفرة</span><div class="size-checks">' + sizeChecks + '</div></div>' +

          '<div class="apm-image-box">' +
            '<div class="apm-preview">' + '<img id="apm-preview" src="' + V.esc(previewSrc) + '" alt="" onerror="this.src=\'' + V.assetUrl('assets/placeholder.svg') + '\'">' + '</div>' +
            '<div class="apm-image-controls">' +
              '<strong>صورة المنتج</strong>' +
              '<label class="btn btn-sm btn-outline btn-file">' + V.icon('upload') + ' رفع صورة من الجهاز<input type="file" id="apm-file" accept="image/*" hidden></label>' +
              '<div id="apm-upload-status" class="field-hint">يُنصح بصورة عمودية 3:4 — يتم ضغطها تلقائياً للحفظ.</div>' +
              '<label class="field" style="margin-top:6px"><span>أو اختاري صورة موجودة في ملفات الموقع</span>' +
                '<select id="apm-asset-select" class="select">' + assetChoices().map(function (a) {
                  return '<option value="' + V.esc(a) + '"' + (a === curAsset ? ' selected' : '') + '>' + V.esc(a) + '</option>';
                }).join('') + '</select>' +
              '</label>' +
              '<label class="field"><span>أو رابط صورة خارجي (اختياري)</span><input type="url" id="apm-img-url" class="input" dir="ltr" placeholder="https://..." value="' + (isUrlImage ? V.esc(curImg) : '') + '"></label>' +
            '</div>' +
          '</div>' +

          '<div class="form-grid-2">' +
            '<label class="field"><span>اللون</span><input type="text" name="color" class="input" value="' + V.esc(p && p.color ? p.color : '') + '" placeholder="مثال: وردي، أسود، بيج"></label>' +
            '<label class="field"><span>الخامة</span><input type="text" name="fabric" class="input" value="' + V.esc(p && p.fabric ? p.fabric : '') + '" placeholder="مثال: قطن، شيفون، جينز"></label>' +
          '</div>' +
          '<label class="field"><span>وصف القطعة</span><textarea name="desc" class="textarea" rows="3" placeholder="يُنشأ تلقائيًا عند الحفظ إن تُرك فارغًا، أو اضغطي الزر أدناه...">' + V.esc(p ? p.desc : '') + '</textarea>' +
            '<button type="button" class="btn btn-sm btn-outline" data-gen-desc="1" style="margin-top:8px;align-self:flex-start">إنشاء وصف تلقائي</button></label>' +
          '<label class="field"><span>تعليمات العناية (اختياري)</span><input type="text" name="care" class="input" value="' + V.esc(p && p.care ? p.care : '') + '" placeholder="مثال: غسل بارد على 30°"></label>' +

          '<div class="modal-actions-row">' +
            '<button type="submit" class="btn btn-primary btn-lg">' + V.icon('check') + ' ' + (isEdit ? 'حفظ التعديلات' : 'إضافة القطعة للمتجر') + '</button>' +
            '<button type="button" class="btn btn-ghost" data-modal-close="1">إلغاء</button>' +
          '</div>' +
        '</form>' +
      '</div>',
      { wide: true, label: isEdit ? 'تعديل منتج' : 'إضافة منتج' }
    );
  }

  function openManualOrderModal() {
    V.openModal(
      '<div class="modal-pad">' +
        '<h3 class="modal-title">' + V.icon('box') + ' تسجيل طلب وارد من واتساب</h3>' +
        '<p class="muted-text">سجّلي تفاصيل الطلب الذي وصلكِ على واتساب لتتبّع حالته ومراسلة الزبونة من هنا.</p>' +
        '<form id="admin-manual-order-form" novalidate>' +
          '<div class="form-grid-2">' +
            '<label class="field"><span>اسم الزبونة *</span><input type="text" name="name" class="input" required></label>' +
            '<label class="field"><span>رقم هاتفها (واتساب) *</span><input type="tel" name="phone" class="input" dir="ltr" required placeholder="07XXXXXXXXX"></label>' +
            '<label class="field"><span>المدينة</span><input type="text" name="city" class="input"></label>' +
            '<label class="field"><span>العنوان</span><input type="text" name="address" class="input"></label>' +
          '</div>' +
          '<label class="field"><span>وصف القطع والمقاسات *</span><textarea name="summary" class="textarea" rows="2" required placeholder="مثال: فستان ساحل أزرق مقاس L عدد 1 + بلوزة بلوم مقاس M"></textarea></label>' +
          '<div class="form-grid-2">' +
            '<label class="field"><span>الإجمالي الكلي المتفق عليه (شامل التوصيل) *</span><input type="number" name="total" class="input" min="0" step="any" required></label>' +
            '<label class="field"><span>طريقة الدفع</span><select name="payment" class="select"><option value="cod">الدفع عند الاستلام</option><option value="card">بطاقة</option></select></label>' +
          '</div>' +
          '<div class="modal-actions-row">' +
            '<button type="submit" class="btn btn-primary btn-lg">حفظ الطلب في السجل</button>' +
            '<button type="button" class="btn btn-ghost" data-modal-close="1">إلغاء</button>' +
          '</div>' +
        '</form>' +
      '</div>',
      { wide: true }
    );
  }

  function downloadPublicCatalog() {
    const pubKeys = ['storeName', 'tagline', 'whatsapp', 'currency', 'deliveryFee', 'freeShippingOver', 'freeShippingEnabled', 'couponCode', 'couponPercent', 'announcement', 'showAnnouncement'];
    const pubSettings = {};
    pubKeys.forEach(function (k) { pubSettings[k] = V.state.settings[k]; });
    const payload = {
      version: 1,
      updatedAt: new Date().toISOString(),
      products: V.state.products,
      settings: pubSettings
    };
    V.downloadFile('catalog.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    V.toast('تم تنزيل catalog.json — ضعيه داخل مجلد assets في ملفات الموقع لنشر التحديثات للجميع.', 'success');
  }

  function handleAdminLogin(form) {
    const inp = form.querySelector('#admin-pin-input') || document.getElementById('admin-pin-input');
    const pin = String(inp ? inp.value : '').trim();
    if (pin && pin === String(V.state.settings.adminPin)) {
      try { sessionStorage.setItem('verda_admin_ok', '1'); } catch (e) {}
      V.toast('مرحباً بكِ في لوحة التحكم 🌸', 'success');
      V.closeModal();
      if (location.hash.indexOf('#/admin') === 0) V.renderRoute({ forceTop: true });
      else location.hash = '#/admin';
      setTimeout(function () { if (V.cloud && V.cloud.afterOwnerUnlock) V.cloud.afterOwnerUnlock(); }, 80);
    } else {
      V.toast('رمز الدخول غير صحيح — تأكدي من الرمز وحاولي مجدداً.', 'error');
      if (inp) { inp.value = ''; inp.focus(); }
    }
  }

  const DESC_OPENERS = {
    'فساتين': 'فستان أنيق يجمع بين الرقي والراحة، ويمنحكِ إطلالة مميزة في كل مناسبة.',
    'بلوزات': 'بلوزة عصرية بتفاصيل مريحة، تُنسّق بسهولة مع أغلب القطع لإطلالة يومية أنيقة.',
    'بناطيل': 'بنطلون بقصّة متوازنة وخامة مريحة، يمنحكِ حضورًا أنيقًا بلا تعب.',
    'جاكيتات ومعاطف': 'قطعة خارجية أنيقة تضيف لمسة راقية على إطلالتكِ وتمنحكِ دفئًا بأناقة.',
    'أطقم': 'طقم متناسق يمنحكِ إطلالة كاملة وأنيقة بخطوة واحدة.'
  };

  const DESC_TYPES = [
    { words: ['بنطلون', 'بنطرون', 'بنطال', 'بناطيل'], text: 'بنطلون بقصّة متوازنة وخامة مريحة، يمنحكِ حضورًا أنيقًا بلا تعب.' },
    { words: ['فستان', 'فساتين'], text: DESC_OPENERS['فساتين'] },
    { words: ['بلوزة', 'بلوزه', 'بلوزات', 'قميص', 'توب', 'تيشيرت'], text: DESC_OPENERS['بلوزات'] },
    { words: ['جاكيت', 'جاكيتات', 'معطف', 'سترة', 'كارديجان', 'كارديغان'], text: DESC_OPENERS['جاكيتات ومعاطف'] },
    { words: ['طقم', 'اطقم', 'أطقم'], text: DESC_OPENERS['أطقم'] },
    { words: ['تنورة', 'تنوره'], text: 'تنورة أنيقة بقصّة متناسقة، تمنحكِ إطلالة عصرية ومريحة.' },
    { words: ['عباية', 'عباءة'], text: 'عباية أنيقة بتفاصيل راقية، تجمع بين الوقار والأناقة.' }
  ];

  function describeProduct(d) {
    const name = d.name || '';
    const byName = DESC_TYPES.find(function (t) {
      return t.words.some(function (w) { return name.indexOf(w) !== -1; });
    });
    const opener = byName ? byName.text : (DESC_OPENERS[d.category] || 'قطعة مميزة تجمع بين الأناقة والراحة لتناسب ذوقكِ اليومي.');
    const parts = [opener];
    if (d.name) parts.push('«' + d.name + '» قطعة تتميز بتصميمها العصري.');
    if (d.color) parts.push('تأتي باللون ' + d.color + '.');
    if (d.fabric) parts.push('مصنوعة من خامة ' + d.fabric + '.');
    if (d.sizes && d.sizes.length) parts.push('متوفرة بالمقاسات: ' + d.sizes.join('، ') + '.');
    if (d.isNew) parts.push('وصلت حديثًا إلى المتجر.');
    if (d.care) parts.push('طريقة العناية: ' + d.care + '.');
    return parts.join(' ');
  }

  function fillDescFromForm() {
    const form = document.getElementById('admin-product-form');
    if (!form) return;
    const area = form.querySelector('textarea[name="desc"]');
    if (!area) return;
    const sizes = Array.prototype.slice.call(form.querySelectorAll('input[name="sizes"]:checked')).map(function (c) { return c.value; });
    const isNewEl = form.querySelector('input[name="isNew"]');
    area.value = describeProduct({
      name: String(form.querySelector('input[name="name"]').value || '').trim(),
      category: String(form.querySelector('input[name="category"]').value || '').trim(),
      sizes: sizes,
      isNew: !!(isNewEl && isNewEl.checked),
      care: String(form.querySelector('input[name="care"]').value || '').trim(),
      color: String(form.querySelector('input[name="color"]').value || '').trim(),
      fabric: String(form.querySelector('input[name="fabric"]').value || '').trim()
    });
    V.toast('تم إنشاء الوصف، يمكنكِ تعديله قبل الحفظ.', 'success');
  }

  function handleProductForm(form) {
    const fd = new FormData(form);
    const idRaw = String(fd.get('id') || '').trim();
    const name = String(fd.get('name') || '').trim();
    const category = String(fd.get('category') || '').trim() || 'فساتين';
    const price = parseFloat(fd.get('price'));
    let oldPrice = parseFloat(fd.get('oldPrice')) || 0;
    const stock = Math.max(0, parseInt(fd.get('stock'), 10) || 0);
    const checkedSizes = Array.prototype.slice.call(form.querySelectorAll('input[name="sizes"]:checked')).map(function (c) { return c.value; });
    const isNew = !!form.querySelector('input[name="isNew"]') && form.querySelector('input[name="isNew"]').checked;
    const care = String(fd.get('care') || '').trim();
    const color = String(fd.get('color') || '').trim();
    const fabric = String(fd.get('fabric') || '').trim();
    const prevForDesc = idRaw ? V.getProduct(Number(idRaw)) : null;
    const autoDesc = describeProduct({ name: name, category: category, sizes: checkedSizes, isNew: isNew, care: care, color: color, fabric: fabric });
    const typedDesc = String(fd.get('desc') || '').trim();
    const prevAutoDesc = prevForDesc ? describeProduct({ name: prevForDesc.name, category: prevForDesc.category, sizes: prevForDesc.sizes || [], isNew: !!prevForDesc.isNew, care: prevForDesc.care || '', color: prevForDesc.color || '', fabric: prevForDesc.fabric || '' }) : '';
    const wasAutoDesc = !prevForDesc || !prevForDesc.desc || prevForDesc.desc === prevAutoDesc;
    const desc = !typedDesc || (wasAutoDesc && typedDesc === (prevForDesc && prevForDesc.desc)) ? autoDesc : typedDesc;

    if (!name) { V.toast('اكتبي اسم القطعة أولاً.', 'error'); return; }
    if (isNaN(price) || price < 0) { V.toast('أدخلي سعراً صحيحاً للقطعة.', 'error'); return; }
    if (oldPrice && oldPrice <= price) oldPrice = 0; // avoid negative discount
    if (!checkedSizes.length) { V.toast('اختاري مقاساً واحداً على الأقل للقطعة.', 'error'); return; }

    const imageData = String((document.getElementById('apm-image-data') || {}).value || '');
    const imgUrl = String((document.getElementById('apm-img-url') || {}).value || '').trim();
    const assetSel = String((document.getElementById('apm-asset-select') || {}).value || 'placeholder.svg');

    let finalImg = assetSel;
    let finalImage = '';
    if (imageData) finalImage = imageData;
    else if (imgUrl) finalImage = imgUrl;

    const prev = idRaw ? V.getProduct(Number(idRaw)) : null;
    const prod = {
      id: prev ? prev.id : (Math.max.apply(null, V.state.products.map(function (x) { return Number(x.id) || 0; }).concat([0])) + 1),
      name: name,
      category: category,
      price: price,
      oldPrice: oldPrice,
      img: finalImg,
      image: finalImage,
      isNew: isNew,
      views: prev ? prev.views : 0,
      votes: prev ? prev.votes : 0,
      sold: prev ? prev.sold : 0,
      stock: stock,
      sizes: checkedSizes,
      desc: desc || prev && prev.desc || '',
      care: care,
      color: color,
      fabric: fabric
    };

    if (prev) {
      Object.assign(prev, prod);
    } else {
      V.state.products.unshift(prod);
    }
    if (!V.save.products()) return;
    V.state.costs[prod.id] = Math.max(0, parseFloat(fd.get('cost')) || 0);
    V.save.costs();
    if (V.cloud && V.cloud.hasSession()) V.cloud.saveCosts();
    if (!prev && V.cloud && V.cloud.hasSession()) V.cloud.notifyNewProduct(prod, V.productImgSrc(prod));
    V.closeModal();
    V.toast(prev ? 'تم حفظ تعديلات القطعة ✓' : 'تمت إضافة «' + name + '» إلى المتجر ✓', 'success');
    if (V.renderRoute) V.renderRoute({ keepScroll: true });
  }

  function handleSettingsForm(form) {
    const fd = new FormData(form);
    const s = V.state.settings;
    const wa = String(fd.get('whatsapp') || '').replace(/\D/g, '');
    const currency = String(fd.get('currency') || '').trim() || 'د.ع';
    const couponCode = String(fd.get('couponCode') || '').trim().toUpperCase() || 'FIRDA20';
    const couponPercent = Math.min(90, Math.max(1, Number(fd.get('couponPercent')) || 20));

    if (wa.length < 8 || wa.length > 15) { V.toast('رقم الواتساب غير صالح — اكتبيه بالصيغة الدولية مثل 9647800055513.', 'error'); return; }

    const newPin = String(fd.get('newPin') || '').trim();
    const confirmPin = String(fd.get('confirmPin') || '').trim();
    if (newPin || confirmPin) {
      if (newPin.length < 4) { V.toast('الرمز الجديد يجب أن يكون 4 خانات على الأقل.', 'error'); return; }
      if (newPin !== confirmPin) { V.toast('رمز التأكيد لا يطابق الرمز الجديد.', 'error'); return; }
      s.adminPin = newPin;
    }

    s.storeName = String(fd.get('storeName') || '').trim() || 'أزياء فيردا';
    s.tagline = String(fd.get('tagline') || '').trim() || 'لأناقتكِ حكاية';
    s.whatsapp = wa.indexOf('00') === 0 ? wa.slice(2) : wa;
    s.currency = currency;
    s.deliveryFee = Math.max(0, Number(fd.get('deliveryFee')) || 0);
    s.freeShippingOver = Math.max(0, Number(fd.get('freeShippingOver')) || 0);
    s.freeShippingEnabled = !!form.querySelector('input[name="freeShippingEnabled"]:checked');
    s.couponCode = couponCode;
    s.couponPercent = couponPercent;
    s.showAnnouncement = !!form.querySelector('input[name="showAnnouncement"]:checked');
    s.announcement = String(fd.get('announcement') || '').trim();

    V.save.settings();
    V.syncChrome('admin');
    V.toast('تم حفظ جميع الإعدادات بنجاح ✓' + (newPin ? ' وتم تحديث رمز الدخول.' : ''), 'success');
    V.rerender({ keepScroll: true });
  }

  function handleManualOrderForm(form) {
    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim();
    const phone = V.toEnDigits(fd.get('phone')).replace(/[^\d+]/g, '');
    const summary = String(fd.get('summary') || '').trim();
    const total = Number(fd.get('total'));
    if (!name || !phone || phone.replace(/\D/g, '').length < 7 || !summary || isNaN(total)) {
      V.toast('يرجى تعبئة الاسم ورقم الهاتف الصحيح ووصف الطلب والإجمالي.', 'error');
      return;
    }
    let id;
    do { id = 'VRD-' + String(Math.floor(100000 + Math.random() * 900000)); } while (V.state.orders.some(function (o) { return o.id === id; }));

    V.state.orders.unshift({
      id: id,
      manual: true,
      createdAt: new Date().toISOString(),
      items: [],
      customSummary: summary,
      subtotal: total,
      discount: 0,
      coupon: '',
      shipping: 0,
      total: total,
      customer: {
        name: name,
        phone: phone,
        city: String(fd.get('city') || '').trim(),
        address: String(fd.get('address') || '').trim()
      },
      payment: String(fd.get('payment') || 'cod') === 'card' ? 'card' : 'cod',
      notes: '',
      status: 'new'
    });
    V.save.orders();
    V.closeModal();
    V.pageState.adminFilters.orderStatus = 'all';
    V.toast('تم تسجيل الطلب يدوياً برقم ' + id, 'success');
    if (location.hash.indexOf('tab=orders') === -1) location.hash = '#/admin?tab=orders';
    else if (V.renderRoute) V.renderRoute({ keepScroll: false, forceTop: true });
  }

  function refreshAdminProductsTableOnly() {
    const tab = V.pageState.adminTab || new URLSearchParams((location.hash.split('?')[1] || '')).get('tab');
    if (tab !== 'products' && tab !== 'orders') return;
    // Re-render admin route content without losing search focus
    const activeId = document.activeElement && document.activeElement.id;
    const selStart = document.activeElement && document.activeElement.selectionStart;
    V.rerender({ keepScroll: true });
    if (activeId === 'admin-prod-q' || activeId === 'admin-order-q') {
      const el = document.getElementById(activeId);
      if (el) { el.focus(); try { el.setSelectionRange(selStart, selStart); } catch (e) {} }
    }
  }

  V.admin.openLoginModal = function () {
    V.openModal(
      '<div class="modal-pad">' +
        '<div class="confirm-ico">' + V.icon('lock') + '</div>' +
        '<h3 class="modal-title" style="text-align:center">دخول المالكة</h3>' +
        '<p class="muted-text" style="text-align:center">أدخلي رمز التحقق لتعديل الأسعار والقطع من داخل المتجر نفسه.</p>' +
        '<form id="admin-login-form" autocomplete="off">' +
          '<label class="field"><span>رمز التحقق</span><input type="password" id="admin-pin-input" class="input input--lg" inputmode="numeric" placeholder="أدخلي الرمز" required data-autofocus="1"></label>' +
          '<button type="submit" class="btn btn-primary btn-lg btn-block">دخول</button>' +
        '</form>' +
      '</div>',
      { label: 'دخول المالكة' }
    );
  };

  V.admin.handle = function (type, e) {
    const target = e.target;
    if (!target) return;

    if (type === 'click' && target.closest && target.closest('[data-gen-desc]')) {
      e.preventDefault();
      fillDescFromForm();
      return;
    }

    if (type === 'submit') {
      const fid = target.getAttribute ? target.getAttribute('id') : '';
      if (fid === 'admin-login-form') { e.preventDefault(); handleAdminLogin(target); }
      else if (fid === 'admin-product-form') { e.preventDefault(); handleProductForm(target); }
      else if (fid === 'admin-settings-form') { e.preventDefault(); handleSettingsForm(target); }
      else if (fid === 'admin-manual-order-form') { e.preventDefault(); handleManualOrderForm(target); }
      return;
    }

    if (type === 'input') {
      if (target.id === 'admin-prod-q') {
        V.pageState.adminFilters.q = target.value;
        clearTimeout(V._admQTimer);
        V._admQTimer = setTimeout(refreshAdminProductsTableOnly, 220);
      } else if (target.id === 'admin-order-q') {
        V.pageState.adminFilters.orderQ = target.value;
        clearTimeout(V._admQTimer);
        V._admQTimer = setTimeout(refreshAdminProductsTableOnly, 220);
      }
      return;
    }

    if (type === 'change') {
      if (target.id === 'admin-prod-cat') {
        V.pageState.adminFilters.category = target.value;
        V.rerender({ keepScroll: true });
      } else if (target.matches('[data-admin-stock]')) {
        const p = V.getProduct(Number(target.getAttribute('data-admin-stock')));
        if (p) {
          p.stock = Math.max(0, parseInt(target.value, 10) || 0);
          target.value = p.stock;
          V.save.products();
          V.toast('تم تحديث مخزون «' + p.name + '» إلى ' + p.stock, 'success');
        }
      } else if (target.matches('[data-admin-order-status]')) {
        const id = target.getAttribute('data-admin-order-status');
        const order = V.state.orders.find(function (o) { return o.id === id; });
        if (order && V.ORDER_STATUS[target.value]) {
          order.status = target.value;
          V.save.orders();
          V.state.notifications.unshift({
            id: 'ns_' + Date.now(),
            title: 'تحديث حالة الطلب ' + order.id,
            body: 'أصبحت حالة طلبكِ الآن: ' + V.ORDER_STATUS[order.status].label,
            link: '#/account?tab=orders',
            icon: 'box',
            read: false,
            time: Date.now()
          });
          V.save.notifications();
          V.syncChrome('admin');
          V.rerender({ keepScroll: true });
          V.toast('تم تحديث حالة الطلب إلى «' + V.ORDER_STATUS[order.status].label + '» — يمكنكِ إبلاغ الزبونة واتساب من الزر أسفل البطاقة.', 'success');
        }
      } else if (target.id === 'apm-file' && target.files && target.files[0]) {
        const file = target.files[0];
        const status = document.getElementById('apm-upload-status');
        if (status) status.textContent = 'جاري ضغط الصورة...';
        V.compressImage(file).then(function (dataUrl) {
          const prev = document.getElementById('apm-preview');
          if (prev) prev.src = dataUrl;
          if (!V.cloud.hasSession()) {
            const hidden = document.getElementById('apm-image-data');
            if (hidden) hidden.value = dataUrl;
            if (status) status.textContent = 'تم تجهيز الصورة على هذا الجهاز فقط — سجّلي دخول المالكة لرفعها للرابط.';
            return;
          }
          if (status) status.textContent = 'جاري رفع الصورة...';
          return V.cloud.uploadImage(dataUrl).then(function (url) {
            const hidden = document.getElementById('apm-image-data');
            if (hidden) hidden.value = url || dataUrl;
            if (status) status.textContent = url ? 'تم رفع الصورة — اضغطي «حفظ» لتثبيتها.' : 'تعذّر رفع الصورة، ستُحفظ على هذا الجهاز فقط.';
          });
        }).catch(function (err) {
          if (status) status.textContent = '';
          V.toast(err.message || 'تعذّر رفع الصورة.', 'error');
        });
      } else if (target.id === 'apm-asset-select') {
        const hidden = document.getElementById('apm-image-data');
        if (hidden) hidden.value = '';
        const urlInp = document.getElementById('apm-img-url');
        if (urlInp) urlInp.value = '';
        const prev = document.getElementById('apm-preview');
        if (prev) prev.src = V.assetUrl('assets/' + target.value);
      } else if (target.id === 'apm-img-url') {
        const val = target.value.trim();
        if (val) {
          const hidden = document.getElementById('apm-image-data');
          if (hidden) hidden.value = '';
          const prev = document.getElementById('apm-preview');
          if (prev) prev.src = val;
        }
      } else if (target.id === 'admin-import-file' && target.files && target.files[0]) {
        const file = target.files[0];
        const reader = new FileReader();
        reader.onload = function () {
          try {
            const obj = JSON.parse(String(reader.result));
            const keepPin = V.state.settings.adminPin;
            V.importAll(obj);
            V.state.settings.adminPin = keepPin;
            V.save.settings();
            V.syncChrome('admin');
            V.toast('تم استيراد البيانات بنجاح ✓', 'success');
            if (V.renderRoute) V.renderRoute({ keepScroll: true });
          } catch (err) {
            V.toast('تعذّر الاستيراد: ' + (err.message || 'ملف JSON غير صالح'), 'error');
          }
        };
        reader.readAsText(file, 'utf-8');
        target.value = '';
      }
      return;
    }

    if (type === 'click') {
      if (target.closest('[data-admin-logout]')) {
        try { sessionStorage.removeItem('verda_admin_ok'); } catch (err) {}
        V.toast('تم تسجيل الخروج من لوحة التحكم.', 'info');
        if (V.renderRoute) V.renderRoute({ forceTop: true });
        return;
      }
      if (target.closest('[data-admin-add-prod]')) { openProductEditor(null); return; }

      const editBtn = target.closest('[data-admin-edit-prod]');
      if (editBtn) { openProductEditor(Number(editBtn.getAttribute('data-admin-edit-prod'))); return; }

      const delBtn = target.closest('[data-admin-del-prod]');
      if (delBtn) {
        const id = Number(delBtn.getAttribute('data-admin-del-prod'));
        const p = V.getProduct(id);
        if (!p) return;
        V.confirmDialog({ title: 'حذف القطعة نهائياً؟', message: 'سيتم حذف «' + p.name + '» من قائمة المنتجات في هذا المتصفح.', okText: 'حذف القطعة', danger: true }).then(function (ok) {
          if (ok) {
            V.state.products = V.state.products.filter(function (x) { return x.id !== id; });
            V.state.cart = V.state.cart.filter(function (x) { return x.productId !== id; });
            V.state.favorites = V.state.favorites.filter(function (x) { return x !== id; });
            V.save.products(); V.save.cart(); V.save.favorites();
            V.syncChrome('admin');
            V.toast('تم حذف القطعة.', 'info');
            if (V.renderRoute) V.renderRoute({ keepScroll: true });
          }
        });
        return;
      }

      const togNew = target.closest('[data-admin-toggle-new]');
      if (togNew) {
        const p = V.getProduct(Number(togNew.getAttribute('data-admin-toggle-new')));
        if (p) {
          p.isNew = !p.isNew;
          V.save.products();
          V.rerender({ keepScroll: true });
          V.toast(p.isNew ? 'أُضيفت «' + p.name + '» إلى «وصل حديثاً»' : 'أُزيلت شارة «جديد» عن القطعة', 'success');
        }
        return;
      }

      const stFilter = target.closest('[data-admin-order-filter]');
      if (stFilter) {
        V.pageState.adminFilters.orderStatus = stFilter.getAttribute('data-admin-order-filter');
        V.rerender({ keepScroll: true });
        return;
      }

      if (target.closest('[data-admin-manual-order]')) { openManualOrderModal(); return; }

      const copyOrd = target.closest('[data-admin-copy-order]');
      if (copyOrd) {
        const o = V.state.orders.find(function (x) { return x.id === copyOrd.getAttribute('data-admin-copy-order'); });
        if (o) {
          const msg = V.buildOrderMessage(o) + (o.customSummary ? '\n' + o.customSummary : '');
          V.copyText(msg, 'تم نسخ تفاصيل الطلب كاملة');
        }
        return;
      }

      const delOrd = target.closest('[data-admin-del-order]');
      if (delOrd) {
        const id = delOrd.getAttribute('data-admin-del-order');
        V.confirmDialog({ title: 'حذف هذا الطلب من السجل؟', message: 'سيتم حذف الطلب ' + id + ' من سجل هذا المتصفح فقط.', okText: 'حذف من السجل', danger: true }).then(function (ok) {
          if (ok) {
            V.state.orders = V.state.orders.filter(function (o) { return o.id !== id; });
            V.save.orders();
            V.rerender({ keepScroll: true });
            V.toast('تم حذف الطلب من السجل.', 'info');
          }
        });
        return;
      }

      if (target.closest('[data-admin-download-catalog]')) { downloadPublicCatalog(); return; }

      if (target.closest('[data-admin-export]')) {
        V.downloadFile('verda-backup-' + new Date().toISOString().slice(0, 10) + '.json', JSON.stringify(V.exportAll(), null, 2), 'application/json;charset=utf-8');
        V.toast('تم تنزيل النسخة الاحتياطية الكاملة ✓', 'success');
        return;
      }

      if (target.closest('[data-admin-import-trigger]')) {
        const inp = document.getElementById('admin-import-file');
        if (inp) inp.click();
        else {
          // Create temporary file input for import from overview
          const tmp = document.createElement('input');
          tmp.type = 'file'; tmp.accept = '.json,application/json';
          tmp.addEventListener('change', function () {
            if (!tmp.files || !tmp.files[0]) return;
            const r = new FileReader();
            r.onload = function () {
              try {
                const keepPin = V.state.settings.adminPin;
                V.importAll(JSON.parse(String(r.result)));
                V.state.settings.adminPin = keepPin;
                V.save.settings();
                V.toast('تم استيراد النسخة الاحتياطية بنجاح ✓', 'success');
                if (V.renderRoute) V.renderRoute({ keepScroll: true });
              } catch (err) { V.toast('ملف غير صالح: ' + err.message, 'error'); }
            };
            r.readAsText(tmp.files[0], 'utf-8');
          });
          tmp.click();
        }
        return;
      }

      if (target.closest('[data-admin-reload-remote]')) {
        V.confirmDialog({ title: 'تحميل بيانات الموقع المنشورة؟', message: 'سيتم استبدال المنتجات والإعدادات الحالية بالملف المنشور assets/catalog.json على الرابط الحالي.', okText: 'نعم، تحميل' }).then(function (ok) {
          if (!ok) return;
          if (typeof V.fetchRemoteCatalog === 'function') {
            V.fetchRemoteCatalog(true).then(function (done) {
              if (done) { V.toast('تم تحميل بيانات catalog.json المنشور بنجاح ✓', 'success'); V.syncChrome(); if (V.renderRoute) V.renderRoute({ keepScroll: true }); }
              else V.toast('لم يتم العثور على ملف assets/catalog.json على الموقع بعد.', 'info');
            });
          } else V.toast('تعذّر التحميل.', 'error');
        });
        return;
      }

      if (target.closest('[data-admin-reset]')) {
        V.confirmDialog({ title: 'استعادة البيانات الافتراضية؟', message: 'سيتم مسح تعديلات المنتجات والسلة والطلبات المسجّلة محلياً وإرجاع الكتالوج الأصلي. ننصح بتصدير نسخة احتياطية أولاً.', okText: 'استعادة الافتراضي', danger: true }).then(function (ok) {
          if (ok) {
            const keepPin = V.state.settings.adminPin;
            V.resetToDefaults();
            V.state.settings.adminPin = keepPin;
            V.save.settings();
            V.syncChrome();
            if (V.renderRoute) V.renderRoute({ forceTop: true });
            V.toast('تمت استعادة بيانات المتجر الافتراضية.', 'success');
          }
        });
      }
    }
  };
})();
