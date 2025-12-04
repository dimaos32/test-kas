import categories from '../const/categories';

const createCourseCard = ({ href, title, cover, category, price, author }) => {
  const element = document.createElement('li');
  element.classList.add('catalog__list-item');

  element.innerHTML = `<a href="${href}" class="course-card">
  <div class="course-card__cover">
    <img
      class="course-card__cover-img"
      src="/images/${cover}"
      srcset="/images/${cover} 2x"
      width="390"
      height="240"
      alt="${author}'s photo"
    />
  </div>

  <div class="course-card__body">
    <p
      class="course-card__category course-card__category--${category}"
    >
      ${categories[category]}
    </p>

    <h2 class="course-card__title">
      ${title}
    </h2>

    <p class="course-card__footer">
      <span class="course-card__price"> $${price} </span> | by ${author}
    </p>
  </div>
</a>`;

  return element;
};

export { createCourseCard };
