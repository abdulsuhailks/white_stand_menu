const portionMultipliers = {
  Q: 0.5,
  H: 0.75,
  F: 1,
  S: 0.5,
  M: 0.75,
  L: 1,
};

function initPortionPricing() {
  const portionGroups = document.querySelectorAll('.portion-pills');

  portionGroups.forEach((group) => {
    const buttons = group.querySelectorAll('button');
    const dish = group.closest('.dish');
    const priceNode = dish?.querySelector('.dish-topline span');

    if (!dish || !priceNode) return;

    const basePrice = Number.parseFloat(priceNode.textContent.replace(/[^\d.]/g, '')) || 0;
    if (!priceNode.dataset.basePrice) {
      priceNode.dataset.basePrice = String(basePrice);
    }

    const defaultSelected = group.querySelector('button.selected') || buttons[buttons.length - 1];
    if (defaultSelected) {
      buttons.forEach((button) => {
        const isSelected = button === defaultSelected;
        button.classList.toggle('selected', isSelected);
        button.setAttribute('aria-pressed', String(isSelected));
      });
    }

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        buttons.forEach((item) => {
          const isSelected = item === button;
          item.classList.toggle('selected', isSelected);
          item.setAttribute('aria-pressed', String(isSelected));
        });

        const selectedLabel = button.textContent.trim();
        const multiplier = portionMultipliers[selectedLabel] ?? 1;
        const baseValue = Number.parseFloat(priceNode.dataset.basePrice || priceNode.textContent.replace(/[^\d.]/g, '')) || 0;
        const updatedPrice = Math.round(baseValue * multiplier);

        priceNode.textContent = `₹${updatedPrice}`;
      });
    });
  });
}

function initSpecialCarousel() {
  const track = document.querySelector('.special-track');
  const prevButton = document.querySelector('.special-nav.prev');
  const nextButton = document.querySelector('.special-nav.next');

  if (!track || !prevButton || !nextButton) return;

  const cards = Array.from(track.querySelectorAll('.special-card'));
  cards.forEach((card) => {
    track.appendChild(card.cloneNode(true));
  });

  let position = 0;
  const cycleWidth = () => track.scrollWidth / 3;

  const render = () => {
    track.style.transform = `translateX(${position}px)`;
  };

  const animate = () => {
    position -= 0.9;
    if (Math.abs(position) >= cycleWidth()) {
      position = 0;
    }
    render();
    window.requestAnimationFrame(animate);
  };

  prevButton.addEventListener('click', () => {
    position += 220;
    if (position > 0) position = -cycleWidth();
    render();
  });

  nextButton.addEventListener('click', () => {
    position -= 220;
    if (Math.abs(position) > cycleWidth()) position = 0;
    render();
  });

  render();
  window.requestAnimationFrame(animate);
}

function initMenuFilters() {
  const tabs = document.querySelectorAll('.tab');
  const categories = document.querySelectorAll('.menu-category');
  const searchInput = document.getElementById('menu-search');

  const applyFilters = () => {
    const activeTab = document.querySelector('.tab.active');
    const selectedFilter = activeTab ? activeTab.dataset.filter : 'all';
    const query = (searchInput?.value || '').trim().toLowerCase();

    categories.forEach((category) => {
      const categoryName = category.dataset.category;
      const categoryVisible = selectedFilter === 'all' || selectedFilter === categoryName;
      category.classList.toggle('visible', categoryVisible);

      const items = category.querySelectorAll('.dish');
      let visibleItems = 0;

      items.forEach((item) => {
        const itemName = (item.dataset.name || '').toLowerCase();
        const matchesQuery = !query || itemName.includes(query);
        const shouldShow = categoryVisible && matchesQuery;
        item.classList.toggle('hidden', !shouldShow);
        if (shouldShow) visibleItems += 1;
      });

      if (!visibleItems && categoryVisible) {
        category.classList.add('visible');
      }
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((button) => button.classList.toggle('active', button === tab));
      applyFilters();
    });
  });

  searchInput?.addEventListener('input', applyFilters);
  applyFilters();
}

function initYear() {
  const yearNode = document.getElementById('year');
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }
}

function init() {
  initYear();
  initPortionPricing();
  initSpecialCarousel();
  initMenuFilters();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
