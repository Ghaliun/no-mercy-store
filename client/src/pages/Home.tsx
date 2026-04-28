import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";
import { Gift, Zap } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Home() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { isArabic } = useTranslation();
  const logout = trpc.auth.logout.useMutation();

  const handleLogout = async () => {
    await logout.mutateAsync();
    window.location.href = '/';
  };

  return (
    <div className={`min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white ${isArabic ? 'rtl' : 'ltr'}`}>
      {/* Navigation */}
      <nav className="bg-slate-900/80 backdrop-blur border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-red-600">No Mercy Town</h1>
          <div className="flex gap-3 items-center">
            <LanguageSwitcher />
            {user ? (
              <>
                <span className="text-gray-400 text-sm">{user.name || user.email}</span>
                {user.role === "admin" && (
                  <Button
                    onClick={() => setLocation("/admin/dashboard")}
                    className="bg-red-600 hover:bg-red-700 text-sm"
                  >
                    لوحة التحكم
                  </Button>
                )}
                <Button
                  onClick={handleLogout}
                  variant="outline"
                  className="text-sm"
                >
                  تسجيل خروج
                </Button>
              </>
            ) : (
              <Button
                onClick={() => (window.location.href = getLoginUrl())}
                className="bg-red-600 hover:bg-red-700 text-sm"
              >
                تسجيل دخول
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-6">
          <h1 className="text-6xl font-black bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
            No Mercy Town
          </h1>
          <p className="text-xl text-gray-400">
            انضم إلى أفضل سيرفر ديسكورد
          </p>
          <p className="text-gray-500">
            احصل على تفعيل فوري وانضم إلى آلاف اللاعبين
          </p>
        </div>
      </section>

      {/* Activation Options Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Normal Activation Card */}
          <div className="bg-slate-800/50 border border-green-600/30 rounded-lg p-8 space-y-6 hover:border-green-600/60 transition">
            <div className="flex items-center gap-3">
              <Gift className="w-8 h-8 text-green-500" />
              <h2 className="text-3xl font-bold">تفعيل عادي</h2>
            </div>
            
            <div className="space-y-3">
              <p className="text-gray-400">احصل على رتبة Visitor فوراً</p>
              <div className="text-4xl font-bold text-green-500">مجاني</div>
            </div>

            <ul className="space-y-2 text-gray-300">
              <li className="flex gap-2">
                <span className="text-green-500">✓</span>
                <span>رتبة Visitor في السيرفر</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">✓</span>
                <span>دخول فوري بدون انتظار</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">✓</span>
                <span>لا توجد رسوم إضافية</span>
              </li>
            </ul>

            <Button
              onClick={() => setLocation("/activate/free")}
              className="w-full bg-green-600 hover:bg-green-700 text-lg py-6"
            >
              طلب التفعيل العادي
            </Button>
          </div>

          {/* Premium Activation Card */}
          <div className="bg-slate-800/50 border border-red-600/30 rounded-lg p-8 space-y-6 hover:border-red-600/60 transition">
            <div className="flex items-center gap-3">
              <Zap className="w-8 h-8 text-red-600" />
              <h2 className="text-3xl font-bold">تفعيل فوري</h2>
            </div>
            
            <div className="space-y-3">
              <p className="text-gray-400">احصل على رتبة مميزة فوراً</p>
              <div className="text-4xl font-bold text-red-600">$5</div>
            </div>

            <ul className="space-y-2 text-gray-300">
              <li className="flex gap-2">
                <span className="text-red-500">✓</span>
                <span>رتبة Premium مميزة</span>
              </li>
              <li className="flex gap-2">
                <span className="text-red-500">✓</span>
                <span>تفعيل فوري بدون انتظار</span>
              </li>
              <li className="flex gap-2">
                <span className="text-red-500">✓</span>
                <span>الدفع عبر تكيت Discord</span>
              </li>
            </ul>

            <Button
              onClick={() => setLocation("/activate/premium")}
              className="w-full bg-red-600 hover:bg-red-700 text-lg py-6"
            >
              طلب التفعيل الفوري
            </Button>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-8 space-y-4">
          <h3 className="text-xl font-bold text-red-500">معلومات مهمة</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>• التفعيل سهل - أدخل بيانات Discord فقط</li>
            <li>• المنتج غير قابل للاسترجاع</li>
            <li>• تفعيل واحد لكل حساب Discord</li>
            <li>• للمزيد من التفاصيل، اقرأ <Button onClick={() => setLocation("/terms")} variant="link" className="p-0 h-auto text-red-500">القوانين والشروط</Button></li>
          </ul>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <p className="text-gray-400">&copy; 2026 No Mercy Town. جميع الحقوق محفوظة.</p>
            <Button
              onClick={() => setLocation("/terms")}
              variant="ghost"
              className="text-gray-400 hover:text-white"
            >
              القوانين والشروط
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
