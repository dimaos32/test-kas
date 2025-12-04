import { COURSES_CHUNK_SIZE, FAKE_FETCH_DELAY } from '../const/config';
import courses from '../const/courses';

const calculateCategoryCounts = (courses) => {
  const counts = { all: courses.length };

  courses.forEach(({ category }) => {
    if (category) {
      counts[category] = (counts[category] || 0) + 1;
    }
  });

  return counts;
};

const categoryCounts = calculateCategoryCounts(courses);

let currentIndex = 0;
let filteredCourses = null;

const filterCourses = (filters) => {
  if (!filters) {
    return courses;
  }

  const { categories, searchPrompt } = filters;

  let filteredCourses =
    !categories || categories.length === 0 || categories.includes('all')
      ? courses
      : courses.filter(
          ({ category }) => category && categories.includes(category)
        );

  if (searchPrompt && searchPrompt.trim() !== '') {
    const lowerPrompt = searchPrompt.trim().toLowerCase();
    filteredCourses = filteredCourses.filter(({ title }) =>
      title.toLowerCase().includes(lowerPrompt)
    );
  }

  return filteredCourses;
};

const fakeFetchCourses = (filters = false) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (filters) {
        filteredCourses = filterCourses(filters);
        currentIndex = 0;
      } else if (filteredCourses === null) {
        filteredCourses = courses;
        currentIndex = 0;
      }

      const chunk = filteredCourses.slice(
        currentIndex,
        currentIndex + COURSES_CHUNK_SIZE
      );

      currentIndex += COURSES_CHUNK_SIZE;

      const hasMore = currentIndex < filteredCourses.length;

      resolve({
        courses: chunk,
        hasMore,
        categoryCounts,
        noResults: !filteredCourses.length,
      });
    }, FAKE_FETCH_DELAY);
  });
};

export { fakeFetchCourses };
