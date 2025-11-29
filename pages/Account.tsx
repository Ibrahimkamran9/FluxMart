import React from 'react';
import { useShop } from '../context/ShopContext';
import { Package, User, LogOut, Settings, CreditCard } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export const Account: React.FC = () => {
  const { user, orders, logout, login } = useShop();

  // Mock Login if no user (for demo)
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
          <h2 className="text-2xl font-bold mb-6 text-center">Login to your account</h2>
          <button
            onClick={() => login('demo@fluxmart.com')}
            className="w-full bg-gray-900 text-white py-3 rounded-lg font-bold hover:bg-black mb-4"
          >
            Demo Login
          </button>
          <p className="text-xs text-center text-gray-500">Click to simulate login</p>
        </div>
      </div>
    );
  }

  const spendingData = [
    { name: 'Jan', amount: 120 },
    { name: 'Feb', amount: 300 },
    { name: 'Mar', amount: 200 },
    { name: 'Apr', amount: 450 },
    { name: 'May', amount: 80 },
    { name: 'Jun', amount: 150 },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full lg:w-64 flex-shrink-0">
             <div className="bg-white rounded-xl shadow-sm p-6 mb-6 text-center">
                <img src={user.avatar} alt="" className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-gray-100" />
                <h2 className="font-bold text-lg">{user.name}</h2>
                <p className="text-sm text-gray-500">{user.email}</p>
             </div>
             <nav className="bg-white rounded-xl shadow-sm overflow-hidden">
                <a href="#" className="flex items-center gap-3 px-6 py-4 text-gray-900 bg-gray-100 font-medium border-l-4 border-gray-900">
                  <User size={20} /> Dashboard
                </a>
                <a href="#" className="flex items-center gap-3 px-6 py-4 text-gray-600 hover:bg-gray-50 transition-colors">
                  <Package size={20} /> Orders
                </a>
                <a href="#" className="flex items-center gap-3 px-6 py-4 text-gray-600 hover:bg-gray-50 transition-colors">
                  <Settings size={20} /> Settings
                </a>
                <button onClick={logout} className="w-full text-left flex items-center gap-3 px-6 py-4 text-red-500 hover:bg-red-50 transition-colors border-t border-gray-100">
                  <LogOut size={20} /> Logout
                </button>
             </nav>
          </div>

          {/* Main Content */}
          <div className="flex-grow space-y-6">
             {/* Stats */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                   <p className="text-sm text-gray-500 mb-1">Total Orders</p>
                   <h3 className="text-2xl font-bold">{orders.length}</h3>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                   <p className="text-sm text-gray-500 mb-1">Pending Delivery</p>
                   <h3 className="text-2xl font-bold">{orders.filter(o => o.status === 'Processing').length}</h3>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                   <p className="text-sm text-gray-500 mb-1">Loyalty Points</p>
                   <h3 className="text-2xl font-bold text-blue-900">1,250</h3>
                </div>
             </div>

             {/* Chart */}
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-6">Spending Overview</h3>
                <div className="h-64">
                   <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={spendingData}>
                       <XAxis dataKey="name" axisLine={false} tickLine={false} />
                       <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `$${val}`} />
                       <Tooltip cursor={{ fill: '#F3F4F6' }} />
                       <Bar dataKey="amount" fill="#111827" radius={[4, 4, 0, 0]} />
                     </BarChart>
                   </ResponsiveContainer>
                </div>
             </div>

             {/* Recent Orders */}
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-6">Recent Orders</h3>
                {orders.length > 0 ? (
                  <div className="space-y-4">
                     {orders.map(order => (
                       <div key={order.id} className="border border-gray-100 rounded-lg p-4 flex flex-col md:flex-row justify-between items-center gap-4">
                          <div>
                            <p className="font-bold text-gray-900">Order #{order.id}</p>
                            <p className="text-sm text-gray-500">{new Date(order.date).toLocaleDateString()}</p>
                          </div>
                          <div className="flex items-center gap-4">
                             <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                               order.status === 'Processing' ? 'bg-blue-100 text-blue-900' : 'bg-green-100 text-green-700'
                             }`}>
                               {order.status}
                             </span>
                             <span className="font-bold text-gray-900">${order.total.toFixed(2)}</span>
                          </div>
                       </div>
                     ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">No orders yet. Start shopping!</div>
                )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};