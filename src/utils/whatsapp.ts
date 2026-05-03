import type { CartItem } from '../types/cart';
import type { CheckoutForm } from '../types/checkout';
import type { OrderSummary } from '../types/order';
import { formatCurrency } from './format';

export const WHATSAPP_NUMBER = '918087818729';
export const INSTAGRAM_URL = 'https://www.instagram.com/asalkarhealthyhub';

export const createWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const buildOrderMessage = (
  form: CheckoutForm,
  items: CartItem[],
  summary: OrderSummary,
  orderDateTime?: string,
) => {
  const orderTimestampLine = orderDateTime
    ? `Order Date & Time: ${orderDateTime}\n`
    : '';
  const orderLines = items
    .map(
      (item, index) =>
        `${index + 1}. ${item.name} - ${item.size.label} - Qty ${item.quantity} - ${formatCurrency(
          item.size.price * item.quantity,
        )}`,
    )
    .join('\n');

  return `New Order - Asalkar Healthy Hub

Customer Details:
${orderTimestampLine}Name: ${form.fullName}
Mobile: ${form.mobile}
Address: ${form.address}
City: ${form.city}
Pincode: ${form.pincode}
Delivery Note: ${form.deliveryNote || 'None'}
Payment Preference: ${form.paymentPreference}

Order Details:
${orderLines}

Subtotal: ${formatCurrency(summary.subtotal)}
Delivery: ${summary.delivery === 0 ? 'Free' : formatCurrency(summary.delivery)}
Total: ${formatCurrency(summary.total)}`;
};
