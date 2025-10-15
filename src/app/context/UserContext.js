"use client";

import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [username, setUsername] = useState("Guest");
  const [theme, setTheme] = useState("light");

  const updateUsername = (newName) => setUsername(newName);
  const resetUsername = () => setUsername("Guest");
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <UserContext.Provider
      value={{ username, updateUsername, resetUsername, theme, toggleTheme }}
    >
      <div className={`app ${theme}`}>{children}</div>
    </UserContext.Provider>
  );
};
