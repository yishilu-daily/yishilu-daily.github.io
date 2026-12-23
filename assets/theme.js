(function () {
  var root = document.documentElement;
  var button = document.querySelector("[data-theme-toggle]");

  function theme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function apply(next) {
    if (next === "dark") root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");
    try {
      localStorage.setItem("yishilu-theme", next);
    } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "dark" ? "#1c1916" : "#f6f2ec");
    if (!button) return;
    var dark = next === "dark";
    button.setAttribute("aria-pressed", dark ? "true" : "false");
    button.setAttribute("aria-label", dark ? "切換為淺色模式" : "切換為深色模式");
    button.textContent = dark ? "淺色模式" : "深色模式";
  }

  apply(theme());
  if (button) {
    button.addEventListener("click", function () {
      apply(theme() === "dark" ? "light" : "dark");
    });
  }
})();
