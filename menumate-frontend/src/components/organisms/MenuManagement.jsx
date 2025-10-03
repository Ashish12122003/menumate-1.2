// src/components/organisms/MenuManagement.jsx

import React, { useState } from "react";
import { useSelector } from "react-redux";
import CategoryForm from "../molecules/CategoryForm";
import MenuItemForm from "../molecules/MenuItemForm";

const MenuManagement = ({ shopId }) => {
  const { categories, menuItems } = useSelector((state) => state.shops);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [showMenuItemForm, setShowMenuItemForm] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
      {/* Header + Buttons */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Manage Menu</h2>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setShowCategoryForm(!showCategoryForm)}
            className="px-5 py-2 bg-green-900 hover:bg-green-900 text-white font-medium rounded-full shadow-md transition transform hover:-translate-y-1 hover:scale-105"
          >
            {showCategoryForm ? "Hide Form" : "Add Category"}
          </button>
          <button
            onClick={() => setShowMenuItemForm(!showMenuItemForm)}
            className="px-5 py-2 bg-green-900 hover:bg-green-900 text-white font-medium rounded-full shadow-md transition transform hover:-translate-y-1 hover:scale-105"
          >
            {showMenuItemForm ? "Hide Form" : "Add Menu Item"}
          </button>
        </div>
      </div>

      {/* Forms */}
      {showCategoryForm && <CategoryForm shopId={shopId} />}
      {showMenuItemForm && <MenuItemForm shopId={shopId} />}

      {/* Categories */}
      <div className="mt-10">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Current Categories</h3>
        {categories?.length > 0 ? (
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <li
                key={cat._id}
                className="bg-orange-50 border border-orange-300 p-4 rounded-xl flex justify-between items-center hover:shadow-lg transition transform hover:-translate-y-1"
              >
                <span className="text-gray-800 font-medium">{cat.name}</span>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-white border border-orange-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 transition">
                    Edit
                  </button>
                  <button className="px-3 py-1 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-500 transition">
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No categories found. Add one to get started!</p>
        )}
      </div>

      {/* Menu Items */}
      <div className="mt-10">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Current Menu Items</h3>
        {menuItems?.length > 0 ? (
          <div className="overflow-x-auto">
            <ul className="flex gap-6 pb-4">
              {menuItems.map((item) => (
                <li
                  key={item._id}
                  className="min-w-[220px] bg-orange-50 border border-orange-300 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 transition cursor-pointer"
                >
                  <img
                    src={item.image.url}
                    alt={item.name}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4 flex flex-col gap-2">
                    <span className="text-gray-900 font-semibold text-sm md:text-base">
                      {item.name} - ₹{item.price}
                    </span>
                    <div className="flex gap-2">
                      <button className="flex-1 px-3 py-1 bg-white border border-orange-300 text-gray-700 rounded-lg text-xs md:text-sm font-medium hover:bg-gray-300 transition">
                        Edit
                      </button>
                      <button className="flex-1 px-3 py-1 bg-red-600 text-white rounded-lg text-xs md:text-sm font-medium hover:bg-red-500 transition">
                        Delete
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-gray-500">No menu items found.</p>
        )}
      </div>
    </div>
  );
};

export default MenuManagement;
