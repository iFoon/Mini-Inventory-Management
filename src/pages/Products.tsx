import React, { useState } from 'react';
import { useInventory } from '../hooks/useInventory';
import { Search, Plus, Minus, Trash2 } from 'lucide-react';

export default function Products() {
  const { products, addProduct, updateQuantity, deleteProduct } = useInventory();
  const [searchTerm, setSearchTerm] = useState('');
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState<number | ''>('');
  const [newQuantity, setNewQuantity] = useState<number | ''>('');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName.trim() && typeof newPrice === 'number' && typeof newQuantity === 'number') {
      addProduct(newName, newPrice, newQuantity);
      setNewName(''); setNewPrice(''); setNewQuantity('');
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">จัดการคลังสินค้า</h1>
        </div>
        
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-3.5 bg-slate-100 border-transparent rounded-full placeholder-slate-500 focus:bg-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-colors"
            placeholder="ค้นหาชื่อสินค้า"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-6">เพิ่มสินค้าใหม่</h2>
        <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-1 flex flex-col">
            <label className="text-sm font-semibold text-slate-600 mb-2">ชื่อสินค้า</label>
            <input
              type="text" required
              className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:bg-white focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
              value={newName} onChange={(e) => setNewName(e.target.value)}
            />
          </div>
          <div className="md:col-span-1 flex flex-col">
            <label className="text-sm font-semibold text-slate-600 mb-2">ราคาสินค้า (บาท)</label>
            <input
              type="number" min="0" required
              className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:bg-white focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
              value={newPrice} onChange={(e) => setNewPrice(Number(e.target.value))}
            />
          </div>
          <div className="md:col-span-1 flex flex-col">
            <label className="text-sm font-semibold text-slate-600 mb-2">จำนวนสินค้าเริ่มต้น</label>
            <input
              type="number" min="0" required
              className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus:bg-white focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
              value={newQuantity} onChange={(e) => setNewQuantity(Number(e.target.value))}
            />
          </div>
          <div className="md:col-span-1">
            <button
              type="submit"
              className="w-full bg-slate-800 hover:bg-slate-900 text-white font-semibold py-3 px-4 rounded-2xl flex items-center justify-center transition-colors"
            >
              <Plus className="w-5 h-5 mr-2" />
              เพิ่มสินค้า
            </button>
          </div>
        </form>
      </div>

      {/* รายการสินค้า */}
      <div className="pt-2">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-800">คลังสินค้าปัจจุบัน</h2>
          <span className="text-sm font-bold text-slate-600 bg-slate-200/50 px-4 py-1.5 rounded-full">
            {filteredProducts.length} รายการ
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                className={`p-6 rounded-3xl border relative flex flex-col justify-between ${
                  product.quantity === 0
                    ? 'bg-rose-50 border-rose-200'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="mb-6 pr-8"> 
                  <h3 className={`font-bold text-xl leading-tight ${product.quantity === 0 ? 'text-rose-900' : 'text-slate-800'}`}>
                    {product.name}
                  </h3>
                  <p className={`font-bold text-2xl mt-2 ${product.quantity === 0 ? 'text-rose-600' : 'text-slate-600'}`}>
                    <span className="text-base opacity-50 mr-1">฿</span>
                    {product.price.toLocaleString()}
                  </p>
                </div>

                <button
                  onClick={() => deleteProduct(product.id)}
                  className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-100 rounded-full transition-colors"
                  title="ลบสินค้า"
                >
                  <Trash2 className="w-5 h-5" />
                </button>

                <div className="mt-auto">
                  {product.quantity === 0 ? (
                    <div className="inline-block text-rose-700 bg-rose-100 px-3 py-1.5 rounded-full text-xs font-bold mb-4">
                      สินค้าหมด
                    </div>
                  ) : (
                    <div className="text-sm font-medium text-slate-600 mb-4 bg-slate-100 px-3 py-1.5 rounded-full w-max">
                      คงเหลือ: <span className="font-bold text-slate-900">{product.quantity}</span> ชิ้น
                    </div>
                  )}

                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() => updateQuantity(product.id, -1)}
                      disabled={product.quantity === 0}
                      className={`flex-1 flex justify-center py-3 rounded-full font-bold transition-colors ${
                        product.quantity === 0
                          ? 'bg-rose-100/50 text-rose-300 cursor-not-allowed'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => updateQuantity(product.id, 1)}
                      className="flex-1 flex justify-center py-3 rounded-full bg-teal-50 text-teal-700 hover:bg-teal-100 transition-colors font-bold"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-16 text-center bg-transparent border-2 border-dashed border-slate-200 rounded-3xl">
              <p className="text-slate-500 font-medium text-lg">ไม่พบสินค้าที่ค้นหา</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}