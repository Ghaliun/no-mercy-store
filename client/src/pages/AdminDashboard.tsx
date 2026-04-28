import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { TrendingUp, CheckCircle, AlertCircle } from "lucide-react";

export default function AdminDashboard() {
  const { user } = useAuth();
  const { data: activations = [] } = trpc.admin.activations.useQuery();

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">لا توجد صلاحيات كافية</p>
      </div>
    );
  }

  const stats = {
    total: activations.length,
    completed: activations.filter(a => a.status === 'completed').length,
    pending: activations.filter(a => a.status === 'pending').length,
    free: activations.filter(a => a.type === 'free').length,
    premium: activations.filter(a => a.type === 'premium').length,
  };

  const StatCard = ({ icon: Icon, title, value, color }: any) => (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-300">{title}</CardTitle>
        <Icon className={`h-4 w-4 ${color}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-white">{value}</div>
      </CardContent>
    </Card>
  );

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white">لوحة التحكم</h1>
          <p className="text-gray-400 mt-2">مرحباً {user.name || user.email}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={TrendingUp}
            title="إجمالي التفعيلات"
            value={stats.total}
            color="text-blue-500"
          />
          <StatCard
            icon={CheckCircle}
            title="مكتملة"
            value={stats.completed}
            color="text-green-500"
          />
          <StatCard
            icon={AlertCircle}
            title="قيد الانتظار"
            value={stats.pending}
            color="text-yellow-500"
          />
          <StatCard
            icon={TrendingUp}
            title="التفعيلات الفورية"
            value={stats.premium}
            color="text-red-500"
          />
        </div>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">آخر التفعيلات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-2 px-4 text-gray-400">اسم المستخدم</th>
                    <th className="text-left py-2 px-4 text-gray-400">Discord ID</th>
                    <th className="text-left py-2 px-4 text-gray-400">النوع</th>
                    <th className="text-left py-2 px-4 text-gray-400">الحالة</th>
                  </tr>
                </thead>
                <tbody>
                  {activations.slice(0, 10).map((activation) => (
                    <tr key={activation.id} className="border-b border-slate-700/50 hover:bg-slate-700/20">
                      <td className="py-2 px-4 text-gray-300">{activation.discordUsername}</td>
                      <td className="py-2 px-4 text-gray-300 text-xs">{activation.discordId}</td>
                      <td className="py-2 px-4">
                        <span className={activation.type === 'free' ? 'text-green-500' : 'text-red-500'}>
                          {activation.type === 'free' ? 'مجاني' : 'فوري'}
                        </span>
                      </td>
                      <td className="py-2 px-4">
                        <span className={
                          activation.status === 'completed' ? 'text-green-500' :
                          activation.status === 'pending' ? 'text-yellow-500' :
                          'text-red-500'
                        }>
                          {activation.status === 'completed' ? '✓ مكتمل' :
                           activation.status === 'pending' ? '⏳ قيد الانتظار' :
                           '✗ فشل'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
