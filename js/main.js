/* Bazopril — bazopril-co.vercel.app
   Everything here is deferred and does no work on load beyond wiring two
   listeners and two observers. No animation runs from JavaScript: the hero
   moves on CSS keyframes the compositor handles, which is why total blocking
   time stays at zero. */
(function () {
  "use strict";

  /* ---- the menu on small screens ---- */
  var btn = document.querySelector(".nav-btn");
  var panel = document.getElementById("nav-panel");
  if (btn && panel) {
    btn.addEventListener("click", function () {
      var open = panel.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    panel.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        panel.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- the order bar that follows you down the page ----
     It appears once the hero has scrolled away and stands down again over
     the price table, where it would cover the thing it is pointing at.
     Two IntersectionObservers rather than a scroll handler, so nothing runs
     on the main thread between the two moments that matter. */
  var dock = document.querySelector(".dock");
  if (dock) {
    var pastHero = false;
    var inPrices = false;

    function sync() {
      dock.classList.toggle("on", pastHero && !inPrices);
    }

    var hero = document.querySelector(".open");
    if (hero) {
      new IntersectionObserver(function (es) {
        pastHero = !es[0].isIntersecting;
        sync();
      }, { threshold: 0 }).observe(hero);
    }

    var prices = document.getElementById("cost");
    if (prices) {
      new IntersectionObserver(function (es) {
        inPrices = es[0].isIntersecting;
        sync();
      }, { threshold: 0 }).observe(prices);
    }
  }
})();
