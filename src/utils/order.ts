import type { CartItem } from '../types/cart';
import type { CheckoutForm } from '../types/checkout';
import type { OrderSummary } from '../types/order';
import { formatCurrency } from './format';

const configuredBusinessEmail = (
  import.meta.env.VITE_BUSINESS_EMAIL as string | undefined
)?.trim();

export const BUSINESS_EMAIL = configuredBusinessEmail || 'asalkarhh@gmail.com';

export const getOrderDateTime = () =>
  `${new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(new Date())} IST`;

export const formatOrderItemsForEmail = (items: CartItem[]) =>
  items
    .map(
      (item, index) =>
        `${index + 1}. ${item.name} (${item.marathiName}) | Size: ${
          item.size.label
        } | Qty: ${item.quantity} | Unit Price: ${formatCurrency(
          item.size.price,
        )} | Line Total: ${formatCurrency(item.size.price * item.quantity)}`,
    )
    .join('\n');

export const buildOrderEmailText = (
  form: CheckoutForm,
  items: CartItem[],
  summary: OrderSummary,
  orderDateTime: string,
) => `New Order - Asalkar Healthy Hub

Order Date & Time:
${orderDateTime}

Customer Details:
Name: ${form.fullName}
Mobile: ${form.mobile}
Address: ${form.address}
City: ${form.city}
Pincode: ${form.pincode}
Delivery Note: ${form.deliveryNote || 'None'}
Payment Preference: ${form.paymentPreference}

Order Details:
${formatOrderItemsForEmail(items)}

Subtotal: ${formatCurrency(summary.subtotal)}
Delivery Charge: ${summary.delivery === 0 ? 'Free' : formatCurrency(summary.delivery)}
Total Amount: ${formatCurrency(summary.total)}
`;
