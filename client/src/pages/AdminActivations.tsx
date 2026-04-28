import { trpc } from "@/lib/trpc";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, XCircle } from "lucide-react";
import { toast } from "sonner";

export default function AdminActivations() {
  const { data: activations, isLoading, refetch } = trpc.admin.activations.useQuery();
  const updateStatusMutation = trpc.admin.updateActivationStatus.useMutation();

  const handleStatusChange = async (activationId: number, newStatus: "pending" | "approved" | "rejected") => {
    try {
      await updateStatusMutation.mutateAsync({ activationId, status: newStatus });
      toast.success("Activation status updated");
      refetch();
    } catch (error) {
      toast.error("Failed to update activation status");
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case "rejected":
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      pending: "secondary",
      approved: "default",
      rejected: "destructive",
    };
    return <Badge variant={variants[status] || "outline"}>{status}</Badge>;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Free Activations</h1>
          <p className="text-gray-400 mt-2">Manage player free activation requests</p>
        </div>

        <div className="grid gap-4">
          {isLoading ? (
            <div className="text-center text-gray-400">Loading activations...</div>
          ) : activations && activations.length > 0 ? (
            activations.map((activation) => (
              <Card key={activation.id} className="bg-slate-900 border-slate-800">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{activation.characterName}</h3>
                        <p className="text-gray-400 text-sm">Request #{activation.id}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(activation.status)}
                        {getStatusBadge(activation.status)}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-400">Email</span>
                        <p className="text-white font-semibold break-all">{activation.email}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Phone</span>
                        <p className="text-white font-semibold">{activation.phone || "N/A"}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Date</span>
                        <p className="text-white font-semibold">{new Date(activation.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4">
                      <Button
                        size="sm"
                        onClick={() => handleStatusChange(activation.id, "approved")}
                        className="bg-green-600 hover:bg-green-700"
                        disabled={activation.status === "approved"}
                      >
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleStatusChange(activation.id, "pending")}
                        className="bg-yellow-600 hover:bg-yellow-700"
                        disabled={activation.status === "pending"}
                      >
                        Pending
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleStatusChange(activation.id, "rejected")}
                        className="bg-red-600 hover:bg-red-700"
                        disabled={activation.status === "rejected"}
                      >
                        Reject
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center text-gray-400">No activation requests found</div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
