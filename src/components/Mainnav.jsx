import React from "react";

const Mainnav = () => {
  const socialMedia = ["GitHub", "LinkedIn", "Instagram"];
  return (
    <div className="flex justify-around items-center px-4 py-2 bg-gray-500">
      <ul className="flex gap-8 text-gray-700 font-medium">
        {socialMedia.map((item) => (
          <li key={item} className="cursor-pointer hover:text-blue-600">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Mainnav;
