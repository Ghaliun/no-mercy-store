import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";
import { LogOut, Users, BarChart3, Check, X } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function AdminPanel() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [staffEmail, setStaffEmail] = useState("");
  const [staffPassword, setStaffPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Queries
  const { data: staffList = [], refetch: refetchStaff } = trpc.admin.getAllStaff.useQuery();
  const { data: activations = [], refetch: refetchActivations } = trpc.admin.activations.useQuery();

  // Mutations
  const addStaffMutation = trpc.admin.addStaff.useMutation({
    onSuccess: () => {
      toast.success("تمت إضافة الموظف بنجاح");
      setStaffEmail("");
      setStaffPassword("");
      refetchStaff();
    },
    onError: (error) => {
      toast.error(error.message || "فشل إضافة الموظف");
    },
  });

  const removeStaffMutation = trpc.admin.removeStaff.useMutation({
    onSuccess: () => {
      toast.success("تم حذف الموظف");
      refetchStaff();
    },
    onError: (error) => {
      toast.error(error.message || "فشل حذف الموظف");
    },
  });

  const updateActivationMutation = trpc.admin.updateActivation.useMutation({
    onSuccess: () => {
      toast.success("تم تحديث الطلب");
      refetchActivations();
    },
    onError: (error) => {
      toast.error(error.message || "فشل تحديث الطلب");
    },
  });

  const handleAddStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!staffEmail || !staffPassword) {
      toast.error("الرجاء إدخال البريد الإلكتروني وكلمة المرور");
      return;
    }

    if (staffPassword.length < 6) {
      toast.error("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }

    setIsLoading(true);
    try {
      await addStaffMutation.mutateAsync({
        email: staffEmail,
        password: staffPassword,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveStaff = async (id: number) => {
    if (!confirm("هل أنت متأكد من حذف هذا الموظف؟")) return;
    
    try {
      await removeStaffMutation.mutateAsync({ id });
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdateActivation = async (id: number, status: "completed" | "failed") => {
    try {
      await updateActivationMutation.mutateAsync({ id, status });
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = () => {
    setLocation("/");
    toast.success("تم تسجيل الخروج");
  };

  const totalRequests = activations.length;
  const approvedRequests = activations.filter(a => a.status === 'completed').length;
  const rejectedRequests = activations.filter(a => a.status === 'failed').length;
  const pendingRequests = activations.filter(a => a.status === 'pending').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-red-500">لوحة التحكم</h1>
          <Button 
            variant="outline"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            تسجيل خروج
          </Button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-900 border-slate-800 p-6">
            <div className="flex items-center gap-4">
              <BarChart3 className="w-8 h-8 text-blue-500" />
              <div>
                <p className="text-slate-400 text-sm">إجمالي الطلبات</p>
                <p className="text-2xl font-bold text-white">{totalRequests}</p>
              </div>
            </div>
          </Card>
          <Card className="bg-slate-900 border-slate-800 p-6">
            <div className="flex items-center gap-4">
              <BarChart3 className="w-8 h-8 text-yellow-500" />
              <div>
                <p className="text-slate-400 text-sm">معلقة</p>
                <p className="text-2xl font-bold text-white">{pendingRequests}</p>
              </div>
            </div>
          </Card>
          <Card className="bg-slate-900 border-slate-800 p-6">
            <div className="flex items-center gap-4">
              <BarChart3 className="w-8 h-8 text-green-500" />
              <div>
                <p className="text-slate-400 text-sm">المقبولة</p>
                <p className="text-2xl font-bold text-white">{approvedRequests}</p>
              </div>
            </div>
          </Card>
          <Card className="bg-slate-900 border-slate-800 p-6">
            <div className="flex items-center gap-4">
              <BarChart3 className="w-8 h-8 text-red-500" />
              <div>
                <p className="text-slate-400 text-sm">المرفوضة</p>
                <p className="text-2xl font-bold text-white">{rejectedRequests}</p>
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
        </div>

        {/* Tab Content */}
        {activeTab === "dashboard" && (
          <Card className="bg-slate-900 border-slate-800 p-8">
            <h2 className="text-2xl font-bold text-white mb-6">الطلبات</h2>
            {activations.length === 0 ? (
              <p className="text-slate-400">لا توجد طلبات جديدة حالياً</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-right py-3 px-4 text-slate-300">اسم المستخدم</th>
                      <th className="text-right py-3 px-4 text-slate-300">Discord ID</th>
                      <th className="text-right py-3 px-4 text-slate-300">النوع</th>
                      <th className="text-right py-3 px-4 text-slate-300">الحالة</th>
                      <th className="text-right py-3 px-4 text-slate-300">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activations.map((activation) => (
                      <tr key={activation.id} className="border-b border-slate-800 hover:bg-slate-800/50">
                        <td className="py-3 px-4 text-white">{activation.discordUsername}</td>
                        <td className="py-3 px-4 text-slate-400">{activation.discordId}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded text-sm ${
                            activation.type === "free" 
                              ? "bg-blue-500/20 text-blue-400" 
                              : "bg-purple-500/20 text-purple-400"
                          }`}>
                            {activation.type === "free" ? "مجاني" : "مدفوع"}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded text-sm ${
                            activation.status === "pending"
                              ? "bg-yellow-500/20 text-yellow-400"
                              : activation.status === "completed"
                              ? "bg-green-500/20 text-green-400"
                              : "bg-red-500/20 text-red-400"
                          }`}>
                            {activation.status === "pending" ? "معلق" : activation.status === "completed" ? "مقبول" : "مرفوض"}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          {activation.status === "pending" && (
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                className="bg-green-600 hover:bg-green-700 text-white"
                                onClick={() => handleUpdateActivation(activation.id, "completed")}
                                disabled={updateActivationMutation.isPending}
                              >
                                <Check className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                className="bg-red-600 hover:bg-red-700 text-white"
                                onClick={() => handleUpdateActivation(activation.id, "failed")}
                                disabled={updateActivationMutation.isPending}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </div>
                          )}
                          {activation.status !== "pending" && (
                            <span className="text-slate-500 text-sm">-</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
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
                    disabled={isLoading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    كلمة المرور (6 أحرف على الأقل)
                  </label>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={staffPassword}
                    onChange={(e) => setStaffPassword(e.target.value)}
                    className="bg-slate-800 border-slate-700"
                    disabled={isLoading}
                  />
                </div>
                <Button 
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700"
                  disabled={isLoading}
                >
                  {isLoading ? "جاري الإضافة..." : "إضافة موظف"}
                </Button>
              </form>
            </Card>

            <Card className="bg-slate-900 border-slate-800 p-8">
              <h2 className="text-2xl font-bold text-white mb-6">قائمة الموظفين</h2>
              {staffList.length === 0 ? (
                <p className="text-slate-400">لا توجد موظفين حالياً</p>
              ) : (
                <div className="space-y-2">
                  {staffList.map((staff) => (
                    <div key={staff.id} className="flex items-center justify-between bg-slate-800 p-4 rounded">
                      <div>
                        <p className="text-white font-medium">{staff.email}</p>
                        <p className="text-slate-400 text-sm">معرف: {staff.id}</p>
                      </div>
                      <Button
                        size="sm"
                        className="bg-red-600 hover:bg-red-700"
                        onClick={() => handleRemoveStaff(staff.id)}
                      >
                        حذف
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
