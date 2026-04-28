import { trpc } from "@/lib/trpc";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";

export default function AdminRanks() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    userId: 0,
    rankName: "",
    reason: "",
  });
  const assignRankMutation = trpc.admin.assignRank.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await assignRankMutation.mutateAsync({
        userId: formData.userId,
        rankName: formData.rankName,
        reason: formData.reason,
      });
      toast.success("Rank assigned successfully");
      setFormData({ userId: 0, rankName: "", reason: "" });
      setShowForm(false);
    } catch (error) {
      toast.error("Failed to assign rank");
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white">Player Ranks</h1>
            <p className="text-gray-400 mt-2">Assign and manage player ranks in No Mercy Town</p>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-red-600 hover:bg-red-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Assign Rank
          </Button>
        </div>

        {showForm && (
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Assign New Rank</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm text-gray-300">Player User ID</label>
                  <input
                    type="number"
                    value={formData.userId}
                    onChange={(e) => setFormData({ ...formData, userId: parseInt(e.target.value) })}
                    className="w-full mt-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded text-white"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-300">Rank Name</label>
                  <input
                    type="text"
                    value={formData.rankName}
                    onChange={(e) => setFormData({ ...formData, rankName: e.target.value })}
                    placeholder="e.g., VIP, Moderator, Premium"
                    className="w-full mt-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded text-white"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-300">Reason (Optional)</label>
                  <textarea
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    placeholder="Why is this rank being assigned?"
                    className="w-full mt-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded text-white"
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit" className="bg-red-600 hover:bg-red-700">
                    Assign Rank
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="bg-slate-700 hover:bg-slate-600"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white">Available Ranks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {["VIP", "Premium", "Moderator", "Helper", "Supporter", "Legend", "Elite", "Founder"].map((rank) => (
                <div key={rank} className="bg-slate-800 p-4 rounded text-center">
                  <p className="text-red-500 font-semibold">{rank}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white">Rank Management Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>• Use consistent rank names across the server</li>
              <li>• Document the reason for each rank assignment</li>
              <li>• Review and update ranks regularly</li>
              <li>• Consider creating a rank hierarchy</li>
              <li>• Communicate rank changes to players</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
