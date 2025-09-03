import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { FaHeart } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { selectApiUrls } from "../store/apiSlice";
import {
  addToWishlist,
  selectWishlist,
} from "../store/wishlistSlice";

function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [book, setBook] = useState(null);
  const wishlist = useSelector(selectWishlist);
  const { bookDetail } = useSelector(selectApiUrls);

  const goToWishlist = () => {
    navigate("/wishlist");
  };

  const isAlreadyInWishlist = wishlist.some((b) => b.id === book?.id);

  const handleAddToWishlist = () => {
    if (!isAlreadyInWishlist && book) {
      dispatch(addToWishlist(book));
    }
  };

  useEffect(() => {
    axios
      .get(`${bookDetail}/${id}`)
      .then((res) => {
        setBook(res.data);
      })
      .catch((err) => console.error(err));
  }, [id, bookDetail]);

  if (!book) return <p style={{ color: "white" }}>Yüklənir...</p>;

  return (
    <div style={{ background: "black", minHeight: "100vh", color: "white" }}>
      <div className="div">
        <div className="top">
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>
            DevBooks
          </Link>
          <span>
            <FaHeart
              style={{ cursor: "pointer", marginLeft: "10px" }}
              onClick={goToWishlist}
            />
          </span>
        </div>
      </div>

      <div className="detail_container">
        <img src={book.image} alt={book.title} />
        <div>
          <h1>{book.title}</h1>
          <p>{book.description}</p>
          <div className="content">
            <p>
              <strong>Authors:</strong> {book.authors}
            </p>
            <p>
              <strong>Publisher:</strong> {book.publisher}
            </p>
            <p>
              <strong>Year:</strong> {book.year}
            </p>
            <p>
              <strong>Pages:</strong> {book.pages}
            </p>
          </div>

          <button
            onClick={handleAddToWishlist}
            disabled={isAlreadyInWishlist}
            className="btn"
          >
            <FaHeart color="red" size={16} />
            <strong>
              {isAlreadyInWishlist
                ? "Wishliste əlavə edildi"
                : "Add to Wishlist"}
            </strong>
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookDetail;
