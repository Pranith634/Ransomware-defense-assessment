const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

// Manually parse .env.local
const envPath = path.join(process.cwd(), '.env.local');
let MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI && fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const lines = envContent.split('\n');
  for (const line of lines) {
    const [key, value] = line.split('=');
    if (key && key.trim() === 'MONGODB_URI') {
      MONGODB_URI = value.trim().replace(/^["']|["']$/g, ''); // Remove quotes if present
      break;
    }
  }
}

if (!MONGODB_URI) {
  console.error("Error: MONGODB_URI is not defined in .env.local or environment");
  process.exit(1);
}

console.log("Attempting to connect to MongoDB...");
console.log("URI (masked):", MONGODB_URI.split('@').pop());

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log("Successfully connected to MongoDB!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
