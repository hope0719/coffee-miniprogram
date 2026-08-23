// 对应原 db/index.ts 的 getDb() + examples/d1 的 notes API。
// Cloudflare D1 在云端由 env.DB 提供；小程序端等价为：
//   默认：本地 Storage（保证 starter 可运行）
//   可选：微信云开发数据库（开通云开发后切换 collection 'notes'）
var storage = require('./storage.js');
var noteModel = require('../models/note.js');

function getLocalNotes() {
  var raw = wx.getStorageSync(storage.KEYS.NOTES);
  if (!raw) return [];
  try {
    var list = JSON.parse(raw);
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

function saveLocalNotes(list) {
  wx.setStorageSync(storage.KEYS.NOTES, JSON.stringify(list));
}

// 对应 GET /api/notes：返回最新 20 条
function listNotes() {
  return new Promise(function (resolve) {
    var notes = getLocalNotes();
    notes.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
    resolve(notes.slice(0, 20));
  });
}

// 对应 POST /api/notes：新增一条（复用模型校验，对应 examples/d1 的 notes 表约束）
function addNote(payload) {
  return new Promise(function (resolve, reject) {
    var check = noteModel.validateNote(payload || {});
    if (!check.ok) {
      reject(new Error(check.error));
      return;
    }
    var notes = getLocalNotes();
    var note = {
      id: Date.now(),
      title: check.value.title,
      content: check.value.content,
      createdAt: Date.now()
    };
    notes.push(note);
    saveLocalNotes(notes);
    resolve(note);
  });
}

// 若开通云开发，可将上述实现替换为：
//   var db = wx.cloud.database();
//   db.collection('notes').orderBy('createdAt', 'desc').limit(20).get()  // listNotes
//   db.collection('notes').add({ data: { title, content, createdAt: db.serverDate() } })  // addNote
module.exports = {
  listNotes: listNotes,
  addNote: addNote
};
