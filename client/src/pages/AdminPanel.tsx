import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";
import { LogOut, Users, Lock, BarChart3 } from "lucide-react";

export default function AdminPanel() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [staffEmail, setStaffEmail] = useState("");
  const [staffList, setStaffList] = useState([
    { id: 1, email: "staff1@example.com", role: "moderator" },
  ]);

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || !newPassword || !confirmPassword) {
      toast.error("الرجاء ملء جميع الحقول");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("كلمات المرور غير متطابقة");
      return;
    }
    toast.success("تم تغيير كلمة المرور بنجاح");
    setPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffEmail) {
      toast.error("الرجاء إدخال البريد الإلكتروني");
      return;
    }
    setStaffList([...staffList, { id: staffList.length + 1, email: staffEmail, role: "moderator" }]);
    toast.success("تمت إضافة الموظف بنجاح");
    setStaffEmail("");
  };

  const handleRemoveStaff = (id: number) => {
    setStaffList(staffList.filter(s => s.id !== id));
    toast.success("تم حذف الموظف");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-red-500">لوحة التحكم</h1>
          <Button 
            variant="outline"
            onClick={() => {
              setLocation("/");
              toast.success("تم تسجيل الخروج");
            }}
          >
            <LogOut className="w-4 h-4 mr-2" />
            تسجيل خروج
          </Button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {/* Stats */}
          <Card className="bg-slate-900 border-slate-800 p-6">
            <div className="flex items-center gap-4">
              <BarChart3 className="w-8 h-8 text-blue-500" />
              <div>
                <p className="text-slate-400 text-sm">إجمالي الطلبات</p>
                <p className="text-2xl font-bold text-white">0</p>
              </div>
            </div>
          </Card>
          <Card className="bg-slate-900 border-slate-800 p-6">
            <div className="flex items-center gap-4">
              <BarChart3 className="w-8 h-8 text-green-500" />
              <div>
                <p className="text-slate-400 text-sm">المقبولة</p>
                <p className="text-2xl font-bold text-white">0</p>
              </div>
            </div>
          </Card>
          <Card className="bg-slate-900 border-slate-800 p-6">
            <div className="flex items-center gap-4">
              <BarChart3 className="w-8 h-8 text-red-500" />
              <div>
                <p className="text-slate-400 text-sm">المرفوضة</p>
                <p className="text-2xl font-bold text-white">0</p>
              </div>
            </div>
          </Card>
          <Card className="bg-slate-900 border-slate-800 p-6">
            <div className="flex items-center gap-4">
              <Users className="w-8 h-8 text-purple-500" />
              <div>
                <p className="text-slate-400 text-sm">الموظفون</p>
                <p className="text-2xl font-bold text-white">{staffList.length}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-800">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`pb-3 px-4 font-medium transition ${
              activeTab === "dashboard"
                ? "text-white border-b-2 border-red-500"
                : "text-slate-400 hover:text-white"
            }`}
          >
            لوحة المعلومات
          </button>
          <button
            onClick={() => setActiveTab("staff")}
            className={`pb-3 px-4 font-medium transition ${
              activeTab === "staff"
                ? "text-white border-b-2 border-red-500"
                : "text-slate-400 hover:text-white"
            }`}
          >
            إدارة الموظفين
          </button>
          <button
            onClick={() => setActiveTab("password")}
            className={`pb-3 px-4 font-medium transition ${
              activeTab === "password"
                ? "text-white border-b-2 border-red-500"
                : "text-slate-400 hover:text-white"
            }`}
          >
            تغيير كلمة المرور
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "dashboard" && (
          <Card className="bg-slate-900 border-slate-800 p-8">
            <h2 className="text-2xl font-bold text-white mb-6">لوحة المعلومات</h2>
            <p className="text-slate-400">لا توجد طلبات جديدة حالياً</p>
          </Card>
        )}

        {activeTab === "staff" && (
          <div className="space-y-6">
            <Card className="bg-slate-900 border-slate-800 p-8">
              <h2 className="text-2xl font-bold text-white mb-6">إضافة موظف جديد</h2>
              <form onSubmit={handleAddStaff} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    البريد الإلكتروني
                  </label>
                  <Input
                    type="email"
                    placeholder="staff@example.com"
                    value={staffEmail}
                    onChange={(e) => setStaffEmail(e.target.value)}
                    className="bg-slate-800 border-slate-700"
                  />
                </div>
                <Button className="bg-green-600 hover:bg-green-700">
                  إضافة موظف
                </Button>
              </form>
            </Card>

            <Card className="bg-slate-900 border-slate-800 p-8">
              <h2 className="text-2xl font-bold text-white mb-6">قائمة الموظفين</h2>
              <div className="space-y-3">
                {staffList.map((staff) => (
                  <div key={staff.id} className="flex justify-between items-center p-4 bg-slate-800 rounded-lg">
                    <div>
                      <p className="text-white font-medium">{staff.email}</p>
                      <p className="text-slate-400 text-sm">صلاحيات: قبول/رفض</p>
                    </div>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleRemoveStaff(staff.id)}
                    >
                      حذف
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === "password" && (
          <Card className="bg-slate-900 border-slate-800 p-8 max-w-md">
            <h2 className="text-2xl font-bold text-white mb-6">تغيير كلمة المرور</h2>
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  كلمة المرور الحالية
                </label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-slate-800 border-slate-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  كلمة المرور الجديدة
                </label>
                <Input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="bg-slate-800 border-slate-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  تأكيد كلمة المرور
                </label>
                <Input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="bg-slate-800 border-slate-700"
                />
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                تحديث كلمة المرور
              </Button>
            </form>
          </Card>
        )}
      </div>
    </div>
  );
}
