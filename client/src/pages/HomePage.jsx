
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import featuredCarDetails from "../database/featuredCars";

export default function HomePage() {
  const [products,setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(()=>{
    async function loader(){
      const data = await featuredCarDetails();
      setProducts(data);
    }
    loader();
  },[]);

  const handleClick = () => {
    navigate('/shop');
  }

  return (
    <div className="bg-neutral-900 text-gray-100 min-h-screen flex flex-col w-screen">
      {/* Navbar */}
      <Navbar />
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-center px-8 py-20 hero">
        {/* Hero Background Video */}
        <video autoPlay muted loop playsInline className="hero-video">
          <source src="../src/assets/pinterest-video.mp4" type="video/mp4"/>
          Your browser does not support HTML5 video.
        </video>
        <div className="md:w-1/2 flex flex-col items-center justify-center hero-content">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight text-white">
            Drive Imagination <br /> Collect Timeless Classics
          </h2>
          <p className="mt-20 text-lg text-gray-400 max-w-md">
            Discover our premium selection of toy cars – crafted with detail, 
            passion, and style to ignite every collector’s dream.
          </p>
          <button onClick={handleClick} className="mt-8 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-base font-medium">
            Shop Now
          </button>
        </div>
        {/* <img
          src="/images/hero-car.png"
          alt="Hero Car"
          className="md:w-1/2 w-full mt-10 md:mt-0"
        /> */}
      </section>

      {/* Featured Products */}
      <section className="px-8 py-16">
        <h3 className="text-2xl font-semibold mb-10">Featured Cars</h3>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {products?
          (products.map((product, index) => (
            <div
              key={index}
              className="bg-neutral-800 rounded-xl overflow-hidden shadow hover:scale-105 transform transition"
            >
              <img
                src={product.img}
                alt={product.model}
                className="w-full h-48 object-cover"
              />
              <div className="p-5">
                <h4 className="text-lg font-medium">{product.model.toUpperCase()}</h4>
                <p className="text-gray-400">{product.price}</p>
                <button className="mt-4 w-full px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-sm">
                  Add to Cart
                </button>
              </div>
            </div>
          ))
          ):(
            <h4>Loading Cars...</h4>
          )}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

// "use client";
// import { useEffect, useState } from "react";
// import fetchCars from "../database/cars";
// import { createCarImage } from "../database/createCarImage";

// export default function HomePage() {
//   const [cars, setCars] = useState([]);
//   const [imageSrc, setImageSrc] = useState("");

//   useEffect(() => {
//     async function loadCars() {
//       const data = await fetchCars();
//       setCars(data);
//       setImageSrc(createCarImage(data[0]));
//     }
//     loadCars();
//   }, []);

//   return (
//     <div>
//       <h1>Cars</h1>
//       <pre>{JSON.stringify(cars, null, 2)}</pre>
//       <div>
//         <h2>Camry</h2>
//         <img src={imageSrc} alt="car" />
//       </div>
//     </div>
//   );
// }

