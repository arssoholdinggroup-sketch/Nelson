import React, { useState } from 'react';
import { Product } from '../types';
import { Card } from './shared/Card';
import { EditIcon, TrashIcon, PlusIcon } from './Icons';
import { v4 as uuidv4 } from 'uuid';

interface ProductManagementProps {
  products: Product[];
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
}

const emptyProduct: Product = { id: '', name: '', price: 0, imageUrl: '' };

export const ProductManagement: React.FC<ProductManagementProps> = ({ products, onUpdateProduct, onDeleteProduct }) => {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<Product>(emptyProduct);

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setFormData(product);
    setIsFormVisible(true);
  };

  const handleAddNewClick = () => {
    setEditingProduct(null);
    setFormData(emptyProduct);
    setIsFormVisible(true);
  };
  
  const handleCancel = () => {
      setIsFormVisible(false);
      setEditingProduct(null);
      setFormData(emptyProduct);
  }

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'price' ? parseFloat(value) || 0 : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || formData.price <= 0) {
        alert("Por favor, completa el nombre y el precio.");
        return;
    }
    const productToSave = editingProduct ? formData : { ...formData, id: uuidv4() };
    onUpdateProduct(productToSave);
    handleCancel();
  };

  return (
    <Card>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-3xl text-pink-800">Gestión de Productos</h2>
        {!isFormVisible && (
            <button onClick={handleAddNewClick} className="flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition-colors">
                <PlusIcon className="w-5 h-5" /> Añadir Producto
            </button>
        )}
      </div>

      {isFormVisible && (
        <div className="mb-6 p-4 bg-pink-50/60 rounded-lg">
          <h3 className="text-2xl text-pink-700 mb-3 font-script">{editingProduct ? 'Editando Producto' : 'Nuevo Producto'}</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Nombre del Producto</label>
              <input type="text" name="name" value={formData.name} onChange={handleFormChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Precio (€)</label>
                    <input type="number" step="0.01" name="price" value={formData.price} onChange={handleFormChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" required />
                </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">URL de la Imagen</label>
              <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleFormChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" placeholder="https://ejemplo.com/imagen.jpg" />
            </div>
            <div className="flex justify-end gap-4">
              <button type="button" onClick={handleCancel} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300">Cancelar</button>
              <button type="submit" className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600">{editingProduct ? 'Guardar Cambios' : 'Añadir Producto'}</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product.id} className="bg-white/80 rounded-xl shadow-md overflow-hidden group">
            <img src={product.imageUrl || 'https://placehold.co/600x400/f8bbd0/4a2c3a?text=Producto'} alt={product.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="text-lg font-bold text-gray-800">{product.name}</h3>
              <p className="text-2xl text-pink-600 font-script">{product.price.toFixed(2)} €</p>
            </div>
            <div className="p-2 bg-gray-50 flex justify-end gap-2">
                <button onClick={() => handleEditClick(product)} className="p-2 text-blue-600 hover:text-blue-800 rounded-full hover:bg-blue-100"><EditIcon className="w-5 h-5"/></button>
                <button onClick={() => onDeleteProduct(product.id)} className="p-2 text-red-600 hover:text-red-800 rounded-full hover:bg-red-100"><TrashIcon className="w-5 h-5"/></button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};