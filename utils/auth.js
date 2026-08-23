// 对应原 app/chatgpt-auth.ts 的 SIWC 登录能力，改用微信登录体系实现。
// 设计原则：默认本地匿名身份（保证端到端可运行），开通云开发后切换为微信登录。
var storage = require('./storage.js');

// 本地匿名身份兜底（对应无 oai-authenticated-user-email 时的降级）
function getAnonymousUser() {
  var profile = wx.getStorageSync(storage.KEYS.USER_PROFILE);
  if (profile && profile.openid) {
    return profile;
  }
  var anon = {
    anonymous: true,
    displayName: '游客',
    openid: 'anon_' + Date.now(),
    email: null,
    fullName: null
  };
  wx.setStorageSync(storage.KEYS.USER_PROFILE, anon);
  return anon;
}

// 对应 getChatGPTUser()：返回当前用户对象，未登录返回 null
function getUser() {
  var profile = wx.getStorageSync(storage.KEYS.USER_PROFILE);
  if (profile && (profile.openid || profile.anonymous)) {
    return profile;
  }
  return null;
}

// 对应 requireChatGPTUser()：需要登录态。小程序无 redirect，返回 user 或 null，由页面决定跳转
function requireUser() {
  return getUser();
}

// 对应 chatGPTSignInPath()：返回登录页路径（保留"保留路由"概念）
function signInPath() {
  return '/pages/profile/profile';
}

// 微信登录：wx.login -> login 云函数换 openid；未开通云开发则降级匿名
function signInWithWeChat() {
  return new Promise(function (resolve, reject) {
    wx.login({
      success: function (res) {
        if (!res.code) {
          reject(new Error('wx.login 未返回 code'));
          return;
        }
        var app = getApp();
        if (typeof wx.cloud !== 'undefined' && app.globalData.cloudReady) {
          wx.cloud.callFunction({
            name: 'login',
            data: { code: res.code },
            success: function (r) {
              var result = r.result || {};
              var user = {
                anonymous: false,
                openid: result.openid || '',
                displayName: result.fullName || result.openid || '微信用户',
                email: null,
                fullName: result.fullName || null
              };
              wx.setStorageSync(storage.KEYS.USER_PROFILE, user);
              resolve(user);
            },
            fail: function () {
              // 云函数不可用 -> 降级匿名，保证流程不中断
              resolve(getAnonymousUser());
            }
          });
        } else {
          // 未配置云开发：降级本地匿名身份，保证 end-to-end 可运行
          resolve(getAnonymousUser());
        }
      },
      fail: function (err) {
        reject(err);
      }
    });
  });
}

function signOut() {
  wx.removeStorageSync(storage.KEYS.USER_PROFILE);
  wx.removeStorageSync(storage.KEYS.API_TOKEN);
}

module.exports = {
  getUser: getUser,
  requireUser: requireUser,
  signInPath: signInPath,
  signInWithWeChat: signInWithWeChat,
  signOut: signOut
};
