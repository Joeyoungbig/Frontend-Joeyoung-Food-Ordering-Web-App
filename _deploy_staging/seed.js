const store = require('./config/store');
const { hashPassword } = require('./utils/password');
const { ROLES } = require('./utils/constants');

// Seeds the local JSON database with demo users, categories and products.
// Usage:
//   node src/seed.js            -> seeds only when collections are empty
//   node src/seed.js --reset    -> wipes existing data first
//
// Also exported so server.js can seed on first boot (Render's disk is
// ephemeral). Call seed({ quiet: true }) to suppress the verbose summary.

const DEMO_PASSWORDS = {
  superAdmin: 'super123',
  admin: 'admin123',
  staff: 'staff123',
  customer: 'customer123',
};

const USERS = [
  { fullName: 'Joeyoung Super Admin', email: 'superadmin@joeyoung.com', phone: '08000000001', role: ROLES.SUPER_ADMIN, password: DEMO_PASSWORDS.superAdmin },
  { fullName: 'Joeyoung Admin', email: 'admin@joeyoung.com', phone: '08000000002', role: ROLES.ADMIN, password: DEMO_PASSWORDS.admin },
  { fullName: 'Joeyoung Staff', email: 'staff@joeyoung.com', phone: '08000000003', role: ROLES.STAFF, password: DEMO_PASSWORDS.staff },
  { fullName: 'Joeyoung Customer', email: 'customer@joeyoung.com', phone: '08000000004', role: ROLES.CUSTOMER, password: DEMO_PASSWORDS.customer },
];

const CATEGORIES = [
  { name: 'Bread', description: 'Freshly baked bread made daily.' },
  { name: 'Pastries', description: 'Pies, rolls and other savoury pastries.' },
  { name: 'Snacks', description: 'Quick bites and tasty treats.' },
  { name: 'Cakes', description: 'Celebration cakes and sweet slices.' },
  { name: 'Small Chops', description: 'Party favourites and finger foods.' },
  { name: 'Traditional Snacks', description: 'Classic Nigerian snacks and delicacies.' },
  { name: 'Drinks', description: 'Refreshing beverages to go with your order.' },
];

function imageFor(name) {
  return `https://placehold.co/600x400/D99100/FFF8E8?text=${encodeURIComponent(name)}`;
}

const PRODUCTS = [
  { name: 'Fresh Bread', category: 'Bread', price: 1500, stock: 40, featured: true, description: 'Soft, fluffy loaf baked fresh every morning. Perfect for breakfast and sandwiches.' },
  { name: 'Burger Peanut', category: 'Snacks', price: 500, stock: 60, featured: false, description: 'Crunchy peanut burger snack with a rich, roasted flavour.' },
  { name: 'Chin Chin', category: 'Traditional Snacks', price: 1000, stock: 80, featured: true, description: 'Crispy, sweet fried dough bites. A Nigerian classic.' },
  { name: 'Meat Pie', category: 'Pastries', price: 1000, stock: 50, featured: true, description: 'Golden pastry filled with seasoned minced meat and potatoes.' },
  { name: 'Fish Pie', category: 'Pastries', price: 1200, stock: 40, featured: false, description: 'Savoury pastry stuffed with flaky seasoned fish.' },
  { name: 'Vegetable Pie', category: 'Pastries', price: 1000, stock: 35, featured: false, description: 'Hearty pie filled with mixed vegetables and light spices.' },
  { name: 'Cupcake', category: 'Cakes', price: 1500, stock: 45, featured: true, description: 'Soft vanilla cupcake topped with creamy frosting.' },
  { name: 'Spring Rolls', category: 'Small Chops', price: 1000, stock: 55, featured: true, description: 'Crispy rolls stuffed with seasoned vegetables.' },
  { name: 'Samosa', category: 'Small Chops', price: 1000, stock: 50, featured: false, description: 'Triangular pastry with a spiced savoury filling.' },
  { name: 'Puff-Puff', category: 'Traditional Snacks', price: 500, stock: 100, featured: false, description: 'Soft, sweet fried dough balls. Best served warm.' },
  { name: 'Buns', category: 'Snacks', price: 800, stock: 70, featured: false, description: 'Golden fried buns with a soft, slightly sweet centre.' },
  { name: 'Egg Rolls', category: 'Small Chops', price: 1200, stock: 40, featured: false, description: 'Boiled egg wrapped in a seasoned batter and fried golden.' },
  { name: 'Donuts', category: 'Snacks', price: 800, stock: 60, featured: false, description: 'Light ring donuts dusted with sugar or glazed.' },
  { name: 'Masa', category: 'Traditional Snacks', price: 700, stock: 45, featured: false, description: 'Soft rice cakes, pan-cooked and lightly sweetened.' },
  { name: 'Custom Cake', category: 'Cakes', price: 25000, stock: 10, featured: true, description: 'Made-to-order celebration cake. Contact us for sizes and designs.' },
  { name: 'Chapman', category: 'Drinks', price: 1000, stock: 50, featured: false, description: 'Refreshing classic Nigerian mocktail with citrus and bitters.' },
  { name: 'Zobo', category: 'Drinks', price: 800, stock: 60, featured: false, description: 'Chilled hibiscus drink brewed with ginger and spices.' },
];

function seed(options = {}) {
  const quiet = Boolean(options.quiet);
  const reset = Boolean(options.reset) || process.argv.includes('--reset');

  if (reset) {
    store.replaceAll('users', [], 0);
    store.replaceAll('categories', [], 0);
    store.replaceAll('products', [], 0);
    store.replaceAll('orders', [], 0);
    console.log('Existing data cleared.');
  }

  let usersCreated = 0;
  for (const user of USERS) {
    const exists = store.findOne('users', (u) => u.email === user.email);
    if (exists) continue;
    store.insert('users', {
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      address: '',
      password: hashPassword(user.password),
      role: user.role,
      status: 'active',
    });
    usersCreated += 1;
  }

  let categoriesCreated = 0;
  for (const category of CATEGORIES) {
    const exists = store.findOne('categories', (c) => c.name === category.name);
    if (exists) continue;
    store.insert('categories', category);
    categoriesCreated += 1;
  }

  let productsCreated = 0;
  for (const product of PRODUCTS) {
    const exists = store.findOne('products', (p) => p.name === product.name);
    if (exists) continue;
    store.insert('products', {
      ...product,
      available: true,
      imageUrl: imageFor(product.name),
    });
    productsCreated += 1;
  }

  if (quiet) {
    console.log(
      `Seed complete: ${usersCreated} users, ${categoriesCreated} categories, ` +
        `${productsCreated} products created.`
    );
    return;
  }

  console.log('Seed complete:');
  console.log(`  Users created: ${usersCreated} (total: ${store.findAll('users').length})`);
  console.log(`  Categories created: ${categoriesCreated} (total: ${store.findAll('categories').length})`);
  console.log(`  Products created: ${productsCreated} (total: ${store.findAll('products').length})`);
  console.log('');
  console.log('Demo accounts (email / password):');
  console.log('  superadmin@joeyoung.com / super123  (super-admin)');
  console.log('  admin@joeyoung.com      / admin123  (admin)');
  console.log('  staff@joeyoung.com      / staff123  (staff)');
  console.log('  customer@joeyoung.com   / customer123 (customer)');
}

// Run directly with `node src/seed.js` (or `npm run seed`). When required from
// server.js, seed() is only called explicitly on boot.
if (require.main === module) {
  seed();
}

module.exports = { seed };
