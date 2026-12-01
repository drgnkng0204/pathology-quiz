# 腫瘍病理 問題演習

病理学総論（腫瘍病理）の予想問題・過去問を解く静的Webアプリ。記録はFirestoreに保存され、ユーザー名を選べば別端末でも引き継げます（ログインなし）。

- `public/` … アプリ本体（`index.html`）、問題データ（`questions.json`）、Firebase接続（`fb.js`, `firebase-config.js`）
- `firestore.rules` … `profiles` コレクションだけ読み書き可（形式を検証、削除不可）
- Firebase未設定でも動きます（記録はその端末のみ）

## Firebaseで公開する

```bash
npx firebase-tools login
npx firebase-tools projects:create <プロジェクトID>
npx firebase-tools apps:create web pathology-quiz --project <プロジェクトID>
npx firebase-tools firestore:databases:create "(default)" --location asia-northeast1 --project <プロジェクトID>
npx firebase-tools apps:sdkconfig web --project <プロジェクトID>   # 出力のconfigを public/firebase-config.js に貼る
npx firebase-tools deploy --only firestore:rules,hosting --project <プロジェクトID>
```

`public/firebase-config.js` は `export const firebaseConfig = { apiKey: "...", ... };` の形にします（Webアプリ用のキーは公開されても問題ない種類で、アクセス制御は `firestore.rules` が担います）。

## 注意
ログインなしのため、URLを知っている人は誰でも記録を読み書きできます。小規模コミュニティ向けです。
