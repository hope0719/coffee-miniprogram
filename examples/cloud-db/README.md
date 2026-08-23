# 云数据库示例（对应原 examples/d1）

原模板的 `examples/d1` 演示了 Cloudflare D1（SQLite）的 `notes` 表示例。在小程序里，Cloudflare D1 的等价物是**微信云开发云数据库**。

## 启用步骤

1. 在微信开发者工具中开通「云开发」，创建环境（记下环境 ID）。
2. 在 `app.js` 的 `onLaunch` 中取消注释并填写环境 ID：

   ```js
   wx.cloud.init({ env: 'your-env-id', traceUser: true });
   this.globalData.cloudReady = true;
   ```

3. 在云开发控制台创建集合 `notes`，字段：`_id`、`title`(string)、`content`(string)、`createdAt`(date)。
4. 右键 `cloudfunctions/login` 目录，选择「上传并部署（云端安装依赖）」。
5. 将 `utils/db.js` 的本地实现切换为云数据库（见文件内注释示例）：

   ```js
   const db = wx.cloud.database();
   db.collection('notes').orderBy('createdAt', 'desc').limit(20).get();   // 对应 GET /api/notes
   db.collection('notes').add({ data: { title, content, createdAt: db.serverDate() } }); // 对应 POST /api/notes
   ```

## 与原 D1 示例的映射

| 原 examples/d1        | 小程序等价                          |
| --------------------- | ----------------------------------- |
| `db/schema.ts` 的 notes 表 | 云数据库集合 `notes`            |
| `drizzle-orm`         | 云数据库 JS SDK（`wx.cloud.database()`） |
| `GET /api/notes`      | `collection('notes').get()`         |
| `POST /api/notes`     | `collection('notes').add()`         |
| Cloudflare D1 binding `env.DB` | 云开发环境（无需手动绑定）  |
