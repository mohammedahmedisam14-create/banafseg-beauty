import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowLeft, CheckCircle, MapPin, Phone, User } from 'lucide-react';

const CartModal = ({ isOpen, onClose, cartItems, onRemoveFromCart, onUpdateQuantity, siteData, onCheckout }) => {
  const [step, setStep] = useState(1); // 1: Cart, 2: Checkout Form
  const [address, setAddress] = useState('');

  if (!isOpen) return null;

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const isFreeShipping = total >= siteData.shippingThreshold;
  const shippingCost = isFreeShipping ? 0 : 35;
  const finalTotal = total + shippingCost;

  const handleNextStep = () => {
    if (step === 1) setStep(2);
    else onCheckout({ address });
  };

  const handleClose = () => {
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-end">
      <div 
        className="absolute inset-0 bg-matte-green/40 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      <div className="relative bg-white w-full max-w-md h-full shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="p-6 border-b border-matte-beige-dark/20 flex justify-between items-center bg-matte-beige/10">
          <button onClick={handleClose} className="p-2 hover:bg-white rounded-full transition-colors">
            <X className="w-6 h-6 text-matte-green" />
          </button>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-matte-green">
              {step === 1 ? 'سلة المشتريات' : 'إتمام الطلب'}
            </h2>
            <ShoppingBag className="w-5 h-5 text-banafseg" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4">
              <div className="w-20 h-20 bg-matte-beige rounded-full flex items-center justify-center text-4xl opacity-50">🛒</div>
              <p className="text-matte-green/60 font-medium">سلتك فارغة حالياً</p>
              <button 
                onClick={handleClose}
                className="text-banafseg font-bold hover:underline"
              >
                ابدئي التسوق الآن
              </button>
            </div>
          ) : step === 1 ? (
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 group animate-slide-in-right">
                  <div className="w-20 h-20 bg-matte-beige/30 rounded-2xl flex items-center justify-center text-3xl shrink-0 overflow-hidden">
                    {item.image?.startsWith('http') ? (
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      item.image
                    )}
                  </div>
                  <div className="flex-1 text-right">
                    <h3 className="font-bold text-matte-green mb-1">{item.name}</h3>
                    <p className="text-sm text-banafseg font-bold mb-3">{item.price} {siteData.currency}</p>
                    <div className="flex items-center justify-end gap-3">
                      <div className="flex items-center bg-matte-beige/50 rounded-lg px-2 border border-matte-beige-dark/10">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1 hover:text-banafseg transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-bold text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1 hover:text-banafseg transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                      </div>
                      <button 
                        onClick={() => onRemoveFromCart(item.id)}
                        className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-8 animate-slide-in-right">
              <div className="bg-banafseg/5 p-6 rounded-3xl border border-banafseg/10">
                <h3 className="font-bold text-matte-green mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-banafseg" /> ملخص العنوان
                </h3>
                <div className="space-y-4">
                  <div className="relative">
                    <MapPin className="absolute right-3 top-4 w-5 h-5 text-matte-green/40" />
                    <textarea 
                      placeholder="عنوان التوصيل بالتفصيل..." 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full p-4 pr-10 bg-white rounded-2xl border border-matte-beige-dark/30 focus:border-banafseg outline-none min-h-[100px] text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-matte-green text-white p-6 rounded-3xl space-y-4 shadow-xl">
                <h3 className="font-bold border-b border-white/10 pb-2 mb-2">طريقة الدفع</h3>
                <div className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl border border-white/20">
                  <div className="w-6 h-6 rounded-full border-2 border-banafseg flex items-center justify-center">
                    <div className="w-3 h-3 bg-banafseg rounded-full"></div>
                  </div>
                  <span className="font-bold">الدفع عند الاستلام</span>
                </div>
                <p className="text-[10px] text-white/60 text-center">خدمة الدفع عند الاستلام متوفرة لجميع مدن المملكة</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="p-6 bg-matte-beige/30 border-t border-matte-beige-dark/20 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-matte-green/60 text-sm">
                <span>{total} {siteData.currency}</span>
                <span>المجموع الفرعي</span>
              </div>
              <div className="flex justify-between text-matte-green/60 text-sm">
                <span className={isFreeShipping ? 'text-green-600 font-bold' : ''}>
                  {isFreeShipping ? 'مجاني' : `${shippingCost} ${siteData.currency}`}
                </span>
                <span>الشحن</span>
              </div>
              {step === 1 && !isFreeShipping && (
                <p className="text-[10px] text-banafseg text-right bg-banafseg/5 p-2 rounded-lg">
                  أضيفي {siteData.shippingThreshold - total} {siteData.currency} إضافية للحصول على شحن مجاني! ✨
                </p>
              )}
              <div className="flex justify-between text-xl font-bold text-matte-green pt-2 border-t border-matte-beige-dark/20">
                <span>{finalTotal} {siteData.currency}</span>
                <span>الإجمالي</span>
              </div>
            </div>
            
            <button 
              onClick={handleNextStep}
              disabled={step === 2 && address.length < 10}
              className="w-full bg-matte-green text-white py-4 rounded-2xl font-bold text-lg hover:opacity-90 transition-all shadow-xl flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {step === 1 ? (
                <>إتمام الطلب <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /></>
              ) : (
                <>تأكيد الطلب النهائي <CheckCircle className="w-5 h-5" /></>
              )}
            </button>
            
            {step === 2 && (
              <button 
                onClick={() => setStep(1)}
                className="w-full text-matte-green/60 font-bold text-sm hover:text-matte-green transition-colors"
              >
                العودة لتعديل السلة
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;
