import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, Code2, Cpu, Database } from "lucide-react";

export default function Lesson1() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              العودة إلى الرئيسية
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mt-4">الدرس الأول: مقدمة إلى الحوسبة</h1>
          <p className="text-gray-600 mt-2">تعلم الأساسيات الأولى للحوسبة والبرمجة</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Article */}
          <div className="lg:col-span-2">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-2xl">ما هي الحوسبة؟</CardTitle>
                <CardDescription>الفهم الأساسي لمفهوم الحوسبة</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  الحوسبة هي عملية استخدام أجهزة الحاسوب لمعالجة البيانات وتنفيذ العمليات الحسابية والمنطقية. تشمل الحوسبة جميع جوانب استخدام الحاسوب، من العتاد (Hardware) إلى البرامج (Software).
                </p>
                <p>
                  في العصر الحديث، أصبحت الحوسبة جزءاً لا يتجزأ من حياتنا اليومية. نستخدمها في الهواتف الذكية، أجهزة الكمبيوتر، الخوادم، والأجهزة الذكية الأخرى.
                </p>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-2xl">مكونات الحاسوب الأساسية</CardTitle>
                <CardDescription>العناصر الرئيسية التي تشكل أي حاسوب</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex gap-4">
                  <Cpu className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">المعالج (CPU)</h3>
                    <p className="text-gray-700">
                      يعتبر المعالج بمثابة دماغ الحاسوب. يقوم بتنفيذ جميع التعليمات والعمليات الحسابية والمنطقية. كلما كانت سرعة المعالج أعلى، كانت قدرته على معالجة المهام أسرع.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Database className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">الذاكرة (Memory)</h3>
                    <p className="text-gray-700">
                      تنقسم الذاكرة إلى نوعين: الذاكرة العشوائية (RAM) التي تُمسح عند إطفاء الجهاز، والذاكرة الدائمة (Storage) مثل القرص الصلب التي تحتفظ بالبيانات بشكل دائم.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Code2 className="w-8 h-8 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">لوحة الأم (Motherboard)</h3>
                    <p className="text-gray-700">
                      هي الدارة الرئيسية التي تربط جميع مكونات الحاسوب ببعضها البعض. تسمح بالاتصال والتواصل بين المعالج والذاكرة والأجهزة الطرفية الأخرى.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-2xl">أنواع الحوسبة</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-semibold mb-2">الحوسبة الشخصية</h3>
                  <p>أجهزة الكمبيوتر المكتبية والمحمولة التي يستخدمها الأفراد في منازلهم أو مكاتبهم.</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">الحوسبة السحابية</h3>
                  <p>توفير الخدمات والموارد الحاسوبية عبر الإنترنت، مثل Google Drive و Microsoft OneDrive.</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">الحوسبة المتنقلة</h3>
                  <p>استخدام الأجهزة المحمولة مثل الهواتف الذكية والأجهزة اللوحية.</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">الحوسبة الكمية</h3>
                  <p>نوع متقدم من الحوسبة يستخدم مبادئ ميكانيكا الكم لحل المشاكل المعقدة.</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>محتويات الدرس</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li><a href="#" className="text-blue-600 hover:underline">ما هي الحوسبة؟</a></li>
                  <li><a href="#" className="text-blue-600 hover:underline">مكونات الحاسوب</a></li>
                  <li><a href="#" className="text-blue-600 hover:underline">أنواع الحوسبة</a></li>
                  <li><a href="#" className="text-blue-600 hover:underline">تطبيقات الحوسبة</a></li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-lg">الخطوة التالية</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  بعد فهمك لأساسيات الحوسبة، انتقل إلى الدرس الثاني لتعلم مقدمة إلى البرمجة.
                </p>
                <Link href="/lesson2">
                  <Button className="w-full">الدرس الثاني</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
