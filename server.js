// server.js (mock mode for Zapper testing)
const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Mock endpoint to "create invoice"
app.post('/create-invoice', (req, res) => {
  const { amountCents } = req.body;

  // Validate input
  if (!amountCents || isNaN(amountCents)) {
    return res.status(400).json({ error: 'Invalid amountCents' });
  }

  // Generate a fake Zapper deeplink
  const fakeLink = `https://www.zapper.com/payWithZapper?qr=FAKECODE123&amount=${amountCents}`;
  console.log(`Generated fake link: ${fakeLink}`);

  // Return the deeplink to the client
  res.json({ deeplink: fakeLink });
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Mock server running on port ${PORT}`);
});
