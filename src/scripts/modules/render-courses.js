import { createCourseCard } from './create-course-card';

const renderCourses = (courses) => {
  const catalog = document.querySelector('.catalog__list');
  if (!catalog) {
    return;
  }

  const elements = courses.map(createCourseCard);
  catalog.append(...elements);
};

export { renderCourses };
