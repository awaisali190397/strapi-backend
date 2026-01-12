require('dotenv').config();
const { Client } = require('pg');

const client = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: true, // Neon requires this to be true usually, or connection string handles it
  },
});

console.log('Testing connection to:', process.env.DATABASE_URL.replace(/:[^:@]+@/, ':***@'));

client.connect()
  .then(() => {
    console.log('Connected successfully!');
    return client.end();
  })
  .catch(err => {
    console.error('Connection failed!', err);
    process.exit(1);
  });
