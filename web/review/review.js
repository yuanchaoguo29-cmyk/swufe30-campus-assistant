(function () {
'use strict';
var en = localStorage.getItem('swufe30-lang') === 'en';
var me = null;
function $(id) { return document.getElementById(id); }
function message(zh, english) { $('message').textContent = en ? english || zh : zh; }
function language() {
  document.documentElement.lang = en ? 'en' : 'zh';
  document.querySelectorAll('[data-zh]').forEach(function (el) { el.textContent = el.getAttribute(en ? 'data-en' : 'data-zh'); });
  $('heading').textContent = en ? 'Counselor materials' : '辅导员资料上传';
  $('language').textContent = en ? '中文' : 'English';
}
async function refresh() {
  $('login').hidden = !!me; $('workspace').hidden = !me;
  if (!me) return;
  $('welcome').textContent = me.username;
  $('password-box').open = !!me.must_change_password;
  if (me.must_change_password) message('首次登录请修改密码。', 'Please change your initial password.');
  var docs = await API.get('/documents');
  $('documents').replaceChildren();
  docs.forEach(function (doc) {
    var li = document.createElement('li');
    li.textContent = doc.filename + ' · ' + doc.images + (en ? ' images' : ' 张图');
    $('documents').appendChild(li);
  });
}
$('language').onclick = function () { en = !en; localStorage.setItem('swufe30-lang', en ? 'en' : 'zh'); language(); };
$('login').onsubmit = async function (e) {
  e.preventDefault();
  try { me = await API.post('/auth/login', {username: $('username').value.trim(), password: $('password').value}); $('password').value = ''; message('已登录', 'Signed in'); await refresh(); }
  catch (err) { message(err.message); }
};
$('upload').onsubmit = async function (e) {
  e.preventDefault();
  var file = $('file').files[0]; if (!file) return;
  var button = this.querySelector('button'); button.disabled = true;
  message('正在解析文字与图片，请稍候。', 'Extracting text and images. Please wait.');
  try { await API.upload('/documents', file); this.reset(); await refresh(); message('上传成功，学生现在可以查询。', 'Uploaded. Students can now query this material.'); }
  catch (err) { message(err.message); }
  finally { button.disabled = false; }
};
$('change').onsubmit = async function (e) {
  e.preventDefault();
  try { await API.post('/auth/change-password', {old_password: $('old').value, new_password: $('new').value}); this.reset(); me.must_change_password = false; $('password-box').open = false; message('密码已更新。', 'Password updated.'); }
  catch (err) { message(err.message); }
};
$('logout').onclick = async function () { await API.post('/auth/logout', {}); me = null; await refresh(); message('已退出。', 'Signed out.'); };
language();
API.get('/auth/me').then(function (u) { me = u; return refresh(); }).catch(function () { me = null; refresh(); });
})();
