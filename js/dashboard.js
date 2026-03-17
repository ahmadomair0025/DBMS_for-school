// ===== د سایډ بار ښودل/پټول =====
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");

  sidebar.classList.toggle("active");

  if (overlay) {
    overlay.classList.toggle("active");
  }

  // د سکرول بندول کله چې سایډ بار خلاص وي
  if (window.innerWidth <= 768) {
    if (sidebar.classList.contains("active")) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }
}

// ===== د سایډ بار بندول =====
function closeSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");

  if (sidebar) {
    sidebar.classList.remove("active");
  }

  if (overlay) {
    overlay.classList.remove("active");
  }

  document.body.style.overflow = "";
}

// ===== د کلیک کولو سره بندول =====
document.addEventListener("click", function (event) {
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.querySelector(".menu-toggle");
  const overlay = document.getElementById("sidebarOverlay");

  if (window.innerWidth <= 768) {
    if (sidebar && sidebar.classList.contains("active")) {
      if (
        !sidebar.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeSidebar();
      }
    }
  }
});

// ===== د کړکۍ اندازه بدلول =====
window.addEventListener("resize", function () {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");

  if (window.innerWidth > 768) {
    if (sidebar) {
      sidebar.classList.remove("active");
    }
    if (overlay) {
      overlay.classList.remove("active");
    }
    document.body.style.overflow = "";
  }
});

// ===== د وتلو تایید =====
document.querySelector(".logout a")?.addEventListener("click", function (e) {
  if (!confirm("آیا غواړئ چې ووځئ؟")) {
    e.preventDefault();
  }
});
