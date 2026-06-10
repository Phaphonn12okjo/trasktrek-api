import express from 'express';
import morgan from 'morgan';
import helmet from 'helmet';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import todosRoutes from './routes/todos.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tasktrek';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const connectToDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB connected successfully!');
  } catch (error) {
    console.error('MongoDB Connection failed!', error);
  }
};

app.use(express.json());
app.use(morgan('dev'));
app.use(helmet());

app.use(express.urlencoded({ extended: true }));
app.use('/image', express.static(path.join(__dirname, 'public')));
app.use('/prefix', express.static(path.join(__dirname, 'asset')));

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/todos', todosRoutes);

const startServer = () => {
  app.listen(PORT, () => {
    console.log(`Server has been start on http://localhost:${PORT}`);
  });
};

const isMainModule = process.argv[1] && path.resolve(process.argv[1]) === __filename;

if (isMainModule) {
  connectToDatabase();
  startServer();
}

export { app, connectToDatabase, startServer };
export default app;
