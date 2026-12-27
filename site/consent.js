/* 入站须知：首次进入本站时弹出「免责声明与用户协议」，同意后通过 localStorage 记住 */
(function () {
  "use strict";
  var KEY = "splash_consent_v1";
  var accepted = false;
  try { accepted = window.localStorage.getItem(KEY) === "1"; } catch (e) {}
  if (accepted || window.__splashConsentLoaded) return;
  window.__splashConsentLoaded = true;

  function build() {
    var mask = document.createElement("div");
    mask.className = "consent-mask";
    mask.id = "consentMask";
    mask.setAttribute("role", "dialog");
    mask.setAttribute("aria-modal", "true");
    mask.setAttribute("aria-labelledby", "consentTitle");
    mask.innerHTML =
      '<div class="consent-box">' +
        '<div class="consent-kicker">NOTICE · 入站须知</div>' +
        '<h2 id="consentTitle">免责声明与用户协议</h2>' +
        '<p class="consent-lead">欢迎来到水溅跃研究所！进入本站前，请阅读并同意以下内容：</p>' +
        '<ul class="consent-list">' +
          '<li>本站是<strong>非商业性的宝可梦 GBA 爱好者站点</strong>，与任天堂、GAME FREAK、Creatures、The Pokémon Company 没有任何关联，也未获得其授权或认可。</li>' +
          '<li>站内资源均<strong>收集于互联网或由网友投稿</strong>，仅供学习、交流与怀旧体验，请于下载后 <strong>24 小时内删除</strong>，并支持购买正版。</li>' +
          '<li>使用本站即表示你已阅读并同意<a href="/disclaimer.html" target="_blank" rel="noopener">《免责声明》</a>与<a href="/terms.html" target="_blank" rel="noopener">《用户协议》</a>，并了解<a href="/copyright.html" target="_blank" rel="noopener">《版权投诉》</a>与<a href="/privacy.html" target="_blank" rel="noopener">《隐私政策》</a>。</li>' +
          '<li>如不同意上述任何内容，请选择「不同意并离开」，停止使用本站。</li>' +
        '</ul>' +
        '<div class="consent-btns">' +
          '<button type="button" class="consent-btn primary" id="consentAccept">同意并进入</button>' +
          '<button type="button" class="consent-btn ghost" id="consentDecline">不同意并离开</button>' +
        '</div>' +
        '<p class="consent-note">点击「同意并进入」后，本提示将不再重复出现（清除浏览器网站数据后会再次提示）。</p>' +
      '</div>';
    return mask;
  }

  function show() {
    if (document.getElementById("consentMask")) return;
    var mask = build();
    document.body.appendChild(mask);
    var prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.classList.add("consent-lock");
    var okBtn = mask.querySelector("#consentAccept");
    var noBtn = mask.querySelector("#consentDecline");

    function onKey(e) {
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); return; }
      if (e.key === "Tab") {
        if (e.shiftKey && document.activeElement === okBtn) { e.preventDefault(); noBtn.focus(); }
        else if (!e.shiftKey && document.activeElement === noBtn) { e.preventDefault(); okBtn.focus(); }
        return;
      }
      /* 弹窗打开时屏蔽页面级快捷键（如 / 聚焦搜索） */
      e.stopPropagation();
      if (e.key === "/") { e.preventDefault(); }
    }
    function close() {
      document.body.style.overflow = prevOverflow;
      document.documentElement.classList.remove("consent-lock");
      document.removeEventListener("keydown", onKey, true);
      if (mask.parentNode) mask.parentNode.removeChild(mask);
    }
    okBtn.addEventListener("click", function () {
      try { window.localStorage.setItem(KEY, "1"); } catch (e) {}
      close();
    });
    noBtn.addEventListener("click", function () {
      try { window.localStorage.removeItem(KEY); } catch (e) {}
      window.location.href = "/leave.html";
    });
    document.addEventListener("keydown", onKey, true);
    requestAnimationFrame(function () { mask.classList.add("on"); });
    try { okBtn.focus(); } catch (e) {}
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show);
  else show();
})();
