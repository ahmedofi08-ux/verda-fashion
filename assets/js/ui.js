/* أزياء فيردا — أدوات الواجهة المشتركة */
(function () {
  'use strict';
  const V = window.Verda;

  const ICONS = {
    sparkles: '<path d="m12 3 1.7 4.6L18 9.3l-4.3 1.7L12 15.6l-1.7-4.6L6 9.3l4.3-1.7L12 3Z"></path><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"></path><path d="m5 3 .6 1.6 1.6.6-1.6.6L5 7.4l-.6-1.6L2.8 5.2l1.6-.6L5 3Z"></path>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"></rect><path d="M5 12v8h14v-8"></path><path d="M12 8v12"></path><path d="M12 8C9.5 8 7.5 7 7.5 5.3 7.5 3.2 10.8 3 12 8Zm0 0c2.5 0 4.5-1 4.5-2.7C16.5 3.2 13.2 3 12 8Z"></path>',
    heart: '<path d="M12 21s-7.5-4.6-9.7-9.2C.6 8 3 4.5 6.5 4.5c2 0 3.6 1 4.6 2.6.9-1.6 2.5-2.6 4.5-2.6 3.5 0 5.9 3.5 4.2 7.3C19.5 16.4 12 21 12 21Z"></path>',
    arrowLeft: '<path d="M19 12H5"></path><path d="m11 6-6 6 6 6"></path>',
    arrowRight: '<path d="M5 12h14"></path><path d="m13 18 6-6-6-6"></path>',
    truck: '<path d="M3 6h11v10H3z"></path><path d="M14 9h4l3 3v4h-7z"></path><circle cx="7" cy="18" r="1.8"></circle><circle cx="17" cy="18" r="1.8"></circle>',
    cash: '<rect x="2.5" y="6" width="19" height="12" rx="2"></rect><circle cx="12" cy="12" r="2.7"></circle><path d="M6 9.5h.01M18 14.5h.01"></path>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"></rect><path d="M2.5 10h19"></path><path d="M6 15h4"></path>',
    ruler: '<path d="m3 17 14-14 4 4L7 21l-4-4Z"></path><path d="m7 13 2 2M10 10l2 2M13 7l2 2"></path>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"></path><path d="M10 21a2.2 2.2 0 0 0 4 0"></path>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"></path><circle cx="12" cy="12" r="3"></circle>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"></path>',
    bag: '<path d="M6 8h12l1 12H5L6 8Z"></path><path d="M9 9V6a3 3 0 0 1 6 0v3"></path>',
    close: '<path d="M18 6 6 18M6 6l12 12"></path>',
    search: '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.2-3.2"></path>',
    whatsapp: '<path fill="currentColor" stroke="none" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"></path>',
    phone: '<path d="M5 3h4l1.5 4.5-2.3 1.7a14 14 0 0 0 6.6 6.6l1.7-2.3L21 15v4a2 2 0 0 1-2.2 2C10.6 20.2 3.8 13.4 3 5.2A2 2 0 0 1 5 3Z"></path>',
    check: '<path d="m5 12 4.5 4.5L19 7"></path>',
    plus: '<path d="M12 5v14M5 12h14"></path>',
    minus: '<path d="M5 12h14"></path>',
    trash: '<path d="M4 7h16"></path><path d="M9 7V4h6v3"></path><path d="M6 7l1 13h10l1-13"></path><path d="M10 11v6M14 11v6"></path>',
    edit: '<path d="M12 20h9"></path><path d="m16.5 3.5 4 4L7 21l-4 1 1-4L16.5 3.5Z"></path>',
    share: '<circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"></path>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path>',
    user: '<circle cx="12" cy="8" r="4"></circle><path d="M4.5 20.5c.8-4 3.7-6 7.5-6s6.7 2 7.5 6"></path>',
    home: '<path d="M3 11 12 3l9 8"></path><path d="M5 10v10h14V10"></path>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>',
    download: '<path d="M12 3v12"></path><path d="m7 10 5 5 5-5"></path><path d="M4 21h16"></path>',
    upload: '<path d="M12 16V4"></path><path d="m7 9 5-5 5 5"></path><path d="M4 20h16"></path>',
    refresh: '<path d="M20 11a8 8 0 0 0-14-4.5L4 9"></path><path d="M4 4v5h5"></path><path d="M4 13a8 8 0 0 0 14 4.5L20 15"></path><path d="M20 20v-5h-5"></path>',
    info: '<circle cx="12" cy="12" r="9"></circle><path d="M12 11v5M12 8h.01"></path>',
    alert: '<path d="M12 3 2 20h20L12 3Z"></path><path d="M12 10v4M12 17h.01"></path>',
    pin: '<path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z"></path><circle cx="12" cy="10" r="2.5"></circle>',
    box: '<path d="m3 7 9-4 9 4v10l-9 4-9-4V7Z"></path><path d="m3 7 9 4 9-4M12 11v10"></path>',
    tag: '<path d="M20 13 13 20l-10-10V3h7l10 10Z"></path><circle cx="7.5" cy="7.5" r="1.5"></circle>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"></path>',
    whatsappBubble: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>'
  };

  V.icon = function (name, cls) {
    const body = ICONS[name] || ICONS.info;
    return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  };

  V.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  V.normalizeAr = function (s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي');
  };

  V.money = function (n) {
    const num = Number(n) || 0;
    return num.toLocaleString('en-US') + ' ' + (V.state.settings.currency || 'د.ع');
  };

  V.discountPct = function (p) {
    const price = Number(p.price) || 0;
    const old = Number(p.oldPrice) || 0;
    if (old > price && price >= 0) return Math.round((1 - price / old) * 100);
    return 0;
  };

  V.assetUrl = function (rel) {
    try { return new URL(rel, document.baseURI).href; } catch (e) { return './' + rel; }
  };

  V.productImgSrc = function (p) {
    if (!p) return V.assetUrl('assets/placeholder.svg');
    if (p.image && /^(data:|https?:|blob:|\/|\.\/)/i.test(p.image)) return p.image;
    if (p.img && /^(data:|https?:|blob:|\/|\.\/)/i.test(p.img)) return p.img;
    const file = (p.img || 'placeholder.svg').replace(/^assets\//, '');
    return V.assetUrl('assets/' + file);
  };

  V.imgTag = function (p, alt, extraClass, eager) {
    const src = V.productImgSrc(p);
    const ph = V.assetUrl('assets/placeholder.svg');
    const name = alt != null ? alt : (p && p.name ? p.name : 'أزياء فيردا');
    return '<img src="' + V.esc(src) + '" alt="' + V.esc(name) + '" class="' + (extraClass || '') + '"' + (eager ? '' : ' loading="lazy"') + ' onerror="this.onerror=null;this.src=\'' + ph + '\'">';
  };

  V.waNumber = function () {
    let n = String(V.state.settings.whatsapp || '9647800055513').replace(/[^\d]/g, '');
    if (n.indexOf('00') === 0) n = n.slice(2);
    if (n.charAt(0) === '0' && n.length >= 10) n = '964' + n.slice(1);
    return n || '9647800055513';
  };

  V.waUrl = function (text) {
    return 'https://wa.me/' + V.waNumber() + '?text=' + encodeURIComponent(text || V.DEFAULT_WA_TEXT);
  };

  V.waDisplay = function () {
    const n = V.waNumber();
    if (n.indexOf('964') === 0 && n.length === 12) {
      const l = n.slice(3);
      return '0' + l.slice(0, 3) + ' ' + l.slice(3, 6) + ' ' + l.slice(6);
    }
    return n;
  };

  V.isOutOfStock = function (p) {
    return typeof p.stock === 'number' && p.stock <= 0;
  };

  V.productCard = function (p) {
    const pct = V.discountPct(p);
    const isFav = V.state.favorites.includes(p.id);
    const out = V.isOutOfStock(p);
    const link = '#/product/' + p.id;
    return '' +
      '<article class="product-card' + (out ? ' is-out' : '') + '" data-product-id="' + p.id + '">' +
        '<div class="product-media">' +
          '<a href="' + link + '" class="product-media-link" aria-label="' + V.esc(p.name) + '">' +
            V.imgTag(p, p.name) +
          '</a>' +
          '<div class="product-badges">' +
            (p.isNew ? '<span class="chip chip--new">جديد</span>' : '') +
            (pct > 0 ? '<span class="chip chip--sale">خصم ' + pct + '%</span>' : '') +
            (out ? '<span class="chip chip--out">نفدت الكمية</span>' : '') +
          '</div>' +
          '<button type="button" class="fav-btn' + (isFav ? ' is-active' : '') + '" data-fav="' + p.id + '" aria-label="' + (isFav ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة') + '" aria-pressed="' + (isFav ? 'true' : 'false') + '" title="' + (isFav ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة') + '">' + V.icon('heart') + '</button>' +
          (out
            ? '<button type="button" class="quick-add-btn" disabled aria-label="نفدت الكمية" title="نفدت الكمية">' + V.icon('bag') + '</button>'
            : '<button type="button" class="quick-add-btn" data-quick-add="' + p.id + '" aria-label="إضافة سريعة للسلة" title="إضافة سريعة">' + V.icon('bag') + '</button>') +
        '</div>' +
        '<div class="product-info">' +
          '<span class="product-cat">' + V.esc(p.category) + '</span>' +
          '<h3 class="product-name"><a href="' + link + '">' + V.esc(p.name) + '</a></h3>' +
          '<div class="product-price-row">' +
            '<span class="price">' + V.money(p.price) + '</span>' +
            (Number(p.oldPrice) > Number(p.price) ? '<span class="price-old">' + V.money(p.oldPrice) + '</span>' : '') +
          '</div>' +
          '<div class="product-meta">' +
            '<span title="مشاهدات">' + V.icon('eye') + ' ' + (Number(p.views) || 0).toLocaleString('en-US') + '</span>' +
            '<span title="أصوات">' + V.icon('heart') + ' ' + (Number(p.votes) || 0).toLocaleString('en-US') + '</span>' +
            '<span class="meta-sold" title="الكمية المبيعة">' + V.icon('star') + ' بعت ' + (Number(p.sold) || 0) + '</span>' +
          '</div>' +
        '</div>' +
      '</article>';
  };

  V.productGrid = function (list, emptyMsg) {
    if (!list || !list.length) {
      return '<div class="empty-state">' + V.icon('search') + '<h3>لا توجد قطع مطابقة</h3><p>' + V.esc(emptyMsg || 'جرّبي تغيير الفلاتر أو تصفّحي جميع القطع.') + '</p><a href="#/shop" class="btn btn-primary">عرض كل القطع</a></div>';
    }
    return '<div class="product-grid">' + list.map(function (p) { return V.productCard(p); }).join('') + '</div>';
  };

  V.sectionHead = function (title, sub, linkHref, linkLabel) {
    return '<div class="section-head"><div><h2 class="section-title">' + V.esc(title) + '</h2>' +
      (sub ? '<p class="section-sub">' + V.esc(sub) + '</p>' : '') +
      '</div>' + (linkHref ? '<a class="link-more" href="' + linkHref + '">' + V.esc(linkLabel || 'المزيد') + ' ' + V.icon('arrowLeft') + '</a>' : '') + '</div>';
  };

  V.pageHead = function (title, sub, crumbs) {
    let crumbHtml = '<nav class="breadcrumb" aria-label="مسار التنقل"><a href="#/home">الرئيسية</a>';
    (crumbs || []).forEach(function (c) {
      crumbHtml += '<span class="bc-sep">/</span>';
      if (c.href) crumbHtml += '<a href="' + c.href + '">' + V.esc(c.label) + '</a>';
      else crumbHtml += '<span>' + V.esc(c.label) + '</span>';
    });
    crumbHtml += '</nav>';
    return '<div class="container page-head-inner">' + crumbHtml + '<h1 class="page-title">' + V.esc(title) + '</h1>' + (sub ? '<p class="page-sub">' + V.esc(sub) + '</p>' : '') + '</div>';
  };

  // Toast notifications
  V.toast = function (msg, type) {
    const wrap = document.getElementById('toasts');
    if (!wrap) return;
    const t = document.createElement('div');
    t.className = 'toast toast--' + (type || 'info');
    const ic = type === 'success' ? 'check' : (type === 'error' ? 'alert' : 'info');
    t.innerHTML = V.icon(ic) + '<span>' + V.esc(msg) + '</span>';
    wrap.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('is-shown'); });
    setTimeout(function () {
      t.classList.remove('is-shown');
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 280);
    }, 3400);
  };

  // Modal
  V.openModal = function (innerHtml, opts) {
    const root = document.getElementById('modal-root');
    if (!root) return;
    const o = opts || {};
    root.innerHTML =
      '<div class="modal-backdrop" data-modal-backdrop="1">' +
        '<div class="modal ' + (o.wide ? 'modal--wide' : '') + '" role="dialog" aria-modal="true" aria-label="' + V.esc(o.label || 'نافذة') + '">' +
          '<button type="button" class="modal-close icon-btn" data-modal-close="1" aria-label="إغلاق">' + V.icon('close') + '</button>' +
          innerHtml +
        '</div>' +
      '</div>';
    document.body.classList.add('modal-open');
    const focusTarget = root.querySelector('[data-autofocus]') || root.querySelector('input, select, textarea, button:not(.modal-close)');
    if (focusTarget) setTimeout(function () { try { focusTarget.focus(); } catch (e) {} }, 40);
  };

  V.closeModal = function () {
    const root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
    document.body.classList.remove('modal-open');
    V._onSizePicked = null;
  };

  V.confirmDialog = function (opts) {
    return new Promise(function (resolve) {
      V._confirmResolve = resolve;
      V.openModal(
        '<div class="confirm-dialog">' +
          '<div class="confirm-ico">' + V.icon(opts.danger ? 'alert' : 'info') + '</div>' +
          '<h3>' + V.esc(opts.title || 'تأكيد') + '</h3>' +
          '<p>' + V.esc(opts.message || '') + '</p>' +
          '<div class="confirm-actions">' +
            '<button type="button" class="btn ' + (opts.danger ? 'btn-danger' : 'btn-primary') + '" data-confirm-yes="1">' + V.esc(opts.okText || 'تأكيد') + '</button>' +
            '<button type="button" class="btn btn-ghost" data-confirm-no="1">إلغاء</button>' +
          '</div>' +
        '</div>'
      );
    });
  };

  V.copyText = function (text, msg) {
    const done = function () { V.toast(msg || 'تم النسخ بنجاح', 'success'); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  };
  function fallbackCopy(text, done) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      done();
    } catch (e) {
      V.toast('تعذّر النسخ التلقائي — يمكنكِ تحديد النص ونسخه يدوياً', 'info');
    }
  }

  V.downloadFile = function (filename, content, mime) {
    const blob = new Blob([content], { type: mime || 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 300);
  };

  V.formatDateAr = function (iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString('ar-IQ', { year: 'numeric', month: 'long', day: 'numeric' }) + ' — ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    } catch (e) { return String(iso || ''); }
  };

  V.timeAgo = function (ts) {
    const diff = Math.max(0, Date.now() - Number(ts || Date.now()));
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'الآن';
    if (mins < 60) return 'منذ ' + mins + ' دقيقة';
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return 'منذ ' + hrs + ' ساعة';
    const days = Math.floor(hrs / 24);
    if (days < 7) return 'منذ ' + days + ' يوم';
    try { return new Date(ts).toLocaleDateString('ar-IQ'); } catch (e) { return ''; }
  };

  // Compress uploaded product images to keep localStorage light
  V.compressImage = function (file) {
    return new Promise(function (resolve, reject) {
      if (!file || !/^image\//.test(file.type)) {
        reject(new Error('يرجى اختيار ملف صورة صالح (JPG / PNG / WebP).'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = function () { reject(new Error('تعذّرت قراءة الصورة.')); };
      reader.onload = function () {
        const img = new Image();
        img.onerror = function () { reject(new Error('ملف الصورة غير صالح.')); };
        img.onload = function () {
          function render(maxDim, q) {
            let w = img.width, h = img.height;
            if (w > maxDim || h > maxDim) {
              if (w >= h) { h = Math.round(h * maxDim / w); w = maxDim; }
              else { w = Math.round(w * maxDim / h); h = maxDim; }
            }
            const canvas = document.createElement('canvas');
            canvas.width = w; canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);
            ctx.drawImage(img, 0, 0, w, h);
            return canvas.toDataURL('image/jpeg', q);
          }
          let out = render(900, 0.84);
          if (out.length > 450000) out = render(720, 0.76);
          if (out.length > 650000) out = render(600, 0.68);
          resolve(out);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  };

  V.shareProduct = function (p) {
    const url = location.href.split('#')[0] + '#/product/' + p.id;
    const text = p.name + ' من أزياء فيردا — ' + V.money(p.price) + '\n' + url;
    if (navigator.share) {
      navigator.share({ title: p.name, text: p.name + ' — ' + V.money(p.price), url: url }).catch(function () {});
    } else {
      V.copyText(text, 'تم نسخ رابط المنتج لمشاركته');
    }
  };

  // Size guide modal
  V.openSizeGuide = function (onPick) {
    V._onSizePicked = typeof onPick === 'function' ? onPick : null;
    const current = (V.state.profile && V.state.profile.size) || '';
    const rows = V.SIZE_RANGES.map(function (r) {
      const active = r.size === current ? ' is-highlight' : '';
      return '<tr class="' + active.trim() + '" data-sg-row="' + r.size + '">' +
        '<td><b>' + r.size + '</b></td><td>' + r.label + '</td>' +
        (onPick ? '<td><button type="button" class="btn btn-sm btn-outline" data-sg-pick="' + r.size + '">اختيار</button></td>' : '') +
      '</tr>';
    }).join('');
    V.openModal(
      '<div class="modal-pad">' +
        '<span class="eyebrow">' + V.icon('ruler') + ' دليل المقاسات الذكي</span>' +
        '<h3 class="modal-title">اختاري مقاسكِ المناسب بضغطة زر</h3>' +
        '<p class="muted-text">أدخلي وزنكِ بالكيلوغرام لنقترح عليكِ المقاس الأقرب — جميع قطعنا متوفرة بمقاسات من XS إلى 3XL.</p>' +
        '<div class="size-finder-box">' +
          '<div class="size-finder-inputs">' +
            '<label class="field"><span>الوزن (كغم) *</span><input type="number" min="30" max="200" id="sg-weight" class="input" placeholder="مثال: 60" value="' + V.esc(V.state.profile.weight || '') + '"></label>' +
            '<label class="field"><span>الطول (سم) — اختياري</span><input type="number" min="120" max="210" id="sg-height" class="input" placeholder="مثال: 165" value="' + V.esc(V.state.profile.height || '') + '"></label>' +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-block" data-sg-calc="1">اقترحي مقاسي</button>' +
          '<div id="sg-result" class="size-finder-result" aria-live="polite"></div>' +
        '</div>' +
        '<div class="table-wrap"><table class="size-table"><thead><tr><th>المقاس</th><th>نطاق الوزن التقريبي</th>' + (onPick ? '<th></th>' : '') + '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
        '<p class="field-hint">ملاحظة: هذه إرشادات تقريبية. لأي استفسار خاص بقصّة قطعة معيّنة راسلينا واتساب وسنساعدكِ.</p>' +
      '</div>'
    );
  };

  // Quick add modal (size + qty)
  V.openQuickAdd = function (productId) {
    const p = V.getProduct(productId);
    if (!p) return;
    if (V.isOutOfStock(p)) { V.toast('عذراً، نفدت الكمية من هذه القطعة حالياً', 'error'); return; }
    const sizes = Array.isArray(p.sizes) && p.sizes.length ? p.sizes : V.SIZES;
    const suggested = V.suggestSize(V.state.profile.weight, V.state.profile.height) || V.state.profile.size;
    const defSize = suggested && sizes.includes(suggested) ? suggested : (sizes.includes('M') ? 'M' : sizes[0]);
    const sizeBtns = sizes.map(function (s) {
      return '<button type="button" class="size-chip' + (s === defSize ? ' is-active' : '') + '" data-qa-size="' + s + '">' + s + '</button>';
    }).join('');
    V.openModal(
      '<div class="modal-pad quick-add-modal">' +
        '<div class="qa-product">' +
          '<div class="qa-thumb">' + V.imgTag(p, p.name, '', true) + '</div>' +
          '<div><span class="product-cat">' + V.esc(p.category) + '</span><h3>' + V.esc(p.name) + '</h3>' +
            '<div class="product-price-row"><span class="price">' + V.money(p.price) + '</span>' + (Number(p.oldPrice) > Number(p.price) ? '<span class="price-old">' + V.money(p.oldPrice) + '</span>' : '') + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="qa-section">' +
          '<div class="qa-label-row"><strong>اختاري المقاس</strong><button type="button" class="link-btn" data-open-size-guide="1">' + V.icon('ruler') + ' دليل المقاسات</button></div>' +
          '<div class="size-grid" id="qa-sizes">' + sizeBtns + '</div>' +
        '</div>' +
        '<div class="qa-suggest-row">' +
          '<input type="number" id="qa-weight" class="input" placeholder="وزنكِ (كغم) لاقتراح المقاس" value="' + V.esc(V.state.profile.weight || '') + '" min="30" max="200">' +
          '<button type="button" class="btn btn-outline btn-sm" data-qa-suggest="1">' + V.icon('sparkles') + ' اقتراح من الوزن</button>' +
        '</div>' +
        '<div class="qa-bottom">' +
          '<div class="qty-control">' +
            '<button type="button" data-qa-minus="1" aria-label="تقليل الكمية">' + V.icon('minus') + '</button>' +
            '<input type="number" id="qa-qty" value="1" min="1" max="99" aria-label="الكمية">' +
            '<button type="button" data-qa-plus="1" aria-label="زيادة الكمية">' + V.icon('plus') + '</button>' +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-lg qa-confirm-btn" data-qa-confirm="' + p.id + '">' + V.icon('bag') + ' أضيفي للسلة</button>' +
        '</div>' +
      '</div>'
    );
  };

  // Search modal
  function searchResultsHtml(q) {
    const query = V.normalizeAr(q).trim();
    let list = V.state.products.slice();
    if (query) {
      list = list.filter(function (p) {
        return V.normalizeAr(p.name + ' ' + p.category + ' ' + (p.desc || '')).indexOf(query) !== -1;
      });
    }
    if (!query) {
      list = list.sort(function (a, b) { return b.votes - a.votes; }).slice(0, 4);
    } else {
      list = list.slice(0, 8);
    }
    if (!list.length) {
      return '<div class="search-empty">' + V.icon('search') + '<p>لا توجد نتائج مطابقة لـ «' + V.esc(q) + '»</p><a href="#/shop?q=' + encodeURIComponent(q) + '" class="btn btn-sm btn-outline">تصفّحي المتجر</a></div>';
    }
    return '<div class="search-results-list">' + list.map(function (p) {
      return '<a href="#/product/' + p.id + '" class="search-result-item">' +
        '<span class="sr-thumb">' + V.imgTag(p, p.name) + '</span>' +
        '<span class="sr-info"><strong>' + V.esc(p.name) + '</strong><small>' + V.esc(p.category) + '</small></span>' +
        '<span class="sr-price">' + V.money(p.price) + '</span>' +
      '</a>';
    }).join('') + '</div>' + (query && list.length >= 8 ? '<div class="search-more"><a href="#/shop?q=' + encodeURIComponent(q) + '" class="btn btn-outline btn-block">عرض جميع نتائج البحث في المتجر</a></div>' : '');
  }

  V.openSearch = function () {
    V.openModal(
      '<div class="modal-pad search-modal">' +
        '<h3 class="modal-title">' + V.icon('search') + ' ابحثي في أزياء فيردا</h3>' +
        '<div class="search-input-wrap">' +
          V.icon('search') +
          '<input type="search" id="global-search-input" class="input" placeholder="ابحثي عن فستان، بلوزة، طقم..." data-autofocus="1" autocomplete="off">' +
        '</div>' +
        '<div class="search-quick-cats">' +
          V.allCategoryNames().map(function (c) { return '<a href="#/shop?category=' + encodeURIComponent(c) + '" class="chip chip--soft">' + V.esc(c) + '</a>'; }).join('') +
        '</div>' +
        '<div id="global-search-results">' + searchResultsHtml('') + '</div>' +
      '</div>',
      { wide: true, label: 'البحث في المتجر' }
    );
    const input = document.getElementById('global-search-input');
    const box = document.getElementById('global-search-results');
    if (input && box) {
      input.addEventListener('input', function () { box.innerHTML = searchResultsHtml(input.value); });
    }
  };

  // Sync header, bottom nav, badges, WhatsApp links
  V.syncChrome = function (routeName) {
    const routeMap = { home: 'home', shop: 'shop', product: 'shop', vote: 'vote', surprise: 'surprise', cart: 'cart', account: 'account' };
    const active = routeMap[routeName || 'home'] || '';
    document.querySelectorAll('[data-nav]').forEach(function (el) {
      const on = el.getAttribute('data-nav') === active;
      el.classList.toggle('is-active', on);
      if (on) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-bnav]').forEach(function (el) {
      const on = el.getAttribute('data-bnav') === active;
      el.classList.toggle('is-active', on);
      if (on) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
    });

    const cartCount = V.state.cart.reduce(function (s, it) { return s + (Number(it.qty) || 0); }, 0);
    ['cart-badge', 'bottom-cart-badge'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) { el.textContent = cartCount; el.hidden = cartCount === 0; }
    });

    const unread = V.state.notifications.filter(function (n) { return !n.read; }).length;
    const bell = document.getElementById('bell-badge');
    if (bell) { bell.textContent = unread; bell.hidden = unread === 0; }

    const generalUrl = V.waUrl(V.DEFAULT_WA_TEXT);
    document.querySelectorAll('a[data-wa]').forEach(function (a) { a.href = generalUrl; });
    document.querySelectorAll('[data-wa-phone]').forEach(function (el) { el.textContent = V.waDisplay(); el.setAttribute('aria-label', 'راسلينا عبر واتساب على الرقم ' + V.waDisplay()); });

    const bar = document.getElementById('announce-bar');
    if (bar) {
      bar.hidden = !V.state.settings.showAnnouncement;
      const txt = bar.querySelector('.announce-inner span');
      if (txt) txt.textContent = V.state.settings.announcement || '';
    }
    const sName = V.state.settings.storeName || 'أزياء فيردا';
    const tagline = V.state.settings.tagline || 'لأناقتكِ حكاية';
    document.querySelectorAll('.logo-text strong').forEach(function (el) { el.textContent = sName; });
    document.querySelectorAll('.logo-text small').forEach(function (el) { el.textContent = tagline; });

    document.body.classList.toggle('route-admin', routeName === 'admin');
  };
})();
