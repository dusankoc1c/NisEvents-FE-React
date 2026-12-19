const PRICE_OPTIONS = [
  { value: 'known', label: 'Poznata cena' },
  { value: 'free', label: 'Besplatan ulaz' },
  { value: 'unknown', label: 'Cena nije poznata' }
];

export const PriceField = ({ priceType, price, onChange }) => {
  const radioButtons = [];
  let priceInput = null;

  for (let index = 0; index < PRICE_OPTIONS.length; index++) {
    const option = PRICE_OPTIONS[index];

    radioButtons.push(
      <label key={option.value} className="radio-option">
        <input
          type="radio"
          name="priceType"
          value={option.value}
          checked={priceType === option.value}
          onChange={() => onChange('priceType', option.value)}
        />
        {option.label}
      </label>
    );
  }

  if (priceType === 'known') {
    priceInput = (
      <div className="price-wrap">
        <input
          className="form-control"
          id="price"
          type="number"
          min="0"
          placeholder="0"
          value={price}
          onChange={(event) => onChange('price', event.target.value)}
        />
        <span className="price-unit">din</span>
      </div>
    );
  }

  return (
    <div>
      <div className="radio-group">{radioButtons}</div>
      {priceInput}
    </div>
  );
};