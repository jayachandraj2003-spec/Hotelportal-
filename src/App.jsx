import { useState } from "react";
import "./App.css";
import Navbar from "./navbar";
import Card from "./card";
import products from "./data";

function App() {
  const [search, setSearch] = useState("");

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar search={search} setSearch={setSearch} />
      <div className="container">
        {filtered.length > 0 ? (
          filtered.map((p) => <Card key={p.id} {...p} />)
        ) : (
          <p className="no-result">No products found.</p>
        )}
      </div>
    </>
  );
}

export default App;