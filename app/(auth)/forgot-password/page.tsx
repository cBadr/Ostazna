import { ForgotForm } from './forgot-form';

export const metadata = { title: 'استعادة كلمة المرور' };

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="text-2xl font-bold text-primary-900 mb-2">استعادة كلمة المرور</h1>
      <p className="text-sm text-neutral-500 mb-6">سنرسل لك رابط إعادة التعيين على بريدك.</p>
      <ForgotForm />
    </>
  );
}
