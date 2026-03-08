const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Seed test user
  await prisma.user.upsert({
    where: { email: 'test.user@example.com' },
    update: {},
    create: {
      id: 'cltest000000000000000000001',
      name: 'Test User',
      email: 'test.user@example.com',
      emailVerified: new Date(),
      image: 'https://via.placeholder.com/150',
    },
  });

  // Seed products
  const products = [
    { id: 'prod001', name: 'Wireless Headphones', description: 'High quality noise-cancelling wireless headphones with 30-hour battery life.', price: 99.99, imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop' },
    { id: 'prod002', name: 'Mechanical Keyboard', description: 'RGB backlit mechanical keyboard with Cherry MX switches.', price: 129.99, imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop' },
    { id: 'prod003', name: 'USB-C Hub', description: '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader.', price: 49.99, imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop' },
    { id: 'prod004', name: 'Webcam 1080p', description: 'Full HD webcam with built-in microphone and auto-focus.', price: 79.99, imageUrl: 'https://images.unsplash.com/photo-1596742578443-7682ef5251cd?w=400&h=300&fit=crop' },
    { id: 'prod005', name: 'Desk Lamp LED', description: 'Adjustable LED desk lamp with USB charging port.', price: 34.99, imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop' },
    { id: 'prod006', name: 'Mouse Pad XL', description: 'Extra large gaming mouse pad with non-slip base.', price: 19.99, imageUrl: 'https://images.unsplash.com/photo-1616788494707-ec28f08d05a1?w=400&h=300&fit=crop' },
    { id: 'prod007', name: 'Laptop Stand', description: 'Ergonomic aluminum laptop stand, adjustable height.', price: 44.99, imageUrl: 'https://images.unsplash.com/photo-1611186871525-835b0d8ccfce?w=400&h=300&fit=crop' },
    { id: 'prod008', name: 'Portable SSD 1TB', description: 'Ultra-fast portable SSD with USB 3.2 Gen 2 interface.', price: 119.99, imageUrl: 'https://images.unsplash.com/photo-1597740985671-2a8a3b80502e?w=400&h=300&fit=crop' },
    { id: 'prod009', name: 'Bluetooth Speaker', description: 'Waterproof portable Bluetooth speaker with 360° sound.', price: 59.99, imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop' },
    { id: 'prod010', name: 'Smartwatch', description: 'Fitness tracking smartwatch with heart rate monitor and GPS.', price: 199.99, imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop' },
    { id: 'prod011', name: 'Phone Stand', description: 'Adjustable desktop phone and tablet stand.', price: 14.99, imageUrl: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=400&h=300&fit=crop' },
    { id: 'prod012', name: 'Cable Management Kit', description: 'Complete cable management kit with velcro ties and clips.', price: 12.99, imageUrl: 'https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=400&h=300&fit=crop' },
    { id: 'prod013', name: '4K Monitor', description: '27-inch 4K IPS monitor with HDR support.', price: 449.99, imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop' },
    { id: 'prod014', name: 'Ergonomic Chair', description: 'Fully adjustable ergonomic office chair with lumbar support.', price: 349.99, imageUrl: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=300&fit=crop' },
    { id: 'prod015', name: 'Wireless Charger', description: '15W fast wireless charging pad compatible with all Qi devices.', price: 29.99, imageUrl: 'https://images.unsplash.com/photo-1591370874773-6702e8f12fd8?w=400&h=300&fit=crop' },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: {},
      create: product,
    });
  }

  console.log('✅ Seeding complete!');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });