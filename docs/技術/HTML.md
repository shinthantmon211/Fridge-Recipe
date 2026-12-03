
## index.html の役割 / The role of index.html

index.html は画面の見た目だけを作る。ボタンを押したときの動きは script.js が担当する。 index.html only defines what the screen looks like. script.js decides what happens when a button is pressed.

JS と CSS は次の2行でつなぐ。`<link>` がないと、style.css を書いてもブラウザは読み込まない。 I connect JS and CSS with these two lines. Without the `<link>` line, the browser never loads style.css.

```html
<link rel="stylesheet" href="style.css" />
<script src="script.js"></script>
```

## 使ったタグ / Tags I used

`<input>` は文字を入力する欄、`<button>` はボタン、`<p>` は段落。 `<input>` is a text box, `<button>` is a button, and `<p>` is a paragraph.

`<ul>` は番号なしのリスト、`<ol>` は番号つきのリストで、中の1行は `<li>` で書く。 `<ul>` is a bulleted list and `<ol>` is a numbered list. Each line inside is an `<li>`.

`<p>` の中に `<li>` は入れられないので、リストを表示するときは `<ul>` を使う。 A `<li>` cannot go inside a `<p>`, so I used a `<ul>` to show lists.

`<ol>` は番号を自動でつける。調理手順の「1. 2. 3.」は Gemini ではなく `<ol>` がつけている。 `<ol>` adds numbers automatically. The "1. 2. 3." in the cooking steps comes from `<ol>`, not from Gemini.

## アプリの画面と id / Screen parts and their ids

```html
<input id="item" placeholder="食材名" />
<button id="add">追加</button>
<ul id="list"></ul>

<button id="search">レシピを探す</button>
<p id="result"></p>
<ul id="recipes"></ul>
<ol id="steps"></ol>
```

`item` は食材の入力欄、`list` は食材のリスト、`result` は注意や読み込み中やエラーの表示、`recipes` は料理名3つ、`steps` は作り方。 `item` is the ingredient input, `list` is the ingredient list, `result` shows messages, loading text, and errors, `recipes` holds the three dish names, and `steps` holds the cooking steps.

`item`（入力欄）と `list`（リスト）は間違えやすいので、迷ったら index.html を開いて確認する。 I mixed up `item` (the input) and `list` (the list), so when I am unsure I open index.html and check.

## id と class / id vs class

id は1つの要素だけにつける名前。class はグループや状態を表す名前で、あとから付けたり外したりできる。 An id names one single element. A class names a group or a state, and it can be added or removed later.

CSS では id を `#recipes`、class を `.selected` と書く。JS では id を `getElementById("recipes")` で探し、class は `classList.add("selected")` で付ける。 In CSS an id is written `#recipes` and a class `.selected`. In JS I find an id with `getElementById("recipes")` and add a class with `classList.add("selected")`.

## HTML の id と JS の変数は別物 / HTML ids are not JS variables

`getElementById()` は HTML の id だけを探す。JS の変数名（たとえば `memo`）を渡しても見つからず、`null` が返ってエラーになる。 `getElementById()` only searches HTML ids. If I pass a JS variable name such as `memo`, it finds nothing, returns `null`, and the next line throws an error.

```javascript
document.getElementById("memo");    // null（HTML に id="memo" はない / no id="memo" in the HTML）
document.getElementById("result");  // <p id="result">
```

## HTML ファイルとブラウザの中の状態 / The file vs what the browser shows

`<li>` は JS が実行中に作って追加するので、HTML ファイルには空の `<ul id="recipes"></ul>` だけを書いておけばいい。 JS creates and adds the `<li>` elements while the app runs, so the HTML file only needs an empty `<ul id="recipes"></ul>`.

`selected` のような class も HTML に直接書かず、クリックしたときに JS で付ける。 Classes like `selected` are not written in the HTML. JS adds them when the user clicks.


```bash
npx wrangler pages dev public
```

# 12/3
## お気に入りの HTML / HTML for favorites

お気に入りボタン、見出し、リストを追加した。見出しはリストの上に置く。
I added a favorite button, a heading, and a list. The heading goes above the list.

```html
<button id="favorite">お気に入りに追加</button>
<h2>お気に入り</h2>
<ul id="favorites"></ul>
```

`<ul>` の中身は JavaScript が `<li>` を作って入れるので、HTML には何も書かない。最初に「お気に入り」という文字を `<ul>` の中に書いてしまったが、それはリストの項目ではない。
JavaScript creates the `<li>` elements, so the `<ul>` stays empty in the HTML. At first I wrote the word "お気に入り" inside the `<ul>`, but that text is not a list item.

`<h2>` は `<h1>` より小さい見出し。
`<h2>` is a smaller heading than `<h1>`.

## カンマでセレクタをまとめる / Grouping selectors with commas

お気に入りのリストを、レシピの候補と同じカード型のデザインにした。同じ CSS を2回書かずに、カンマで2つのセレクタをまとめた。こうしておけば、あとで色を変えるときも1か所を直せばいい。
I gave the favorites list the same card design as the recipe list. Instead of writing the same CSS twice, I grouped the two selectors with a comma, so a later color change only needs one edit.

```css
#recipes li,
#favorites li {
  background: white;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  cursor: pointer;
}

#list button,
#favorites button {
  background: #e0e0e0;
  color: #555;
  padding: 2px 8px;
  font-size: 12px;
  margin-left: 8px;
}

h1,
h2 {
  color: #ff7043;
}
```

## スペースとカンマの違い / Space vs comma

スペースは「〜の中の」、カンマは「〜と」という意味。`#recipes li` は recipes の中の li、`#recipes, #favorites` は recipes と favorites の両方。
A space means "inside of" and a comma means "and". `#recipes li` is the li inside recipes, and `#recipes, #favorites` selects both recipes and favorites.

カンマで区切ったセレクタは、それぞれ別のものとして読まれる。`#recipes, #favorites li` と書いたら、`li` は後ろの `#favorites` にしかつかず、前の `#recipes` は `<ul>` 全体になった。その結果、レシピ一覧が1枚の大きなカードになってしまった。カンマの両側は省略せずに書く。
Each selector between commas is read on its own. When I wrote `#recipes, #favorites li`, the `li` only applied to `#favorites`, and `#recipes` meant the whole `<ul>`. The recipe list turned into one big card. I write both sides of the comma in full.

```css
#recipes, #favorites li { }      /* recipes の ul 全体と favorites の li / the whole recipes ul and the favorites li */
#recipes li, #favorites li { }   /* 両方の li / the li in both */
```