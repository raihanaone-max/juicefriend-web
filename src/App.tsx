import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";

// Type
type Product = {
  name: string;
  price: string;
  image: string;
};

// Navbar
function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center">
  <img 
    src="/src/assets/logo2.png" 
    alt="JuiceFriend Logo"
  className="h-6 w-auto object-contain"
  />
</div>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-green-600 transition">Home</Link>
          <Link to="/menu" className="hover:text-green-600 transition">Menu</Link>
          <Link to="/about" className="hover:text-green-600 transition">About</Link>
          <Link to="/contact" className="hover:text-green-600 transition">Contact</Link>
        </div>

        {/* CTA */}
        <a
          href="https://wa.me/628xxxxxxxxxx"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-600 text-white px-5 py-2.5 rounded-full text-sm font-medium shadow-md hover:bg-green-700 hover:shadow-lg transition"
        >
          Order Now
        </a>

      </div>
    </nav>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-gray-100 mt-16 p-8 text-center text-sm">
      <p className="font-semibold">JuiceFriend - Wedusmart</p>
      <p className="text-gray-500 mt-1">Healthy Drinks Everyday</p>
      <div className="flex justify-center gap-4 mt-3">
        <Link to="/privacy">Privacy</Link>
        <Link to="/terms">Terms</Link>
        <Link to="/refund">Refund</Link>
      </div>
      <p className="text-gray-400 mt-4">© 2026 All rights reserved</p>
    </footer>
  );
}

// Home
function Home() {
  return (
    <div>
      <section className="text-center px-6 py-20 bg-gradient-to-br from-green-100 to-white">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="text-5xl font-bold text-green-700"
        >
          JuiceFriend
        </motion.h1>

        <p className="mt-4 text-gray-600 text-lg">
          Minuman sehat, segar, dan berkualitas setiap hari
        </p>

        <Link 
          to="/menu" 
          className="mt-6 inline-block bg-green-600 text-white px-8 py-3 rounded-full shadow hover:bg-green-700 transition"
        >
          Lihat Menu
        </Link>
      </section>

      {/* Produk */}
      <section className="p-10 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-8">Menu Favorit</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Jus Alpukat", img: "https://source.unsplash.com/300x300/?avocado" },
            { name: "Jus Mangga", img: "https://source.unsplash.com/300x300/?mango" },
            { name: "Jus Strawberry", img: "https://source.unsplash.com/300x300/?strawberry" },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
              <img src={item.img} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">{item.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimoni */}
      <section className="bg-green-50 p-10 text-center">
        <h2 className="text-2xl font-bold mb-6">Apa kata pelanggan?</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {["Seger banget!", "Harga murah, kualitas mantap", "Langganan tiap hari!"].map((t, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow">
              <p className="text-gray-600">\"{t}\"</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// Menu
function Menu() {
  const products: Product[] = [
    { name: "Jus Alpukat", price: "Rp15.000", image: "https://source.unsplash.com/300x300/?avocado" },
    { name: "Jus Mangga", price: "Rp14.000", image: "https://source.unsplash.com/300x300/?mango" },
    { name: "Jus Strawberry", price: "Rp16.000", image: "https://source.unsplash.com/300x300/?strawberry" },
  ];

  return (
    <div className="p-10 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-8 text-center">Menu Kami</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {products.map((item, i) => (
          <div key={i} className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
            <img src={item.image} className="w-full h-48 object-cover" />
            <div className="p-4 flex justify-between">
              <span>{item.name}</span>
              <span className="text-green-600 font-semibold">{item.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// About
function About() {
  return (
    <div className="p-10 max-w-2xl mx-auto text-center">
      <h2 className="text-2xl font-bold">Tentang Kami</h2>
      <p className="mt-4 text-gray-600">
        JuiceFriend adalah brand minuman sehat dari Semarang sejak 2024.
      </p>
    </div>
  );
}

// Contact
function Contact() {
  return (
    <div className="p-10 max-w-xl mx-auto text-center">
      <h2 className="text-2xl font-bold">Kontak</h2>
      <p className="mt-4 text-gray-600">WhatsApp: 08xxxxxxxxxx</p>
      <p>Email: juicefriend@gmail.com</p>
      <p>Semarang, Indonesia</p>
    </div>
  );
}

// Policy Pages
function Privacy() {
  return <div className="p-10">Privacy Policy</div>;
}
function Terms() {
  return <div className="p-10">Terms & Conditions</div>;
}
function Refund() {
  return <div className="p-10">Refund Policy</div>;
}

// App
export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/refund" element={<Refund />} />
      </Routes>
      <Footer />
    </Router>
  );
}