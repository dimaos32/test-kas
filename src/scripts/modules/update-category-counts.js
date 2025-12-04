const updateCategoryCounts = (counts) => {
  const categories = document.querySelectorAll('.category-filter__list-item');

  if (!categories.length) {
    return;
  }

  categories.forEach((category) => {
    const input = category.querySelector('input');
    const count = category.querySelector('.category-filter__count');

    count.textContent = counts[input.value] || 0;
    category.classList.toggle('is-hidden', !counts[input.value]);
  });
};

export { updateCategoryCounts };
