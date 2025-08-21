// src/pages/CartPage.jsx
import React, { useState } from "react";

// Example cart data
const initialCart = [
  {
    id: 1,
    name: "Mustang GT",
    price: 35,
    img: "/img/mustang.png",
    quantity: 1,
  },
  {
    id: 2,
    name: "911 Carrera",
    price: 95,
    img: "/img/911.png",
    quantity: 2,
  },
];

const CartPage = () => {
  const [cart, setCart] = useState(initialCart);

  // Quantity update handlers
  const updateQuantity = (id, qty) => {
    setCart(cart =>
      cart.map(item =>
        item.id === id ? { ...item, quantity: Math.max(1, qty) } : item
      )
    );
  };

  // Remove item from cart
  const removeFromCart = id => {
    setCart(cart => cart.filter(item => item.id !== id));
  };

  // Cart total
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen px-6 py-10 w-screen">
      <h2 className="text-3xl font-bold mb-8">Your Cart</h2>
      {cart.length === 0 ? (
        <div className="bg-gray-800 p-8 rounded-xl text-center">Your cart is empty.</div>
      ) : (
        <div className="space-y-8 max-w-2xl mx-auto">
          {cart.map(item => (
            <div key={item.id} className="flex items-center bg-gray-800 rounded-lg p-6 shadow">
              <img
                src={item.img}
                alt={item.name}
                className="w-24 h-20 object-contain rounded mr-8"
              />
              <div className="flex-1">
                <h3 className="text-xl font-medium mb-2">{item.name}</h3>
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-gray-400">Price:</span>
                  <span className="text-red-400">${item.price}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-gray-400">Qty:</span>
                  <button
                    className="px-2 py-1 bg-gray-700 rounded hover:bg-gray-600"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    className="px-2 py-1 bg-gray-700 rounded hover:bg-gray-600"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg ml-8"
              >
                Remove
              </button>
            </div>
          ))}
          {/* Cart total section */}
          <div className="bg-gray-800 rounded-lg p-6 flex items-center justify-between mt-4">
            <span className="text-xl font-semibold">Total</span>
            <span className="text-2xl font-bold text-red-400">${cartTotal}</span>
          </div>
          {/* Checkout button */}
          <button className="w-full bg-red-500 hover:bg-red-600 py-4 text-xl rounded-lg font-semibold mt-6">
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default CartPage;
