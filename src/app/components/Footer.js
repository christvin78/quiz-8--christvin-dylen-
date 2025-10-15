"use client";

import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function Footer() {
  const { username } = useContext(UserContext);

  return (
    <footer className="footer fade-in">
      <p>Logged in as <strong>{username}</strong></p>
      <p className="credit">Made with Love using Context API</p>
    </footer>
  );
}
