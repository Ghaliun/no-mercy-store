import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";
import { LogIn } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function StaffLogin() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginMutation = trpc.staffAuth.login.useMutation({
    onSuccess: (data) => {
      // Set cookie for staff session
      document.cookie = `staff_session=${data.staffId}; path=/; max-age=${7 * 24 * 60 * 60}`;
      toast.success("تم تسجيل الدخول بنجاح");
      setLocation("/staff/dashboard");
    },
    onError: (error) => {
      toast.error("خطأ في تسجيل الدخول: " + error.message);
    }
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error("الرجاء إدخال البريد الإلكتروني وكلمة المرور");
      return;
    }

    await loginMutation.mutateAsync({
      email,
      password
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      <Card className="bg-slate-900 border-slate-800 p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <LogIn className="w-12 h-12 text-red-500" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">تسجيل دخول الموظفين</h1>
          <p className="text-slate-400">أدخل بيانات حسابك للدخول</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              البريد الإلكتروني
            </label>
            <Input
              type="email"
              placeholder="staff@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-slate-800 border-slate-700"
              disabled={loginMutation.isPending}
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
              disabled={loginMutation.isPending}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full bg-red-600 hover:bg-red-700"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending ? "جاري التسجيل..." : "تسجيل الدخول"}
          </Button>
        </form>

        <p className="text-center text-slate-400 text-sm mt-6">
          هل أنت مالك؟{" "}
          <button
            onClick={() => setLocation("/admin")}
            className="text-red-500 hover:text-red-400 font-medium"
          >
            اذهب إلى لوحة التحكم
          </button>
        </p>
      </Card>
    </div>
  );
}
