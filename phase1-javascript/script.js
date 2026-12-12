// 要素の文字を書き換える
const title = document.getElementById("title");
title.textContent = "JavaScriptで書き換えました";

// 要素のスタイルを変える
title.style.color = "red";

// 要素を追加する
const list = document.getElementById("list");
const item = document.createElement("li"); // 新しいli要素を作る
item.textContent = "ぶどう";               // 文字を入れる
list.appendChild(item);                    // listの子として追加する

// 要素を削除する
const notice = document.getElementById("notice");
notice.remove(); // この要素をページから取り除く

// クリックイベント
const button = document.getElementById("changeBtn");
const message = document.getElementById("message");

button.addEventListener("click", function () {
  // ボタンがクリックされたら、段落の文字を書き換える
  message.textContent = "ボタンが押されました";
});

// 入力イベントとフォームの値
const input = document.getElementById("nameInput");
const counter = document.getElementById("counter");

input.addEventListener("input", function () {
  // 入力されるたびに、文字数を数えて表示する
  counter.textContent = input.value.length + " 文字";
});