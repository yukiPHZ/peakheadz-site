## SNS profile entries — 2026-09-30

/instagram/, /threads/, /x/ are dedicated profile entrances with self-canonical, noindex,follow and no sitemap listing. Instagram prioritizes usable tools, Threads the making records, X the author’s cross-brand activities. These routes do not change the four search surfaces, copy START articles, reopen IT Support or request Search Console indexing. The three entrances have been publicly served since October 2026. The central Market Observer contract governs measurement.

# KIKUTA / PEAKHEADZ / DAKE SERP CONQUEST

## CONNECT追加 — 2026-10-08

`https://peakheadz.com/connect` はXなどから来た訪問者が、公開済み作品と各ブランドのSNSを選ぶための独立ページ。通常index対象とし、ブランド・制作者の入口を担う。TOPの静かな玄関、Informationの正式索引、Projectsの代表作、Orbitの全量記録、既存SNS別入口の役割は維持する。内部リンクへUTMを付けず、一般検索需要は引き続き各作品・ブランドへ委ねる。URL正本は既存 `data/profile-catalog.json` を再利用し、CONNECTの表示設定だけを `data/connect.json` で管理する。未発表企画は登録しない。本番公開・計測有効化は未実施。

この文書は、`peakheadz.com`、`start.peakheadz.com`、`tools.dakeapp.com`、`yukihikokikuta.com` の四surfaceを横断するSERP責任分担の専門正本です。

しまりす不動産の検索責任は [しまりす不動産 SERP Conquest 2](SHIMARISU_SERP_CONQUEST_2.md) を専門正本とします。中古戸建を主戦場とし、静かな見た目を維持したまま、既存記事、クラスター、内部リンク、将来ロードマップを管理します。大量記事生成、地域名だけを置換したページ、宅建業者・仲介会社としての表現は行いません。

単なるSEO施策や記事量産ではなく、実際に役立つ道具、活動を束ねる母体、その理由を持つ人を、それぞれの役割のまま検索上へ広げていきます。

## 2026年9月の現在地

- STARTは2026年9月8日に https://start.peakheadz.com/ で本番公開。制作過程の公開という責任を維持し、PEAKHEADZ TOPからSTARTへ案内し、About・Information・Orbit・CONNECTからも文脈に合う制作記録への入口を置く。一般キーワードの大量獲得はPEAKHEADZ本体の役割にしない。
- 四surfaceの責任境界を維持する。STARTのConsent UI v2と同意時のProduction計測は実装・検証済み。v2 collector / dashboardとは区別し、Liteを置換しない。

- PEAKHEADZ本体の2026年再編は完了。TOPは静かな玄関、Informationは現在活動の索引、Projectsは代表作、Orbitは全量側として運用する。
- PEAKHEADZ本体では一般検索キーワードを大量獲得せず、具体的な検索需要は各ブランド・プロジェクトが受け持つ。
- 「小さい会社のIT係」とquiet workflow designは凍結中。既存URLを保持し、`noindex,follow`、sitemap除外、現在活動からの主要内部導線なしとする。
- 以下に残る未実装URLやPhase記述は検討履歴であり、現在の実装指示として扱わない。再開時は現行のサイト役割を基準に再承認する。

## Copyright B / 作者導線（2026-09-13 仕様レビュー）

表示・年の管理・改行契約は [中央WEB_COMMON_SPECの固定commit](https://github.com/yukiPHZ/peakheadz-project-index/blob/c747f8466ed75a589d0dd72c92eb0958820bba70/rules/WEB_COMMON_SPEC.md#copyright--author-navigation)。中央と本書の仕様branchはmain未反映。ブランド/サービスのトップに想起KPI専用の人物CTAを置かず、作者紹介・プロフィールリンクはAboutを主な場所とし、標準copyrightは非リンクにする。各surfaceの責任と正当なブランド導線を変更しない。

人物サイトそのもの、記事の実著者byline、既存Person ID `https://yukihikokikuta.com/#person`、必要な責任主体・ライセンス表示は維持する。トップ→Aboutは作品への関心、About内の実プロフィール移動はRecall Proxy。copyrightの視認を想起成果・プロフィール移動へ換算しない。配置変更前後の計測比較は別途確認する。

今回は文書だけで、public/本文/SEO公開設定/計測runtime/検索登録を変更しない。SASHIIREは既存専用Previewの外側だけを実装し、2草稿の非配信とCore Observer 0を維持する。中央main反映・site別Preview承認・Production反映は別gate。

## 正本の優先順位

- 横断ルールはpeakheadz-project-index/rules/CANONICAL_AUTHORITY.mdと同repoのrules/が正本。
- siteがORIGINAL.mdをブランド・製品正本として明示している場合は、その領域でORIGINAL.mdを優先する。DAKEの思想を他ブランドへ一律適用しない。
- 各READMEは現在状態、技術構成、deploy、保守を扱う。
- 本書は検索責任、検索意図別canonical、相互リンクとSERP公開順の領域だけを扱う。ブランドの統合・改名やdeploy承認を行わない。
- しまりす不動産の検索責任と記事ロードマップは `SHIMARISU_SERP_CONQUEST_2.md`、横断EntityとSHIMARISU Product Lineは `peakheadz-project-index/rules/ENTITY_BRAND_GRAPH.md` を正本とする。
- STARTのブランド・製品仕様はpeakheadz-start-site/ORIGINAL.md（repo作成前の起点仕様はpeakheadz-project-index/archive/PEAKHEADZ_START_SPEC.md）、制作循環の参照はpeakheadz-project-index/reference/CONTENT_OS.md。現行の観測・配布契約はmarket-observer/00_core/sites.yamlが正本。

検索責任、URLの役割、SERP公開順、相互リンク方針を変更する場合は本書を更新し、現在の実装状態は対象READMEへ反映する。領域の衝突は関係正本を整合させ、一つの文書で他領域を上書きしない。

---

# 1. 中心思想

## DAKEは、誰のためにあるのか

DAKEは、高機能なソフトを作ることを目的にしたブランドではない。

不動産の現場で、仕事を進めようとしているのに、ちょっとした操作や判断で止まってしまう人のためにある。

パソコンが得意ではない人。
入社したばかりで、何をどう進めればよいのか分からない人。
専門的なサービスや便利なツールの存在を知らない人。
誰かに聞かなければ、次へ進めなくなってしまう人。

そういう人が、迷わず、止まらず、自分の力で仕事を終えられるようにしたい。

## 俺の想い

俺は、現場で人が止まる場所をたくさん見てきた。

本人に能力がないわけではない。
やる気がないわけでもない。

入力方法が分からない。
計算の仕方が分からない。
どの情報を見ればよいのか分からない。
既存のソフトは機能が多すぎて、どこを触ればよいのか分からない。

ほんの小さなつまずきによって、仕事が止まる。

そのたびに、人へ聞く。
電話をする。
メールを送る。
返事を待つ。
説明する側も、説明される側も、少しずつ疲れていく。

俺が作りたいのは、その小さな「止まる」をなくす道具だ。

人が止まる場所を見つけて、そこへ先に道具と流れを置いておく。

それがDAKEの原点である。

## 誰のために作るのか

DAKEは、パソコンが得意な人だけのための道具ではない。

特に届けたいのは、次のような人だ。

- 不動産実務に慣れていない新人営業
- パソコン操作に不安がある営業や事務員
- 専門用語や複雑な設定が苦手な人
- 人に聞かず、自分で仕事を進められるようになりたい人
- 日々の小さな作業に時間と気力を奪われている人
- 本来の仕事に集中したい人

年齢や経験、パソコンスキルに関係なく、画面を見れば何をすればよいか分かる。

説明書を読まなくても使える。
迷う選択肢がない。
入力して、実行して、結果を受け取り、気持ちよく終われる。

そんな道具を作りたい。

## どうなってほしいのか

DAKEを使った人に、特別な技術者になってほしいわけではない。

少しだけ仕事が楽になってほしい。

今まで人に聞いていた作業を、自分一人で終えられるようになってほしい。

「これで合っているのかな」と不安になっていた人が、安心して次へ進めるようになってほしい。

操作方法を覚えることではなく、本来やるべき仕事に集中できるようになってほしい。

そして、小さな成功を積み重ねて、

- 「自分でもできた」
- 「もう人に聞かなくても大丈夫」
- 「仕事が少し怖くなくなった」

と思ってほしい。

DAKEが目指すのは、単なる時間短縮ではない。

作業時間を減らし、判断の負担を軽くし、人が自分の仕事を自分で進められる状態をつくることだ。

## DAKEの考え方

DAKEは、一つの道具に多くの機能を詰め込まない。

一つのアプリで、一つの仕事を終わらせる。

必要なものだけを置く。
迷うものは置かない。
余計な設定を求めない。
処理中でも、止まったように見せない。
間違えた人を責めるような表示をしない。

高機能であることより、現場で使えることを優先する。

できる人に評価される道具ではなく、止まりそうな人を止めない道具を作る。

## DAKEが作りたい未来

DAKEがあることで、誰かにとっての小さな障害が一つ減る。

質問する回数が一つ減る。
返事を待つ時間が一つ減る。
やり直す作業が一つ減る。
不安になる瞬間が一つ減る。

その積み重ねによって、現場全体が少し静かになる。

誰かが無理に助け続けなくても、仕事が自然に流れる。

詳しい人だけが仕事を進められるのではなく、誰でも自分の持ち場で役割を果たせる。

俺がDAKEで作りたいのは、そんな状態だ。

## 結論

DAKEは、仕事ができる人をさらに強くするためだけの道具ではない。

仕事をしたいのに、途中で止まりそうになっている人の側に置く道具である。

迷わない。
止まらない。
難しくない。
必要以上に増やさない。

人が止まる場所を見抜いて、先に道具と流れを置く。

その人が、自分の力で仕事を終えられるようにする。

それが、俺がDAKEを作る理由である。

---

# 2. 四surfaceの役割

## tools.dakeapp.com

### 役割

検索される具体的な困りごとを受け止め、迷わず仕事や作業を終えられる道具を置く。

### 主な価値

- 実用
- 検索入口
- 反復利用
- 小さな自己完結

### やらないこと

- 菊田幸彦への強い誘導
- 長い思想説明
- 記事を読ませてからツールへ送る構造
- SEO目的だけの薄いページ量産
- 一つの道具への機能詰め込み

## peakheadz.com

### 役割

菊田幸彦がつくる実務道具、Webサービス、メディア、実験を束ねる活動母体。

### 主な価値

- 全体像
- 信用
- プロジェクトの関係整理
- 各ブランドと菊田幸彦をつなぐ正式な索引
- PEAKHEADZ、ピークヘッズ、菊田幸彦 PEAKHEADZを受け止める場所

### 方針

「小さい会社のIT係」とquiet workflow designは凍結中。既存URLは保持するが、現在活動の内部導線とsitemapから外し、`noindex,follow` とする。

Projects / Information / Orbitで活動を整理する。PEAKHEADZ本体はgeneric keyword大量獲得を担当しない。

わかりやすいが売り込みすぎない。静かだが何をしているかは分かる状態を目指す。

## start.peakheadz.com（planned）

### 役割

PEAKHEADZ START。「やりたかったもの、作ってみよう。」発想から実現するまでの一次情報を公開し、人がやってみる入口を作る。

### 担当する検索意図

AIでWebを作る、Codexで作る、GitHub、Cloudflare、WordPress、Domain、Server、公開、失敗、Prompt、実例。ただし自分たちの制作・確認・失敗・修正など一次情報が存在するページを優先する。generic keywordのために薄い記事や比較記事を量産しない。

### 境界

完成物は各ブランドへリンクし、本文を複製しない。無料で実現できる経路を先に示し、独自ドメインやserverを必須にしない。個別制作代行・IT支援・完成保証・有料consultingへの誘導をしない。STARTのため、SEOのため、SNSのために制作せず、制作とShipmentから事実を派生させる。

旧IT Support archiveをテンプレート・営業導線として再利用しない。START追加を理由にnoindex解除、sitemap復帰、service CTAやcase導線の復活を行わない。

## yukihikokikuta.com

### 役割

活動一覧や営業LPではなく、菊田幸彦という人へ入っていく静かな起点。

### 主な価値

- 人
- 原点
- 作る理由
- DAKEへの気持ち
- PEAKHEADZとの関係

### 方針

制作方法の記事置場にはしない。

DAKE側から人へ強く誘導しない。菊田幸彦サイト側から、DAKEやPEAKHEADZを自分の活動として深く語る。

---

# 3. サープコンクエストの構造

```text
検索する人
    ↓
tools.dakeapp.com の個別ツール
    ↓
関連する用途・カテゴリ・別ツール
    ↓
DAKEを認識する

作ってみたい人
    ↓
start.peakheadz.com（planned）
    ↓
制作過程・失敗・Prompt・実例を読む
    ↓
自分で試す／完成物へ進む

別の入口
    ↓
peakheadz.com
    ↓
活動全体、仕事、プロジェクトを理解する

さらに知りたい人
    ↓
yukihikokikuta.com
    ↓
菊田幸彦が、なぜ作るのかに触れる
```

全員を同じ順路へ送らない。

- ツールだけ使う人
- STARTで制作過程を知って試す人
- PEAKHEADZの活動全体を見る人
- 菊田幸彦の考えまで読む人

それぞれの滞在を完成形として扱う。

---

# 4. ページ戦略

## 基本原則

ツールを点で増やし、カテゴリで線を引き、用途別ページで面にする。

## tools.dakeapp.com の四層

1. 個別ツール
2. カテゴリページ
3. 用途別ページ
4. 誤解防止に必要な確認資料

## Toolsをブログ化しない

時系列の記事一覧を主役にしない。

用途ページは広告LPではなく、次の構造を持つ案内所とする。

1. どんな場面か
2. 何をどの順番で確認するか
3. 使えるツール
4. 判断できないこと・確認先

## 既存URLを守る

既存の個別ツールURLは原則変更しない。
カテゴリページと用途別ページから同じツールへ複数の文脈でリンクする。

## 不動産と一般を分離しすぎない

不動産・一般の入口は分けるが、ドメインは分けない。
日付、金額、文章、PDFなど、両方で使うツールを重複制作しない。

---

# 5. 旧構想の公開予定ページ（検討履歴）

以下は三サイト構想時の候補であり、現在の公開指示ではない。凍結中のサービス再開やSTARTへの流用を認めない。

## tools.dakeapp.com カテゴリ・用途ページ

### 第1陣

- `/real-estate/`
- `/general/`
- `/real-estate/mortgage/`
- `/real-estate/purchase-costs/`
- `/real-estate/land-building/`
- `/real-estate/contract-settlement/`
- `/general/date/`
- `/general/text/`
- `/general/pdf-image/`
- `/uses/buy-home/`
- `/uses/compare-mortgages/`
- `/uses/check-used-home/`
- `/uses/prepare-settlement/`
- `/uses/real-estate-sales-work/`
- `/uses/count-dates-and-deadlines/`
- `/uses/prepare-and-share-documents/`

### 第2陣候補

- `/real-estate/investment-management/`
- `/general/money/`
- `/general/video-url/`
- `/uses/manage-rental-property/`

## tools.dakeapp.com 新規ツール

### 住宅ローン・購入判断

- `/affordable-monthly-payment/`
- `/mortgage-rate-rise/`
- `/mortgage-term-compare/`
- `/mortgage-prepayment/`
- `/mortgage-retirement-balance/`
- `/home-monthly-cost/`

### 土地・建物

- `/building-coverage-floor-area-ratio/`
- `/shared-ownership-ratio/`
- `/land-shape-area/`
- `/rebuildability-checklist/`

### 売却・賃貸・投資

- `/rental-yield/`
- `/rental-cash-flow/`
- `/sale-mortgage-balance/`
- `/condo-long-term-cost/`

### 契約・決済

- `/real-estate-stamp-tax/`
- `/settlement-statement/`
- `/deposit-balance-breakdown/`
- `/handover-checklist/`

### 一般ツール

- `/business-day-count/`
- `/age-anniversary/`
- `/date-list-generator/`
- `/tax-included-excluded/`
- `/percentage-change/`
- `/split-proration/`
- `/unit-converter/`
- `/pdf-merge-split/`
- `/image-resize/`
- `/image-format-convert/`
- `/qr-code/`
- `/text-diff/`

## peakheadz.com

- `/projects/`
- `/projects/dake/`
- `/projects/dake-web-tools/`
- `/projects/shimarisu/`
- `/work/`
- `/contact/`

## yukihikokikuta.com

### 日本語

- `/about/`
- `/dake/`
- `/peakheadz/`
- `/work/`

### 英語

- `/en/about/`
- `/en/dake/`
- `/en/peakheadz/`
- `/en/work/`

---

# 6. 旧構想のロードマップ（検討履歴）

以下のPhase番号は過去のSERP構想内の番号であり、Content OS Phase 2 / Phase 3とは別。現在の次工程はConsent UI Reference Implementation + START Core Preview準備。START公開・全site改修の承認を含まない。

## Phase 0: 正本と監査

- この文書を正本化
- 3サイトの現行URL棚卸し
- title / description / canonical / OGP / sitemap / robots の監査
- 構造化データ方針の決定
- 内部リンクとパンくずの共通ルール決定
- 法令、金利、税制など更新対象の保守台帳を作成
- 公開後30日、90日の評価方法を決定

## Phase 1: 三サイトの顔を整える

### PEAKHEADZ

- トップを母体中心へ再構成
- 「小さい会社のIT係」とquiet workflow designを凍結し、現在活動の導線から外す
- `/projects/`、`/work/`、`/contact/` を追加

### DAKE Web Tools

- 現在のヒーローとコピーライトを尊重
- 目的別入口を追加
- `/real-estate/`、`/general/` を追加

### Yukihiko Kikuta

- 現在のトップを大きく壊さない
- `/dake/` への静かな入口を追加

## Phase 2: 住宅ローン領域を面にする

- `/real-estate/mortgage/`
- `/uses/buy-home/`
- `/uses/compare-mortgages/`
- `/affordable-monthly-payment/`
- `/mortgage-rate-rise/`
- `/mortgage-term-compare/`
- `/home-monthly-cost/`

## Phase 3: 不動産実務領域を面にする

- 土地・建物
- 契約・決済
- 中古住宅確認
- 営業実務
- 売却・残債
- 賃貸・投資

## Phase 4: 一般ツールを広げる

- 日付・期間
- 金額・割合
- 文章・データ
- PDF・画像
- 動画・URL

不動産ツールで確立した入力、結果、印刷、共有、注意表示の型を一般ツールへ展開する。

## Phase 5: 人と母体を深くする

- PEAKHEADZの主要プロジェクトページを整備
- `yukihikokikuta.com/dake/` にDAKEの原点を置く
- 菊田幸彦、PEAKHEADZ、DAKEの説明表現を統一
- 必要な範囲で英語版を整備

---

# 7. 旧構想の公開順（検討履歴）

## First Batch

1. この正本
2. 3サイト技術SEO監査
3. PEAKHEADZトップ再構成仕様
4. `peakheadz.com/projects/`
5. `peakheadz.com/work/`
6. `tools.dakeapp.com/real-estate/`
7. `tools.dakeapp.com/real-estate/mortgage/`
8. `tools.dakeapp.com/uses/buy-home/`
9. `tools.dakeapp.com/affordable-monthly-payment/`
10. `yukihikokikuta.com/dake/`

実装は一度に全ページを作らず、基礎構造を公開して計測しながら増やす。

---

# 8. 各ページの品質基準

## 個別ツール

- ページを開いた直後に用途が分かる
- 最初の操作まで説明を読ませすぎない
- 入力順が自然に分かる
- 非表示項目を計算に使わない
- 結果の意味が分かる
- 判断できない範囲を明示する
- 間違えた利用者を責めない
- 入力内容を保存しないことを明示する
- 関連ツールを2〜4件に絞る
- A4出力が必要な実務ツールは専用レポートを持つ

## カテゴリページ

- ツール一覧だけにしない
- ユーザーが自分の目的を選べる
- 長文SEOページにしない
- 下位カテゴリを増やしすぎない

## 用途別ページ

- 実際の作業順に並べる
- 同じツールを無理に重複制作しない
- ツールだけで判断できない点を明示する
- 広告LPのような強いCTAを置かない

## PEAKHEADZ

- Googleビジネスプロフィールから来ても何をしているか分かる
- 母体と個別サービスを混同させない
- プロジェクトを網羅しすぎず、ORBITと役割分担する

## PEAKHEADZ START

- 制作の一次情報、確認日、対象version、失敗・修正、費用の条件、Preview / Productionの区別を示す
- 無料ルートを意図的に難しくせず、有料ルートは必要な場合に示す
- Prompt本文の公開とanalyticsへの送信を区別し、本文・clipboardを計測しない
- Shipmentは確認済みでユーザーがアクセス・利用できる公開。内部commitや作業完了は含めない
- 完成物へのcanonical linkを置き、制作記事をツール利用条件にしない
- 広告・AffiliateでChallenge、Prompt、START HERE、作品、世界観を阻害しない

## Yukihiko Kikuta

- 活動一覧を増やしすぎない
- 抽象語だけで終わらせない
- 実際の現場、制作物、経験から語る
- 名前を売るための営業ページにしない

---

# 9. 重複禁止

| 内容 | canonical責任 |
|---|---|
| DAKEの完成物・利用方法 | DAKE / tools.dakeapp.com等の当該製品 |
| 発想から制作・失敗・出荷まで | START |
| 活動全体との関係・Projects / Information / Orbit | PEAKHEADZ |
| 人物・原点・なぜ作るのか | yukihikokikuta.com |

完成物は各ブランドがcanonicalを持つ。別surfaceでは固有の短い文脈説明とリンクを使い、同一本文の再掲載で代用しない。

- 四surfaceおよび各ブランド間で同じ本文を使い回さない
- 同じ検索意図を複数URLで取り合わない
- Toolsの用途説明をPEAKHEADZで再掲載しない
- PEAKHEADZの活動一覧を菊田幸彦サイトで再現しない
- 菊田幸彦の原点をToolsのツール上部へ長く掲載しない
- 既存ツールと同じ処理を、キーワード違いだけで複製しない

---

# 10. 計測

## STARTとv2の境界

Missionはreader_creation、KGI候補はverified_reader_creation。確認経路のない期間はmeasurement_status=not_configuredを許容する。Prompt copy、CTA click、creator_profile、branded searchはproxyでありverified成果ではない。自分たちのShipment数を読者KGIや市場反応へ加算しない。

既存event dictionaryを先に使い、新規eventを増やす前にcta_click等の固定aliasで表現する。GA4の同意gate、allowlist、sanitizationを維持する。Search Consoleはv2_search_aggregates.yamlのbranded / target cluster / non-brand集計案を参照し、生queryを取得・保存しない。Phase 2ではsource接続・runtime登録をしない。

## ページ単位

- Search Console表示回数
- クリック数
- 掲載順位
- ツール利用成立
- コピー、共有、印刷、出力
- 関連ツールへの遷移

## クラスター単位

- 住宅ローン
- 土地・建物
- 契約・決済
- 日付・期間
- 文章・PDF・画像

単独ページの勝敗だけでなく、同じ困りごとを受け止める面として評価する。

## 評価時期

- 公開時点: index、表示、計測確認
- 30日: クロール、事前定義した検索clusterの集計、利用成立の初期確認（raw query保存なし）
- 90日: 継続、改善、統合、停止の判断

v2の初回baseline観測候補28日は、上記30日・90日のSERPレビュー周期とは別。trafficや品質が不足すればbaseline_pendingを延長し、AIで補完しない。measurement bad時は市場評価、distribution low時は需要判断を停止する。

アクセスが少ないだけで即削除しない。検索意図、実利用、関連ページへの役割を合わせて判断する。

---

# 11. サープコンクエストの定義

DAKEが役立つ道具で検索の面を広げる。

STARTが制作の一次情報から、やってみたい人の入口を作る。

PEAKHEADZが活動を一つに束ねる。

菊田幸彦が、なぜ続けるのかを残す。

役に立つ道具を積み重ねた結果として、DAKE、PEAKHEADZ、菊田幸彦の名前と信頼がネット上に残る状態を作る。

検索エンジンを攻略するために道具を作るのではない。

人が止まる場所へ、本当に使える道具と流れを先に置く。

その結果として、検索の面を取る。

## 告知事項 Legacy Revival（2026-10-09 ローカルレビュー）

制作実物から派生する2記事と各surfaceの責任、公開順を [LEGACY_REVIVAL.md](LEGACY_REVIVAL.md) に記録。Production・検索登録・計測追加は未実施。

