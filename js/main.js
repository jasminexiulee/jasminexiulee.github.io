(function () {
  "use strict";

  var menuBtn = document.getElementById("menu-btn");
  var navDrawer = document.getElementById("nav-drawer");
  var navLinks = document.querySelectorAll(".nav-link");
  var sections = document.querySelectorAll("section[id]");

  function closeDrawer() {
    if (!menuBtn || !navDrawer) return;
    menuBtn.setAttribute("aria-expanded", "false");
    navDrawer.classList.remove("is-open");
  }

  function toggleDrawer() {
    if (!menuBtn || !navDrawer) return;
    var isOpen = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", isOpen ? "false" : "true");
    navDrawer.classList.toggle("is-open", !isOpen);
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", toggleDrawer);
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth < 768) {
        closeDrawer();
      }
    });
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 768) {
      closeDrawer();
    }
  });

  function setActiveNav() {
    var scrollY = window.scrollY + 120;
    var currentId = "";

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollY) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      if (href === "#" + currentId) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      } else {
        link.classList.remove("is-active");
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", setActiveNav, { passive: true });
  setActiveNav();
})();
