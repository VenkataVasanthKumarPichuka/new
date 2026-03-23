import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-sm w-full text-center">
        
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Welcome 👋
        </h1>
        
        <p className="text-gray-600 mb-6">
          This is a simple Tailwind CSS card in React.
        </p>

        <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition duration-300">
          Click Me
        </button>

      </div>
    </div>
  );
}