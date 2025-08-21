// src/pages/ShoppingPage.jsx
import React, { useState } from "react";

// Sample data
const CARS = [
  { id: 1, name: "Vintage Racer", company: "Hot Wheels", price: "$25", img: "/images/hotwheels1.jpg" },
  { id: 2, name: "Muscle Speedster", company: "Matchbox", price: "$30", img: "/images/matchbox1.jpg" },
  { id: 3, name: "City Roadster", company: "Majorette", price: "$22", img: "/images/majorette1.jpg" },
  { id: 4, name: "Classic Coupe", company: "Hot Wheels", price: "$28", img: "/images/hotwheels2.jpg" },
  { id: 5, name: "Rescue Truck", company: "Matchbox", price: "$18", img: "/images/matchbox2.jpg" },
  { id: 6, name: "Off-road Adventure", company: "Majorette", price: "$27", img: "/images/majorette2.jpg" }
];

const COMPANIES = [...new Set(CARS.map(car => car.company))];

export default function ShoppingPage() {
  const [selectedCompany, setSelectedCompany] = useState("All");
  const [search, setSearch] = useState("");

  const filteredCars = CARS.filter(
    car =>
      (selectedCompany === "All" || car.company === selectedCompany) &&
      car.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-900 min-h-screen flex w-screen">
      {/* Sidebar */}
      <aside className="w-48 bg-gray-950 p-6 border-r border-gray-800 hidden md:block">
        <h2 className="text-white text-xl font-semibold mb-6">Companies</h2>
        <ul className="space-y-3">
          <li>
            <button
              onClick={() => setSelectedCompany("All")}
              className={`w-full text-left ${
                selectedCompany === "All" ? "text-red-400" : "text-gray-300"
              } hover:text-red-400`}
            >
              All
            </button>
          </li>
          {COMPANIES.map(company => (
            <li key={company}>
              <button
                onClick={() => setSelectedCompany(company)}
                className={`w-full text-left ${
                  selectedCompany === company ? "text-red-400" : "text-gray-300"
                } hover:text-red-400`}
              >
                {company}
              </button>
            </li>
          ))}
        </ul>
      </aside>
      {/* Main content */}
      <main className="flex-1 p-8">
        {/* Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <h1 className="text-3xl font-bold text-white mb-4 md:mb-0">Shop Cars</h1>
          <input
            type="text"
            placeholder="Search cars..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-gray-800 text-gray-200 rounded-md px-4 py-2 w-full md:w-72 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>
        {/* Products Grid */}
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCars.length === 0 ? (
            <div className="col-span-full text-center text-gray-500">No cars found.</div>
          ) : (
            filteredCars.map(car => (
              <div key={car.id} className="bg-gray-800 rounded-xl overflow-hidden shadow hover:scale-105 transform transition flex flex-col items-center p-6">
                <img src={car.img} alt={car.name} className="h-32 mb-4 object-contain" />
                <h3 className="text-lg font-semibold text-white">{car.name}</h3>
                <p className="text-gray-400">{car.company}</p>
                <p className="text-red-400 font-medium mt-2">{car.price}</p>
                <button className="mt-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg">Add to Cart</button>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
