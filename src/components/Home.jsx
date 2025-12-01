// src/components/Home.jsx
import React from 'react';
import { FaGem, FaUser, FaShoppingBag, FaSignOutAlt, FaBell, FaSearch, FaCrown } from 'react-icons/fa';
import { GiNecklace, GiEarrings, GiRing } from 'react-icons/gi';

const Home = ({ onLogout }) => {
  const jewelryItems = [
    { id: 1, name: 'Diamond Necklace', price: '$2,499', type: 'Necklace', icon: <GiNecklace /> },
    { id: 2, name: 'Gold Earrings', price: '$899', type: 'Earrings', icon: <GiEarrings /> },
    { id: 3, name: 'Platinum Ring', price: '$1,599', type: 'Ring', icon: <GiRing /> },
    { id: 4, name: 'Emerald Bracelet', price: '$1,299', type: 'Bracelet', icon: <FaGem /> },
  ];

  const handleLogout = () => {
    onLogout();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="jewelry-gradient text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FaGem className="text-3xl" />
              <div>
                <h1 className="text-2xl font-bold font-['Playfair_Display']">ASSHAYA TRITTA</h1>
                <p className="text-xs opacity-90">Premium Jewelry Collection</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="hidden md:flex items-center bg-white bg-opacity-20 rounded-full px-4 py-2">
                <FaSearch className="mr-2" />
                <input 
                  type="text" 
                  placeholder="Search jewelry..." 
                  className="bg-transparent border-none outline-none placeholder-white placeholder-opacity-70 w-48"
                />
              </div>
              <button className="relative p-2 hover:bg-white hover:bg-opacity-10 rounded-full">
                <FaBell className="text-xl" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="flex items-center space-x-2 p-2 hover:bg-white hover:bg-opacity-10 rounded-lg">
                <FaUser className="text-xl" />
                <span className="hidden md:inline">Profile</span>
              </button>
              <button 
                onClick={handleLogout}
                className="flex items-center space-x-2 bg-white text-purple-700 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <FaSignOutAlt />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Banner */}
        <div className="mb-10">
          <div className="bg-white rounded-2xl shadow-xl p-8 jewelry-gradient text-white">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div>
                <div className="flex items-center mb-4">
                  <FaCrown className="text-3xl mr-3" />
                  <h2 className="text-3xl font-bold">Welcome to Your Dashboard</h2>
                </div>
                <p className="text-lg opacity-90 max-w-2xl">
                  Explore our exclusive TRITTA SERIES collection featuring handcrafted jewelry 
                  with precious gems and metals.
                </p>
              </div>
              <div className="mt-6 md:mt-0">
                <button className="bg-white text-purple-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all flex items-center">
                  <FaShoppingBag className="mr-2" />
                  Browse Collection
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Value</p>
                <p className="text-3xl font-bold text-gray-800">$24,850</p>
              </div>
              <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                <FaGem className="text-2xl" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Items Owned</p>
                <p className="text-3xl font-bold text-gray-800">12</p>
              </div>
              <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                <GiRing className="text-2xl" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Wishlist</p>
                <p className="text-3xl font-bold text-gray-800">8</p>
              </div>
              <div className="p-3 bg-pink-100 text-pink-600 rounded-lg">
                <GiEarrings className="text-2xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Jewelry Collection */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-gray-800">Featured Collection</h3>
            <button className="text-purple-600 hover:text-purple-800 font-medium">
              View All →
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {jewelryItems.map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 text-center transform group-hover:-translate-y-2 transition-all duration-300 border border-gray-200 group-hover:border-purple-300">
                  <div className="text-4xl text-purple-500 mb-4 transform group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-lg text-gray-800 mb-2">{item.name}</h4>
                  <p className="text-gray-500 text-sm mb-3">{item.type}</p>
                  <p className="text-2xl font-bold text-gray-900">{item.price}</p>
                  <button className="mt-4 w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:from-purple-600 hover:to-purple-700">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-10 bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { action: 'Added to cart', item: 'Diamond Necklace', time: '2 hours ago' },
              { action: 'Wishlisted', item: 'Gold Earrings', time: '1 day ago' },
              { action: 'Purchase completed', item: 'Platinum Ring', time: '3 days ago' },
            ].map((activity, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <div className="p-2 bg-purple-100 text-purple-600 rounded-lg mr-4">
                    <FaShoppingBag />
                  </div>
                  <div>
                    <p className="font-medium">{activity.action}: <span className="text-gray-700">{activity.item}</span></p>
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                </div>
                <span className="text-purple-600 font-medium">View →</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-gray-200 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center mb-4 md:mb-0">
              <FaGem className="text-2xl text-purple-600 mr-3" />
              <span className="text-xl font-bold text-gray-800">ASSHAYA TRITTA</span>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-gray-600">
              <button className="hover:text-purple-600">About Us</button>
              <button className="hover:text-purple-600">Collections</button>
              <button className="hover:text-purple-600">Contact</button>
              <button className="hover:text-purple-600">Careers</button>
              <button className="hover:text-purple-600">Blog</button>
            </div>
          </div>
          <p className="text-center text-gray-500 text-sm mt-8">
            © 2024 Asshaya Trittia Series Jewelry. All luxury reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;