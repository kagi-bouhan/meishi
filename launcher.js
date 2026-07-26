/**
 * launcher.js ―― まるっと名刺 共通ランチャー
 * -----------------------------------------------------------------
 * admin.html / u1〜u25.html / index.html が共通で使います。
 *
 * 【このスクリプトがやること】
 *   - GAS の正しいURL（Workspaceドメイン形式）を組み立てる
 *   - ホーム画面から起動されたら自動で開く（従来どおり）
 *   - ブラウザで開かれたら「ホーム画面に追加」を案内する（従来どおり）
 *   - 社員専用であることを明示し、アカウント切り替え導線を出す（追加）
 *
 * 【このスクリプトがやらないこと】
 *   - 社員かどうかの判定。
 *     それは GAS 側（Googleのサーバー）が行います。
 *     ブラウザ側でメールアドレスの末尾を見るような判定は、
 *     書き換えられるので「制限」として使いません。
 *
 * 【トークンについて】
 *   data-token は「誰のページか」の目印にすぎません。秘密ではありません。
 *   本人特定は GAS 側で Session.getActiveUser().getEmail() を使って行います。
 *   （gas/auth_guard.gs と gas/README_GAS導入手順.md を参照）
 * -----------------------------------------------------------------
 */
(function () {
  'use strict';

  var CFG = window.MEISHI_CONFIG || {};
  var script = document.currentScript ||
               document.querySelector('script[data-launcher]');

  /* ---- トークンの決定 ------------------------------------------------ */
  // 優先順位： data-token 属性 → URLの ?u= → localStorage の記憶
  var token = (script && script.getAttribute('data-token')) || '';
  if (!token) {
    try {
      var p = new URLSearchParams(location.search);
      token = p.get('u') || '';
      if (token) localStorage.setItem('meishi_u', token);
      else token = localStorage.getItem('meishi_u') || '';
    } catch (e) { /* プライベートモード等 */ }
  }

  var target = CFG.gasUrl + (token ? ('?u=' + encodeURIComponent(token)) : '');

  /* ---- 要素の取得 ---------------------------------------------------- */
  function $(id) { return document.getElementById(id); }
  var openBtn  = $('openBtn');
  var openArea = $('open-area');
  var spinner  = $('sp');
  var msg      = $('msg');
  var addHint  = $('addHint');
  var switchEl = $('switchAccount');

  if (openBtn) openBtn.setAttribute('href', target);

  /* ---- アカウント切り替え導線 ---------------------------------------- */
  // 個人Gmailと会社アカウントを両方ログインしていると、GASが個人側で開いて
  // 弾かれることがあります。そのときの逃げ道を最初から用意しておきます。
  if (switchEl) {
    switchEl.setAttribute(
      'href',
      'https://accounts.google.com/AccountChooser?hd=' +
        encodeURIComponent(CFG.allowedDomain || '') +
        '&continue=' + encodeURIComponent(target)
    );
  }

  /* ---- 起動モードの判定 ---------------------------------------------- */
  var standalone =
    (window.navigator.standalone === true) ||
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);

  if (standalone) {
    // ホーム画面アイコンから起動 → 従来どおり自動遷移
    if (openArea) openArea.style.display = 'none';
    if (spinner)  spinner.style.display  = 'inline-block';
    if (msg)      msg.textContent        = '開いています…';
    setTimeout(function () {
      location.replace(target);
    }, CFG.autoOpenDelayMs || 400);
  } else {
    // ブラウザで開いた → ホーム画面追加を案内（従来どおり）
    if (addHint) addHint.style.display = 'block';
  }
})();
