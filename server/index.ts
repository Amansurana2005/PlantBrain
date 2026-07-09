import dotenv from 'dotenv';
import app from './app.js';

dotenv.config();

const PORT = process.env.API_PORT || 3001;

app.listen(PORT, () => {
  console.log(`\n====================================`);
  console.log(`  PLANTBRAIN API Server`);
  console.log(`  Running on http://localhost:${PORT}`);
  console.log(`  Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`  Docs: http://localhost:${PORT}/health`);
  console.log(`====================================\n`);
});

export default app;
