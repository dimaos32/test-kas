const normalizeCategoryFilters = ({ target }) => {
  const filters = document.querySelector('.category-filter__list');

  if (!filters) {
    return;
  }

  const checkboxes = filters.querySelectorAll('input[type="checkbox"]');
  const allCheckbox = Array.from(checkboxes).find(
    (checkbox) => checkbox.value === 'all'
  );
  const isAllToggled = target.value === 'all';
  const otherCheckboxes = Array.from(checkboxes).filter(
    (checkbox) => checkbox.value !== 'all'
  );
  let isChanged = false;

  if (isAllToggled) {
    if (!target.checked) {
      target.checked = true;
    } else {
      otherCheckboxes.forEach((checkbox) => (checkbox.checked = false));
      isChanged = true;
    }
  } else {
    isChanged = true;

    const anyOtherChecked = otherCheckboxes.some(
      (checkbox) => checkbox.checked
    );

    if (!anyOtherChecked) {
      if (allCheckbox) {
        allCheckbox.checked = true;
      }
    } else {
      if (allCheckbox) {
        allCheckbox.checked = false;
      }
    }
  }

  const checkedCategories = Array.from(checkboxes)
    .filter((checkbox) => checkbox.checked)
    .map((checkbox) => checkbox.value);

  return { isChanged, checkedCategories };
};

export { normalizeCategoryFilters };
