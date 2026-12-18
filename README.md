# お天気アプリ（Next.js版）

課題4のお天気アプリを、Next.js（App Router）で組み直したものです。

## デプロイURL
https://koki1115.github.io/kadai05-refactor/

## 内容
- 7都市（東京・横浜・大阪・名古屋・札幌・福岡・那覇）から選んで、現在の気温・天気・風速と、あと3日の予報を表示
- 天気データは Open-Meteo（APIキー不要）から取得
- 「更新」ボタンで取り直し。取得に失敗したときは、画面にやり方つきのメッセージを出す

## 工夫した点
- 課題4は document.getElementById で画面を書き換えていたが、今回は React の state（都市・天気データ・状態）だけを持ち、画面は state から描くようにした
- 都市を変えた時・更新を押した時の取得は useEffect にまとめ、古い通信の結果が後から画面に出ないよう cancelled フラグで止めた
- 画面に出す文字は React が自動でエスケープするため、innerHTML を使わずに済む
- 静的書き出し（output: "export"）にして、GitHub Pages にそのまま置けるようにした

## 難しかった点・次にやりたいこと
- GitHub Pages は /kadai05-refactor/ 配下で動くため、basePath の設定が必要だった
- 次は、取得結果のキャッシュと、429（回数制限）のときの表示を足したい

## 使った技術
Next.js 15 / React 19 / Open-Meteo API / GitHub Pages
