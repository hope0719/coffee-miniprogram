// 对应原 worker/index.ts 的后端角色：用微信登录 code 换取用户身份。
// 运行在微信云开发云函数环境，直接通过云上下文拿到 OPENID，无需手动 code2Session。
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext();
  return {
    openid: wxContext.OPENID,
    fullName: wxContext.NICKNAME || null,
    appid: wxContext.APPID,
    unionid: wxContext.UNIONID || null
  };
};
