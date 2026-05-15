import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Facebook, Youtube, Instagram, Twitter } from 'lucide-react';

export async function MarketingFooter() {
  const t = await getTranslations('brand');
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-20 border-t border-primary-100 bg-gradient-to-b from-white to-primary-50/40">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 md:grid-cols-5 text-sm">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-10 h-10 rounded-xl [background-image:var(--gradient-aurora)] grid place-items-center text-white font-bold shadow-glow">أ</div>
            <span className="text-lg font-semibold text-primary-900">{t('name')}</span>
          </div>
          <p className="text-primary-700/80 leading-relaxed max-w-sm">
            منصة متكاملة للمدرس المصري لإدارة أعماله بشكل احترافي عصري — من الطلاب والجدول إلى المالية والموقع الشخصي.
          </p>
          <div className="mt-5 flex items-center gap-3">
            {[Facebook, Youtube, Instagram, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full bg-white border border-primary-100 grid place-items-center text-primary-600 hover:text-violet-600 hover:border-violet-200 transition" aria-label="social">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-primary-900 mb-3">المنصة</h4>
          <ul className="space-y-2 text-primary-700">
            <li><Link href="/" className="hover:text-violet-600 transition">الرئيسية</Link></li>
            <li><Link href="/pricing" className="hover:text-violet-600 transition">الأسعار</Link></li>
            <li><Link href="/#features" className="hover:text-violet-600 transition">المزايا</Link></li>
            <li><Link href="/#faq" className="hover:text-violet-600 transition">الأسئلة الشائعة</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-primary-900 mb-3">قانوني</h4>
          <ul className="space-y-2 text-primary-700">
            <li><Link href="/privacy" className="hover:text-violet-600 transition">سياسة الخصوصية</Link></li>
            <li><Link href="/terms" className="hover:text-violet-600 transition">شروط الاستخدام</Link></li>
            <li><Link href="/refund-policy" className="hover:text-violet-600 transition">سياسة الاسترجاع</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-primary-900 mb-3">تواصل</h4>
          <ul className="space-y-2 text-primary-700">
            <li>support@{t('domain')}</li>
            <li className="text-primary-500 text-xs">دعم خلال 24 ساعة</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-100 py-5 text-center text-xs text-primary-500">
        © {year} {t('name')}. كل الحقوق محفوظة. مصنوع بحب 🇪🇬
      </div>
    </footer>
  );
}
