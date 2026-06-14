const express = require('express');
const cors = require('cors');
require('dotenv').config();

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { MercadoPagoConfig, Preference } = require('mercadopago');

const app = express();
app.use(cors());
app.use(express.json());

// Initialize MercadoPago
const client = new MercadoPagoConfig({ accessToken: process.env.MP_ACCESS_TOKEN || 'TEST-YOUR-TOKEN' });

app.post('/api/create-stripe-checkout', async (req, res) => {
  try {
    const { items } = req.body;
    
    // Convert cart items to Stripe line items
    const lineItems = items.map(item => ({
      price_data: {
        currency: 'cop',
        product_data: {
          name: item.name,
          description: item.description,
        },
        unit_amount: item.price * 100, // Stripe expects cents, but COP is zero-decimal. Wait, Stripe might expect it directly as integer or * 100 depending on the country. For COP, Stripe usually expects the exact amount since it's zero-decimal.
      },
      quantity: 1,
    }));

    // Override unit_amount logic for zero-decimal currencies like COP
    lineItems.forEach(li => li.price_data.unit_amount = li.price_data.unit_amount / 100);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.CLIENT_URL || 'http://localhost:5173'}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL || 'http://localhost:5173'}/clases`,
    });

    res.json({ id: session.id, url: session.url });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/create-mercadopago-preference', async (req, res) => {
  try {
    const { items } = req.body;

    const preference = new Preference(client);
    const body = {
      items: items.map(item => ({
        id: item.id,
        title: item.name,
        quantity: 1,
        unit_price: Number(item.price),
        currency_id: 'COP'
      })),
      back_urls: {
        success: `${process.env.CLIENT_URL || 'http://localhost:5173'}/success`,
        failure: `${process.env.CLIENT_URL || 'http://localhost:5173'}/clases`,
        pending: `${process.env.CLIENT_URL || 'http://localhost:5173'}/clases`
      },
      auto_return: 'approved'
    };

    const result = await preference.create({ body });
    res.json({ id: result.id, init_point: result.init_point });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Tienda Backend running on port ${PORT}`);
});
