import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, CheckCircle } from "lucide-react";

export default function ActivateFree() {
  const [, setLocation] = useLocation();
  const [discordUsername, setDiscordUsername] = useState("");
  const [discordId, setDiscordId] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const requestFree = trpc.activation.requestFree.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!discordUsername || !discordId) {
      toast.error("يرجى ملء جميع الحقول");
      return;
    }

    setLoading(true);
    try {
      await requestFree.mutateAsync({
        discordUsername,
        discordId,
      });
      setSuccess(true);
      toast.success("تم طلب التفعيل بنجاح!");
      setTimeout(() => setLocation("/"), 3000);
    } catch (error: any) {
      toast.error(error.message || "حدث خطأ في الطلب");
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const openDiscordTicket = () => {
    // فتح قناة التكاتيع في Discord
    window.open("https://discord.com", "_blank");
    toast.info("انقر على قناة التكاتيع في السيرفر");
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
            <h1 className="text-4xl font-bold mb-2">تفعيل مجاني</h1>
            <p className="text-gray-400">احصل على رتبة Visitor فوراً</p>
          </div>

          {success ? (
            <div className="text-center space-y-4">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
              <h2 className="text-2xl font-bold text-green-500">تم بنجاح!</h2>
              <p className="text-gray-300">تم استقبال طلبك. سيتم إضافة الرتبة إلى حسابك قريباً.</p>
              <p className="text-sm text-gray-400">سيتم تحويلك للصفحة الرئيسية...</p>
            </div>
          ) : (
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
                <p className="text-xs text-gray-400 mt-2">
                  كيفية الحصول على Discord ID: فعّل Developer Mode (User Settings → Advanced → Developer Mode) وانقر بزر الماوس الأيمن على اسمك واختر "Copy User ID"
                </p>
              </div>

              <div className="bg-green-900/20 border border-green-600/30 rounded-lg p-4">
                <p className="text-sm text-green-300">
                  ✓ التفعيل مجاني تماماً
                  <br />
                  ✓ ستحصل على رتبة Visitor فوراً
                  <br />
                  ✓ لا توجد رسوم إضافية
                </p>
              </div>

              <Button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-lg py-6"
                disabled={loading}
              >
                {loading ? "جاري المعالجة..." : "طلب التفعيل المجاني"}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-700"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-slate-800/50 text-gray-400">أو</span>
                </div>
              </div>

              <Button
                type="button"
                onClick={openDiscordTicket}
                className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6"
                disabled={loading}
              >
                فتح تكيت في Discord
              </Button>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}
