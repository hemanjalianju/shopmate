require('dotenv').config();
const { connectDB, getDB } = require('./config/db');

(async () => {
  try {
    await connectDB();
    const db = getDB();
    const users = await db.collection('users').find().toArray();
    console.log(`Found ${users.length} user(s):`);
    console.dir(users, { depth: 4 });
    process.exit(0);
  } catch (err) {
    console.error('Error listing users:', err);
    process.exit(1);
  }
})();
