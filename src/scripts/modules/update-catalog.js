import { fakeFetchCourses } from './fake-fetch-courses';
import { normalizeCategoryFilters } from './normalize-category-filters';
import { renderCourses } from './render-courses';
import { renderNotFoundCourses } from './render-not-found-courses';
import { updateCategoryCounts } from './update-category-counts';
import { debounce } from '../utils/debounce';
import { SEARCH_INPUT_DELAY } from '../const/config';

const catalog = document.querySelector('.catalog');
const catalogList = catalog.querySelector('.catalog__list');
const loadMoreButton = catalog.querySelector('.catalog__load-more-btn');
const categoryFilter = catalog.querySelector('.category-filter');
const searchFilter = catalog.querySelector('.search-filter');
let isCountsUpdated = false;
let hasMoreCourses = false;
let isFetching = false;
let filtersChangedDuringFetch = false;
let isNoResults = false;

const checkedFilters = {
  categories: ['all'],
  searchPrompt: '',
};

const fetchChunk = async (fetchWithFilters = false) => {
  if (isFetching) {
    filtersChangedDuringFetch = true;

    return;
  }

  isFetching = true;

  if (loadMoreButton) {
    loadMoreButton.disabled = true;
  }

  if (fetchWithFilters) {
    catalogList.innerHTML = '';
  }

  try {
    const response = fetchWithFilters
      ? await fakeFetchCourses(checkedFilters)
      : await fakeFetchCourses();

    const { courses, hasMore, categoryCounts, noResults } = response;

    isNoResults = noResults;

    if (isNoResults) {
      renderNotFoundCourses();

      return;
    }

    renderCourses(courses);
    hasMoreCourses = hasMore;

    if (!isCountsUpdated) {
      updateCategoryCounts(categoryCounts);
      isCountsUpdated = true;
    }
  } finally {
    isFetching = false;

    if (loadMoreButton) {
      loadMoreButton.disabled = false;
      loadMoreButton.style.display =
        hasMoreCourses && !isNoResults ? null : 'none';
    }

    if (filtersChangedDuringFetch) {
      filtersChangedDuringFetch = false;
      fetchChunk(true);
    }
  }
};

const debouncedSearch = debounce((target) => {
  if (target.value === checkedFilters.searchPrompt) {
    return;
  }

  checkedFilters.searchPrompt = target.value;

  fetchChunk(true);
}, SEARCH_INPUT_DELAY);

const updateCatalog = async () => {
  if (loadMoreButton) {
    loadMoreButton.addEventListener('click', () => fetchChunk());
  }

  if (categoryFilter) {
    categoryFilter.addEventListener('change', (evt) => {
      const { isChanged, checkedCategories } = normalizeCategoryFilters(evt);

      if (isChanged) {
        checkedFilters.categories = checkedCategories;

        fetchChunk(true);
      }
    });
  }

  if (searchFilter) {
    searchFilter.addEventListener('input', ({ target }) => {
      debouncedSearch(target);
    });
  }

  await fetchChunk();
};

export { updateCatalog };
