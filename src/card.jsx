import "./card.css";

function Card({ name, brand, category, price, logo }) {
  return (
    <div className="card">
      <div className="card-header">
        <span className="brand-logo">{logo}</span>
        <button className="save-btn">SAVE</button>
      </div>
      <h3 className="product-name">{name}</h3>
      <p className="brand-name">{brand}</p>
      <span className="category-tag">{category}</span>
      <p className="price">₹{price.toLocaleString("en-IN")}</p>
      <button className="add-btn">Add to Cart</button>
    </div>
  );
}

export default Card;