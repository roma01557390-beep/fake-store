import { Routes, Route } from "react-router-dom";
import "./App.css";
import NavBar from "./components/NavBar";
import ProductList from "./components/ProductList";
import About from "./components/About";
import Contact from "./components/Contact";
import ProductDetail from "./components/ProductDetail";
import NotFound from "./components/NotFound";
import Footer from "./components/Footer";
import { Offline, Online } from "react-detect-offline";

function App() {
  return (
    <>
      <NavBar />
      <Online>
        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/Products" element={<ProductList />} />
            <Route path="/About" element={<About />} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </Online>
      <Offline>
        <div className="offline-message d-flex justify-content-center align-items-center vh-100">
          <div className="alert alert-danger text-center p-4 rounded shadow-sm">
            You are offline. Please check your internet connection.
          </div>
        </div>
      </Offline>
      <Footer />
    </>
  );
}

export default App;
