const STORE_KEYS = {
  MENU: 'ba_anh_tai_menu',
  CART: 'ba_anh_tai_cart',
  ORDERS: 'ba_anh_tai_orders',
  REQUESTS: 'ba_anh_tai_requests',
  REVIEWS: 'ba_anh_tai_reviews',
  TABLE: 'ba_anh_tai_table'
};

const FALLBACK_MENU = [
  {
    "id": 1,
    "name": "Ốc mít luộc",
    "category": "CÁC MÓN ỐC",
    "price": 50000,
    "available": true,
    "img": "images/foods/ocmitluoc.jpg"
  },
  {
    "id": 2,
    "name": "Ốc mít xào sả ớt",
    "category": "CÁC MÓN ỐC",
    "price": 60000,
    "available": true,
    "img": "images/foods/ocmitxaoxaot.jpg"
  },
  {
    "id": 3,
    "name": "Ốc len xào dừa",
    "category": "CÁC MÓN ỐC",
    "price": 75000,
    "available": true,
    "img": "images/foods/oclenxaodua.jpg"
  },
  {
    "id": 4,
    "name": "Ốc móng tay xào rau muống",
    "category": "CÁC MÓN ỐC",
    "price": 70000,
    "available": true,
    "img": "images/foods/ocmongtayxaoraumuong.jpg"
  },
  {
    "id": 5,
    "name": "Ốc móng tay xào bơ tỏi",
    "category": "CÁC MÓN ỐC",
    "price": 75000,
    "available": true,
    "img": "images/foods/ocmongtayxaobotoi.jpg"
  },
  {
    "id": 6,
    "name": "Ốc cà na rang muối",
    "category": "CÁC MÓN ỐC",
    "price": 70000,
    "available": true,
    "img": "images/foods/occanarangmuoi.jpg"
  },
  {
    "id": 7,
    "name": "Ốc nhồi hấp sả",
    "category": "CÁC MÓN ỐC",
    "price": 65000,
    "available": true,
    "img": "images/foods/ocnhoihapxa.jpg"
  },
  {
    "id": 8,
    "name": "Ốc bươu xào sả ớt",
    "category": "CÁC MÓN ỐC",
    "price": 60000,
    "available": true,
    "img": "images/foods/ocbuouxaoxaot.jpg"
  },
  {
    "id": 9,
    "name": "Ốc mỡ xào me",
    "category": "CÁC MÓN ỐC",
    "price": 75000,
    "available": true,
    "img": "images/foods/ocmoxaome.jpg"
  },
  {
    "id": 10,
    "name": "Ốc đá luộc",
    "category": "CÁC MÓN ỐC",
    "price": 55000,
    "available": true,
    "img": "images/foods/ocdaluoc.jpg"
  },
  {
    "id": 11,
    "name": "Ngao hấp sả",
    "category": "NGAO, SÒ, HẾN",
    "price": 45000,
    "available": true,
    "img": "images/foods/ngaohapxa.jpg"
  },
  {
    "id": 12,
    "name": "Ngao xào bơ tỏi",
    "category": "NGAO, SÒ, HẾN",
    "price": 55000,
    "available": true,
    "img": "images/foods/ngaoxaobotoi.jpg"
  },
  {
    "id": 13,
    "name": "Ngao xào sả ớt",
    "category": "NGAO, SÒ, HẾN",
    "price": 50000,
    "available": true,
    "img": "images/foods/ngaoxaoxaot.jpg"
  },
  {
    "id": 14,
    "name": "Sò huyết rang me",
    "category": "NGAO, SÒ, HẾN",
    "price": 80000,
    "available": true,
    "img": "images/foods/sohuyetrangme.jpg"
  },
  {
    "id": 15,
    "name": "Sò lông nướng mỡ hành",
    "category": "NGAO, SÒ, HẾN",
    "price": 75000,
    "available": true,
    "img": "images/foods/solongnuongmohanh.jpg"
  },
  {
    "id": 16,
    "name": "Hến xúc bánh đa",
    "category": "NGAO, SÒ, HẾN",
    "price": 50000,
    "available": true,
    "img": "images/foods/henxucbanhda.jpg"
  },
  {
    "id": 17,
    "name": "Khoai tây chiên",
    "category": "ĐỒ ĂN VẶT",
    "price": 30000,
    "available": true,
    "img": "images/foods/khoaitaychien.jpg"
  },
  {
    "id": 18,
    "name": "Ngô chiên",
    "category": "ĐỒ ĂN VẶT",
    "price": 30000,
    "available": true,
    "img": "images/foods/ngochien.jpg"
  },
  {
    "id": 19,
    "name": "Nem chua rán",
    "category": "ĐỒ ĂN VẶT",
    "price": 45000,
    "available": true,
    "img": "images/foods/nemchuaran.jpg"
  },
  {
    "id": 20,
    "name": "Chân gà sả tắc",
    "category": "ĐỒ ĂN VẶT",
    "price": 60000,
    "available": true,
    "img": "images/foods/changaxatac.jpg"
  },
  {
    "id": 21,
    "name": "Chân gà nướng",
    "category": "ĐỒ ĂN VẶT",
    "price": 65000,
    "available": true,
    "img": "images/foods/changanuong.jpg"
  },
  {
    "id": 22,
    "name": "Cánh gà chiên nước mắm",
    "category": "ĐỒ ĂN VẶT",
    "price": 75000,
    "available": true,
    "img": "images/foods/canhgachienmam.jpg"
  },
  {
    "id": 23,
    "name": "Đậu phụ chiên",
    "category": "ĐỒ ĂN VẶT",
    "price": 25000,
    "available": true,
    "img": "images/foods/dautamhanh.jpg"
  },
  {
    "id": 24,
    "name": "Lạc rang",
    "category": "ĐỒ ĂN VẶT",
    "price": 15000,
    "available": true,
    "img": "images/foods/lacrang.jpg"
  },
  {
    "id": 25,
    "name": "Cá viên chiên",
    "category": "ĐỒ ĂN VẶT",
    "price": 35000,
    "available": true,
    "img": "images/foods/cavienchien.jpg"
  },
  {
    "id": 26,
    "name": "Coca-Cola",
    "category": "ĐỒ UỐNG",
    "price": 15000,
    "available": true,
    "img": "images/foods/coca.jpg"
  },
  {
    "id": 27,
    "name": "Pepsi",
    "category": "ĐỒ UỐNG",
    "price": 15000,
    "available": true,
    "img": "images/foods/pepsi.jpg"
  },
  {
    "id": 28,
    "name": "7Up",
    "category": "ĐỒ UỐNG",
    "price": 15000,
    "available": true,
    "img": "images/foods/7up.jpg"
  },
  {
    "id": 29,
    "name": "Sting",
    "category": "ĐỒ UỐNG",
    "price": 15000,
    "available": true,
    "img": "images/foods/sting.jpg"
  },
  {
    "id": 30,
    "name": "Trà đá",
    "category": "ĐỒ UỐNG",
    "price": 5000,
    "available": true,
    "img": "images/foods/trada.jpg"
  },
  {
    "id": 31,
    "name": "Trà chanh",
    "category": "ĐỒ UỐNG",
    "price": 15000,
    "available": true,
    "img": "images/foods/trachanh.jpg"
  },
  {
    "id": 32,
    "name": "Trà tắc",
    "category": "ĐỒ UỐNG",
    "price": 15000,
    "available": true,
    "img": "images/foods/tratac.jpg"
  },
  {
    "id": 33,
    "name": "Nước suối",
    "category": "ĐỒ UỐNG",
    "price": 10000,
    "available": true,
    "img": "images/foods/nuocsuoi.jpg"
  },
  {
    "id": 34,
    "name": "Bia Hà Nội",
    "category": "ĐỒ UỐNG",
    "price": 20000,
    "available": true,
    "img": "images/foods/biahanoi.jpg"
  },
  {
    "id": 35,
    "name": "Bia Tiger",
    "category": "ĐỒ UỐNG",
    "price": 25000,
    "available": true,
    "img": "images/foods/biatiger.jpg"
  }
];

const App = {
  formatVND(amount) {
    return Number(amount || 0).toLocaleString('vi-VN') + ' đ';
  },

  nowString() {
    return new Date().toLocaleString('vi-VN');
  },

  resolveAsset(path, basePath = '..') {
    if (!path) return basePath + '/images/foods/ocmitluoc.jpg';
    const clean = path.replace(/^(\.\.\/|\.\/)/, '');
    return basePath + '/' + clean;
  },

  getCurrentTable() {
    return localStorage.getItem(STORE_KEYS.TABLE) || 'Bàn 01';
  },

  setCurrentTable(tableName) {
    localStorage.setItem(STORE_KEYS.TABLE, tableName);
  },

  async getMenu(basePath = '..') {
    const cached = localStorage.getItem(STORE_KEYS.MENU);
    if (cached) return JSON.parse(cached);

    try {
      const res = await fetch(basePath + '/data/menu.json');
      if (!res.ok) throw new Error('Không đọc được API');
      const data = await res.json();
      localStorage.setItem(STORE_KEYS.MENU, JSON.stringify(data));
      return data;
    } catch (err) {
      localStorage.setItem(STORE_KEYS.MENU, JSON.stringify(FALLBACK_MENU));
      return FALLBACK_MENU;
    }
  },

  saveMenu(list) {
    localStorage.setItem(STORE_KEYS.MENU, JSON.stringify(list));
  },

  async resetMenu(basePath = '..') {
    localStorage.removeItem(STORE_KEYS.MENU);
    return await this.getMenu(basePath);
  },

  getCart() {
    return JSON.parse(localStorage.getItem(STORE_KEYS.CART) || '[]');
  },

  saveCart(cart) {
    localStorage.setItem(STORE_KEYS.CART, JSON.stringify(cart));
    this.updateCartCount();
  },

  addToCart(dish) {
    if (!dish.available) return false;
    const cart = this.getCart();
    const item = cart.find(x => x.id === dish.id);
    if (item) {
      item.qty += 1;
    } else {
      cart.push({ id: dish.id, name: dish.name, price: dish.price, img: dish.img, qty: 1 });
    }
    this.saveCart(cart);
    return true;
  },

  updateCartCount() {
    const count = this.getCart().reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll('.cart-count-badge').forEach(el => {
      el.textContent = count;
    });
  },

  getOrders() {
    return JSON.parse(localStorage.getItem(STORE_KEYS.ORDERS) || '[]');
  },

  saveOrders(orders) {
    localStorage.setItem(STORE_KEYS.ORDERS, JSON.stringify(orders));
  },

  getRequests() {
    return JSON.parse(localStorage.getItem(STORE_KEYS.REQUESTS) || '[]');
  },

  saveRequests(reqs) {
    localStorage.setItem(STORE_KEYS.REQUESTS, JSON.stringify(reqs));
  },

  getReviews() {
    return JSON.parse(localStorage.getItem(STORE_KEYS.REVIEWS) || '[]');
  },

  saveReviews(reviews) {
    localStorage.setItem(STORE_KEYS.REVIEWS, JSON.stringify(reviews));
  },

  renderCustomerNavbar(activePage) {
    const table = this.getCurrentTable();
    const count = this.getCart().reduce((s, i) => s + i.qty, 0);
    const navEl = document.getElementById('app-navbar');
    if (!navEl) return;

    navEl.innerHTML = `
      <nav class="navbar navbar-expand-lg site-navbar sticky-top">
        <div class="container">
          <a class="navbar-brand" href="../index.html">🐚 Ba Anh Tài</a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#custNav">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="custNav">
            <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
              <li class="nav-item"><a class="nav-link ${activePage === 'menu' ? 'active' : ''}" href="menu.html">Thực đơn</a></li>
              <li class="nav-item"><a class="nav-link ${activePage === 'cart' ? 'active' : ''}" href="cart.html">Giỏ hàng & Tính tiền</a></li>
              <li class="nav-item"><a class="nav-link ${activePage === 'status' ? 'active' : ''}" href="order-status.html">Theo dõi món</a></li>
              <li class="nav-item"><a class="nav-link ${activePage === 'service' ? 'active' : ''}" href="service.html">Gọi nhân viên</a></li>
              <li class="nav-item"><a class="nav-link ${activePage === 'contact' ? 'active' : ''}" href="contact.html">Liên hệ</a></li>
            </ul>
            <div class="d-flex align-items-center gap-2">
              <span class="badge text-bg-light border text-dark px-3 py-2">${table}</span>
              <a href="cart.html" class="btn btn-outline-danger btn-sm rounded-pill px-3">
                Giỏ hàng <span class="badge text-bg-danger cart-count-badge">${count}</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
      <a href="service.html" class="btn btn-brand floating-call-btn">🔔 Gọi nhân viên</a>
    `;
    this.renderFooter('..');
  },

  renderAdminNavbar(activePage) {
    const pending = this.getRequests().filter(r => r.status === 'Chưa xử lý').length;
    const navEl = document.getElementById('app-navbar');
    if (!navEl) return;

    navEl.innerHTML = `
      <nav class="navbar navbar-expand-lg site-navbar sticky-top">
        <div class="container">
          <a class="navbar-brand" href="dashboard.html">🛠️ Quản lý - Ba Anh Tài</a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#adminNav">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="adminNav">
            <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
              <li class="nav-item"><a class="nav-link ${activePage === 'dashboard' ? 'active' : ''}" href="dashboard.html">Tổng quan & Bàn</a></li>
              <li class="nav-item"><a class="nav-link ${activePage === 'orders' ? 'active' : ''}" href="orders.html">Đơn hàng & Bill</a></li>
              <li class="nav-item"><a class="nav-link ${activePage === 'menu-manager' ? 'active' : ''}" href="menu-manager.html">Thực đơn & Báo hết</a></li>
              <li class="nav-item"><a class="nav-link ${activePage === 'requests' ? 'active' : ''}" href="requests.html">Gọi phục vụ <span class="badge text-bg-danger">${pending}</span></a></li>
            </ul>
            <div class="d-flex gap-2">
              <a href="../customer/menu.html" class="btn btn-outline-danger btn-sm">Trang khách</a>
              <a href="../index.html" class="btn btn-dark btn-sm">Trang chủ</a>
            </div>
          </div>
        </div>
      </nav>
    `;
    this.renderFooter('..');
  },

  renderFooter(basePath = '.') {
    const footerEl = document.getElementById('app-footer');
    if (!footerEl) return;
    const custPath = basePath === '.' ? 'customer/' : '../customer/';

    footerEl.innerHTML = `
      <footer class="site-footer py-4 mt-5">
        <div class="container">
          <div class="row gy-3">
            <div class="col-md-4">
              <h6 class="text-white fw-bold">🐚 Quán Ốc Ba Anh Tài</h6>
              <p class="small mb-0">Hệ Thống Gọi Món Thông Minh — Ốc tươi ngon mỗi ngày.</p>
            </div>
            <div class="col-md-4">
              <h6 class="text-white fw-bold">Liên kết nhanh</h6>
              <div class="d-flex flex-wrap gap-3 small">
                <a href="${basePath}/index.html">Trang chủ</a>
                <a href="${custPath}menu.html">Thực đơn</a>
                <a href="${custPath}cart.html">Giỏ hàng</a>
                <a href="${custPath}service.html">Gọi nhân viên</a>
                <a href="${custPath}contact.html">Liên hệ</a>
              </div>
            </div>
            <div class="col-md-4">
              <h6 class="text-white fw-bold">Thông tin liên hệ</h6>
              <p class="small mb-1">Điện thoại: <a href="tel:0876402007">0876402007</a></p>
              <p class="small mb-0">Email: <a href="mailto:nguyenhaidangz1712@gmail.com">nguyenhaidangz1712@gmail.com</a></p>
            </div>
          </div>
          <hr class="border-secondary my-3">
          <div class="text-center small text-secondary">© 2026 Quán Ốc Ba Anh Tài</div>
        </div>
      </footer>
    `;
  }
};
