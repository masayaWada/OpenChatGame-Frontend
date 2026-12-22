# OpenChatGame-Frontend

オープンチャットのメンバーで遊ぶミニゲーム（人狼・順番決め）の画面です。
データは [OpenChatGame-Backend](https://github.com/masayaWada/OpenChatGame-Backend) の API から取ります。

## 画面

| パス | 内容 |
|---|---|
| `/wereWolfGame` | 人狼。ログイン、ホーム、チャット、役職の行動、お知らせ、役職の一覧と説明。管理者用の画面（進行・処刑・死亡の登録）もあります |
| `/countGame` | 順番決め。メンバーの登録・削除と、順番の表示 |

## 技術

Node.js + Express 4、テンプレートは Jade、見た目は [Bootstrap 5](https://getbootstrap.jp/docs/5.0/getting-started/introduction/) と Bootstrap Icons、API の呼び出しは axios。
絵文字は [Let's Emoji](https://lets-emoji.com/) を参考にしています。

## 動かし方

1. `public/conf/config.json` にバックエンドの URL を書く（`.gitignore` 済み）

   ```json
   {
     "rootURL": "http://localhost:3000",
     "adminPassword": "（管理者として入るパスワード。英数字の長い乱数にする）",
     "adminApiKey": "（バックエンドの secret_keys 表の secret_key と同じ値）"
   }
   ```

   管理者は、ログイン画面で ID 0 と `adminPassword` で入ります。以前は管理者のパスワードと API キーがソースに書かれていて、公開リポジトリの履歴に残っているので、どちらも新しい値にしてください（バックエンドの README の「管理者のキーとパスワード」）。

2. 起動する（バックエンドと同じ機械で動かすときは、`PORT` でポートを分けます）

   ```bash
   npm install
   PORT=3001 npm start
   ```
