import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowRight, CheckCircle } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

export default function ActivateFree() {
  const [, setLocation] = useLocation();
  const [discordUsername, setDiscordUsername] = useState("");
  const [discordId, setDiscordId] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const requestActivation = trpc.activation.requestFree.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!discordUsername.trim()) {
      toast.error("الرجاء إدخال اسم المستخدم");
      return;
    }

    if (!discordId.trim()) {
      toast.error("الرجاء إدخال معرف Discord");
      return;
    }

    setIsLoading(true);
    try {
      await requestActivation.mutateAsync({
        discordUsername: discordUsername.trim(),
        discordId: discordId.trim(),
      });
      setSubmitted(true);
      toast.success("تم استقبال طلبك! سيتم تفعيلك قريباً");
      setTimeout(() => setLocation("/"), 3000);
    } catch (error) {
      console.error("Error:", error);
      toast.error("حدث خطأ في إرسال الطلب");
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
        <Card className="bg-slate-900 border-slate-800 max-w-md w-full p-8 text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">تم بنجاح!</h2>
          <p className="text-slate-400 mb-6">
            تم استقبال طلب التفعيل الخاص بك. سيتم إضافتك إلى السيرفر قريباً.
          </p>
          <p className="text-xs text-slate-500">سيتم تحويلك للصفحة الرئيسية...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-4">
        <Button 
          variant="ghost"
          onClick={() => setLocation("/")}
          className="text-slate-400 hover:text-white"
        >
          <ArrowRight className="w-4 h-4 mr-2" />
          العودة
        </Button>
      </div>

      {/* Form */}
      <div className="container mx-auto px-4 py-12 max-w-md">
        <Card className="bg-slate-900 border-slate-800 p-8">
          <h1 className="text-3xl font-bold text-white mb-2">تفعيل عادي</h1>
          <p className="text-slate-400 mb-6">احصل على رتبة Visitor في السيرفر</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                اسم المستخدم Discord
              </label>
              <Input
                type="text"
                placeholder="مثال: YourUsername#1234"
                value={discordUsername}
                onChange={(e) => setDiscordUsername(e.target.value)}
                className="bg-slate-800 border-slate-700"
                disabled={isLoading}
              />
              <p className="text-xs text-slate-500 mt-2">
                يمكنك العثور على اسمك في إعدادات Discord
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                معرف Discord (User ID)
              </label>
              <Input
                type="text"
                placeholder="مثال: 123456789"
                value={discordId}
                onChange={(e) => setDiscordId(e.target.value)}
                className="bg-slate-800 border-slate-700"
                disabled={isLoading}
              />
              <p className="text-xs text-slate-500 mt-2">
                فعّل Developer Mode وانقر يمين على اسمك لنسخ المعرف
              </p>
            </div>

            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
              <div className="flex gap-2">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-green-400">
                  <p className="font-medium">التفعيل مجاني تماماً</p>
                  <p className="text-xs mt-1">لا توجد رسوم إضافية</p>
                </div>
              </div>
            </div>

            <Button 
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white"
              size="lg"
              disabled={isLoading}
            >
              {isLoading ? "جاري الإرسال..." : "طلب التفعيل"}
            </Button>
          </form>

          <p className="text-xs text-slate-500 text-center mt-6">
            بالضغط على الزر، أنت توافق على القوانين والشروط
          </p>
        </Card>
      </div>
    </div>
  );
}
