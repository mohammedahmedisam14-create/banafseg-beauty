import React, { useState } from 'react';
// استيراد الأيقونات من مكتبة Lucide
import { X, Save, Plus, Trash2, Edit3, Package, Settings, Layout, LogOut, Check, ShoppingBag, Users, TrendingUp } from 'lucide-react';

/**
 * لوحة تحكم المدير (AdminDashboard)
 * تسمح للمدير بإدارة المنتجات، متابعة الطلبات، وتعديل إعدادات المتجر
 */
const AdminDashboard = ({ isOpen, onClose, siteData, updateSiteData }) => {
  // --- حالات المكون (States) ---
  const [activeTab, setActiveTab] = useState('overview'); // التبويب النشط (نظرة عامة، منتجات، إعدادات، طلبات)
  const [editingProduct, setEditingProduct] = useState(null); // المنتج الذي يتم تعديله حالياً (null يعني وضع العرض)
  const [localData, setLocalData] = useState(siteData); // نسخة محلية من البيانات للتعديل قبل الحفظ النهائي
  const [orders, setOrders] = useState([]); // قائمة الطلبات
  const [users, setUsers] = useState([]); // قائمة العميلات
  const [isSaving, setIsSaving] = useState(false); // حالة التحميل عند الحفظ

  // مزامنة البيانات المحلية وتحميل السجلات عند فتح اللوحة
  React.useEffect(() => {
    if (isOpen) {
      setLocalData(siteData);
      // جلب الطلبات من ذاكرة المتصفح
      const savedOrders = JSON.parse(localStorage.getItem('banafseg_orders') || '[]');
      setOrders(savedOrders);
      // جلب العميلات من ذاكرة المتصفح
      const savedUsers = JSON.parse(localStorage.getItem('banafseg_users_list') || '[]');
      setUsers(savedUsers);
    }
  }, [isOpen, siteData]);

  // وظيفة لتغيير التبويب وتصفير حالة التعديل
  const changeTab = (tab) => {
    setActiveTab(tab);
    setEditingProduct(null);
  };

  // إذا كانت اللوحة مغلقة، لا تعرض شيئاً (يجب أن يكون بعد جميع الـ Hooks)
  if (!isOpen) return null;

  // --- وظائف التحكم (Handlers) ---

  const handleSaveProduct = (e) => {
    e.preventDefault();
    setIsSaving(true);
    const formData = new FormData(e.target);
    const productData = {
      id: editingProduct?.id || Date.now(), // استخدام ID موجود أو إنشاء واحد جديد بالوقت الحالي
      name: formData.get('name'),
      category: formData.get('category'),
      price: Number(formData.get('price')),
      originalPrice: Number(formData.get('originalPrice')),
      onSale: formData.get('onSale') === 'on',
      discount: Number(formData.get('discount')),
      description: formData.get('description'),
      image: formData.get('image') || '🧴',
      rating: Number(editingProduct?.rating) || 5.0
    };

    let newProducts;
    if (editingProduct?.id) {
      // تحديث منتج موجود
      newProducts = localData.products.map(p => p.id === editingProduct.id ? productData : p);
    } else {
      // إضافة منتج جديد للقائمة
      newProducts = [...localData.products, productData];
    }

    const newData = { ...localData, products: newProducts };
    
    // محاكاة تأخير بسيط للجمالية
    setTimeout(() => {
      setLocalData(newData);
      updateSiteData(newData); // تحديث الحالة العامة للتطبيق
      setEditingProduct(null); // إغلاق واجهة التعديل
      setIsSaving(false);
    }, 800);
  };

  // حذف منتج
  const handleDeleteProduct = (id) => {
    if (window.confirm('هل أنتِ متأكدة من حذف هذا المنتج؟')) {
      const newProducts = localData.products.filter(p => p.id !== id);
      const newData = { ...localData, products: newProducts };
      setLocalData(newData);
      updateSiteData(newData);
    }
  };

  // بيانات الإحصائيات التي تظهر في الواجهة الرئيسية
  const stats = [
    { label: 'إجمالي المنتجات', value: localData.products.length, icon: Package, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'طلبات اليوم', value: orders.filter(o => new Date(o.date).toDateString() === new Date().toDateString()).length, icon: ShoppingBag, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'إجمالي العميلات', value: users.length, icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'نمو المبيعات', value: '+١٥٪', icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  // --- واجهة المستخدم (JSX) ---
  return (
    <div className="fixed inset-0 z-[200] bg-white flex flex-col animate-slide-in-right overflow-hidden">
      {/* الشريط العلوي للوحة التحكم */}
      <header className="bg-matte-green text-white px-8 py-4 flex justify-between items-center shadow-md shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-banafseg p-2 rounded-xl">
            <Settings className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold leading-none">{siteData.name} - الإدارة</h1>
            <p className="text-[10px] text-matte-beige/60 mt-1 uppercase tracking-widest">Control Panel v2.0</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col text-left items-end">
            <span className="text-sm font-bold">مديرة المتجر</span>
            <span className="text-[10px] text-matte-beige/50">متصل الآن</span>
          </div>
          <button 
            onClick={onClose}
            className="bg-white/10 hover:bg-white/20 p-2 rounded-xl transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* القائمة الجانبية (Sidebar) */}
        <aside className="w-72 bg-matte-beige/30 border-l border-matte-beige-dark/20 flex flex-col p-4 shrink-0">
          <nav className="flex-1 space-y-2">
            {/* أزرار التنقل بين التبويبات */}
            <button 
              onClick={() => changeTab('overview')}
              className={`w-full p-4 rounded-2xl flex items-center gap-3 transition-all ${activeTab === 'overview' ? 'bg-matte-green text-white shadow-lg' : 'hover:bg-matte-green/5 text-matte-green/70'}`}
            >
              <Layout className="w-5 h-5" />
              <span className="font-bold">نظرة عامة</span>
            </button>
            <button 
              onClick={() => changeTab('products')}
              className={`w-full p-4 rounded-2xl flex items-center gap-3 transition-all ${activeTab === 'products' ? 'bg-matte-green text-white shadow-lg' : 'hover:bg-matte-green/5 text-matte-green/70'}`}
            >
              <Package className="w-5 h-5" />
              <span className="font-bold">المنتجات</span>
            </button>
            <button 
              onClick={() => changeTab('orders')}
              className={`w-full p-4 rounded-2xl flex items-center gap-3 transition-all ${activeTab === 'orders' ? 'bg-matte-green text-white shadow-lg' : 'hover:bg-matte-green/5 text-matte-green/70'}`}
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="font-bold">الطلبات</span>
            </button>
            <button 
              onClick={() => changeTab('general')}
              className={`w-full p-4 rounded-2xl flex items-center gap-3 transition-all ${activeTab === 'general' ? 'bg-matte-green text-white shadow-lg' : 'hover:bg-matte-green/5 text-matte-green/70'}`}
            >
              <Settings className="w-5 h-5" />
              <span className="font-bold">الإعدادات</span>
            </button>
          </nav>

          {/* زر الخروج من اللوحة */}
          <div className="pt-4 border-t border-matte-beige-dark/20">
            <button 
              onClick={onClose}
              className="w-full p-4 rounded-2xl flex items-center gap-3 text-red-500 hover:bg-red-50 transition-all font-bold"
            >
              <LogOut className="w-5 h-5" />
              <span>خروج</span>
            </button>
          </div>
        </aside>

        {/* مساحة العمل الرئيسية (Content) */}
        <main className="flex-1 overflow-y-auto bg-slate-50 p-10">
          
          {/* تبويب: نظرة عامة */}
          {activeTab === 'overview' && (
            <div className="space-y-10">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-3xl font-bold text-matte-green">لوحة المعلومات</h2>
                  <p className="text-matte-green/50 mt-1">تابعي أداء متجركِ وإحصائيات المبيعات اليومية.</p>
                </div>
                <div className="text-sm font-bold bg-white px-4 py-2 rounded-xl border shadow-sm">
                  اليوم: {new Date().toLocaleDateString('ar-EG')}
                </div>
              </div>

              {/* بطاقات الإحصائيات السريعة */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-matte-beige-dark/10 flex items-center gap-5">
                    <div className={`${stat.bg} ${stat.color} p-4 rounded-2xl`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-matte-green/40 uppercase mb-1">{stat.label}</p>
                      <p className="text-2xl font-bold text-matte-green">{stat.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* قسم الطلبات الأخيرة والمنتجات الأكثر مبيعاً */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-matte-beige-dark/10">
                  <h3 className="text-xl font-bold text-matte-green mb-6">أحدث الطلبات</h3>
                  <div className="space-y-4">
                    {orders.slice(0, 3).map((order, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-matte-beige/10 rounded-2xl">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">👤</div>
                          <div>
                            <p className="font-bold text-sm">#{order.id}</p>
                            <p className="text-[10px] text-matte-green/50">{new Date(order.date).toLocaleDateString('ar-EG')}</p>
                          </div>
                        </div>
                        <span className="text-xs font-bold bg-green-100 text-green-700 px-3 py-1 rounded-full">{order.status}</span>
                      </div>
                    ))}
                    {orders.length === 0 && <p className="text-center text-matte-green/30 py-4">لا توجد طلبات بعد</p>}
                  </div>
                </div>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-matte-beige-dark/10">
                  <h3 className="text-xl font-bold text-matte-green mb-6">المنتجات الأكثر مبيعاً</h3>
                  <div className="space-y-4">
                    {localData.products.slice(0, 3).map((p, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-matte-beige/10 rounded-2xl">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center overflow-hidden">
                            {p.image?.startsWith('http') ? (
                              <img src={p.image} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-xl">{p.image}</span>
                            )}
                          </div>
                          <p className="font-bold text-sm">{p.name}</p>
                        </div>
                        <p className="text-sm font-bold text-banafseg">{p.price} ج</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* تبويب: إدارة المنتجات */}
          {activeTab === 'products' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-3xl font-bold text-matte-green">إدارة المنتجات</h2>
                  <p className="text-matte-green/50 mt-1">أضيفي أو عدلي أو احذفي منتجات المتجر.</p>
                </div>
                <button 
                  onClick={() => setEditingProduct({})}
                  className="bg-banafseg text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-banafseg-dark shadow-xl transition-all"
                >
                  <Plus className="w-6 h-6" /> إضافة منتج جديد
                </button>
              </div>

              {/* واجهة إضافة/تعديل منتج */}
              {editingProduct ? (
                <form onSubmit={handleSaveProduct} className="bg-white p-10 rounded-3xl shadow-lg border border-matte-beige-dark/20 space-y-8 max-w-3xl mx-auto animate-bounce-in">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-matte-green/60 px-2">اسم المنتج</label>
                      <input name="name" defaultValue={editingProduct.name} className="w-full p-4 bg-matte-beige/20 rounded-2xl border-2 border-transparent focus:border-banafseg outline-none transition-all" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-matte-green/60 px-2">التصنيف</label>
                      <input name="category" defaultValue={editingProduct.category} className="w-full p-4 bg-matte-beige/20 rounded-2xl border-2 border-transparent focus:border-banafseg outline-none transition-all" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-matte-green/60 px-2">السعر الحالي</label>
                      <input name="price" type="number" defaultValue={editingProduct.price} className="w-full p-4 bg-matte-beige/20 rounded-2xl border-2 border-transparent focus:border-banafseg outline-none transition-all" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-matte-green/60 px-2">السعر قبل الخصم</label>
                      <input name="originalPrice" type="number" defaultValue={editingProduct.originalPrice} className="w-full p-4 bg-matte-beige/20 rounded-2xl border-2 border-transparent focus:border-banafseg outline-none transition-all" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-matte-green/60 px-2">الوصف</label>
                    <textarea name="description" defaultValue={editingProduct.description} className="w-full p-4 bg-matte-beige/20 rounded-2xl border-2 border-transparent focus:border-banafseg outline-none transition-all h-32" required />
                  </div>
                    <div className="grid grid-cols-3 gap-6">
                      <div className="flex items-center gap-3 bg-matte-beige/10 p-4 rounded-2xl border-2 border-dashed border-matte-beige-dark/30">
                        <input type="checkbox" name="onSale" defaultChecked={editingProduct.onSale} className="w-6 h-6 accent-banafseg" />
                        <span className="font-bold text-matte-green">عرض خصم</span>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-matte-green/40 mr-2 uppercase">رابط الصورة أو Emoji</label>
                        <input name="image" defaultValue={editingProduct.image} placeholder="https://... أو 🧴" className="w-full p-4 bg-matte-beige/20 rounded-2xl border-2 border-transparent focus:border-banafseg outline-none transition-all text-sm" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-matte-green/40 mr-2 uppercase">الخصم %</label>
                        <input name="discount" type="number" defaultValue={editingProduct.discount} placeholder="0" className="w-full p-4 bg-matte-beige/20 rounded-2xl border-2 border-transparent focus:border-banafseg outline-none" />
                      </div>
                    </div>
                  <div className="flex gap-4 pt-4">
                    <button 
                      type="submit" 
                      disabled={isSaving}
                      className="flex-1 bg-matte-green text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:opacity-90 transition-all shadow-lg disabled:opacity-50"
                    >
                      {isSaving ? (
                        <div className="animate-spin w-6 h-6 border-2 border-white border-t-transparent rounded-full"></div>
                      ) : (
                        <><Save className="w-6 h-6" /> حفظ المنتج</>
                      )}
                    </button>
                    <button type="button" onClick={() => setEditingProduct(null)} className="px-10 py-4 bg-matte-beige-dark/20 text-matte-green rounded-2xl font-bold hover:bg-matte-beige-dark/30 transition-all">
                      إلغاء
                    </button>
                  </div>
                </form>
              ) : (
                // عرض شبكة المنتجات
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {localData.products.map(product => (
                    <div key={product.id} className="bg-white p-6 rounded-3xl shadow-sm border border-matte-beige-dark/10 group hover:border-banafseg/30 transition-all relative overflow-hidden">
                      <div className="flex items-center gap-6 relative z-10">
                        <div className="w-20 h-20 bg-matte-beige/20 rounded-2xl flex items-center justify-center shadow-inner shrink-0 overflow-hidden">
                          {product.image?.startsWith('http') ? (
                            <img src={product.image} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-4xl">{product.image}</span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-matte-green text-lg truncate">{product.name}</h4>
                          <p className="text-xs text-banafseg font-bold uppercase tracking-wider">{product.category}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xl font-black text-matte-green">{product.price} {localData.currency}</span>
                            {product.onSale && <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-bold">-{product.discount}%</span>}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-6 relative z-10">
                        <button 
                          onClick={() => setEditingProduct(product)}
                          className="flex-1 bg-blue-50 text-blue-600 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-100 transition-colors font-bold text-sm"
                        >
                          <Edit3 className="w-4 h-4" /> تعديل
                        </button>
                        <button 
                          onClick={() => handleDeleteProduct(product.id)}
                          className="px-4 bg-red-50 text-red-600 py-3 rounded-xl hover:bg-red-100 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* تبويب: إعدادات المتجر */}
          {activeTab === 'general' && (
            <div className="max-w-4xl mx-auto space-y-8 animate-slide-in-right">
              <div>
                <h2 className="text-3xl font-bold text-matte-green">إعدادات المتجر</h2>
                <p className="text-matte-green/50 mt-1">تخصيص البيانات الأساسية والعملات.</p>
              </div>
              
              <div className="bg-white p-10 rounded-3xl shadow-sm border border-matte-beige-dark/10 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="font-bold text-matte-green text-sm block px-2">اسم المتجر</label>
                    <input 
                      value={localData.name} 
                      onChange={(e) => setLocalData({...localData, name: e.target.value})}
                      className="w-full p-4 bg-matte-beige/10 rounded-2xl border-2 border-transparent focus:border-banafseg outline-none shadow-inner transition-all"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="font-bold text-matte-green text-sm block px-2">العملة الرسمية</label>
                    <input 
                      value={localData.currency} 
                      onChange={(e) => setLocalData({...localData, currency: e.target.value})}
                      className="w-full p-4 bg-matte-beige/10 rounded-2xl border-2 border-transparent focus:border-banafseg outline-none shadow-inner transition-all"
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="font-bold text-matte-green text-sm block px-2">وصف المتجر (SEO)</label>
                  <textarea 
                    value={localData.description} 
                    onChange={(e) => setLocalData({...localData, description: e.target.value})}
                    className="w-full p-4 bg-matte-beige/10 rounded-2xl border-2 border-transparent focus:border-banafseg outline-none shadow-inner h-32 resize-none transition-all"
                  />
                </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="font-bold text-matte-green text-sm block px-2">رقم الجوال للتواصل</label>
                      <input 
                        value={localData.contact.phone} 
                        onChange={(e) => setLocalData({...localData, contact: {...localData.contact, phone: e.target.value}})}
                        className="w-full p-4 bg-matte-beige/10 rounded-2xl border-2 border-transparent focus:border-banafseg outline-none shadow-inner"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="font-bold text-matte-green text-sm block px-2">رابط جروب الواتساب</label>
                      <input 
                        value={localData.contact.whatsappGroup} 
                        onChange={(e) => setLocalData({...localData, contact: {...localData.contact, whatsappGroup: e.target.value}})}
                        className="w-full p-4 bg-matte-beige/10 rounded-2xl border-2 border-transparent focus:border-banafseg outline-none shadow-inner"
                      />
                    </div>
                  </div>

                <button 
                  onClick={() => {
                    setIsSaving(true);
                    setTimeout(() => {
                      updateSiteData(localData);
                      setIsSaving(false);
                    }, 800);
                  }}
                  disabled={isSaving}
                  className="w-full bg-matte-green text-white py-5 rounded-2xl font-bold text-lg hover:opacity-95 transition-all shadow-xl flex items-center justify-center gap-4 disabled:opacity-50"
                >
                  {isSaving ? (
                    <div className="animate-spin w-7 h-7 border-2 border-white border-t-transparent rounded-full"></div>
                  ) : (
                    <><Check className="w-7 h-7" /> حفظ جميع الإعدادات</>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* تبويب: إدارة الطلبات */}
          {activeTab === 'orders' && (
            <div className="space-y-8 animate-slide-in-right">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-3xl font-bold text-matte-green">إدارة الطلبات</h2>
                  <p className="text-matte-green/50 mt-1">تابعي حالة الطلبات الواردة وتفاصيل الشحن.</p>
                </div>
                <div className="flex gap-4">
                  <span className="bg-white border p-3 rounded-xl text-xs font-bold shadow-sm">إجمالي الطلبات: {orders.length}</span>
                  <span className="bg-white border p-3 rounded-xl text-xs font-bold shadow-sm">بانتظار التأكيد: {orders.filter(o => o.status === 'قيد المعالجة').length}</span>
                </div>
              </div>

              {/* جدول عرض الطلبات */}
              <div className="bg-white rounded-3xl shadow-sm border border-matte-beige-dark/10 overflow-hidden">
                <table className="w-full text-right">
                  <thead className="bg-matte-beige/20 text-matte-green text-sm">
                    <tr>
                      <th className="p-6">رقم الطلب</th>
                      <th className="p-6">العميلة / العنوان</th>
                      <th className="p-6">التاريخ</th>
                      <th className="p-6">المجموع</th>
                      <th className="p-6">الحالة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-matte-beige-dark/10">
                    {orders.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="p-20 text-center text-matte-green/40 font-bold">لا يوجد طلبات حالياً</td>
                      </tr>
                    ) : orders.map((order, i) => (
                      <tr key={order.id} className="hover:bg-matte-beige/5 transition-colors">
                        <td className="p-6 font-bold">#{order.id}</td>
                        <td className="p-6 max-w-[200px] truncate">{order.customer}</td>
                        <td className="p-6 text-sm text-matte-green/60">{new Date(order.date).toLocaleDateString('ar-EG')}</td>
                        <td className="p-6 font-bold text-banafseg">{order.total} {localData.currency}</td>
                        <td className="p-6">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${order.status === 'قيد المعالجة' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
