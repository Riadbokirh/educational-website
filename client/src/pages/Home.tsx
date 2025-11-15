import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Code2, Users, Zap } from "lucide-react";
import { Link } from "wouter";
import { APP_LOGO, APP_TITLE } from "@/const";

export default function Home() {
  const { user, loading, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">{APP_TITLE}</h1>
          </div>
          <div className="flex items-center gap-4">
            {isAuthenticated && user ? (
              <>
                <span className="text-sm text-gray-600">مرحباً، {user.name}</span>
                <Button variant="outline" size="sm" onClick={logout}>
                  تسجيل الخروج
                </Button>
              </>
            ) : loading ? (
              <div className="text-sm text-gray-600">جاري التحميل...</div>
            ) : (
              <Button size="sm" variant="default">
                تسجيل الدخول
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">موقع تعليمي عن الحوسبة</h2>
          <p className="text-xl text-gray-600 mb-8">
            تعلم أساسيات الحوسبة والبرمجة من خلال دروس تفاعلية وسهلة الفهم
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/lesson1">
              <Button size="lg" className="gap-2">
                <BookOpen className="w-5 h-5" />
                ابدأ التعلم
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16 border-t">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">لماذا هذا الموقع؟</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <Zap className="w-8 h-8 text-yellow-500 mb-2" />
                <CardTitle>سهل الفهم</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">شرح واضح ومباشر لمفاهيم الحوسبة الأساسية</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Code2 className="w-8 h-8 text-blue-500 mb-2" />
                <CardTitle>عملي</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">أمثلة عملية وتطبيقات حقيقية لكل مفهوم</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="w-8 h-8 text-green-500 mb-2" />
                <CardTitle>تعاوني</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">تم بناؤه باستخدام أفضل ممارسات التعاون</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <BookOpen className="w-8 h-8 text-purple-500 mb-2" />
                <CardTitle>شامل</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">يغطي جميع جوانب الحوسبة والبرمجة</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Lessons Section */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">الدروس المتاحة</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link href="/lesson1">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow h-full">
              <CardHeader>
                <CardTitle className="text-2xl">الدرس الأول</CardTitle>
                <CardDescription>مقدمة إلى الحوسبة</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  تعرف على أساسيات الحوسبة ومكونات الحاسوب الرئيسية. سنغطي المعالج والذاكرة ولوحة الأم وأنواع الحوسبة المختلفة.
                </p>
                <div className="flex items-center text-blue-600 font-semibold">
                  ابدأ الآن
                  <span className="ml-2">←</span>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/lesson2">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow h-full">
              <CardHeader>
                <CardTitle className="text-2xl">الدرس الثاني</CardTitle>
                <CardDescription>مقدمة إلى البرمجة والتعاون</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  تعلم أساسيات البرمجة ولغات البرمجة المختلفة. اكتشف كيفية التعاون في المشاريع باستخدام Git و GitHub.
                </p>
                <div className="flex items-center text-green-600 font-semibold">
                  ابدأ الآن
                  <span className="ml-2">←</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-lg font-semibold mb-4">عن الموقع</h4>
              <p className="text-gray-400">
                موقع تعليمي شامل يهدف إلى تعليم أساسيات الحوسبة والبرمجة للمبتدئين.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">الدروس</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/lesson1"><span className="hover:text-white">الدرس الأول</span></Link></li>
                <li><Link href="/lesson2"><span className="hover:text-white">الدرس الثاني</span></Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">المعلومات</h4>
              <ul className="space-y-2 text-gray-400">
                <li><span className="hover:text-white cursor-pointer">الاتصال بنا</span></li>
                <li><span className="hover:text-white cursor-pointer">سياسة الخصوصية</span></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 موقع تعليمي عن الحوسبة. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
