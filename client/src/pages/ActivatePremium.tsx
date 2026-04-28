import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import { useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, Zap } from "lucide-react";

export default function ActivatePremium() {
  const [, setLocation] = useLocation();
  const [discordUsername, setDiscordUsername] = useState("");
  const [discordId, setDiscordId] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!discordUsername || !discordId) {
      toast.error("يرجى ملء جميع الحقول");
      return;
    }

    setLoading(true);
    try {
      // سيتم ربط Stripe هنا لاحقاً
      toast.info("جاري تحويلك إلى نظام الدفع...");
      setTimeout(() => {
        toast.success("سيتم فتح نافذة الدفع قريباً");
      }, 1000);
    } catch (error: any) {
      toast.error(error.message || "حدث خطأ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="max-w-2xl mx-auto px-4 py-20">
        <Button
          onClick={() => setLocation("/")}
          variant="outline"
          className="mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          العودة
        </Button>

        <Card className="bg-slate-800/50 border-slate-700 p-8">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Zap className="w-16 h-16 text-red-600" />
            </div>
            <h1 className="text-4xl font-bold mb-2">تفعيل فوري (Premium)</h1>
            <p className="text-gray-400">احصل على رتبة مميزة فوراً مقابل $5</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">اسم المستخدم على Discord</label>
              <Input
                type="text"
                placeholder="مثال: YourUsername"
                value={discordUsername}
                onChange={(e) => setDiscordUsername(e.target.value)}
                className="bg-slate-700 border-slate-600"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Discord ID</label>
              <Input
                type="text"
                placeholder="مثال: 123456789012345678"
                value={discordId}
                onChange={(e) => setDiscordId(e.target.value)}
                className="bg-slate-700 border-slate-600"
                disabled={loading}
              />
              <p className="text-xs text-gray-400 mt-2">كيفية الحصول على Discord ID: فعّل Developer Mode وانقر بزر الماوس الأيمن على اسمك</p>
            </div>

            <div className="bg-red-900/20 border border-red-600/30 rounded-lg p-4 space-y-2">
              <h3 className="font-bold text-red-500">ماذا ستحصل:</h3>
              <ul className="text-sm space-y-1">
                <li>✓ رتبة Premium مميزة في السيرفر</li>
                <li>✓ أولويات خاصة</li>
                <li>✓ دعم فني أولوي</li>
                <li>✓ تفعيل فوري بدون انتظار</li>
              </ul>
            </div>

            <div className="bg-yellow-900/20 border border-yellow-600/30 rounded-lg p-4">
              <p className="text-sm text-yellow-300">
                ⚠️ <strong>تنبيه:</strong> المنتج غير قابل للاسترجاع. تأكد من بيانات Discord الخاصة بك قبل الدفع.
              </p>
            </div>

            <Button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-lg py-6"
              disabled={loading}
            >
              {loading ? "جاري المعالجة..." : "متابعة الدفع - $5"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
