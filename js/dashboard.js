// ===== Scroll Position Save/Restore =====
(function() {
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  var savedPos = sessionStorage.getItem('dashboardScrollPos');

  function restoreScroll() {
    if (!savedPos) return;
    var pos = parseInt(savedPos);
    var maxScroll = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    ) - window.innerHeight;
    if (maxScroll > 0 && pos <= maxScroll) {
      window.scrollTo(0, pos);
    }
    sessionStorage.removeItem('dashboardScrollPos');
  }

  function onPageReady() {
    setTimeout(restoreScroll, 600);
  }

  if (document.readyState === 'complete') {
    onPageReady();
  } else {
    window.addEventListener('load', onPageReady);
  }

  window.addEventListener('beforeunload', function() {
    sessionStorage.setItem('dashboardScrollPos', window.scrollY);
  });
})();

document.addEventListener('DOMContentLoaded', function () {

  var currentUser = null;
  try {
    currentUser = JSON.parse(localStorage.getItem('stacklyCurrentUser') || 'null');
  } catch (e) {
    currentUser = null;
  }

  if (!currentUser) {
    window.location.href = 'login.html';
    return;
  }

  var name = currentUser.name || 'User';
  var email = currentUser.email || '';
  var role = currentUser.role || 'Member';

  var welcomeEl = document.getElementById('welcomeName');
  if (welcomeEl) welcomeEl.textContent = name.split(' ')[0];
  var pName = document.getElementById('profileName');
  if (pName) pName.textContent = name;
  var pEmail = document.getElementById('profileEmail');
  if (pEmail) pEmail.textContent = email;
  var pRole = document.getElementById('profileRole');
  if (pRole) pRole.textContent = role;

  // Logout
  var logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function (e) {
      e.preventDefault();
      localStorage.removeItem('stacklyCurrentUser');
      window.location.href = 'login.html';
    });
  }

  // Sidebar toggle
  var sidebar = document.getElementById('sidebar');
  var toggleBtn = document.getElementById('sidebarToggle');
  var overlay = document.getElementById('sidebarOverlay');

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', function () {
      sidebar.classList.toggle('open');
      if (overlay) overlay.classList.toggle('show');
      document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
      var icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.className = sidebar.classList.contains('open') ? 'fas fa-times' : 'fas fa-bars';
      }
    });
  }

  if (overlay) {
    overlay.addEventListener('click', function () {
      sidebar.classList.remove('open');
      overlay.classList.remove('show');
      document.body.style.overflow = '';
      if (toggleBtn) {
        var icon = toggleBtn.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      }
    });
  }

  // Sidebar navigation
  function showSection(sectionId) {
    document.querySelectorAll('.dashboard-section').forEach(function (s) {
      s.classList.remove('active');
    });
    document.querySelectorAll('.sidebar-link').forEach(function (l) {
      l.classList.remove('active');
    });

    var section = document.getElementById('section-' + sectionId);
    if (section) section.classList.add('active');

    var link = document.querySelector('.sidebar-link[data-section="' + sectionId + '"]');
    if (link) link.classList.add('active');

    if (window.innerWidth <= 768) {
      if (sidebar) sidebar.classList.remove('open');
      if (overlay) overlay.classList.remove('show');
      document.body.style.overflow = '';
      if (toggleBtn) {
        var icon = toggleBtn.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      }
    }
  }

  document.querySelectorAll('.sidebar-link[data-section]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      showSection(link.dataset.section);
    });
  });

});
