const express = require('express');
const cors = require('cors');
const app = express();
const pendientesRoutes = require('./routes/pendientes');
const port = process.env.PORT || 3001;





app.use(cors());
app.use(express.json());
app.use('/pendientes', pendientesRoutes);

app.listen(3001, () => {
  console.log('Servidor corriendo en http://localhost:3001');
});

app.listen(port, () => {
  console.log(`Servidor corriendo en puerto ${port}`);
});