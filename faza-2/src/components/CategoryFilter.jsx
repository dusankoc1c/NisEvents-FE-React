import { CATEGORY_BUTTONS } from '../data/siteConfig.js';

export const CategoryFilter = ({ activeSlug, onChange }) => {
  const buttons = [];

  for (let index = 0; index < CATEGORY_BUTTONS.length; index++) {
    const category = CATEGORY_BUTTONS[index];
    let buttonClass = 'category-button';

    if (category.slug === activeSlug) {
      buttonClass = 'category-button category-button-active';
    }

    buttons.push(
      <button key={category.slug} type="button" className={buttonClass} onClick={() => onChange(category.slug)}>
        <span className="category-circle">
          <img className="category-icon" src={category.icon} alt="" />
        </span>
        <span className="category-label">{category.label}</span>
      </button>
    );
  }

  return (
    <section className="categories" aria-label="Kategorije događaja u Nišu">
      <div className="home-section-head">
        <h2 className="home-section-title">
          Po <span>kategoriji</span>
        </h2>
      </div>
      <div className="category-grid">{buttons}</div>
    </section>
  );
};