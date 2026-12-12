
const input = document.getElementById("todoInput");
const addButton = document.getElementById("addButton");
const todoList = document.getElementById("todoList");

addButton.addEventListener("click", function () {
  const text = input.value;

  if (text === "") {
    return;
  }

  const item = document.createElement("li");
  item.textContent = text;

  
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "削除";

  
  deleteButton.addEventListener("click", function () {
    item.remove();
  });

  item.addEventListener("click", function () {
  if (item.style.textDecoration === "line-through") {
    item.style.textDecoration = "none";
  } else {
    item.style.textDecoration = "line-through";
  }
});
  
  item.appendChild(deleteButton);

 
  todoList.appendChild(item);

  input.value = "";
});
