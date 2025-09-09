import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeNav, setActiveNav] = useState("home");
  const totalSlides = 4;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "services", "location", "contact"];
      let current = "home";
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 80 && rect.bottom > 80) {
            current = id;
          }
        }
      });
      setActiveNav(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      {/* Header */}
      <header id="home" className="bg-blue-600 text-white py-12 text-center">
        <h1 className="text-3xl font-bold">Frank Kay Solution (ISP) & Networking</h1>
        <p className="text-lg">Your Reliable Internet & Networking Partner</p>
      </header>

      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-blue-900 text-white py-3 text-center z-50">
        {[
          { id: "home", label: "Home" },
          { id: "about", label: "About" },
          { id: "services", label: "Services" },
          { id: "contact", label: "Contact" },
        ].map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`mx-4 font-bold hover:text-yellow-400 ${
              activeNav === link.id ? "text-yellow-400 border-b-2 border-yellow-400" : ""
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Slider */}
      <div className="slider-container max-w-4xl mx-auto mt-24 relative overflow-hidden rounded-xl shadow-md">
        <div
          className="slider flex transition-transform duration-700"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {[
            "image1.jpg",
            "image2.jpg",
            "image3.jpg",
            "image4.jpg",
          ].map((src, index) => (
            <div key={index} className="slide min-w-full">
              <img src={src} alt={`Slide ${index + 1}`} className="w-full h-[350px] object-contain" />
            </div>
          ))}
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <span
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full border-2 cursor-pointer transition ${
                currentSlide === index ? "bg-blue-600 opacity-100" : "bg-white opacity-50"
              }`}
            ></span>
          ))}
        </div>
      </div>

      {/* About */}
      <section id="about" className="py-12 px-6 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-4">About Us</h2>
        <p className="text-center">
          Frank Kay Solution provides high-speed internet and professional networking solutions for
          businesses and homes. We are committed to delivering reliable connectivity and top-notch
          support for all our clients.
        </p>
      </section>

      {/* Services */}
      <section id="services" className="py-12 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-8">Our Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { title: "Fiber Internet", desc: "Fast and stable fiber-optic internet for homes and offices." },
            { title: "Network Setup", desc: "Professional LAN/WAN setup for businesses of any size." },
            { title: "Wi-Fi Installation", desc: "Seamless Wi-Fi coverage for your home or workplace." },
            { title: "IT Support", desc: "24/7 technical support to keep your systems running." },
            { title: "Cyber Security", desc: "Protect your data and networks with our security solutions." },
            { title: "Cloud Solutions", desc: "Secure cloud storage and backup for your business needs." },
          ].map((service, index) => (
            <div key={index} className="bg-gray-100 p-6 rounded-lg shadow text-center">
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Location */}
      <section id="location" className="py-12 px-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-4">Locate Us</h2>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.1879788850206!2d-1.76244669999998!3d4.908187000000007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfe77963084f8a43%3A0xf52342d0b49b3ba6!2sFrank%20Kay%20Solution!5e0!3m2!1sen!2sgh!4v1756750153942!5m2!1sen!2sgh"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        <p className="text-center mt-2">Windy Ridge, Takoradi, Western Region, Ghana</p>
      </section>

      {/* Contact */}
      <section id="contact" className="py-12 px-6 max-w-3xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
        <p>
          Email: <a href="mailto:info.frankkaysolutions@gmail.com" className="text-blue-600">info.frankkaysolutions@gmail.com</a>
        </p>
        <p>
          WhatsApp: <a href="https://wa.me/233506699990" target="_blank" rel="noreferrer" className="text-blue-600">+233506699990</a>
        </p>
        <p>Or</p>
        <p>
          Call Us On: <a href="tel:+233506699990" className="text-blue-600">0506699990</a>
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 text-white py-6 text-center">
        <p>&copy; 2025 Frank Kay Solution. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
