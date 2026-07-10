function initMaisonStorytellingTabs() {
  const container = document.querySelector('.storytelling-tabs');
  if (!container) return;

  const tabs = container.querySelectorAll('.storytelling-tabs__tab');
  const panels = container.querySelectorAll('.storytelling-tabs__panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const index = tab.getAttribute('data-index');

      tabs.forEach(t => t.classList.remove('is-active'));
      panels.forEach(p => p.classList.remove('is-active'));

      tab.classList.add('is-active');
      const activePanel = container.querySelector(`.storytelling-tabs__panel[data-index="${index}"]`);
      if (activePanel) activePanel.classList.add('is-active');
    });
  });
}

if (document.readyState !== 'loading') {
  initMaisonStorytellingTabs();
} else {
  document.addEventListener('DOMContentLoaded', initMaisonStorytellingTabs);
}
document.addEventListener('shopify:section:load', initMaisonStorytellingTabs);
