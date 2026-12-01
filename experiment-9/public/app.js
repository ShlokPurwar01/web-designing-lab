const message = document.querySelector("#message");
async function send(url, data) {
  const response = await fetch(url, { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(data) });
  const result = await response.json(); message.textContent = result.message || "Request complete.";
}
document.querySelector("#register").addEventListener("submit", e => {
  e.preventDefault(); send("/api/register", Object.fromEntries(new FormData(e.target)));
});
document.querySelector("#login").addEventListener("submit", e => {
  e.preventDefault(); send("/api/login", Object.fromEntries(new FormData(e.target)));
});
document.querySelector("#profile").addEventListener("click", async () => {
  const r = await fetch("/api/profile"); const data = await r.json();
  message.textContent = r.ok ? `Welcome, ${data.name} (${data.email})` : data.message;
});
document.querySelector("#logout").addEventListener("click", () => send("/api/logout", {}));