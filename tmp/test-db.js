const mongoose = require('mongoose');

const uri = 'mongodb://127.0.0.1:27017/ransom_aware';

console.log('Attempting to connect to MongoDB...');

mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log('SUCCESS: Connected to MongoDB!');
    process.exit(0);
  })
  .catch(err => {
    console.error('FAILURE: Could not connect to MongoDB.');
    console.error('Error Details:', err.message);
    console.error('\nPOSSIBLE CAUSES:');
    console.error('1. The MongoDB service is NOT running on your machine.');
    console.error('2. MongoDB is installed but not listening on 127.0.0.1 (default).');
    process.exit(1);
  });
