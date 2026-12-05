// Theme Toggle Logic for Gazaland UOX
(function () {
  const getTheme = () => localStorage.getItem('theme') || 'light';
  const setTheme = (theme) => {
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);
    updateIcons(theme);
  };

  const updateIcons = (theme) => {
    const desktopIcon = document.getElementById('theme-toggle-icon');
    const mobileIcon = document.getElementById('theme-toggle-icon-mobile');
    
    if (theme === 'dark') {
      if (desktopIcon) {
        desktopIcon.setAttribute('icon', 'solar:moon-line-duotone');
        desktopIcon.classList.add('text-warning');
      }
      if (mobileIcon) {
        mobileIcon.setAttribute('icon', 'solar:moon-line-duotone');
        mobileIcon.classList.add('text-warning');
      }
    } else {
      if (desktopIcon) {
        desktopIcon.setAttribute('icon', 'solar:sun-2-line-duotone');
        desktopIcon.classList.remove('text-warning');
      }
      if (mobileIcon) {
        mobileIcon.setAttribute('icon', 'solar:sun-2-line-duotone');
        mobileIcon.classList.remove('text-warning');
      }
    }
  };

  // Run on script load
  setTheme(getTheme());

  // Setup event listeners once DOM is loaded
  document.addEventListener('DOMContentLoaded', () => {
    const desktopBtn = document.getElementById('theme-toggle');
    const mobileBtn = document.getElementById('theme-toggle-mobile');

    const handleToggle = () => {
      const currentTheme = getTheme();
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    };

    if (desktopBtn) desktopBtn.addEventListener('click', handleToggle);
    if (mobileBtn) mobileBtn.addEventListener('click', handleToggle);
    
    // Sync icons in case they were rendered after script initialization
    updateIcons(getTheme());
  });
})();
