import React, { useState, useEffect } from 'react';
// استيراد الأيقونات من مكتبة Lucide
import { X, Phone, CheckCircle2, MessageCircle, RefreshCcw } from 'lucide-react';
// استيراد بيانات الموقع
import { siteData } from '../data/siteData';

/**
 * نافذة تسجيل الدخول (LoginModal)
 * تعتمد بالكامل على رقم الواتساب لإرسال كود التحقق (OTP)
 */
const LoginModal = ({ isOpen, onClose, onLoginSuccess, showNotification }) => {
  // --- حالات المكون (States) ---
  const [step, setStep] = useState(1); // 1: إدخال الرقم، 2: إدخال كود التحقق
  const [phone, setPhone] = useState(''); // رقم الهاتف المدخل
  const [otp, setOtp] = useState(''); // الكود الذي يدخله المستخدم
  const [generatedOtp, setGeneratedOtp] = useState(''); // الكود العشوائي الذي تم إنشاؤه
  const [loading, setLoading] = useState(false); // حالة التحميل (الانتظار)
  const [timer, setTimer] = useState(0); // عداد الثواني لإعادة الإرسال

  // تحديث العداد كل ثانية إذا كان أكبر من صفر
  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => setTimer(prev => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  // إذا كانت النافذة مغلقة، لا تعرض شيئاً
  if (!isOpen) return null;

  // إغلاق النافذة وتصفير البيانات
  const handleClose = () => {
    setStep(1);
    setPhone('');
    setOtp('');
    setGeneratedOtp('');
    setTimer(0);
    onClose();
  };

  // إنشاء كود عشوائي وفتحه في الواتساب
  const generateAndSendOTP = (phoneNumber) => {
    // إنشاء كود من 4 أرقام
    const randomCode = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(randomCode);
    
    // التحقق إذا كان الرقم هو رقم المدير التجريبي
    const isAdminTest = phoneNumber === '0000000000' || phoneNumber.toLowerCase() === 'admin';
    
    if (isAdminTest) {
      showNotification(`حساب تجريبي: كود الدخول هو ${randomCode}`);
    } else {
      // تجهيز رسالة الواتساب
      const message = `مرحباً بكِ في بنفسج بيوتي 💜%0A%0Aكود التحقق الخاص بكِ هو: *${randomCode}*%0A%0A🌸 يسعدنا انضمامكِ لجروبنا على واتساب لمتابعة أحدث العروض:%0A${siteData.contact.whatsappGroup}`;
      // تحويل الرقم لصيغة دولية بسيطة (مثال السودان)
      const formattedPhone = phoneNumber.startsWith('0') ? '249' + phoneNumber.substring(1) : phoneNumber;
      const whatsappUrl = `https://wa.me/${formattedPhone}?text=${message}`;
      
      // فتح الواتساب في نافذة جديدة
      window.open(whatsappUrl, '_blank');
      showNotification(`تم فتح واتساب لإرسال الكود: ${randomCode}`);
    }
    
    setTimer(30); // منع إعادة الإرسال لمدة 60 ثانية
  };

  // معالجة الضغط على زر "إرسال الكود"
  const handleSendOTP = (e) => {
    e.preventDefault();
    if (phone.length < 5) return;
    setLoading(true);
    
    // محاكاة تأخير بسيط للجمالية
    setTimeout(() => {
      setLoading(false);
      setStep(2); // الانتقال لخطوة التأكيد
      generateAndSendOTP(phone);
    }, 1000);
  };

  // معالجة الضغط على "إعادة الإرسال"
  const handleResend = () => {
    if (timer > 0) return;
    generateAndSendOTP(phone);
  };

  // التحقق من الكود المدخل وإتمام الدخول
  const handleVerifyOTP = (e) => {
    e.preventDefault();
    // التأكد أن الكود مطابق
    if (otp !== generatedOtp) {
      showNotification(`كود التحقق غير صحيح. الكود الحالي هو: ${generatedOtp}`);
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      
      // جلب قائمة العميلات المسجلات مسبقاً من ذاكرة المتصفح
      const existingUsers = JSON.parse(localStorage.getItem('banafseg_users_list') || '[]');
      const existingUser = existingUsers.find(u => u.phone === phone);
      
      // تحديد إذا كان المستخدم أدمن
      const isAdmin = phone === '0000000000' || phone.toLowerCase() === 'admin';
      
      let userData;
      if (existingUser) {
        // إذا كانت عميلة سابقة، نستخدم بياناتها
        userData = existingUser;
        showNotification(`أهلاً بكِ مجدداً يا ${userData.name} ✨`);
      } else {
        // إذا كانت جديدة، ننشئ لها حساب
        userData = { 
          name: isAdmin ? 'مديرة المتجر' : 'عميلة بنفسج', 
          phone,
          role: isAdmin ? 'admin' : 'user',
          joinedAt: new Date().toISOString()
        };
        
        // حفظ في قائمة العميلات (إلا إذا كان أدمن)
        if (!isAdmin) {
          localStorage.setItem('banafseg_users_list', JSON.stringify([...existingUsers, userData]));
        }
        showNotification('تم تسجيلكِ بنجاح في متجر بنفسج 💜');
      }

      // إبلاغ التطبيق بنجاح الدخول
      onLoginSuccess(userData);
      handleClose();
    }, 1500);
  };

  // --- واجهة المستخدم (JSX) ---
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      {/* الخلفية المظلمة */}
      <div className="absolute inset-0 bg-matte-green/60 backdrop-blur-md" onClick={handleClose} />
      
      {/* محتوى النافذة */}
      <div className="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-bounce-in">
        {/* زر الإغلاق */}
        <button onClick={handleClose} className="absolute left-6 top-6 p-2 hover:bg-matte-beige rounded-full transition-colors z-10">
          <X className="w-6 h-6 text-matte-green" />
        </button>

        <div className="p-10 pt-16">
          {/* رأس النافذة */}
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center mx-auto mb-6 rotate-12 transition-transform">
              <MessageCircle className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-3xl font-bold text-matte-green mb-2">الدخول عبر واتساب</h2>
            <p className="text-matte-green/50">سجلي دخولكِ لتلقي كود التحقق والدعوة لمجتمعنا</p>
          </div>

          {/* الخطوة 1: إدخال الرقم */}
          {step === 1 && (
            <form onSubmit={handleSendOTP} className="space-y-6 animate-slide-in-right">
              <div className="relative">
                <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-matte-green/40" />
                <input 
                  type="text" 
                  placeholder="رقم الواتساب (مثلاً 050...)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-matte-beige/30 border border-matte-beige-dark/30 rounded-2xl py-4 pr-12 pl-4 focus:outline-none focus:border-banafseg text-right font-bold"
                  required
                  autoFocus
                />
              </div>
              <button 
                type="submit"
                disabled={loading || phone.length < 5}
                className="w-full bg-green-500 text-white py-4 rounded-2xl font-bold text-lg hover:bg-green-600 transition-all shadow-xl active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3"
              >
                {loading ? 'جاري الإرسال...' : (
                  <>
                    <MessageCircle className="w-6 h-6" />
                    إرسال كود التحقق
                  </>
                )}
              </button>
              <p className="text-[10px] text-center text-matte-green/40 leading-relaxed px-4 italic">
                عند الضغط على إرسال، سنقوم بفتح واتساب لديكِ لتلقي كود التحقق ودعوة الانضمام لجروب المتجر.
              </p>
            </form>
          )}

          {/* الخطوة 2: إدخال الكود */}
          {step === 2 && (
            <form onSubmit={handleVerifyOTP} className="space-y-6 animate-slide-in-right">
              <div className="relative">
                <CheckCircle2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-matte-green/40" />
                <input 
                  type="text" 
                  placeholder="كود التحقق"
                  maxLength={4}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full bg-matte-beige/30 border border-matte-beige-dark/30 rounded-2xl py-4 pr-12 pl-4 focus:outline-none focus:border-banafseg text-center text-2xl tracking-[1em] font-bold"
                  required
                  autoFocus
                />
              </div>
              
              <div className="bg-green-50 border border-green-100 p-4 rounded-2xl text-center">
                <p className="text-green-700 text-xs font-bold leading-relaxed">
                  تم إرسال الكود لـ {phone} عبر واتساب.<br/>يرجى مراجعة رسائلكِ وإدخال الكود هنا.
                </p>
              </div>

              <button 
                type="submit"
                disabled={loading || otp.length < 4}
                className="w-full bg-matte-green text-white py-4 rounded-2xl font-bold text-lg hover:opacity-90 transition-all shadow-xl active:scale-95 disabled:opacity-50"
              >
                {loading ? 'جاري التحقق...' : 'تأكيد ودخول'}
              </button>

              <div className="text-center">
                <button 
                  type="button"
                  onClick={handleResend}
                  disabled={timer > 0}
                  className={`flex items-center justify-center gap-2 mx-auto text-sm font-bold transition-colors ${timer > 0 ? 'text-matte-green/30 cursor-not-allowed' : 'text-green-600 hover:underline'}`}
                >
                  <RefreshCcw className={`w-4 h-4 ${timer > 0 ? '' : 'animate-spin-slow'}`} />
                  {timer > 0 ? `إعادة الإرسال خلال (${timer}) ثانية` : 'إعادة إرسال الكود والدعوة'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
