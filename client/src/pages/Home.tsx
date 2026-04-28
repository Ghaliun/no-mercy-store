import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Sword, Crown, Shield, Zap, Users, Gift } from "lucide-react";

export default function Home() {
  const { user, loading } = useAuth();
  const [, setLocation] = useLocation();
  const { data: products } = trpc.products.list.useQuery();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Navigation */}
      <nav className="bg-slate-900/80 backdrop-blur border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-red-600">No Mercy Town</h1>
          <div className="flex gap-4">
            {user ? (
              <>
                <span className="text-gray-400">{user.name || user.email}</span>
                {user.role === "admin" && (
                  <Button
                    onClick={() => setLocation("/admin/dashboard")}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    Admin Panel
                  </Button>
                )}
              </>
            ) : (
              <Button
                onClick={() => (window.location.href = getLoginUrl())}
                className="bg-red-600 hover:bg-red-700"
              >
                Sign In
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-6">
          <div className="inline-block">
            <div className="text-6xl font-black bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
              No Mercy Town
            </div>
          </div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Experience the ultimate gaming server with exclusive products and services. Join thousands of players in the most competitive and rewarding community.
          </p>
          <div className="flex gap-4 justify-center">
            <Button
              onClick={() => setLocation("/activate")}
              size="lg"
              className="bg-red-600 hover:bg-red-700"
            >
              <Gift className="mr-2 h-5 w-5" />
              Free Activation
            </Button>
            <Button
              size="lg"
              className="bg-slate-700 hover:bg-slate-600"
              onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
            >
              Explore Products
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-900/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose No Mercy Town?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Sword, title: "Competitive Gameplay", desc: "Face the toughest challenges and prove your skills" },
              { icon: Crown, title: "Exclusive Ranks", desc: "Unlock special ranks and exclusive benefits" },
              { icon: Shield, title: "Safe & Secure", desc: "Protected accounts with advanced security measures" },
              { icon: Zap, title: "Fast Updates", desc: "Regular content updates and new features" },
              { icon: Users, title: "Active Community", desc: "Join thousands of passionate players" },
              { icon: Gift, title: "Free Rewards", desc: "Get free activation and daily rewards" },
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={i} className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-red-600 transition">
                  <Icon className="h-8 w-8 text-red-600 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Our Products & Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products && products.length > 0 ? (
            products.map((product) => (
              <div key={product.id} className="bg-slate-800/50 rounded-lg border border-slate-700 overflow-hidden hover:border-red-600 transition">
                {product.image && (
                  <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                )}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold">{product.name}</h3>
                    <span className="text-red-500 font-bold">${(product.price / 100).toFixed(2)}</span>
                  </div>
                  <p className="text-gray-400 text-sm mb-2">{product.description}</p>
                  <p className="text-xs text-gray-500 mb-4">Category: {product.category}</p>
                  <Button className="w-full bg-red-600 hover:bg-red-700">
                    View Details
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center text-gray-400">
              No products available yet. Check back soon!
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Join?</h2>
          <p className="text-lg mb-8 text-red-100">
            Get your free activation today and start your No Mercy Town adventure!
          </p>
          <Button
            onClick={() => setLocation("/activate")}
            size="lg"
            className="bg-white text-red-600 hover:bg-gray-100"
          >
            Activate Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
          <p>&copy; 2026 No Mercy Town. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
