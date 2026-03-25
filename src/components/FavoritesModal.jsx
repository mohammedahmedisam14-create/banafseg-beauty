import React from 'react';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';

const FavoritesModal = ({ isOpen, onClose, favorites, siteData, onAddToCart, onRemoveFavorite }) => {
  if (!isOpen) return null;

  const favoriteProducts = siteData.products.filter(p => favorites.includes(p.id));

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-matte-green/60 backdrop-blur-md"
        onClick={onClose}
      />
      
      <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh] animate-bounce-in">
        {/* Header */}
        <div className="p-6 border-b border-matte-beige-dark/20 flex justify-between items-center bg-matte-beige/30">
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors">
            <X className="w-6 h-6 text-matte-green" />
          </button>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-matte-green">المنتجات المفضلة</h2>
            <Heart className="w-6 h-6 text-banafseg fill-banafseg" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {favoriteProducts.length === 0 ? (
            <div className="py-20 text-center space-y-4">
              <div className="w-20 h-20 bg-matte-beige rounded-full flex items-center justify-center mx-auto text-4xl opacity-30">💝</div>
              <p className="text-matte-green/60 font-medium">قائمة مفضلاتكِ فارغة حالياً</p>
              <button 
                onClick={onClose}
                className="bg-banafseg text-white px-8 py-3 rounded-xl font-bold hover:bg-banafseg-dark transition-all"
              >
                اكتشفي المنتجات
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {favoriteProducts.map((product) => (
                <div key={product.id} className="bg-matte-beige/20 p-4 rounded-2xl flex flex-col gap-4 border border-matte-beige-dark/10 group hover:border-banafseg/30 transition-all">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-3xl shrink-0 shadow-sm overflow-hidden">
                      {product.image?.startsWith('http') ? (
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      ) : (
                        product.image
                      )}
                    </div>
                    <div className="text-right flex-1 min-w-0">
                      <h3 className="font-bold text-matte-green truncate">{product.name}</h3>
                      <p className="text-sm text-banafseg font-bold">{product.price} {siteData.currency}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        onAddToCart(product);
                        // Optional: close modal? maybe not
                      }}
                      className="flex-1 bg-matte-green text-white py-2 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-banafseg transition-all"
                    >
                      <ShoppingCart className="w-4 h-4" /> إضافة للسلة
                    </button>
                    <button 
                      onClick={() => onRemoveFavorite(product.id)}
                      className="p-2 text-red-400 hover:bg-red-50 rounded-xl transition-colors border border-red-100"
                      title="حذف من المفضلة"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FavoritesModal;
