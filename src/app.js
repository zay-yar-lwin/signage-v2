import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, '..', 'public')));

import usersRoutes from './routes/usersRoutes.js';
import authRoutes from './routes/authRoutes.js';
import signsRoutes from './routes/signsRoutes.js';
//import dashboardRoutes from './routes/dashboardRoutes.js';

//app.use('/api/dashboard', dashboardRoutes);
app.use('/api/signs', signsRoutes);

app.use('/api', authRoutes);

app.use('/api/users', usersRoutes);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});