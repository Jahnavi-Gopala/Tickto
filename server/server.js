import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './configs/db.js';
import { clerkMiddleware} from '@clerk/express'
import { serve } from 'inngest/express';
import { functions, inngest } from './inngest/index.js';

const app = express();
const PORT = process.env.PORT || 3000;

await connectDB();

// Middleware is working
app.use(cors());
app.use(express.json());
app.use(clerkMiddleware())

app.get('/', (req, res) => {
  res.send('Welcome to the Theatre home Server!');
});

app.use('/api/inngest',serve({client:inngest, functions}));

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});