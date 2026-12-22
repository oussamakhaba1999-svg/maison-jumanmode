export default function Quantity({ value, max = 99, onLess, onMore }) {
  return (
    <div className="quantity" role="group" aria-label="Quantity">
      <button type="button" onClick={onLess} disabled={value <= 1} aria-label="One less">−</button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={onMore} disabled={value >= max} aria-label="One more">+</button>
    </div>
  );
}
