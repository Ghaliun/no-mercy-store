import { trpc } from "@/lib/trpc";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, XCircle } from "lucide-react";
import { toast } from "sonner";

export default function AdminOrders() {
  const { data: orders, isLoading, refetch } = trpc.admin.orders.useQuery();
  const updateStatusMutation = trpc.admin.updateOrderStatus.useMutation();

  const handleStatusChange = async (orderId: number, newStatus: "pending" | "completed" | "cancelled") => {
    try {
      await updateStatusMutation.mutateAsync({ orderId, status: newStatus });
      toast.success("Order status updated");
      refetch();
    } catch (error) {
      toast.error("Failed to update order status");
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case "cancelled":
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      pending: "secondary",
      completed: "default",
      cancelled: "destructive",
    };
    return <Badge variant={variants[status] || "outline"}>{status}</Badge>;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Orders</h1>
          <p className="text-gray-400 mt-2">Manage and track all player orders</p>
        </div>

        <div className="grid gap-4">
          {isLoading ? (
            <div className="text-center text-gray-400">Loading orders...</div>
          ) : orders && orders.length > 0 ? (
            orders.map((order) => (
              <Card key={order.id} className="bg-slate-900 border-slate-800">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold text-white">Order #{order.id}</h3>
                        <p className="text-gray-400 text-sm">User ID: {order.userId}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(order.status)}
                        {getStatusBadge(order.status)}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-400">Product ID</span>
                        <p className="text-white font-semibold">{order.productId}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Quantity</span>
                        <p className="text-white font-semibold">{order.quantity}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Total Price</span>
                        <p className="text-green-500 font-semibold">${(order.totalPrice / 100).toFixed(2)}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Date</span>
                        <p className="text-white font-semibold">{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>

                    {order.notes && (
                      <div>
                        <span className="text-gray-400 text-sm">Notes</span>
                        <p className="text-gray-300 text-sm mt-1">{order.notes}</p>
                      </div>
                    )}

                    <div className="flex gap-2 pt-4">
                      <Button
                        size="sm"
                        onClick={() => handleStatusChange(order.id, "completed")}
                        className="bg-green-600 hover:bg-green-700"
                        disabled={order.status === "completed"}
                      >
                        Complete
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleStatusChange(order.id, "pending")}
                        className="bg-yellow-600 hover:bg-yellow-700"
                        disabled={order.status === "pending"}
                      >
                        Pending
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleStatusChange(order.id, "cancelled")}
                        className="bg-red-600 hover:bg-red-700"
                        disabled={order.status === "cancelled"}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center text-gray-400">No orders found</div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
