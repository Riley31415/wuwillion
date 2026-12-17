// Both pages' (index.html, embed.html): the error boxes, and the dev server's hot reload.

// any uncaught error, a load-time data check's included, shows in a red box with its stack; a click copies and
// selects it, and a press anywhere else clears them all
(function () {
  const list = document.createElement("div");
  list.className = "errors";
  function show(error) {
    const text = error && error.stack ? String(error.stack) : String(error);
    const box = document.createElement("pre");
    box.className = "error-box";
    box.textContent = text;
    box.title = "Click to copy";
    box.addEventListener("click", () => {
      void navigator.clipboard.writeText(text);
      getSelection().selectAllChildren(box);
    });
    list.append(box);
    if (!list.isConnected) document.body.append(list);
  }
  addEventListener("pointerdown", (e) => {
    if (list.isConnected && !e.target.closest(".error-box")) {
      list.replaceChildren();
      list.remove();
    }
  }, true);
  addEventListener("error", (e) => show(e.error || e.message));
  addEventListener("unhandledrejection", (e) => show(e.reason));
})();

// hot reload: poll dev.py's /__livereload, reload on change; a 404 means another host, so stop
(function () {
  let last = null;
  const timer = setInterval(async () => {
    try {
      const res = await fetch("/__livereload", { cache: "no-store" });
      if (res.status === 404) {
        clearInterval(timer);
        return;
      }
      const stamp = await res.text();
      if (last !== null && stamp !== last) location.reload();
      last = stamp;
    } catch (e) { /* server restarting */ }
  }, 500);
})();
