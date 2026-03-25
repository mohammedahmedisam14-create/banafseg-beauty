import React, { useState, useEffect } from 'react';
// استيراد المكونات الرئيسية للموقع
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import Footer from './components/Footer';
import CartModal from './components/CartModal';
import LoginModal from './components/LoginModal';
import AdminDashboard from './components/AdminDashboard';
import FavoritesModal from './components/FavoritesModal';
// استيراد البيانات الأولية للمتجر
import { siteData as initialSiteData } from './data/siteData';

/**
 * المكون الرئيسي للتطبيق (App)
 * يدير الحالة العامة للمتجر مثل السلة، المفضلة، وبيانات الموقع
 */
function App() {
  // --- حالات التطبيق (States) ---
  const [siteData, setSiteData] = useState(initialSiteData); // بيانات المتجر (الاسم، المنتجات، الخ)
  const [cartItems, setCartItems] = useState([]); // المنتجات المضافة للسلة
  const [isCartOpen, setIsCartOpen] = useState(false); // هل سلة المشتريات مفتوحة؟
  const [isLoginOpen, setIsLoginOpen] = useState(false); // هل نافذة تسجيل الدخول مفتوحة؟
  const [isAdminOpen, setIsAdminOpen] = useState(false); // هل لوحة الإدارة مفتوحة؟
  const [isFavOpen, setIsFavOpen] = useState(false); // هل نافذة المفضلة مفتوحة؟
  const [user, setUser] = useState(null); // بيانات المستخدم المسجل حالياً
  const [notification, setNotification] = useState(null); // رسائل التنبيه التي تظهر للمستخدم
  const [searchQuery, setSearchQuery] = useState(''); // نص البحث عن المنتجات
  const [favorites, setFavorites] = useState([]); // قائمة أرقام (ID) المنتجات المفضلة

  // --- تأثيرات التحميل (Side Effects) ---
  // تحميل البيانات المحفوظة في المتصفح عند تشغيل الموقع لأول مرة
  useEffect(() => {
    try {
      // استرجاع المستخدم المسجل
      const savedUser = localStorage.getItem('banafseg_user');
      if (savedUser && savedUser !== 'undefined' && savedUser !== 'null') {
        setUser(JSON.parse(savedUser));
      }
      // استرجاع قائمة المفضلة
      const savedFavorites = localStorage.getItem('banafseg_favorites');
      if (savedFavorites && savedFavorites !== 'undefined' && savedFavorites !== 'null') {
        setFavorites(JSON.parse(savedFavorites));
      }
      // استرجاع تعديلات الإدارة على بيانات الموقع
      const savedSiteData = localStorage.getItem('banafseg_site_data');
      if (savedSiteData && savedSiteData !== 'undefined' && savedSiteData !== 'null') {
        const parsedData = JSON.parse(savedSiteData);
        if (parsedData && parsedData.products) {
          setSiteData(parsedData);
        }
      }
    } catch (error) {
      console.error("خطأ في تحميل البيانات المحفوظة:", error);
    }
  }, []);

  // --- وظائف التحكم (Handlers) ---

  // تحديث بيانات الموقع وحفظها (يستخدمها الأدمن)
  const updateSiteData = (newData) => {
    setSiteData(newData);
    localStorage.setItem('banafseg_site_data', JSON.stringify(newData));
    showToast('تم حفظ التعديلات بنجاح ✨');
  };

  // إضافة أو إزالة منتج من المفضلة
  const toggleFavorite = (productId) => {
    setFavorites(prev => {
      const isFav = prev.includes(productId);
      const newFavs = isFav ? prev.filter(id => id !== productId) : [...prev, productId];
      localStorage.setItem('banafseg_favorites', JSON.stringify(newFavs));
      
      const product = siteData.products.find(p => p.id === productId);
      showToast(isFav ? `تمت الإزالة من المفضلة: ${product.name}` : `تمت الإضافة للمفضلة: ${product.name}`);
      
      return newFavs;
    });
  };

  // معالجة تسجيل الدخول الناجح
  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('banafseg_user', JSON.stringify(userData));
    showToast(`أهلاً بكِ مجدداً، ${userData.name}`);
    if (userData.role === 'admin') {
      setIsAdminOpen(true); // فتح لوحة الإدارة تلقائياً إذا كان أدمن
    }
  };

  // تسجيل الخروج
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('banafseg_user');
    showToast('تم تسجيل الخروج بنجاح');
  };

  // إضافة منتج إلى السلة
  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        // إذا كان المنتج موجوداً، زد الكمية فقط
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // إذا كان جديداً، أضفه مع كمية 1
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`تمت إضافة ${product.name} للسلة`);
  };

  // حذف منتج من السلة
  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  // تحديث كمية منتج في السلة (زيادة أو نقصان)
  const updateQuantity = (id, change) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + change);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  // عرض رسالة تنبيه مؤقتة
  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // معالجة عملية إتمام الطلب (Checkout) عبر الواتساب
  const handleCheckout = (orderData) => {
    showToast('جاري معالجة طلبكِ... ✨');
    
    // تحضير نص رسالة الواتساب
    const orderItems = cartItems.map(item => `- ${item.name} (عدد ${item.quantity})`).join('%0A');
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= siteData.shippingThreshold ? 0 : 35;
    const total = subtotal + shipping;
    
    const message = `طلب جديد من متجر بنفسج 🌸%0A%0A*المنتجات:*%0A${orderItems}%0A%0A*الإجمالي:* ${total} ${siteData.currency}%0A*العنوان:* ${orderData.address}%0A%0Aيرجى تأكيد الطلب.`;
    const storeNumber = siteData.contact.phone.replace(/[^0-9]/g, '');
    const whatsappUrl = `https://wa.me/${storeNumber}?text=${message}`;

    setTimeout(() => {
      // حفظ الطلب في سجل الطلبات (محاكاة)
      const orders = JSON.parse(localStorage.getItem('banafseg_orders') || '[]');
      const newOrder = {
        id: `BN-${Math.floor(1000 + Math.random() * 9000)}`,
        items: cartItems,
        total: total,
        date: new Date().toISOString(),
        status: 'قيد المعالجة',
        customer: orderData?.address || 'عميلة بنفسج'
      };
      localStorage.setItem('banafseg_orders', JSON.stringify([newOrder, ...orders]));

      // فتح الواتساب لإرسال الطلب
      window.open(whatsappUrl, '_blank');

      // تصفير السلة بعد نجاح الطلب
      setCartItems([]);
      setIsCartOpen(false);
      showToast('تم إرسال طلبكِ عبر واتساب بنجاح! شكراً لكِ 💜');
    }, 2000);
  };

  // عرض واجهة التحميل إذا كانت البيانات غير جاهزة
  if (!siteData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-matte-beige text-matte-green">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">جاري تحميل المتجر...</h1>
          <div className="animate-spin w-10 h-10 border-4 border-banafseg border-t-transparent rounded-full mx-auto"></div>
        </div>
      </div>
    );
  }

  // --- واجهة المستخدم الرئيسية (JSX) ---
  return (
    <div className="min-h-screen flex flex-col font-arabic bg-matte-beige selection:bg-banafseg/20 selection:text-banafseg">
      
      {/* التنبيه العائم (Toast) - تم رفع z-index ليظهر فوق لوحة الإدارة */}
      {notification && (
        <div className="fixed top-24 right-6 z-[300] bg-matte-green text-matte-beige px-6 py-4 rounded-2xl shadow-2xl border-r-4 border-banafseg animate-bounce-in flex items-center gap-3 max-w-md">
          <div className="bg-banafseg/20 p-2 rounded-full text-xl">✨</div>
          <span className="font-bold">{notification}</span>
        </div>
      )}

      {/* شريط التنقل العلوي */}
      <Navbar 
        siteData={siteData}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} 
        favCount={favorites.length}
        onCartClick={() => setIsCartOpen(true)}
        onFavClick={() => setIsFavOpen(true)}
        onUserClick={() => setIsLoginOpen(true)}
        user={user}
        onLogout={handleLogout}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onAdminClick={() => setIsAdminOpen(true)}
      />

      <main className="flex-1">
        {/* قسم الترحيب والعروض */}
        {siteData.hero && <Hero siteData={siteData} />}

        {/* الشريط المتحرك للمميزات */}
        {siteData.marqueeTexts && siteData.marqueeTexts.length > 0 && (
          <div className="bg-matte-green text-matte-beige py-10 overflow-hidden relative">
            <div className="flex whitespace-nowrap animate-marquee">
              {[1,2,3,4,5].map(i => (
                <React.Fragment key={i}>
                  {siteData.marqueeTexts.map((text, idx) => (
                    <span key={`${i}-${idx}`} className="mx-10 text-xl font-bold opacity-80 flex items-center gap-4">
                      <span className="w-2 h-2 bg-banafseg rounded-full"></span>
                      {text}
                    </span>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* قائمة المنتجات */}
        <ProductList 
          siteData={siteData}
          onAddToCart={addToCart} 
          searchQuery={searchQuery}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />

        {/* قسم ضمانات المتجر */}
        <section className="py-20 bg-white border-y border-matte-beige-dark/20">
          <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 bg-matte-beige rounded-full flex items-center justify-center text-4xl mb-2">🚚</div>
              <h3 className="text-xl font-bold text-matte-green">شحن سريع وآمن</h3>
              <p className="text-matte-green/60">نصلك أينما كنتِ خلال ٢-٤ أيام عمل كحد أقصى.</p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 bg-matte-beige rounded-full flex items-center justify-center text-4xl mb-2">💳</div>
              <h3 className="text-xl font-bold text-matte-green">دفع آمن وميسر</h3>
              <p className="text-matte-green/60">خيارات دفع متعددة تشمل بطاقات الائتمان، وخدمات التقسيط.</p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 bg-matte-beige rounded-full flex items-center justify-center text-4xl mb-2">🛡️</div>
              <h3 className="text-xl font-bold text-matte-green">ضمان الجودة</h3>
              <p className="text-matte-green/60">جميع منتجاتنا أصلية من الوكيل مباشرة لضمان أفضل النتائج لبشرتك.</p>
            </div>
          </div>
        </section>
      </main>

      {/* تذييل الصفحة */}
      <Footer siteData={siteData} />

      {/* النوافذ المنبثقة (Modals) */}
      
      {/* نافذة السلة */}
      <CartModal 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveFromCart={removeFromCart}
        onUpdateQuantity={updateQuantity}
        siteData={siteData}
        onCheckout={handleCheckout}
      />

      {/* نافذة المفضلة */}
      <FavoritesModal 
        isOpen={isFavOpen}
        onClose={() => setIsFavOpen(false)}
        favorites={favorites}
        siteData={siteData}
        onAddToCart={addToCart}
        onRemoveFavorite={toggleFavorite}
      />

      {/* نافذة تسجيل الدخول */}
      <LoginModal 
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        showNotification={showToast}
      />

      {/* لوحة تحكم الإدارة - تم تفعيل التحميل الشرطي لمنع أخطاء React Hooks */}
      {isAdminOpen && (
        <AdminDashboard 
          isOpen={isAdminOpen}
          onClose={() => setIsAdminOpen(false)}
          siteData={siteData}
          updateSiteData={updateSiteData}
        />
      )}
    </div>
  );
}

export default App;
