// 首页 - 菜单/饮品列表
// 对应原 vinext 项目的 menu-page
var auth = require('../../utils/auth.js');

Page({
  data: {
    activeCategory: 0,
    categories: [
      { id: 1, name: '全部' },
      { id: 2, name: '意式浓缩' },
      { id: 3, name: '手冲咖啡' },
      { id: 4, name: '特调饮品' },
      { id: 5, name: '茶饮' },
      { id: 6, name: '甜点' }
    ],
    products: [
      { id: 1, cateId: 2, name: '经典美式', desc: '醇厚坚果风味，回甘持久', price: 22, emoji: '☕', tag: '热销' },
      { id: 2, cateId: 2, name: '拿铁咖啡', desc: '丝滑奶泡，浓郁咖啡香', price: 28, emoji: '🥛', tag: '' },
      // ☕ 新来的咖啡小伙伴 ①：脏脏的才够味（hope0719 添加）
      { id: 9, cateId: 2, name: 'Dirty', desc: '冰厚乳包裹热浓缩，大口喝', price: 29, emoji: '🖤', tag: '到店必点' },
      { id: 3, cateId: 3, name: '耶加雪菲', desc: '埃塞俄比亚 花香果酸', price: 38, emoji: '🌸', tag: '新品' },
      { id: 4, cateId: 3, name: '哥伦比亚', desc: '焦糖甜感，均衡醇厚', price: 35, emoji: '🌰', tag: '' },
      // ☕ 新来的咖啡小伙伴 ②：十二小时的耐心（hope0719 添加）
      { id: 10, cateId: 3, name: '冰滴冷萃', desc: '云南日晒豆，12 小时慢滴', price: 36, emoji: '🧊', tag: '咖啡师推荐' },
      { id: 5, cateId: 4, name: '生椰拿铁', desc: '椰香浓郁，夏日必备', price: 32, emoji: '🥥', tag: '限定' },
      { id: 6, cateId: 4, name: '燕麦拿铁', desc: '植物基，健康之选', price: 30, emoji: '🌾', tag: '' },
      { id: 7, cateId: 5, name: '茉莉绿茶', desc: '清新茉莉，解腻爽口', price: 18, emoji: '🍵', tag: '' },
      { id: 8, cateId: 6, name: '提拉米苏', desc: '意式经典，浓郁可可', price: 28, emoji: '🍰', tag: '' }
    ],
    filteredProducts: [],
    cart: {},
    cartCount: 0,
    cartTotal: 0
  },

  onLoad: function () {
    this.filterProducts(0);
  },

  onShow: function () {
    var user = auth.getUser();
    if (!user) {
      // 静默创建匿名身份，保证端到端可运行
      auth.signInWithWeChat();
    }
  },

  onCategoryTap: function (e) {
    var index = e.currentTarget.dataset.index;
    this.setData({ activeCategory: index });
    this.filterProducts(index);
  },

  filterProducts: function (cateIndex) {
    var products = this.data.products;
    var categories = this.data.categories;
    var cateId = categories[cateIndex].id;

    var filtered = cateId === 1
      ? products
      : products.filter(function (p) { return p.cateId === cateId; });

    this.setData({ filteredProducts: filtered });
  },

  onAddToCart: function (e) {
    var id = e.currentTarget.dataset.id;
    var cart = this.data.cart;
    var count = (cart[id] || 0) + 1;
    cart[id] = count;

    var cartCount = 0;
    var cartTotal = 0;
    var products = this.data.products;

    Object.keys(cart).forEach(function (pid) {
      var product = products.find(function (p) { return p.id == pid; });
      if (product) {
        cartCount += cart[pid];
        cartTotal += cart[pid] * product.price;
      }
    });

    this.setData({
      cart: cart,
      cartCount: cartCount,
      cartTotal: cartTotal
    });

    wx.showToast({ title: '已加入购物车', icon: 'success', duration: 800 });
  }
});
