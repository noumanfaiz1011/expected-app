
import React from 'react'

const Navigation = () => {
  return (
    <div>
          {/* Navbar */}
      <nav className="navbar">
         <img src="/images/image.png" alt="logo" className="logo" />
        <ul className="nav-links">
          <li><a href="#">Menu</a></li>
          <li><a href="#">Location</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Contact</a></li>
        </ul>

        <button className="login-btn">Log in</button>
      </nav>
    </div>
  )
}

export default Navigation