import React from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ siteData, onAddToCart, searchQuery, favorites, onToggleFavorite }) => {
  const [filter, setFilter] = React.useState('الكل');

  const filteredProducts = (siteData.products || []).filter(p => {
    if (!p) return false;
    const matchesFilter = filter === 'الكل' || p.category === filter;
    const matchesSearch = (p.name || '').toLowerCase().includes((searchQuery || '').toLowerCase()) || 
                         (p.description || '').toLowerCase().includes((searchQuery || '').toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const categories = ['الكل', ...new Set((siteData.products || []).map(p => p.category).filter(Boolean))];

  return (
    <section id="products" className="py-20 px-6 bg-matte-beige-dark/10">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="text-right">
            <h2 className="text-3xl md:text-4xl font-bold text-matte-green mb-4">
              {searchQuery ? `نتائج البحث عن: ${searchQuery}` : 'منتجاتنا المختارة'}
            </h2>
            <p className="text-matte-green/60 max-w-md">اكتشفي تشكيلة واسعة من أفضل مستحضرات التجميل والعناية بالبشرة التي تناسب احتياجاتك.</p>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 w-full md:w-auto">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full border transition-all text-sm whitespace-nowrap ${
                  filter === cat 
                    ? 'bg-matte-green text-white border-matte-green' 
                    : 'border-matte-green/20 text-matte-green hover:bg-matte-green/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
                siteData={siteData}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-matte-green mb-2">عذراً، لم نجد نتائج</h3>
            <p className="text-matte-green/60">حاولي البحث بكلمات أخرى أو تغيير التصنيف.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductList;
