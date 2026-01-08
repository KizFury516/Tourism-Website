import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import ImageSection from "./components/ImageSection";
import VideoSection from "./components/VideoSection";
import Activities from "./components/Activities";
import Cart from "./components/Cart";

// Imatges per cada activitat
import museumImg from "./assets/images/imageMuseum.jpg";
import lighthouseImg from "./assets/images/imageLighthouse.jpg";
import kayakImg from "./assets/images/imageKayak.png";
import tennisImg from "./assets/images/imageTennis.jpg";

function App() {
  const activitiesList = [
    { name: "Guided city tour", price: 30, description: "Enjoy a guided tour around the main streets and landmarks of Calella." },
    { name: "Museu del turisme visit", price: 7, description: "Discover the history of tourism in Calella at this fascinating museum.", image: museumImg },
    { name: "Lighthouse visit", price: 0, description: "Visit the iconic Calella lighthouse and enjoy panoramic views. Free entry!", image: lighthouseImg },
    { name: "Kayak activity", price: 32, description: "Explore the coastline and hidden coves of Calella by kayak.", image: kayakImg },
    { name: "Tennis activity", price: 15, description: "Enjoy a tennis session at one of Calella's sports clubs.", image: tennisImg }
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (activity) => {
    setCart((prev) => [...prev, { ...activity, added: true }]);
    setTimeout(() => {
      setCart((prev) =>
        prev.map((item) => ({ ...item, added: false }))
      );
    }, 500);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="App">
      <Header />

      {/* Intro + image + audio */}
      <section className="intro-section">
        <div className="intro-content">
          <div className="intro-text">
            <h2>About Calella</h2>
            <p>
              Calella is a charming coastal town in the Maresme region, north of Barcelona.
              Famous for its long sandy beaches, clear waters, and lively promenade, it is a
              destination for both relaxation and cultural experiences.
            </p>
            <p>
              Explore the old town, taste local cuisine, walk along the historic streets, and enjoy
              festivals and events during summer. Families, couples, and solo travelers all find
              something to enjoy in Calella.
            </p>
          </div>
          <ImageSection small />
        </div>

        {/* Audio under description */}
        <div className="audio-wrapper">
          <label htmlFor="background-audio" style={{ display: "block", fontWeight: "bold", marginBottom: "5px" }}>
            Background music
          </label>
          <audio id="background-audio" controls style={{ width: "100%" }}>
            <source src={require("./assets/audio/BackgroundMusic.mp3")} type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>
        </div>
      </section>

      <section className="video-section">
        <VideoSection />
      </section>
      <Activities activities={activitiesList} addToCart={addToCart} />
      <section className="cart-section">
        <Cart cart={cart} removeFromCart={removeFromCart} totalPrice={totalPrice} />
      </section>
    </div>
  );
}

export default App;
