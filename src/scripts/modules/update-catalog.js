import { fakeFetchCourses } from './fake-fetch-courses';
import { renderCourses } from './render-courses';

const loadMoreButton = document.querySelector('.catalog__load-more-btn');
let hasMoreCourses = false;

const fetchChunk = async () => {
  if (loadMoreButton) {
    loadMoreButton.disabled = true;
  }

  try {
    const { courses, hasMore } = await fakeFetchCourses();
    renderCourses(courses);
    hasMoreCourses = hasMore;
  } finally {
    if (loadMoreButton) {
      loadMoreButton.disabled = false;
      loadMoreButton.style.display = hasMoreCourses ? null : 'none';
    }
  }
};

const updateCatalog = async () => {
  if (loadMoreButton) {
    loadMoreButton.addEventListener('click', fetchChunk);
  }

  await fetchChunk();
};

export { updateCatalog };
