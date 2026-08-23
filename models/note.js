// 对应原 db/schema.ts 的 notes 表（Drizzle sqliteTable）定义。
// 小程序端用 JS 对象描述模型字段与校验规则，等价于 Drizzle schema。
function validateNote(input) {
  var title = ((input && input.title) || '').trim();
  var content = ((input && input.content) || '').trim();
  if (!title) {
    return { ok: false, error: 'title is required' };
  }
  return {
    ok: true,
    value: { title: title, content: content }
  };
}

module.exports = { validateNote: validateNote };
