/* أزياء فيردا — المزامنة السحابية: الكتالوج والطلبات والتكاليف (التكاليف والطلبات الواردة للمالكة فقط) */
(function () {
  'use strict';
  const V = window.Verda;

  const SUPABASE_URL = 'https://waqnnhrsyaiqhciyxjnd.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_fr7JAB2HzQEDFF-zmxMXMg_Y0OzmHnZ';
  const OWNER_EMAIL = 'ahmedofi08@gmail.com';
  const SESSION_KEY = 'verda_owner_session_v1';
  const COSTS_KEY = 'verda_costs_v1';
  const SYNCED_KEY = 'verda_orders_synced_v1';
  const PUB_SETTINGS = ['storeName', 'tagline', 'whatsapp', 'currency', 'deliveryFee', 'freeShippingOver', 'freeShippingEnabled', 'couponCode', 'couponPercent', 'announcement', 'showAnnouncement'];
  let pollTimer = null;

  V.state.costs = V.readJSON(COSTS_KEY, {}) || {};

  function readSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch (e) { return null; }
  }

  function saveSession(j) {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify({
        access: j.access_token,
        refresh: j.refresh_token,
        exp: Date.now() + (Number(j.expires_in) || 3600) * 1000
      }));
    } catch (e) {}
  }

  function clearSession() {
    try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
  }

  function anonHeaders() {
    return { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' };
  }

  function authHeaders(token) {
    return { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };
  }

  V.cloud = {};

  V.cloud.hasSession = function () { return !!readSession(); };

  V.cloud.fetchCatalog = function () {
    return fetch(SUPABASE_URL + '/rest/v1/store_data?id=eq.catalog&select=data', {
      headers: { apikey: SUPABASE_KEY },
      cache: 'no-store'
    }).then(function (res) { return res.ok ? res.json() : []; })
      .then(function (rows) {
        const d = rows && rows[0] && rows[0].data;
        return d && Array.isArray(d.products) && d.products.length ? d : null;
      })
      .catch(function () { return null; });
  };

  V.cloud.login = function (password) {
    return fetch(SUPABASE_URL + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: anonHeaders(),
      body: JSON.stringify({ email: OWNER_EMAIL, password: password })
    }).then(function (res) { return res.json(); })
      .then(function (j) {
        if (!j.access_token) throw new Error('كلمة المرور غير صحيحة.');
        saveSession(j);
        startOwnerSync();
        return true;
      });
  };

  function accessToken() {
    const s = readSession();
    if (!s) return Promise.resolve(null);
    if (s.exp - 60000 > Date.now()) return Promise.resolve(s.access);
    return fetch(SUPABASE_URL + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      headers: anonHeaders(),
      body: JSON.stringify({ refresh_token: s.refresh })
    }).then(function (res) { return res.json(); })
      .then(function (j) {
        if (!j.access_token) { clearSession(); return null; }
        saveSession(j);
        return j.access_token;
      })
      .catch(function () { return null; });
  }

  V.cloud.publish = function () {
    const settings = {};
    PUB_SETTINGS.forEach(function (k) { settings[k] = V.state.settings[k]; });
    const payload = {
      version: 2,
      updatedAt: new Date().toISOString(),
      products: V.state.products,
      settings: settings
    };
    return accessToken().then(function (token) {
      if (!token) {
        V.toast('التعديل محفوظ على هذا الجهاز فقط. سجّلي دخول الحساب من هنا لنشره لكل الزوار.', 'info');
        return false;
      }
      return fetch(SUPABASE_URL + '/rest/v1/store_data?id=eq.catalog', {
        method: 'PATCH',
        headers: Object.assign({ Prefer: 'return=minimal' }, authHeaders(token)),
        body: JSON.stringify({ data: payload, updated_at: payload.updatedAt })
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        try { localStorage.setItem('verda_catalog_ts', payload.updatedAt); } catch (e) {}
        V.toast('تم نشر التعديل لكل الزوار ✓', 'success');
        return true;
      }).catch(function (err) {
        V.toast('تعذّر النشر على الرابط: ' + err.message, 'error');
        return false;
      });
    });
  };

  V.cloud.uploadImage = function (dataUrl) {
    return accessToken().then(function (token) {
      if (!token || !/^data:image\//.test(dataUrl)) return null;
      return fetch(dataUrl).then(function (r) { return r.blob(); }).then(function (blob) {
        const name = 'p-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.jpg';
        return fetch(SUPABASE_URL + '/storage/v1/object/product-images/' + name, {
          method: 'POST',
          headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + token, 'Content-Type': 'image/jpeg' },
          body: blob
        }).then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return SUPABASE_URL + '/storage/v1/object/public/product-images/' + name;
        });
      });
    }).catch(function () { return null; });
  };

  V.cloud.notifyNewProduct = function (p, photoUrl) {
    return accessToken().then(function (token) {
      if (!token) return false;
      return fetch(SUPABASE_URL + '/functions/v1/notify-product', {
        method: 'POST',
        headers: authHeaders(token),
        body: JSON.stringify({
          name: p.name,
          url: V.assetUrl('') + '#/product/' + p.id,
          image: /^https:/.test(photoUrl || '') ? photoUrl : ''
        })
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        V.toast('تم إرسال إشعار القطعة الجديدة للزبونات ✓', 'success');
        return true;
      }).catch(function () {
        V.toast('تعذّر إرسال إشعار القطعة الجديدة.', 'error');
        return false;
      });
    });
  };

  V.cloud.submitOrder = function (order) {
    return fetch(SUPABASE_URL + '/rest/v1/orders', {
      method: 'POST',
      headers: Object.assign({ Prefer: 'return=minimal' }, anonHeaders()),
      body: JSON.stringify({ id: order.id, data: order })
    }).then(function (res) { return res.ok; }).catch(function () { return false; });
  };

  V.cloud.pushOrder = function (order) {
    return accessToken().then(function (token) {
      if (!token) return false;
      return fetch(SUPABASE_URL + '/rest/v1/orders?id=eq.' + encodeURIComponent(order.id), {
        method: 'PATCH',
        headers: Object.assign({ Prefer: 'return=minimal' }, authHeaders(token)),
        body: JSON.stringify({ data: order })
      }).then(function (res) { return res.ok; }).catch(function () { return false; });
    });
  };

  V.save.costs = function () {
    try { localStorage.setItem(COSTS_KEY, JSON.stringify(V.state.costs)); } catch (e) {}
  };

  V.cloud.loadCosts = function () {
    return accessToken().then(function (token) {
      if (!token) return null;
      return fetch(SUPABASE_URL + '/rest/v1/owner_data?id=eq.costs&select=data', { headers: authHeaders(token) })
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (rows) {
          if (rows && rows[0] && rows[0].data) {
            V.state.costs = Object.assign({}, V.state.costs, rows[0].data);
            V.save.costs();
          }
          return V.state.costs;
        })
        .catch(function () { return null; });
    });
  };

  V.cloud.saveCosts = function () {
    return accessToken().then(function (token) {
      if (!token) return false;
      return fetch(SUPABASE_URL + '/rest/v1/owner_data?id=eq.costs', {
        method: 'PATCH',
        headers: Object.assign({ Prefer: 'return=minimal' }, authHeaders(token)),
        body: JSON.stringify({ data: V.state.costs })
      }).then(function (res) { return res.ok; }).catch(function () { return false; });
    });
  };

  function notifyNewOrder(o) {
    V.state.notifications.unshift({
      id: 'nord_' + o.id,
      title: 'طلب جديد ' + o.id,
      body: (o.customer && o.customer.name ? o.customer.name : 'زبونة') + ' — ' + V.money(o.total),
      link: V.waUrl(V.buildOrderMessage(o)),
      icon: 'bag',
      read: false,
      time: Date.now()
    });
    V.save.notifications();
    V.toast('وصل طلب جديد ' + o.id, 'success');
    V.syncChrome();
  }

  V.cloud.syncOrders = function () {
    return accessToken().then(function (token) {
      if (!token) return 0;
      return fetch(SUPABASE_URL + '/rest/v1/orders?select=id,data&order=created_at.desc&limit=500', { headers: authHeaders(token) })
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (rows) {
          if (!Array.isArray(rows)) return 0;
          const firstSync = !localStorage.getItem(SYNCED_KEY);
          const added = [];
          rows.forEach(function (r) {
            if (!r || !r.data) return;
            const idx = V.state.orders.findIndex(function (o) { return o.id === r.id; });
            if (idx >= 0) V.state.orders[idx] = r.data;
            else { V.state.orders.push(r.data); added.push(r.data); }
          });
          V.state.orders.sort(function (a, b) { return String(b.createdAt).localeCompare(String(a.createdAt)); });
          V.save.orders();
          try { localStorage.setItem(SYNCED_KEY, '1'); } catch (e) {}
          if (!firstSync) added.forEach(notifyNewOrder);
          if (added.length && V.parseRoute && V.parseRoute().name === 'admin') V.rerender({ keepScroll: true });
          return added.length;
        })
        .catch(function () { return 0; });
    });
  };

  function startOwnerSync() {
    if (!V.cloud.hasSession()) return;
    V.cloud.loadCosts();
    V.cloud.syncOrders();
    if (!pollTimer) pollTimer = setInterval(V.cloud.syncOrders, 60000);
  }

  V.cloud.openLoginModal = function () {
    V.openModal(
      '<div class="modal-pad">' +
        '<div class="confirm-ico">' + V.icon('lock') + '</div>' +
        '<h3 class="modal-title" style="text-align:center">تفعيل النشر لكل الزوار</h3>' +
        '<p class="muted-text" style="text-align:center">أدخلي كلمة مرور حساب المالكة مرة واحدة على هذا الجهاز، وبعدها تُنشر التعديلات تلقائياً.</p>' +
        '<form id="admin-cloud-login-form" autocomplete="off">' +
          '<label class="field"><span>كلمة مرور الحساب</span><input type="password" id="admin-cloud-pw" class="input" autocomplete="current-password" required data-autofocus="1"></label>' +
          '<button type="submit" class="btn btn-primary btn-lg btn-block">تفعيل</button>' +
        '</form>' +
      '</div>',
      { label: 'تفعيل النشر' }
    );
  };

  const origSaveProducts = V.save.products;
  const origSaveSettings = V.save.settings;
  let dirty = false;
  V.save.products = function (quiet) { dirty = true; return origSaveProducts(quiet); };
  V.save.settings = function () { dirty = true; return origSaveSettings(); };

  const origHandle = V.admin.handle;
  V.admin.handle = function (type, e) {
    const target = e && e.target;
    if (type === 'submit' && target && target.id === 'admin-cloud-login-form') {
      e.preventDefault();
      const inp = document.getElementById('admin-cloud-pw');
      const pw = String(inp ? inp.value : '');
      V.cloud.login(pw).then(function () {
        V.closeModal();
        V.toast('تم تفعيل النشر لكل الزوار ✓', 'success');
      }).catch(function (err) {
        V.toast(err.message || 'تعذّر تسجيل الدخول.', 'error');
        if (inp) { inp.value = ''; inp.focus(); }
      });
      return;
    }
    if (type === 'change' && target && target.matches && target.matches('[data-admin-order-status]')) {
      const oid = target.getAttribute('data-admin-order-status');
      origHandle(type, e);
      const o = V.state.orders.find(function (x) { return x.id === oid; });
      if (o) V.cloud.pushOrder(o);
      return;
    }
    origHandle(type, e);
    if (dirty && (type === 'submit' || type === 'change' || type === 'click')) {
      dirty = false;
      V.cloud.publish();
    }
  };

  startOwnerSync();
})();
