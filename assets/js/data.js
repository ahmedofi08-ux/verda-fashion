/* أزياء فيردا — طبقة البيانات والتخزين المحلي */
(function () {
  'use strict';
  const V = (window.Verda = window.Verda || {});

  V.SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'];
  V.SIZE_RANGES = [
    { size: 'XS', min: 0, max: 47, label: 'أقل من 48 كغم' },
    { size: 'S', min: 48, max: 55, label: '48 – 55 كغم' },
    { size: 'M', min: 56, max: 63, label: '56 – 63 كغم' },
    { size: 'L', min: 64, max: 72, label: '64 – 72 كغم' },
    { size: 'XL', min: 73, max: 82, label: '73 – 82 كغم' },
    { size: '2XL', min: 83, max: 95, label: '83 – 95 كغم' },
    { size: '3XL', min: 96, max: 999, label: 'أكثر من 95 كغم' }
  ];

  V.CATEGORIES = [
    { name: 'فساتين', img: 'p_5225265cb5da4054b44e.jpg' },
    { name: 'بلوزات', img: 'p_9a58d5dd8b7e4d36b311.jpg' },
    { name: 'بناطيل', img: 'p11.jpg' },
    { name: 'أطقم', img: 'p14.jpg' },
    { name: 'جاكيتات ومعاطف', img: 'p12.jpg' }
  ];

  V.DEFAULT_WA_TEXT = 'مرحباً أزياء فيردا 🌸، عندي استفسار عن منتجاتكم.';

  const allSizes = V.SIZES.slice();

  V.DEFAULT_PRODUCTS = [
    {
      id: 1,
      name: 'فستان «بنفسج» الملكي',
      category: 'فساتين',
      price: 35000,
      oldPrice: 0,
      img: 'p_5225265cb5da4054b44e.jpg',
      image: '',
      isNew: true,
      views: 187,
      votes: 14,
      sold: 1,
      stock: 20,
      sizes: allSizes.slice(),
      desc: 'فستان سهرة بتصميم ملكي بلون بنفسجي فاخر وقصّة انسيابية تبرز الأناقة في المناسبات والسهرات. تفاصيل ناعمة تمنحكِ حضوراً واثقاً، ويُنسّق بجمال مع إكسسوارات ذهبية بسيطة.',
      care: 'يُنصح بالتنظيف الجاف أو الغسل اليدوي البارد مع تجفيفه بعيداً عن الشمس المباشرة.'
    },
    {
      id: 2,
      name: 'فستان «ساحل» الأزرق',
      category: 'فساتين',
      price: 96000,
      oldPrice: 112000,
      img: 'p_835f71c2032943128d28.jpg',
      image: '',
      isNew: true,
      views: 143,
      votes: 9,
      sold: 1,
      stock: 25,
      sizes: allSizes.slice(),
      desc: 'فستان بلون أزرق هادئ مستوحى من أجواء الساحل، بقصّة مريحة وأنيقة تناسب الإطلالات النهارية والسفر والمناسبات الخفيفة. خامة خفيفة تمنحكِ انسيابية جميلة مع كل حركة.',
      care: 'غسل بارد على حرارة 30°، كيّ خفيف على الوجه الداخلي.'
    },
    {
      id: 3,
      name: 'بلوزة «بلوم» المطرزة',
      category: 'بلوزات',
      price: 49000,
      oldPrice: 59000,
      img: 'p_9a58d5dd8b7e4d36b311.jpg',
      image: '',
      isNew: true,
      views: 99,
      votes: 5,
      sold: 3,
      stock: 30,
      sizes: allSizes.slice(),
      desc: 'بلوزة نسائية بتفاصيل تطريز أنثوية رقيقة، سهلة التنسيق مع البناطيل والتنانير للدوام والجامعة والمناسبات اليومية. قصّة مريحة تضيف لمسة ناعمة لخزانتكِ.',
      care: 'غسل بارد مع الألوان المشابهة، تجفيف على علاقة للحفاظ على التطريز.'
    },
    {
      id: 4,
      name: 'فستان «زهرة الربيع»',
      category: 'فساتين',
      price: 93000,
      oldPrice: 112000,
      img: 'p2.jpg',
      image: '',
      isNew: true,
      views: 122,
      votes: 12,
      sold: 2,
      stock: 18,
      sizes: allSizes.slice(),
      desc: 'فستان مزهر بألوان ربيعية مشرقة وقصّة ناعمة تمنحكِ إطلالة أنثوية متجددة في النزهات والتجمعات العائلية. تفاصيله المنسابة تصلح من الصباح حتى المساء.',
      care: 'غسل لطيف على 30° وتجنّب المبيّض.'
    },
    {
      id: 5,
      name: 'فستان السهرة القرمزي',
      category: 'فساتين',
      price: 147000,
      oldPrice: 182000,
      img: 'p1.jpg',
      image: '',
      isNew: false,
      views: 215,
      votes: 18,
      sold: 2,
      stock: 14,
      sizes: allSizes.slice(),
      desc: 'فستان سهرة قرمزي فاخر بقصّة ساتان انسيابية تخطف الأنظار. القطعة الأكثر تصويتاً في تشكيلة أزياء فيردا — اختيارٌ لا يُضاهى لليالي المميزة والمناسبات الكبيرة.',
      care: 'تنظيف جاف للحفاظ على بريق الساتان ولونه القرمزي العميق.'
    },
    {
      id: 6,
      name: 'فستان «لافندر» المزهر',
      category: 'فساتين',
      price: 100000,
      oldPrice: 117000,
      img: 'p3.jpg',
      image: '',
      isNew: false,
      views: 118,
      votes: 8,
      sold: 1,
      stock: 16,
      sizes: allSizes.slice(),
      desc: 'فستان بدرجات البنفسجي الناعم مع طبعات زهرية أنيقة، خفيف ومريح لإطلالات النهار والمناسبات العائلية. مزيج هادئ من الأنوثة والرقي.',
      care: 'غسل بارد لطيف وتجفيف طبيعي.'
    },
    {
      id: 7,
      name: 'فستان «رمل» الكتاني',
      category: 'فساتين',
      price: 84000,
      oldPrice: 102000,
      img: 'p6.jpg',
      image: '',
      isNew: false,
      views: 104,
      votes: 7,
      sold: 2,
      stock: 22,
      sizes: allSizes.slice(),
      desc: 'فستان بلون بيج رملي هادئ بقصّة واسعة ومريحة، اختياركِ المثالي للإطلالات اليومية العصرية في الأجواء الدافئة. يُنسّق بسهولة مع حقيبة جلدية وصندل مسطّح.',
      care: 'غسل على 30° وكيّ متوسط الحرارة.'
    },
    {
      id: 8,
      name: 'فستان صيفي وردي',
      category: 'فساتين',
      price: 89000,
      oldPrice: 109000,
      img: 'p4.jpg',
      image: '',
      isNew: false,
      views: 136,
      votes: 6,
      sold: 2,
      stock: 20,
      sizes: allSizes.slice(),
      desc: 'فستان صيفي بدرجة وردية ناعمة وقصّة منسابة تمنحكِ خفة وأنوثة في الأيام المشمسة والنزهات الصيفية. لون وردي مشرق يليق بكل درجات البشرة.',
      care: 'غسل لطيف بعيداً عن الملابس الداكنة.'
    },
    {
      id: 9,
      name: 'بنطلون «لمسة» البيج',
      category: 'بناطيل',
      price: 65000,
      oldPrice: 79000,
      img: 'p11.jpg',
      image: '',
      isNew: false,
      views: 88,
      votes: 4,
      sold: 2,
      stock: 24,
      sizes: allSizes.slice(),
      desc: 'بنطلون نسائي بقصّة واسعة ومريحة بلون بيج محايد يتناسق بسهولة مع البلوزات والقمصان والجاكيتات. خيار عملي وأنيق للدوام والخروج اليومي.',
      care: 'غسل على 30° وكيّ على الوجه الداخلي.'
    },
    {
      id: 10,
      name: 'ترنش «كاروه» البيج',
      category: 'جاكيتات ومعاطف',
      price: 138000,
      oldPrice: 163000,
      img: 'p12.jpg',
      image: '',
      isNew: false,
      views: 76,
      votes: 3,
      sold: 1,
      stock: 12,
      sizes: allSizes.slice(),
      desc: 'معطف ترنش كلاسيكي بلون بيج عسلي أنيق مع حزام خصر يبرز القوام. قطعة أساسية في خزانة كل أنيقة تضيف لمسة فخامة فورية لأي إطلالة.',
      care: 'يُنصح بالتنظيف الجاف للحفاظ على قصّة المعطف.'
    },
    {
      id: 11,
      name: 'طقم «ياسمين» المزهر',
      category: 'أطقم',
      price: 105000,
      oldPrice: 123000,
      img: 'p14.jpg',
      image: '',
      isNew: false,
      views: 93,
      votes: 11,
      sold: 2,
      stock: 15,
      sizes: allSizes.slice(),
      desc: 'طقم من قطعتين بنقشة زهرية متناسقة يمنحكِ إطلالة جاهزة ومريحة دون عناء التنسيق. يمكن ارتداء القطعتين معاً أو تنسيق كل قطعة على حدة.',
      care: 'غسل لطيف بارد على حرارة 30°.'
    },
    {
      id: 12,
      name: 'جاكيت «أناقة» الكلاسيكي',
      category: 'جاكيتات ومعاطف',
      price: 112000,
      oldPrice: 133000,
      img: 'p13.jpg',
      image: '',
      isNew: false,
      views: 64,
      votes: 2,
      sold: 1,
      stock: 14,
      sizes: allSizes.slice(),
      desc: 'جاكيت نسائي بقصّة مرتبة وتفاصيل كلاسيكية، مثالي للدوام والمناسبات الرسمية وإطلالات المساء. لون محايد يليق بجميع القطع في خزانتكِ.',
      care: 'تهوية بعد كل استخدام وتنظيف جاف عند الحاجة.'
    }
  ];

  V.DEFAULT_SETTINGS = {
    storeName: 'أزياء فيردا',
    tagline: 'لأناقتكِ حكاية',
    whatsapp: '9647800055513',
    currency: 'د.ع',
    deliveryFee: 5000,
    freeShippingOver: 100000,
    freeShippingEnabled: true,
    couponCode: 'FIRDA20',
    couponPercent: 20,
    announcement: '✦ مفاجأة اليوم: خصم 20% بكود FIRDA20 — توصيل لجميع المدن خلال 2–5 أيام',
    showAnnouncement: true,
    adminPin: '19951995'
  };

  V.DEFAULT_NOTIFICATIONS = [
    { id: 'n1', title: 'مفاجأة اليوم وصلت! 🎁', body: 'دلّلي نفسكِ بخصم 20% على طلبكِ بكود FIRDA20. الكود صالح اليوم ويُطبَّق مباشرة في السلة.', link: '#/surprise', icon: 'gift', read: false, time: Date.now() - 1000 * 60 * 8 },
    { id: 'n2', title: 'وصل حديثاً: فستان «بنفسج» الملكي', body: 'انضمت قطعة ملكية جديدة إلى تشكيلة الفساتين — اكتشفيها قبل نفاد المقاسات.', link: '#/product/1', icon: 'sparkles', read: false, time: Date.now() - 1000 * 60 * 55 },
    { id: 'n3', title: 'مسابقة الأجمل بدأت ♥', body: 'صوّتي لأجمل قطعة في المتجر وتابعي ترتيب القطع المفضلة لدى الزبونات مباشرة.', link: '#/vote', icon: 'heart', read: false, time: Date.now() - 1000 * 60 * 60 * 3 },
    { id: 'n4', title: 'الأكثر إعجاباً بخصم خاص', body: 'فستان السهرة القرمزي — الحائز على أعلى الأصوات — متوفر الآن بخصم 19%.', link: '#/product/5', icon: 'tag', read: false, time: Date.now() - 1000 * 60 * 60 * 7 },
    { id: 'n5', title: 'أهلاً بكِ في أزياء فيردا 🌸', body: 'اكتشفي ميزة اقتراح المقاس من الوزن، واستمتعي بالتوصيل لباب منزلكِ خلال 2–5 أيام عمل.', link: '#/shop', icon: 'bell', read: false, time: Date.now() - 1000 * 60 * 60 * 12 }
  ];

  V.ORDER_STATUS = {
    new: { label: 'جديد', step: 1 },
    processing: { label: 'قيد التجهيز', step: 2 },
    shipping: { label: 'قيد التوصيل', step: 3 },
    delivered: { label: 'تم التسليم', step: 4 },
    cancelled: { label: 'ملغي', step: 0 }
  };

  const KEYS = {
    products: 'verda_products_v2',
    settings: 'verda_settings_v2',
    cart: 'verda_cart_v1',
    favorites: 'verda_favs_v1',
    voted: 'verda_voted_v1',
    orders: 'verda_orders_v1',
    profile: 'verda_profile_v1',
    notifications: 'verda_notifs_v1',
    coupon: 'verda_coupon_v1'
  };
  V.KEYS = KEYS;

  function clone(v) { return JSON.parse(JSON.stringify(v)); }

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return clone(fallback);
      return JSON.parse(raw);
    } catch (e) {
      return clone(fallback);
    }
  }

  function writeJSON(key, value, quiet) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      if (!quiet && V.toast) {
        V.toast('تعذّر الحفظ في المتصفح بسبب امتلاء المساحة. قلّلي حجم الصور المرفوعة أو صدّري نسخة احتياطية.', 'error');
      }
      return false;
    }
  }
  V.readJSON = readJSON;
  V.writeJSON = writeJSON;

  V.state = {
    products: [],
    settings: {},
    cart: [],
    favorites: [],
    voted: [],
    orders: [],
    profile: {},
    notifications: [],
    coupon: ''
  };

  V.loadState = function () {
    const s = V.state;
    const storedProducts = readJSON(KEYS.products, null);
    s.products = Array.isArray(storedProducts) && storedProducts.length ? storedProducts : clone(V.DEFAULT_PRODUCTS);
    s.settings = Object.assign({}, V.DEFAULT_SETTINGS, readJSON(KEYS.settings, {}));
    const storedCart = readJSON(KEYS.cart, []);
    s.cart = (Array.isArray(storedCart) ? storedCart : []).filter(function (it) {
      return it && s.products.some(function (p) { return p.id === Number(it.productId); }) && Number(it.qty) > 0;
    });
    s.favorites = (readJSON(KEYS.favorites, []) || []).map(Number).filter(function (id) {
      return s.products.some(function (p) { return p.id === id; });
    });
    s.voted = (readJSON(KEYS.voted, []) || []).map(Number);
    s.orders = readJSON(KEYS.orders, []) || [];
    s.profile = Object.assign({ name: '', phone: '', city: '', address: '', weight: '', height: '', size: '' }, readJSON(KEYS.profile, {}));
    const storedNotifs = readJSON(KEYS.notifications, null);
    s.notifications = Array.isArray(storedNotifs) ? storedNotifs : clone(V.DEFAULT_NOTIFICATIONS);
    s.coupon = readJSON(KEYS.coupon, '') || '';
  };

  V.save = {
    products: function (quiet) { return writeJSON(KEYS.products, V.state.products, quiet); },
    settings: function () { return writeJSON(KEYS.settings, V.state.settings); },
    cart: function () { return writeJSON(KEYS.cart, V.state.cart); },
    favorites: function () { return writeJSON(KEYS.favorites, V.state.favorites); },
    voted: function () { return writeJSON(KEYS.voted, V.state.voted); },
    orders: function () { return writeJSON(KEYS.orders, V.state.orders); },
    profile: function () { return writeJSON(KEYS.profile, V.state.profile); },
    notifications: function () { return writeJSON(KEYS.notifications, V.state.notifications); },
    coupon: function () { return writeJSON(KEYS.coupon, V.state.coupon); }
  };

  V.getProduct = function (id) {
    return V.state.products.find(function (p) { return p.id === Number(id); }) || null;
  };

  V.getCategoriesWithCount = function () {
    return V.CATEGORIES.map(function (c) {
      return {
        name: c.name,
        img: c.img,
        count: V.state.products.filter(function (p) { return p.category === c.name; }).length
      };
    }).filter(function (c) { return c.count > 0 || V.CATEGORIES.some(function (orig) { return orig.name === c.name; }); });
  };

  V.allCategoryNames = function () {
    const set = V.CATEGORIES.map(function (c) { return c.name; });
    V.state.products.forEach(function (p) {
      if (p.category && !set.includes(p.category)) set.push(p.category);
    });
    return set;
  };

  V.suggestSize = function (weightKg, heightCm) {
    const w = parseFloat(weightKg);
    if (!w || w < 25 || w > 250) return null;
    const r = V.SIZE_RANGES.find(function (x) { return w >= x.min && w <= x.max; }) || V.SIZE_RANGES[V.SIZE_RANGES.length - 1];
    let size = r.size;
    const h = parseFloat(heightCm);
    // الطول الكبير مع وزن قريب من الحد الأعلى للمقاس قد يحتاج مقاساً أريح
    if (h && h >= 175) {
      const next = V.SIZES[V.SIZES.indexOf(size) + 1];
      if (next && w >= r.min + (r.max - r.min) * 0.65) size = next;
    }
    return size;
  };

  V.addToCart = function (productId, size, qty) {
    const p = V.getProduct(productId);
    if (!p) return false;
    const sizes = Array.isArray(p.sizes) && p.sizes.length ? p.sizes : V.SIZES;
    const chosenSize = size && sizes.includes(size) ? size : (V.state.profile.size && sizes.includes(V.state.profile.size) ? V.state.profile.size : (sizes.includes('M') ? 'M' : sizes[0]));
    let q = parseInt(qty, 10);
    if (!q || q < 1) q = 1;
    q = Math.min(q, 99);
    const existing = V.state.cart.find(function (it) { return it.productId === p.id && it.size === chosenSize; });
    if (existing) existing.qty = Math.min(99, existing.qty + q);
    else V.state.cart.push({ productId: p.id, size: chosenSize, qty: q });
    V.save.cart();
    if (V.syncChrome) V.syncChrome();
    if (V.toast) V.toast('أُضيفت «' + p.name + '» إلى السلة', 'success');
    return true;
  };

  V.setCartQty = function (productId, size, qty) {
    const it = V.state.cart.find(function (x) { return x.productId === Number(productId) && x.size === size; });
    if (!it) return;
    const q = parseInt(qty, 10);
    if (!q || q < 1) {
      V.state.cart = V.state.cart.filter(function (x) { return !(x.productId === Number(productId) && x.size === size); });
    } else {
      it.qty = Math.min(99, q);
    }
    V.save.cart();
    if (V.syncChrome) V.syncChrome();
  };

  V.removeFromCart = function (productId, size) {
    V.state.cart = V.state.cart.filter(function (x) { return !(x.productId === Number(productId) && x.size === size); });
    V.save.cart();
    if (V.syncChrome) V.syncChrome();
  };

  V.clearCart = function () {
    V.state.cart = [];
    V.state.coupon = '';
    V.save.cart();
    V.save.coupon();
    if (V.syncChrome) V.syncChrome();
  };

  V.applyCoupon = function (code) {
    const cleaned = String(code || '').trim().toUpperCase();
    const valid = String(V.state.settings.couponCode || 'FIRDA20').trim().toUpperCase();
    if (!cleaned) return { ok: false, msg: 'أدخلي كود الخصم أولاً.' };
    if (cleaned !== valid) return { ok: false, msg: 'كود الخصم غير صحيح. جرّبي كود مفاجأة اليوم: ' + valid };
    V.state.coupon = valid;
    V.save.coupon();
    return { ok: true, msg: 'تم تفعيل كوبون الخصم ' + valid + ' بنجاح 🎉' };
  };

  V.removeCoupon = function () {
    V.state.coupon = '';
    V.save.coupon();
  };

  V.cartDetailed = function () {
    const items = [];
    let count = 0;
    V.state.cart.forEach(function (it) {
      const p = V.getProduct(it.productId);
      if (!p) return;
      const qty = Math.max(1, Number(it.qty) || 1);
      items.push({ product: p, size: it.size, qty: qty, lineTotal: Number(p.price) * qty });
      count += qty;
    });
    const subtotal = items.reduce(function (s, x) { return s + x.lineTotal; }, 0);
    const s = V.state.settings;
    const couponValid = V.state.coupon && String(V.state.coupon).toUpperCase() === String(s.couponCode || '').toUpperCase();
    const pct = couponValid ? Math.min(90, Math.max(0, Number(s.couponPercent) || 0)) : 0;
    const discount = couponValid ? Math.round(subtotal * (pct / 100)) : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const freeOver = Number(s.freeShippingOver) || 0;
    const baseFee = Math.max(0, Number(s.deliveryFee) || 0);
    const freeOn = s.freeShippingEnabled !== false;
    const shipping = count === 0 ? 0 : (freeOn && freeOver > 0 && afterDiscount >= freeOver ? 0 : baseFee);
    return {
      items: items,
      count: count,
      subtotal: subtotal,
      coupon: couponValid ? V.state.coupon : '',
      couponPercent: pct,
      discount: discount,
      shipping: shipping,
      freeOver: freeOver,
      total: afterDiscount + shipping
    };
  };

  V.toggleFav = function (id) {
    id = Number(id);
    const idx = V.state.favorites.indexOf(id);
    let added = false;
    if (idx >= 0) V.state.favorites.splice(idx, 1);
    else { V.state.favorites.push(id); added = true; }
    V.save.favorites();
    return added;
  };

  V.toggleVote = function (id) {
    id = Number(id);
    const p = V.getProduct(id);
    if (!p) return { voted: false, votes: 0 };
    const idx = V.state.voted.indexOf(id);
    let voted = false;
    if (idx >= 0) {
      V.state.voted.splice(idx, 1);
      p.votes = Math.max(0, (Number(p.votes) || 0) - 1);
    } else {
      V.state.voted.push(id);
      p.votes = (Number(p.votes) || 0) + 1;
      voted = true;
    }
    V.save.voted();
    V.save.products(true);
    return { voted: voted, votes: p.votes };
  };

  V.trackView = function (id) {
    try {
      const key = 'verda_viewed_session';
      const list = JSON.parse(sessionStorage.getItem(key) || '[]');
      if (list.includes(Number(id))) return;
      list.push(Number(id));
      sessionStorage.setItem(key, JSON.stringify(list));
    } catch (e) { /* ignore */ }
    const p = V.getProduct(id);
    if (p) {
      p.views = (Number(p.views) || 0) + 1;
      V.save.products(true);
    }
  };

  V.createOrder = function (customer, paymentMethod, notes) {
    const d = V.cartDetailed();
    if (!d.items.length) return null;
    let id;
    do {
      id = 'VRD-' + String(Math.floor(100000 + Math.random() * 900000));
    } while (V.state.orders.some(function (o) { return o.id === id; }));

    const order = {
      id: id,
      createdAt: new Date().toISOString(),
      items: d.items.map(function (x) {
        return { productId: x.product.id, name: x.product.name, img: x.product.img, image: x.product.image || '', price: Number(x.product.price), size: x.size, qty: x.qty };
      }),
      subtotal: d.subtotal,
      coupon: d.coupon,
      discount: d.discount,
      shipping: d.shipping,
      total: d.total,
      customer: {
        name: String(customer.name || '').trim(),
        phone: String(customer.phone || '').trim(),
        city: String(customer.city || '').trim(),
        address: String(customer.address || '').trim(),
        location: String(customer.location || '').trim(),
        delivery: String(customer.delivery || 'توصيل للمنزل'),
        extras: String(customer.extras || '')
      },
      payment: paymentMethod === 'card' ? 'card' : 'cod',
      notes: String(notes || '').trim(),
      status: 'new'
    };

    V.state.orders.unshift(order);
    d.items.forEach(function (x) {
      const p = V.getProduct(x.product.id);
      if (p) {
        p.sold = (Number(p.sold) || 0) + x.qty;
        if (typeof p.stock === 'number' && p.stock > 0) p.stock = Math.max(0, p.stock - x.qty);
      }
    });

    // إضافة إشعار جديد للزبونة حول طلبها
    V.state.notifications.unshift({
      id: 'no_' + Date.now(),
      title: 'تم استلام طلبكِ بنجاح ✦',
      body: 'رقم طلبكِ ' + order.id + ' — تابعي حالته من صفحة حسابي، وأرسليه عبر واتساب لتأكيد التجهيز.',
      link: '#/account?tab=orders',
      icon: 'bag',
      read: false,
      time: Date.now()
    });
    V.save.notifications();
    V.save.orders();
    V.save.products(true);

    V.state.profile.name = order.customer.name;
    V.state.profile.phone = order.customer.phone;
    V.state.profile.city = order.customer.city;
    V.state.profile.address = order.customer.address;
    V.save.profile();

    V.clearCart();
    try { sessionStorage.setItem('verda_last_order', order.id); } catch (e) { /* ignore */ }
    return order;
  };

  V.buildOrderMessage = function (order) {
    const cur = V.state.settings.currency;
    const fmt = function (n) { return Number(n).toLocaleString('en-US') + ' ' + cur; };
    const lines = [];
    lines.push('مرحباً أزياء فيردا 🌸');
    lines.push('طلب جديد برقم: ' + order.id);
    lines.push('────────────────');
    order.items.forEach(function (it, i) {
      lines.push((i + 1) + '. ' + it.name + ' — المقاس: ' + it.size + ' × ' + it.qty + ' = ' + fmt(it.price * it.qty));
      const p = V.getProduct(it.productId);
      if (!p) return;
      const photo = V.productImgSrc(p);
      if (/^https?:/i.test(photo)) lines.push('   صورة: ' + photo);
      lines.push('   صفحة القطعة: ' + V.assetUrl('') + '#/product/' + p.id);
    });
    lines.push('────────────────');
    lines.push('المجموع الفرعي: ' + fmt(order.subtotal));
    if (order.discount > 0) lines.push('الخصم (' + order.coupon + '): -' + fmt(order.discount));
    lines.push('رسوم التوصيل: ' + (order.shipping === 0 ? 'مجاني' : fmt(order.shipping)));
    lines.push('الإجمالي النهائي: ' + fmt(order.total));
    lines.push('');
    lines.push('الاسم: ' + order.customer.name);
    lines.push('الهاتف: ' + order.customer.phone);
    lines.push('المدينة: ' + order.customer.city);
    lines.push('العنوان: ' + order.customer.address);
    if (order.customer.location) lines.push('الموقع على الخريطة: https://maps.google.com/?q=' + order.customer.location);
    lines.push('طريقة الاستلام: ' + (order.customer.delivery || 'توصيل للمنزل'));
    if (order.customer.extras) lines.push('خيارات إضافية: ' + order.customer.extras);
    lines.push('طريقة الدفع: ' + (order.payment === 'card' ? 'بطاقة (وضع تجريبي — أرجو إرسال رابط الدفع للتأكيد)' : 'الدفع عند الاستلام'));
    if (order.notes) lines.push('ملاحظات: ' + order.notes);
    return lines.join('\n');
  };

  V.exportAll = function () {
    return {
      app: 'verda-store',
      version: 1,
      exportedAt: new Date().toISOString(),
      products: V.state.products,
      settings: V.state.settings,
      orders: V.state.orders,
      notifications: V.state.notifications
    };
  };

  V.importAll = function (obj) {
    if (!obj || typeof obj !== 'object' || !Array.isArray(obj.products)) {
      throw new Error('ملف غير صالح — يجب أن يحتوي على قائمة المنتجات.');
    }
    V.state.products = obj.products.map(function (p, i) {
      const base = {
        id: Number(p.id) || (i + 1),
        name: String(p.name || 'قطعة بدون اسم'),
        category: String(p.category || 'فساتين'),
        price: Number(p.price) || 0,
        oldPrice: Number(p.oldPrice) || 0,
        img: String(p.img || ''),
        image: String(p.image || ''),
        isNew: Boolean(p.isNew),
        views: Number(p.views) || 0,
        votes: Number(p.votes) || 0,
        sold: Number(p.sold) || 0,
        stock: p.stock === '' || p.stock == null ? 99 : Math.max(0, Number(p.stock)),
        sizes: Array.isArray(p.sizes) && p.sizes.length ? p.sizes : V.SIZES.slice(),
        desc: String(p.desc || ''),
        care: String(p.care || '')
      };
      return base;
    });
    if (obj.settings && typeof obj.settings === 'object') {
      V.state.settings = Object.assign({}, V.DEFAULT_SETTINGS, obj.settings);
      V.save.settings();
    }
    if (Array.isArray(obj.orders)) { V.state.orders = obj.orders; V.save.orders(); }
    V.save.products();
    V.loadState();
  };

  V.resetToDefaults = function () {
    Object.keys(KEYS).forEach(function (k) {
      try { localStorage.removeItem(KEYS[k]); } catch (e) { /* ignore */ }
    });
    V.loadState();
    V.save.products(true);
  };

  V.loadState();
})();
