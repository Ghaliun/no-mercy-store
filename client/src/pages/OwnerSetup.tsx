import { useState } from "react";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Lock } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function OwnerSetup() {
  const [, setLocation] = useLocation();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const setPasswordMutation = trpc.ownerAuth.setPassword.useMutation({
    onSuccess: () => {
      toast.success("تم تعيين كلمة المرور بنجاح!");
      setTimeout(() => setLocation("/owner/login"), 1500);
    },
    onError: (error) => {
      toast.error(error.message || "فشل تعيين كلمة المرور");
    },
  });

  const handleSetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!password || !confirmPassword) {
      toast.error("الرجاء إدخال كلمة المرور");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("كلمات المرور غير متطابقة");
      return;
    }

    if (password.length < 6) {
      toast.error("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }

    setIsLoading(true);
    try {
      await setPasswordMutation.mutateAsync({ password });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-slate-900 border-slate-800">
        <div className="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-red-500/20 rounded-lg">
                <Lock className="w-8 h-8 text-red-500" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">إعداد كلمة المرور</h1>
            <p className="text-slate-400">تعيين كلمة المرور الأولى</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSetPassword} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                كلمة المرور
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-slate-800 border-slate-700"
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                تأكيد كلمة المرور
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="bg-slate-800 border-slate-700"
                disabled={isLoading}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2"
              disabled={isLoading}
            >
              {isLoading ? "جاري التعيين..." : "تعيين كلمة المرور"}
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
