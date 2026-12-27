/* 百度统计：访问量（PV/UV） + 下载点击事件（事件类别：下载，操作：文件名，标签：页面位置） */
(function () {
  var _hmt = window._hmt = window._hmt || [];
  var hm = document.createElement("script");
  hm.src = "https://hm.baidu.com/hm.js?b74a1772548123b8c4382fb33b28e38b";
  var s = document.getElementsByTagName("script")[0];
  s.parentNode.insertBefore(hm, s);

  /* 记录所有指向 /files/*.zip 的下载点击（包括弹窗里动态生成的直链按钮） */
  document.addEventListener("click", function (e) {
    var t = e.target;
    var a = t && t.closest ? t.closest("a[href]") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var m = href.match(/(?:^|\/)files\/([^\/?#]+)/);
    if (!m) return;
    var file = m[1];
    var where = "其他";
    if (a.closest("#dlChannels")) where = "首页下载弹窗";
    else if (a.closest("#grid")) where = "首页游戏库";
    else if (a.closest("#direct")) where = "首页直链专区";
    else if (a.closest("#libGrid")) where = "游戏库页面";
    else if (a.closest("#dlBody")) where = "直链下载页面";
    try { _hmt.push(["_trackEvent", "下载", file, where]); } catch (err) {}
  }, true);
})();
