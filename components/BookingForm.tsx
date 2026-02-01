'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { bookingSchema, type BookingFormData } from '@/lib/bookingSchema';

type Step = 'service' | 'details' | 'contact' | 'review';

const steps: Step[] = ['service', 'details', 'contact', 'review'];

export default function BookingForm() {
  const t = useTranslations('BookingPage');
  const [currentStep, setCurrentStep] = useState<Step>('service');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    mode: 'onBlur',
  });

  const formData = watch();

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    try {
      // Send to Slack webhook
      await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      // TODO: Show success message and redirect
      alert('Booking request submitted successfully!');
    } catch (error) {
      console.error('Error submitting booking:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1]);
    }
  };

  const prevStep = () => {
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  const stepVariants = {
    enter: { opacity: 0, x: 50 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 },
  };

  return (
    <div className="w-full">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: [0.25, 0.1, 0.25, 1] }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl md:text-6xl font-light tracking-tight mb-4">
          {t('title')}
        </h1>
        <p className="text-lg font-light text-white/70">{t('subtitle')}</p>
      </motion.div>

      {/* Progress Indicator */}
      <div className="flex justify-center mb-16 gap-4">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center">
            <div
              className={`h-1 w-16 transition-all duration-500 ${
                steps.indexOf(currentStep) >= index
                  ? 'bg-white'
                  : 'bg-white/20'
              }`}
            />
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
        <AnimatePresence mode="wait">
          {/* Step 1: Service Selection */}
          {currentStep === 'service' && (
            <motion.div
              key="service"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <h2 className="text-3xl font-light tracking-tight mb-8">
                {t('serviceSelection.title')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(['homeCleaning', 'officeCleaning', 'carDetailing', 'tireChange'] as const).map(
                  (service) => (
                    <label
                      key={service}
                      className={`cursor-pointer p-8 border transition-all duration-500 ${
                        formData.service === service
                          ? 'border-white bg-white/5'
                          : 'border-white/20 hover:border-white/40'
                      }`}
                    >
                      <input
                        type="radio"
                        value={service}
                        {...register('service')}
                        className="sr-only"
                      />
                      <span className="text-xl font-light">
                        {t(`serviceSelection.${service}`)}
                      </span>
                    </label>
                  )
                )}
              </div>
              {errors.service && (
                <p className="text-lustra-red text-sm mt-2">{errors.service.message}</p>
              )}
            </motion.div>
          )}

          {/* Step 2: Details */}
          {currentStep === 'details' && (
            <motion.div
              key="details"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-light tracking-tight mb-8">
                {t('details.title')}
              </h2>
              <div>
                <label className="block text-sm font-light mb-2">
                  {t('details.description')}
                </label>
                <textarea
                  {...register('description')}
                  rows={6}
                  placeholder={t('details.descriptionPlaceholder')}
                  className="w-full bg-white/5 border border-white/10 px-6 py-4 text-lg font-light focus:outline-none focus:border-white/30 transition-all duration-500"
                />
                {errors.description && (
                  <p className="text-lustra-red text-sm mt-2">{errors.description.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-light mb-2">
                  {t('details.preferredDate')}
                </label>
                <input
                  type="date"
                  {...register('preferredDate')}
                  className="w-full bg-white/5 border border-white/10 px-6 py-4 text-lg font-light focus:outline-none focus:border-white/30 transition-all duration-500"
                />
              </div>
              <div>
                <label className="block text-sm font-light mb-2">
                  {t('details.location')}
                </label>
                <input
                  type="text"
                  {...register('location')}
                  className="w-full bg-white/5 border border-white/10 px-6 py-4 text-lg font-light focus:outline-none focus:border-white/30 transition-all duration-500"
                />
                {errors.location && (
                  <p className="text-lustra-red text-sm mt-2">{errors.location.message}</p>
                )}
              </div>
            </motion.div>
          )}

          {/* Step 3: Contact */}
          {currentStep === 'contact' && (
            <motion.div
              key="contact"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-light tracking-tight mb-8">
                {t('contact.title')}
              </h2>
              <div>
                <label className="block text-sm font-light mb-2">
                  {t('contact.name')}
                </label>
                <input
                  type="text"
                  {...register('name')}
                  className="w-full bg-white/5 border border-white/10 px-6 py-4 text-lg font-light focus:outline-none focus:border-white/30 transition-all duration-500"
                />
                {errors.name && (
                  <p className="text-lustra-red text-sm mt-2">{errors.name.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-light mb-2">
                  {t('contact.email')}
                </label>
                <input
                  type="email"
                  {...register('email')}
                  className="w-full bg-white/5 border border-white/10 px-6 py-4 text-lg font-light focus:outline-none focus:border-white/30 transition-all duration-500"
                />
                {errors.email && (
                  <p className="text-lustra-red text-sm mt-2">{errors.email.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-light mb-2">
                  {t('contact.phone')}
                </label>
                <input
                  type="tel"
                  {...register('phone')}
                  className="w-full bg-white/5 border border-white/10 px-6 py-4 text-lg font-light focus:outline-none focus:border-white/30 transition-all duration-500"
                />
                {errors.phone && (
                  <p className="text-lustra-red text-sm mt-2">{errors.phone.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-light mb-2">
                  {t('contact.preferredContact')}
                </label>
                <div className="flex gap-6">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      value="email"
                      {...register('preferredContact')}
                      className="w-4 h-4"
                    />
                    <span className="font-light">Email</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      value="phone"
                      {...register('preferredContact')}
                      className="w-4 h-4"
                    />
                    <span className="font-light">Phone</span>
                  </label>
                </div>
                {errors.preferredContact && (
                  <p className="text-lustra-red text-sm mt-2">
                    {errors.preferredContact.message}
                  </p>
                )}
              </div>
            </motion.div>
          )}

          {/* Step 4: Review */}
          {currentStep === 'review' && (
            <motion.div
              key="review"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              className="space-y-8"
            >
              <h2 className="text-3xl font-light tracking-tight mb-8">
                Review Your Request
              </h2>
              <div className="bg-white/5 p-8 space-y-4 border border-white/10">
                <div>
                  <span className="text-white/50 text-sm">Service:</span>
                  <p className="text-lg font-light">
                    {formData.service && t(`serviceSelection.${formData.service}`)}
                  </p>
                </div>
                <div>
                  <span className="text-white/50 text-sm">Description:</span>
                  <p className="text-lg font-light">{formData.description}</p>
                </div>
                <div>
                  <span className="text-white/50 text-sm">Location:</span>
                  <p className="text-lg font-light">{formData.location}</p>
                </div>
                <div>
                  <span className="text-white/50 text-sm">Contact:</span>
                  <p className="text-lg font-light">{formData.name}</p>
                  <p className="text-lg font-light">{formData.email}</p>
                  <p className="text-lg font-light">{formData.phone}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8">
          <button
            type="button"
            onClick={prevStep}
            disabled={currentStep === 'service'}
            className="px-8 py-3 text-lg font-light tracking-tight disabled:opacity-30 disabled:cursor-not-allowed hover:text-white/70 transition-all duration-500"
          >
            {t('navigation.back')}
          </button>

          {currentStep !== 'review' ? (
            <button
              type="button"
              onClick={nextStep}
              className="bg-white text-lustra-black px-12 py-3 text-lg font-light tracking-tight hover:bg-white/90 transition-all duration-500"
            >
              {t('navigation.next')}
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-white text-lustra-black px-12 py-3 text-lg font-light tracking-tight hover:bg-white/90 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Submitting...' : t('navigation.submit')}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
