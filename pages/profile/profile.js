// 个人中心页
// 对应原 vinext 项目的 profile-page
var auth = require('../../utils/auth.js');
var db = require('../../utils/db.js');
var storage = require('../../utils/storage.js');

Page({
  data: {
    user: null,
    avatarText: '?',
    notes: [],
    title: '',
    content: '',
    likedCount: 0,
    postCount: 0
  },

  onShow: function () {
    var user = auth.getUser();
    this.setData({
      user: user,
      avatarText: (user && user.displayName) ? user.displayName.charAt(0) : '?'
    });
    this.loadNotes();
    this.loadStats();
  },

  loadNotes: function () {
    var that = this;
    db.listNotes().then(function (list) {
      that.setData({ notes: list });
    });
  },

  loadStats: function () {
    // 从本地存储获取动态数
    var posts = wx.getStorageSync(storage.KEYS.POSTS) || [];
    this.setData({
      postCount: posts.length,
      likedCount: Math.floor(Math.random() * 50) + 10 // 模拟数据
    });
  },

  formatDate: function (timestamp) {
    if (!timestamp) return '';
    var d = new Date(timestamp);
    return (d.getMonth() + 1) + '月' + d.getDate() + '日';
  },

  onTitleInput: function (e) { this.setData({ title: e.detail.value }); },
  onContentInput: function (e) { this.setData({ content: e.detail.value }); },

  onAddNote: function () {
    var that = this;
    db.addNote({ title: this.data.title, content: this.data.content }).then(function () {
      that.setData({ title: '', content: '' });
      that.loadNotes();
      wx.showToast({ title: '已添加', icon: 'success' });
    }).catch(function (err) {
      wx.showToast({ title: err.message || '添加失败', icon: 'none' });
    });
  },

  onSignInTap: function () {
    var that = this;
    auth.signInWithWeChat().then(function (user) {
      that.setData({
        user: user,
        avatarText: user.displayName.charAt(0)
      });
      that.loadNotes();
      that.loadStats();
      wx.showToast({ title: '登录成功', icon: 'success' });
    }).catch(function () {
      wx.showToast({ title: '登录失败', icon: 'none' });
    });
  },

  onSignOut: function () {
    var that = this;
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: function (res) {
        if (res.confirm) {
          auth.signOut();
          that.setData({
            user: null,
            avatarText: '?',
            notes: [],
            postCount: 0,
            likedCount: 0
          });
          wx.showToast({ title: '已退出', icon: 'none' });
        }
      }
    });
  },

  goNotes: function () {
    wx.showToast({ title: '功能开发中', icon: 'none' });
  }
});
