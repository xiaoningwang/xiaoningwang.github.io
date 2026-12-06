/* Progressive enhancement: all sections and links also work without this file. */
(function () {
  "use strict";

  var header = document.querySelector(".masthead");
  var nav = document.querySelector(".section-nav");
  var home = document.querySelector(".home-page");
  var links = Array.prototype.slice.call(document.querySelectorAll("[data-section-link]"));
  var sections = home ? Array.prototype.slice.call(home.querySelectorAll(".home-intro, .home-section")) : [];
  var headerHeight = 0;
  var framePending = false;

  function keepLinkVisible(link) {
    if (!nav || !nav.contains(link) || nav.scrollWidth <= nav.clientWidth) return;
    var linkBounds = link.getBoundingClientRect();
    var navBounds = nav.getBoundingClientRect();
    if (linkBounds.left < navBounds.left) {
      nav.scrollLeft += linkBounds.left - navBounds.left - 8;
    } else if (linkBounds.right > navBounds.right) {
      nav.scrollLeft += linkBounds.right - navBounds.right + 8;
    }
  }

  function setActive(id) {
    links.forEach(function (link) {
      if (link.dataset.sectionLink === id) {
        if (link.getAttribute("aria-current") !== "location") {
          link.setAttribute("aria-current", "location");
          keepLinkVisible(link);
        }
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateActiveSection() {
    framePending = false;
    if (!sections.length) return;
    var active = sections[0];
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= headerHeight + 32) active = section;
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      active = sections[sections.length - 1];
    }
    setActive(active.id);
  }

  function scheduleUpdate() {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(updateActiveSection);
  }

  function measureHeader() {
    headerHeight = header ? Math.ceil(header.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty("--site-header-height", headerHeight + "px");
    scheduleUpdate();
  }

  // Capture prevents the legacy smooth-scroll plugin from applying a fixed offset.
  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!event.target.closest) return;
    var link = event.target.closest("a[href]");
    if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
    var url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || (url.search && url.search !== window.location.search) || !url.hash) return;

    var id;
    try {
      id = decodeURIComponent(url.hash.slice(1));
    } catch (error) {
      return;
    }
    var target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    measureHeader();
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var behavior = reducedMotion ? "auto" : "smooth";
    if (window.location.hash !== url.hash) window.history.pushState(null, "", url.hash);
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: behavior });
    } else {
      target.scrollIntoView({ block: "start", behavior: behavior });
    }
    if (!target.hasAttribute("tabindex") && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(target.tagName)) {
      target.setAttribute("tabindex", "-1");
    }
    target.focus({ preventScroll: true });
    scheduleUpdate();
  }, true);

  measureHeader();
  if (header && "ResizeObserver" in window) new ResizeObserver(measureHeader).observe(header);
  window.addEventListener("resize", measureHeader);
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("hashchange", scheduleUpdate);
  window.addEventListener("popstate", scheduleUpdate);
  window.addEventListener("load", measureHeader);
}());
