/* أزياء فيردا — الموجّه الرئيسي وتشغيل التطبيق */
(function () {
  'use strict';
  const V = window.Verda;

  function decodeSafe(s) {
    try { return decodeURIComponent(s); } catch (e) { return s; }
  }

  V.parseRoute = function () {
    const raw = location.hash || '';
    if (!raw || raw === '#' || raw.indexOf('#/') !== 0) return { name: 'home', arg: null, params: {} };
    const body = raw.slice(2);
    const qi = body.indexOf('?');
    const pathPart = qi >= 0 ? body.slice(0, qi) : body;
    const queryPart = qi >= 0 ? body.slice(qi + 1) : '';
    const segs = pathPart.split('/').filter(Boolean).map(decodeSafe);
    const params = {};
    try {
      const sp = new URLSearchParams(queryPart);
      sp.forEach(function (v, k) { params[k] = v; });
    } catch (e) {
      queryPart.split('&').forEach(function (pair) {
        if (!pair) return;
        const kv = pair.split('=');
        params[decodeSafe(kv[0])] = decodeSafe(kv.slice(1).join('=') || '');
      });
    }

    const first = segs[0] || 'home';
    const known = { home: 1, shop: 1, product: 1, vote: 1, surprise: 1, cart: 1, account: 1, notifications: 1, admin: 1 };
    if (!known[first]) return { name: 'home', arg: null, params: {} };
    return { name: first, arg: segs[1] != null ? segs[1] : null, params: params };
  };

  const TITLES = {
    home: 'أزياء فيردا | ملابس نسائية بأناقة تليق بكِ',
    shop: 'المتجر',
    product: 'تفاصيل القطعة',
    vote: 'مسابقة الأجمل',
    surprise: 'مفاجأة اليوم',
    cart: 'سلة التسوق',
    account: 'حسابي',
    notifications: 'الإشعارات',
    admin: 'لوحة تحكم المتجر'
  };

  V.renderRoute = function (opts) {
    const o = opts || {};
    const route = V.parseRoute();
    const view = document.getElementById('view');
    if (!view) return;

    const keepScroll = !!o.keepScroll && !o.forceTop;
    const prevY = window.scrollY || window.pageYOffset || 0;

    if (route.name !== 'cart' && !o.fromCartAction) {
      // Clear confirmation state when leaving cart (handled also on hashchange)
    }

    let html = '';
    if (route.name === 'admin') {
      html = V.admin.render(route.params);
    } else if (route.name === 'product') {
      html = V.views.product(route.arg, route.params);
    } else if (V.views[route.name]) {
      html = V.views[route.name](route.params);
    } else {
      html = V.views.home();
    }

    view.innerHTML = html;
    V.syncChrome(route.name);

    // Update page title
    const storeName = V.state.settings.storeName || 'أزياء فيردا';
    if (route.name === 'home') document.title = TITLES.home;
    else if (route.name === 'product' && (route.arg || route.params.id)) {
      const p = V.getProduct(route.arg || route.params.id);
      document.title = (p ? p.name : TITLES.product) + ' | ' + storeName;
    } else document.title = (TITLES[route.name] || TITLES.home) + ' | ' + storeName;

    if (route.name === 'surprise') V.surpriseCountdownTick();

    if (keepScroll) window.scrollTo(0, prevY);
    else window.scrollTo(0, 0);
  };

  V.rerender = function (opts) {
    V.renderRoute(opts || { keepScroll: true });
  };

  /* ---------- Remote catalog.json support for permanent updates ---------- */
  V.normalizeRemoteProduct = function (p, i) {
    return {
      id: Number(p.id) || (i + 1),
      name: String(p.name || 'قطعة بدون اسم'),
      category: String(p.category || 'فساتين'),
      price: Number(p.price) || 0,
      oldPrice: Number(p.oldPrice) || 0,
      img: String(p.img || 'placeholder.svg'),
      image: String(p.image || ''),
      isNew: Boolean(p.isNew),
      views: Number(p.views) || 0,
      votes: Number(p.votes) || 0,
      sold: Number(p.sold) || 0,
      stock: p.stock == null || p.stock === '' ? 20 : Math.max(0, Number(p.stock)),
      sizes: Array.isArray(p.sizes) && p.sizes.length ? p.sizes : V.SIZES.slice(),
      desc: String(p.desc || ''),
      care: String(p.care || '')
    };
  };

  V.fetchRemoteCatalog = function (forceApply) {
    if (location.protocol === 'file:' || typeof fetch !== 'function') return Promise.resolve(false);
    const url = V.assetUrl('assets/catalog.json') + '?t=' + Date.now();
    const cloudFirst = V.cloud && V.cloud.fetchCatalog ? V.cloud.fetchCatalog() : Promise.resolve(null);
    return cloudFirst
      .then(function (c) {
        return c || fetch(url, { cache: 'no-store' }).then(function (res) { return res.ok ? res.json() : null; });
      })
      .then(function (cat) {
        if (!cat || !Array.isArray(cat.products) || !cat.products.length) return false;
        const remoteStamp = String(cat.updatedAt || '1');
        let lastStamp = '';
        try { lastStamp = localStorage.getItem('verda_catalog_ts') || ''; } catch (e) {}
        if (!forceApply && lastStamp === remoteStamp) return false;

        const prevById = {};
        V.state.products.forEach(function (p) { prevById[p.id] = p; });
        V.state.products = cat.products.map(function (raw, i) {
          const np = V.normalizeRemoteProduct(raw, i);
          const old = prevById[np.id];
          if (old) {
            // Preserve local view/vote deltas so personal browsing isn't reset
            if ((Number(np.votes) || 0) < (Number(old.votes) || 0)) np.votes = old.votes;
            np.views = Math.max(Number(np.views) || 0, Number(old.views) || 0);
          }
          return np;
        });
        if (cat.settings && typeof cat.settings === 'object') {
          const pubKeys = ['storeName', 'tagline', 'whatsapp', 'currency', 'deliveryFee', 'freeShippingOver', 'freeShippingEnabled', 'couponCode', 'couponPercent', 'announcement', 'showAnnouncement'];
          pubKeys.forEach(function (k) {
            if (Object.prototype.hasOwnProperty.call(cat.settings, k)) V.state.settings[k] = cat.settings[k];
          });
          V.save.settings();
        }
        V.save.products(true);
        try { localStorage.setItem('verda_catalog_ts', remoteStamp); } catch (e) {}
        V.loadState();
        return true;
      })
      .catch(function () { return false; });
  };

  /* ---------- PWA install & service worker ---------- */
  let deferredInstallPrompt = null;

  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  function installBannerDismissed() {
    try { return localStorage.getItem('verda_install_dismissed') === '1'; } catch (e) { return false; }
  }

  function showInstallBanner(show) {
    const b = document.getElementById('install-banner');
    if (!b) return;
    b.hidden = !show;
    document.body.classList.toggle('has-install-banner', !!show);
  }

  function showInstallHelpModal() {
    V.openModal(
      '<div class="modal-pad">' +
        '<div class="confirm-ico">' + V.icon('home') + '</div>' +
        '<h3 class="modal-title" style="text-align:center">ثبّتي تطبيق أزياء فيردا على هاتفكِ</h3>' +
        '<p class="muted-text" style="text-align:center">للحصول على أيقونة على شاشتكِ الرئيسية وإشعارات سريعة (بعد نشر المتجر على الرابط الدائم HTTPS):</p>' +
        '<div class="install-help-grid">' +
          '<div class="install-help-card"><strong>🍎 على iPhone (سفاري Safari)</strong><ol><li>اضغطي زر <b>المشاركة</b> (المربع والسهم للأعلى) أسفل المتصفح.</li><li>مرّري لأسفل واختاري <b>«إضافة إلى الشاشة الرئيسية» (Add to Home Screen)</b>.</li><li>اضغطي <b>إضافة</b> من أعلى الشاشة.</li></ol></div>' +
          '<div class="install-help-card"><strong>🤖 على Android أو الكمبيوتر (Chrome / Edge)</strong><ol><li>اضغطي قائمة المتصفح <b>⋮</b> أعلى الشاشة.</li><li>اختاري <b>«تثبيت التطبيق»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b>.</li><li>أكّدي التثبيت وستظهر أيقونة أزياء فيردا على جهازكِ.</li></ol></div>' +
        '</div>' +
        '<button type="button" class="btn btn-primary btn-block" data-modal-close="1" style="margin-top:16px">فهمت، شكراً</button>' +
      '</div>'
    );
  }

  function triggerInstall() {
    if (deferredInstallPrompt) {
      try {
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice.then(function () {
          deferredInstallPrompt = null;
          showInstallBanner(false);
        }).catch(function () {});
      } catch (e) { showInstallHelpModal(); }
    } else {
      showInstallHelpModal();
    }
  }

  /* ---------- Global Event Delegation ---------- */
  function handleGlobalClick(e) {
    const t = e.target;
    if (!t || !t.closest) return;

    // Clicking "Cart" while viewing the order-success screen returns to the empty/fresh cart
    const cartLink = t.closest('a[href="#/cart"], a[href$="#/cart"]');
    if (cartLink && V.pageState.lastPlacedOrderId) {
      const targetHash = cartLink.getAttribute('href');
      if (location.hash === targetHash || targetHash === '#/cart') {
        V.pageState.lastPlacedOrderId = null;
        e.preventDefault();
        if (location.hash !== '#/cart') location.hash = '#/cart';
        else V.renderRoute({ forceTop: true });
        return;
      }
    }

    // Skip link
    if (t.closest('#skip-link')) {
      e.preventDefault();
      const v = document.getElementById('view');
      if (v) { v.focus({ preventScroll: true }); v.scrollIntoView({ block: 'start' }); }
      return;
    }

    // Modal backdrop & close buttons
    if (t.closest('[data-modal-close]') || (t.classList && t.classList.contains('modal-backdrop') && t.hasAttribute('data-modal-backdrop'))) {
      V.closeModal();
      return;
    }

    // Confirm dialog resolution
    if (t.closest('[data-confirm-yes]') || t.closest('[data-confirm-no]')) {
      const yes = !!t.closest('[data-confirm-yes]');
      const r = V._confirmResolve;
      V._confirmResolve = null;
      V.closeModal();
      if (typeof r === 'function') r(yes);
      return;
    }

    // Size guide modal actions
    if (t.closest('[data-sg-calc]')) {
      const wEl = document.getElementById('sg-weight');
      const hEl = document.getElementById('sg-height');
      const w = V.toEnDigits(wEl ? wEl.value : '').trim();
      const h = V.toEnDigits(hEl ? hEl.value : '').trim();
      const sug = V.suggestSize(w, h);
      const res = document.getElementById('sg-result');
      document.querySelectorAll('[data-sg-row]').forEach(function (tr) { tr.classList.remove('is-highlight'); });
      if (!sug) {
        if (res) res.innerHTML = '<span class="text-warn">يرجى إدخال وزن صحيح بالكيلوغرام (مثلاً 60).</span>';
        return;
      }
      const tr = document.querySelector('[data-sg-row="' + sug + '"]');
      if (tr) tr.classList.add('is-highlight');
      V.state.profile.weight = w;
      V.state.profile.height = h;
      V.save.profile();
      if (res) {
        res.innerHTML = '<div class="sg-suggested-line">مقاسكِ المقترح هو <b class="sg-big-size">' + sug + '</b></div>' +
          (V._onSizePicked ? '<button type="button" class="btn btn-primary btn-sm" data-sg-pick="' + sug + '">اختيار مقاس ' + sug + '</button>' : '');
      }
      return;
    }

    const sgPick = t.closest('[data-sg-pick]');
    if (sgPick) {
      const size = sgPick.getAttribute('data-sg-pick');
      const cb = V._onSizePicked;
      V._onSizePicked = null;
      V.state.profile.size = size;
      V.save.profile();
      if (typeof cb === 'function') cb(size);
      else V.closeModal();
      return;
    }

    // Quick-add modal controls
    const qaSize = t.closest('[data-qa-size]');
    if (qaSize) {
      document.querySelectorAll('#qa-sizes [data-qa-size]').forEach(function (b) { b.classList.toggle('is-active', b === qaSize); });
      return;
    }
    if (t.closest('[data-qa-minus]') || t.closest('[data-qa-plus]')) {
      const qEl = document.getElementById('qa-qty');
      if (qEl) {
        let q = (parseInt(qEl.value, 10) || 1) + (t.closest('[data-qa-plus]') ? 1 : -1);
        qEl.value = Math.max(1, Math.min(99, q));
      }
      return;
    }
    if (t.closest('[data-qa-suggest]')) {
      const wEl = document.getElementById('qa-weight');
      const w = V.toEnDigits(wEl ? wEl.value : '').trim();
      const sug = V.suggestSize(w, V.state.profile.height);
      if (!sug) { V.toast('أدخلي وزناً صحيحاً بالكيلوغرام أولاً.', 'info'); if (wEl) wEl.focus(); return; }
      V.state.profile.weight = w;
      V.state.profile.size = sug;
      V.save.profile();
      const chip = document.querySelector('#qa-sizes [data-qa-size="' + sug + '"]');
      if (chip) {
        document.querySelectorAll('#qa-sizes [data-qa-size]').forEach(function (b) { b.classList.toggle('is-active', b === chip); });
        V.toast('المقاس المقترح لكِ هو ' + sug + ' — تم اختياره ✓', 'success');
      } else {
        V.toast('مقاسكِ المقترح هو ' + sug + ' (غير متوفر بهذه القطعة — اختاري المقاس الأقرب أو راسلينا واتساب).', 'info');
      }
      return;
    }
    const qaConfirm = t.closest('[data-qa-confirm]');
    if (qaConfirm) {
      const pid = Number(qaConfirm.getAttribute('data-qa-confirm'));
      const activeChip = document.querySelector('#qa-sizes .size-chip.is-active');
      const size = activeChip ? activeChip.getAttribute('data-qa-size') : '';
      const qEl = document.getElementById('qa-qty');
      if (V.addToCart(pid, size, qEl ? qEl.value : 1)) {
        V.closeModal();
        if (V.parseRoute().name === 'cart') V.rerender({ keepScroll: true });
      }
      return;
    }
    if (t.closest('[data-open-size-guide]')) {
      const confirmBtn = document.querySelector('[data-qa-confirm]');
      if (confirmBtn) {
        const pid = Number(confirmBtn.getAttribute('data-qa-confirm'));
        const qEl = document.getElementById('qa-qty');
        const prevQty = qEl ? qEl.value : 1;
        V.openSizeGuide(function (size) {
          V.openQuickAdd(pid);
          const chip = document.querySelector('#qa-sizes [data-qa-size="' + size + '"]');
          if (chip) chip.click();
          const nq = document.getElementById('qa-qty');
          if (nq) nq.value = prevQty;
        });
      } else {
        V.openSizeGuide(null);
      }
      return;
    }

    // Favorites & quick-add (global across views)
    const favBtn = t.closest('[data-fav]');
    if (favBtn) {
      e.preventDefault();
      const id = Number(favBtn.getAttribute('data-fav'));
      const added = V.toggleFav(id);
      document.querySelectorAll('[data-fav="' + id + '"]').forEach(function (b) {
        b.classList.toggle('is-active', added);
        b.setAttribute('aria-pressed', added ? 'true' : 'false');
        b.setAttribute('title', added ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة');
        b.setAttribute('aria-label', added ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة');
      });
      if (V.parseRoute().name === 'account' && (location.hash.indexOf('tab=favorites') !== -1)) {
        V.rerender({ keepScroll: true });
      }
      V.toast(added ? 'أُضيفت إلى المفضلة ♥' : 'أُزيلت من المفضلة', added ? 'success' : 'info');
      return;
    }

    const quickAdd = t.closest('[data-quick-add]');
    if (quickAdd && !quickAdd.disabled) {
      e.preventDefault();
      V.openQuickAdd(Number(quickAdd.getAttribute('data-quick-add')));
      return;
    }

    // Header search & PWA install controls
    if (t.closest('#header-search-btn') || t.closest('#mobile-search-btn')) { V.openSearch(); return; }
    if (t.closest('#footer-install-btn') || t.closest('#install-banner-btn')) { triggerInstall(); return; }
    if (t.closest('#install-banner-close')) {
      showInstallBanner(false);
      try { localStorage.setItem('verda_install_dismissed', '1'); } catch (err) {}
      return;
    }

    if (t.closest('[data-tryon-save]')) { e.preventDefault(); V.tryonSave(); return; }

    const locBtn = t.closest('[data-get-location]');
    if (locBtn) {
      e.preventDefault();
      const msg = document.getElementById('checkout-location-msg');
      const hidden = document.getElementById('checkout-location');
      if (!navigator.geolocation) { V.toast('متصفحكِ لا يدعم تحديد الموقع.', 'error'); return; }
      if (msg) msg.textContent = 'جارٍ تحديد موقعكِ...';
      navigator.geolocation.getCurrentPosition(function (pos) {
        const val = pos.coords.latitude.toFixed(6) + ',' + pos.coords.longitude.toFixed(6);
        if (hidden) hidden.value = val;
        if (msg) msg.textContent = 'تم حفظ موقعكِ ✓ سيظهر لمندوب التوصيل مع الطلب.';
      }, function () {
        if (msg) msg.textContent = 'تعذّر تحديد الموقع. تأكدي من السماح للمتصفح بالوصول إلى الموقع.';
      }, { enableHighAccuracy: true, timeout: 15000 });
      return;
    }

    const ownerBtn = t.closest('[data-owner-open]');
    if (ownerBtn) { e.preventDefault(); V.admin.openLoginModal(); return; }

    // Admin handlers first, then storefront view handlers
    V.admin.handle('click', e);
    V.handleViewEvent('click', e);

    // Close modal if a navigation link inside it was clicked
    const modalLink = t.closest('.modal a[href^="#/"]');
    if (modalLink) V.closeModal();
  }

  function handleGlobalSubmit(e) {
    const form = e.target;
    if (!form || form.tagName !== 'FORM') return;
    const fid = form.getAttribute('id') || '';
    if (!fid) return;
    if (fid.indexOf('admin-') === 0) V.admin.handle('submit', e);
    else V.handleViewEvent('submit', e);
  }

  function handleGlobalInput(e) {
    V.handleViewEvent('input', e);
    V.admin.handle('input', e);
  }

  function handleGlobalChange(e) {
    const t = e.target;
    if (t && t.id === 'tryon-file') { V.tryonLoad(t.files && t.files[0]); return; }
    if (t && t.id === 'tryon-product') { V.tryonDraw(); return; }
    V.handleViewEvent('change', e);
    V.admin.handle('change', e);
  }

  /* ---------- Init ---------- */
  function init() {
    const yEl = document.getElementById('footer-year');
    if (yEl) yEl.textContent = String(new Date().getFullYear());

    if (!location.hash || location.hash === '#' || location.hash.indexOf('#/') !== 0) {
      try { history.replaceState(null, '', '#/home'); } catch (e) { location.hash = '#/home'; }
    }

    V.renderRoute();
    V.syncChrome(V.parseRoute().name);

    // Load published catalog.json on first visit on a device
    V.fetchRemoteCatalog(false).then(function (applied) {
      if (applied) {
        V.syncChrome(V.parseRoute().name);
        V.renderRoute({ keepScroll: true });
      }
    });

    setInterval(function () {
      if (document.hidden || V.parseRoute().name === 'admin' || document.body.classList.contains('modal-open')) return;
      V.fetchRemoteCatalog(false).then(function (applied) {
        if (applied) {
          V.syncChrome(V.parseRoute().name);
          V.rerender({ keepScroll: true });
        }
      });
    }, 120000);

    document.addEventListener('click', handleGlobalClick);
    document.addEventListener('submit', handleGlobalSubmit);
    document.addEventListener('input', handleGlobalInput);
    document.addEventListener('change', handleGlobalChange);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        const root = document.getElementById('modal-root');
        if (root && root.children.length) V.closeModal();
      }
    });

    window.addEventListener('hashchange', function () {
      V.closeModal();
      if (!location.hash || location.hash.indexOf('#/') !== 0) {
        try { history.replaceState(null, '', '#/home'); } catch (e) { location.hash = '#/home'; }
      }
      if (V.parseRoute().name !== 'cart') V.pageState.lastPlacedOrderId = null;
      V.renderRoute();
    });

    // Cross-tab updates (admin edits in one tab reflect in storefront tabs)
    window.addEventListener('storage', function (e) {
      if (!e.key || e.key.indexOf('verda_') !== 0) return;
      if (e.key === 'verda_last_order' || e.key === 'verda_viewed_session') return;
      const hasModal = document.getElementById('modal-root') && document.getElementById('modal-root').children.length > 0;
      V.loadState();
      V.syncChrome(V.parseRoute().name);
      const r = V.parseRoute().name;
      if (!hasModal && r !== 'product' && document.activeElement && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
        V.rerender({ keepScroll: true });
      }
    });

    setInterval(function () { V.surpriseCountdownTick(); }, 1000);

    // PWA install prompt handling
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (!isStandalone() && !installBannerDismissed()) showInstallBanner(true);
    });
    window.addEventListener('appinstalled', function () {
      showInstallBanner(false);
      V.toast('تم تثبيت تطبيق أزياء فيردا على جهازكِ 🌸', 'success');
    });

    // Register service worker for offline caching (HTTPS / localhost only)
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      const hadController = !!navigator.serviceWorker.controller;
      let reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (!hadController || reloaded) return;
        reloaded = true;
        location.reload();
      });
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' }).then(function (reg) {
          reg.update();
          setInterval(function () { reg.update(); }, 300000);
        }).catch(function () { /* ignore SW errors */ });
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
