import { useEffect, useState } from "react";

const PINK = "#db2777";

export default function App() {
  const [page, setPage] = useState("home");

  // Home: Dragon Ball API
  const [characters, setCharacters] = useState([]);
  const [search, setSearch] = useState("");
  const [homeLoading, setHomeLoading] = useState(false);
  const [homeError, setHomeError] = useState("");

  // About: Cat Facts API
  const [fact, setFact] = useState("");
  const [aboutLoading, setAboutLoading] = useState(false);
  const [aboutError, setAboutError] = useState("");

  // Contact: JSONPlaceholder Users API
  const [users, setUsers] = useState([]);
  const [contactLoading, setContactLoading] = useState(false);
  const [contactError, setContactError] = useState("");
  const [sentMsg, setSentMsg] = useState("");

  const fetchCharacters = async () => {
    setHomeLoading(true);
    setHomeError("");
    try {
      const res = await fetch("https://dragonball-api.com/api/characters?limit=12");
      if (!res.ok) throw new Error("Failed to load Dragon Ball API");
      const data = await res.json();
      setCharacters(Array.isArray(data.items) ? data.items : []);
    } catch (err) {
      setHomeError(err.message || "Error fetching characters");
    } finally {
      setHomeLoading(false);
    }
  };

  const fetchFact = async () => {
    setAboutLoading(true);
    setAboutError("");
    try {
      const res = await fetch("https://catfact.ninja/fact");
      if (!res.ok) throw new Error("Failed to load Trivia/Fact API");
      const data = await res.json();
      setFact(data.fact || "No fact available.");
    } catch (err) {
      setAboutError(err.message || "Error fetching fact");
    } finally {
      setAboutLoading(false);
    }
  };

  const fetchUsers = async () => {
    setContactLoading(true);
    setContactError("");
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users?_limit=4");
      if (!res.ok) throw new Error("Failed to load Contact API");
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      setContactError(err.message || "Error fetching contacts");
    } finally {
      setContactLoading(false);
    }
  };

  useEffect(() => {
    if (page === "home" && characters.length === 0) fetchCharacters();
    if (page === "about" && !fact) fetchFact();
    if (page === "contact" && users.length === 0) fetchUsers();
  }, [page]);

  const filteredCharacters = characters.filter((c) => {
    const q = search.toLowerCase();
    return (
      c.name?.toLowerCase().includes(q) ||
      c.race?.toLowerCase().includes(q) ||
      c.affiliation?.toLowerCase().includes(q)
    );
  });

  const navBtnStyle = (active) => ({
    padding: "8px 16px",
    borderRadius: "999px",
    border: "1px solid rgba(255,255,255,0.35)",
    background: active ? "#ffffff" : "rgba(0,0,0,0.35)",
    color: active ? PINK : "#ffffff",
    fontWeight: 700,
    cursor: "pointer",
  });

  return (
    <div style={{ minHeight: "100vh", background: PINK, color: "#111827", fontFamily: "system-ui, sans-serif" }}>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          padding: "14px 24px",
          background: "#111827",
          color: "#ffffff",
        }}
      >
        <div>
          <div style={{ fontSize: "11px", letterSpacing: "0.12em", color: "#f472b6" }}>
            YAWAN_VJ_WEBSYS2-FINALS
          </div>
          <div style={{ fontSize: "20px", fontWeight: 800 }}>DB Showcase</div>
        </div>
        <nav style={{ display: "flex", gap: "8px" }}>
          <button type="button" onClick={() => setPage("home")} style={navBtnStyle(page === "home")}>
            Home
          </button>
          <button type="button" onClick={() => setPage("about")} style={navBtnStyle(page === "about")}>
            About
          </button>
          <button type="button" onClick={() => setPage("contact")} style={navBtnStyle(page === "contact")}>
            Contact
          </button>
        </nav>
      </header>

      <main style={{ maxWidth: "1120px", margin: "0 auto", padding: "28px 20px" }}>
        {page === "home" && (
          <section>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px", marginBottom: "20px" }}>
              <div>
                <h1 style={{ margin: 0, color: "#ffffff", fontSize: "28px" }}>Dragon Ball Character Showcase</h1>
                <p style={{ margin: "4px 0 0", color: "#fce7f3" }}>API 1: Dragon Ball Public API</p>
              </div>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by name, race, or affiliation..."
                style={{ padding: "10px 14px", borderRadius: "10px", border: "none", minWidth: "260px" }}
              />
            </div>

            {homeLoading && <p style={{ color: "#ffffff" }}>Loading characters...</p>}
            {homeError && <p style={{ color: "#fef08a" }}>{homeError}</p>}

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px" }}>
              {filteredCharacters.map((char) => (
                <article
                  key={char.id}
                  style={{
                    background: "#ffffff",
                    borderRadius: "16px",
                    padding: "14px",
                    boxShadow: "0 10px 24px rgba(0,0,0,0.18)",
                  }}
                >
                  <img
                    src={char.image}
                    alt={char.name}
                    style={{ width: "100%", height: "220px", objectFit: "contain", background: "#fdf2f8", borderRadius: "12px" }}
                  />
                  <h2 style={{ margin: "12px 0 4px", fontSize: "18px" }}>{char.name}</h2>
                  <p style={{ margin: 0, fontSize: "13px", color: "#4b5563" }}>
                    {char.race} • {char.affiliation}
                  </p>
                  <p style={{ margin: "6px 0 0", fontSize: "13px", fontWeight: 700, color: PINK }}>
                    Ki: {char.ki || "N/A"}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === "about" && (
          <section style={{ background: "#ffffff", borderRadius: "18px", padding: "24px", boxShadow: "0 12px 28px rgba(0,0,0,0.18)" }}>
            <h1 style={{ marginTop: 0 }}>About This Project</h1>
            <p style={{ color: "#374151", lineHeight: 1.6 }}>
              Multi-page React submission for Web Systems and Technologies 2 featuring a BLACKPINK-inspired hot pink (#db2777)
              theme, with each view connected to its own public API.
            </p>
            <div style={{ marginTop: "18px", padding: "16px", borderRadius: "12px", background: "#fdf2f8", border: '1px solid ${PINK}' }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: PINK }}>API 2: LIVE TRIVIA / FACT API</div>
              {aboutLoading && <p>Fetching fact...</p>}
              {aboutError && <p style={{ color: "#b91c1c" }}>{aboutError}</p>}
              {!aboutLoading && !aboutError && <p style={{ margin: "8px 0 12px", fontSize: "16px" }}>{fact}</p>}
              <button
                type="button"
                onClick={fetchFact}
                style={{ padding: "8px 14px", borderRadius: "8px", border: "none", background: PINK, color: "#fff", fontWeight: 700, cursor: "pointer" }}
              >
                Fetch Another Fact
              </button>
            </div>
          </section>
        )}

        {page === "contact" && (
          <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSentMsg("Message recorded for exam demo!");
              }}
              style={{ background: "#ffffff", borderRadius: "18px", padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}
            >
              <h1 style={{ margin: 0 }}>Contact</h1>
              <input required placeholder="Your name" style={{ padding: "10px", borderRadius: "8px", border: "1px solid #d1d5db" }} />
              <input required type="email" placeholder="Your email" style={{ padding: "10px", borderRadius: "8px", border: "1px solid #d1d5db" }} />
              <textarea required rows={4} placeholder="Message" style={{ padding: "10px", borderRadius: "8px", border: "1px solid #d1d5db" }} />
              <button type="submit" style={{ padding: "10px", borderRadius: "8px", border: "none", background: PINK, color: "#fff", fontWeight: 700, cursor: "pointer" }}>
                Send Message
              </button>
              {sentMsg && <p style={{ margin: 0, color: PINK, fontWeight: 700 }}>{sentMsg}</p>}
            </form>

            <div style={{ background: "#ffffff", borderRadius: "18px", padding: "24px" }}>
              <h2 style={{ marginTop: 0 }}>Directory (API 3: JSONPlaceholder)</h2>
              {contactLoading && <p>Loading contacts...</p>}
              {contactError && <p style={{ color: "#b91c1c" }}>{contactError}</p>}
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "10px" }}>
                {users.map((u) => (
                  <li key={u.id} style={{ padding: "12px", borderRadius: "10px", background: "#fdf2f8" }}>
                    <strong>{u.name}</strong>
                    <div style={{ fontSize: "13px", color: "#4b5563" }}>{u.email}</div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
