const express = require('express');
const app = express();

// Middleware to parse JSON body
app.use(express.json());

// POST API
app.post('/getData', (req, res) => {
  console.log('Received Data:', req.body);
  res.send('Data received successfully!');
});

// Start server on port 5000
app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});
