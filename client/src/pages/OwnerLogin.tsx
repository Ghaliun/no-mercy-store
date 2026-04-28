import { useState } from "react";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Lock } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function OwnerLogin() {
  const [, setLocation] = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Owner credentials
  const OWNER_USERNAME = "Ghaliun";
  const OWNER_PASSWORD = "mghaliun#55";

  const loginMutation = trpc.ownerAuth.login.useMutation({
    onSuccess: () => {
      toast.success("تم تسجيل الدخول بنجاح");
      setLocation("/admin");
    },
    onError: (error) => {
      toast.error(error.message || "فشل تسجيل الدخول");
    },
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username || !password) {
      toast.error("الرجاء إدخال اسم المستخدم وكلمة المرور");
      return;
    }

    if (username === OWNER_USERNAME && password === OWNER_PASSWORD) {
      setIsLoading(true);
      try {
        await loginMutation.mutateAsync({ password });
      } finally {
        setIsLoading(false);
      }
    } else {
      toast.error("اسم المستخدم أو كلمة المرور غير صحيحة");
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
            <h1 className="text-3xl font-bold text-white mb-2">لوحة المالك</h1>
            <p className="text-slate-400">تسجيل دخول آمن</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                اسم المستخدم
              </label>
              <Input
                type="text"
                placeholder="أدخل اسم المستخدم"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-slate-800 border-slate-700"
                disabled={isLoading}
              />
            </div>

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

            <Button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2"
              disabled={isLoading}
            >
              {isLoading ? "جاري تسجيل الدخول..." : "تسجيل دخول"}
            </Button>
          </form>

          {/* Footer */}
          <p className="text-center text-slate-400 text-sm mt-6">
            <button
              onClick={() => setLocation("/")}
              className="text-red-500 hover:text-red-400 font-medium"
            >
              العودة للرئيسية
            </button>
          </p>
        </div>
      </Card>
    </div>
  );
}
