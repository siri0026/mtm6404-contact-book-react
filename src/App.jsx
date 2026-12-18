import { Link, Outlet } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <div className="app">

      {/* 1. Header and navigation */}
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand">
            directory /
          </Link>

          <nav>
            <Link to="/">All contacts</Link>
            <Link to="/contacts/new">Add contact</Link>
          </nav>
        </div>
      </header>

      {/* 2. Page content */}
      <main className="container">
        <Outlet />
      </main>

      {/* 3. Footer */}
      <footer className="site-footer">
        <span>directory / 2026</span>
        <span>Made for connection.</span>
      </footer>

    </div>
  )
}

export default App