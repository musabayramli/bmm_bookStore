import { Routes, Route } from "react-router-dom";
// import { ContextProvider } from "./context/ContextProvider";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Books from "./pages/Books";
import "./App.css";
import BookDetail from "./pages/BookDetail";
import Wishlist from "./pages/Wishlist";
import { Provider } from "react-redux";
import { store } from "./store/store";
function App() {
  return (
    <Provider store={store}>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/about" element={<About />} /> */}
        <Route path="/books" element={<Books />} />
        <Route path="/books/:id" element={<BookDetail />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Provider>
  );
}

export default App;
