import { useState } from 'react';
import type { Product } from '../types';

export const useInventory = () => {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: 'Whey Isolate โปรตีนลีนไขมันต่ำ 5 lbs', price: 2290, quantity: 15 },
    { id: 2, name: 'Whey Concentrate สูตรมาตรฐาน 5 lbs', price: 1890, quantity: 24 },
    { id: 3, name: 'Mass Gainer แป้งพร้อมโปรตีนเพิ่มน้ำหนัก 10 lbs', price: 2890, quantity: 0 }, // สินค้าหมดสต๊อก
    { id: 4, name: 'Pre-Workout เพิ่มพลังก่อนออกกำลังกาย 300g', price: 990, quantity: 8 },
    { id: 5, name: 'แก้วเชคเวย์ (Shaker Bottle) 600ml', price: 350, quantity: 45 },
  ]);

  const addProduct = (name: string, price: number, quantity: number) => {
    const newProduct: Product = {
      id: Date.now(),
      name,
      price,
      quantity,
    };
    setProducts([...products, newProduct]);
  };

  const updateQuantity = (id: number, delta: number) => {
    setProducts(
      products.map((product) => {
        if (product.id === id) {
          const newQuantity = product.quantity + delta;
          return { ...product, quantity: Math.max(0, newQuantity) };
        }
        return product;
      })
    );
  };

  const deleteProduct = (id: number) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  return {
    products,
    addProduct,
    updateQuantity,
    deleteProduct,
  };
};