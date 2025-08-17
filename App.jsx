import React from "react";
import "./App.css";
import ProductCard from "./ProductCard";

function App() {
  // Array of product objects
  const products = [
    {
      image: "https://tse2.mm.bing.net/th/id/OIP.zLCp_8BNkmrps2eSniHf1gHaHh?pid=Api&P=0&h=180",
      name: "Barbie T-shirt",
      price: 300.99,
      description: "A stylish shirt featuring a Barbie design, perfect for fans of the iconic doll. Made with high-quality materials for comfort and durability.",
    },
    {
      image: "https://superteeshops.b-cdn.net/wp-content/uploads/2021/02/Mcdonalds-T-shrit.jpg",
      name: "McDonald's T-shirt",
      price: 500.99,
      description: "A fun and casual T-shirt featuring the iconic McDonald's logo, made from soft cotton for everyday wear.",
    },
    {
      image: "https://tse4.mm.bing.net/th/id/OIP.8kPxJI9iPvC6jI4Dv_Sm6AHaHh?pid=Api&P=0&h=180",
      name: "COD T-shirt",
      price: 599.99,
      description: "A Call of Duty-themed T-shirt for gamers, featuring a bold design and comfortable fit. Perfect for showing off your love for the game.",
    },
    {
      image: "https://lzd-img-global.slatic.net/g/ff/kf/Sdcd2877fcc414c84ab163bdfa0d2720au.jpg_720x720q80.jpg_.webp",
      name: "Roblox T-shirt",
      price: 599.99,
      description: "A cool Roblox-themed T-shirt that showcases your love for the game. Made from soft, breathable fabric for all-day comfort.",
    },
    {
      image: "https://tse3.mm.bing.net/th/id/OIP.KaF4feQ5RnSALEbvuvihmQHaHa?pid=Api&P=0&h=180",
      name: "Minecraft T-shirt",
      price: 499.99,
      description: "A stylish Minecraft T-shirt featuring iconic game elements. Made from high-quality cotton for comfort and durability.",
    },
    {
      image: "https://images.bonanzastatic.com/afu/images/3654/9855/78/1088.jpg",
      name: "League of Legends T-shirt",
      price: 699.99,
      description: "A League of Legends T-shirt for true fans, showcasing your favorite game in style. Crafted from premium materials for a comfortable fit.",
    },
  ];

  return (
    <div className="app">
      {products.map((product, index) => (
        <ProductCard
          key={index}
          image={product.image}
          name={product.name}
          price={product.price}
          description={product.description}
        />
      ))}
    </div>
  );
}

export default App;
