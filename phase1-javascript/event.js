
const nameInput = document.getElementById("nameInput");
const counter = document.getElementById("counter");
const message = document.getElementById("message");

nameInput.addEventListener("input", function () {
  const text = nameInput.value;
  const count = text.length;

  counter.textContent = "現在" + count + "文字";

  if (count > 10) {
    message.textContent = "10文字以内にしてください";
  } else {
    message.textContent = "OK";
  }
});
