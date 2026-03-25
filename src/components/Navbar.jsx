import React from 'react';
// استيراد الأيقونات اللازمة من مكتبة lucide-react
import { ShoppingCart, Heart, Search, User, LogOut, Settings } from 'lucide-react';

/**
 * مكون شريط التنقل العلوي (Navbar)
 * يحتوي على الشعار، روابط الأقسام، البحث، وأزرار السلة والمفضلة والحساب
 */
const Navbar = ({ 
  siteData,     // بيانات الموقع (الاسم، الخ)
  cartCount,    // عدد المنتجات في السلة
  favCount,     // عدد المنتجات في المفضلة
  onCartClick,  // وظيفة تفتح نافذة السلة
  onFavClick,   // وظيفة تفتح نافذة المفضلة
  onUserClick,  // وظيفة تفتح نافذة تسجيل الدخول
  user,         // بيانات المستخدم الحالي (إذا سجل دخوله)
  onLogout,     // وظيفة تسجيل الخروج
  searchQuery,  // نص البحث الحالي
  setSearchQuery, // وظيفة لتحديث نص البحث
  onAdminClick  // وظيفة تفتح لوحة الإدارة
}) => {
  return (
    // خلفية الشريط لون أخضر مطفي مع نص بيجي
    <nav className="bg-matte-green text-matte-beige py-4 px-6 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        
        {/* القسم الأيمن: الشعار والروابط */}
        <div className="flex items-center space-x-6 space-x-reverse">
          {/* شعار المتجر - يضغط عليه للعودة للأعلى */}
          <h1 
            className="text-2xl font-bold text-banafseg-light cursor-pointer" 
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          >
            {siteData?.name || 'بنفسج بيوتي'}
          </h1>
          
          {/* روابط التنقل السريع (تختفي في الجوال) */}
          <div className="hidden md:flex space-x-6 space-x-reverse">
            <a href="#" className="hover:text-banafseg-light transition-colors">الرئيسية</a>
            <a href="#products" className="hover:text-banafseg-light transition-colors">المنتجات</a>
            <a href="#offers" className="hover:text-banafseg-light transition-colors">العروض</a>
          </div>
        </div>

        {/* القسم الأيسر: الأزرار والبحث */}
        <div className="flex items-center space-x-4 space-x-reverse">
          
          {/* زر لوحة التحكم - يظهر فقط للمدير (Admin) */}
          {user?.role === 'admin' && (
            <button 
              onClick={onAdminClick}
              className="p-2 bg-banafseg text-white rounded-xl hover:bg-banafseg-dark transition-all flex items-center gap-2 shadow-lg animate-pulse"
              title="لوحة التحكم"
            >
              <Settings className="w-5 h-5" />
              <span className="text-sm font-bold">إدارة المتجر</span>
            </button>
          )}

          {/* مربع البحث (يختفي في الجوال) */}
          <div className="relative hidden md:block group">
            <input 
              type="text" 
              placeholder="بحث عن منتج..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-matte-green border border-matte-beige/30 rounded-full px-4 py-1.5 pr-10 focus:outline-none focus:border-banafseg-light text-sm w-[200px] focus:w-[300px] transition-all duration-300"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-matte-beige/60 group-focus-within:text-banafseg-light" />
          </div>
          
          {/* أيقونة الحساب / تسجيل الدخول */}
          <div className="flex items-center gap-2">
            {user ? (
              // إذا كان المستخدم مسجل دخوله، اعرض أول حرف من اسمه وزر خروج
              <div className="flex items-center gap-3 bg-white/10 px-3 py-1.5 rounded-full border border-white/5 group relative">
                <div className="w-8 h-8 bg-banafseg rounded-full flex items-center justify-center text-xs font-bold text-white uppercase shadow-lg">
                  {user.name ? user.name[0] : 'U'}
                </div>
                <span className="text-sm font-medium hidden sm:inline-block max-w-[100px] truncate">{user.name || 'مستخدم'}</span>
                <button 
                  onClick={onLogout}
                  className="p-1 hover:bg-red-500/20 rounded-full text-red-400 transition-colors"
                  title="تسجيل خروج"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              // إذا لم يسجل، اعرض زر "دخول"
              <button 
                onClick={onUserClick}
                className="p-2 hover:bg-white/10 rounded-full transition-colors flex items-center gap-2 group"
                title="تسجيل دخول"
              >
                <User className="w-6 h-6 group-hover:text-banafseg-light transition-colors" />
                <span className="text-sm hidden lg:inline-block">دخول</span>
              </button>
            )}
          </div>

          {/* زر المفضلة مع عداد المنتجات */}
          <button 
            onClick={onFavClick}
            className="p-2 hover:bg-white/10 rounded-full transition-colors relative group" 
            title="المفضلة"
          >
            <Heart className={`w-6 h-6 transition-colors ${favCount > 0 ? 'fill-banafseg text-banafseg' : 'group-hover:text-banafseg-light'}`} />
            {favCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-banafseg text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-matte-green animate-bounce-in">
                {favCount}
              </span>
            )}
          </button>

          {/* زر السلة مع عداد المنتجات */}
          <button 
            onClick={onCartClick}
            className="p-2 hover:bg-white/10 rounded-full transition-colors relative group"
            title="سلة المشتريات"
          >
            <ShoppingCart className="w-6 h-6 group-hover:text-banafseg-light transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-banafseg text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-matte-green animate-bounce-in">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
