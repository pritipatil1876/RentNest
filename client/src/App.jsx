
import { useEffect, useState } from 'react';

const API = '/api/properties';

function App() {
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [favourites, setFavourites] = useState([]);

  async function loadProperties() {
    try {
      setLoading(true);
      setError('');
      const response = await fetch(API);
      if (!response.ok) throw new Error('Unable to load properties');
      const data = await response.json();
      setProperties(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProperties();
  }, []);

  const filtered = properties.filter((property) =>
    `${property.title || ''} ${property.location || ''}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function toggleFavourite(id) {
    setFavourites((old) =>
      old.includes(id) ? old.filter((item) => item !== id) : [...old, id]
    );
  }

  return (
    <main className="container">
      <header className="header">
        <h1>Rentness</h1>
        <p>Find a place you'll love to call home.</p>
      </header>

      <section className="hero">
        <h2>Find Your Perfect Home</h2>
        <p>Explore rental properties and discover your next home.</p>
        <input
          type="search"
          placeholder="Search by property or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      <section className="listings">
        <h2>Available Properties</h2>

        {loading && <p>Loading properties...</p>}
        {error && <p>{error}</p>}
        {!loading && !error && filtered.length === 0 && (
          <p>No properties found.</p>
        )}

        <div className="property-grid">
          {filtered.map((property) => (
            <article className="property-card" key={property._id}>
              <div className="property-info">
                <h3>{property.title}</h3>
                <p>{property.location}</p>
                <strong>₹{property.rent}/month</strong>
                <div className="actions">
                  <button onClick={() => setSelected(property)}>
                    View Details
                  </button>
                  <button onClick={() => toggleFavourite(property._id)}>
                    {favourites.includes(property._id) ? '♥ Saved' : '♡ Save'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selected && (
        <div className="modal">
          <div className="modal-content">
            <button onClick={() => setSelected(null)}>Close</button>
            <h2>{selected.title}</h2>
            <p>{selected.description}</p>
            <p>Location: {selected.location}</p>
            <strong>₹{selected.rent}/month</strong>
          </div>
        </div>
      )}

      <footer>
        <p>© 2026 Rentness. All rights reserved.</p>
      </footer>
    </main>
  );
}

export default App;
      
