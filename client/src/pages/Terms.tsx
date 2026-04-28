import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function Terms() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Navigation */}
      <nav className="bg-slate-900/80 backdrop-blur border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button
            onClick={() => setLocation("/")}
            variant="outline"
            className="mb-0"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            العودة للرئيسية
          </Button>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8">القوانين والشروط</h1>

        <div className="space-y-8 text-gray-300">
          {/* Section 1 */}
          <div>
            <h2 className="text-2xl font-bold text-red-600 mb-4">ما هو التفعيل؟</h2>
            <p className="mb-4">
              التفعيل هو خدمة تمنحك الوصول إلى سيرفر <span className="text-red-600 font-bold">No Mercy Town</span> على Discord مع رتبة خاصة تعكس مستوى عضويتك.
            </p>
            <p>
              نحن نقدم نوعين من التفعيل:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-2 ml-4">
              <li><span className="text-green-500 font-semibold">التفعيل المجاني:</span> احصل على رتبة Visitor فوراً دون أي تكلفة</li>
              <li><span className="text-red-500 font-semibold">التفعيل الفوري (Premium):</span> احصل على رتبة مميزة وأولويات خاصة مقابل $5</li>
            </ul>
          </div>

          {/* Section 2 */}
          <div className="border-t border-slate-700 pt-8">
            <h2 className="text-2xl font-bold text-red-600 mb-4">لماذا التفعيل؟</h2>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-red-500 font-bold">✓</span>
                <span><strong>الوصول الفوري:</strong> ادخل السيرفر وابدأ اللعب مباشرة</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-500 font-bold">✓</span>
                <span><strong>رتبة مميزة:</strong> تميز نفسك عن باقي الأعضاء</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-500 font-bold">✓</span>
                <span><strong>دعم الخادم:</strong> ساعدنا في تطوير السيرفر</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-500 font-bold">✓</span>
                <span><strong>مجتمع نشط:</strong> انضم إلى آلاف اللاعبين</span>
              </li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="border-t border-slate-700 pt-8">
            <h2 className="text-2xl font-bold text-red-600 mb-4">⚠️ شروط مهمة</h2>
            <div className="bg-red-900/20 border border-red-600/30 rounded-lg p-6 space-y-4">
              <div>
                <h3 className="text-xl font-bold text-red-500 mb-2">المنتج غير قابل للاسترجاع</h3>
                <p>
                  التفعيل هو خدمة رقمية فورية. بمجرد تفعيل حسابك، <strong>لا يمكن استرجاع المبلغ</strong> تحت أي ظرف من الظروف.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-red-500 mb-2">عدم التحويل</h3>
                <p>
                  التفعيل شخصي ولا يمكن تحويله إلى حساب آخر. كل حساب Discord يحتاج تفعيل منفصل.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-red-500 mb-2">الحظر والإزالة</h3>
                <p>
                  إذا تم حظرك من السيرفر لأسباب تتعلق بالسلوك السيء، فإن التفعيل لن يُسترجع.
                </p>
              </div>
            </div>
          </div>

          {/* Section 4 */}
          <div className="border-t border-slate-700 pt-8">
            <h2 className="text-2xl font-bold text-red-600 mb-4">قواعد السلوك</h2>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-yellow-500 font-bold">1.</span>
                <span>احترم جميع أعضاء السيرفر والموظفين</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-500 font-bold">2.</span>
                <span>لا تستخدم لغة مسيئة أو تحرشية</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-500 font-bold">3.</span>
                <span>لا تنشر محتوى غير مناسب أو إساءة</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-500 font-bold">4.</span>
                <span>لا تحاول اختراق أو إساءة استخدام الخادم</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-500 font-bold">5.</span>
                <span>اتبع تعليمات الموظفين والمسؤولين</span>
              </li>
            </ul>
          </div>

          {/* Section 5 */}
          <div className="border-t border-slate-700 pt-8">
            <h2 className="text-2xl font-bold text-red-600 mb-4">الدعم والمساعدة</h2>
            <p className="mb-4">
              إذا واجهت أي مشاكل في التفعيل أو كان لديك أسئلة، يمكنك:
            </p>
            <ul className="space-y-2 ml-4">
              <li>• التواصل مع فريق الدعم عبر Discord</li>
              <li>• فتح تذكرة دعم من خلال الموقع</li>
              <li>• الاتصال بنا عبر البريد الإلكتروني</li>
            </ul>
          </div>

          {/* Section 6 */}
          <div className="border-t border-slate-700 pt-8">
            <h2 className="text-2xl font-bold text-red-600 mb-4">الموافقة</h2>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <p className="mb-4">
                بالضغط على زر التفعيل، أنت توافق على جميع الشروط والقوانين المذكورة أعلاه.
              </p>
              <p className="text-sm text-gray-400">
                آخر تحديث: 28 أبريل 2026
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Button
            onClick={() => setLocation("/")}
            className="bg-red-600 hover:bg-red-700 text-lg px-8 py-6"
          >
            أوافق وأعود للتفعيل
          </Button>
        </div>
      </div>
    </div>
  );
}
