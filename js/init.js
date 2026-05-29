    // Initialization
    window.addEventListener('DOMContentLoaded', () => {
      // Init Lucide
      lucide.createIcons();
      setTheme('autumn');
      renderTabs();
      
      // Load saved API key and presets from localStorage
      loadSavedSettings();
      
      loadActiveSlideIntoEditor();
      updatePreview();
      
      switchMainTab('maker');
      
      // Listen to window resize for scaling
      window.addEventListener('resize', adjustPreviewScale);
    });

    // Register all window resize listeners
    window.addEventListener('resize', () => {
      adjustPreviewScale();
      adjustIntroPreviewScale();
      adjustShopPreviewScale();
    });