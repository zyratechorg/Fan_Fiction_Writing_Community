document.addEventListener('DOMContentLoaded', () => {
  // Theme Toggle
  const themeToggleBtn = document.getElementById('themeToggle');
  if (themeToggleBtn) {
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    themeToggleBtn.addEventListener('click', () => {
      let targetTheme = 'light';
      if (document.documentElement.getAttribute('data-theme') === 'light') {
        targetTheme = 'dark';
      }
      document.documentElement.setAttribute('data-theme', targetTheme);
      localStorage.setItem('theme', targetTheme);
    });
  }

  // RTL Toggle
  const rtlToggleBtn = document.getElementById('rtlToggle');
  if (rtlToggleBtn) {
    const currentDir = localStorage.getItem('dir') || 'ltr';
    document.documentElement.setAttribute('dir', currentDir);
    
    rtlToggleBtn.addEventListener('click', () => {
      let targetDir = 'ltr';
      if (document.documentElement.getAttribute('dir') === 'ltr') {
        targetDir = 'rtl';
      }
      document.documentElement.setAttribute('dir', targetDir);
      localStorage.setItem('dir', targetDir);
    });
  }

  // Back to Top
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.style.display = 'block';
      } else {
        backToTopBtn.style.display = 'none';
      }
    });
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Form Validation
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add('was-validated');
    }, false);
  });

  // Dynamic Dashboard Menu Relocation for Mobile
  function handleMobileDashboardMenus() {
    const sidebarMenu = document.getElementById('sidebarMenu');
    if (!sidebarMenu) return;

    const themeToggle = document.getElementById('themeToggle');
    const rtlToggle = document.getElementById('rtlToggle');
    const profile = document.querySelector('.user-header-profile');

    let navContainer = document.querySelector('.navbar-custom .d-flex.ms-auto') 
                    || document.querySelector('.navbar .d-flex.ms-auto');
    
    if (!navContainer) return;

    let mobileContainer = document.getElementById('sidebarMobileActions');

    if (window.innerWidth <= 1100) {
      if (!mobileContainer) {
        mobileContainer = document.createElement('div');
        mobileContainer.id = 'sidebarMobileActions';
        mobileContainer.className = 'd-flex flex-column gap-3 p-3 mt-3 border-top';
        const stickyDiv = sidebarMenu.querySelector('.sidebar-sticky') || sidebarMenu;
        stickyDiv.appendChild(mobileContainer);
      }
      
      if (themeToggle && themeToggle.parentElement !== mobileContainer) {
        let toggleRow = mobileContainer.querySelector('.mobile-toggle-row');
        if (!toggleRow) {
          toggleRow = document.createElement('div');
          toggleRow.className = 'd-flex gap-3 justify-content-center';
          mobileContainer.appendChild(toggleRow);
        }
        toggleRow.appendChild(themeToggle);
        if (rtlToggle) toggleRow.appendChild(rtlToggle);
      }
      if (profile && profile.parentElement !== mobileContainer) {
        const profileText = profile.querySelector('span');
        if (profileText) {
          profileText.classList.remove('d-none');
          profileText.classList.add('text-body');
        }
        mobileContainer.appendChild(profile);
      }
    } else {
      if (mobileContainer) {
        const toggleBtn = navContainer.querySelector('button[data-bs-target="#sidebarMenu"]') 
                       || navContainer.querySelector('.navbar-toggler');
        if (themeToggle) {
          navContainer.insertBefore(themeToggle, toggleBtn);
        }
        if (rtlToggle) {
          navContainer.insertBefore(rtlToggle, toggleBtn);
        }
        if (profile) {
          const profileText = profile.querySelector('span');
          if (profileText) {
            profileText.classList.add('d-none');
            profileText.classList.remove('text-body');
          }
          navContainer.insertBefore(profile, toggleBtn);
        }
        mobileContainer.remove();
      }
    }
  }

  window.addEventListener('resize', handleMobileDashboardMenus);
  handleMobileDashboardMenus();
});
