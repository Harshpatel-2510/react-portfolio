import React from "react";

const Navbar = () => {
  const menuItems = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Contact",
  ];

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
        <h1 className="text-2xl font-bold text-blue-600">
          Harsh
        </h1>

        <ul className="flex gap-8 text-gray-700 font-medium">
          {menuItems.map((item) => (
            <li
              key={item}
              className="cursor-pointer hover:text-blue-600"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
