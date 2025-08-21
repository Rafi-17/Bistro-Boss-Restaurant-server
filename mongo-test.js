require('dotenv').config();

console.log('🔍 DB_USER:', process.env.DB_USER);
console.log('🔍 DB_PASS length:', process.env.DB_PASS?.length);

const { MongoClient } = require('mongodb');
const uri = `mongodb://bossUser:lb14N6yoM2r7zQOW@ac-bvbvzh1-shard-00-00.2jms81s.mongodb.net:27017,ac-bvbvzh1-shard-00-01.2jms81s.mongodb.net:27017,ac-bvbvzh1-shard-00-02.2jms81s.mongodb.net:27017/?ssl=true&replicaSet=atlas-k52spr-shard-0&authSource=admin&retryWrites=true&w=majority`;

console.log('🔗 URI preview:', uri.replace(process.env.DB_PASS, '***'));

const client = new MongoClient(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  tls: true
});

async function run() {
  try {
    await client.connect();
    console.log('✅ Connected to MongoDB!');
    await client.db('admin').command({ ping: 1 });
    console.log('✅ Ping successful!');
    await client.close();
    } catch (error) {
    console.error('❌ Connection failed:');
    console.error(error.name);              // e.g., MongoServerSelectionError
    console.error(error.message);           // full message
    console.error('Full error:', error);    // entire error object
  }

}

run();
