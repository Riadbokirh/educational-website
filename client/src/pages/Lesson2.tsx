import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, Code, GitBranch, Users } from "lucide-react";

export default function Lesson2() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              العودة إلى الرئيسية
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mt-4">الدرس الثاني: مقدمة إلى البرمجة والتعاون</h1>
          <p className="text-gray-600 mt-2">تعلم أساسيات البرمجة وكيفية التعاون في المشاريع</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Article */}
          <div className="lg:col-span-2">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-2xl">ما هي البرمجة؟</CardTitle>
                <CardDescription>فهم أساسيات كتابة البرامج</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  البرمجة هي عملية كتابة مجموعة من التعليمات (الأوامر) بلغة يفهمها الحاسوب، بهدف إنجاز مهمة معينة. البرنامج هو مجموعة من هذه التعليمات المرتبة بطريقة منطقية.
                </p>
                <p>
                  يمكن تشبيه البرمجة بكتابة وصفة طبخ: تحتاج إلى تحديد المكونات (البيانات)، والخطوات (التعليمات)، والترتيب الصحيح لتحقيق النتيجة المطلوبة.
                </p>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-2xl">لغات البرمجة</CardTitle>
                <CardDescription>أنواع مختلفة من لغات البرمجة</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex gap-4">
                  <Code className="w-8 h-8 text-orange-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Python</h3>
                    <p className="text-gray-700">
                      لغة برمجة سهلة التعلم وقوية جداً. تُستخدم في تطوير الويب، تحليل البيانات، والذكاء الاصطناعي. تتميز بصيغة واضحة وسهلة الفهم.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Code className="w-8 h-8 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">JavaScript</h3>
                    <p className="text-gray-700">
                      لغة البرمجة الأساسية لتطوير تطبيقات الويب. تعمل في المتصفح وتُستخدم أيضاً في الخادم (Node.js). تسمح بإنشاء تطبيقات تفاعلية وديناميكية.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Code className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Java</h3>
                    <p className="text-gray-700">
                      لغة برمجة قوية وموثوقة تُستخدم في تطوير التطبيقات الكبيرة والمؤسسية. تتميز بالأمان والاستقرار والقابلية للتوسع.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Code className="w-8 h-8 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">C++</h3>
                    <p className="text-gray-700">
                      لغة برمجة قوية وسريعة جداً. تُستخدم في تطوير الألعاب والتطبيقات التي تتطلب أداءً عالياً. تعطي المبرمج تحكماً كاملاً على موارد الحاسوب.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-2xl">التعاون في المشاريع البرمجية</CardTitle>
                <CardDescription>كيفية العمل معاً في فريق واحد</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex gap-4">
                  <Users className="w-8 h-8 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">أهمية التعاون</h3>
                    <p className="text-gray-700">
                      في المشاريع الكبيرة، يعمل عدة مبرمجين معاً على نفس المشروع. التعاون الفعال يؤدي إلى كود أفضل وتطوير أسرع وتقليل الأخطاء.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <GitBranch className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">إدارة الإصدارات (Version Control)</h3>
                    <p className="text-gray-700">
                      تُستخدم أنظمة مثل Git و GitHub لتتبع التغييرات في الكود. تسمح بحفظ سجل كامل لجميع التعديلات ومن قام بها ومتى.
                    </p>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h3 className="font-semibold mb-3">خطوات التعاون باستخدام Git و GitHub:</h3>
                  <ol className="space-y-2 text-sm text-gray-700 list-decimal list-inside">
                    <li>إنشاء مستودع (Repository) على GitHub</li>
                    <li>نسخ المستودع إلى جهازك (Clone)</li>
                    <li>إنشاء فرع جديد (Branch) للميزة التي تعمل عليها</li>
                    <li>إجراء التعديلات والالتزام بها (Commit)</li>
                    <li>دفع التعديلات إلى GitHub (Push)</li>
                    <li>إنشاء طلب دمج (Pull Request) لمراجعة الكود</li>
                    <li>دمج التعديلات في الفرع الرئيسي (Merge)</li>
                  </ol>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">أفضل الممارسات في البرمجة</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-semibold mb-2">كتابة كود نظيف</h3>
                  <p>استخدم أسماء واضحة للمتغيرات والدوال، وأضف تعليقات توضيحية، واتبع معايير التنسيق.</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">اختبار الكود</h3>
                  <p>اختبر برنامجك بشكل منتظم للتأكد من أنه يعمل بشكل صحيح في جميع الحالات.</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">التوثيق</h3>
                  <p>وثّق كودك بشكل جيد لتسهيل فهمه من قبل الآخرين والعودة إليه لاحقاً.</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">إعادة الاستخدام</h3>
                  <p>حاول كتابة كود قابل لإعادة الاستخدام بدلاً من تكرار نفس الكود عدة مرات.</p>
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
                  <li><a href="#" className="text-green-600 hover:underline">ما هي البرمجة؟</a></li>
                  <li><a href="#" className="text-green-600 hover:underline">لغات البرمجة</a></li>
                  <li><a href="#" className="text-green-600 hover:underline">التعاون في المشاريع</a></li>
                  <li><a href="#" className="text-green-600 hover:underline">أفضل الممارسات</a></li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-lg">ملخص التعاون</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  هذا الدرس تم إنشاؤه كعملية تعاون باستخدام Git و GitHub، حيث تم العمل على فرع منفصل (collaboration) قبل دمجه مع الفرع الرئيسي.
                </p>
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-lg">العودة</CardTitle>
              </CardHeader>
              <CardContent>
                <Link href="/lesson1">
                  <Button variant="outline" className="w-full">الدرس الأول</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
