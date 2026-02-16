
import React, { useState } from "react";

export default function Header({ getdata, getCategoryMeals }) {
  const [selected, setSelected] = useState("All");

  const categories = [
    "All", "Beef", "BreakFast", "Chicken", "Dessert", "Goat", "Lamb", 
    "Miscellaneous", "Pasta", "Pork", "Seafood", "Side", "Starter", 
    "Vegan", "Vegetarian"
  ];

  const handleSelect = (value) => {
    setSelected(value);
    if (value === "All") {
      getdata();
    } else {
      getCategoryMeals(value);
    }
  };

  // تنسيقات العناصر
  const baseStyle = "inline-block px-4 py-2 border rounded-full transition-all duration-300 cursor-pointer";
  const normalStyle = "border-gray-400 text-gray-500 hover:bg-white hover:shadow-md";
  const activeStyle = "bg-black text-white border-black shadow-lg";

  return (
    <div className="p-4 sm:ml-64 bg-[#f4f2ee]">
      <h1 className="text-4xl font-bold bg-gradient-to-r from-[#F29724] to-[#c90505] bg-clip-text text-transparent pacifico-regular mb-8">
        Learn, Cook, Eat Your Food
      </h1>

      {/* الكمبيوتر - أزرار فلترة */}
      <ul className="hidden md:flex flex-wrap gap-3 border-b border-gray-200 pb-8">
        {categories.map((cat) => (
          <li key={cat}>
            <button
              onClick={() => handleSelect(cat)}
              className={`${baseStyle} ${selected === cat ? activeStyle : normalStyle}`}
            >
              {cat}
            </button>
          </li>
        ))}
      </ul>

      {/* الموبايل - قائمة منسدلة */}
      <div className="md:hidden mt-4">
        <select
          value={selected}
          onChange={(e) => handleSelect(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
    </div>
  );
}