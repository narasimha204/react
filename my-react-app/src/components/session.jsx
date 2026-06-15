import React, { useEffect, useRef } from "react";

const products = [
  { name: "Sourdough", price: "$6.50", img: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=900" },
  { name: "Croissant", price: "$3.50", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900" },
  { name: "Baguette", price: "$4.50", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900" },
  { name: "Cinnamon Roll", price: "$4.00", img: "https://images.unsplash.com/photo-1542826438-bd32f43d626f?w=900" },
];

export default function Section() {
  const observerRef = useRef();

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.18 }
    );

    document.querySelectorAll(".animate").forEach((el) => observerRef.current.observe(el));
    return () => observerRef.current.disconnect();
  }, []);

  return (
    <main>
      <Hero />
      <FeatureCards />
      <About />
      <Products products={products} />
      <CTA />
    </main>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-content">
        <h1 className="hero-title animate">Artisan Bakery NYC</h1>
        <p className="hero-copy animate" style={{ animationDelay: "0.25s" }}>
          Freshly baked sourdough, pastries, and artisan breads made daily.
        </p>
        <a href="#menu" className="btn animate" style={{ animationDelay: "0.45s" }}>
          View Menu
        </a>
      </div>
    </section>
  );
}

function FeatureCards() {
  const features = [
    { icon: "🌾", title: "Organic Ingredients", text: "Premium flour and natural starters every day." },
    { icon: "👨‍🍳", title: "Handmade Daily", text: "Every loaf shaped by hand and baked fresh." },
    { icon: "🚚", title: "Local Delivery", text: "Free NYC delivery on orders over $30." },
  ];

  return (
    <section className="features container">
      {features.map((feature, index) => (
        <article
          key={feature.title}
          className="feature-card animate"
          style={{ animationDelay: `${index * 0.15}s` }}
        >
          <div className="feature-icon">{feature.icon}</div>
          <h3>{feature.title}</h3>
          <p>{feature.text}</p>
        </article>
      ))}
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <div className="container about-wrap">
        <div className="about-img animate slide-left">
          <img
            src="https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?w=900"
            alt="Bakery team"
          />
        </div>
        <div className="about-text animate slide-right">
          <h2>Crafted with Passion Since 1999</h2>
          <p>
            From our first small Brooklyn oven to a neighborhood favorite, we still bake every loaf with
            the same care, craft, and community spirit.
          </p>
          <a href="#menu" className="btn">
            Our Story
          </a>
        </div>
      </div>
    </section>
  );
}

function Products({ products }) {
  return (
    <section className="products" id="menu">
      <div className="container">
        <h2 className="section-title animate">Our Fresh Bakes</h2>
        <p className="section-subtitle animate">Baked daily with love and traditional recipes.</p>
        <div className="product-grid">
          {products.map((product, index) => (
            <article
              key={product.name}
              className="product-card animate scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="product-img">
                <img src={product.img} alt={product.name} />
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="price">{product.price}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="cta" id="contact">
      <div className="container cta-inner">
        <h2 className="animate">Visit Us Today</h2>
        <p className="animate">123 Baker Street, Brooklyn NYC. Open daily 7AM - 8PM.</p>
        <a href="tel:5551234567" className="btn animate">
          Call to Order
        </a>
      </div>
    </section>
  );
}

