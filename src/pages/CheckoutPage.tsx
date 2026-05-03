import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  LoaderCircle,
  MailCheck,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { OrderSummary } from '../components/cart/OrderSummary';
import { Button } from '../components/ui/Button';
import { OilBottleIllustration } from '../components/visuals/OilBottleIllustration';
import { SeedPatternBackground } from '../components/visuals/SeedPatternBackground';
import { useCart } from '../context/CartContext';
import type { CheckoutForm } from '../types/checkout';
import { EmailJsConfigurationError, sendOrderEmail } from '../utils/email';
import { getOrderDateTime } from '../utils/order';
import { buildOrderMessage, createWhatsAppUrl } from '../utils/whatsapp';

const initialForm: CheckoutForm = {
  fullName: '',
  mobile: '',
  address: '',
  pincode: '',
  city: '',
  deliveryNote: '',
  paymentPreference: 'Cash on Delivery',
};

type FormErrors = Partial<Record<keyof CheckoutForm, string>>;
type SubmitStatus = 'idle' | 'sending' | 'success' | 'email-failed';

const inputClass =
  'focus-ring mt-2 h-12 w-full rounded-full border border-forest/15 bg-white px-4 text-sm font-medium text-forest placeholder:text-forest/40';
const textareaClass =
  'focus-ring mt-2 min-h-28 w-full rounded-[1.25rem] border border-forest/15 bg-white px-4 py-3 text-sm font-medium text-forest placeholder:text-forest/40';

const validateForm = (form: CheckoutForm) => {
  const errors: FormErrors = {};
  const mobileDigits = form.mobile.replace(/\D/g, '');

  if (form.fullName.trim().length < 3) {
    errors.fullName = 'Please enter your full name.';
  }
  if (mobileDigits.length !== 10) {
    errors.mobile = 'Please enter a valid 10 digit mobile number.';
  }
  if (form.address.trim().length < 10) {
    errors.address = 'Please enter your complete address.';
  }
  if (!/^\d{6}$/.test(form.pincode.trim())) {
    errors.pincode = 'Pincode should be 6 digits.';
  }
  if (form.city.trim().length < 2) {
    errors.city = 'Please enter your city.';
  }

  return errors;
};

export function CheckoutPage() {
  const { delivery, items, subtotal, total } = useCart();
  const [form, setForm] = useState<CheckoutForm>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [fallbackWhatsAppUrl, setFallbackWhatsAppUrl] = useState('');

  const summary = useMemo(
    () => ({
      subtotal,
      delivery,
      total,
    }),
    [delivery, subtotal, total],
  );

  const updateField = (field: keyof CheckoutForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitStatus('idle');
    setStatusMessage('');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateForm(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0 || items.length === 0) {
      return;
    }

    const orderDateTime = getOrderDateTime();
    const message = buildOrderMessage(form, items, summary, orderDateTime);
    const whatsappUrl = createWhatsAppUrl(message);

    setSubmitStatus('sending');
    setStatusMessage('Sending order email to Asalkar Healthy Hub...');
    setFallbackWhatsAppUrl(whatsappUrl);

    try {
      await sendOrderEmail({
        form,
        items,
        orderDateTime,
        summary,
      });

      setSubmitStatus('success');
      setStatusMessage(
        'Order email sent successfully. Redirecting you to WhatsApp...',
      );

      /*
       * WhatsApp limitation:
       * A wa.me URL can only open the customer's WhatsApp with a prefilled
       * message. Fully automatic WhatsApp notifications to the business need a
       * backend/API provider such as WhatsApp Cloud API, Twilio, WATI, Make, or
       * Zapier.
       */
      window.setTimeout(() => {
        window.location.href = whatsappUrl;
      }, 1400);
    } catch (error) {
      console.error('Order email failed:', error);
      setSubmitStatus('email-failed');
      setStatusMessage(
        error instanceof EmailJsConfigurationError
          ? 'Email service is not configured yet. You can still place the order on WhatsApp.'
          : 'Email could not be sent. You can still place the order on WhatsApp.',
      );
    }
  };

  if (items.length === 0) {
    return (
      <section className="page-shell py-16">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-forest/10 bg-white p-8 text-center shadow-soft">
          <SeedPatternBackground className="opacity-[0.08]" />
          <OilBottleIllustration
            animate={false}
            className="relative mx-auto"
            name="Cold Pressed Oil"
            size="mini"
          />
          <h1 className="font-display text-4xl font-bold text-forest">
            Add products before checkout
          </h1>
          <p className="mt-3 text-forest/70">
            Your WhatsApp order needs at least one oil in the cart.
          </p>
          <Link
            className="mt-6 inline-flex rounded-full bg-forest px-5 py-3 text-sm font-bold text-cream"
            to="/products"
          >
            Shop products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-shell py-12 sm:py-16">
      <Link
        className="focus-ring inline-flex items-center gap-2 rounded-md text-sm font-bold text-forest/70 hover:text-forest"
        to="/cart"
      >
        <ArrowLeft size={16} />
        Back to cart
      </Link>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
        <form
          className="relative isolate overflow-hidden rounded-[2rem] border border-forest/10 bg-beige p-5 shadow-soft sm:p-7"
          onSubmit={handleSubmit}
        >
          <SeedPatternBackground className="opacity-[0.05]" />
          <div className="relative">
          <p className="text-xs font-bold uppercase text-gold">Checkout</p>
          <h1 className="mt-2 font-display text-4xl font-bold text-forest">
            Delivery details
          </h1>
          <p className="mt-3 leading-7 text-forest/70">
            Fill your details once. We will email the order to Asalkar Healthy
            Hub, then open WhatsApp with the full order for confirmation.
          </p>

          <div className="mt-7 grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="text-sm font-bold text-forest">Full name</span>
              <input
                className={inputClass}
                onChange={(event) => updateField('fullName', event.target.value)}
                placeholder="Your full name"
                value={form.fullName}
              />
              {errors.fullName ? (
                <p className="mt-2 text-xs font-semibold text-red-700">
                  {errors.fullName}
                </p>
              ) : null}
            </label>

            <label className="block">
              <span className="text-sm font-bold text-forest">
                Mobile number
              </span>
              <input
                className={inputClass}
                inputMode="numeric"
                onChange={(event) => updateField('mobile', event.target.value)}
                placeholder="10 digit mobile number"
                value={form.mobile}
              />
              {errors.mobile ? (
                <p className="mt-2 text-xs font-semibold text-red-700">
                  {errors.mobile}
                </p>
              ) : null}
            </label>

            <label className="block md:col-span-2">
              <span className="text-sm font-bold text-forest">Full address</span>
              <textarea
                className={textareaClass}
                onChange={(event) => updateField('address', event.target.value)}
                placeholder="House number, street, landmark, area"
                value={form.address}
              />
              {errors.address ? (
                <p className="mt-2 text-xs font-semibold text-red-700">
                  {errors.address}
                </p>
              ) : null}
            </label>

            <label className="block">
              <span className="text-sm font-bold text-forest">Pincode</span>
              <input
                className={inputClass}
                inputMode="numeric"
                onChange={(event) => updateField('pincode', event.target.value)}
                placeholder="416 XXX"
                value={form.pincode}
              />
              {errors.pincode ? (
                <p className="mt-2 text-xs font-semibold text-red-700">
                  {errors.pincode}
                </p>
              ) : null}
            </label>

            <label className="block">
              <span className="text-sm font-bold text-forest">City</span>
              <input
                className={inputClass}
                onChange={(event) => updateField('city', event.target.value)}
                placeholder="Vita"
                value={form.city}
              />
              {errors.city ? (
                <p className="mt-2 text-xs font-semibold text-red-700">
                  {errors.city}
                </p>
              ) : null}
            </label>

            <label className="block md:col-span-2">
              <span className="text-sm font-bold text-forest">
                Delivery note
              </span>
              <textarea
                className={textareaClass}
                onChange={(event) =>
                  updateField('deliveryNote', event.target.value)
                }
                placeholder="Optional instructions for delivery"
                value={form.deliveryNote}
              />
            </label>
          </div>

          <fieldset className="mt-6">
            <legend className="text-sm font-bold text-forest">
              Payment preference
            </legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {(['Cash on Delivery', 'UPI after confirmation'] as const).map(
                (option) => (
                  <label
                    className="flex cursor-pointer items-center gap-3 rounded-3xl border border-forest/10 bg-white p-4 text-sm font-semibold text-forest"
                    key={option}
                  >
                    <input
                      checked={form.paymentPreference === option}
                      className="accent-forest"
                      name="paymentPreference"
                      onChange={() => updateField('paymentPreference', option)}
                      type="radio"
                    />
                    {option}
                  </label>
                ),
              )}
            </div>
          </fieldset>

          <div className="mt-7 rounded-3xl bg-white p-4 text-sm text-forest/72">
            <div className="flex gap-3">
              <ShieldCheck className="mt-0.5 shrink-0 text-gold" size={18} />
              <p>
                Submitting sends an email notification first. You can still
                review the WhatsApp message before sending it.
              </p>
            </div>
          </div>

          {statusMessage ? (
            <div
              aria-live="polite"
              className={`mt-5 rounded-3xl border p-4 text-sm font-semibold ${
                submitStatus === 'success'
                  ? 'border-green-700/20 bg-green-50 text-green-800'
                  : submitStatus === 'email-failed'
                    ? 'border-amber-700/20 bg-amber-50 text-amber-900'
                    : 'border-forest/10 bg-white text-forest/72'
              }`}
            >
              <div className="flex gap-3">
                {submitStatus === 'success' ? (
                  <MailCheck className="mt-0.5 shrink-0" size={18} />
                ) : submitStatus === 'email-failed' ? (
                  <AlertTriangle className="mt-0.5 shrink-0" size={18} />
                ) : (
                  <LoaderCircle className="mt-0.5 shrink-0 animate-spin" size={18} />
                )}
                <div>
                  <p>{statusMessage}</p>
                  {submitStatus === 'email-failed' && fallbackWhatsAppUrl ? (
                    <a
                      className="mt-3 inline-flex rounded-full bg-forest px-4 py-2 text-xs font-bold text-cream"
                      href={fallbackWhatsAppUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Continue on WhatsApp
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}

          <Button
            className="mt-6 rounded-full"
            disabled={submitStatus === 'sending' || submitStatus === 'success'}
            full
            type="submit"
          >
            {submitStatus === 'sending' ? (
              <LoaderCircle className="animate-spin" size={18} />
            ) : (
              <MessageCircle size={18} />
            )}
            {submitStatus === 'sending'
              ? 'Sending Order...'
              : 'Email Order & Continue to WhatsApp'}
          </Button>
          </div>
        </form>

        <OrderSummary />
      </div>
    </section>
  );
}
