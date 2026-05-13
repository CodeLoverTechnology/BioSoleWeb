import { } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import Index from "./pages/Index";
import Footer from "./component/Footer";
import Hero from "./component/Hero";
import About from "./component/AboutComponent";
import Product from "./component/Product";
import ContactUs from "./Pages/ContectUs";
import ScrollToTop from "./component/ScrollToTop";
import Blog from "./Pages/BlogList";
import BlogDetailsPage from "./Pages/BlogDetails";

const Home = () => {
    return (
        <>
            <Navbar />
            <Hero />
            <About />
            <Product showAll={false} />
            < Index />
            < Footer />
        </>
    )  

};
const Contact = () => {
    return (
        <>
            <Navbar />
            <ContactUs />
            <Footer />
        </>
    )
}
const Aboutus = () => {
    return (
        <>
            <Navbar />
            <About />
            <Footer />
        </>
    )
}
const AllProduct = () => {
    return (
        <>
            <Navbar />
            <Product showAll={true} />
            <Footer />
        </>
    )
}
const AllBlog = () => {
    return (
        <>
            <Navbar />
            <Blog />
            <Footer />
        </>
    )
}
const BlogDetailsWrapper = () => {
    return (
        <>
            <Navbar />

            <BlogDetailsPage />

            <Footer />
        </>
    );
};

function App() {
    return (
        <Router>   {/* ✅ IMPORTANT FIX */}
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/about" element={<Aboutus />} />
                <Route path="/products" element={<AllProduct />} />
                <Route path="/blog" element={<AllBlog />} />
                <Route path="/blog-details/:id" element={<BlogDetailsWrapper />}
                />

            </Routes>
        </Router>
    );
}

export default App;