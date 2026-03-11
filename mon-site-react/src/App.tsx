
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from 'react-router-dom';
import About from './About';
import Contact from './Contact';

function Home() {
  return (
    <main style={{ textAlign: 'center', marginTop: '80px' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>



      </h2>
      <p style={{ fontSize: '1.2rem', color: '#555' }}>

      </p>
    </main>
  );
}

function App() {
  return (
    <Router>
      <div>
        <header style={{
          top: 0,
          width: '100%',
          position: 'fixed',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '20px 40px',
          background: '#282c34',
          color: 'white',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
        }}>
          <h1 style={{ margin: 0, fontSize: '2rem', letterSpacing: '2px' }}>Bienvenue</h1>
          <div className='buttonContainer'>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <button style={{ marginRight: '15px', padding: '10px 20px', borderRadius: '5px', border: 'none', background: '#61dafb', color: '#282c34', fontWeight: 'bold', cursor: 'pointer' }}>Accueil</button>
            </Link>
            <Link to="/about" style={{ textDecoration: 'none' }}>
              <button style={{ marginRight: '15px', padding: '10px 20px', borderRadius: '5px', border: 'none', background: '#61dafb', color: '#282c34', fontWeight: 'bold', cursor: 'pointer' }}>À propos</button>
            </Link>
            <Link to="/contact" style={{ textDecoration: 'none' }}>
              <button style={{ padding: '10px 20px', borderRadius: '5px', border: 'none', background: '#61dafb', color: '#282c34', fontWeight: 'bold', cursor: 'pointer' }}>Contact</button>
            </Link>
          </div>
        </header>
        <div style={{ paddingTop: '100px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
