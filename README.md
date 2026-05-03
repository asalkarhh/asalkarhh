# Asalkar Healthy Hub

Premium frontend-only ecommerce website for **Asalkar Healthy Hub**, a cold pressed oil brand selling pure oils for healthy family kitchens.

## Tech Stack

- React
- Vite
- TypeScript
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React
- React Context API for cart state
- `localStorage` for cart persistence
- EmailJS for frontend order email notifications
- WhatsApp URL API for order submission

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Project Structure

```text
src/
  components/
    cart/
    layout/
    product/
    ui/
    visuals/
  context/
  data/
  pages/
  routes/
  types/
  utils/
```

## Updating Products

Product content lives in:

```text
src/data/products.ts
```

Each product includes:

- `id`
- `slug`
- `name`
- `marathiName`
- `shortDescription`
- `longDescription`
- `benefits`
- `usage`
- `whyThisOil`
- `sizes`
- `badge`
- `category`

To update prices or sizes, edit the `sizes` array for each product.

## Image-Free Visual System

The website intentionally uses **no real photos or remote stock images**. The premium brand look is created with CSS/SVG illustrations, gradients, icon cards, organic blobs, seed patterns and Framer Motion animations.

Reusable visual components live in:

```text
src/components/visuals/
```

Key components:

- `OilBottleIllustration` - premium glass food oil bottle illustration with product-specific label and color
- `OilDropAnimation` - subtle animated oil drops
- `SeedPatternBackground` - low-opacity seed-inspired background pattern
- `OrganicBlob` - soft organic decorative shapes
- `TrustBadge` - icon + text trust cards
- `KitchenLineArt` and `OilBowlIllustration` - warm kitchen/oil themed line art

If brand-owned photography is added later, prefer real cooking and family kitchen scenes, not stock images or packaging that looks chemical.

Avoid:

- random stock photos
- seeds-only compositions as the main website visual
- chemical-looking bottles
- lab bottles or medicine-style packaging
- plastic industrial cans
- random grocery shelf images
- artificial product packaging that does not feel natural or traditional

## Email + WhatsApp Order Flow

This project has no backend. The cart is stored in the browser using `localStorage`.

On checkout, the customer form collects:

- Full name
- Mobile number
- Full address
- Pincode
- City
- Delivery note
- Payment preference

When the form is submitted, the app:

1. Creates a complete order with customer details, product list, subtotal, delivery, total and order date/time.
2. Sends the order email to:

```text
asalkarhh@gmail.com
```

3. Shows a success message after the email is sent.
4. Redirects the customer to WhatsApp with the full prefilled order message.

If the email service fails or is not configured, the customer still gets a fallback button to continue the order on WhatsApp.

The WhatsApp redirect uses:

```text
https://wa.me/918087818729?text=...
```

The WhatsApp number is configured in:

```text
src/utils/whatsapp.ts
```

The business email and email formatting are configured in:

```text
src/utils/order.ts
src/utils/email.ts
```

### EmailJS Setup

This is a frontend-only project, so email delivery needs a frontend-friendly service. The project is wired for EmailJS using public browser configuration.

Create a local env file from `.env.example`:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```text
Copy-Item .env.example .env.local
```

Then add your real EmailJS values:

```text
VITE_BUSINESS_EMAIL=asalkarhh@gmail.com
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

Important: restart `npm run dev` after changing env values. For production, run `npm run build` again and redeploy because Vite embeds these values into the built files.

The EmailJS template should include these variables:

- `to_email`
- `to_name`
- `business_email`
- `from_name`
- `order_subject`
- `customer_name`
- `customer_mobile`
- `customer_address`
- `customer_city`
- `customer_pincode`
- `delivery_note`
- `payment_preference`
- `product_list`
- `order_items`
- `subtotal`
- `delivery_charge`
- `total_amount`
- `order_date_time`
- `order_message`

Recommended EmailJS recipient:

```text
{{to_email}}
```

Recommended EmailJS template settings:

```text
To Email: {{to_email}}
To Name: {{to_name}}
From Name: Asalkar Website
Subject: {{order_subject}}
```

Minimum EmailJS dashboard configuration:

1. Create/connect an EmailJS email service for the Gmail account that should send notifications.
2. Create an EmailJS template with the variables listed above.
3. Put `{{to_email}}` in the template's "To Email" field, or hard-code `asalkarhh@gmail.com`.
4. Copy the EmailJS Service ID, Template ID, and Public Key into `.env.local`.
5. Restart the dev server, rebuild, and redeploy.

Frontend limitation: EmailJS public IDs are visible in browser builds. This is normal for EmailJS public configuration, but a production store should eventually send order emails from a backend or serverless function.

Automatic WhatsApp messages to the business cannot be sent by a normal frontend `wa.me` link. That requires a backend/API integration such as WhatsApp Cloud API, Twilio, WATI, Make, or Zapier.

## Pages

- Home
- Products
- Product Details
- Cart
- Checkout
- About
- Contact

## Notes

The current product visuals are premium CSS/SVG illustrations. The cart, checkout, EmailJS and WhatsApp flows are independent from the visual system.
