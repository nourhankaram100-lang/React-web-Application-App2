
// import React, { useState } from "react";
// import logo from "../../assets/images/logo-BfNap0Pe.png";
// import { Link, NavLink } from "react-router-dom";
// import '../../.././src/index.css'

// export default function Header({ getdata, getCategoryMeals }) {

//   const [selected, setSelected] = useState("All");

//   const handleSelect = (value) => {
//     setSelected(value);
//     if (value === "All") getdata();
//     else getCategoryMeals(value);
//   };

//   return (
//     <>
//       <div className="p-4 sm:ml-64 bg-[#f4f2ee] pacifico-regular ">
//         <h1 className=" bg-gradient-to-r from-orange-400 via-red-700 to-rose-600  bg-clip-text text-transparent text-4xl font-bold ">Learn, Cook, Eat Your Food</h1>
//         <ul className=" hidden md:flex flex-wrap gap-5 mt-8 border-b border-gray-200 text-gray-500">
//           <li  >
//             <NavLink onClick={getdata} to="/" className="inline-block py-1 px-4 border border-gray-400 rounded-3xl    hover:shadow-2xl shadow  hover:bg-gray-50 hover:text-gray-600 transition-all duration-500" > All</NavLink>
//           </li>

//           <li  >
//             <NavLink onClick={(e) => { getCategoryMeals('Beef') }} to="#/category/Beef" className="inline-block py-1 px-4 border border-gray-400 rounded-3xl    hover:shadow-2xl shadow  hover:bg-gray-50 hover:text-gray-600 transition-all duration-500"> Beef</NavLink>
//           </li>
//           <li >
//             <NavLink onClick={(e) => { getCategoryMeals('BreakFast') }} to="#/category/BreakFast" className="inline-block py-1 px-4 border border-gray-400 rounded-3xl    hover:shadow-2xl shadow  hover:bg-gray-50 hover:text-gray-600 transition-all duration-500"> BreakFast</NavLink>
//           </li>
//           <li >
//             <NavLink onClick={(e) => { getCategoryMeals('Chicken') }} to="#/category/Chicken" className="inline-block py-1 px-4 border border-gray-400 rounded-3xl    hover:shadow-2xl shadow  hover:bg-gray-50 hover:text-gray-600 transition-all duration-500"> Chicken</NavLink>
//           </li>
//           <li >
//             <NavLink onClick={(e) => { getCategoryMeals('Dessert') }} to="#/category/Dessert" className="inline-block py-1 px-4 border border-gray-400 rounded-3xl    hover:shadow-2xl shadow  hover:bg-gray-50 hover:text-gray-600 transition-all duration-500"> Dessert</NavLink>
//           </li>
//           <li >
//             <NavLink onClick={(e) => { getCategoryMeals('Goat') }} to="#/category/Goat" className="inline-block py-1 px-4 border border-gray-400 rounded-3xl    hover:shadow-2xl shadow  hover:bg-gray-50 hover:text-gray-600 transition-all duration-500"> Goat</NavLink>
//           </li>
//           <li >
//             <NavLink onClick={(e) => { getCategoryMeals('Lamb') }} to="#/category/Lamb" className="inline-block py-1 px-4 border border-gray-400 rounded-3xl    hover:shadow-2xl shadow  hover:bg-gray-50 hover:text-gray-600 transition-all duration-500"> Lamb</NavLink>
//           </li>
//           <li >
//             <NavLink onClick={(e) => { getCategoryMeals('Miscellaneous') }} to="#/category/Miscellaneous" className="inline-block py-1 px-4 border border-gray-400 rounded-3xl    hover:shadow-2xl shadow  hover:bg-gray-50 hover:text-gray-600 transition-all duration-500"> Miscellaneous</NavLink>
//           </li>
//           <li >
//             <NavLink onClick={(e) => { getCategoryMeals('Pasta') }} to="#/category/Pasta" className="inline-block py-1 px-4 border border-gray-400 rounded-3xl    hover:shadow-2xl shadow  hover:bg-gray-50 hover:text-gray-600 transition-all duration-500"> Pasta</NavLink>
//           </li>
//           <li >
//             <NavLink onClick={(e) => { getCategoryMeals('Pork') }} to="#/category/Pork" className="inline-block py-1 px-4 border border-gray-400 rounded-3xl    hover:shadow-2xl shadow  hover:bg-gray-50 hover:text-gray-600 transition-all duration-500"> Pork</NavLink>
//           </li>
//           <li >
//             <NavLink onClick={(e) => { getCategoryMeals('Seafood') }} to="#/category/Seafood" className="inline-block py-1 px-4 border border-gray-400 rounded-3xl    hover:shadow-2xl shadow  hover:bg-gray-50 hover:text-gray-600 transition-all duration-500"> Seafood</NavLink>
//           </li>
//           <li >
//             <NavLink onClick={(e) => { getCategoryMeals('Side') }} to="#/category/Side" className="inline-block py-1 px-4 border border-gray-400 rounded-3xl    hover:shadow-2xl shadow  hover:bg-gray-50 hover:text-gray-600 transition-all duration-500"> Side</NavLink>
//           </li>
//           <li >
//             <NavLink onClick={(e) => { getCategoryMeals('Starter') }} to="#/category/Starter" className="inline-block py-1 px-4 border border-gray-400 rounded-3xl    hover:shadow-2xl shadow  hover:bg-gray-50 hover:text-gray-600 transition-all duration-500"> Starter</NavLink>
//           </li>
//           <li >
//             <NavLink onClick={(e) => { getCategoryMeals('Vegan') }} to="#/category/Vegan" className="inline-block py-1 px-4 border border-gray-400 rounded-3xl    hover:shadow-2xl shadow  hover:bg-gray-50 hover:text-gray-600 transition-all duration-500"> Vegan</NavLink>
//           </li>
//           <li >
//             <NavLink onClick={(e) => { getCategoryMeals('Vegetarian') }} to="#/category/Vegetarian" className="inline-block py-1 px-4 border border-gray-400 rounded-3xl    hover:shadow-2xl shadow  hover:bg-gray-50 hover:text-gray-600 transition-all duration-500"> Vegetarian</NavLink>
//           </li>
//         </ul>

      //   <div className="md:hidden mt-4">
      //     <select
      //       value={selected}
      //       onChange={(e) => handleSelect(e.target.value)}
      //       className="w-full p-2 border border-gray-400 rounded-lg"
      //     >
      //       <option  value="All">All</option>
      //       <option value="Beef">Beef</option>
      //       <option value="BreakFast">BreakFast</option>
      //       <option value="Chicken">Chicken</option>
      //       <option value="Dessert">Dessert</option>
      //       <option value="Goat">Goat</option>
      //       <option value="Lamb">Lamb</option>
      //       <option value="Miscellaneous">Miscellaneous</option>
      //       <option value="Pasta">Pasta</option>
      //       <option value="Pork">Pork</option>
      //       <option value="Seafood">Seafood</option>
      //       <option value="Side">Side</option>
      //       <option value="Starter">Starter</option>
      //       <option value="Vegan">Vegan</option>
      //       <option value="Vegetarian">Vegetarian</option>
      //     </select>
      //   </div>

      // </div>


//     </>
//   );
// }

























// import React, { useState } from "react";
// import { NavLink } from "react-router-dom";

// export default function Header({ getdata, getCategoryMeals }) {
//   const [selected, setSelected] = useState("All");

//   const categories = [
//     "All", "Beef", "BreakFast", "Chicken", "Dessert", "Goat", "Lamb", 
//     "Miscellaneous", "Pasta", "Pork", "Seafood", "Side", "Starter", 
//     "Vegan", "Vegetarian"
//   ];

//   const handleSelect = (value) => {
//     setSelected(value);
//     if (value === "All") getdata();
//     else getCategoryMeals(value);
//   };

//   // استايل الزر العادي والنشط
//   const navLinkStyling = "inline-block px-4 py-2 border border-gray-400 rounded-full transition-all duration-300 hover:shadow-lg text-gray-500 hover:text-gray-800 border-gray-300";
//   const activeStyling = "bg-black text-white border-black shadow-xl";

//   return (
//     <div className="p-4 sm:ml-64 bg-[#f4f2ee] min-h-fit">
//       {/* العنوان بستايل متدرج */}
//       <h1 className="text-4xl font-bold bg-gradient-to-r from-[#F29724] to-[#c90505] bg-clip-text text-transparent pacifico-regular mb-8">
//         Learn, Cook, Eat Your Food
//       </h1>

//       {/* القائمة لمتصفحات الكمبيوتر */}
//       <ul className="hidden md:flex flex-wrap gap-4 border-b border-gray-200 pb-8">
//         {categories.map((cat) => (
//           <li key={cat}>
//             <NavLink
//               to={cat === "All" ? "/" : `/category/${cat}`}
//               onClick={() => handleSelect(cat)}
//               className={({ isActive }) =>
//                 `${navLinkStyling} ${isActive ? activeStyling : "hover:bg-white"}`
//               }
//             >
//               {cat}
//             </NavLink>
//           </li>
//         ))}
//       </ul>

//       {/* القائمة للموبايل */}
//       <div className="md:hidden mt-4">
//         <select
//           value={selected}
//           onChange={(e) => handleSelect(e.target.value)}
//           className="w-full p-2 border border-gray-300 rounded-xl focus:ring-orange-500 focus:border-orange-500"
//         >
//           {categories.map((cat) => (
//             <option key={cat} value={cat}>
//               {cat}
//             </option>
//           ))}
//         </select>
//       </div>
//     </div>
//   );
// }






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