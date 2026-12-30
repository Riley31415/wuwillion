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

// hot reload: dev.py's /__reload tells of a change while the tab is seen; a 404 means another host, and ends it
(function () {
  let last = null, events = null;
  const listen = () => {
    events?.close();
    events = null;
    if (document.hidden) return;
    events = new EventSource("/__reload");
    events.onmessage = ({ data }) => {
      last ??= data;
      if (data !== last) location.reload();
    };
  };
  document.addEventListener("visibilitychange", listen);
  listen();
})();
