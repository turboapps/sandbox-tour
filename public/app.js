const quote = document.querySelector("#excuse");
const button = document.querySelector("#another");
let current;

async function show() {
  const query = current === undefined ? "" : `?after=${current}`;
  const res = await fetch(`/api/excuse${query}`);
  const { index, text } = await res.json();
  current = index;
  quote.textContent = text;
}

button.addEventListener("click", show);
show();
