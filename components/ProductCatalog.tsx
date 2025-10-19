import React from 'react';
import { Product } from '../types';
import { Card } from './shared/Card';

interface ProductCatalogProps {
  products: Product[];
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({ products }) => {
  return (
    <Card className="mt-8">
      <h2 className="text-3xl text-pink-800 mb-6">Nuestro Catálogo de Productos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <div key={product.id} className="bg-white/80 rounded-xl shadow-lg overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300">
            <img 
              src={product.imageUrl || 'https://placehold.co/600x400/f8bbd0/4a2c3a?text=Producto'} 
              alt={product.name} 
              className="w-full h-56 object-cover" 
            />
            <div className="p-4 text-center">
              <h3 className="text-lg font-bold text-gray-800 truncate">{product.name}</h3>
              <p className="text-2xl text-pink-600 mt-1 font-script">{product.price.toFixed(2)} €</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};