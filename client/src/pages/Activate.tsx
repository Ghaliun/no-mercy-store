import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocation } from "wouter";
import { useState } from "react";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";

export default function Activate() {
  const { user, loading } = useAuth();
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    characterName: "",
    email: "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const createActivationMutation = trpc.activation.create.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please sign in first");
      return;
    }

    setIsSubmitting(true);
    try {
      await createActivationMutation.mutateAsync({
        characterName: formData.characterName,
        email: formData.email,
        phone: formData.phone,
      });
      toast.success("Activation request submitted! We'll review it shortly.");
      setFormData({ characterName: "", email: "", phone: "" });
      setTimeout(() => setLocation("/"), 2000);
    } catch (error) {
      toast.error("Failed to submit activation request");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white text-center">Sign In Required</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-400 text-center">
              You need to sign in to request a free activation for No Mercy Town.
            </p>
            <Button
              onClick={() => (window.location.href = getLoginUrl())}
              className="w-full bg-red-600 hover:bg-red-700"
            >
              Sign In
            </Button>
            <Button
              onClick={() => setLocation("/")}
              className="w-full bg-slate-700 hover:bg-slate-600"
            >
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="bg-slate-900/80 backdrop-blur border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-red-600">No Mercy Town</h1>
          <Button
            onClick={() => setLocation("/")}
            className="bg-slate-700 hover:bg-slate-600"
          >
            Back
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold">Free Activation</h1>
            <p className="text-xl text-gray-300">
              Get started with No Mercy Town for free! Fill out the form below to request your activation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              { number: "1", title: "Fill Form", desc: "Enter your character details" },
              { number: "2", title: "Submit", desc: "Send your activation request" },
              { number: "3", title: "Approved", desc: "Start playing immediately" },
            ].map((step, i) => (
              <div key={i} className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 text-center">
                <div className="text-3xl font-bold text-red-600 mb-2">{step.number}</div>
                <h3 className="font-semibold mb-1">{step.title}</h3>
                <p className="text-sm text-gray-400">{step.desc}</p>
              </div>
            ))}
          </div>

          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Activation Form</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Character Name *
                  </label>
                  <input
                    type="text"
                    value={formData.characterName}
                    onChange={(e) => setFormData({ ...formData, characterName: e.target.value })}
                    placeholder="Enter your in-game character name"
                    className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-600"
                  />
                </div>

                <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                  <p className="text-sm text-gray-400">
                    By submitting this form, you agree to our Terms of Service and Privacy Policy. Your activation request will be reviewed by our team within 24 hours.
                  </p>
                </div>

                <div className="flex gap-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting || createActivationMutation.isPending}
                    className="flex-1 bg-red-600 hover:bg-red-700"
                  >
                    {isSubmitting || createActivationMutation.isPending ? "Submitting..." : "Submit Activation Request"}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setLocation("/")}
                    className="flex-1 bg-slate-700 hover:bg-slate-600"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-red-500 mb-2">How long does activation take?</h4>
                <p className="text-gray-400 text-sm">
                  Most activations are processed within 24 hours. You'll receive an email confirmation once approved.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-red-500 mb-2">Is there a cost?</h4>
                <p className="text-gray-400 text-sm">
                  No! Free activation is completely free. You can start playing immediately after approval.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-red-500 mb-2">Can I change my character name later?</h4>
                <p className="text-gray-400 text-sm">
                  Yes, you can request a name change from your account settings after activation.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
