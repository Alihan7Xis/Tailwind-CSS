import { useState } from "react";
import "../index.css";

const Header = () => {
  const [isDark, setIsDark] = useState(false);
  const showMessage = () => {
    setIsDark(!isDark);
    document.body.className = isDark ? "" : "bg-gray-900";
  };
  const toogleText = isDark ? "Light" : "Dark";

  return (
    <header className="bg-gray-800 p-5 flex justify-between items-center">
      <h1 className="text-white font-bold text-2xl">My App</h1>
      <div className="flex items-center gap-4 text-white">
        <ul className="flex gap-4 list-none justify-center items-center">
          <li className="hover:text-blue-500">Home</li>
          <li className="hover:text-blue-500">About</li>
          <li className="hover:text-blue-500">Contact</li>
        </ul>
        <button
          className="bg-blue-500 py-[4px] px-[12px] rounded-[5px] active:bg-blue-700"
          onClick={showMessage}
        >
          {toogleText}
        </button>
      </div>
    </header>
  );
};
export default Header;
