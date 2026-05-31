const mongoose = require('mongoose');
const https = require('https');

const userSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  username: { type: String, required: true },
  email:    { type: String, required: true },
  phone:    String,
  website:  String,
  address: {
    street:  String,
    suite:   String,
    city:    String,
    zipcode: String,
    geo: { lat: String, lng: String }
  },
  company: {
    name:        String,
    catchPhrase: String,
    bs:          String
  }
}, { toJSON: { virtuals: true } });

const User = mongoose.model('User', userSchema);

function fetchFromPlaceholder() {
  return new Promise((resolve, reject) => {
    https.get('https://jsonplaceholder.typicode.com/users', (res) => {
      let raw = '';
      res.on('data', chunk => (raw += chunk));
      res.on('end', () => {
        try { resolve(JSON.parse(raw)); }
        catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

async function seed() {
  const count = await User.countDocuments();
  if (count > 0) return;
  const data = await fetchFromPlaceholder();
  await User.insertMany(data.map(u => ({
    name: u.name, username: u.username, email: u.email,
    phone: u.phone, website: u.website,
    address: u.address, company: u.company
  })));
  console.log('Baza seeded iz JSONPlaceholder');
}

module.exports = { User, seed };
