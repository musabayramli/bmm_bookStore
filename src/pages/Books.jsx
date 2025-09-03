import { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "../components/BookCard";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectApiUrls } from "../store/apiSlice";

function Books() {
  const { resetBooksUrl, searchBaseUrl } = useSelector(selectApiUrls);
  const [books, setBooks] = useState([]);
  const [error, setError] = useState(null);

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchQuery = queryParams.get("query");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const url = searchQuery
          ? `${searchBaseUrl}/${searchQuery}`
          : resetBooksUrl;

        const response = await axios.get(url);
        setBooks(response.data.books);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchBooks();
  }, [resetBooksUrl, searchBaseUrl, searchQuery]);

  return (
    <div className="boxes">
      <h1>{searchQuery ? `Axtarış: "${searchQuery}"` : "Kitaplar"}</h1>
      {error && <p style={{ color: "red" }}>Hata: {error}</p>}
      <div className="conatiner">
        {books?.length > 0 ? (
          books.map((book, index) => (
            <BookCard key={index} {...book} id={book.id} />
          ))
        ) : (
          <p>Heç bir nəticə tapılmadı.</p>
        )}
      </div>
    </div>
  );
}

export default Books;
