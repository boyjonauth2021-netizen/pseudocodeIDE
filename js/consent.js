/* Lightweight cookie notice for pseudocode-web.com.
   Sits in the normal page flow at the top of the page (never fixed or floating), so it cannot cover
   the editors or the Run buttons. It does not touch any IDE code.
   NOTE: for visitors in the EEA, UK and Switzerland, Google requires a Google-certified CMP.
   Turn on the European regulations message in AdSense > Privacy & messaging; that message handles
   consent for ads. This notice only informs visitors and links to the privacy policy. */
(function () {
  var KEY = "pw_cookie_notice_ok_v1";
  try { if (window.localStorage && localStorage.getItem(KEY) === "1") return; } catch (e) {}
  function show() {
    if (document.getElementById("pw-consent")) return;
    var bar = document.createElement("div");
    bar.id = "pw-consent";
    bar.className = "pw-consent";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Cookie notice");
    bar.innerHTML = '<div class="pw-consent-inner"><span>This site uses cookies from Google for analytics and advertising. ' +
      'Your code never leaves your browser. <a href="/privacy-policy.html">Privacy policy</a></span>' +
      '<button type="button" id="pw-consent-ok">OK</button></div>';
    var top = document.querySelector(".pw-top");
    if (top) top.insertBefore(bar, top.firstChild); else document.body.insertBefore(bar, document.body.firstChild);
    document.getElementById("pw-consent-ok").addEventListener("click", function () {
      try { localStorage.setItem(KEY, "1"); } catch (e) {}
      bar.parentNode.removeChild(bar);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show); else show();
})();
