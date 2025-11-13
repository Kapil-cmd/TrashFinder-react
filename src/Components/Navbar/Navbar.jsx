import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar({
  bgColor = "#222",
  linkColor = "goldenrod",
  height = "70px",
  showSearch = true
}) {
  return (
    <nav
      className={styles.navbar}
      style={{ backgroundColor: bgColor, height: height }}
    >
      <ul className={styles.navlist}>
        <li>
          <NavLink
            to="/"
            style={{ color: linkColor }}
            className={({ isActive }) => (isActive ? styles.activeNav : undefined)}
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/login"
            style={{ color: linkColor }}
            className={({ isActive }) => (isActive ? styles.activeNav : undefined)}
          >
            Login
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/register"
            style={{ color: linkColor }}
            className={({ isActive }) => (isActive ? styles.activeNav : undefined)}
          >
            Register
          </NavLink>
        </li>
      </ul>

      {showSearch && (
        <div className={styles.navsearch}>
          <input type="text" placeholder="Search" />
          <button type="submit">Search</button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
