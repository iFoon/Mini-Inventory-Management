import { useInventory } from '../hooks/useInventory';
import { PackageSearch, CircleDollarSign, AlertTriangle } from 'lucide-react';

export default function Dashboard() {
  const { products } = useInventory();

  const totalProductTypes = products.length;
  const totalStockValue = products.reduce((sum, product) => sum + (product.price * product.quantity), 0);
  const outOfStockCount = products.filter((product) => product.quantity === 0).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">ภาพรวมคลังสินค้า</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 flex flex-col justify-between">
          <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center">
            <PackageSearch className="w-7 h-7 text-slate-600" />
          </div>
          <div className="mt-8">
            <p className="text-sm font-semibold text-slate-500 mb-1">ประเภทสินค้าทั้งหมด</p>
            <h3 className="text-4xl font-bold text-slate-800">{totalProductTypes}</h3>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 flex flex-col justify-between">
          <div className="w-14 h-14 bg-teal-50 rounded-full flex items-center justify-center">
            <CircleDollarSign className="w-7 h-7 text-teal-600" />
          </div>
          <div className="mt-8">
            <p className="text-sm font-semibold text-slate-500 mb-1">มูลค่าสต๊อกรวม</p>
            <h3 className="text-4xl font-bold text-slate-800">
              <span className="text-2xl text-slate-400 mr-2">฿</span>
              {totalStockValue.toLocaleString()}
            </h3>
          </div>
        </div>

        <div className="bg-rose-50 p-8 rounded-3xl border border-rose-200 flex flex-col justify-between">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center border border-rose-100">
            <AlertTriangle className="w-7 h-7 text-rose-500" />
          </div>
          <div className="mt-8">
            <p className="text-sm font-semibold text-rose-600 mb-1">สินค้าที่ของหมด</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-4xl font-bold text-rose-600">{outOfStockCount}</h3>
              <span className="text-rose-500 font-medium">รายการ</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}