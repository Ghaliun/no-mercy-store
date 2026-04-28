import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";
import { Zap, Gift, Shield, Users } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Home() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { t, isArabic } = useTranslation();

  return (
    <div className={`min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white ${isArabic ? 'rtl' : 'ltr'}`}>
      {/* Navigation */}
      <nav className="bg-slate-900/80 backdrop-blur border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-red-600">No Mercy Town</h1>
          <div className="flex gap-4 items-center">
            <LanguageSwitcher />
            {user ? (
              <>
                <span className="text-gray-400">{user.name || user.email}</span>
                {user.role === "admin" && (
                  <Button
                    onClick={() => setLocation("/admin/dashboard")}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    {t('nav.admin')}
                  </Button>
                )}
              </>
            ) : (
              <Button
                onClick={() => (window.location.href = getLoginUrl())}
                className="bg-red-600 hover:bg-red-700"
              >
                {t('nav.signIn')}
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-6">
          <div className="inline-block">
            <div className="text-6xl font-black bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
              No Mercy Town
            </div>
          </div>
          <p className="text-2xl text-gray-300 max-w-2xl mx-auto">
            {t('home.subtitle')}
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            {t('home.description')}
          </p>
        </div>
      </section>

      {/* Activation Packages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">اختر خطتك</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {/* Free Package */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-lg border border-slate-700 hover:border-green-600/50 transition">
            <div className="flex items-center gap-3 mb-4">
              <Gift className="w-8 h-8 text-green-500" />
              <h3 className="text-2xl font-bold">تفعيل مجاني</h3>
            </div>
            <p className="text-gray-400 mb-6">احصل على رتبة Visitor فوراً</p>
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-2 text-gray-300">
                <Shield className="w-5 h-5 text-green-500" />
                <span>رتبة Visitor</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Users className="w-5 h-5 text-green-500" />
                <span>دخول فوري</span>
              </div>
            </div>
            <div className="text-3xl font-bold text-green-500 mb-6">مجاني</div>
            <Button
              onClick={() => setLocation("/activate/free")}
              className="w-full bg-green-600 hover:bg-green-700 text-lg py-6"
            >
              طلب التفعيل المجاني
            </Button>
          </div>

          {/* Premium Package */}
          <div className="bg-gradient-to-br from-red-900/20 to-slate-900 p-8 rounded-lg border-2 border-red-600/50 hover:border-red-600 transition">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-8 h-8 text-red-500" />
              <h3 className="text-2xl font-bold">تفعيل فوري</h3>
            </div>
            <p className="text-gray-400 mb-6">احصل على رتبة مميزة + تكيت دعم</p>
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-2 text-gray-300">
                <Zap className="w-5 h-5 text-red-500" />
                <span>رتبة مميزة</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Shield className="w-5 h-5 text-red-500" />
                <span>تكيت دعم فوري</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Zap className="w-5 h-5 text-red-500" />
                <span>أولوية عالية</span>
              </div>
            </div>
            <div className="text-3xl font-bold text-red-500 mb-6">$5</div>
            <Button
              onClick={() => setLocation("/activate/premium")}
              className="w-full bg-red-600 hover:bg-red-700 text-lg py-6"
            >
              شراء التفعيل الفوري
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-slate-800/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">لماذا تختارنا؟</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "آمن وموثوق", desc: "تفعيل آمن وفوري" },
              { icon: Zap, title: "سريع جداً", desc: "تفعيل فوري بدون انتظار" },
              { icon: Users, title: "دعم 24/7", desc: "فريق دعم متاح دائماً" },
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={i} className="text-center">
                  <Icon className="w-12 h-12 text-red-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-4">
            <p>&copy; 2026 No Mercy Town. جميع الحقوق محفوظة.</p>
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
