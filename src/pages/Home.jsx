import React from "react";
import Header from "../components/Header";
import Books from "./Books";

function Home() {
  return (
    <div className="layout">
      <Header />
      <Books />
    </div>
  );
}

export default Home;
