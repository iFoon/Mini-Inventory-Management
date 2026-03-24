import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { LayoutDashboard, Package } from 'lucide-react';

import Dashboard from './pages/Dashboard';
import Products from './pages/Products';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#F7F9FA] font-sans text-slate-800">
        
        <nav className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-20 items-center">
              
              <div className="flex items-center gap-3">
                <span className="text-xl font-bold text-slate-800 tracking-tight">
                  Mini Inventory Management
                </span>
              </div>

              <div className="flex items-center gap-2">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `flex items-center px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-teal-50 text-teal-700'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                    }`
                  }
                >
                  <LayoutDashboard className="w-4 h-4 mr-2" />
                  แดชบอร์ด
                </NavLink>
                <NavLink
                  to="/products"
                  className={({ isActive }) =>
                    `flex items-center px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-teal-50 text-teal-700'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                    }`
                  }
                >
                  <Package className="w-4 h-4 mr-2" />
                  จัดการสินค้า
                </NavLink>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;