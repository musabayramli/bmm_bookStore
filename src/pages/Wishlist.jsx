import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { removeFromWishlist, selectWishlist } from "../store/wishlistSlice";

function Wishlist() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const wishlist = useSelector(selectWishlist);

  const handleRemove = (id) => {
    dispatch(removeFromWishlist(id));
  };

  const goToWishlist = () => {
    navigate("/wishlist");
  };

  const handleDownload = (downloadUrl, title) => {
    if (!downloadUrl) {
      alert("İndirme linki bulunamadı!");
      return;
    }

    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = `${title}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (wishlist.length === 0)
    return (
      <div
        style={{
          backgroundColor: "#0d1117",
          color: "#c9d1d9",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <div style={{ fontSize: "5rem", animation: "pulse 1.5s infinite" }}>
          🖤
        </div>
        <h2 style={{ marginTop: "10px" }}>Wishlist boşdur</h2>
        <p
          style={{ maxWidth: "400px", margin: "10px 0 20px", fontSize: "16px" }}
        >
          Əlavə etdiyin kitablar burada görünəcək. Sevdiyin kitabı tap və
          wishliste əlavə et 📚
        </p>
        <button
          onClick={() => navigate("/")}
          style={{
            backgroundColor: "#f14e4e",
            color: "#fff",
            border: "none",
            padding: "10px 20px",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
            transition: "background-color 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#da3633")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#f14e4e")}
        >
          Ana səhifəyə qayıt
        </button>

        <style>
          {`
          @keyframes pulse {
            0% { transform: scale(1); opacity: 0.7; }
            50% { transform: scale(1.1); opacity: 1; }
            100% { transform: scale(1); opacity: 0.7; }
          }
        `}
        </style>
      </div>
    );

  return (
    <div style={{ background: "black", height: "100vh" }}>
      <div className="div">
        <div className="top">
          <Link to="/">DevBooks</Link>
          <span>
            <FaHeart style={{ cursor: "pointer" }} onClick={goToWishlist} />
          </span>
        </div>
      </div>
      <h1 style={{ textAlign: "center" }}>Wishlist</h1>
      <div>
        {wishlist.map((book) => (
          <div key={book.id} style={{ marginBottom: "10px" }} className="wish">
            <div>
              <strong>{book.title}</strong>
            </div>
            <div className="btns">
              <button onClick={() => handleDownload(book.download, book.title)}>
                ⬇️ Download
              </button>
              <button onClick={() => handleRemove(book.id)}>❌ Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wishlist;
