import { useEffect, useState } from "react";
import "./index.css"

function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://dragonball-api.com/api/characters?limit=8")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch characters from API");
        }
        return res.json();
      })
      .then((data) => {
        setCharacters(data.items || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#be185d",
        minHeight: "100vh",
        padding: "20px",
      }}
      >

      <header className="header">
        <h1>Character Showcase</h1>
        <p>Basic API display webpage built with React for Web System &amp; Technology 2</p>
      </header>

      <main className="container">
        {loading && <p className="status">Loading characters from API...</p>}
        {error && <p className="status error">{error}</p>}

        {!loading && !error && (
          <section
        className="grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "16px",
          padding: "16px",
        }}
      >
        {characters.map((char) => (
          <article
            key={char.id}
            className="card"
            style={{
              border: "1px solid #cbd5e1",
              borderRadius: "12px",
              padding: "12px",
              background: "#ffffff",
            }}
          >
            <img
              src={char.image}
              alt={char.name}
              className="card-img"
              style={{
                width: "100%",
                height: "200px",
                objectFit: "contain",
                display: "block",
                marginBottom: "10px",
              }}
            />
            <span className="badge">
              {char.race} • {char.affiliation}
            </span>
            <h2>{char.name}</h2>
            <p>
              <strong>Ki:</strong> {char.ki}
            </p>
          </article>
        ))}
      </section>
        )}

      </main>

      <footer className="footer">
        <p>Web System &amp; Technology 2 • CI/CD Final Exam</p>
      </footer>
    </div>
  );
}

export default App;
