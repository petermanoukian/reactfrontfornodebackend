import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { logoutThunk } from "@store/authSlice";
import type { AppDispatch } from "@store/index";

export default function AdminNav() {
  const [catsOpen, setCatsOpen] = useState(false);
  const [subcatsOpen, setSubcatsOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  let catsTimeout: ReturnType<typeof setTimeout>;
  let subcatsTimeout: ReturnType<typeof setTimeout>;
  let settingsTimeout: ReturnType<typeof setTimeout>;
  let productsTimeout: ReturnType<typeof setTimeout>;

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const result = await dispatch(logoutThunk());
    if (logoutThunk.fulfilled.match(result)) {
      navigate("/login");
    }
  };

  const handleEnter = (setOpen: (v: boolean) => void, timeout: ReturnType<typeof setTimeout>) => {
    clearTimeout(timeout);
    setOpen(true);
  };

  const handleLeave = (
    setOpen: (v: boolean) => void,
    setterTimeout: (t: ReturnType<typeof setTimeout>) => void
  ) => {
    const t = setTimeout(() => setOpen(false), 300);
    setterTimeout(t);
  };

  return (
    <nav className="admin-nav bg-gray-800 text-white p-4 flex justify-between">
      {/* Left side nav */}
      <ul className="flex space-x-6">
        <li>
          <Link to="/" className="hover:underline">Homepage</Link>
        </li>

        {/* Cats dropdown */}
        <li
          className="relative"
          onMouseEnter={() => handleEnter(setCatsOpen, catsTimeout)}
          onMouseLeave={() => handleLeave(setCatsOpen, (t) => (catsTimeout = t))}
        >
          <span className="cursor-pointer block px-2">Categories ▾</span>
          {catsOpen && (
            <ul className="absolute left-0 top-full bg-gray-700 mt-1 rounded shadow-lg w-48">
            <li>
              <button
                type="button"
                onClick={() => navigate(`/admin/cat?entry=${Date.now()}`)}
                  className="cursor-pointer block px-4 py-2 hover:bg-gray-600 w-full text-left"

              >
                View Categories
              </button>
            </li>
              <li>
                <Link to="/admin/cat/add" className="block px-4 py-2 hover:bg-gray-600">
                  Add Category
                </Link>
              </li>
            </ul>
          )}
        </li>


        <li
          className="relative"
          onMouseEnter={() => handleEnter(setSubcatsOpen, subcatsTimeout)}
          onMouseLeave={() => handleLeave(setSubcatsOpen, (t) => (subcatsTimeout = t))}
        >
          <span className="cursor-pointer block px-2">Subcategories ▾</span>
          {subcatsOpen && (
            <ul className="absolute left-0 top-full bg-gray-700 mt-1 rounded shadow-lg w-56">
              <li>
                <button
                  type="button"
                  onClick={() => navigate(`/admin/subcat?entry=${Date.now()}`)}
                    className="cursor-pointer block px-4 py-2 hover:bg-gray-600 w-full text-left"

                >
                  View Subcategories
                </button>
              </li>
              <li>
                <Link to="/admin/subcat/add" className="block px-4 py-2 hover:bg-gray-600">
                  Add Subcategory
                </Link>
              </li>
            </ul>
          )}
        </li>



        <li
          className="relative"
          onMouseEnter={() => handleEnter(setProductsOpen, productsTimeout)}
          onMouseLeave={() => handleLeave(setProductsOpen, (t) => (productsTimeout = t))}
        >
          <span className="cursor-pointer block px-2">Products ▾</span>
          {productsOpen && (
            <ul className="absolute left-0 top-full bg-gray-700 mt-1 rounded shadow-lg w-56">
              <li>
                <button
                  type="button"
                  onClick={() => navigate(`/admin/prod?entry=${Date.now()}`)}
                  className="cursor-pointer block px-4 py-2 hover:bg-gray-600 w-full text-left"
                >
                  View Products
                </button>
              </li>
              <li>
                <Link to="/admin/prod/add" className="block px-4 py-2 hover:bg-gray-600">
                  Add Product
                </Link>
              </li>
            </ul>
          )}
        </li>




      </ul>

      {/* Right side nav */}
      <ul className="flex space-x-6">
        <li
          className="relative"
          onMouseEnter={() => handleEnter(setSettingsOpen, settingsTimeout)}
          onMouseLeave={() => handleLeave(setSettingsOpen, (t) => (settingsTimeout = t))}
        >
          <span className="cursor-pointer block px-2">Settings ▾</span>
          {settingsOpen && (
            <ul className="absolute right-0 top-full bg-gray-700 mt-1 rounded shadow-lg w-48">
              <li>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-600"
                >
                  Logout
                </button>
              </li>
              <li>
                <a href="#" className="block px-4 py-2 hover:bg-gray-600">
                  Edit Profile
                </a>
              </li>
            </ul>
          )}
        </li>
      </ul>
    </nav>
  );
}
