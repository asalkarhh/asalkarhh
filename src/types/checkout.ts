export type PaymentPreference = 'Cash on Delivery' | 'UPI after confirmation';

export type CheckoutForm = {
  fullName: string;
  mobile: string;
  address: string;
  pincode: string;
  city: string;
  deliveryNote: string;
  paymentPreference: PaymentPreference;
};
