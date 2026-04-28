import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Zap, Gift } from "lucide-react";
import { useLocation } from "wouter";

export default function Home() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-red-500">No Mercy Town</h1>
          <div className="flex gap-4 items-center">
            {user ? (
              <>
                <span className="text-slate-400">{user.name}</span>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => logout()}
                >
                  تسجيل خروج
                </Button>
              </>
            ) : (
              <Button 
                size="sm"
                onClick={() => window.location.href = getLoginUrl()}
              >
                تسجيل دخول
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-5xl font-bold text-white mb-4">
          No Mercy Town
        </h2>
        <p className="text-xl text-slate-400 mb-2">
          انضم إلى أفضل سيرفر ديسكورد
        </p>
        <p className="text-slate-500 mb-12">
          احصل على تفعيل فوري والعب مع الآلاف من اللاعبين
        </p>

        {/* Activation Options */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Activation */}
          <Card className="bg-slate-900 border-slate-800 p-8 hover:border-green-500/50 transition">
            <div className="flex justify-center mb-4">
              <Gift className="w-12 h-12 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">تفعيل عادي</h3>
            <p className="text-slate-400 mb-4">احصل على رتبة Visitor</p>
            <div className="text-3xl font-bold text-green-500 mb-6">مجاني</div>
            <ul className="text-left text-slate-400 mb-8 space-y-2">
              <li>✓ رتبة Visitor في السيرفر</li>
              <li>✓ دخول فوري بدون انتظار</li>
              <li>✓ لا توجد رسوم إضافية</li>
            </ul>
            <Button 
              className="w-full bg-green-600 hover:bg-green-700"
              onClick={() => setLocation("/activate-free")}
            >
              طلب التفعيل
            </Button>
          </Card>

          {/* Premium Activation */}
          <Card className="bg-slate-900 border-slate-800 p-8 hover:border-red-500/50 transition">
            <div className="flex justify-center mb-4">
              <Zap className="w-12 h-12 text-red-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">تفعيل فوري</h3>
            <p className="text-slate-400 mb-4">احصل على رتبة Premium</p>
            <div className="text-3xl font-bold text-red-500 mb-6">$5</div>
            <ul className="text-left text-slate-400 mb-8 space-y-2">
              <li>✓ رتبة Premium مميزة</li>
              <li>✓ تفعيل فوري بدون انتظار</li>
              <li>✓ الدفع عبر تكيت Discord</li>
            </ul>
            <Button 
              className="w-full bg-red-600 hover:bg-red-700"
              onClick={() => setLocation("/activate-premium")}
            >
              طلب التفعيل الفوري
            </Button>
          </Card>
        </div>

        {/* Footer Links */}
        <div className="mt-16 flex justify-center gap-6 text-slate-400">
          <button 
            onClick={() => setLocation("/terms")}
            className="hover:text-white transition"
          >
            القوانين والشروط
          </button>
          <span>•</span>
          <a 
            href="https://discord.gg/nomercytown" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            السيرفر الرسمي
          </a>
        </div>
      </div>
    </div>
  );
}
