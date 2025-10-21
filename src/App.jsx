import React from 'react'

const products = [
  {
    product: {
      name: "NIKE AIR FORCE 1 '07 (white/black)",
      price: "$89.99",
      description: "I lost left shoe, don’t need this one anymore. Please buy it.",
      img: "/nike.png",
    },
    backgroundColor: '#e0e0e0',
    buttonColor: '#a0a0a0',
  },
  {
    product: {
      name: "NIKE AIR FORCE 1 '07 (white/black)",
      price: "$89.99",
      description: "I lost left shoe, don’t need this one anymore. Please buy it.",
      img: "/nike.png",
    },
    backgroundColor: '#87CEFA',
    buttonColor: '#FFD700',
  },
  {
    product: {
      name: "NIKE AIR FORCE 1 '07 (white/black)",
      price: "$89.99",
      description: "I lost left shoe, don’t need this one anymore. Please buy it.",
      img: "/nike.png",
    },
    backgroundColor: '#dda0dd',
    buttonColor: '#90EE90',
  },
  {
    product: {
      name: "NIKE AIR FORCE 1 '07 (white/black)",
      price: "$89.99",
      description: "I lost left shoe, don’t need this one anymore. Please buy it.",
      img: "/nike.png",
    },
    backgroundColor: '#ffb6c1',
    buttonColor: '#FFD700',
  },
  {
    product: {
      name: "NIKE AIR FORCE 1 '07 (white/black)",
      price: "$89.99",
      description: "I lost left shoe, don’t need this one anymore. Please buy it.",
      img: "/nike.png",
    },
    backgroundColor: '#ffb6c1',
    buttonColor: '#FFD700',
  },
  {
    product: {
      name: "NIKE AIR FORCE 1 '07 (white/black)",
      price: "$89.99",
      description: "I lost left shoe, don’t need this one anymore. Please buy it.",
      img: "/nike.png",
    },
    backgroundColor: '#ffb6c1',
    buttonColor: '#FFD700',
  },
  
]

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-500 to-pink-500 p-10">
      <h1 className="text-4xl font-extrabold text-white mb-8">Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((element, i) => (
          <div
            key={i}
            className="w-[360px] h-[566px] flex flex-col overflow-hidden"
            style={{ backgroundColor: element.backgroundColor }}
          >
            <div>
              <img
                src={element.product.img}
                alt={element.product.name}
                className="w-full h-[230px] object-cover"
              />
            </div>

            <div className="p-6 flex flex-col justify-between flex-grow">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {element.product.name}
                </h2>
                <p className="text-md text-gray-800 mt-1">{element.product.price}</p>
                <p className="text-sm text-gray-700 mt-2">{element.product.description}</p>
              </div>

              <button
                className="text-sm font-medium mt-6 py-2 w-full"
                style={{ backgroundColor: element.buttonColor }}
              >
                Add to cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
