import React from 'react';
import { ShoppingCart, Star, Heart } from 'lucide-react';

const ProductCard = ({ product, onAddToCart, isFavorite, onToggleFavorite, siteData }) => {
  if (!product) return null;
  const currency = siteData?.currency || 'ج';

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col h-full border border-matte-beige-dark/20">
      {/* Product Image Container */}
      <div className="relative aspect-[4/5] bg-matte-beige/20 overflow-hidden flex items-center justify-center">
        {product.image?.startsWith('http') ? (
          <img 
            src={product.image} 
            alt={product.name || 'منتج'} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
          />
        ) : (
          <div className="text-4xl opacity-40 group-hover:scale-110 transition-transform duration-500">
            {product.image || '🧴'}
          </div>
        )}
        
        {/* Badges */}
        {product.onSale && (
          <div className="absolute top-4 right-4 bg-banafseg text-white px-3 py-1 rounded-full text-xs font-bold z-10">
            خصم {product.discount || 0}%
          </div>
        )}
        
        {/* Quick Actions */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10 translate-x-[-150%] group-hover:translate-x-0 transition-transform duration-300">
          <button 
            onClick={() => onToggleFavorite(product.id)}
            className={`p-2 bg-white/80 hover:bg-white rounded-full shadow-sm transition-colors ${isFavorite ? 'text-banafseg' : 'text-matte-green hover:text-banafseg'}`}
            title={isFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-banafseg' : ''}`} />
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs text-matte-green/50 font-medium tracking-wide uppercase">{product.category || 'عام'}</span>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
            <span className="text-xs text-matte-green/70">{product.rating || 5.0}</span>
          </div>
        </div>
        
        <h3 className="text-lg font-bold text-matte-green mb-2 group-hover:text-banafseg transition-colors line-clamp-1">{product.name || 'منتج بدون اسم'}</h3>
        <p className="text-sm text-matte-green/60 mb-4 line-clamp-2 flex-1">{product.description || 'لا يوجد وصف متاح.'}</p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-matte-beige-dark/30">
          <div className="flex flex-col">
            {product.onSale ? (
              <>
                <span className="text-xs text-matte-green/40 line-through leading-none">{product.originalPrice || 0} {currency}</span>
                <span className="text-xl font-bold text-matte-green leading-tight">{product.price || 0} {currency}</span>
              </>
            ) : (
              <span className="text-xl font-bold text-matte-green">{product.price || 0} {currency}</span>
            )}
          </div>
          
          <button 
            onClick={() => onAddToCart(product)}
            className="p-3 bg-matte-green text-matte-beige hover:bg-banafseg hover:text-white rounded-xl transition-all shadow-md active:scale-95 group/btn"
          >
            <ShoppingCart className="w-5 h-5 group-hover/btn:animate-bounce" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
