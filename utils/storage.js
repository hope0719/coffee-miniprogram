// 本地存储 key 命名规范（对应 skill：统一前缀避免冲突）
var KEYS = {
  USER_PROFILE: 'user_profile',
  API_TOKEN: 'api_token',
  OFFLINE_QUEUE: 'offline_queue',
  LAST_SYNC: 'last_sync_time',
  NOTES: 'notes_cache',
  POSTS: 'posts_cache',
  LIKES: 'likes_cache'
};

module.exports = { KEYS: KEYS };
