import { COURSES_CHUNK_SIZE, FAKE_FETCH_DELAY } from '../const/config';
import courses from '../const/courses';

let currentIndex = 0;

const fakeFetchCourses = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const chunk = courses.slice(
        currentIndex,
        currentIndex + COURSES_CHUNK_SIZE
      );

      currentIndex += COURSES_CHUNK_SIZE;

      const hasMore = currentIndex < courses.length;

      resolve({
        courses: chunk,
        hasMore,
      });
    }, FAKE_FETCH_DELAY);
  });
};

const resetFakeFetchedCourses = () => {
  currentIndex = 0;
};

export { fakeFetchCourses, resetFakeFetchedCourses };
