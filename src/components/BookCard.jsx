import { useNavigate } from "react-router-dom";

function BookCard({ image, id }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/books/${id}`);
  };

  return (
    <div
      className="book-card"
      onClick={handleClick}
      style={{ cursor: "pointer" }}
    >
      <div className="img-container">
        <img src={image} alt="Book Cover" />
      </div>
    </div>
  );
}

export default BookCard;
