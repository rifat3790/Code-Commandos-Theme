document.addEventListener('DOMContentLoaded', () => {
  initLuxuryCircularShowreel();
});

document.addEventListener('shopify:section:load', (e) => {
  if (e.target.querySelector('.circular-showreel-section')) {
    initLuxuryCircularShowreel();
  }
});

function initLuxuryCircularShowreel() {
  const sections = document.querySelectorAll('.circular-showreel-section');

  sections.forEach(section => {
    const track = section.querySelector('.showreel__circle-track');
    const nodes = section.querySelectorAll('.showreel__circle-node');
    const displays = section.querySelectorAll('.showreel__center-display img');
    const infos = section.querySelectorAll('.showreel__slide-info');
    const prevBtn = section.querySelector('.js-showreel-prev');
    const nextBtn = section.querySelector('.js-showreel-next');

    if (nodes.length === 0) return;

    let currentIndex = 0;
    let rotationAngle = 0;

    // Position node elements in a circle mathematically
    const total = nodes.length;
    nodes.forEach((node, i) => {
      const angle = (360 / total) * i;
      // Convert angle to coordinates
      const radius = 50; // percentage radius
      const x = 50 + radius * Math.cos((angle - 90) * Math.PI / 180);
      const y = 50 + radius * Math.sin((angle - 90) * Math.PI / 180);
      node.style.left = `${x}%`;
      node.style.top = `${y}%`;
      // Center translation offset
      node.style.transform = 'translate(-50%, -50%)';

      // Click on nodes directly triggers slide rotation
      node.addEventListener('click', () => {
        rotateTo(i);
      });
    });

    function rotateTo(index) {
      // Find shortest path direction
      let diff = index - currentIndex;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;

      rotationAngle -= diff * (360 / total);
      currentIndex = index;

      if (track) {
        track.style.transform = `rotate(${rotationAngle}deg)`;
      }

      // Rotate nodes back so image remains upright
      nodes.forEach((node) => {
        node.style.transform = `translate(-50%, -50%) rotate(${-rotationAngle}deg)`;
      });

      // Update active slides and preview displays
      displays.forEach(d => d.classList.remove('active'));
      infos.forEach(inf => inf.classList.remove('active'));

      const activeDisp = section.querySelector(`.showreel__center-display img[data-index="${index}"]`);
      if (activeDisp) activeDisp.classList.add('active');

      const activeInfo = section.querySelector(`.showreel__slide-info[data-index="${index}"]`);
      if (activeInfo) activeInfo.classList.add('active');
    }

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        const nextIdx = (currentIndex - 1 + total) % total;
        rotateTo(nextIdx);
      });
      nextBtn.addEventListener('click', () => {
        const nextIdx = (currentIndex + 1) % total;
        rotateTo(nextIdx);
      });
    }
  });
}
