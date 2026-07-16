import "../App.css";
import Card from "../card";
import products from "../data";

function Home({ search = "" }) {
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      {filtered.length > 0 ? (
        filtered.map((p) => <Card key={p.id} {...p} />)
      ) : (
        <p className="no-result">No products found.</p>
      )}
    </div>
  );
}

export default Home;
