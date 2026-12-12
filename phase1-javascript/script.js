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