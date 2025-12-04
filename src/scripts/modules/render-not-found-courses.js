const renderNotFoundCourses = () => {
  const catalog = document.querySelector('.catalog__list');
  if (!catalog) {
    return;
  }

  const message = document.createElement('li');
  message.classList.add('catalog__message');
  message.innerHTML = `<p class="catalog__message-text">
  No courses found for your request.
</p>`;

  catalog.append(message);
};

export { renderNotFoundCourses };
