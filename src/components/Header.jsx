import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === "Enter" && query.trim() !== "") {
      navigate(`/books?query=${encodeURIComponent(query.trim())}`);
    }
  };

  const goToWishlist = () => {
    navigate("/wishlist");
  };

  return (
    <header>
      <div className="div">
        <div className="top">
          <Link to="/">DevBooks</Link>

          <span>
            <FaHeart style={{ cursor: "pointer" }} onClick={goToWishlist} />
          </span>
        </div>
      </div>
      <div className="search">
        <input
          type="text"
          placeholder="Kitab axtar..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleSearch}
        />
      </div>
    </header>
  );
}

export default Header;
