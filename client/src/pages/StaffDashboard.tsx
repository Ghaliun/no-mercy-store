import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";
import { LogOut, CheckCircle, XCircle, Clock } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function StaffDashboard() {
  const [, setLocation] = useLocation();
  const [staffId, setStaffId] = useState<number | null>(null);
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Get staff ID from cookie
  useEffect(() => {
    const staffIdCookie = document.cookie
      .split('; ')
      .find(row => row.startsWith('staff_session='))
      ?.split('=')[1];
    
    if (staffIdCookie) {
      setStaffId(parseInt(staffIdCookie));
    } else {
      setLocation("/staff/login");
    }
  }, [setLocation]);

  // Fetch activations
  const { data: activations, isLoading: isLoadingActivations } = trpc.admin.activations.useQuery(
    undefined,
    { enabled: !!staffId }
  );

  useEffect(() => {
    if (activations) {
      setRequests(activations);
      setLoading(false);
    }
  }, [activations]);

  const updateActivationMutation = trpc.admin.updateActivation.useMutation({
    onSuccess: () => {
      // Refetch activations
      if (activations) {
        const updatedRequests = activations.map(r => r);
        setRequests(updatedRequests);
      }
    },
    onError: (error) => {
      toast.error("حدث خطأ: " + error.message);
    }
  });

  const handleApprove = async (id: number) => {
    try {
      await updateActivationMutation.mutateAsync({
        id,
        status: 'completed'
      });
      
      // Update local state
      setRequests(requests.map(r => r.id === id ? { ...r, status: "completed" } : r));
      toast.success("تم قبول الطلب");
    } catch (error) {
      console.error('Error approving request:', error);
    }
  };

  const handleReject = async (id: number) => {
    try {
      await updateActivationMutation.mutateAsync({
        id,
        status: 'failed'
      });
      
      // Update local state
      setRequests(requests.map(r => r.id === id ? { ...r, status: "failed" } : r));
      toast.success("تم رفض الطلب");
    } catch (error) {
      console.error('Error rejecting request:', error);
    }
  };

  const logoutMutation = trpc.staffAuth.logout.useMutation();

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      document.cookie = 'staff_session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      setLocation("/staff/login");
      toast.success("تم تسجيل الخروج");
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const pendingCount = requests.filter(r => r.status === "pending").length;
  const approvedCount = requests.filter(r => r.status === "completed").length;
  const rejectedCount = requests.filter(r => r.status === "failed").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-red-500">لوحة الموظف</h1>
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
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-slate-900 border-slate-800 p-6">
            <div className="flex items-center gap-4">
              <Clock className="w-8 h-8 text-yellow-500" />
              <div>
                <p className="text-slate-400 text-sm">الطلبات المعلقة</p>
                <p className="text-2xl font-bold text-white">{pendingCount}</p>
              </div>
            </div>
          </Card>
          <Card className="bg-slate-900 border-slate-800 p-6">
            <div className="flex items-center gap-4">
              <CheckCircle className="w-8 h-8 text-green-500" />
              <div>
                <p className="text-slate-400 text-sm">المقبولة</p>
                <p className="text-2xl font-bold text-white">{approvedCount}</p>
              </div>
            </div>
          </Card>
          <Card className="bg-slate-900 border-slate-800 p-6">
            <div className="flex items-center gap-4">
              <XCircle className="w-8 h-8 text-red-500" />
              <div>
                <p className="text-slate-400 text-sm">المرفوضة</p>
                <p className="text-2xl font-bold text-white">{rejectedCount}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Requests Table */}
        <Card className="bg-slate-900 border-slate-800 p-8">
          <h2 className="text-2xl font-bold text-white mb-6">الطلبات</h2>
          
          {loading || isLoadingActivations ? (
            <p className="text-slate-400">جاري التحميل...</p>
          ) : requests.length === 0 ? (
            <p className="text-slate-400">لا توجد طلبات</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-right py-3 px-4 text-slate-300">اسم المستخدم</th>
                    <th className="text-right py-3 px-4 text-slate-300">Discord ID</th>
                    <th className="text-right py-3 px-4 text-slate-300">النوع</th>
                    <th className="text-right py-3 px-4 text-slate-300">الحالة</th>
                    <th className="text-right py-3 px-4 text-slate-300">الإجراء</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((request) => (
                    <tr key={request.id} className="border-b border-slate-800 hover:bg-slate-800/50">
                      <td className="py-3 px-4 text-white">{request.discordUsername}</td>
                      <td className="py-3 px-4 text-slate-400">{request.discordId}</td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded text-sm ${
                          request.type === "free" 
                            ? "bg-blue-500/20 text-blue-400" 
                            : "bg-purple-500/20 text-purple-400"
                        }`}>
                          {request.type === "free" ? "مجاني" : "مدفوع"}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded text-sm ${
                          request.status === "pending"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : request.status === "completed"
                            ? "bg-green-500/20 text-green-400"
                            : "bg-red-500/20 text-red-400"
                        }`}>
                          {request.status === "pending" ? "معلق" : request.status === "completed" ? "مقبول" : "مرفوض"}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {request.status === "pending" && (
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              className="bg-green-600 hover:bg-green-700"
                              onClick={() => handleApprove(request.id)}
                              disabled={updateActivationMutation.isPending}
                            >
                              {updateActivationMutation.isPending ? "جاري..." : "قبول"}
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleReject(request.id)}
                              disabled={updateActivationMutation.isPending}
                            >
                              {updateActivationMutation.isPending ? "جاري..." : "رفض"}
                            </Button>
                          </div>
                        )}
                        {request.status !== "pending" && (
                          <span className="text-slate-400 text-sm">
                            {request.status === "completed" ? "تم القبول" : "تم الرفض"}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
