"use client";

import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function Header() {
  const { username, toggleTheme, theme } = useContext(UserContext);

  return (
    <header className="header">
      <h1 className="fade-in">
        Welcome, <span className="highlight">{username}</span> 
      </h1>
      <button className="theme-btn" onClick={toggleTheme}>
        {theme === "light" ? " Dark Mode" : " Light Mode"}
      </button>
    </header>
  );
}
