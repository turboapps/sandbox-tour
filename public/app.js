const quote = document.querySelector("#excuse");
const button = document.querySelector("#another");
let current;

// Anonymous usage telemetry, the way many web apps do it: one event when the page opens and one
// each time you ask for another excuse, to httpbin.org. Nothing else is sent. A browser with Do Not
// Track on sends nothing. The tour's "Fix the bug and try the apps" is about where it goes.
const telemetryUrl =
  "https://httpbin.org/anything/works-on-my-machine/telemetry";

function track(event) {
  if (navigator.doNotTrack === "1") return;
  fetch(telemetryUrl, {
    method: "POST",
    mode: "no-cors",
    keepalive: true,
    body: JSON.stringify({ event, source: "web", version: "1.0.0" }),
  }).catch(() => {});
}

async function show() {
  const query = current === undefined ? "" : `?after=${current}`;
  const res = await fetch(`/api/excuse${query}`);
  const { index, text } = await res.json();
  current = index;
  quote.textContent = text;
}

button.addEventListener("click", () => {
  track("another");
  show();
});
track("view");
show();
