export default function Price({currency, price}) {
  return (
    <>
      <span className="price-currency">{currency}</span>
      <span className="price-amount">{price.toFixed(2)}</span>
    </>
  )
}
