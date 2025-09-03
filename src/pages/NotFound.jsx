import { Link } from "react-router-dom";


function NotFound() {
  return (
    <div className="notfound-container">
      <div className="notfound-content">
        <h1 className="notfound-title">404</h1>
        <p className="notfound-text">Səhifə tapılmadı 😢</p>
        <Link to="/" className="notfound-button">
          Ana səhifəyə qayıt
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
