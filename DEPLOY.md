# 公開手順 — GitHub → Cloudflare Pages

このプロジェクトは「トップページ＋コラム」が1つになった完成版です。
これを公開する手順を、上から順にそのまま進めてください。

ゴール：modernphysiognomy.com で、トップもコラムも表示される状態。
以降は「記事を書いてGitHubに上げるだけ」で自動公開されます。

---

## 事前準備：画像を入れる（最初に1回）

`public/images/` フォルダを開き、今のGitHubの images フォルダから
`hero.jpg` と `tomoko.jpg` をダウンロードして入れてください。
（詳しくは public/images/README.txt）

入れたら、パソコンで動作確認しておくと安心です。
ターミナルでこのフォルダに入り：

    npm install
    npm run dev

ブラウザで http://localhost:4321/ （トップ）と
http://localhost:4321/column （コラム）が表示されればOKです。
確認できたら control + C で止めます。

---

## STEP 1 ── 新しいGitHubリポジトリを作る

今のリポジトリ（index.htmlが入っているもの）はそのまま残し、
この完成版は新しいリポジトリに上げるのが安全です。

1. GitHubにログインし、右上の「＋」→「New repository」
2. Repository name は分かりやすく `modernphysiognomy-site` など
3. 「Public」のまま、下の「Create repository」を押す
4. 次の画面はそのまま閉じてOK（次のSTEPでアップロードします）

---

## STEP 2 ── このフォルダをアップロードする

一番簡単な「ブラウザからアップロード」で進めます。

1. 作ったリポジトリの画面で「uploading an existing file」リンクを押す
   （または Add file → Upload files）
2. このプロジェクトフォルダ（mp-blog）の中身を、
   **フォルダごとではなく中身を**まとめてドラッグ＆ドロップ
   ※ node_modules と dist は除く（無くて大丈夫です）
   ※ 隠しファイル .gitignore も含めてください
3. 下の「Commit changes」を押す

アップロードする中身：
  astro.config.mjs / package.json / package-lock.json /
  .gitignore / src（フォルダ） / public（フォルダ）

---

## STEP 3 ── Cloudflare Pages につなぐ

1. https://dash.cloudflare.com/ にアクセス（無料アカウント作成）
2. 左メニュー「Workers & Pages」→「Create」→「Pages」タブ
   →「Connect to Git」
3. GitHubと接続を許可し、STEP 1で作ったリポジトリを選ぶ
4. ビルド設定を次のように入力（重要）：

   - Framework preset：「Astro」を選ぶ
     （選ぶと下記が自動入力されます。違っていたら手で直す）
   - Build command：    npm run build
   - Build output directory：  dist

5. 「Save and Deploy」を押す
6. 1〜2分でビルドが終わり、
   `xxxx.pages.dev` という仮URLでサイトが見られます
   → ここでトップもコラムも表示されればビルド成功です

---

## STEP 4 ── 独自ドメインに切り替える

仮URLで表示を確認できたら、modernphysiognomy.com を割り当てます。

1. Cloudflare Pagesのそのプロジェクト画面で
   「Custom domains」タブ →「Set up a custom domain」
2. `modernphysiognomy.com` と入力して続行
3. 画面の案内に従ってDNSを設定します
   ※ ここはドメインを今どこで管理しているか（お名前.com・ムームー等）で
     操作が変わります。指示に出てくる値（CNAMEやAレコード）を
     ドメイン管理画面に登録すればOKです。
   ※ この手順で迷ったら、画面のスクリーンショットを撮って
     Claudeに見せてください。具体的に案内します。

4. 反映には数分〜最大1日かかることがあります。
   切り替わると、modernphysiognomy.com で新サイトが表示されます。

【注意】今のGitHub Pages側のドメイン設定は、切り替え後に外してください
（同じドメインを2か所に向けると競合します）。ここもスクショで相談OKです。

---

## 公開後：記事の増やし方（毎回）

1. `src/content/column/` のお手本mdを複製して書き換える
2. GitHubのリポジトリで、そのmdファイルをアップロード（Add file → Upload files）
3. Cloudflareが自動でビルドし直し、数分で公開される

パソコンに慣れていれば git push でも同じことができますが、
ブラウザからのアップロードだけでも十分運用できます。

---

困ったら、いまどの画面にいるかのスクリーンショットを見せてください。
その画面に合わせて次の一手を案内します。
