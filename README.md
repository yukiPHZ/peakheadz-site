# PEAKHEADZ Site

## 現在の公開情報と参照先（2026-12-02）

- TOPは活動母体の入口です。Projectsは現役の代表作、Informationは運営情報と公開先、Orbitは試作・保守・終了を含む活動の記録、CONNECTはSNSと作品への入口を扱います。
- [PEAKHEADZ START](https://start.peakheadz.com/) は制作過程の公開先です。製品・作品の紹介や利用は各ブランドの正式サイトが担当します。
- DAKE Storeの現行カタログはWindowsアプリ46本とパック3本（DAKE 書類整理パック・DAKE メール準備パック・しまりすくん v2.0）です。有料販売は公式ストア、BOOTHの無料導線はDakePDF結合です。各商品ORIGINALとDAKE Storeの生成済みカタログを参照します。
- Orbitの集計対象はページ内の掲載項目です。Sites 18、Desktop Apps 70、Linked Domains 19、Public Repositories 4、状態別102件（運用67、実験6、保守6、凍結・終了23）。Desktop Appsは公開GitHubの `01_apps/` のフォルダ単位です。販売中の本数とは区別します。
- 横断索引とブランド関係は `peakheadz-project-index`、共通仕様は `peakheadz-standards`、解析の対象・alias・配布設定は `market-observer/00_core/sites.yaml` を参照します。実受信は観測期間ごとに週報・受信証跡で確認します。
- 以下の公開・レビュー記録は、各日付時点の履歴です。

## GOODS — Production / 2026-12-27

- `/goods/` は既存SUZURI店「ユキズ」のグッズと制作背景を紹介する入口です。販売・決済・在庫・発送はSUZURI側で行い、静的ページに価格や商品数を固定しません（最新価格は各カードのSUZURIリンク先）。
- 正本データは `data/goods.json` と既存 `data/profile-catalog.json` のcanonical URL参照。`node scripts/generate-goods.mjs` で `public/goods/index.html` を生成し、`--check` で一致確認します。商品画像は `public/assets/goods/`、CSSは `public/assets/css/goods.css`（`.goods-page` 配下にスコープ）。
- LINEスタンプは審査申請中の事実表示のみ（画像・価格・購入URLなし）。noteは関連する無料記事1本とプロフィールのみ。告知事項は公開済みテキストリンクのみで未公開素材を使いません。
- `/connect` のFEATUREDにGOODS入口を1枚（既存の計測付きリンクには触れず、未登録のdata-mo-ctaも付与しない）。sitemapは `node scripts/generate-sitemap.js`。GOODSページは中央route contract未登録のため解析スクリプトを読み込みません。
- 検証: `node --test tests/connect.test.mjs tests/youtube.test.mjs tests/goods.test.mjs`、各generatorの `--check`。2026-12-27 本人承認（グッズ紹介ページを本番反映）に基づき、`/goods/`・`/connect`入口・sitemapを本番反映。SUZURI/LINE/noteの設定は未変更です。

## PEAKHEADZ top / AdSense removal / OGP — 2026-11-07

TOPは正式ロゴ、`Stay motion.` と3点のブランド表現を維持し、その後に「実務道具、Webサービス、メディア、実験。」を置く。直接navigationは About / Projects / DAKE / START / Connect / Orbit の6件。Information、YouTube、GitHubは削除せず、About / Connect / footer等から到達できる状態を維持する。

AdSense loaderは公開HTMLから撤去し、PEAKHEADZでは使用しない。GA4は明示同意、拒否、GPC、後からの設定変更、Preview隔離を維持する。通常画面では長い内部説明を出さず、`/privacy/` と実際に開く解析設定へ集約する。TOP OGPは正式ロゴから `public/assets/og/peakheadz-og.png` を生成する。依存追加はなく、再生成は `powershell -ExecutionPolicy Bypass -File scripts/generate-peakheadz-ogp.ps1`。

## ユキズ　稼働中 YouTubeリンクハブ — Production / 2026-10-20

候補 `/youtube/` は既存リンク正本 `data/profile-catalog.json` と、参照ID/表示順だけを持つ `data/youtube.json` から静的生成する。紹介アプリの掲載/順序はデータで編集し、`node scripts/generate-youtube.mjs` でHTMLと製品manifestを更新する。既存CONNECT、X、Instagram、Threads、TOP、共通CSS、中央Analyticsは保全する。

`node scripts/generate-youtube.mjs --check`、`node --test tests/connect.test.mjs tests/youtube.test.mjs` で検証。手順・Preview境界は [YouTube実装記録](docs/youtube/IMPLEMENTATION.md)、[リンク確認](docs/youtube/LINK_VERIFICATION.md)、[Publisher経路設計](docs/youtube/PUBLISHER_ROUTE_DESIGN.md) を参照。PR #18のiPhone確認と本番公開承認に基づき、既存Pages mainで公開。YouTubeプロフィールの実設置・公開確認とPublisher証跡登録は別工程。新ページはnoindex、sitemap未掲載、タグ/JS/解析送信なし。

## PEAKHEADZ Production / consented observation — 2026-10-09

/connect and all nine brand routes are public after #14/#15. Owner-approved Production-only measurement package is pinned to central d7efc37; Preview and Lite reporting remain disabled. Consent, GPC, withdrawal and exact route gates remain. Real receipt/processing/mapping are separate evidence, not inferred from deployment. AdSense loader is removed; Preview-only CSP isolation remains. See docs/connect/OBSERVER_ONBOARDING.md and central docs/PEAKHEADZ_PRODUCTION_ACTIVATION.md. Historical Preview-only sections below describe prior stages.

## PEAKHEADZ CONNECT v1.0 — 2026-10-08

`/connect` はSNSと公開作品への独立した入口。既存TOP、About、Information、Projects、Orbit、SNS別入口は維持する。黒・青・白と正式ロゴを使用し、HTMLのみでも全リンクが使える。

- リンクURLの正本は既存 `data/profile-catalog.json`。CONNECT用の公開状態・説明・確認日・順序を各項目の `connect` に追加した。既存 `name` / `url` / `source` の意味は維持する。
- `data/connect.json` は表示する参照IDのみを選ぶ。URLを重複管理しない。注目作品は台帳の `connect.featured` で切り替える。
- `data/connect.json` の `featuredPickIds` はFEATURED先頭に置く注目導線（START制作記録・Dake名刺管理 for Notion）を参照する。中央 `sites.yaml` の `peakheadz_brand` `/connect` 固定CTAと `aliases.cta_ids` に登録し、`connect_featured` グループの `cta_id` で区別する（`start_ai_nurtures_ai` / `dake_notion_card`）。runtimeは `python tools/site.py install --target-id peakheadz_site --site-root <peakheadz-site>` で正規exportし、`data-mo-cta` / `data-placement` を付ける。同意・送信先は既存のまま、計測は同意後の `cta_click` のみで購入因果は推定しない。ヒーローCTAは「作品・道具を見つける」→FEATURED、「制作記録を読む」→START記事の順、FEATUREDはFOLLOWより前に置く。ヒーローのSTARTリンクはカードと同じURLのため計測属性を付けず二重計測しない。
- SNS追加は台帳へ公開確認済み項目を追加し、表示IDへ登録する。`active` はURL・確認日・出典必須。`planned` は `announcementApprovedAt` 必須・URL禁止・クリック不可。`hidden` は公開HTMLへ出力しない。公開予定の登録は現在0件。
- 生成: `node scripts/generate-connect.mjs`。確認: `node scripts/generate-connect.mjs --check`、`node --test tests/connect.test.mjs`。サイトマップ: `node scripts/generate-sitemap.js`。生成物もcommitする。Pagesの既存build設定は変更しない。
- ローカル確認: `node scripts/preview-connect.mjs` → `http://127.0.0.1:8788/connect`。ブラウザ検証は `node scripts/check-connect-browser.mjs <既存playwright-coreの絶対パス> <Chromium実行ファイルの絶対パス>`。依存の新規導入は不要。
- 計測送信は無効。中央 `peakheadz_brand` の本体5ページ・CONNECT・SNS入口3ページをexact routeとして登録し、既存runtime / Consentへ接続した。独自connect_*イベントは撤去し、page_view / cta_clickと台帳の固定IDを使う。Preview・Production・reportingはすべて停止。中央生成物は正本からpeakheadz_site targetだけexportする。IT Support / STARTの契約は維持。[接続・監査記録](docs/connect/OBSERVER_ONBOARDING.md)。
- CONNECTは通常index対象。canonicalは `https://peakheadz.com/connect`、OGP/Xは正式ロゴを使用。今回の対象はfeature branchとPreviewまで。本番mainへのmerge・Production公開は未実施。

## SNS profile entries — Preview only / 2026-09-30

Instagram is tool-first; Threads is making/reading-first. Both use @peakheadz. X is the author’s cross-brand personal entrance. Brand stream binding remains pending; frozen IT Support and quiet workflow are unchanged. README remains the brand entrypoint; no ORIGINAL is created.

Two/three media configurations in data/profile-pages.json select approved reference IDs and order. One template per brand generates plain HTML: node scripts/generate-profile-pages.cjs; add --check to verify. No runtime product CMS/Publisher integration. Noindex,follow; sitemap excluded; exact slash canonicals with slashless 301. Footer stays in document flow; author signature is inside main and copyright is not a link/event. Canonical route_contracts keep every new route production-disabled, including saved consent/Preview query. Human Review is pending; commit/push/Preview do not authorize merge, Production or live measurement. [Phase 0](docs/SNS_PROFILE_PHASE0.md).

Rollback: revert only this feature’s site commit and paired central contract after any separately approved release; never reset unrelated history. Existing public assets and child Core remain outside scope.

## START Public Launch — 2026-09-08

STARTの本番公開に合わせ、TOPの既存navigationへ通常テキストリンクを1つ追加。表示はSTART、接続先は https://start.peakheadz.com/ 。既存の階層・CSS・JavaScript・analyticsを変更しない。IT Support / quiet workflowの凍結を維持。SERPの四surface責任分担は docs/serp-conquest/README.md を参照。

# サイト運用

## Phase 2仕様の検討履歴

Content OS: specified。START: planned / not implemented。Market Observer v2: specified / runtime not implemented。Consent UI v2: specified / migration pending。今回の変更はREADMEとSERP仕様だけで、public、runtime、sitemap、Productionには反映しない。

STARTの予定URLはhttps://start.peakheadz.com/。本工程ではpeakheadz-start-site、Cloudflare projectを作成せず、DNSを接続しない。公開リンクや公開索引への追加は将来の別工程で判断する。

横断ルールはpeakheadz-project-index、明示されたORIGINAL.mdはsiteブランド・製品仕様、READMEは現在状態・技術・deploy/保守、専門正本は当該領域のみを扱う。START仕様は同indexのrules/PEAKHEADZ_START_SPEC.md、制作循環はrules/CONTENT_OS_RULE.md、優先順位の詳細はrules/CANONICAL_AUTHORITY.mdを参照する。

## サイト役割

PEAKHEADZは、菊田幸彦がつくる実務道具、Webサービス、メディア、実験を束ねる活動母体。特定のサービス会社ではなく、現在動いている代表作と、実験・履歴を静かにつなぐ。

## SERP CONQUEST 正本

- `docs/serp-conquest/README.md` を、`peakheadz.com`、`start.peakheadz.com`、`tools.dakeapp.com`、`yukihikokikuta.com` の四surfaceを横断する大規模サープコンクエストの正本とする。
- DAKEの中心思想、四surfaceの役割、過去の公開候補・実装順（検討履歴）、重複禁止、計測方針を同文書で管理する。
- 四surfaceの役割、URLの責任、SERP公開順、相互リンク方針を変更する場合は、同文書を先に更新する。
- PEAKHEADZ本体は一般検索キーワードの大量獲得を担当せず、活動母体としてPEAKHEADZ、ピークヘッズ、菊田幸彦との関係を受け止める。
- 具体的な検索需要はDAKE、しまりす不動産、NICE SKILL、NICE KIP、Japan Memory Laneなど、それぞれのブランド・プロジェクトが受け持つ。
- しまりす不動産の中古戸建検索は `docs/serp-conquest/SHIMARISU_SERP_CONQUEST_2.md` を専門正本とし、既存記事優先・少数公開・地域一次資料優先で運用する。
- 菊田幸彦のPerson Entity正本IDは `https://yukihikokikuta.com/#person`。PEAKHEADZは同一人物ではなく、既存のOrganization `founder` 関係を維持する。

## 世界観

合言葉は "Stay motion."。TOPは作品一覧や販売ページにせず、PEAKHEADZという場所へ入る静かな玄関として保つ。

## 代表作を追加した際の記録

- TOPは静かな玄関のまま、Projectsで現在の代表的な活動を扱う。DAKEの直後にNICE SKILL、Japan Memory Laneを置き、色やバッジで強調しない。
- ORBITではNICE SKILLを、NICE KIPとは別の運用中の活動・作品群として扱う。代表例だけを添え、satellite全量はNICE SKILLの `/works/` に委ねる。
- Japan Memory Laneは「七枚を巡り、一枚だけ持ち帰り、残りを還す」独立した作品世界として扱う。
- この更新はfeature branch / Draft PRでHuman Reviewを待つ。承認前にmain mergeやProduction公開へ進めない。

### ORBIT集計と確認範囲（2026-09-23）

- Web Sites = Sitesセクションの16項目（削除済みの記録・まとめ項目も1行として含む）。Desktop Apps = DAKE Seriesの61項目。サイト全体の現役総数ではない。
- Domains = Sites / Practical Tools内のサイトリンクの異なるhostname数17。GitHub・SNS・BOOTHは除外し、Worksとrootは同一hostにまとめる。稼働確認済みドメイン数ではない。
- Repositories = 全カテゴリのGitHubリンクに明示された異なるowner/repo数15。tree / releaseの違いは重複計上しない。
- Status Entries = `.orbit-section` 内のarticle数86。Nowは除外、カテゴリ間の再掲は含む。表示badgeのclassで運用中59・実験中11・保守中8・凍結8（過去・削除済みを含む）を数える。DAKEのdata-statusだけを使わない。
- 代表例はTHANKS / HANDSHAKE / MIDDLE / HUG / SKY。各正本の公開記録と正式URLのHTTP 200、NICE SKILL `/works/` 掲載を確認。KOUKANはpublic-use HOLD、差し入れです。は参照checkoutに公開完了証跡がないため、今回の代表例から外した（作品自体の状態変更ではない）。
- NICE KIPは従来の保守中とURLを維持。`nicekip.yukihikokikuta.com` はこの環境で名前解決できず要確認。DNSや別サイトへの差し替えは行わない。

## 技術構成

- 静的 HTML / CSS
- 静的ファイル: `public/`
- 公開索引: `public/index.html`, `public/about.html`, `public/information.html`, `public/projects/index.html`, `public/orbit/index.html`
- 凍結保持: `public/quiet-workflow/index.html`, `public/it-support/`
- CSS: `public/assets/css/style.css`
- 画像: `public/assets/`
- Cloudflare Pages Build output directory: `public`
- Cloudflare 設定: `wrangler.toml`
- Cloudflare Pages で静的公開

## 触ってよい範囲

- 本文、リンク、Selected Works / Projects / Orbit の活動情報更新
- `public/assets/css/style.css` の軽微な表示調整
- `public/assets/` 内のロゴ・写真の差し替え
- README の運用ルール更新

## 触らない範囲

- PEAKHEADZ の屋号、基本トーン、"Stay motion." の軸
- 本番ドメイン `peakheadz.com`
- GitHub remote / Cloudflare Project 設定
- 外部リンクの削除や意味変更

## deploy手順

以下はProduction変更が明示承認された工程だけに適用する。監査・仕様工程はfeature branchへ目的ファイルだけcommit/pushし、Draft PRまで。main merge/pushやProduction deployへ進まない。

1. 変更前にこの README を読む。
2. `git status` で既存変更を確認する。
3. 変更後に表示確認を行う。
4. 変更ファイルを明示して `git add` する。
5. `git commit -m "Update peakheadz site"`
6. `git push origin main`
7. Cloudflare Pages のデプロイ完了を確認する。

## Cloudflare Pages 確認メモ

- Cloudflare Pages project name: `peakheadz-site`
- Build command: none / 空欄
- Build output directory: `public`
- Production branch: `main`
- favicon / manifest は `public/assets/favicon/` を公開元にする。
- Pages構成と favicon 構成は衝突していない。

## 次にやること

- `information.html` の Selected Works は、現在動いている代表作に絞って更新する。
- 関連サイトが増えたらリンクと README を同時に更新する。

## quiet workflow design

- `/quiet-workflow/` は凍結中。URLは200で保持するが、`noindex,follow` とし、sitemapと現在活動の内部導線から外す。
- ページ内容は将来再開できる状態で保管し、新規受付中には見せない。

## 小さい会社のIT係

- `/it-support/` と配下ページは凍結中。既存URLは200で保持するが、`noindex,follow` とし、sitemapと現在活動の内部導線から外す。
- 過去の料金・地域・連絡方法・計測記録は、再開判断に備えて削除せず保管する。
- STARTは制作代行・個別IT支援ではない。旧IT Support archiveをテンプレート・営業導線として再利用しない。START追加を理由にindex化、sitemap復帰、service CTA復活、case導線復活を行わない。計測がactiveでもpublic_lifecycleはfrozenのまま。
- Googleビジネスプロフィールの変更正本は `docs/google-business-profile/` に置く。実際のプロフィール変更や分析IDの設定は人間確認後に行う。

## favicon / app icon

- favicon assets: `/assets/favicon/`
- SVG, ICO, apple-touch-icon, 192px / 512px PNG, and `site.webmanifest` を配置する。
- HTML head には favicon / apple-touch-icon / manifest / theme-color を設定する。
- 仮アイコンは後から差し替え可能。小サイズでの識別性と静かな空気感を優先する。
## sitemap / robots

- 新しい公開HTMLページを追加したら `sitemap.xml` にURLを追加する。
- 検索に出したくないページは `sitemap.xml` に入れない。
- `robots.txt` の Sitemap URL が本番ドメインを指しているか確認する。
- GitHub push後、Cloudflare反映後に `/sitemap.xml` と `/robots.txt` を確認する。
- 生成する場合は `node scripts/generate-sitemap.js` を実行する。npm build化は不要。


## ORBIT

- URL: `/orbit/`
- PEAKHEADZの活動軌道を置くページ。
- リンク集、営業LP、実績紹介ではなく、運用中・実験中・保守中・凍結を同じ景色として扱う。
- トップからは強いCTAにせず、静かなnav導線として置く。
- サイト、DAKE、SHIMARISU、BRAINZ、OIKAWA、QPSC、Archivesを並べる。
- DAKE Series は `DAKE_series/01_apps/` の実フォルダを基準に全量表示する。省略してチップ化しない。
- 数字は更新時点の正本基準でよい。リアルタイム集計ではなく、確認できた実数を置く。
- 新しい活動を追加したら、必要に応じて `/orbit/` と `sitemap.xml` を更新する。

## DAKE GAMES

- URL: `https://games.dakeapp.com/`
- Treat as a quiet side path for DAKE games and playable experiments.
- Add it through ORBIT / Information rather than making it a top-page CTA.

## DAKE_WEB_META

```json
{
    "site_key":  "peakheadz-site",
    "display_name":  "PEAKHEADZ",
    "repo_name":  "peakheadz-site",
    "domain":  "peakheadz.com",
    "cloudflare_project":  "peakheadz-site",
    "site_type":  "static",
    "has_functions":  false,
    "has_openai_api":  false,
    "health_url":  "",
    "production_url":  "https://peakheadz.com",
    "status":  "active",
    "category":  "PEAKHEADZ",
    "show_on_dashboard":  true
}
```

## IT support archive record

- 佐倉市・印西市・成田市の地域ページと3つのサービスページは、過去の実装記録として保持する。
- 2026年の情報設計再編後はすべて凍結し、`noindex,follow` としてsitemapから除外する。
- 料金・連絡方法・実例・市場観測・GBPの正本は `docs/it-support/` と `docs/google-business-profile/` に分離している。
- 事例ページは会社名・写真・説明の掲載承諾がpendingのため、引き続き `noindex,follow` とする。

<!-- social-video-studio-canonical-v1 -->

## 動画制作・素材管理

動画制作・収録素材・本人採用状態・制作履歴の正本は **Social Video Studio** です。製品仕様はこのrepoの既存正本、投稿・予約・公開結果はPublisherを参照します。

Studio検索用の製品識別子：`peakheadz_portfolio`。

ローカルで同じ作業フォルダ配下にStudioを置き、`../social-video-studio/VIDEO_REGISTRY.md`、`../social-video-studio/registry/catalog.html`、`../social-video-studio/registry/videos.json` を参照してください。中央StudioのGitHub remoteは未設定のため、GitHub上の中央リンクは未設定です。製品repoへ動画や制作履歴を複製しません。
