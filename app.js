const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send("This is a Node.js application");
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening to PORT ${PORT}`);
});
