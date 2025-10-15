"use client";

import { UserProvider } from "./context/UserContext";
import Header from "./components/Header";
import Form from "./components/Form";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <UserProvider>
      <main className="container">
        <Header />
        <Form />
        <Footer />
      </main>
    </UserProvider>
  );
}
