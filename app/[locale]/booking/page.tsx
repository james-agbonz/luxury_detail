import BookingForm from '@/components/BookingForm';
import LanguageToggle from '@/components/LanguageToggle';
import { useTranslations } from 'next-intl';

export default function BookingPage() {
  return (
    <main className="min-h-screen py-32 px-4">
      <LanguageToggle />
      <div className="max-w-4xl mx-auto">
        <BookingForm />
      </div>
    </main>
  );
}
