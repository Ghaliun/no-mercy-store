import { trpc } from "@/lib/trpc";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Package, ShoppingCart, Users } from "lucide-react";

export default function AdminDashboard() {
  const { data: stats, isLoading } = trpc.admin.stats.useQuery();

  const StatCard = ({ icon: Icon, title, value, color }: any) => (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-300">{title}</CardTitle>
        <Icon className={`h-4 w-4 ${color}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-white">
          {isLoading ? "..." : value}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400 mt-2">Welcome to No Mercy Town Admin Panel</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={ShoppingCart}
            title="Total Orders"
            value={stats?.totalOrders || 0}
            color="text-blue-500"
          />
          <StatCard
            icon={Package}
            title="Completed Orders"
            value={stats?.completedOrders || 0}
            color="text-green-500"
          />
          <StatCard
            icon={BarChart3}
            title="Total Revenue"
            value={`$${((stats?.totalRevenue || 0) / 100).toFixed(2)}`}
            color="text-yellow-500"
          />
          <StatCard
            icon={Users}
            title="Total Users"
            value={stats?.totalUsers || 0}
            color="text-red-500"
          />
        </div>

        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white">Quick Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-gray-300">
              <div className="flex justify-between">
                <span>Pending Orders:</span>
                <span className="text-yellow-500 font-semibold">
                  {(stats?.totalOrders || 0) - (stats?.completedOrders || 0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Completion Rate:</span>
                <span className="text-green-500 font-semibold">
                  {stats?.totalOrders ? ((stats.completedOrders / stats.totalOrders) * 100).toFixed(1) : 0}%
                </span>
              </div>
              <div className="flex justify-between">
                <span>Average Order Value:</span>
                <span className="text-blue-500 font-semibold">
                  ${stats?.totalOrders ? ((stats.totalRevenue / stats.totalOrders) / 100).toFixed(2) : 0}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
