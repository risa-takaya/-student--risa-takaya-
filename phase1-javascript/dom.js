const title = document.getElementById("title");
title.textContent = "JavaScriptで書き換えました";

const list = document.getElementById("list");

const item1 = document.createElement("li");
item1.textContent = "ケチャップ";

const item2 = document.createElement("li");
item2.textContent = "マヨネーズ";

list.appendChild(item1);
list.appendChild(item2);

                    
