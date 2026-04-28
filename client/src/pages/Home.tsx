import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Sword, Crown, Shield, Zap, Users, Gift } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Home() {
  const { user, loading } = useAuth();
  const [, setLocation] = useLocation();
  const { data: products } = trpc.products.list.useQuery();
  const { t, isArabic } = useTranslation();

  return (
    <div className={`min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white ${isArabic ? 'rtl' : 'ltr'}`}>
      {/* Navigation */}
      <nav className="bg-slate-900/80 backdrop-blur border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-red-600">No Mercy Town</h1>
          <div className="flex gap-4 items-center">
            <LanguageSwitcher />
            {user ? (
              <>
                <span className="text-gray-400">{user.name || user.email}</span>
                {user.role === "admin" && (
                  <Button
                    onClick={() => setLocation("/admin/dashboard")}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    {t('nav.admin')}
                  </Button>
                )}
              </>
            ) : (
              <Button
                onClick={() => (window.location.href = getLoginUrl())}
                className="bg-red-600 hover:bg-red-700"
              >
                {t('nav.signIn')}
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
          <p className="text-2xl text-gray-300 max-w-2xl mx-auto">
            {t('home.subtitle')}
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            {t('home.description')}
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Button
              onClick={() => setLocation("/activate")}
              className="bg-red-600 hover:bg-red-700 text-lg px-8 py-6"
            >
              <Gift className="w-5 h-5 mr-2" />
              {t('nav.activation')}
            </Button>
            <Button
              variant="outline"
              className="border-slate-600 hover:bg-slate-800 text-lg px-8 py-6"
            >
              {t('home.exploreProducts')}
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">{t('home.whyChoose')}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Sword, title: t('home.competitiveGameplay'), desc: t('home.features.gameplay') },
            { icon: Crown, title: t('home.exclusiveRanks'), desc: t('home.features.ranks') },
            { icon: Shield, title: t('home.safeSecure'), desc: t('home.features.security') },
          ].map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div key={i} className="bg-slate-800/50 p-8 rounded-lg border border-slate-700 hover:border-red-600/50 transition">
                <Icon className="w-12 h-12 text-red-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Products Section */}
      {products && products.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-4xl font-bold text-center mb-12">{t('nav.products')}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {products.slice(0, 6).map((product) => (
              <div key={product.id} className="bg-slate-800/50 rounded-lg border border-slate-700 overflow-hidden hover:border-red-600/50 transition">
                {product.image && (
                  <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                )}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-gray-400 mb-4">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-red-600">{product.price} ر.س</span>
                    <Button className="bg-red-600 hover:bg-red-700">
                      {t('common.add')}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Stats Section */}
      <section className="bg-slate-800/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { icon: Users, label: t('admin.stats.totalUsers'), value: '10K+' },
              { icon: Zap, label: 'Active Servers', value: '24/7' },
              { icon: Gift, label: 'Exclusive Rewards', value: '100+' },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i}>
                  <Icon className="w-12 h-12 text-red-600 mx-auto mb-4" />
                  <p className="text-gray-400 mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
          <p>&copy; 2026 No Mercy Town. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
