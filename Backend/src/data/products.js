const products = [
  {
    name: 'AMD Ryzen 7',
    image: '/images/ryzen7.jpg',
    brand: 'AMD',
    category: 'Processors',
    description: 'AMD Ryzen 7 5800X 8-core, 16-Thread Desktop Processor',
    price: 85000,
    countInStock: 10,
    rating: 4.5,
    numReviews: 12,
    featured: true,
    specs: {
      cores: '8',
      threads: '16',
      baseClock: '3.8GHz',
      boostClock: '4.7GHz',
      tdp: '105W',
      socket: 'AM4'
    },
    compatibility: ['AM4 Motherboards']
  },
  {
    name: 'Intel Core i9-12900K',
    image: '/images/i9.jpg',
    brand: 'Intel',
    category: 'Processors',
    description: 'Intel Core i9-12900K Desktop Processor with 16 cores',
    price: 125000,
    countInStock: 7,
    rating: 4.8,
    numReviews: 8,
    featured: true,
    specs: {
      cores: '16 (8P+8E)',
      threads: '24',
      baseClock: '3.2GHz',
      boostClock: '5.2GHz',
      tdp: '125W',
      socket: 'LGA1700'
    },
    compatibility: ['LGA1700 Motherboards']
  },
  {
    name: 'ASUS ROG Strix B550-F Gaming',
    image: '/images/asus-b550.jpg',
    brand: 'ASUS',
    category: 'Motherboards',
    description: 'ASUS ROG Strix B550-F Gaming WiFi 6 Motherboard',
    price: 65000,
    countInStock: 5,
    rating: 4.6,
    numReviews: 10,
    featured: true,
    specs: {
      chipset: 'B550',
      formFactor: 'ATX',
      memorySlots: '4',
      maxMemory: '128GB',
      socket: 'AM4'
    },
    compatibility: ['AMD Ryzen 5000 Series', 'AMD Ryzen 3000 Series']
  },
  {
    name: 'MSI GeForce RTX 4070',
    image: '/images/rtx4070.jpg',
    brand: 'MSI',
    category: 'Graphics Cards',
    description: 'MSI Gaming X Trio GeForce RTX 4070 12GB GDDR6X',
    price: 180000,
    countInStock: 4,
    rating: 4.7,
    numReviews: 6,
    featured: true,
    specs: {
      memory: '12GB GDDR6X',
      coreClock: '2475MHz',
      ports: 'HDMI 2.1, 3x DisplayPort 1.4a',
      powerConnector: '8-pin',
      tdp: '200W'
    },
    compatibility: ['PCIe 4.0 x16']
  },
  {
    name: 'Corsair Vengeance RGB Pro 32GB',
    image: '/images/corsair-ram.jpg',
    brand: 'Corsair',
    category: 'Memory',
    description: 'Corsair Vengeance RGB Pro 32GB (2x16GB) DDR4 3600MHz',
    price: 42000,
    countInStock: 15,
    rating: 4.6,
    numReviews: 20,
    specs: {
      capacity: '32GB (2x16GB)',
      type: 'DDR4',
      speed: '3600MHz',
      casLatency: '18'
    }
  }
];

module.exports = products;