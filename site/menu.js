/* 手机端顶部导航折叠：点击「菜单 ▼」展开 / 收起导航 */
(function () {
  "use strict";
  var btn = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");
  if (!btn || !nav) return;
  function set(open) {
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) nav.classList.add("open"); else nav.classList.remove("open");
    btn.setAttribute("aria-label", open ? "收起导航菜单" : "展开导航菜单");
  }
  btn.addEventListener("click", function () {
    set(btn.getAttribute("aria-expanded") !== "true");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") set(false);
  });
  /* 点击菜单里的链接后自动收起（当前页锚点也收起） */
  nav.addEventListener("click", function (e) {
    var t = e.target;
    if (t && t.closest && t.closest("a")) set(false);
  });
  /* 窗口拉宽到桌面尺寸时恢复默认（桌面端导航始终显示） */
  if (window.matchMedia) {
    var mq = window.matchMedia("(min-width: 721px)");
    var onChange = function () { if (mq.matches) set(false); };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }
})();
