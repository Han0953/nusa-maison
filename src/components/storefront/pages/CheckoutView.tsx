'use client';

import { CaretDown } from '@phosphor-icons/react';
import { clsx } from 'clsx';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { AppImage } from '@/components/adapters/AppImage';
import { AppLink } from '@/components/adapters/AppLink';
import { useAppRouter } from '@/components/adapters/navigation';
import { Button } from '@/components/ui/Button';
import { EmptyState, ErrorBanner, PriceTag } from '@/components/ui/Feedback';
import { SelectField, TextAreaField, TextField } from '@/components/ui/FormFields';
import {
  DURATIONS,
  EASE_OUT_EDITORIAL,
  ERROR_SHAKE_KEYFRAMES,
  pageEnterVariants,
} from '@/lib/motion';
import { computeOrderPricing, enrichCartLines } from '@/lib/repository';
import { placeOrderAction, setGiftPackagingAction, useDemoStore } from '@/lib/store';
import type { DeliveryTier, PaymentMethod } from '@/lib/types';
import { checkoutSchema } from '@/lib/validation';
import { usePreferences } from '@/providers/AppProviders';

export function CheckoutView() {
  const router = useAppRouter();
  const { currency, locale, pick, t } = usePreferences();
  const { state, hydrated } = useDemoStore();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('Indonesia');
  const [deliveryTier, setDeliveryTier] = useState<DeliveryTier>('standard_insured');
  const [giftNote, setGiftNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('qris_va_simulation');
  const [promoOpen, setPromoOpen] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | undefined>(undefined);
  const [promoMessage, setPromoMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [errorShakeTick, setErrorShakeTick] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [summaryOpenMobile, setSummaryOpenMobile] = useState(false);

  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const reducedMotion = Boolean(useReducedMotion());

  const lines = useMemo(() => enrichCartLines(state), [state]);
  const pricing = useMemo(
    () =>
      computeOrderPricing({
        lines,
        state,
        currency,
        promoCode: appliedPromoCode,
        deliveryTier,
      }),
    [lines, state, currency, appliedPromoCode, deliveryTier]
  );

  const handleApplyPromo = () => {
    const trimmed = promoInput.trim().toUpperCase();
    if (!trimmed) {
      setAppliedPromoCode(undefined);
      setPromoMessage(t('promoErrorUnknown'));
      return;
    }

    const preview = computeOrderPricing({
      lines,
      state,
      currency,
      promoCode: trimmed,
      deliveryTier,
    });

    if (preview.promoResult.valid && preview.promoResult.promo) {
      setAppliedPromoCode(preview.promoResult.promo.code);
      setPromoMessage(null);
    } else if (preview.promoResult.errorReason === 'below_minimum') {
      setAppliedPromoCode(undefined);
      setPromoMessage(t('promoErrorMinimum'));
    } else {
      setAppliedPromoCode(undefined);
      setPromoMessage(t('promoErrorUnknown'));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const parsed = checkoutSchema.safeParse({
      fullName,
      email,
      phone,
      addressLine,
      city,
      postalCode,
      country,
      deliveryTier,
      giftPackaging: state.giftPackaging,
      giftNote: giftNote || undefined,
      paymentMethod,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setErrorShakeTick((n) => n + 1);
      window.setTimeout(() => errorSummaryRef.current?.focus(), 20);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    window.setTimeout(() => {
      const order = placeOrderAction({
        currency,
        customer: {
          fullName: parsed.data.fullName,
          email: parsed.data.email,
          phone: parsed.data.phone,
          addressLine: parsed.data.addressLine,
          city: parsed.data.city,
          postalCode: parsed.data.postalCode,
          country: parsed.data.country,
        },
        deliveryTier: parsed.data.deliveryTier,
        giftPackaging: parsed.data.giftPackaging,
        giftNote: parsed.data.giftNote,
        paymentMethod: parsed.data.paymentMethod,
        promoCode: appliedPromoCode,
      });

      if (!order) {
        setSubmitting(false);
        return;
      }

      router.push(`/orders/${order.orderNumber}`);
    }, 650);
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 py-12">
        <div className="h-64 bg-surface animate-pulse" />
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10 py-16 flex flex-col gap-6">
        <EmptyState title={t('checkoutTitle')} body={t('emptyBagText')} />
        <div>
          <AppLink
            href="/collections"
            className="inline-flex items-center justify-center min-h-11 px-6 py-3 bg-ink text-canvas rounded-[2px] text-sm font-medium"
          >
            {t('backToCollections')}
          </AppLink>
        </div>
      </div>
    );
  }

  const orderSummaryBody = (
    <div className="flex flex-col gap-5">
      <ul className="divide-y divide-line border-b border-line">
        {lines.map((entry) => (
          <li key={entry.variant.sku} className="py-3.5 flex items-center gap-3.5">
            <AppImage
              src={entry.thumbnail.src}
              alt={pick(entry.thumbnail.alt)}
              width={entry.thumbnail.width}
              height={entry.thumbnail.height}
              className="w-14 h-auto object-cover bg-surface shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="font-serif text-sm text-ink truncate">{pick(entry.product.name)}</p>
              <p className="text-xs text-ink-muted">
                {pick(entry.colorway.label)} · {entry.variant.size} × {entry.line.quantity}
              </p>
            </div>
            <PriceTag amount={entry.lineTotal} className="text-xs font-medium text-ink shrink-0" />
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-2.5 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-ink-muted">{t('subtotalLabel')}</span>
          <PriceTag amount={pricing.subtotal} className="text-ink" />
        </div>
        {pricing.discount.idr > 0 && (
          <div className="flex items-center justify-between text-ok">
            <span>{t('discountLabel')}</span>
            <span>
              -<PriceTag amount={pricing.discount} />
            </span>
          </div>
        )}
        <div className="flex items-center justify-between">
          <span className="text-ink-muted">{t('shippingLabel')}</span>
          {pricing.shippingCost.idr === 0 ? (
            <span className="text-ok text-xs font-medium">{t('shippingFree')}</span>
          ) : (
            <PriceTag amount={pricing.shippingCost} className="text-ink" />
          )}
        </div>
        <div className="border-t border-line pt-3 flex items-center justify-between font-medium text-base">
          <span>{t('totalLabel')}</span>
          <PriceTag amount={pricing.total} className="text-ink font-medium" />
        </div>
      </div>
    </div>
  );

  const errorCount = Object.keys(fieldErrors).length;

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-10 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Mobile Collapsible Order Summary */}
        <div className="lg:hidden border border-line bg-surface/60">
          <button
            type="button"
            aria-expanded={summaryOpenMobile}
            onClick={() => setSummaryOpenMobile((v) => !v)}
            className="w-full px-4 py-3.5 min-h-11 flex items-center justify-between text-sm font-medium text-ink"
          >
            <span className="inline-flex items-center gap-2">
              <span>{locale === 'en' ? 'Order Summary' : 'Ringkasan Pesanan'}</span>
              <CaretDown
                size={15}
                weight="light"
                aria-hidden="true"
                className={clsx('transition-transform', summaryOpenMobile && 'rotate-180')}
              />
            </span>
            <PriceTag amount={pricing.total} className="font-medium text-ink" />
          </button>
          <AnimatePresence initial={false}>
            {summaryOpenMobile && (
              <motion.div
                initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                animate={reducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={{ duration: DURATIONS.accordion, ease: EASE_OUT_EDITORIAL }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 border-t border-line">{orderSummaryBody}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Left: Focused Checkout Form */}
        <motion.form
          variants={pageEnterVariants(reducedMotion)}
          initial="initial"
          animate="animate"
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 flex flex-col gap-10"
        >
          <div className="flex flex-col gap-3 border-b border-line pb-6">
            <h1 className="t-display text-ink">{t('checkoutTitle')}</h1>
            <p className="text-xs text-ink-muted bg-surface border border-line px-4 py-3 leading-relaxed">
              {t('checkoutDemoNotice')}
            </p>
          </div>

          {errorCount > 0 && (
            <motion.div
              key={errorShakeTick}
              ref={errorSummaryRef}
              tabIndex={-1}
              animate={reducedMotion ? undefined : { x: ERROR_SHAKE_KEYFRAMES }}
              transition={{ duration: 0.32 }}
              className="outline-none"
            >
              <ErrorBanner
                message={
                  locale === 'en'
                    ? `Please review ${errorCount} highlighted form field(s) below.`
                    : `Periksa kembali ${errorCount} kolom formulir yang ditandai di bawah.`
                }
              />
            </motion.div>
          )}

          {/* Step 1: Contact & Address */}
          <section className="flex flex-col gap-5">
            <h2 className="t-title text-ink">{t('checkoutStepContact')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField
                label={t('fullNameLabel')}
                placeholder={t('fullNamePlaceholder')}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                error={fieldErrors.fullName}
                required
                className="sm:col-span-2"
              />
              <TextField
                label={t('emailLabel')}
                type="email"
                placeholder={t('emailPlaceholder')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={fieldErrors.email}
                required
              />
              <TextField
                label={t('phoneLabel')}
                type="tel"
                placeholder={t('phonePlaceholder')}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                error={fieldErrors.phone}
                required
              />
              <TextField
                label={t('addressLabel')}
                placeholder={t('addressPlaceholder')}
                value={addressLine}
                onChange={(e) => setAddressLine(e.target.value)}
                error={fieldErrors.addressLine}
                required
                className="sm:col-span-2"
              />
              <TextField
                label={t('cityLabel')}
                placeholder={t('cityPlaceholder')}
                value={city}
                onChange={(e) => setCity(e.target.value)}
                error={fieldErrors.city}
                required
              />
              <TextField
                label={t('postalCodeLabel')}
                placeholder={t('postalCodePlaceholder')}
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                error={fieldErrors.postalCode}
                required
              />
              <SelectField
                label={t('countryLabel')}
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                error={fieldErrors.country}
                className="sm:col-span-2"
              >
                <option value="Indonesia">Indonesia</option>
                <option value="Singapore">Singapore</option>
                <option value="Malaysia">Malaysia</option>
                <option value="Japan">Japan</option>
                <option value="United States">United States</option>
              </SelectField>
            </div>
          </section>

          {/* Step 2: Delivery & Gift Packaging */}
          <section className="flex flex-col gap-5 border-t border-line pt-8">
            <h2 className="t-title text-ink">{t('checkoutStepDelivery')}</h2>

            <div className="flex flex-col gap-3">
              {(
                [
                  {
                    value: 'standard_insured',
                    title: t('deliveryStandardTitle'),
                    desc: t('deliveryStandardDesc'),
                    rate: pricing.qualifiesFreeShipping ? null : state.settings.standardRate,
                  },
                  {
                    value: 'express_white_glove',
                    title: t('deliveryExpressTitle'),
                    desc: t('deliveryExpressDesc'),
                    rate: state.settings.expressRate,
                  },
                ] as const
              ).map((opt) => {
                const selected = deliveryTier === opt.value;
                return (
                  <label
                    key={opt.value}
                    className={clsx(
                      'flex items-start justify-between gap-4 p-4 border rounded-[2px] transition-colors',
                      selected ? 'border-accent bg-surface/60' : 'border-line hover:border-control'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="deliveryTier"
                        checked={selected}
                        onChange={() => setDeliveryTier(opt.value)}
                        className="mt-1 accent-[var(--accent)]"
                      />
                      <div>
                        <p className="text-sm font-medium text-ink">{opt.title}</p>
                        <p className="text-xs text-ink-muted mt-0.5">{opt.desc}</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium shrink-0">
                      {opt.rate === null ? (
                        <span className="text-ok">{t('shippingFree')}</span>
                      ) : (
                        <PriceTag amount={opt.rate} />
                      )}
                    </span>
                  </label>
                );
              })}
            </div>

            <label className="flex items-start gap-3 pt-2">
              <input
                type="checkbox"
                checked={state.giftPackaging}
                onChange={(e) => setGiftPackagingAction(e.target.checked)}
                className="mt-1 accent-[var(--accent)]"
              />
              <span className="text-sm text-ink">{t('giftPackagingOption')}</span>
            </label>

            <AnimatePresence initial={false}>
              {state.giftPackaging && (
                <motion.div
                  initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: DURATIONS.accordion, ease: EASE_OUT_EDITORIAL }}
                  className="overflow-hidden"
                >
                  <TextAreaField
                    label={t('giftNoteLabel')}
                    placeholder={t('giftNotePlaceholder')}
                    value={giftNote}
                    maxLength={160}
                    hint={`${giftNote.length} / 160`}
                    error={fieldErrors.giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* Step 3: Promo Code & Payment Simulation */}
          <section className="flex flex-col gap-5 border-t border-line pt-8">
            <h2 className="t-title text-ink">{t('checkoutStepPayment')}</h2>

            {/* Promo Code Toggle */}
            <div className="border border-line p-4 flex flex-col gap-3">
              <button
                type="button"
                aria-expanded={promoOpen}
                onClick={() => setPromoOpen((v) => !v)}
                className="flex items-center justify-between w-full text-left text-xs font-medium text-ink min-h-9"
              >
                <span>
                  {locale === 'en' ? 'Apply Promo Code' : 'Gunakan Kode Promo'}
                </span>
                <CaretDown
                  size={14}
                  weight="light"
                  aria-hidden="true"
                  className={clsx('transition-transform', promoOpen && 'rotate-180')}
                />
              </button>

              <AnimatePresence initial={false}>
                {promoOpen && (
                  <motion.div
                    initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    animate={reducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                    exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: DURATIONS.accordion, ease: EASE_OUT_EDITORIAL }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col gap-2 pt-1">
                      <div className="flex items-stretch gap-2">
                        <label htmlFor="promo-code-input" className="sr-only">
                          Promo code
                        </label>
                        <input
                          id="promo-code-input"
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                          placeholder={t('promoPlaceholder')}
                          className="flex-1 min-h-11 px-3.5 bg-canvas border border-control rounded-[2px] text-sm uppercase"
                        />
                        <Button variant="secondary" onClick={handleApplyPromo}>
                          {t('promoApply')}
                        </Button>
                      </div>
                      {appliedPromoCode && (
                        <p className="text-xs text-ok">
                          {t('promoAppliedLabel')} {appliedPromoCode}
                        </p>
                      )}
                      {promoMessage && (
                        <p role="alert" className="text-xs text-danger">
                          {promoMessage}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Simulated Payment Method */}
            <div className="flex flex-col gap-3">
              {(
                [
                  { value: 'qris_va_simulation', label: t('paymentQrisLabel') },
                  { value: 'card_simulation', label: t('paymentCardLabel') },
                  { value: 'concierge_whatsapp', label: t('paymentConciergeLabel') },
                ] as const
              ).map((method) => {
                const selected = paymentMethod === method.value;
                return (
                  <label
                    key={method.value}
                    className={clsx(
                      'flex items-center gap-3 p-4 border rounded-[2px] transition-colors',
                      selected ? 'border-accent bg-surface/60' : 'border-line hover:border-control'
                    )}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={selected}
                      onChange={() => setPaymentMethod(method.value)}
                      className="accent-[var(--accent)]"
                    />
                    <span className="text-sm text-ink">{method.label}</span>
                  </label>
                );
              })}
            </div>

            <div className="pt-2">
              <Button type="submit" variant="primary" fullWidth loading={submitting}>
                {submitting ? t('ctaProcessingOrder') : t('ctaPlaceOrder')}
              </Button>
            </div>
          </section>
        </motion.form>

        {/* Right: Desktop Sticky Summary */}
        <motion.aside
          initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATIONS.reveal, delay: reducedMotion ? 0 : 0.1, ease: EASE_OUT_EDITORIAL }}
          className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24 border border-line bg-surface/40 p-6"
        >
          <h2 className="t-title text-ink mb-4 pb-3 border-b border-line">
            {locale === 'en' ? 'Order Summary' : 'Ringkasan Pesanan'}
          </h2>
          {orderSummaryBody}
        </motion.aside>
      </div>
    </div>
  );
}
