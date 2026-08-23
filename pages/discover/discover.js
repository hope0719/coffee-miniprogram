// 发现页 - 社区动态墙
// 对应原 vinext 项目的 wall-page
var auth = require('../../utils/auth.js');
var storage = require('../../utils/storage.js');

Page({
  data: {
    userInitial: '?',
    newPost: '',
    posts: [
      {
        id: 1,
        name: '咖啡控小明',
        initial: '明',
        avatarColor: '#b98860',
        time: '2小时前',
        content: '今天的耶加雪菲冲得太完美了，花香扑鼻，果酸明亮，尾韵悠长。分享给大家！',
        image: true,
        emoji: '☕',
        bgColor: 'linear-gradient(135deg, #f5e6d3, #e8d4bc)',
        likes: 42,
        comments: 8,
        liked: false
      },
      {
        id: 2,
        name: '拿铁女孩',
        initial: '拿',
        avatarColor: '#73806c',
        time: '5小时前',
        content: '周末的早晨，一杯手冲，一本书，完美的慢生活 ☕📖',
        image: false,
        likes: 28,
        comments: 5,
        liked: true
      },
      {
        id: 3,
        name: '豆子收藏家',
        initial: '豆',
        avatarColor: '#6c4432',
        time: '昨天',
        content: '新到的埃塞俄比亚日晒豆，果香爆炸！推荐给喜欢浅烘的朋友。',
        image: true,
        emoji: '🫘',
        bgColor: 'linear-gradient(135deg, #e8d4b8, #c9a87c)',
        likes: 65,
        comments: 12,
        liked: false
      },
      {
        id: 4,
        name: '深夜咖啡馆',
        initial: '深',
        avatarColor: '#a66a48',
        time: '2天前',
        content: '有没有人和我一样，晚上也想喝咖啡但怕睡不着？试试低因豆吧，风味一样棒！',
        image: false,
        likes: 19,
        comments: 23,
        liked: false
      },
      {
        id: 5,
        name: '拉花学徒',
        initial: '拉',
        avatarColor: '#8b654e',
        time: '3天前',
        content: '今天的拉花练习，心形终于有点样子了！继续加油 💪',
        image: true,
        emoji: '🎨',
        bgColor: 'linear-gradient(135deg, #f0e4d4, #d9c4a8)',
        likes: 88,
        comments: 15,
        liked: true
      },
      {
        id: 6,
        name: '冷萃爱好者',
        initial: '冷',
        avatarColor: '#5a7a6a',
        time: '4天前',
        content: '夏天必喝冷萃！12小时低温慢萃，口感顺滑不酸涩，加冰绝了 🧊',
        image: true,
        emoji: '🧊',
        bgColor: 'linear-gradient(135deg, #d4e5ed, #a8c8d8)',
        likes: 56,
        comments: 9,
        liked: false
      }
    ]
  },

  onShow: function () {
    var user = auth.getUser();
    if (user && user.displayName) {
      this.setData({ userInitial: user.displayName.charAt(0) });
    }
    this.loadPosts();
  },

  loadPosts: function () {
    var saved = wx.getStorageSync(storage.KEYS.POSTS);
    if (saved && Array.isArray(saved) && saved.length > 0) {
      // 合并本地新发布的帖子到前面
      var posts = saved.concat(this.data.posts.filter(function (p) {
        return !saved.find(function (s) { return s.id === p.id; });
      }));
      this.setData({ posts: posts });
    }
  },

  onPostInput: function (e) {
    this.setData({ newPost: e.detail.value });
  },

  onPostSubmit: function () {
    var content = this.data.newPost.trim();
    if (!content) {
      wx.showToast({ title: '说点什么吧', icon: 'none' });
      return;
    }

    var user = auth.getUser() || { displayName: '游客' };
    var newPost = {
      id: 'local_' + Date.now(),
      name: user.displayName,
      initial: user.displayName.charAt(0),
      avatarColor: '#07c160',
      time: '刚刚',
      content: content,
      image: false,
      likes: 0,
      comments: 0,
      liked: false
    };

    var posts = [newPost].concat(this.data.posts);
    this.setData({
      posts: posts,
      newPost: ''
    });

    // 保存到本地
    var userPosts = wx.getStorageSync(storage.KEYS.POSTS) || [];
    userPosts = [newPost].concat(userPosts).slice(0, 20);
    wx.setStorageSync(storage.KEYS.POSTS, userPosts);

    wx.showToast({ title: '发布成功', icon: 'success' });
  },

  onLike: function (e) {
    var id = e.currentTarget.dataset.id;
    var posts = this.data.posts.map(function (post) {
      if (post.id == id) {
        return {
          ...post,
          liked: !post.liked,
          likes: post.liked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    });
    this.setData({ posts: posts });
    this.persistLikes(posts);
  },

  onPullDownRefresh: function () {
    this.loadPosts();
    wx.stopPullDownRefresh();
  },

  persistLikes: function (posts) {
    var map = wx.getStorageSync(storage.KEYS.LIKES) || {};
    posts.forEach(function (p) {
      map[p.id] = { liked: p.liked, likes: p.likes };
    });
    wx.setStorageSync(storage.KEYS.LIKES, map);
  }
});
