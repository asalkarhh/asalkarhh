import emailjs from '@emailjs/browser';
import type { CartItem } from '../types/cart';
import type { CheckoutForm } from '../types/checkout';
import type { OrderSummary } from '../types/order';
import { formatCurrency } from './format';
import {
  BUSINESS_EMAIL,
  buildOrderEmailText,
  formatOrderItemsForEmail,
} from './order';

type SendOrderEmailInput = {
  form: CheckoutForm;
  items: CartItem[];
  summary: OrderSummary;
  orderDateTime: string;
};

const getEmailJsConfig = () => ({
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined,
});

export const isEmailJsConfigured = () => {
  const { publicKey, serviceId, templateId } = getEmailJsConfig();
  return Boolean(publicKey && serviceId && templateId);
};

export const sendOrderEmail = async ({
  form,
  items,
  orderDateTime,
  summary,
}: SendOrderEmailInput) => {
  const { publicKey, serviceId, templateId } = getEmailJsConfig();

  if (!publicKey || !serviceId || !templateId) {
    throw new Error('EmailJS is not configured. WhatsApp fallback is available.');
  }

  const orderItems = formatOrderItemsForEmail(items);
  const orderMessage = buildOrderEmailText(
    form,
    items,
    summary,
    orderDateTime,
  );

  /*
   * Frontend email limitation:
   * EmailJS sends from the browser with public identifiers. This is acceptable
   * for lightweight order notifications, but production stores should send
   * order emails through a backend or serverless function so validation,
   * abuse prevention, secrets, and audit logs stay server-side.
   */
  return emailjs.send(
    serviceId,
    templateId,
    {
      to_email: BUSINESS_EMAIL,
      business_email: BUSINESS_EMAIL,
      customer_name: form.fullName,
      customer_mobile: form.mobile,
      customer_address: form.address,
      customer_city: form.city,
      customer_pincode: form.pincode,
      delivery_note: form.deliveryNote || 'None',
      payment_preference: form.paymentPreference,
      product_list: orderItems,
      order_items: orderItems,
      subtotal: formatCurrency(summary.subtotal),
      delivery_charge:
        summary.delivery === 0 ? 'Free' : formatCurrency(summary.delivery),
      total_amount: formatCurrency(summary.total),
      order_date_time: orderDateTime,
      order_message: orderMessage,
    },
    { publicKey },
  );
};
