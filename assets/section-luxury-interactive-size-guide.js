function initMaisonSizeGuide() {
  const container = document.querySelector('.size-guide');
  if (!container) return;

  const heightInput = container.querySelector('.js-size-height');
  const weightInput = container.querySelector('.js-size-weight');
  const fitSelect = container.querySelector('.js-size-fit');
  const sizeOutput = container.querySelector('.js-size-result');
  const bodyPath = container.querySelector('#bodyOutline');

  function calculateSize() {
    const height = parseFloat(heightInput.value) || 0;
    const weight = parseFloat(weightInput.value) || 0;
    const fit = fitSelect.value;

    if (!height || !weight) {
      sizeOutput.textContent = '--';
      if (bodyPath) bodyPath.classList.remove('is-highlighted');
      return;
    }

    // Highlight body SVG path representation on input entry
    if (bodyPath) bodyPath.classList.add('is-highlighted');

    // Bespoke algorithm
    let bmi = weight / ((height / 100) * (height / 100));
    let baseSize = 'M';

    if (bmi < 19) {
      baseSize = 'XS';
    } else if (bmi >= 19 && bmi < 22) {
      baseSize = 'S';
    } else if (bmi >= 22 && bmi < 26) {
      baseSize = 'M';
    } else if (bmi >= 26 && bmi < 30) {
      baseSize = 'L';
    } else {
      baseSize = 'XL';
    }

    // Adjust according to fit settings
    if (fit === 'slim') {
      if (baseSize === 'XL') baseSize = 'L';
      else if (baseSize === 'L') baseSize = 'M';
      else if (baseSize === 'M') baseSize = 'S';
    } else if (fit === 'oversized') {
      if (baseSize === 'XS') baseSize = 'S';
      else if (baseSize === 'S') baseSize = 'M';
      else if (baseSize === 'M') baseSize = 'L';
      else if (baseSize === 'L') baseSize = 'XL';
    }

    sizeOutput.textContent = baseSize;
  }

  [heightInput, weightInput, fitSelect].forEach(input => {
    if (input) {
      input.addEventListener('input', calculateSize);
      input.addEventListener('change', calculateSize);
    }
  });
}

if (document.readyState !== 'loading') {
  initMaisonSizeGuide();
} else {
  document.addEventListener('DOMContentLoaded', initMaisonSizeGuide);
}
document.addEventListener('shopify:section:load', initMaisonSizeGuide);
