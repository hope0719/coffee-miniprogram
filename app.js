// 小程序入口
App({
  globalData: {
    // 云开发环境 ID。未开通云开发时保持 null，数据层走本地 Storage。
    env: null,
    cloudReady: false,
    user: null
  },

  onLaunch: function () {
    // 若已开通微信云开发，取消注释并按需填写 env：
    // if (typeof wx.cloud !== 'undefined') {
    //   wx.cloud.init({ env: this.globalData.env || 'your-env-id', traceUser: true });
    //   this.globalData.cloudReady = true;
    // }

    // 静默初始化本地匿名身份，保证端到端可运行
    var auth = require('./utils/auth.js');
    var user = auth.getUser();
    if (!user) {
      auth.signInWithWeChat().then(function (u) {
        this.globalData.user = u;
      }.bind(this));
    } else {
      this.globalData.user = user;
    }
  }
});
