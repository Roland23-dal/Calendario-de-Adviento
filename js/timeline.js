/**
 * Renderiza la línea de tiempo vertical ("Nuestra historia")
 * con marcos estilo Polaroid y efecto analógico.
 */
(function () {
  function createTimelineItem(memory) {
    const article = document.createElement('article');
    article.className = 'timeline-item reveal';

    const marker = document.createElement('span');
    marker.className = 'timeline-item__marker';
    marker.setAttribute('aria-hidden', 'true');

    const card = document.createElement('div');
    card.className = 'timeline-card';

    // Marco Polaroid
    const figure = document.createElement('figure');
    figure.className = 'polaroid';

    const media = document.createElement('div');
    media.className = 'polaroid__media film-effect';

    const img = document.createElement('img');
    img.src = memory.photo;
    img.alt = memory.title;
    img.loading = 'lazy';
    media.appendChild(img);

    const figcaption = document.createElement('figcaption');
    figcaption.className = 'polaroid__caption handwritten';
    figcaption.textContent = memory.caption;

    figure.appendChild(media);
    figure.appendChild(figcaption);

    // Texto del recuerdo
    const dateBadge = document.createElement('span');
    dateBadge.className = 'timeline-card__date';
    dateBadge.textContent = memory.date;

    const title = document.createElement('h3');
    title.className = 'timeline-card__title';
    title.textContent = memory.title;

    const desc = document.createElement('p');
    desc.className = 'timeline-card__text';
    desc.textContent = memory.description;

    card.appendChild(figure);
    card.appendChild(dateBadge);
    card.appendChild(title);
    card.appendChild(desc);

    article.appendChild(marker);
    article.appendChild(card);

    return article;
  }

  window.renderTimeline = function renderTimeline(memories) {
    const container = document.getElementById('timeline-container');
    if (!container || !Array.isArray(memories)) return;

    container.innerHTML = '';
    const fragment = document.createDocumentFragment();
    memories.forEach((memory) => {
      fragment.appendChild(createTimelineItem(memory));
    });
    container.appendChild(fragment);
  };
})();
