import { fakeFetchCourses } from './fake-fetch-courses';
import { normalizeCategoryFilters } from './normalize-category-filters';
import { renderCourses } from './render-courses';
import { updateCategoryCounts } from './update-category-counts';

const loadMoreButton = document.querySelector('.catalog__load-more-btn');
const filters = document.querySelector('.category-filter__list');
const catalog = document.querySelector('.catalog__list');
let isCountsUpdated = false;
let hasMoreCourses = false;

const checkedFilters = {
  categories: ['all'],
};

const fetchChunk = async (fecthWithFilters = false) => {
  if (loadMoreButton) {
    loadMoreButton.disabled = true;
  }

  if (fecthWithFilters) {
    catalog.innerHTML = '';
  }

  try {
    let response;

    if (fecthWithFilters) {
      response = await fakeFetchCourses(checkedFilters);
    } else {
      response = await fakeFetchCourses();
    }

    const { courses, hasMore, categoryCounts } = response;
    renderCourses(courses);
    hasMoreCourses = hasMore;

    if (!isCountsUpdated) {
      updateCategoryCounts(categoryCounts);
      isCountsUpdated = true;
    }
  } finally {
    if (loadMoreButton) {
      loadMoreButton.disabled = false;
      loadMoreButton.style.display = hasMoreCourses ? null : 'none';
    }
  }
};

const updateCatalog = async () => {
  if (loadMoreButton) {
    loadMoreButton.addEventListener('click', () => fetchChunk());
  }

  if (filters) {
    filters.addEventListener('change', (evt) => {
      const { isChanged, checkedCategories } = normalizeCategoryFilters(evt);

      if (isChanged) {
        checkedFilters.categories = checkedCategories;

        fetchChunk(true);
      }
    });
  }

  await fetchChunk();
};

export { updateCatalog };
