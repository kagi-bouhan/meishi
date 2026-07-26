/**
 * launcher-config.js ―― まるっと名刺 ランチャー共通設定
 * -----------------------------------------------------------------
 * ここ1か所を書き換えれば、admin.html / u1〜u25.html / index.html の
 * すべてに反映されます。各HTMLへURLを散らかさないための共通設定です。
 * -----------------------------------------------------------------
 */
window.MEISHI_CONFIG = {

  /**
   * GAS ウェブアプリの公開URL。
   *
   * ★ 必ず「/a/macros/<ドメイン>/s/」形式を使うこと。
   *   /macros/s/...                        → 一般公開向けの形。社外アカウントでも到達する
   *   /a/macros/airulock.net/s/...         → Workspaceドメイン向けの形。社用アカウントへ誘導される
   *
   * ★ ただし本当の制限は「GASのデプロイ設定」で行います。
   *   URLの形だけでは制限になりません（docs/authentication.md 参照）。
   */
  gasUrl: 'https://script.google.com/a/macros/airulock.net/s/AKfycby9qSVVvJt5k0bWCVEIkFkpez0KRrdu4LY1tC5v8lNmzosYZVtxq0i2FGW8LYL8KGQi/exec',

  /** 許可ドメイン（画面の案内文に使うだけ。判定はGAS側） */
  allowedDomain: 'airulock.net',

  /** ホーム画面から起動したときに自動遷移するまでの待ち時間(ms) */
  autoOpenDelayMs: 400
};
