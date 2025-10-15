"use client";

import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";

export default function Form() {
  const { updateUsername, resetUsername } = useContext(UserContext);
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() !== "") {
      updateUsername(inputValue);
      setInputValue("");
    }
  };

  return (
    <form className="form fade-in" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter new username..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button type="submit" className="update-btn">
        Update
      </button>
      <button
        type="button"
        className="reset-btn"
        onClick={resetUsername}
        title="Reset to Guest"
      >
        Reset
      </button>
    </form>
  );
}
